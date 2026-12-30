# @autoflow/hooks (0.1.0)

Small SSR-safe React hooks. Peer: `react ^18 || ^19`.

- `useTheme(initial?)` — `{ theme, preference, setPreference, toggle }`;
  syncs `<html data-theme>` + `localStorage["af-theme"]`, `"system"` follows OS.
- `useLang(initial = "ar")` — `{ lang, dir, setLang, toggle }`;
  syncs `<html lang dir>` + `localStorage["af-lang"]`.
- `usePagination(total, pageSize = 25)` — `{ page, pages, start, end, hasPrev,
  hasNext, setPage, next, prev, slice }`; pure math also exported as `paginate()`.
- `useDebouncedValue(value, delay = 300)` — for search inputs.
