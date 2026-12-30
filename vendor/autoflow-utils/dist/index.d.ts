import type { Lang } from "@autoflow/config";
export declare const localeOf: (lang?: Lang) => "ar-OM" | "en-OM";
/** Join class names, dropping falsy values. */
export declare function cx(...parts: Array<string | false | null | undefined>): string;
export declare function clamp(value: number, min: number, max: number): number;
export declare const BAISA_PER_OMR = 1000;
export declare const toBaisa: (omr: number) => number;
export declare const fromBaisa: (baisa: number) => number;
export interface MoneyOptions {
    lang?: Lang;
    currency?: string;
    decimals?: number;
    showCurrency?: boolean;
}
/** Format an amount given in OMR (rials). Default: OMR, 3 decimals (baisa precision). */
export declare function formatMoney(omr: number, opts?: MoneyOptions): string;
/** Format an amount given in baisa (integer minor units — the safe storage form). */
export declare function formatBaisa(baisa: number, opts?: MoneyOptions): string;
export interface DateOptions {
    lang?: Lang;
    style?: "short" | "medium" | "long";
    withTime?: boolean;
    timeZone?: string;
}
export declare function formatDate(value: Date | string | number | null | undefined, opts?: DateOptions): string;
export declare const formatDateTime: (v: Date | string | number | null | undefined, opts?: DateOptions) => string;
export declare function normalizePhone(raw: string | null | undefined, defaultCountry?: string): string | null;
export declare const isValidOmanPhone: (raw: string | null | undefined) => boolean;
/** Display form: +968 9XXX XXXX (grouped, keep inside an LTR-isolated element). */
export declare function formatPhone(raw: string | null | undefined): string;
/** wa.me link for a phone number, or null when it cannot be normalized. */
export declare function whatsAppLink(raw: string | null | undefined, text?: string): string | null;
