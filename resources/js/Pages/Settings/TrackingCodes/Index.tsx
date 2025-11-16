import { useState, useEffect } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import Button from '@/components/ui/Button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/Dialog';
import { T, useTranslate } from '@tolgee/react';
import Layout from '@/components/Layout';

interface TrackingCode {
    id: number;
    name: string;
    script: string;
    active: boolean;
    created_at: string;
    updated_at: string;
}

interface Props {
    trackingCodes: TrackingCode[];
}

export default function Index({ trackingCodes }: Props) {
    const { t } = useTranslate();
    const { flash } = usePage().props as { flash?: { success?: string; error?: string } };
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [trackingCodeToDelete, setTrackingCodeToDelete] = useState<TrackingCode | null>(null);

    // Handle flash messages
    useEffect(() => {
        if (flash?.error) {
            toast.error(flash.error, {
                duration: 5000,
            });
        }
        if (flash?.success) {
            toast.success(flash.success, {
                duration: 3000,
            });
        }
    }, [flash]);

    const handleDelete = (trackingCode: TrackingCode) => {
        setTrackingCodeToDelete(trackingCode);
        setDeleteDialogOpen(true);
    };

    const confirmDelete = () => {
        if (trackingCodeToDelete) {
            router.delete(`/settings/tracking-codes/${trackingCodeToDelete.id}`, {
                onSuccess: () => {
                    setDeleteDialogOpen(false);
                    setTrackingCodeToDelete(null);
                },
                onError: () => {
                    toast.error(t('tracking_codes.delete_error', 'Failed to delete tracking code. Please try again.'));
                },
            });
        }
    };

    return (
        <Layout>
            <Head title={t('tracking_codes.title', 'Tracking Codes')} />

            <div className="flex justify-end">
                <Button
                    asChild
                    variant="primary"
                    className="gap-2 px-4 max-sm:w-full max-sm:px-2 max-sm:text-sm"
                >
                    <Link href="/settings/tracking-codes/create">
                        <Plus className="size-4 text-white" />
                        <T keyName="tracking_codes.add" defaultValue="Add Tracking Code" />
                    </Link>
                </Button>
            </div>

            <div className="h-6" />

            <div>
                {trackingCodes.length <= 0 && (
                    <div className="mt-6 text-center">
                        <p className="text-sm font-semibold">
                            <T keyName="tracking_codes.empty.title" defaultValue="No tracking codes yet" />
                        </p>
                        <div className="h-2" />
                        <p className="text-sm text-gray-600">
                            <T keyName="tracking_codes.empty.description" defaultValue="Create your first tracking code to start tracking your customers." />
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 empty:hidden">
                    {trackingCodes.map((trackingCode) => (
                        <div
                            key={trackingCode.id}
                            className="flex flex-col rounded-md border border-gray-100 bg-white p-6 shadow-[0px_2px_4px_0px_hsla(0,0%,0%,0.05),0px_1px_2px_0px_hsla(0,0%,0%,0.06)] max-sm:select-none"
                        >
                            {/* Ticket cutout on the left */}
                            <div className="hidden sm:block relative">
                                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white rounded-full -ml-2 z-10"></div>
                            </div>

                            {/* Main content row */}
                            <div className="flex max-md:flex-col max-md:items-start max-md:gap-4 flex-row flex-wrap items-center w-full">
                                {/* Title/Script Preview */}
                                <div className="flex flex-col min-w-0 w-full max-md:w-full md:w-2/5">
                                    <div className="flex flex-row items-center gap-2 mb-1 flex-wrap">
                                        <Link
                                            href={`/settings/tracking-codes/${trackingCode.id}/edit`}
                                        >
                                            <h3 className="text-xl truncate font-bold text-gray-900 whitespace-nowrap">
                                                {trackingCode.name}
                                            </h3>
                                        </Link>
                                        <span
                                            className={`inline-flex items-center rounded-full border px-2 py-[2px] text-[10px] font-medium ${
                                                trackingCode.active
                                                    ? 'border-[#C9D2FF] bg-[#E3E8FF] text-[#3B5FFF]'
                                                    : 'border-gray-200 bg-gray-100 text-gray-600'
                                            }`}
                                        >
                                            {trackingCode.active
                                                ? <T keyName="common.active" defaultValue="Active" />
                                                : <T keyName="common.inactive" defaultValue="Inactive" />
                                            }
                                        </span>
                                    </div>
                                </div>

                                {/* Script Preview */}
                                <div className="flex flex-col items-start min-w-0 w-full max-md:w-full md:w-2/5">
                                    <span className="text-sm font-medium text-gray-600 mb-1">
                                        <T keyName="tracking_codes.script_preview" defaultValue="Script Preview" />
                                    </span>
                                    <code className="text-xs bg-gray-100 px-2 py-1 truncate rounded text-gray-800 break-all max-w-full">
                                        {trackingCode.script}
                                    </code>
                                </div>

                                {/* Status & Actions */}
                                <div className="flex flex-row items-center gap-2 w-full sm:w-1/5 ml-auto justify-end">
                                    <Link
                                        href={`/settings/tracking-codes/${trackingCode.id}/edit`}
                                        title={t('tracking_codes.edit', 'Edit Tracking Code')}
                                        className="inline-flex flex-none items-center p-2 text-xs font-medium text-gray-600 transition-colors hover:text-[#3B5FFF] sm:text-sm"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <Pencil className="size-4 flex-none" />
                                    </Link>
                                    <button
                                        type="button"
                                        title={t('tracking_codes.delete', 'Delete Tracking Code')}
                                        className="inline-flex flex-none cursor-pointer items-center p-2 text-xs font-medium text-gray-600 transition-colors hover:text-red-600 sm:text-sm"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDelete(trackingCode);
                                        }}
                                    >
                                        <Trash2 className="size-4 flex-none" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogContent>
                    <div className="space-y-5">
                        <DialogHeader>
                            <DialogTitle className="sm:text-left">
                                <T keyName="tracking_codes.delete" defaultValue="Delete Tracking Code" />
                            </DialogTitle>
                            <DialogDescription className="sm:text-left">
                                <T keyName="tracking_codes.delete_confirm.description" defaultValue="Are you sure you want to delete this tracking code? If you delete this tracking code, it will be removed permanently and cannot be recovered." />
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button
                                variant="outline"
                                size="sm"
                                className="justify-start px-4 text-black max-sm:-ml-4 sm:-mb-2"
                                onClick={() => setDeleteDialogOpen(false)}
                            >
                                <T keyName="common.cancel" defaultValue="Cancel" />
                            </Button>
                            <Button
                                variant="destructive"
                                size="sm"
                                className="justify-start px-4 text-red-600 max-sm:-ml-4 sm:-mb-2"
                                onClick={confirmDelete}
                            >
                                <T keyName="common.yes" defaultValue="Yes" />
                            </Button>
                        </DialogFooter>
                    </div>
                </DialogContent>
            </Dialog>
        </Layout>
    );
}
