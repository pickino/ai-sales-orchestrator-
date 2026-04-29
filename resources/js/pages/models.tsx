import { Head } from '@inertiajs/react';
import { Sparkles, Brain, Zap } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { models } from '@/routes';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'AI Models',
        href: models(),
    },
];

const modelData = [
    { name: 'Gemini 3.1 Pro', intelligence: 100, speed: 48, color: 'bg-blue-600' },
    { name: 'Gemini 3.1 Flash', intelligence: 90, speed: 96, color: 'bg-purple-600' },
    { name: 'Gemini 3.1 Flash-Lite', intelligence: 84, speed: 100, color: 'bg-cyan-500' },
    { name: 'Gemini 3.0 Pro', intelligence: 92, speed: 55, color: 'bg-indigo-600' },
    { name: 'Gemini 3.0 Flash', intelligence: 82, speed: 92, color: 'bg-emerald-500' },
    { name: 'Gemini 2.5 Pro', intelligence: 78, speed: 65, color: 'bg-slate-600' },
];

export default function Models() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="AI Models Comparison" />
            <div className="flex h-full flex-1 flex-col gap-8 p-6">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                        <Sparkles className="w-8 h-8 text-yellow-500" />
                        Gemini Models Comparison
                    </h1>
                    <p className="text-muted-foreground">
                        Detailed comparison of next-generation Gemini models in terms of reasoning capabilities and execution speed.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Intelligence Chart */}
                    <div className="flex flex-col gap-4 p-6 rounded-xl border border-sidebar-border bg-card shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                            <Brain className="w-5 h-5 text-blue-500" />
                            <h2 className="text-xl font-semibold">Intelligence & Reasoning</h2>
                        </div>
                        <div className="space-y-4">
                            {[...modelData].sort((a, b) => b.intelligence - a.intelligence).map((model) => (
                                <div key={model.name} className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">{model.name}</span>
                                        <span className="text-muted-foreground">{model.intelligence}/100</span>
                                    </div>
                                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full ${model.color} transition-all duration-1000 ease-out`}
                                            style={{ width: `${model.intelligence}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Speed Chart */}
                    <div className="flex flex-col gap-4 p-6 rounded-xl border border-sidebar-border bg-card shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                            <Zap className="w-5 h-5 text-yellow-500" />
                            <h2 className="text-xl font-semibold">Speed & Latency</h2>
                        </div>
                        <div className="space-y-4">
                            {[...modelData].sort((a, b) => b.speed - a.speed).map((model) => (
                                <div key={model.name} className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">{model.name}</span>
                                        <span className="text-muted-foreground">{model.speed}/100</span>
                                    </div>
                                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full ${model.color} transition-all duration-1000 ease-out`}
                                            style={{ width: `${model.speed}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Summary Table */}
                <div className="rounded-xl border border-sidebar-border overflow-hidden bg-card">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-muted/50 border-b border-sidebar-border">
                                <th className="p-4 font-semibold">Model Name</th>
                                <th className="p-4 font-semibold text-center">Class</th>
                                <th className="p-4 font-semibold text-center">Intelligence</th>
                                <th className="p-4 font-semibold text-center">Speed</th>
                                <th className="p-4 font-semibold">Best For</th>
                            </tr>
                        </thead>
                        <tbody>
                            {modelData.map((model) => (
                                <tr key={model.name} className="border-b border-sidebar-border last:border-0 hover:bg-muted/30 transition-colors">
                                    <td className="p-4 font-medium">{model.name}</td>
                                    <td className="p-4 text-center">
                                        <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                                            model.name.includes('Pro') 
                                                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' 
                                                : model.name.includes('Lite')
                                                ? 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300'
                                                : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
                                        }`}>
                                            {model.name.includes('Pro') ? 'Pro' : model.name.includes('Lite') ? 'Lite' : 'Flash'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center">{model.intelligence}</td>
                                    <td className="p-4 text-center">{model.speed}</td>
                                    <td className="p-4 text-sm text-muted-foreground">
                                        {model.name.includes('Pro') 
                                            ? 'Complex reasoning, coding, and agentic workflows.' 
                                            : model.name.includes('Lite')
                                            ? 'High-volume efficiency and low-latency classification.'
                                            : 'Real-time applications, chat, and high-throughput tasks.'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
