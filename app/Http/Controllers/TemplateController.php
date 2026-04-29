<?php

namespace App\Http\Controllers;

use App\Models\EmailTemplate;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TemplateController extends Controller
{
    public function index()
    {
        return Inertia::render('templates/index', [
            'templates' => EmailTemplate::latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|string|in:template,prompt',
            'content' => 'required|string',
            'include_context' => 'boolean',
        ]);

        EmailTemplate::create($validated);

        return redirect()->back()->with('success', 'Template created.');
    }

    public function update(Request $request, EmailTemplate $template)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|string|in:template,prompt',
            'content' => 'required|string',
            'include_context' => 'boolean',
        ]);

        $template->update($validated);

        return redirect()->back()->with('success', 'Template updated.');
    }

    public function destroy(EmailTemplate $template)
    {
        $template->delete();

        return redirect()->back()->with('success', 'Template deleted.');
    }
}
