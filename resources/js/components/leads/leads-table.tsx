import { Globe, ImageIcon, MessageSquare, Linkedin } from 'lucide-react';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { AssetCell } from './asset-cell';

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

interface Props {
    leads: Lead[];
    selectedLeads: number[];
    onToggleLead: (id: number) => void;
    onToggleAll: () => void;
    showGenerated: boolean;
    setShowGenerated: (show: boolean) => void;
    isGenerating: (id: number, type: string) => boolean;
    onGenerate: (id: number, type: 'screenshot' | 'email' | 'linkedin', color?: string) => void;
    onMaximize: (title: string, content: string) => void;
    onCopy: (text: string, id: string) => void;
    copiedId: string | null;
}

export function LeadsTable({
    leads,
    selectedLeads,
    onToggleLead,
    onToggleAll,
    showGenerated,
    setShowGenerated,
    isGenerating,
    onGenerate,
    onMaximize,
    onCopy,
    copiedId
}: Props) {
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

    return (
        <Card>
            <div className="flex flex-row items-center justify-between p-4 border-b">
                <CardTitle className="text-base flex items-center gap-2">
                    Google Maps Leads
                    <span className="bg-muted text-muted-foreground text-xs py-0.5 px-2 rounded-full font-medium">
                        {leads.length} found
                    </span>
                </CardTitle>
                <label className="flex items-center gap-2 text-sm cursor-pointer font-medium select-none">
                    <Checkbox 
                        checked={showGenerated} 
                        onCheckedChange={(v) => setShowGenerated(!!v)} 
                    />
                    Show Generated
                </label>
            </div>
            <CardContent className="p-0 overflow-x-auto">
                <table className="w-full text-sm text-left min-w-[800px]">
                    <thead className="bg-muted/50 text-muted-foreground uppercase text-[10px] font-bold">
                        <tr>
                            <th className="px-4 py-3 w-10">
                                <Checkbox 
                                    checked={selectedLeads.length === displayedLeads.length && displayedLeads.length > 0}
                                    onCheckedChange={onToggleAll}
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
                                        onCheckedChange={() => onToggleLead(lead.id)}
                                    />
                                </td>
                                <td className="px-6 py-4 align-top w-1/4">
                                    <div className="font-bold text-foreground text-sm flex flex-col items-start gap-1">
                                        <div className="flex items-center gap-2">
                                            {lead.company_name}
                                            {lead.brand_color && (
                                                <div 
                                                    className="w-3 h-3 rounded-full border border-black/10 shadow-sm" 
                                                    style={{ backgroundColor: lead.brand_color }}
                                                    title={`Inferred brand color: ${lead.brand_color}`}
                                                />
                                            )}
                                        </div>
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
                                        <AssetCell 
                                            title="Screenshot"
                                            icon={ImageIcon}
                                            isGenerating={isGenerating(lead.id, 'screenshot')}
                                            onGenerate={(color) => onGenerate(lead.id, 'screenshot', color)}
                                            filename={lead.screenshot_filename}
                                            type="image"
                                            updatedAt={lead.updated_at}
                                            initialColor={lead.brand_color}
                                        />
                                        <AssetCell 
                                            title="Email"
                                            icon={MessageSquare}
                                            isGenerating={isGenerating(lead.id, 'email')}
                                            onGenerate={() => onGenerate(lead.id, 'email')}
                                            content={lead.email_text}
                                            type="text"
                                            onMaximize={() => lead.email_text && onMaximize(`${lead.company_name} - Email`, lead.email_text)}
                                            onCopy={() => lead.email_text && onCopy(lead.email_text, `${lead.id}-email`)}
                                            isCopied={copiedId === `${lead.id}-email`}
                                        />
                                        <AssetCell 
                                            title="LinkedIn"
                                            icon={Linkedin}
                                            isGenerating={isGenerating(lead.id, 'linkedin')}
                                            onGenerate={() => onGenerate(lead.id, 'linkedin')}
                                            content={lead.linkedin_text}
                                            type="text"
                                            onMaximize={() => lead.linkedin_text && onMaximize(`${lead.company_name} - LinkedIn`, lead.linkedin_text)}
                                            onCopy={() => lead.linkedin_text && onCopy(lead.linkedin_text, `${lead.id}-li`)}
                                            isCopied={copiedId === `${lead.id}-li`}
                                        />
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
    );
}
