export declare const brand: {
    readonly name: "AutoFlow";
    readonly company: "AutoFlow Digital Solutions";
    readonly companyAr: "أوتوفلو للحلول الرقمية";
    readonly tagline: "Automate. Connect. Simplify.";
    readonly colors: {
        readonly navy: "#0a2a6b";
        readonly brand: "#1d4ed8";
    };
    readonly fontFamily: "\"IBM Plex Sans Arabic\", \"IBM Plex Sans\", system-ui, sans-serif";
};
export type Lang = "ar" | "en";
export interface LocaleInfo {
    code: Lang;
    label: string;
    englishLabel: string;
    dir: "rtl" | "ltr";
    intl: string;
}
export declare const locales: LocaleInfo[];
export declare const defaultLang: Lang;
export type Theme = "light" | "dark";
/** Every AutoFlow system starts Arabic + light. Dark/English only by explicit user choice. */
export declare const defaultTheme: Theme;
export declare const THEME_KEY = "af-theme";
/** Inline before first paint: stored explicit choice, else light (never OS). */
export declare const THEME_BOOT_SCRIPT = "(function(){try{var d=document.documentElement,t=null;try{t=localStorage.getItem(\"af-theme\")}catch(e){}if(t!==\"dark\"&&t!==\"light\")t=\"light\";d.setAttribute(\"data-theme\",t);d.style.colorScheme=t}catch(e){}})();";
/** Unified chrome labels — the ONLY wording for login/language/footer credit.
 *  Language pill always reads EN | عربي in both locales (never AR/English/العربية). */
export declare const langLabels: {
    readonly ar: "عربي";
    readonly en: "EN";
};
export declare const labels: {
    readonly ar: {
        readonly login: "دخول";
        readonly developedBy: "تم التطوير بواسطة";
        readonly language: "اللغة";
    };
    readonly en: {
        readonly login: "Log in";
        readonly developedBy: "Developed by";
        readonly language: "Language";
    };
};
export declare const dirOf: (lang: Lang) => "rtl" | "ltr";
export declare const isLang: (v: unknown) => v is Lang;
/** Breakpoints (px, min-width) matching USA globals.css media queries. */
export declare const breakpoints: {
    readonly xs: 520;
    readonly sm: 600;
    readonly md: 760;
    readonly lg: 960;
    readonly xl: 1280;
};
export type Breakpoint = keyof typeof breakpoints;
export declare const timeZone = "Asia/Muscat";
export declare const currency: {
    readonly code: "OMR";
    readonly minorUnit: "baisa";
    readonly minorPerMajor: 1000;
    readonly decimals: 3;
};
export declare const phone: {
    readonly countryCode: "+968";
    readonly nationalLength: 8;
};
/**
 * Version pin policy for @autoflow/* packages.
 * While versions are 0.x, consumers pin EXACT versions (no ^ or ~): a minor
 * bump may contain breaking changes. Upgrades are deliberate, one system at a
 * time, after reading CHANGELOG.md — never auto-updated across all systems at
 * once. From 1.0.0, caret ranges (^1.x) become allowed and breaking changes
 * require a major bump.
 */
export declare const versionPinPolicy: {
    readonly strategy: "exact-pin-while-0x";
    readonly currentVersion: "0.2.2";
    readonly allowedRange: "0.2.2";
    readonly upgradeRule: "Read CHANGELOG.md, upgrade one system, verify visually (ar/en, light/dark, phone/desktop), then roll to the rest.";
    readonly breakingChangeRule: "Breaking changes bump the minor while 0.x (0.1.0 -> 0.2.0) and the major from 1.0.0.";
};
export declare const config: {
    readonly brand: {
        readonly name: "AutoFlow";
        readonly company: "AutoFlow Digital Solutions";
        readonly companyAr: "أوتوفلو للحلول الرقمية";
        readonly tagline: "Automate. Connect. Simplify.";
        readonly colors: {
            readonly navy: "#0a2a6b";
            readonly brand: "#1d4ed8";
        };
        readonly fontFamily: "\"IBM Plex Sans Arabic\", \"IBM Plex Sans\", system-ui, sans-serif";
    };
    readonly locales: LocaleInfo[];
    readonly defaultLang: "ar";
    readonly defaultTheme: "light";
    readonly langLabels: {
        readonly ar: "عربي";
        readonly en: "EN";
    };
    readonly labels: {
        readonly ar: {
            readonly login: "دخول";
            readonly developedBy: "تم التطوير بواسطة";
            readonly language: "اللغة";
        };
        readonly en: {
            readonly login: "Log in";
            readonly developedBy: "Developed by";
            readonly language: "Language";
        };
    };
    readonly breakpoints: {
        readonly xs: 520;
        readonly sm: 600;
        readonly md: 760;
        readonly lg: 960;
        readonly xl: 1280;
    };
    readonly timeZone: "Asia/Muscat";
    readonly currency: {
        readonly code: "OMR";
        readonly minorUnit: "baisa";
        readonly minorPerMajor: 1000;
        readonly decimals: 3;
    };
    readonly phone: {
        readonly countryCode: "+968";
        readonly nationalLength: 8;
    };
    readonly versionPinPolicy: {
        readonly strategy: "exact-pin-while-0x";
        readonly currentVersion: "0.2.2";
        readonly allowedRange: "0.2.2";
        readonly upgradeRule: "Read CHANGELOG.md, upgrade one system, verify visually (ar/en, light/dark, phone/desktop), then roll to the rest.";
        readonly breakingChangeRule: "Breaking changes bump the minor while 0.x (0.1.0 -> 0.2.0) and the major from 1.0.0.";
    };
};
export default config;
