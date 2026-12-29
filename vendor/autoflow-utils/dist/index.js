export const localeOf = (lang = "ar") => (lang === "ar" ? "ar-OM" : "en-OM");
/** Join class names, dropping falsy values. */
export function cx(...parts) {
    return parts.filter(Boolean).join(" ");
}
export function clamp(value, min, max) {
    if (Number.isNaN(value))
        return min;
    return Math.min(max, Math.max(min, value));
}
/* Money — Oman: 1 OMR = 1000 baisa, amounts shown with 3 decimals. */
export const BAISA_PER_OMR = 1000;
export const toBaisa = (omr) => Math.round(omr * BAISA_PER_OMR);
export const fromBaisa = (baisa) => baisa / BAISA_PER_OMR;
/** Format an amount given in OMR (rials). Default: OMR, 3 decimals (baisa precision). */
export function formatMoney(omr, opts = {}) {
    const { lang = "ar", currency = "OMR", decimals = 3, showCurrency = true } = opts;
    if (!Number.isFinite(omr))
        return "—";
    return new Intl.NumberFormat(localeOf(lang), {
        style: showCurrency ? "currency" : "decimal", currency,
        minimumFractionDigits: decimals, maximumFractionDigits: decimals,
    }).format(omr);
}
/** Format an amount given in baisa (integer minor units — the safe storage form). */
export function formatBaisa(baisa, opts = {}) {
    return formatMoney(fromBaisa(baisa), opts);
}
export function formatDate(value, opts = {}) {
    if (value === null || value === undefined || value === "")
        return "";
    const d = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(d.getTime()))
        return "";
    const { lang = "ar", style = "medium", withTime = false, timeZone = "Asia/Muscat" } = opts;
    return new Intl.DateTimeFormat(localeOf(lang), {
        dateStyle: style, ...(withTime ? { timeStyle: "short" } : {}), timeZone,
    }).format(d);
}
export const formatDateTime = (v, opts = {}) => formatDate(v, { ...opts, withTime: true });
/* Oman phones — 8-digit national numbers, country code +968.
   Accepts local (9xxxxxxx / 7xxxxxxx / 2xxxxxxx), 968-prefixed, +968, 00968,
   with spaces/dashes/parentheses and Arabic-Indic digits. Returns E.164 or null. */
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
export function normalizePhone(raw, defaultCountry = "968") {
    if (!raw)
        return null;
    let s = String(raw).replace(/[٠-٩]/g, (c) => String(AR_DIGITS.indexOf(c))).trim();
    const hadPlus = s.startsWith("+");
    s = s.replace(/[^0-9]/g, "");
    if (!s)
        return null;
    if (s.startsWith("00"))
        s = s.slice(2);
    else if (!hadPlus && s.length === 8)
        s = defaultCountry + s; // bare Oman national number
    if (s.startsWith("968")) {
        const national = s.slice(3);
        if (!/^[279][0-9]{7}$/.test(national))
            return null; // Oman: 8 digits, mobile 7/9, landline 2
        return "+" + s;
    }
    // Non-Oman: accept plausible E.164 (7–15 digits, no leading zero).
    if (hadPlus && /^[1-9][0-9]{6,14}$/.test(s))
        return "+" + s;
    return null;
}
export const isValidOmanPhone = (raw) => {
    const n = normalizePhone(raw);
    return n !== null && n.startsWith("+968");
};
/** Display form: +968 9XXX XXXX (grouped, keep inside an LTR-isolated element). */
export function formatPhone(raw) {
    const n = normalizePhone(raw);
    if (!n)
        return raw ? String(raw) : "";
    if (n.startsWith("+968") && n.length === 12)
        return `+968 ${n.slice(4, 8)} ${n.slice(8)}`;
    return n;
}
/** wa.me link for a phone number, or null when it cannot be normalized. */
export function whatsAppLink(raw, text) {
    const n = normalizePhone(raw);
    if (!n)
        return null;
    return `https://wa.me/${n.slice(1)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
