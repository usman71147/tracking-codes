import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import Button from '@/components/ui/Button';
import TrackingCodeFormFields from '@/components/TrackingCodeFormFields';
import T from '@/components/T';

export default function Create() {
    const { data, setData, post, processing, errors, setError, clearErrors } = useForm({
        name: '',
        script: '',
        active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const trimmedScript = data.script.trim();
        const hasScriptTags =
            trimmedScript.toLowerCase().startsWith('<script') ||
            trimmedScript.toLowerCase().endsWith('</script>');

        if (hasScriptTags) {
            setError('script', 'Paste only the code contents without surrounding <script> tags.');
            return;
        }

        clearErrors('script');
        post('/settings/tracking-codes');
    };

    return (
        <>
            <Head title="Create Tracking Code" />
            
            <div className="max-w-3xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="mb-6">
                        <Link
                            href="/settings/tracking-codes"
                            className="text-sm text-gray-600 hover:text-gray-900"
                        >
                            ← <T>Back to Tracking Codes</T>
                        </Link>
                    </div>

                    <h1 className="text-2xl font-bold text-gray-900 mb-6">
                        <T>Create Tracking Code</T>
                    </h1>

                    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <TrackingCodeFormFields
                            name={data.name}
                            script={data.script}
                            active={data.active}
                            errors={errors}
                            onNameChange={(value) => setData('name', value)}
                            onScriptChange={(value) => setData('script', value)}
                            onActiveChange={(value) => setData('active', value)}
                        />

                        <div className="flex justify-end gap-2 mt-6">
                            <Link href="/settings/tracking-codes">
                                <Button type="button" variant="outline">
                                    <T>Cancel</T>
                                </Button>
                            </Link>
                            <Button type="submit" variant="primary" disabled={processing}>
                                <T>Create</T>
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

