import { Sparkles, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

interface Props {
    data: {
        name: string;
        type: 'template' | 'prompt';
        content: string;
        include_context: boolean;
    };
    setData: (key: string, value: any) => void;
    onSubmit: (e: React.FormEvent) => void;
    processing: boolean;
    buttonText: string;
    onCancel?: () => void;
}

export function TemplateForm({ data, setData, onSubmit, processing, buttonText, onCancel }: Props) {
    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-muted-foreground">Name</label>
                    <Input 
                        placeholder="e.g. Lawyers Cold Email Prompt" 
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                        required
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-muted-foreground">Type</label>
                    <Select 
                        value={data.type} 
                        onValueChange={val => setData('type', val as 'template' | 'prompt')}
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="template">Regular Template (Placeholders)</SelectItem>
                            <SelectItem value="prompt">AI Prompt (Instructions)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase text-muted-foreground">
                        {data.type === 'prompt' ? 'AI Instruction / Prompt' : 'Template Content'}
                    </label>
                    {data.type === 'prompt' && (
                        <label className="flex items-center gap-2 text-xs cursor-pointer bg-primary/5 px-2 py-1 rounded border border-primary/10">
                            <Checkbox 
                                checked={data.include_context} 
                                onCheckedChange={v => setData('include_context', !!v)} 
                            />
                            <span className="flex items-center gap-1 font-semibold text-primary">
                                Include Website Context <Sparkles className="h-3 w-3" />
                            </span>
                        </label>
                    )}
                </div>
                <Textarea 
                    placeholder={data.type === 'prompt' 
                        ? "Write a short, punchy email for a law firm. Mention that I love their work in [Practice Area]. Ask for a 15 min call." 
                        : "Hi, we can help [Company Name] with their [Practice Area] needs..."}
                    value={data.content}
                    onChange={e => setData('content', e.target.value)}
                    className="min-h-[120px] text-sm"
                    required
                />
                {data.type === 'prompt' && data.include_context && (
                    <p className="text-[10px] text-muted-foreground italic flex items-center gap-1">
                        <HelpCircle className="h-3 w-3" /> When enabled, the AI will also receive the landing page text to personalize the message.
                    </p>
                )}
            </div>

            <div className="flex justify-end gap-2">
                {onCancel && (
                    <Button type="button" variant="outline" size="sm" onClick={onCancel}>
                        Cancel
                    </Button>
                )}
                <Button type="submit" disabled={processing} size={onCancel ? 'sm' : 'default'}>
                    {buttonText}
                </Button>
            </div>
        </form>
    );
}
