import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface Props {
    query: string;
    setQuery: (query: string) => void;
    isSourcing: boolean;
    sourceProgress: { found: number; limit: number };
    onSource: (e: React.FormEvent) => void;
    onTestFastAPI: () => void;
}

export function SourcingBar({ query, setQuery, isSourcing, sourceProgress, onSource, onTestFastAPI }: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                    <Search className="h-4 w-4" />
                    Google Maps Source
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={onSource} className="flex gap-2">
                    <Input 
                        placeholder="e.g. Lawyers in NYC" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="flex-1"
                        required
                    />
                    <Button type="submit" disabled={isSourcing} size="sm">
                        {isSourcing ? `Finding... ${sourceProgress.found}` : "Source"}
                    </Button>
                    <Button type="button" variant="outline" onClick={onTestFastAPI} size="sm">
                        Test FastAPI
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
