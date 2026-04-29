import { Head, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { lists, fillForm, destroyCategory, generateSingle } from '@/actions/App/Http/Controllers/LeadController';
import { CategoryCard } from '@/components/leads/category-card';
import { CategoryLeadsTable } from '@/components/leads/category-leads-table';
import { ExtendedViewDialog } from '@/components/leads/extended-view-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useClipboard } from '@/hooks/use-clipboard';
import LeadsLayout from '@/layouts/leads-layout';

interface Lead {
    id: number;
    company_name: string;
    website_url: string;
    brand_color?: string;
    contact_page_url: string;
    email_text: string;
    linkedin_text: string;
    screenshot_filename: string;
    status: string;
    category_list: string;
    updated_at: string;
}

interface Props {
    groupedLeads: Record<string, Lead[]>;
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

export default function LeadsLists({ groupedLeads: initialGroupedLeads }: Props) {
    const [groupedLeads, setGroupedLeads] = useState(initialGroupedLeads);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [fillingId, setFillingId] = useState<number | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState<string | null>(null);
    const [generatingIds, setGeneratingIds] = useState<{id: number, type: string}[]>([]);
    const [extendedView, setExtendedView] = useState<{ title: string, content: string } | null>(null);
    const [, copy] = useClipboard();

    const handleFillForm = (lead: Lead) => {
        setFillingId(lead.id);
        router.post(fillForm({ lead: lead.id }).url, {}, {
            preserveScroll: true,
            onFinish: () => setFillingId(null)
        });
    };

    const handleSingleAssetGenerate = async (leadId: number, type: 'screenshot' | 'email' | 'linkedin', color?: string) => {
        setGeneratingIds(prev => [...prev, { id: leadId, type }]);

        try {
            const data = await fetchApi(generateSingle({ lead: leadId }).url, {
                generate_screenshot: type === 'screenshot',
                generate_email: type === 'email',
                generate_linkedin: type === 'linkedin',
                brand_color: color,
            });

            if (data.status === 'success') {
                setGroupedLeads(prev => {
                    const next = { ...prev };

                    if (selectedCategory) {
                        next[selectedCategory] = next[selectedCategory].map(l => l.id === leadId ? data.lead : l);
                    }

                    return next;
                });
            }
        } catch (err) {
            console.error(`Failed ${type} for lead ${leadId}`, err);
        } finally {
            setGeneratingIds(prev => prev.filter(item => !(item.id === leadId && item.type === type)));
        }
    };

    const isGenerating = (id: number, type: string) => generatingIds.some(item => item.id === id && item.type === type);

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

    const handleCopy = (text: string, id: string) => {
        copy(text).then(success => {
            if (success) {
                setCopiedId(id);
                setTimeout(() => setCopiedId(null), 2000);
            }
        });
    };

    if (!selectedCategory) {
        return (
            <LeadsLayout activeTab="lists" breadcrumbs={[{ title: 'Lists', href: lists().url }]}>
                <Head title="Lead Categories" />
                <div className="flex flex-col gap-6 p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Object.entries(groupedLeads).map(([category, leads]) => (
                            <CategoryCard 
                                key={category}
                                category={category}
                                count={leads.length}
                                onClick={() => setSelectedCategory(category)}
                                onDelete={(e) => handleDeleteCategory(e, category)}
                                isDeleting={isDeleting === category}
                            />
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
                        <CategoryLeadsTable 
                            leads={categoryLeads}
                            fillingId={fillingId}
                            onFillForm={handleFillForm}
                            isGenerating={isGenerating}
                            onGenerate={handleSingleAssetGenerate}
                            onMaximize={(title, content) => setExtendedView({ title, content })}
                            onCopy={handleCopy}
                            copiedId={copiedId}
                        />
                    </CardContent>
                </Card>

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
