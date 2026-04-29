import { Zap, Sparkles, FileText, Tags, Copy, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Template {
    id: number;
    name: string;
    type: 'template' | 'prompt';
}

interface BulkConfig {
    category_list?: string;
    template_id: string | number;
    linkedin_template_id: string | number;
    generate_screenshot: boolean;
    generate_email: boolean;
    generate_linkedin: boolean;
    update_category: string;
}

interface Props {
    selectedCount: number;
    isBulkProcessing: boolean;
    progress: { current: number; total: number };
    bulkConfig: BulkConfig;
    setBulkConfig: (config: (prev: BulkConfig) => BulkConfig) => void;
    templates: Template[];
    categories: string[];
    onBulkGenerate: () => void;
    onBulkSetCategory: () => void;
    onBulkCopyDomains?: () => void;
    onBulkOpenDomains?: () => void;
}

export function BulkActions({
    selectedCount,
    isBulkProcessing,
    progress,
    bulkConfig,
    setBulkConfig,
    templates,
    categories,
    onBulkGenerate,
    onBulkSetCategory,
    onBulkCopyDomains,
    onBulkOpenDomains
}: Props) {
    if (selectedCount === 0 && !isBulkProcessing) {
return null;
}

    const hasCategoryList = typeof bulkConfig.category_list !== 'undefined';

    return (
        <Card className="bg-primary/5 border-primary/20 shadow-lg">
            <CardContent className="py-6 flex flex-col gap-6">
                <div className="flex flex-col md:flex-row md:items-end gap-6">
                    <div className="flex-1 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-semibold flex items-center gap-2">
                                <Zap className="h-4 w-4 text-yellow-500" />
                                Bulk Processing ({selectedCount} leads selected)
                            </h3>
                            <div className="flex items-center gap-4">
                                {!isBulkProcessing && onBulkCopyDomains && (
                                    <Button variant="outline" size="sm" onClick={onBulkCopyDomains} className="h-8 text-xs">
                                        <Copy className="h-3 w-3 mr-2" /> Copy Domains
                                    </Button>
                                )}
                                {!isBulkProcessing && onBulkOpenDomains && (
                                    <Button variant="outline" size="sm" onClick={onBulkOpenDomains} className="h-8 text-xs">
                                        <ExternalLink className="h-3 w-3 mr-2" /> Open Domains
                                    </Button>
                                )}
                                {isBulkProcessing && (
                                    <span className="text-xs font-mono">{progress.current} / {progress.total}</span>
                                )}
                            </div>
                        </div>
                        
                        {!isBulkProcessing && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {hasCategoryList && (
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold uppercase text-muted-foreground">Category</label>
                                        <Input 
                                            placeholder="e.g. Lawyers" 
                                            value={bulkConfig.category_list}
                                            onChange={(e) => setBulkConfig(prev => ({ ...prev, category_list: e.target.value }))}
                                            className="h-9"
                                        />
                                    </div>
                                )}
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
                                                <SelectItem key={t.id} value={String(t.id)}>
                                                    <div className="flex items-center gap-2">
                                                        {t.type === 'prompt' ? <Sparkles className="h-3 w-3 text-primary" /> : <FileText className="h-3 w-3 text-muted-foreground" />}
                                                        {t.name}
                                                    </div>
                                                </SelectItem>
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
                                                <SelectItem key={t.id} value={String(t.id)}>
                                                    <div className="flex items-center gap-2">
                                                        {t.type === 'prompt' ? <Sparkles className="h-3 w-3 text-primary" /> : <FileText className="h-3 w-3 text-muted-foreground" />}
                                                        {t.name}
                                                    </div>
                                                </SelectItem>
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
                                onClick={onBulkGenerate}
                                disabled={hasCategoryList && !bulkConfig.category_list}
                            >
                                <Zap className="mr-2 h-4 w-4" />
                                Run Generation
                            </Button>
                        </div>
                    )}
                </div>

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
                                <Button variant="outline" size="sm" onClick={onBulkSetCategory} disabled={!bulkConfig.update_category}>
                                    Apply to Selection
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
