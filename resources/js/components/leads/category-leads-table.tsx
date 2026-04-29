import { ExternalLink, Play, Loader2, ImageIcon, MessageSquare, Linkedin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AssetCell } from './asset-cell';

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
    leads: Lead[];
    fillingId: number | null;
    onFillForm: (lead: Lead) => void;
    isGenerating: (id: number, type: string) => boolean;
    onGenerate: (id: number, type: 'screenshot' | 'email' | 'linkedin', color?: string) => void;
    onMaximize: (title: string, content: string) => void;
    onCopy: (text: string, id: string) => void;
    copiedId: string | null;
    }

    export function CategoryLeadsTable({
    leads,
    onFillForm,
    fillingId,
    isGenerating,
    onGenerate,
    onMaximize,
    onCopy,
    copiedId
    }: Props) {
    return (
        <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
                <tr>
                    <th className="px-6 py-3 w-1/4">Company Info</th>
                    <th className="px-6 py-3">Assets (Screenshot & Email)</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                </tr>
            </thead>
            <tbody>
                {leads.map((lead) => (
                    <tr key={lead.id} className="border-b last:border-0 hover:bg-muted/30">
                        <td className="px-6 py-4 space-y-1 align-top">
                            <div className="flex items-center gap-2">
                                <div className="font-bold text-foreground">{lead.company_name}</div>
                                {lead.brand_color && (
                                    <div 
                                        className="w-3 h-3 rounded-full border border-black/10 shadow-sm" 
                                        style={{ backgroundColor: lead.brand_color }}
                                        title={`Inferred brand color: ${lead.brand_color}`}
                                    />
                                )}
                            </div>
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
                        <td className="px-6 py-4 text-right align-top">
                            <Button 
                                size="sm" 
                                onClick={() => onFillForm(lead)}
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
    );
}
