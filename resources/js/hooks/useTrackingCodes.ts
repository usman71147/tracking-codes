export function injectTrackingCodes(codes: Array<{ id: number; name: string; script: string }>) {
    if (!Array.isArray(codes)) return;

    const executedIds = new Set<number>();

    codes?.forEach((code) => {
        try {
            // Extract script content if it's wrapped in <script> tags
            let scriptContent = code.script.trim();

            // Check if the script is wrapped in <script> tags
            const scriptTagMatch = scriptContent.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
            if (scriptTagMatch) scriptContent = scriptTagMatch[1].trim();

            // Create and inject the script element
            const script = document.createElement('script');
            script.type = 'text/javascript';
            script.dataset.trackingCodeId = String(code.id);
            script.dataset.trackingCodeName = code.name;
            script.textContent = scriptContent;

            document.head.appendChild(script);
            executedIds.add(code.id);
        } catch (error) {
            console.error(`[Tracking Code]:: Failed to inject tracking code "${code.name}" (ID: ${code.id}):`, error);
        }
    });
}

export function isCookieConsentValid(): boolean {
    const consent = localStorage.getItem('cookie_consent_v1');
    if (!consent) {
        console.log('[Tracking Code] 🍪 Cookie consent not found');
        return false;
    }

    try {
        const consentData = JSON.parse(consent);
        if (!consentData.accepted) {
            console.log('[Tracking Code] 🍪 Cookie consent rejected');
            return false;
        }

        const expiresAt = new Date(consentData.expires_at);
        const isValid = expiresAt >= new Date();

        return isValid;
    } catch (e) {
        console.error('[Tracking Code] 🍪 Error parsing cookie consent:', e);
        return false;
    }
}

export function getInjectedTrackingCodes(): HTMLScriptElement[] {
    const scripts = Array.from(document.querySelectorAll('script[data-tracking-code-id]'));
    return scripts as HTMLScriptElement[];
}

export function isTrackingCodeInjected(trackingCodeId: number): boolean {
    return document.querySelector(`script[data-tracking-code-id="${trackingCodeId}"]`) !== null;
}

