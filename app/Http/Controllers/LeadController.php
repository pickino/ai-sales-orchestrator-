<?php

namespace App\Http\Controllers;

use App\Models\EmailTemplate;
use App\Models\Lead;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class LeadController extends Controller
{
    private function getFastApiUrl(): string
    {
        return config('services.fastapi.url', 'http://127.0.0.1:8001');
    }

    private function normalizeUrl(string $url): string
    {
        $url = trim($url);
        if (! str_starts_with($url, 'http')) {
            $url = 'https://'.$url;
        }

        // Remove trailing slash for consistency
        return rtrim($url, '/');
    }

    public function index()
    {
        return Inertia::render('leads/index', [
            'leads' => Lead::where('source', 'google_maps')->latest()->get(),
            'templates' => EmailTemplate::all(),
            'categories' => Lead::distinct()->pluck('category_list')->filter()->values()->toArray(),
        ]);
    }

    public function lists()
    {
        $leads = Lead::latest()
            ->get()
            ->groupBy('category_list');

        return Inertia::render('leads/lists', [
            'groupedLeads' => $leads,
            'categories' => Lead::distinct()->pluck('category_list')->filter()->values()->toArray(),
        ]);
    }

    public function add()
    {
        return Inertia::render('leads/add-websites', [
            'leads' => Lead::where('source', 'manual')->latest()->get(),
            'templates' => EmailTemplate::all(),
            'categories' => Lead::distinct()->pluck('category_list')->filter()->values()->toArray(),
        ]);
    }

    public function bulkUpdateCategory(Request $request)
    {
        $request->validate([
            'lead_ids' => 'required|array',
            'lead_ids.*' => 'exists:leads,id',
            'category' => 'required|string',
        ]);

        Lead::whereIn('id', $request->input('lead_ids'))->update([
            'category_list' => $request->input('category'),
            'source' => 'categorized',
        ]);

        return redirect()->back()->with('success', 'Categories updated.');
    }

    public function destroyCategory(Request $request)
    {
        $request->validate([
            'category' => 'required|string',
        ]);

        Lead::where('category_list', $request->input('category'))->delete();

        return redirect()->back()->with('success', 'Category deleted.');
    }

    public function storeList(Request $request)
    {
        $request->validate([
            'urls' => 'required|string',
            'category' => 'nullable|string',
            'source' => 'nullable|string',
        ]);

        $lines = explode("\n", str_replace("\r", '', $request->input('urls')));
        $importedCount = 0;
        $category = $request->input('category') ?? 'Manual';
        $source = $request->input('source') ?? 'categorized';

        foreach ($lines as $line) {
            $line = trim($line);
            if (empty($line)) {
                continue;
            }

            if (str_contains($line, ',')) {
                [$name, $url] = explode(',', $line, 2);
            } else {
                $url = $line;
                $domain = parse_url($url, PHP_URL_HOST);
                $name = $domain ? ucfirst(explode('.', $domain)[0]) : $url;
            }

            $url = $this->normalizeUrl($url);
            $name = trim($name);

            // We update source to the requested source (defaults to 'manual' for websites tab),
            // but we preserve existing generation results (status, email, screenshot)
            // if the lead already existed with a different source.
            Lead::updateOrCreate(
                ['website_url' => $url],
                ['company_name' => $name, 'category_list' => $category, 'source' => $source]
            );
            $importedCount++;
        }

        return redirect()->back()->with('success', "Imported $importedCount leads.");
    }

    public function sourceLeads(Request $request)
    {
        $request->validate([
            'query' => 'required|string',
            'limit' => 'nullable|integer|max:100',
            'page_token' => 'nullable|string',
            'clear' => 'nullable|boolean',
        ]);

        if ($request->boolean('clear')) {
            Lead::where('source', 'google_maps')->delete();
        }

        $response = Http::timeout(60)->post($this->getFastApiUrl().'/api/source-leads', [
            'query' => $request->input('query'),
            'limit' => $request->input('limit', 20),
            'page_token' => $request->input('page_token'),
        ]);

        if ($response->successful()) {
            $data = $response->json();
            $batchLeads = $data['leads'] ?? [];
            $importedCount = 0;

            foreach ($batchLeads as $leadData) {
                $url = $this->normalizeUrl($leadData['website_url']);
                // We use updateOrCreate to ensure that even if it existed in a list,
                // it gets marked as google_maps for the current search results view.
                Lead::updateOrCreate(
                    ['website_url' => $url],
                    ['company_name' => $leadData['company_name'], 'source' => 'google_maps']
                );
                $importedCount++;
            }

            return response()->json([
                'imported' => $importedCount,
                'next_page_token' => $data['next_page_token'] ?? null,
            ]);
        }

        return response()->json(['error' => 'Failed to source leads'], 500);
    }

    public function generateSingle(Request $request, Lead $lead)
    {
        set_time_limit(180);
        $request->validate([
            'category_list' => 'nullable|string',
            'template_id' => 'nullable|exists:email_templates,id',
            'linkedin_template_id' => 'nullable|exists:email_templates,id',
            'generate_screenshot' => 'boolean',
            'generate_email' => 'boolean',
            'generate_linkedin' => 'boolean',
            'brand_color' => 'nullable|string',
        ]);

        $category = $request->input('category_list') ?? 'General';
        $updateData = ['category_list' => $category, 'status' => 'generated'];

        // 1. Generate Screenshot & Email (FastAPI does both currently)
        if ($request->boolean('generate_screenshot') || $request->boolean('generate_email')) {
            $templateId = $request->input('template_id') ?? EmailTemplate::first()?->id;
            $template = EmailTemplate::find($templateId);

            if (! $template) {
                return response()->json(['status' => 'error', 'message' => 'No email templates found.'], 400);
            }

            $screenshotDir = storage_path('app/public/screenshots');
            if (! file_exists($screenshotDir)) {
                mkdir($screenshotDir, 0755, true);
            }

            try {
                $response = Http::timeout(150)->post($this->getFastApiUrl().'/api/generate-asset', [
                    'website_url' => $lead->website_url,
                    'company_name' => $lead->company_name,
                    'save_directory' => $screenshotDir,
                    'email_template' => $template->content,
                    'template_type' => $template->type,
                    'include_context' => $template->include_context,
                    'brand_color' => $request->input('brand_color'),
                ]);

                if ($response->successful()) {
                    $data = $response->json();
                    if ($request->boolean('generate_screenshot')) {
                        $updateData['screenshot_filename'] = $data['screenshot_filename'];
                    }
                    if ($request->boolean('generate_email')) {
                        $updateData['email_text'] = $data['email_text'];
                    }
                    $updateData['contact_page_url'] = $data['contact_url'] ?? $lead->website_url;
                    $updateData['brand_color'] = $data['brand_color'] ?? null;
                } else {
                    $errorMessage = $response->json('detail') ?? 'FastAPI service failed.';

                    return response()->json(['status' => 'error', 'message' => $errorMessage], 500);
                }
            } catch (\Exception $e) {
                return response()->json(['status' => 'error', 'message' => 'Connection to FastAPI failed: '.$e->getMessage()], 500);
            }
        }

        // 2. Generate LinkedIn (if requested separately or as part of the flow)
        if ($request->boolean('generate_linkedin')) {
            $liTemplateId = $request->input('linkedin_template_id') ?? EmailTemplate::first()?->id;
            $liTemplate = EmailTemplate::find($liTemplateId);

            if ($liTemplate) {
                // For now, we reuse the same generate-asset endpoint or a similar prompt logic
                // If the FastAPI doesn't have a specific LinkedIn endpoint, we can prompt for it
                // using the existing assets.
                // Since main.py only has generate-asset, we'll call it with the LinkedIn template.
                try {
                    $response = Http::timeout(150)->post($this->getFastApiUrl().'/api/generate-asset', [
                        'website_url' => $lead->website_url,
                        'company_name' => $lead->company_name,
                        'save_directory' => storage_path('app/public/screenshots'),
                        'email_template' => $liTemplate->content,
                        'template_type' => $liTemplate->type,
                        'include_context' => $liTemplate->include_context,
                        'brand_color' => $request->input('brand_color'),
                    ]);

                    if ($response->successful()) {
                        $data = $response->json();
                        $updateData['linkedin_text'] = $data['email_text'];
                    } else {
                        $errorMessage = $response->json('detail') ?? 'FastAPI LinkedIn generation failed.';

                        return response()->json(['status' => 'error', 'message' => $errorMessage], 500);
                    }
                } catch (\Exception $e) {
                    return response()->json(['status' => 'error', 'message' => 'Connection to FastAPI for LinkedIn failed: '.$e->getMessage()], 500);
                }
            }
        }

        $lead->fill($updateData);
        $lead->touch(); // Force an update to updated_at to bust the frontend screenshot cache

        return response()->json(['status' => 'success', 'lead' => $lead->fresh()]);
    }

    public function fillForm(Lead $lead)
    {
        if (! $lead->contact_page_url || ! $lead->email_text) {
            return redirect()->back()->withErrors(['message' => 'Missing contact URL or email text.']);
        }

        try {
            // We use a short timeout because FastAPI/Playwright pause() will block the response
            Http::timeout(5)->post($this->getFastApiUrl().'/api/fill-form', [
                'contact_url' => $lead->contact_page_url,
                'email_text' => $lead->email_text,
            ]);
        } catch (\Exception $e) {
            // Timeout is expected
        }

        $lead->update(['status' => 'emailed']);

        return redirect()->back();
    }
}
