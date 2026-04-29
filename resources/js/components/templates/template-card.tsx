import { Edit2, Trash2, Sparkles, FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface Template {
    id: number;
    name: string;
    type: 'template' | 'prompt';
    content: string;
    include_context: boolean;
}

interface Props {
    template: Template;
    onEdit: () => void;
    onDelete: () => void;
}

export function TemplateCard({ template, onEdit, onDelete }: Props) {
    return (
        <div className="p-6 flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                    <h4 className="font-bold">{template.name}</h4>
                    <Badge variant={template.type === 'prompt' ? 'default' : 'secondary'} className="text-[10px] uppercase">
                        {template.type === 'prompt' ? <Sparkles className="h-2 w-2 mr-1" /> : <FileText className="h-2 w-2 mr-1" />}
                        {template.type}
                    </Badge>
                    {template.include_context && (
                        <Badge variant="outline" className="text-[10px] uppercase border-primary/30 text-primary">
                            Context Enabled
                        </Badge>
                    )}
                </div>
                <div className="bg-muted/30 rounded p-3 border border-muted text-xs font-mono whitespace-pre-wrap max-h-32 overflow-y-auto">
                    {template.content}
                </div>
            </div>
            <div className="flex md:flex-col gap-2 justify-start">
                <Button variant="outline" size="icon" className="h-8 w-8" onClick={onEdit}>
                    <Edit2 className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={onDelete}>
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
