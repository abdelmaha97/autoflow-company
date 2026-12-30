# @autoflow/ui (0.2.5)

Props-driven React components with **no business logic, no fetching, no router
dependency** (plain `<a href>` or callbacks). Patterns follow AutoFlow USA and
Showroom/Rent `components/ui.tsx` (PageHead, Kpi/StatCard, Pill/Badge, Pager/
Pagination, Field/Input/Select, Table). Styling is `.af-*` classes in `ui.css`
built on `@autoflow/design-tokens`; all directional spacing uses CSS logical
properties, so RTL (ar) and LTR (en) work by flipping `<html dir>`.

```tsx
import "@autoflow/ui/ui.css"; // once, in the app root layout
import { Button, Card, StatCard, PageHead, DashboardShell, Sidebar, Header, Footer } from "@autoflow/ui";
```

Components: `Button`, `Card`, `StatCard`, `Input`, `Select`, `SearchInput`,
`PasswordInput`, `Checkbox`, `Switch`, `FormGrid`, `Table`, `DataTable`
(sortable/caption/footer), `Modal`/`Dialog` (sizes), `Drawer`, `Dropdown`,
`Tabs`, `Alert`, `Toast`, `ToastStack`, `Badge`, `EmptyState`, `Loading`,
`ErrorState`, `Pagination` (incl. `numbered`), `Chips`, `PageHead`,
`DashboardShell`, `Header`, `Sidebar`, `Footer`, `LoginCard`,
`RegistrationCard`, `StatsStrip`, `BrandLogo`, `LangPill`, `ThemeButton`.
USA is the source for Header/nav/registration/screens/forms/buttons/tables/
sidebar/cards; `LandingHero`, `HeroArt`, `SiteFooter` are the AutoFlow Legal
Hero/Footer housed centrally (Legal imports them from here, no local copy);
`SiteHeader`/`PublicHeader` are USA's.

Chrome contract (0.2.5): `SiteFooter` requires `brandName` + `locale`
(no default product identity/language; year always current, `brandLine` is a
year-less text prefix), `LoginCard`/`RegistrationCard` require `locale` and
render `lang` + `actions` together. `LoginForm` defaults to the USA
email+password shape and takes `identifier`/`password`/`showPasswordToggle`/
`beforeFields`/`children`/`footer` slots for other login shapes — no local
login forms. Dark works via `html[data-theme="dark"]` **or** `html.dark`.

Non-React consumers: `import { buttonHTML, mountTabs, ... } from
"@autoflow/ui/vanilla"` — same `.af-*` classes, HTML-escaped data, mount
helpers return `destroy()`. Vanilla `loginFormHTML`/`siteFooterHTML`/
`loginBackHTML` follow the same required-`locale`/`brandName` contract.
Peer: `react ^18 || ^19`. Depends on `@autoflow/icons`, `@autoflow/utils`, `@autoflow/config`,
`@autoflow/design-tokens` (exact-pinned, see root README version policy).
Note: `ui.css` `@import`s the tokens CSS — bundlers (Next.js/webpack/Vite)
resolve it; if yours does not, import `@autoflow/design-tokens/tokens.css`
first in the app instead.
