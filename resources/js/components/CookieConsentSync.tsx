import { useEffect, useRef } from 'react';
import { useTolgee } from '@tolgee/react';
import { syncCookieConsentLanguage } from '@/lib/cookieConsent';

export default function CookieConsentSync() {
    const tolgee = useTolgee();
    const lastLangRef = useRef<string>(tolgee.getLanguage() || 'en');

    useEffect(() => {
        // Initial sync
        const initialLang = tolgee.getLanguage() || 'en';
        lastLangRef.current = initialLang;
        syncCookieConsentLanguage(initialLang);

        // This is a fallback in case the event listener in app.jsx doesn't fire
        const interval = setInterval(() => {
            const currentLang = tolgee.getLanguage() || 'en';
            if (currentLang !== lastLangRef.current) {
                lastLangRef.current = currentLang;
                syncCookieConsentLanguage(currentLang);
            }
        }, 200);

        return () => clearInterval(interval);
    }, [tolgee]);

    return null; // This component doesn't render anything
}

