import { useEffect, useRef } from 'react';
import { usePage } from '@inertiajs/react';
import { initializeCookieConsent } from '@/lib/cookieConsent';

export default function CustomerCookieBanner() {
    const { url } = usePage();
    const isCustomerPage = url.startsWith('/customer');
    const hasCheckedRef = useRef(false);

    useEffect(() => {
        if (!isCustomerPage) {
            return; // Don't do anything if not on customer page
        }

        // Initialize CookieConsent if not already initialized
        const cookieConsent = initializeCookieConsent();
        
        // Small delay to ensure DOM is ready
        const timer = setTimeout(() => {
            try {
                const isValid = cookieConsent.validConsent();
                if (!isValid && !hasCheckedRef.current) {
                    // Show the consent modal on customer pages if consent is not valid
                    cookieConsent.show();
                    hasCheckedRef.current = true;
                }
            } catch (error) {
                console.warn('Failed to show cookie consent banner:', error);
            }
        }, 100);

        return () => {
            clearTimeout(timer);
        };
    }, [isCustomerPage, url]);

    // Reset check flag when URL changes significantly
    useEffect(() => {
        hasCheckedRef.current = false;
    }, [url]);

    return null; // This component doesn't render anything
}

