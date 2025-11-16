import { useState, useEffect } from 'react';
import Button from './ui/Button';
import { T } from '@tolgee/react';

const COOKIE_CONSENT_KEY = 'cookie_consent_v1';
const COOKIE_CONSENT_EXPIRY_DAYS = 30;

export default function CookieBanner() {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
        if (!consent) {
            setShowBanner(true);
        } else {
            try {
                const consentData = JSON.parse(consent);
                const expiresAt = new Date(consentData.expires_at);
                if (expiresAt < new Date()) {
                    setShowBanner(true);
                }
            } catch (e) {
                // Invalid format, show banner
                setShowBanner(true);
            }
        }
    }, []);

    const saveConsent = (accepted: boolean) => {
        const expiresAt = new Date(Date.now() + COOKIE_CONSENT_EXPIRY_DAYS * 24 * 60 * 60 * 1000).toISOString();
        
        localStorage.setItem(
            COOKIE_CONSENT_KEY,
            JSON.stringify({
                accepted,
                expires_at: expiresAt,
            })
        );
        
        setShowBanner(false);
        
        if (accepted) {
            // Dispatch event to execute tracking codes
            window.dispatchEvent(new CustomEvent('cookiesAccepted'));
        }
    };

    if (!showBanner) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg p-4">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1">
                    <p className="text-sm text-gray-700">
                        <T keyName="cookie.text" defaultValue='We use cookies to enhance your experience. By clicking "Accept all", you consent to our use of cookies.' />
                        {' '}
                        <a href="#" className="text-[#3B5FFF] hover:underline text-sm">
                            <T keyName="cookie.privacy" defaultValue="Privacy Policy" />
                        </a>
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => saveConsent(false)}
                    >
                        <T keyName="cookie.reject" defaultValue="Reject all" />
                    </Button>
                    <Button
                        variant="primary"
                        size="sm"
                        onClick={() => saveConsent(true)}
                    >
                        <T keyName="cookie.accept" defaultValue="Accept all" />
                    </Button>
                </div>
            </div>
        </div>
    );
}

