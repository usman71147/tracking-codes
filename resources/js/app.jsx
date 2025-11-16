import "./bootstrap";
import "../css/app.css";
import "sonner/dist/styles.css";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "../css/cookieConsent.css";

import React from "react";
import { createRoot } from "react-dom/client";
import { createInertiaApp } from "@inertiajs/react";
import { Toaster } from "@/components/Toaster";
import { TolgeeProvider } from "@tolgee/react";
import { Tolgee, DevTools, FormatSimple } from "@tolgee/web";
import { enMessages } from "@/lib/i18n/en";
import { deMessages } from "@/lib/i18n/de";
import {
    initializeCookieConsent,
    syncCookieConsentLanguage,
} from "@/lib/cookieConsent";
import CookieConsentSync from "@/components/CookieConsentSync";
import RouteCookieManager from "@/components/RouteCookieManager";

const appName = import.meta.env.VITE_APP_NAME || "Laravel";

const tolgee = Tolgee()
    .use(DevTools())
    .use(FormatSimple())
    .init({
        language: "en",
        fallbackLanguage: "en",
        staticData: {
            en: enMessages,
            de: deMessages,
        },
    });

// Sync CookieConsent with Tolgee language on initialization
if (typeof window !== "undefined") {
    tolgee.on("language", (lang) => {
        syncCookieConsentLanguage(lang);
    });

    // Sync initial language
    const initialLang = tolgee.getLanguage() || "en";
    syncCookieConsentLanguage(initialLang);
}

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => {
        const pages = import.meta.glob("./Pages/**/*.{jsx,tsx}", {
            eager: true,
        });

        // Try .jsx first
        const pathJsx = `./Pages/${name}.jsx`;
        if (pages[pathJsx]) {
            return pages[pathJsx].default;
        }

        // Try .tsx
        const pathTsx = `./Pages/${name}.tsx`;
        if (pages[pathTsx]) {
            return pages[pathTsx].default;
        }

        // If not found, try to find by matching the name in the path
        const pageEntries = Object.entries(pages);
        const matchingPage = pageEntries.find(([path]) => {
            const normalizedPath = path
                .replace(/^\.\/Pages\//, "")
                .replace(/\.(jsx|tsx)$/, "");
            return normalizedPath === name;
        });

        if (matchingPage) {
            return matchingPage[1].default;
        }

        throw new Error(`Page not found: ${name}`);
    },
    setup({ el, App, props }) {
        const root = createRoot(el);

        // Initialize CookieConsent after DOM is ready
        if (typeof window !== "undefined") {
            if (document.readyState === "loading") {
                document.addEventListener("DOMContentLoaded", () => {
                    initializeCookieConsent();
                });
            } else {
                initializeCookieConsent();
            }
        }

        root.render(
            <TolgeeProvider tolgee={tolgee}>
                <App {...props} />
                <RouteCookieManager />
                <CookieConsentSync />
                <Toaster />
            </TolgeeProvider>
        );
    },
    progress: {
        color: "#4B5563",
    },
});
