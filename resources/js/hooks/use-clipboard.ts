import { useState, useCallback } from 'react';

export type CopiedValue = string | null;
export type CopyFn = (text: string) => Promise<boolean>;
export type UseClipboardReturn = [CopiedValue, CopyFn];

export function useClipboard(): UseClipboardReturn {
    const [copiedText, setCopiedText] = useState<CopiedValue>(null);

    const fallbackCopy = useCallback((text: string) => {
        try {
            const textArea = document.createElement("textarea");
            textArea.value = text;
            textArea.setAttribute('readonly', '');
            textArea.style.position = 'absolute';
            textArea.style.left = '-9999px';
            document.body.appendChild(textArea);
            
            textArea.select();
            textArea.setSelectionRange(0, 999999); // For iOS
            
            const successful = document.execCommand('copy');
            document.body.removeChild(textArea);
            
            if (successful) {
                console.log('Clipboard: execCommand success');
                setCopiedText(text);

                return true;
            }
            
            console.error('Clipboard: execCommand returned false');

            return false;
        } catch (err) {
            console.error('Clipboard: Fallback failed', err);

            return false;
        }
    }, []);

    const copy: CopyFn = useCallback((text) => {
        if (!text) {
return Promise.resolve(false);
}

        // 1. Try Modern API first (Requires HTTPS/Secure Context)
        if (window.isSecureContext && navigator?.clipboard?.writeText) {
            return navigator.clipboard.writeText(text)
                .then(() => {
                    console.log('Clipboard: navigator.clipboard success');
                    setCopiedText(text);

                    return true;
                })
                .catch((err) => {
                    console.warn('Clipboard: navigator.clipboard failed, trying fallback', err);

                    // Fallback to execCommand if the modern API throws an error
                    return fallbackCopy(text);
                });
        }

        // 2. Fallback (Works on HTTP, MUST be synchronous)
        const success = fallbackCopy(text);

        return Promise.resolve(success);
    }, [fallbackCopy]);

    return [copiedText, copy];
}
