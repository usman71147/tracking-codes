import { useEffect, useRef } from 'react';
import { getCookieConsent } from '@/lib/cookieConsent';

export default function RouteCookieManager() {
    const lastUrlRef = useRef<string>('');

    useEffect(() => {
        const hideModals = () => {
            const cookieConsent = getCookieConsent();
            if (cookieConsent) {
                try {
                    cookieConsent.hide();
                    cookieConsent.hidePreferences();
                } catch (error) {
                    // Ignore errors
                }
            }
        };

        const checkAndHide = () => {
            const currentUrl = window.location.pathname;
            const isCustomerPage = currentUrl.startsWith('/customer');

            // If URL changed and we're not on a customer page, hide modals
            if (currentUrl !== lastUrlRef.current) {
                lastUrlRef.current = currentUrl;
                
                // Hide modals when navigating away from customer pages
                if (!isCustomerPage) {
                    // Small delay to ensure smooth transition
                    setTimeout(() => {
                        hideModals();
                    }, 50);
                }
            } else if (!isCustomerPage) {
                // Also hide if we're already on a non-customer page
                hideModals();
            }
        };

        // Initial check
        lastUrlRef.current = window.location.pathname;
        checkAndHide();

        // Listen to popstate (browser back/forward)
        window.addEventListener('popstate', checkAndHide);

        // Listen to Inertia navigation events
        const handleInertiaStart = () => {
            // Hide immediately when navigation starts
            hideModals();
        };

        const handleInertiaSuccess = () => {
            // Check after navigation completes
            setTimeout(checkAndHide, 100);
        };

        // Inertia fires custom events on window
        window.addEventListener('inertia:start', handleInertiaStart);
        window.addEventListener('inertia:success', handleInertiaSuccess);
        window.addEventListener('inertia:error', handleInertiaSuccess);

        // Also poll periodically as a fallback
        const interval = setInterval(checkAndHide, 300);

        return () => {
            window.removeEventListener('popstate', checkAndHide);
            window.removeEventListener('inertia:start', handleInertiaStart);
            window.removeEventListener('inertia:success', handleInertiaSuccess);
            window.removeEventListener('inertia:error', handleInertiaSuccess);
            clearInterval(interval);
        };
    }, []);

    return null;
}

