import { useEffect } from "react";
import { Head } from "@inertiajs/react";
import {
    injectTrackingCodes,
    isCookieConsentValid,
} from "@/hooks/useTrackingCodes";
import { T, useTranslate } from "@tolgee/react";
import Layout from "@/components/Layout";
import CustomerCookieBanner from "@/components/CustomerCookieBanner";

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
        // Check if cookies were already accepted and valid
        if (isCookieConsentValid()) {
            injectTrackingCodes(trackingCodes);
        }

        // Listen to CookieConsent events via custom events
        const handleConsentChange = () => {
            if (isCookieConsentValid()) {
                injectTrackingCodes(trackingCodes);
            }
        };

        // CookieConsent library fires custom events
        window.addEventListener('cc:onConsent', handleConsentChange);
        window.addEventListener('cc:onChange', handleConsentChange);

        return () => {
            window.removeEventListener('cc:onConsent', handleConsentChange);
            window.removeEventListener('cc:onChange', handleConsentChange);
        };
    }, [trackingCodes]);

    return (
        <Layout>
            <Head title={t("customer.title", pageTitle)} />
            <CustomerCookieBanner />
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
            </div>
        </Layout>
    );
}
