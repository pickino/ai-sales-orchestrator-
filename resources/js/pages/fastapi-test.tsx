import { Head } from '@inertiajs/react';
import { Activity, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { useFastApi } from '@/lib/api-client';
import { fastapiTest } from '@/routes';

export default function FastApiTest() {
    const { callApi } = useFastApi();
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [data, setData] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const checkConnection = async () => {
        setStatus('loading');
        setError(null);

        try {
            const result = await callApi('/health');
            setData(result);
            setStatus('success');
        } catch (err: any) {
            setError(err.message);
            setStatus('error');
        }
    };

    const breadcrumbs = [
        {
            title: 'FastAPI Test',
            href: fastapiTest().url,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="FastAPI Test" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="max-w-md">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Activity className="h-5 w-5" />
                                FastAPI Connection Test
                            </CardTitle>
                            <CardDescription>
                                Verify that the Laravel frontend can communicate with the FastAPI service.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4">
                                <Button onClick={checkConnection} disabled={status === 'loading'}>
                                    {status === 'loading' ? 'Checking...' : 'Check Connection'}
                                </Button>

                                {status === 'success' && (
                                    <div className="flex items-center gap-1 text-green-600 font-medium">
                                        <CheckCircle2 className="h-4 w-4" />
                                        Connected
                                    </div>
                                )}

                                {status === 'error' && (
                                    <div className="flex items-center gap-1 text-red-600 font-medium">
                                        <XCircle className="h-4 w-4" />
                                        Failed
                                    </div>
                                )}
                            </div>

                            {data && (
                                <div className="rounded-md bg-muted p-3">
                                    <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
                                </div>
                            )}

                            {error && (
                                <div className="rounded-md bg-red-50 p-3 text-xs text-red-600 border border-red-100">
                                    {error}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
