import { Head, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { add, storeList, generateSingle, bulkUpdateCategory } from '@/actions/App/Http/Controllers/LeadController';
import { BulkActions } from '@/components/leads/bulk-actions';
import { ExtendedViewDialog } from '@/components/leads/extended-view-dialog';
import { LeadsTable } from '@/components/leads/leads-table';
import { ManualImport } from '@/components/leads/manual-import';
import { useClipboard } from '@/hooks/use-clipboard';
import LeadsLayout from '@/layouts/leads-layout';

interface Lead {
    id: number;
    company_name: string;
    website_url: string;
    status: string;
    category_list?: string;
    screenshot_filename?: string;
    brand_color?: string;
    email_text?: string;
    linkedin_text?: string;
    updated_at: string;
}

interface Template {
    id: number;
    name: string;
    type: 'template' | 'prompt';
    include_context: boolean;
}

interface Props {
    leads: Lead[];
    templates: Template[];
    categories: string[];
}

const getXsrfToken = () => {
    const match = document.cookie.match(new RegExp('(^|;\\s*)(XSRF-TOKEN)=([^;]*)'));

    return match ? decodeURIComponent(match[3]) : '';
};

const fetchApi = async (url: string, body: any) => {
    const res = await fetch(url, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-XSRF-TOKEN': getXsrfToken()
        },
        body: JSON.stringify(body)
    });

    if (!res.ok) {
        throw new Error(`API Error: ${res.status}`);
    }

    return res.json();
};

export default function AddWebsites({ leads: initialLeads, templates, categories }: Props) {
    const [leads, setLeads] = useState<Lead[]>(initialLeads);
    const [selectedLeads, setSelectedLeads] = useState<number[]>([]);
    const [isBulkProcessing, setIsBulkProcessing] = useState(false);
    const [generatingIds, setGeneratingIds] = useState<{id: number, type: string}[]>([]);
    const [progress, setProgress] = useState({ current: 0, total: 0 });

    const [urls, setUrls] = useState('');
    const [newCategory, setNewCategory] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Manual');
    const [isImporting, setIsImporting] = useState(false);
    const [showGenerated, setShowGenerated] = useState(true);

    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [extendedView, setExtendedView] = useState<{ title: string, content: string } | null>(null);
    const [, copy] = useClipboard();

    const handleCopy = (text: string, id: string) => {
        copy(text).then(success => {
            if (success) {
                setCopiedId(id);
                setTimeout(() => setCopiedId(null), 2000);
            }
        });
    };

    const [bulkConfig, setBulkConfig] = useState({
        template_id: '' as string | number,
        linkedin_template_id: '' as string | number,
        generate_screenshot: true,
        generate_email: true,
        generate_linkedin: false,
        update_category: '',
    });

    // Deduplicate lists, ensuring 'Manual' exists only once
    const uniqueCategories = Array.from(new Set(['Manual', ...categories]));

    useEffect(() => {
        setLeads(initialLeads);
    }, [initialLeads]);

    const handleImport = (e: React.FormEvent) => {
        e.preventDefault();
        setIsImporting(true);
        const finalCategory = newCategory || selectedCategory;
        router.post(storeList().url, { urls, category: finalCategory, source: 'manual' }, {
            onSuccess: () => {
                setUrls('');
                setNewCategory('');
                setIsImporting(false);
            },
            onError: () => setIsImporting(false)
        });
    };

    const handleBulkSetCategory = () => {
        if (!bulkConfig.update_category) {
            return;
        }

        router.post(bulkUpdateCategory().url, {
            lead_ids: selectedLeads,
            category: bulkConfig.update_category
        }, {
            onSuccess: () => {
                setSelectedLeads([]);
                setBulkConfig(p => ({ ...p, update_category: '' }));
            }
        });
    };

    const handleSingleAssetGenerate = async (leadId: number, type: 'screenshot' | 'email' | 'linkedin', color?: string) => {
        setGeneratingIds(prev => [...prev, { id: leadId, type }]);

        try {
            const data = await fetchApi(generateSingle({ lead: leadId }).url, {
                template_id: bulkConfig.template_id || undefined,
                linkedin_template_id: bulkConfig.linkedin_template_id || undefined,
                generate_screenshot: type === 'screenshot',
                generate_email: type === 'email',
                generate_linkedin: type === 'linkedin',
                brand_color: color,
            });

            if (data.status === 'success') {
                setLeads(prev => prev.map(l => l.id === leadId ? data.lead : l));
            }
        } catch (err) {
            console.error(`Failed ${type} for lead ${leadId}`, err);
        } finally {
            setGeneratingIds(prev => prev.filter(item => !(item.id === leadId && item.type === type)));
        }
    };

    const handleBulkGenerate = async () => {
        setIsBulkProcessing(true);
        const total = selectedLeads.length;
        setProgress({ current: 0, total });

        for (let i = 0; i < selectedLeads.length; i++) {
            const leadId = selectedLeads[i];
            setProgress({ current: i + 1, total });
            
            try {
                const data = await fetchApi(generateSingle({ lead: leadId }).url, {
                    template_id: bulkConfig.template_id || undefined,
                    linkedin_template_id: bulkConfig.linkedin_template_id || undefined,
                    generate_screenshot: bulkConfig.generate_screenshot,
                    generate_email: bulkConfig.generate_email,
                    generate_linkedin: bulkConfig.generate_linkedin,
                });

                if (data.status === 'success') {
                    setLeads(prev => prev.map(l => l.id === leadId ? data.lead : l));
                }
            } catch (err) {
                console.error(`Failed lead ${leadId}`, err);
            }
        }

        setIsBulkProcessing(false);
        setSelectedLeads([]);
    };

    const toggleLead = (id: number) => {
        setSelectedLeads(prev => 
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const isGenerating = (id: number, type: string) => generatingIds.some(item => item.id === id && item.type === type);

    const toggleAll = () => {
        const displayedLeads = leads.filter(lead => showGenerated ? true : (lead.status !== 'generated' && lead.status !== 'emailed'));
        setSelectedLeads(prev => 
            prev.length === displayedLeads.length ? [] : displayedLeads.map(l => l.id)
        );
    };

    return (
        <LeadsLayout activeTab="add" breadcrumbs={[{ title: 'Websites', href: add().url }]}>
            <Head title="Manual Websites" />
            <div className="flex flex-col gap-6 p-6">
                
                <ManualImport 
                    urls={urls}
                    setUrls={setUrls}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    newCategory={newCategory}
                    setNewCategory={setNewCategory}
                    categories={uniqueCategories}
                    isImporting={isImporting}
                    onImport={handleImport}
                />

                <BulkActions 
                    selectedCount={selectedLeads.length}
                    isBulkProcessing={isBulkProcessing}
                    progress={progress}
                    bulkConfig={bulkConfig}
                    setBulkConfig={setBulkConfig}
                    templates={templates}
                    categories={categories}
                    onBulkGenerate={handleBulkGenerate}
                    onBulkSetCategory={handleBulkSetCategory}
                />

                <LeadsTable 
                    leads={leads}
                    selectedLeads={selectedLeads}
                    onToggleLead={toggleLead}
                    onToggleAll={toggleAll}
                    showGenerated={showGenerated}
                    setShowGenerated={setShowGenerated}
                    isGenerating={isGenerating}
                    onGenerate={handleSingleAssetGenerate}
                    onMaximize={(title, content) => setExtendedView({ title, content })}
                    onCopy={handleCopy}
                    copiedId={copiedId}
                />

                <ExtendedViewDialog 
                    view={extendedView}
                    setView={setExtendedView}
                    onCopy={handleCopy}
                    copiedId={copiedId}
                />
            </div>
        </LeadsLayout>
    );
}
