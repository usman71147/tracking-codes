import React from "react";
import { Link, usePage } from "@inertiajs/react";
import { T } from "@tolgee/react";
import LanguageDropdown from "@/components/LanguageDropdown";
import Button from "@/components/ui/Button";

interface LayoutProps {
    children: React.ReactNode;
    title?: string;
    back?: string;
}

export default function Layout({ children, title, back }: LayoutProps) {
  const { url } = usePage();
  const isActive = (path: string) => url.startsWith(path);
  
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="sticky top-0 z-50 shadow-sm bg-white/95 backdrop-blur">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 grid grid-cols-3 items-center gap-4">
                    {/*App Name */}
                    <div className="flex items-center">
                        <Link
                            href="/"
                            className="font-semibold text-gray-900 hover:text-[#3B5FFF]"
                        >
                            <T
                                keyName="common.app_name"
                                defaultValue="Tracking Codes"
                            />
                        </Link>
                    </div>
                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-center gap-2">
                        <Button asChild variant="ghost" size="sm" className={isActive("/customer") ? "border-b-2 border-blue-500 rounded-b-none" : ""}>
                            <Link href="/customer">
                                <T
                                    keyName="common.customer"
                                    defaultValue="Customer"
                                />
                            </Link>
                        </Button>
                        <Button asChild variant="ghost" size="sm" className={isActive("/settings/tracking-codes") ? "border-b-2 border-blue-500 rounded-b-none" : ""}>
                            <Link href="/test-login">
                                <T
                                    keyName="common.tracking_codes"
                                    defaultValue="Tracking Codes"
                                />
                            </Link>
                        </Button>
                    </div>
                    {/* Language Dropdown */}
                    <div className="flex items-center justify-end">
                        <LanguageDropdown />
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="mb-6 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                            {back && (
                                <div className="mb-2">
                                    <Link
                                        href={back}
                                        className="text-sm text-gray-600 hover:text-gray-900 inline-flex items-center"
                                    >
                                        ←{" "}
                                        <T
                                            keyName="common.back"
                                            defaultValue="Back"
                                        />
                                    </Link>
                                </div>
                            )}
                            {title && (
                                <h1 className="text-2xl font-bold text-gray-900">
                                    {title}
                                </h1>
                            )}
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
