# @autoflow/icons (0.2.5)

Inline SVG stroke icons (24x24, `currentColor`), extracted verbatim from
AutoFlow USA `components/Icon.tsx` (32 icons) plus the AutoFlow Rent additions
key/wrench/wallet/receipt/building/money, the AutoFlow Showroom additions
kanban/store/tag, and the AutoFlow Edu additions from Lucide (ISC License,
Copyright (c) Lucide Icons and Contributors): graduation-cap, mail, map-pin,
chevron-down, menu, user, wifi, wifi-off, arrow-left, scale, tick, plus the
Edu/Legal migration set from Lucide (ISC) — every icon those systems used
(152 total), so neither needs lucide-react. Concepts that already had a
central glyph keep that one glyph. No icon font, no external assets.

```tsx
import { Icon, iconNames, type IconName } from "@autoflow/icons";
<Icon name="car" size={20} />
```
Decorative by default (`aria-hidden`); pass `title` for a labelled image.
Named components (one per concept, e.g. `GraduationCap`, `Settings`,
`Trash2`, type `IconComponent`) accept `size`/`className`/`strokeWidth`/
`aria-hidden`/`aria-label` and can be passed as values (`icon: GraduationCap`).
`@autoflow/icons/paths` exports the raw `iconPaths` map without React.
Peer: `react ^18 || ^19`.
