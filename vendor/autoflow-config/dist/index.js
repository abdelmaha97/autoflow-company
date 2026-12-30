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
/** Inline before first paint: stored explicit choice, else light (never OS). */
export const THEME_BOOT_SCRIPT = `(function(){try{var d=document.documentElement,t=null;try{t=localStorage.getItem("af-theme")}catch(e){}if(t!=="dark"&&t!=="light")t="light";d.setAttribute("data-theme",t);d.style.colorScheme=t}catch(e){}})();`;
/** Unified chrome labels — the ONLY wording for login/language/footer credit.
 *  Language pill always reads EN | عربي in both locales (never AR/English/العربية). */
export const langLabels = { ar: "عربي", en: "EN" };
export const labels = {
    ar: { login: "دخول", developedBy: "تم التطوير بواسطة", language: "اللغة" },
    en: { login: "Log in", developedBy: "Developed by", language: "Language" },
};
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
    currentVersion: "0.2.3",
    allowedRange: "0.2.3",
    upgradeRule: "Read CHANGELOG.md, upgrade one system, verify visually (ar/en, light/dark, phone/desktop), then roll to the rest.",
    breakingChangeRule: "Breaking changes bump the minor while 0.x (0.1.0 -> 0.2.0) and the major from 1.0.0.",
};
export const config = { brand, locales, defaultLang, defaultTheme, langLabels, labels, breakpoints, timeZone, currency, phone, versionPinPolicy };
export default config;
