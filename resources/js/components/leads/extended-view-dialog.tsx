import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

interface Props {
    view: { title: string, content: string } | null;
    setView: (view: { title: string, content: string } | null) => void;
    onCopy: (text: string, id: string) => void;
    copiedId: string | null;
}

export function ExtendedViewDialog({ view, setView, onCopy, copiedId }: Props) {
    return (
        <Dialog open={!!view} onOpenChange={(open) => !open && setView(null)}>
            <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle className="flex items-center justify-between">
                        {view?.title}
                        <Button variant="outline" size="sm" onClick={() => view && onCopy(view.content, 'dialog-copy')}>
                            {copiedId === 'dialog-copy' ? <Check className="h-4 w-4 mr-2 text-green-600" /> : <Copy className="h-4 w-4 mr-2" />}
                            Copy Result
                        </Button>
                    </DialogTitle>
                    <DialogDescription>
                        Review and copy the generated outreach content below.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex-1 overflow-auto mt-4">
                    <div className="p-6 bg-muted/30 rounded-lg border font-mono text-lg leading-relaxed whitespace-pre-wrap">
                        {view?.content}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
