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
export declare const LANG_KEY = "af-lang";
/** Inline before first paint: stored explicit choice, else light (never OS). */
export declare const THEME_BOOT_SCRIPT = "(function(){try{var d=document.documentElement,t=null;try{t=localStorage.getItem(\"af-theme\")}catch(e){}if(t!==\"dark\"&&t!==\"light\")t=\"light\";d.setAttribute(\"data-theme\",t);d.style.colorScheme=t}catch(e){}})();";
/** Inline before first paint for static/vanilla consumers: stored explicit
 *  theme/language choice, else Arabic + light (never the OS preference).
 *  Legacy storage keys are read once as a fallback so an existing explicit
 *  choice survives the move to the central keys. */
export declare const LOCALE_BOOT_SCRIPT = "(function(){try{var d=document.documentElement,t=null,l=null;try{t=localStorage.getItem(\"af-theme\")||localStorage.getItem(\"autoflow-theme\")||localStorage.getItem(\"theme\");l=localStorage.getItem(\"af-lang\")||localStorage.getItem(\"autoflow-lang\")||localStorage.getItem(\"lang\")}catch(e){}if(t!==\"dark\"&&t!==\"light\")t=\"light\";if(l!==\"en\"&&l!==\"ar\")l=\"ar\";d.setAttribute(\"data-theme\",t);d.style.colorScheme=t;d.setAttribute(\"lang\",l);d.setAttribute(\"dir\",l===\"ar\"?\"rtl\":\"ltr\")}catch(e){}})();";
/** Unified chrome labels — the ONLY wording for login/language/footer credit.
 *  Language pill always reads EN | عربي in both locales (never AR/English/العربية).
 *  Login button/submit is دخول / "Log in" everywhere (never Sign in/Login/تسجيل الدخول). */
export declare const langLabels: {
    readonly ar: "عربي";
    readonly en: "EN";
};
export declare const labels: {
    readonly ar: {
        readonly login: "دخول";
        readonly loginTitle: "دخول";
        readonly loginBusy: "جارٍ الدخول…";
        readonly developedBy: "تم التطوير بواسطة";
        readonly language: "اللغة";
        readonly email: "البريد الإلكتروني";
        readonly username: "اسم المستخدم";
        readonly identifier: "البريد الإلكتروني أو اسم المستخدم";
        readonly password: "كلمة المرور";
        readonly emailPlaceholder: "name@example.com";
        readonly passwordPlaceholder: "••••••••";
        readonly showPassword: "إظهار كلمة المرور";
        readonly hidePassword: "إخفاء كلمة المرور";
        readonly forgotPassword: "نسيت كلمة المرور؟";
        readonly rememberMe: "تذكّرني";
        readonly backToSite: "العودة إلى الموقع";
        readonly backToLogin: "العودة إلى الدخول";
        readonly theme: "المظهر";
        readonly notifications: "الإشعارات";
        readonly logout: "خروج";
        readonly menu: "القائمة";
    };
    readonly en: {
        readonly login: "Log in";
        readonly loginTitle: "Log in";
        readonly loginBusy: "Logging in…";
        readonly developedBy: "Developed by";
        readonly language: "Language";
        readonly email: "Email";
        readonly username: "Username";
        readonly identifier: "Email or username";
        readonly password: "Password";
        readonly emailPlaceholder: "name@example.com";
        readonly passwordPlaceholder: "••••••••";
        readonly showPassword: "Show password";
        readonly hidePassword: "Hide password";
        readonly forgotPassword: "Forgot password?";
        readonly rememberMe: "Remember me";
        readonly backToSite: "Back to the website";
        readonly backToLogin: "Back to log in";
        readonly theme: "Theme";
        readonly notifications: "Notifications";
        readonly logout: "Logout";
        readonly menu: "Menu";
    };
};
/** Strip any fixed calendar year (and dangling separators) from a footer
 *  brand string, so a hard-coded year can never ship: the year is always
 *  appended centrally by footerLine/SiteFooter from the current date. */
export declare const stripFixedYear: (value: string) => string;
/** Footer brand line with the CURRENT year — consumers pass only the product
 *  name, never a hard-coded year (a stale 2027 shipped in several footers;
 *  any year embedded in the name is stripped, see stripFixedYear). */
export declare const footerLine: (brandName: string, year?: number) => string;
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
    readonly currentVersion: "0.2.5";
    readonly allowedRange: "0.2.5";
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
            readonly loginTitle: "دخول";
            readonly loginBusy: "جارٍ الدخول…";
            readonly developedBy: "تم التطوير بواسطة";
            readonly language: "اللغة";
            readonly email: "البريد الإلكتروني";
            readonly username: "اسم المستخدم";
            readonly identifier: "البريد الإلكتروني أو اسم المستخدم";
            readonly password: "كلمة المرور";
            readonly emailPlaceholder: "name@example.com";
            readonly passwordPlaceholder: "••••••••";
            readonly showPassword: "إظهار كلمة المرور";
            readonly hidePassword: "إخفاء كلمة المرور";
            readonly forgotPassword: "نسيت كلمة المرور؟";
            readonly rememberMe: "تذكّرني";
            readonly backToSite: "العودة إلى الموقع";
            readonly backToLogin: "العودة إلى الدخول";
            readonly theme: "المظهر";
            readonly notifications: "الإشعارات";
            readonly logout: "خروج";
            readonly menu: "القائمة";
        };
        readonly en: {
            readonly login: "Log in";
            readonly loginTitle: "Log in";
            readonly loginBusy: "Logging in…";
            readonly developedBy: "Developed by";
            readonly language: "Language";
            readonly email: "Email";
            readonly username: "Username";
            readonly identifier: "Email or username";
            readonly password: "Password";
            readonly emailPlaceholder: "name@example.com";
            readonly passwordPlaceholder: "••••••••";
            readonly showPassword: "Show password";
            readonly hidePassword: "Hide password";
            readonly forgotPassword: "Forgot password?";
            readonly rememberMe: "Remember me";
            readonly backToSite: "Back to the website";
            readonly backToLogin: "Back to log in";
            readonly theme: "Theme";
            readonly notifications: "Notifications";
            readonly logout: "Logout";
            readonly menu: "Menu";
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
        readonly currentVersion: "0.2.5";
        readonly allowedRange: "0.2.5";
        readonly upgradeRule: "Read CHANGELOG.md, upgrade one system, verify visually (ar/en, light/dark, phone/desktop), then roll to the rest.";
        readonly breakingChangeRule: "Breaking changes bump the minor while 0.x (0.1.0 -> 0.2.0) and the major from 1.0.0.";
    };
};
export default config;
