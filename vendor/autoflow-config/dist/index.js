// @autoflow/config — brand, locales, breakpoints and the shared-library version policy.
// Values only: no secrets, no per-system business rules, no environment access.
export const brand = {
    name: "AutoFlow",
    company: "AutoFlow Digital Solutions",
    companyAr: "أوتوفلو للحلول الرقمية",
    tagline: "Automate. Connect. Simplify.",
    colors: { navy: "#0a2a6b", brand: "#1d4ed8" },
    fontFamily: '"IBM Plex Sans Arabic", "IBM Plex Sans", system-ui, sans-serif',
};
export const locales = [
    { code: "ar", label: "العربية", englishLabel: "Arabic", dir: "rtl", intl: "ar-OM" },
    { code: "en", label: "English", englishLabel: "English", dir: "ltr", intl: "en-OM" },
];
export const defaultLang = "ar";
/** Every AutoFlow system starts Arabic + light. Dark/English only by explicit user choice. */
export const defaultTheme = "light";
export const THEME_KEY = "af-theme";
export const LANG_KEY = "af-lang";
/** Inline before first paint: stored explicit choice, else light (never OS). */
export const THEME_BOOT_SCRIPT = `(function(){try{var d=document.documentElement,t=null;try{t=localStorage.getItem("af-theme")}catch(e){}if(t!=="dark"&&t!=="light")t="light";d.setAttribute("data-theme",t);d.style.colorScheme=t}catch(e){}})();`;
/** Inline before first paint for static/vanilla consumers: stored explicit
 *  theme/language choice, else Arabic + light (never the OS preference).
 *  Legacy storage keys are read once as a fallback so an existing explicit
 *  choice survives the move to the central keys. */
export const LOCALE_BOOT_SCRIPT = `(function(){try{var d=document.documentElement,t=null,l=null;try{t=localStorage.getItem("af-theme")||localStorage.getItem("autoflow-theme")||localStorage.getItem("theme");l=localStorage.getItem("af-lang")||localStorage.getItem("autoflow-lang")||localStorage.getItem("lang")}catch(e){}if(t!=="dark"&&t!=="light")t="light";if(l!=="en"&&l!=="ar")l="ar";d.setAttribute("data-theme",t);d.style.colorScheme=t;d.setAttribute("lang",l);d.setAttribute("dir",l==="ar"?"rtl":"ltr")}catch(e){}})();`;
/** Unified chrome labels — the ONLY wording for login/language/footer credit.
 *  Language pill always reads EN | عربي in both locales (never AR/English/العربية).
 *  Login button/submit is دخول / "Log in" everywhere (never Sign in/Login/تسجيل الدخول). */
export const langLabels = { ar: "عربي", en: "EN" };
export const labels = {
    ar: {
        login: "دخول", loginTitle: "دخول", loginBusy: "جارٍ الدخول…",
        developedBy: "تم التطوير بواسطة", language: "اللغة",
        email: "البريد الإلكتروني", username: "اسم المستخدم",
        identifier: "البريد الإلكتروني أو اسم المستخدم", password: "كلمة المرور",
        emailPlaceholder: "name@example.com", passwordPlaceholder: "••••••••",
        showPassword: "إظهار كلمة المرور", hidePassword: "إخفاء كلمة المرور",
        forgotPassword: "نسيت كلمة المرور؟", rememberMe: "تذكّرني",
        backToSite: "العودة إلى الموقع", backToLogin: "العودة إلى الدخول",
        theme: "المظهر", notifications: "الإشعارات", logout: "خروج", menu: "القائمة",
    },
    en: {
        login: "Log in", loginTitle: "Log in", loginBusy: "Logging in…",
        developedBy: "Developed by", language: "Language",
        email: "Email", username: "Username",
        identifier: "Email or username", password: "Password",
        emailPlaceholder: "name@example.com", passwordPlaceholder: "••••••••",
        showPassword: "Show password", hidePassword: "Hide password",
        forgotPassword: "Forgot password?", rememberMe: "Remember me",
        backToSite: "Back to the website", backToLogin: "Back to log in",
        theme: "Theme", notifications: "Notifications", logout: "Logout", menu: "Menu",
    },
};
/** Strip any fixed calendar year (and dangling separators) from a footer
 *  brand string, so a hard-coded year can never ship: the year is always
 *  appended centrally by footerLine/SiteFooter from the current date. */
export const stripFixedYear = (value) => value.replace(/\b(?:19|20)\d{2}\b/g, " ").replace(/\s*[|·•—–-]\s*$/u, "")
    .replace(/^\s*[|·•—–-]\s*/u, "").replace(/\s{2,}/g, " ").trim();
/** Footer brand line with the CURRENT year — consumers pass only the product
 *  name, never a hard-coded year (a stale 2027 shipped in several footers;
 *  any year embedded in the name is stripped, see stripFixedYear). */
export const footerLine = (brandName, year = new Date().getFullYear()) => `${stripFixedYear(brandName)} | ${year}`;
export const dirOf = (lang) => (lang === "ar" ? "rtl" : "ltr");
export const isLang = (v) => v === "ar" || v === "en";
/** Breakpoints (px, min-width) matching USA globals.css media queries. */
export const breakpoints = { xs: 520, sm: 600, md: 760, lg: 960, xl: 1280 };
export const timeZone = "Asia/Muscat";
export const currency = { code: "OMR", minorUnit: "baisa", minorPerMajor: 1000, decimals: 3 };
export const phone = { countryCode: "+968", nationalLength: 8 };
/**
 * Version pin policy for @autoflow/* packages.
 * While versions are 0.x, consumers pin EXACT versions (no ^ or ~): a minor
 * bump may contain breaking changes. Upgrades are deliberate, one system at a
 * time, after reading CHANGELOG.md — never auto-updated across all systems at
 * once. From 1.0.0, caret ranges (^1.x) become allowed and breaking changes
 * require a major bump.
 */
export const versionPinPolicy = {
    strategy: "exact-pin-while-0x",
    currentVersion: "0.2.5",
    allowedRange: "0.2.5",
    upgradeRule: "Read CHANGELOG.md, upgrade one system, verify visually (ar/en, light/dark, phone/desktop), then roll to the rest.",
    breakingChangeRule: "Breaking changes bump the minor while 0.x (0.1.0 -> 0.2.0) and the major from 1.0.0.",
};
export const config = { brand, locales, defaultLang, defaultTheme, langLabels, labels, breakpoints, timeZone, currency, phone, versionPinPolicy };
export default config;
