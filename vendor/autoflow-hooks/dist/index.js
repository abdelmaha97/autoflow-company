"use client";
// @autoflow/hooks — small React hooks shared by AutoFlow systems.
// Client-side only where they touch document/localStorage; all guards are SSR-safe.
import { useCallback, useEffect, useMemo, useState } from "react";
const THEME_KEY = "af-theme";
/** Theme state synced to <html data-theme> + localStorage ("system" = follow OS). */
export function useTheme(initial = "system") {
    const [preference, setPreference] = useState(() => {
        if (typeof window === "undefined")
            return initial;
        const saved = window.localStorage.getItem(THEME_KEY);
        return saved === "light" || saved === "dark" || saved === "system" ? saved : initial;
    });
    const [systemDark, setSystemDark] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        const sync = () => setSystemDark(mq.matches);
        sync();
        mq.addEventListener("change", sync);
        return () => mq.removeEventListener("change", sync);
    }, []);
    const theme = preference === "system" ? (systemDark ? "dark" : "light") : preference;
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        try {
            window.localStorage.setItem(THEME_KEY, preference);
        }
        catch { /* private mode */ }
    }, [theme, preference]);
    const toggle = useCallback(() => setPreference((p) => {
        const current = p === "system" ? (systemDark ? "dark" : "light") : p;
        return current === "dark" ? "light" : "dark";
    }), [systemDark]);
    return { theme, preference, setPreference, toggle };
}
const LANG_KEY = "af-lang";
export const dirOf = (lang) => (lang === "ar" ? "rtl" : "ltr");
/** Language state synced to <html lang dir> + localStorage. Default Arabic/RTL. */
export function useLang(initial = "ar") {
    const [lang, setLangState] = useState(() => {
        if (typeof window === "undefined")
            return initial;
        const saved = window.localStorage.getItem(LANG_KEY);
        return saved === "ar" || saved === "en" ? saved : initial;
    });
    const dir = dirOf(lang);
    useEffect(() => {
        document.documentElement.lang = lang;
        document.documentElement.dir = dir;
        try {
            window.localStorage.setItem(LANG_KEY, lang);
        }
        catch { /* private mode */ }
    }, [lang, dir]);
    const setLang = useCallback((l) => setLangState(l), []);
    const toggle = useCallback(() => setLangState((l) => (l === "ar" ? "en" : "ar")), []);
    return { lang, dir, setLang, toggle };
}
/** Pure pagination math (also usable server-side / in tests). Page is 1-based and clamped. */
export function paginate(total, page, pageSize) {
    const size = Math.max(1, Math.floor(pageSize) || 1);
    const pages = Math.max(1, Math.ceil(Math.max(0, total) / size));
    const current = Math.min(pages, Math.max(1, Math.floor(page) || 1));
    const start = (current - 1) * size;
    return { page: current, pages, pageSize: size, start, end: Math.min(total, start + size),
        hasPrev: current > 1, hasNext: current < pages };
}
export function usePagination(total, pageSize = 25, initialPage = 1) {
    const [page, setPage] = useState(initialPage);
    const info = useMemo(() => paginate(total, page, pageSize), [total, page, pageSize]);
    const slice = useCallback((items) => items.slice(info.start, info.end), [info.start, info.end]);
    return { ...info, setPage, next: () => setPage((p) => p + 1), prev: () => setPage((p) => p - 1), slice };
}
/** Value that updates only after `delay` ms without changes (search inputs). */
export function useDebouncedValue(value, delay = 300) {
    const [debounced, setDebounced] = useState(value);
    useEffect(() => {
        const id = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(id);
    }, [value, delay]);
    return debounced;
}
