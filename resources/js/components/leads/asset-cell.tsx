import type { LucideIcon } from 'lucide-react';
import { Loader2, Zap, Maximize2, Check, Copy, ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface Props {
    title: string;
    icon: LucideIcon;
    isGenerating: boolean;
    onGenerate: (color?: string) => void;
    content?: string;
    filename?: string;
    type: 'image' | 'text';
    onMaximize?: () => void;
    onCopy?: () => void;
    isCopied?: boolean;
    updatedAt?: string;
    initialColor?: string;
}

export function AssetCell({
    title,
    icon: Icon,
    isGenerating,
    onGenerate,
    content,
    filename,
    type,
    onMaximize,
    onCopy,
    isCopied,
    updatedAt,
    initialColor
}: Props) {
    const [selectedColor, setSelectedColor] = useState<string>(initialColor || '#805ad5');
    const [isColorChanged, setIsColorChanged] = useState(false);

    useEffect(() => {
        if (initialColor && initialColor.startsWith('#')) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setSelectedColor(initialColor);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsColorChanged(false);
        }
    }, [initialColor]);

    const handleGenerateClick = () => {
        if (type === 'image') {
            const colorToSend = isColorChanged ? selectedColor : initialColor;
            onGenerate(colorToSend);
        } else {
            onGenerate();
        }
    };

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-muted-foreground">
                    <Icon className="h-3 w-3" /> {title}
                </div>
                <div className="flex items-center gap-1">
                    {type === 'text' && content && onMaximize && (
                        <Button variant="ghost" size="icon" className="h-5 w-5" onClick={onMaximize}>
                            <Maximize2 className="h-3 w-3" />
                        </Button>
                    )}
                    {type === 'image' && (
                        <input 
                            type="color" 
                            value={selectedColor}
                            onChange={(e) => {
                                setSelectedColor(e.target.value);
                                setIsColorChanged(true);
                            }}
                            className="h-5 w-5 p-0 border-0 rounded cursor-pointer"
                            title="Change Chatbot Theme Color"
                        />
                    )}
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-5 w-5" 
                        onClick={handleGenerateClick} 
                        disabled={isGenerating}
                        title={type === 'image' ? "Regenerate with selected color" : "Regenerate"}
                    >
                        {isGenerating ? <Loader2 className="h-3 w-3 animate-spin" /> : <Zap className="h-3 w-3" />}
                    </Button>
                </div>
            </div>

            {type === 'image' ? (
                filename ? (
                    <a 
                        href={`/storage/screenshots/${filename}?v=${updatedAt ? new Date(updatedAt).getTime() : ''}`} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="block relative group"
                    >
                        <img 
                            src={`/storage/screenshots/${filename}?v=${updatedAt ? new Date(updatedAt).getTime() : ''}`} 
                            className="h-24 w-full object-cover border rounded bg-white shadow-sm" 
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded">
                            <ExternalLink className="text-white h-4 w-4" />
                        </div>
                    </a>
                ) : (
                    <div className="h-24 w-full bg-muted/20 border border-dashed rounded flex items-center justify-center text-[10px] text-muted-foreground italic">
                        Pending...
                    </div>
                )
            ) : (
                <div className="relative group">
                    <textarea 
                        readOnly 
                        value={content || ''} 
                        className="w-full h-24 text-[10px] p-2 border rounded bg-muted/5 font-mono resize-none cursor-pointer" 
                        onClick={onMaximize} 
                    />
                    {content && onCopy && (
                        <button 
                            onClick={(e) => {
 e.stopPropagation(); onCopy(); 
}} 
                            className="absolute top-1 right-1 bg-white border shadow-sm rounded p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            {isCopied ? <Check className="h-3 w-3 text-green-600" /> : <Copy className="h-3 w-3" />}
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
