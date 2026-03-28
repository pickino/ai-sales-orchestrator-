import { Link } from '@inertiajs/react';
import { index, lists, add } from '@/actions/App/Http/Controllers/LeadController';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem } from '@/types';

interface LeadsLayoutProps {
    children: React.ReactNode;
    activeTab: 'sourcing' | 'lists' | 'add';
    breadcrumbs: BreadcrumbItem[];
}

export default function LeadsLayout({ children, activeTab, breadcrumbs }: LeadsLayoutProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                <div className="flex items-center gap-4 border-b px-4 py-2">
                    <Link
                        href={index().url}
                        className={cn(
                            "px-4 py-2 text-sm font-medium transition-colors hover:text-primary",
                            activeTab === 'sourcing' ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
                        )}
                    >
                        Sourcing
                    </Link>
                    <Link
                        href={add().url}
                        className={cn(
                            "px-4 py-2 text-sm font-medium transition-colors hover:text-primary",
                            activeTab === 'add' ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
                        )}
                    >
                        Websites
                    </Link>
                    <Link
                        href={lists().url}
                        className={cn(
                            "px-4 py-2 text-sm font-medium transition-colors hover:text-primary",
                            activeTab === 'lists' ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
                        )}
                    >
                        Categories
                    </Link>
                </div>
                <div className="flex-1">
                    {children}
                </div>
            </div>
        </AppLayout>
    );
}
