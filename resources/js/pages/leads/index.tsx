import { Head, useForm, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { index, sourceLeads, generateSingle, storeList, bulkUpdateCategory } from '@/actions/App/Http/Controllers/LeadController';
import { BulkActions } from '@/components/leads/bulk-actions';
import { ExtendedViewDialog } from '@/components/leads/extended-view-dialog';
import { LeadsTable } from '@/components/leads/leads-table';
import { QuickImport } from '@/components/leads/quick-import';
import { SourcingBar } from '@/components/leads/sourcing-bar';
import { useClipboard } from '@/hooks/use-clipboard';
import LeadsLayout from '@/layouts/leads-layout';

interface Lead {
    id: number;
    company_name: string;
    website_url: string;
    status: string;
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

export default function LeadsIndex({ leads: initialLeads, templates, categories }: Props) {
    const [leads, setLeads] = useState<Lead[]>(initialLeads);
    const [selectedLeads, setSelectedLeads] = useState<number[]>([]);
    const [isBulkProcessing, setIsBulkProcessing] = useState(false);
    const [generatingIds, setGeneratingIds] = useState<{id: number, type: string}[]>([]);
    const [progress, setProgress] = useState({ current: 0, total: 0 });

    const [showQuickAdd, setShowQuickAdd] = useState(false);
    const [quickAddUrls, setQuickAddUrls] = useState('');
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

    const sourceForm = useForm({
        query: '',
        limit: 20
    });

    const [bulkConfig, setBulkConfig] = useState({
        category_list: '',
        template_id: '' as string | number,
        linkedin_template_id: '' as string | number,
        generate_screenshot: true,
        generate_email: true,
        generate_linkedin: false,
        update_category: '',
    });

    useEffect(() => {
        setLeads(initialLeads);
    }, [initialLeads]);

    const [isSourcing, setIsSourcing] = useState(false);
    const [sourceProgress, setSourceProgress] = useState({ found: 0, limit: 20 });

    const handleTestFastAPI = async () => {
        try {
            const baseUrl = import.meta.env.VITE_FAST_API_URL || 'http://127.0.0.1:8001';
            const res = await fetch(`${baseUrl}/test`);
            const data = await res.json();
            alert(`FastAPI Status: ${data.status}`);
        } catch (err) {
            console.error(err);
            alert('Failed to connect to FastAPI');
        }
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
                router.reload({ only: ['leads'], onSuccess: (page) => setLeads(page.props.leads as Lead[]) });
            }
        });
    };

    const handleQuickAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsImporting(true);
        router.post(storeList().url, { urls: quickAddUrls }, {
            onSuccess: () => {
                setQuickAddUrls('');
                setShowQuickAdd(false);
                setIsImporting(false);
                router.reload({ only: ['leads'], onSuccess: (page) => setLeads(page.props.leads as Lead[]) });
            },
            onError: () => setIsImporting(false)
        });
    };

    const handleSource = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSourcing(true);
        setLeads([]); // Clear UI immediately
        const limit = sourceForm.data.limit || 20;
        setSourceProgress({ found: 0, limit });

        let foundSoFar = 0;
        let pageToken = null;

        try {
            let isFirstBatch = true;

            while (foundSoFar < limit) {
                const data = await fetchApi(sourceLeads().url, {
                    query: sourceForm.data.query,
                    limit: limit - foundSoFar,
                    page_token: pageToken,
                    clear: isFirstBatch
                });

                isFirstBatch = false;
                const imported = data.imported || 0;
                const next_page_token = data.next_page_token;
                
                foundSoFar += imported;
                setSourceProgress(prev => ({ ...prev, found: foundSoFar }));

                if (!next_page_token || imported === 0) {
                    break;
                }

                pageToken = next_page_token;
            }
        } catch (err) {
            console.error("Sourcing error", err);
        }

        setIsSourcing(false);
        sourceForm.reset('query');
        router.reload({ only: ['leads'], onSuccess: (page) => setLeads(page.props.leads as Lead[]) });
    };

    const handleSingleAssetGenerate = async (leadId: number, type: 'screenshot' | 'email' | 'linkedin', color?: string) => {
        setGeneratingIds(prev => [...prev, { id: leadId, type }]);

        try {
            const data = await fetchApi(generateSingle({ lead: leadId }).url, {
                template_id: bulkConfig.template_id || undefined,
                linkedin_template_id: bulkConfig.linkedin_template_id || undefined,
                category_list: bulkConfig.category_list || 'General',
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
        if (!bulkConfig.category_list) {
            return;
        }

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
                    category_list: bulkConfig.category_list,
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

    const handleBulkCopyDomains = () => {
        const domains = selectedLeads.map(id => {
            const lead = leads.find(l => l.id === id);

            if (lead) {
                try {
                    return new URL(lead.website_url).hostname.replace(/^www\./, '');
                } catch {
                    return lead.website_url;
                }
            }

            return null;
        }).filter(Boolean).join('\n');
        
        if (domains) {
            copy(domains).then(success => {
                if (success) {
                    alert(`${selectedLeads.length} domain(s) copied to clipboard!`);
                }
            });
        }
    };

    const handleBulkOpenDomains = () => {
        let blocked = false;
        selectedLeads.forEach(id => {
            const lead = leads.find(l => l.id === id);

            if (lead && lead.website_url) {
                const newWindow = window.open(lead.website_url, '_blank');

                if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
                    blocked = true;
                }
            }
        });

        if (blocked) {
            alert('Your browser blocked multiple tabs from opening. Please check the popup blocker icon in your address bar and "Allow popups" for this site, then try again.');
        }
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
        <LeadsLayout activeTab="sourcing" breadcrumbs={[{ title: 'Sourcing', href: index().url }]}>
            <Head title="Lead Sourcing" />
            <div className="flex flex-col gap-6 p-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SourcingBar 
                        query={sourceForm.data.query}
                        setQuery={(val) => sourceForm.setData('query', val)}
                        isSourcing={isSourcing}
                        sourceProgress={sourceProgress}
                        onSource={handleSource}
                        onTestFastAPI={handleTestFastAPI}
                    />

                    <QuickImport 
                        show={showQuickAdd}
                        setShow={setShowQuickAdd}
                        urls={quickAddUrls}
                        setUrls={setQuickAddUrls}
                        isImporting={isImporting}
                        onImport={handleQuickAdd}
                    />
                </div>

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
                    onBulkCopyDomains={handleBulkCopyDomains}
                    onBulkOpenDomains={handleBulkOpenDomains}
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
