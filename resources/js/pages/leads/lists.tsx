import { Head, router } from '@inertiajs/react';
import { ExternalLink, Loader2, Play, Copy, Check, ChevronRight, Folder, ArrowLeft, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { lists, fillForm, destroyCategory } from '@/actions/App/Http/Controllers/LeadController';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import LeadsLayout from '@/layouts/leads-layout';

interface Lead {
    id: number;
    company_name: string;
    website_url: string;
    contact_page_url: string;
    email_text: string;
    screenshot_filename: string;
    status: string;
    category_list: string;
}

interface Props {
    groupedLeads: Record<string, Lead[]>;
}

export default function LeadsLists({ groupedLeads }: Props) {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [fillingId, setFillingId] = useState<number | null>(null);
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [isDeleting, setIsDeleting] = useState<string | null>(null);

    const handleFillForm = (lead: Lead) => {
        setFillingId(lead.id);
        router.post(fillForm({ lead: lead.id }).url, {}, {
            preserveScroll: true,
            onFinish: () => setFillingId(null)
        });
    };

    const handleDeleteCategory = (e: React.MouseEvent, category: string) => {
        e.stopPropagation();

        if (!confirm(`Are you sure you want to delete the category "${category}" and all its leads?`)) {
return;
}
        
        setIsDeleting(category);
        router.post(destroyCategory().url, { category }, {
            onFinish: () => setIsDeleting(null)
        });
    };

    const handleCopy = (text: string, id: number) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    if (!selectedCategory) {
        return (
            <LeadsLayout activeTab="lists" breadcrumbs={[{ title: 'Lists', href: lists().url }]}>
                <Head title="Lead Categories" />
                <div className="flex flex-col gap-6 p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Object.entries(groupedLeads).map(([category, leads]) => (
                            <Card 
                                key={category} 
                                className="cursor-pointer hover:border-primary transition-colors group"
                                onClick={() => setSelectedCategory(category)}
                            >
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                                        <Folder className="h-5 w-5 text-muted-foreground" />
                                        {category || 'Uncategorized'}
                                    </CardTitle>
                                    <div className="flex items-center gap-2">
                                        <Badge variant="secondary">{leads.length}</Badge>
                                        <Button 
                                            variant="ghost" 
                                            size="icon" 
                                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                            onClick={(e) => handleDeleteCategory(e, category)}
                                            disabled={isDeleting === category}
                                        >
                                            {isDeleting === category ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                                        </Button>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>Click to view leads and generated outreach assets for this list.</CardDescription>
                                    <div className="mt-4 flex justify-end">
                                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        {Object.keys(groupedLeads).length === 0 && (
                            <div className="col-span-full py-12 text-center text-muted-foreground italic">
                                No lists found.
                            </div>
                        )}
                    </div>
                </div>
            </LeadsLayout>
        );
    }

    const categoryLeads = groupedLeads[selectedCategory] || [];

    return (
        <LeadsLayout activeTab="lists" breadcrumbs={[
            { title: 'Lists', href: lists().url },
            { title: selectedCategory || 'Uncategorized', href: '#' }
        ]}>
            <Head title={`${selectedCategory || 'Uncategorized'} - Leads`} />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center gap-4 mb-2">
                    <Button variant="outline" size="sm" onClick={() => setSelectedCategory(null)}>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Lists
                    </Button>
                    <h2 className="text-2xl font-bold">{selectedCategory || 'Uncategorized'}</h2>
                    <Badge variant="secondary">{categoryLeads.length} leads</Badge>
                </div>

                <Card>
                    <CardContent className="p-0">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-3 w-1/4">Company Info</th>
                                    <th className="px-6 py-3">Assets (Screenshot & Email)</th>
                                    <th className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categoryLeads.map((lead) => (
                                    <tr key={lead.id} className="border-b last:border-0 hover:bg-muted/30">
                                        <td className="px-6 py-4 space-y-1 align-top">
                                            <div className="font-bold text-foreground">{lead.company_name}</div>
                                            <div className="flex items-center gap-2 mt-1">
                                                {lead.status === 'generated' || lead.status === 'emailed' ? (
                                                    <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100 uppercase text-[9px] px-1 py-0">Generated</Badge>
                                                ) : null}
                                            </div>
                                            <a href={lead.website_url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center mt-2">
                                                Website <ExternalLink className="h-3 w-3 ml-1" />
                                            </a>
                                            {lead.contact_page_url && (
                                                <a href={lead.contact_page_url} target="_blank" rel="noreferrer" className="text-xs text-green-600 hover:underline flex items-center">
                                                    Contact Page <ExternalLink className="h-3 w-3 ml-1" />
                                                </a>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            {lead.screenshot_filename || lead.email_text ? (
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        {lead.screenshot_filename ? (
                                                            <a href={`/storage/screenshots/${lead.screenshot_filename}`} target="_blank" rel="noreferrer">
                                                                <img 
                                                                    src={`/storage/screenshots/${lead.screenshot_filename}`} 
                                                                    alt="Widget" 
                                                                    className="h-32 w-full object-cover border rounded shadow-sm bg-white hover:scale-[1.02] transition-transform" 
                                                                />
                                                            </a>
                                                        ) : (
                                                            <div className="h-32 w-full flex items-center justify-center border border-dashed rounded bg-muted/20 text-xs text-muted-foreground">No Screenshot</div>
                                                        )}
                                                    </div>
                                                    <div className="relative group">
                                                        <textarea 
                                                            readOnly 
                                                            value={lead.email_text || ''} 
                                                            placeholder="No email generated..."
                                                            className="w-full h-32 text-[11px] p-2 border rounded bg-muted/20 font-mono resize-none"
                                                        />
                                                        {lead.email_text && (
                                                            <button 
                                                                onClick={() => handleCopy(lead.email_text || '', lead.id)}
                                                                className="absolute top-2 right-2 p-1.5 bg-white border shadow-sm rounded-md transition-all hover:bg-muted"
                                                            >
                                                                {copiedId === lead.id ? <Check className="h-3 w-3 text-green-600" /> : <Copy className="h-3 w-3" />}
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="text-muted-foreground text-xs italic">Assets not generated yet.</div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right align-top">
                                            <Button 
                                                size="sm" 
                                                onClick={() => handleFillForm(lead)}
                                                disabled={!lead.contact_page_url || fillingId === lead.id}
                                                className="bg-primary text-primary-foreground"
                                            >
                                                {fillingId === lead.id ? (
                                                    <Loader2 className="h-4 w-4 animate-spin mr-1" />
                                                ) : (
                                                    <Play className="h-3 w-3 mr-1" />
                                                )}
                                                Auto-Fill
                                            </Button>
                                            {lead.status === 'emailed' && (
                                                <div className="text-[10px] text-green-600 font-medium mt-1 uppercase">Opened</div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>
            </div>
        </LeadsLayout>
    );
}
