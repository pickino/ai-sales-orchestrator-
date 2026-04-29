import { Head, useForm, router } from '@inertiajs/react';
import { PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { store, update, destroy as destroyAction } from '@/actions/App/Http/Controllers/TemplateController';
import { TemplateCard } from '@/components/templates/template-card';
import { TemplateForm } from '@/components/templates/template-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';

interface Template {
    id: number;
    name: string;
    type: 'template' | 'prompt';
    content: string;
    include_context: boolean;
}

interface Props {
    templates: Template[];
}

export default function TemplatesIndex({ templates }: Props) {
    const [editingId, setEditingId] = useState<number | null>(null);
    
    const { data, setData, post, patch, processing, reset } = useForm({
        name: '',
        type: 'template' as 'template' | 'prompt',
        content: '',
        include_context: false,
    });

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        post(store().url, {
            onSuccess: () => reset(),
        });
    };

    const handleUpdate = (e: React.FormEvent, templateId: number) => {
        e.preventDefault();
        patch(update({ template: templateId }).url, {
            onSuccess: () => setEditingId(null),
        });
    };

    const startEditing = (template: Template) => {
        setEditingId(template.id);
        setData({
            name: template.name,
            type: template.type,
            content: template.content,
            include_context: template.include_context,
        });
    };

    const cancelEditing = () => {
        setEditingId(null);
        reset();
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this template?')) {
            router.delete(destroyAction({ template: id }).url);
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'AI Prompts & Templates', href: '/templates' }]}>
            <Head title="AI Prompts & Templates" />
            <div className="flex flex-col gap-6 p-6">
                
                {/* Create New Card */}
                {!editingId && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <PlusCircle className="h-4 w-4" />
                                Create New Template or AI Prompt
                            </CardTitle>
                            <CardDescription>
                                Templates use placeholders like [Company Name]. AI Prompts are instructions for the LLM.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <TemplateForm 
                                data={data}
                                setData={setData}
                                onSubmit={handleCreate}
                                processing={processing}
                                buttonText="Save Template"
                            />
                        </CardContent>
                    </Card>
                )}

                {/* Templates List */}
                <div className="grid grid-cols-1 gap-6">
                    <h3 className="text-sm font-bold uppercase text-muted-foreground tracking-wider">Your Library</h3>
                    {templates.map(template => (
                        <Card key={template.id} className={editingId === template.id ? 'border-primary shadow-md' : ''}>
                            <CardContent className="p-0">
                                {editingId === template.id ? (
                                    <div className="p-6">
                                        <TemplateForm 
                                            data={data}
                                            setData={setData}
                                            onSubmit={(e) => handleUpdate(e, template.id)}
                                            processing={processing}
                                            buttonText="Save Changes"
                                            onCancel={cancelEditing}
                                        />
                                    </div>
                                ) : (
                                    <TemplateCard 
                                        template={template}
                                        onEdit={() => startEditing(template)}
                                        onDelete={() => handleDelete(template.id)}
                                    />
                                )}
                            </CardContent>
                        </Card>
                    ))}
                    {templates.length === 0 && (
                        <div className="py-12 text-center text-muted-foreground italic">
                            No templates found. Create your first one above!
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
