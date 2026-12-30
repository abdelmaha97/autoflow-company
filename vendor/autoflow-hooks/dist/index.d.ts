export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";
/** Theme state synced to <html data-theme> + localStorage. Default light; OS never decides. */
export declare function useTheme(initial?: ThemePreference): {
    theme: Theme;
    preference: ThemePreference;
    setPreference: import("react").Dispatch<import("react").SetStateAction<ThemePreference>>;
    toggle: () => void;
};
export type Lang = "ar" | "en";
export declare const dirOf: (lang: Lang) => "rtl" | "ltr";
/** Language state synced to <html lang dir> + localStorage. Default Arabic/RTL. */
export declare function useLang(initial?: Lang): {
    lang: Lang;
    dir: "rtl" | "ltr";
    setLang: (l: Lang) => void;
    toggle: () => void;
};
/** Pure pagination math (also usable server-side / in tests). Page is 1-based and clamped. */
export declare function paginate(total: number, page: number, pageSize: number): {
    page: number;
    pages: number;
    pageSize: number;
    start: number;
    end: number;
    hasPrev: boolean;
    hasNext: boolean;
};
export declare function usePagination(total: number, pageSize?: number, initialPage?: number): {
    setPage: import("react").Dispatch<import("react").SetStateAction<number>>;
    next: () => void;
    prev: () => void;
    slice: <T>(items: T[]) => T[];
    page: number;
    pages: number;
    pageSize: number;
    start: number;
    end: number;
    hasPrev: boolean;
    hasNext: boolean;
};
/** Value that updates only after `delay` ms without changes (search inputs). */
export declare function useDebouncedValue<T>(value: T, delay?: number): T;
