import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

interface Props {
    urls: string;
    setUrls: (urls: string) => void;
    selectedCategory: string;
    setSelectedCategory: (cat: string) => void;
    newCategory: string;
    setNewCategory: (cat: string) => void;
    categories: string[];
    isImporting: boolean;
    onImport: (e: React.FormEvent) => void;
}

export function ManualImport({
    urls,
    setUrls,
    selectedCategory,
    setSelectedCategory,
    newCategory,
    setNewCategory,
    categories,
    isImporting,
    onImport
}: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                    <PlusCircle className="h-4 w-4" />
                    Import Websites
                </CardTitle>
                <CardDescription>Paste your URLs below. One per line.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={onImport} className="space-y-4">
                    <Textarea 
                        placeholder="google.com&#10;Apple, apple.com"
                        value={urls}
                        onChange={(e) => setUrls(e.target.value)}
                        className="min-h-[100px] text-xs font-mono"
                        required
                    />
                    <div className="flex flex-wrap items-center gap-4 border-t pt-4">
                        <div className="flex-1 flex items-center gap-2 min-w-[200px]">
                            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                                <SelectTrigger className="h-9">
                                    <SelectValue placeholder="Existing List" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map(cat => (
                                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <span className="text-muted-foreground text-xs font-bold">OR</span>
                            <Input 
                                placeholder="New List Name" 
                                value={newCategory}
                                onChange={(e) => setNewCategory(e.target.value)}
                                className="h-9"
                            />
                        </div>
                        <Button type="submit" size="sm" disabled={isImporting}>
                            {isImporting ? 'Importing...' : 'Add to List'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
