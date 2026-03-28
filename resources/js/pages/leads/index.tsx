import { Head, useForm, router } from '@inertiajs/react';
import { ExternalLink, Loader2, Search, Zap, PlusCircle, Globe, Copy, MessageSquare, Linkedin, Image as ImageIcon, Tags } from 'lucide-react';
import { useState, useEffect } from 'react';
import { index, sourceLeads, generateSingle, storeList, bulkUpdateCategory } from '@/actions/App/Http/Controllers/LeadController';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import LeadsLayout from '@/layouts/leads-layout';

interface Lead {
    id: number;
    company_name: string;
    website_url: string;
    status: string;
    screenshot_filename?: string;
    email_text?: string;
    linkedin_text?: string;
}

interface Template {
    id: number;
    name: string;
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
    const [testStatus, setTestStatus] = useState<string | null>(null);

    const handleTestFastAPI = async () => {
        try {
            const res = await fetch('http://127.0.0.1:8001/test');
            const data = await res.json();
            setTestStatus(data.status);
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

    const handleSingleAssetGenerate = async (leadId: number, type: 'screenshot' | 'email' | 'linkedin') => {
        setGeneratingIds(prev => [...prev, { id: leadId, type }]);

        try {
            const data = await fetchApi(generateSingle({ lead: leadId }).url, {
                template_id: bulkConfig.template_id || undefined,
                linkedin_template_id: bulkConfig.linkedin_template_id || undefined,
                category_list: bulkConfig.category_list || 'General',
                generate_screenshot: type === 'screenshot',
                generate_email: type === 'email',
                generate_linkedin: type === 'linkedin',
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

    const toggleLead = (id: number) => {
        setSelectedLeads(prev => 
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const displayedLeads = leads
        .filter(lead => showGenerated ? true : (lead.status !== 'generated' && lead.status !== 'emailed'))
        .sort((a, b) => {
            const aGenerated = a.status === 'generated' || a.status === 'emailed';
            const bGenerated = b.status === 'generated' || b.status === 'emailed';

            if (aGenerated && !bGenerated) {
return -1;
}

            if (!aGenerated && bGenerated) {
return 1;
}

            return 0;
        });

    const toggleAll = () => {
        setSelectedLeads(prev => 
            prev.length === displayedLeads.length ? [] : displayedLeads.map(l => l.id)
        );
    };

    const isGenerating = (id: number, type: string) => generatingIds.some(item => item.id === id && item.type === type);

    return (
        <LeadsLayout activeTab="sourcing" breadcrumbs={[{ title: 'Sourcing', href: index().url }]}>
            <Head title="Lead Sourcing" />
            <div className="flex flex-col gap-6 p-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Source Bar */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <Search className="h-4 w-4" />
                                Google Maps Source
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSource} className="flex gap-2">
                                <Input 
                                    placeholder="e.g. Lawyers in NYC" 
                                    value={sourceForm.data.query}
                                    onChange={(e) => sourceForm.setData('query', e.target.value)}
                                    className="flex-1"
                                    required
                                />
                                <Button type="submit" disabled={isSourcing} size="sm">
                                    {isSourcing ? `Finding... ${sourceProgress.found}` : "Source"}
                                </Button>
                                <Button type="button" variant="outline" onClick={handleTestFastAPI} size="sm">
                                    Test FastAPI
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    {/* Quick Add URLs */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="flex items-center gap-2 text-base">
                                <PlusCircle className="h-4 w-4" />
                                Import URL List
                            </CardTitle>
                            <Button variant="ghost" size="sm" onClick={() => setShowQuickAdd(!showQuickAdd)}>
                                {showQuickAdd ? 'Hide' : 'Show'}
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {showQuickAdd ? (
                                <form onSubmit={handleQuickAdd} className="space-y-2">
                                    <Textarea 
                                        placeholder="one-url-per-line.com"
                                        value={quickAddUrls}
                                        onChange={(e) => setQuickAddUrls(e.target.value)}
                                        className="min-h-[80px] text-xs font-mono"
                                        required
                                    />
                                    <div className="flex justify-end">
                                        <Button type="submit" size="sm" disabled={isImporting}>
                                            {isImporting ? 'Importing...' : 'Add to List'}
                                        </Button>
                                    </div>
                                </form>
                            ) : (
                                <div className="text-sm text-muted-foreground italic h-10 flex items-center">
                                    Paste a list of URLs to add them to your sourcing list.
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Bulk Actions & Progress Bar */}
                {(selectedLeads.length > 0 || isBulkProcessing) && (
                    <Card className="bg-primary/5 border-primary/20 shadow-lg">
                        <CardContent className="py-6 flex flex-col gap-6">
                            <div className="flex flex-col md:flex-row md:items-end gap-6">
                                <div className="flex-1 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-semibold flex items-center gap-2">
                                            <Zap className="h-4 w-4 text-yellow-500" />
                                            Bulk Processing ({selectedLeads.length} leads selected)
                                        </h3>
                                        {isBulkProcessing && (
                                            <span className="text-xs font-mono">{progress.current} / {progress.total}</span>
                                        )}
                                    </div>
                                    
                                    {!isBulkProcessing && (
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div className="space-y-1.5">
                                                <label className="text-[11px] font-bold uppercase text-muted-foreground">Category</label>
                                                <Input 
                                                    placeholder="e.g. Lawyers" 
                                                    value={bulkConfig.category_list}
                                                    onChange={(e) => setBulkConfig(prev => ({ ...prev, category_list: e.target.value }))}
                                                    className="h-9"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-[11px] font-bold uppercase text-muted-foreground">Email Template</label>
                                                <Select 
                                                    value={String(bulkConfig.template_id)} 
                                                    onValueChange={(val) => setBulkConfig(prev => ({ ...prev, template_id: val }))}
                                                >
                                                    <SelectTrigger className="h-9">
                                                        <SelectValue placeholder="Select Email Template" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {templates.map(t => (
                                                            <SelectItem key={t.id} value={String(t.id)}>{t.name}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-[11px] font-bold uppercase text-muted-foreground">LinkedIn Template</label>
                                                <Select 
                                                    value={String(bulkConfig.linkedin_template_id)} 
                                                    onValueChange={(val) => setBulkConfig(prev => ({ ...prev, linkedin_template_id: val }))}
                                                >
                                                    <SelectTrigger className="h-9">
                                                        <SelectValue placeholder="Select LI Template" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {templates.map(t => (
                                                            <SelectItem key={t.id} value={String(t.id)}>{t.name}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>
                                    )}

                                    {isBulkProcessing && (
                                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                                            <div 
                                                className="h-full bg-primary transition-all duration-500" 
                                                style={{ width: `${(progress.current / progress.total) * 100}%` }}
                                            />
                                        </div>
                                    )}
                                </div>

                                {!isBulkProcessing && (
                                    <div className="flex flex-col gap-4 min-w-[200px]">
                                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                                            <label className="flex items-center gap-2 text-xs cursor-pointer">
                                                <Checkbox checked={bulkConfig.generate_screenshot} onCheckedChange={(v) => setBulkConfig(p => ({ ...p, generate_screenshot: !!v }))} />
                                                Screenshot
                                            </label>
                                            <label className="flex items-center gap-2 text-xs cursor-pointer">
                                                <Checkbox checked={bulkConfig.generate_email} onCheckedChange={(v) => setBulkConfig(p => ({ ...p, generate_email: !!v }))} />
                                                Email
                                            </label>
                                            <label className="flex items-center gap-2 text-xs cursor-pointer">
                                                <Checkbox checked={bulkConfig.generate_linkedin} onCheckedChange={(v) => setBulkConfig(p => ({ ...p, generate_linkedin: !!v }))} />
                                                LinkedIn
                                            </label>
                                        </div>
                                        <Button 
                                            variant="default" 
                                            className="w-full"
                                            onClick={handleBulkGenerate}
                                            disabled={!bulkConfig.category_list}
                                        >
                                            <Zap className="mr-2 h-4 w-4" />
                                            Run Generation
                                        </Button>
                                    </div>
                                )}
                            </div>

                            {/* Organization Actions */}
                            {!isBulkProcessing && (
                                <div className="pt-4 border-t flex flex-col md:flex-row md:items-end gap-6">
                                    <div className="flex-1 space-y-4">
                                        <h3 className="text-sm font-semibold flex items-center gap-2">
                                            <Tags className="h-4 w-4 text-blue-500" />
                                            Update Category (Add to List)
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-4">
                                            <div className="flex-1 flex items-center gap-2 min-w-[200px]">
                                                <Select value={bulkConfig.update_category} onValueChange={(val) => setBulkConfig(p => ({ ...p, update_category: val }))}>
                                                    <SelectTrigger className="h-8">
                                                        <SelectValue placeholder="Existing Category" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {categories.map(cat => (
                                                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                                <span className="text-muted-foreground text-[10px] font-bold">OR</span>
                                                <Input 
                                                    placeholder="New Category Name" 
                                                    value={bulkConfig.update_category}
                                                    onChange={(e) => setBulkConfig(p => ({ ...p, update_category: e.target.value }))}
                                                    className="h-8"
                                                />
                                            </div>
                                            <Button variant="outline" size="sm" onClick={handleBulkSetCategory} disabled={!bulkConfig.update_category}>
                                                Apply to Selection
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}

                {/* Table */}
                <Card>
                    <div className="flex flex-row items-center justify-between p-4 border-b">
                        <CardTitle className="text-base">Google Maps Leads</CardTitle>
                        <label className="flex items-center gap-2 text-sm cursor-pointer font-medium select-none">
                            <Checkbox 
                                checked={showGenerated} 
                                onCheckedChange={(v) => setShowGenerated(!!v)} 
                            />
                            Show Generated
                        </label>
                    </div>
                    <CardContent className="p-0">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-muted/50 text-muted-foreground uppercase text-[10px] font-bold">
                                <tr>
                                    <th className="px-4 py-3 w-10">
                                        <Checkbox 
                                            checked={selectedLeads.length === displayedLeads.length && displayedLeads.length > 0}
                                            onCheckedChange={toggleAll}
                                        />
                                    </th>
                                    <th className="px-6 py-3">Lead Details</th>
                                    <th className="px-6 py-3">Generated Assets</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {displayedLeads.map((lead) => (
                                    <tr key={lead.id} className="hover:bg-muted/30 transition-colors">
                                        <td className="px-4 py-4 align-top">
                                            <Checkbox 
                                                checked={selectedLeads.includes(lead.id)}
                                                onCheckedChange={() => toggleLead(lead.id)}
                                            />
                                        </td>
                                        <td className="px-6 py-4 align-top w-1/4">
                                            <div className="font-bold text-foreground text-sm flex flex-col items-start gap-1">
                                                {lead.company_name}
                                                {(lead.status === 'generated' || lead.status === 'emailed') && (
                                                    <span className="bg-green-100 text-green-800 text-[9px] uppercase px-1.5 py-0.5 rounded font-bold inline-flex mt-1">Generated</span>
                                                )}
                                            </div>
                                            <div className="flex flex-col gap-1 mt-2">
                                                <a href={lead.website_url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center">
                                                    <Globe className="h-3 w-3 mr-1" /> {new URL(lead.website_url).hostname}
                                                </a>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                                                {/* Screenshot */}
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-muted-foreground"><ImageIcon className="h-3 w-3" /> Screenshot</div>
                                                        <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => handleSingleAssetGenerate(lead.id, 'screenshot')} disabled={isGenerating(lead.id, 'screenshot')}>
                                                            {isGenerating(lead.id, 'screenshot') ? <Loader2 className="h-3 w-3 animate-spin" /> : <Zap className="h-3 w-3" />}
                                                        </Button>
                                                    </div>
                                                    {lead.screenshot_filename ? (
                                                        <a href={`/storage/screenshots/${lead.screenshot_filename}`} target="_blank" rel="noreferrer" className="block relative group">
                                                            <img src={`/storage/screenshots/${lead.screenshot_filename}`} className="h-24 w-full object-cover border rounded bg-white shadow-sm" />
                                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded"><ExternalLink className="text-white h-4 w-4" /></div>
                                                        </a>
                                                    ) : (<div className="h-24 w-full bg-muted/20 border border-dashed rounded flex items-center justify-center text-[10px] text-muted-foreground italic">Pending...</div>)}
                                                </div>

                                                {/* Email */}
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-muted-foreground"><MessageSquare className="h-3 w-3" /> Email</div>
                                                        <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => handleSingleAssetGenerate(lead.id, 'email')} disabled={isGenerating(lead.id, 'email')}>
                                                            {isGenerating(lead.id, 'email') ? <Loader2 className="h-3 w-3 animate-spin" /> : <Zap className="h-3 w-3" />}
                                                        </Button>
                                                    </div>
                                                    <div className="relative group">
                                                        <textarea readOnly value={lead.email_text || ''} className="w-full h-24 text-[10px] p-2 border rounded bg-muted/5 font-mono resize-none" />
                                                        {lead.email_text && (<button onClick={() => navigator.clipboard.writeText(lead.email_text || '')} className="absolute top-1 right-1 bg-white border shadow-sm rounded p-1 opacity-0 group-hover:opacity-100 transition-opacity"><Copy className="h-3 w-3" /></button>)}
                                                    </div>
                                                </div>

                                                {/* LinkedIn */}
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-muted-foreground"><Linkedin className="h-3 w-3" /> LinkedIn</div>
                                                        <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => handleSingleAssetGenerate(lead.id, 'linkedin')} disabled={isGenerating(lead.id, 'linkedin')}>
                                                            {isGenerating(lead.id, 'linkedin') ? <Loader2 className="h-3 w-3 animate-spin" /> : <Zap className="h-3 w-3" />}
                                                        </Button>
                                                    </div>
                                                    <div className="relative group">
                                                        <textarea readOnly value={lead.linkedin_text || ''} className="w-full h-24 text-[10px] p-2 border rounded bg-muted/5 font-mono resize-none" />
                                                        {lead.linkedin_text && (<button onClick={() => navigator.clipboard.writeText(lead.linkedin_text || '')} className="absolute top-1 right-1 bg-white border shadow-sm rounded p-1 opacity-0 group-hover:opacity-100 transition-opacity"><Copy className="h-3 w-3" /></button>)}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {displayedLeads.length === 0 && (
                                    <tr>
                                        <td colSpan={3} className="px-6 py-12 text-center text-muted-foreground italic">
                                            No leads found. {!showGenerated && leads.length > 0 && "Try checking 'Show Generated'."}
                                            {leads.length === 0 && "Source from Google Maps or import a URL list above."}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>
            </div>
        </LeadsLayout>
    );
}
