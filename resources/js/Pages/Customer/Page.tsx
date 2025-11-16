import { useEffect } from "react";
import { Head } from "@inertiajs/react";
import CookieBanner from "@/components/CookieBanner";
import {
    injectTrackingCodes,
    isCookieConsentValid,
} from "@/hooks/useTrackingCodes";
import { T, useTranslate } from "@tolgee/react";
import Layout from "@/components/Layout";

interface TrackingCode {
    id: number;
    name: string;
    script: string;
}

interface Props {
    trackingCodes?: TrackingCode[];
    pageTitle?: string;
}

export default function CustomerPage({
    trackingCodes = [],
    pageTitle = "Customer Page",
}: Props) {
    const { t } = useTranslate();
    
    useEffect(() => {
        const handleCookiesAccepted = () => {
            injectTrackingCodes(trackingCodes);
        };

        // Check if cookies were already accepted and valid
        if (isCookieConsentValid()) injectTrackingCodes(trackingCodes);

        window.addEventListener("cookiesAccepted", handleCookiesAccepted);

        return () => {
            window.removeEventListener(
                "cookiesAccepted",
                handleCookiesAccepted
            );
        };
    }, [trackingCodes]);

    return (
        <Layout>
            <Head title={t("customer.title", pageTitle)} />
            <div className="py-8">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        <T
                            keyName="customer.title"
                            defaultValue="Customer Page"
                        />
                    </h1>
                    <p className="text-lg text-gray-600">
                        <T
                            keyName="customer.subtitle"
                            defaultValue="This is a customer-facing page with cookie consent."
                        />
                    </p>
                </div>
                <CookieBanner />
            </div>
        </Layout>
    );
}
