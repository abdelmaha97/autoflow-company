# @autoflow/ui (0.2.2)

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
`Table`, `DataTable`, `Modal`/`Dialog`, `Alert`, `Toast`, `ToastStack`,
`Badge`, `EmptyState`, `Loading`, `ErrorState`, `Pagination`, `Chips`, `PageHead`,
`DashboardShell`, `Header`, `Sidebar`, `Footer`, `LoginCard`, `StatsStrip`,
`BrandLogo`, `LangPill`, `ThemeButton`, and the USA site
components copied literally: `LandingHero`, `HeroArt`, `SiteHeader`,
`PublicHeader`, `SiteFooter` (content via props; USA defaults).
Peer: `react ^18 || ^19`. Depends on `@autoflow/icons`, `@autoflow/utils`, `@autoflow/config`,
`@autoflow/design-tokens` (exact-pinned, see root README version policy).
Note: `ui.css` `@import`s the tokens CSS — bundlers (Next.js/webpack/Vite)
resolve it; if yours does not, import `@autoflow/design-tokens/tokens.css`
first in the app instead.
