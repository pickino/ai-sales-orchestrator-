import { Folder, Loader2, Trash2, ChevronRight } from 'lucide-react';
import { Badge as UIByadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface Props {
    category: string;
    count: number;
    onClick: () => void;
    onDelete: (e: React.MouseEvent) => void;
    isDeleting: boolean;
}

export function CategoryCard({ category, count, onClick, onDelete, isDeleting }: Props) {
    return (
        <Card 
            className="cursor-pointer hover:border-primary transition-colors group"
            onClick={onClick}
        >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Folder className="h-5 w-5 text-muted-foreground" />
                    {category || 'Uncategorized'}
                </CardTitle>
                <div className="flex items-center gap-2">
                    <UIByadge variant="secondary">{count}</UIByadge>
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={onDelete}
                        disabled={isDeleting}
                    >
                        {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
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
    );
}
