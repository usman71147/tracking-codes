import * as CookieConsent from 'vanilla-cookieconsent';
import { enMessages } from './i18n/en';
import { deMessages } from './i18n/de';

let initialized = false;

// Helper function to get translations for a specific language
function getCookieConsentTranslations(lang: 'en' | 'de') {
    const messages = lang === 'en' ? enMessages : deMessages;
    
    return {
        consentModal: {
            title: messages['cookie.consent_modal.title'] || (lang === 'en' ? 'We use cookies' : 'Wir verwenden Cookies'),
            description:
                messages['cookie.text'] +
                ' <a href="#" class="cc-link">' +
                messages['cookie.privacy'] +
                '</a>.',
            acceptAllBtn: messages['cookie.accept'],
            acceptNecessaryBtn: messages['cookie.reject'],
            showPreferencesBtn: messages['cookie.consent_modal.manage_preferences'] || (lang === 'en' ? 'Manage preferences' : 'Einstellungen verwalten'),
        },
        preferencesModal: {
            title: messages['cookie.preferences_modal.title'] || (lang === 'en' ? 'Cookie Preferences' : 'Cookie-Einstellungen'),
            savePreferencesBtn: messages['cookie.preferences_modal.save'] || (lang === 'en' ? 'Save preferences' : 'Einstellungen speichern'),
            acceptAllBtn: messages['cookie.accept'],
            acceptNecessaryBtn: messages['cookie.reject'],
            sections: [
                {
                    title: messages['cookie.preferences_modal.usage.title'] || (lang === 'en' ? 'Cookie usage' : 'Cookie-Verwendung'),
                    description:
                        messages['cookie.preferences_modal.usage.description'] ||
                        (lang === 'en'
                            ? 'We use cookies to ensure the basic functionalities of the website and to enhance your online experience. You can choose for each category to opt-in/out whenever you want.'
                            : 'Wir verwenden Cookies, um die Grundfunktionen der Website sicherzustellen und Ihr Online-Erlebnis zu verbessern. Sie können für jede Kategorie wählen, wann Sie sich anmelden oder abmelden möchten.'),
                },
                {
                    title: messages['cookie.preferences_modal.necessary.title'] || (lang === 'en' ? 'Strictly necessary cookies' : 'Unbedingt erforderliche Cookies'),
                    description:
                        messages['cookie.preferences_modal.necessary.description'] ||
                        (lang === 'en'
                            ? 'These cookies are essential for the proper functioning of the website. Without these cookies, the website would not work properly.'
                            : 'Diese Cookies sind für die ordnungsgemäße Funktion der Website unerlässlich. Ohne diese Cookies würde die Website nicht ordnungsgemäß funktionieren.'),
                    linkedCategory: 'necessary',
                },
                {
                    title: messages['cookie.preferences_modal.analytics.title'] || (lang === 'en' ? 'Analytics and Tracking cookies' : 'Analysen- und Tracking-Cookies'),
                    description:
                        messages['cookie.preferences_modal.analytics.description'] ||
                        (lang === 'en'
                            ? 'These cookies allow us to track and analyze website usage to improve your experience.'
                            : 'Diese Cookies ermöglichen es uns, die Website-Nutzung zu verfolgen und zu analysieren, um Ihr Erlebnis zu verbessern.'),
                    linkedCategory: 'analytics',
                },
            ],
        },
    };
}

// Get current browser/document language
function getInitialLanguage(): 'en' | 'de' {
    if (typeof window === 'undefined') return 'en';
    
    // Try to get from Tolgee if available
    const tolgeeLang = (window as any).__tolgee?.getLanguage?.();
    if (tolgeeLang === 'de' || tolgeeLang === 'en') {
        return tolgeeLang;
    }
    
    // Try document language
    const docLang = document.documentElement.lang;
    if (docLang.startsWith('de')) return 'de';
    if (docLang.startsWith('en')) return 'en';
    
    // Try browser language
    const browserLang = navigator.language || (navigator as any).userLanguage;
    if (browserLang.startsWith('de')) return 'de';
    
    // Default to English
    return 'en';
}

export function initializeCookieConsent() {
    if (initialized) {
        return CookieConsent;
    }

    const initialLang = getInitialLanguage();

    CookieConsent.run({
        mode: 'opt-in',
        autoShow: false, // We'll control when to show it based on the route
        autoClearCookies: true,
        manageScriptTags: true,
        hideFromBots: true,
        lazyHtmlGeneration: true,
        
        // GUI options for styling
        guiOptions: {
            consentModal: {
                layout: 'bar inline',
                position: 'middle center',
                equalWeightButtons: true,
            },
            preferencesModal: {
                layout: 'box',
                position: 'right',
                equalWeightButtons: true,
            },
        },
        
        categories: {
            necessary: {
                enabled: true,
                readOnly: true,
            },
            analytics: {
                enabled: false,
                readOnly: false,
            },
        },
        cookie: {
            expiresAfterDays: 30,
        },
        language: {
            default: initialLang,
            autoDetect: 'browser',
            translations: {
                en: getCookieConsentTranslations('en'),
                de: getCookieConsentTranslations('de'),
            },
        },
    });

    initialized = true;
    return CookieConsent;
}

export function getCookieConsent() {
    return CookieConsent;
}

// Sync CookieConsent language with Tolgee
export function syncCookieConsentLanguage(lang: string) {
    if (!initialized) return;
    
    const supportedLangs = ['en', 'de'];
    // Map language codes (e.g., 'en-US' -> 'en')
    const normalizedLang = lang?.split('-')[0];
    const cookieConsentLang = supportedLangs.includes(normalizedLang) ? normalizedLang : 'en';
    
    try {
        // Use forceSet: true to reload modals when language changes
        CookieConsent.setLanguage(cookieConsentLang as 'en' | 'de', true);
    } catch (error) {
        console.warn('Failed to sync CookieConsent language:', error);
    }
}

// Helper functions to check consent
export function hasAcceptedCookies(): boolean {
    if (!initialized) return false;
    return CookieConsent.acceptedCategory('analytics');
}

export function hasAcceptedAllCookies(): boolean {
    if (!initialized) return false;
    // Check if all categories are accepted
    const config = CookieConsent.getConfig();
    const categories = Object.keys(config?.categories || {});
    return categories.every((cat) => CookieConsent.acceptedCategory(cat));
}
