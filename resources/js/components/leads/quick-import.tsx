import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

interface Props {
    show: boolean;
    setShow: (show: boolean) => void;
    urls: string;
    setUrls: (urls: string) => void;
    isImporting: boolean;
    onImport: (e: React.FormEvent) => void;
}

export function QuickImport({ show, setShow, urls, setUrls, isImporting, onImport }: Props) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="flex items-center gap-2 text-base">
                    <PlusCircle className="h-4 w-4" />
                    Import URL List
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShow(!show)}>
                    {show ? 'Hide' : 'Show'}
                </Button>
            </CardHeader>
            <CardContent>
                {show ? (
                    <form onSubmit={onImport} className="space-y-2">
                        <Textarea 
                            placeholder="one-url-per-line.com"
                            value={urls}
                            onChange={(e) => setUrls(e.target.value)}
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
    );
}
