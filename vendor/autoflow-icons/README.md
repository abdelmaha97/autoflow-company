# @autoflow/icons (0.2.3)

Inline SVG stroke icons (24x24, `currentColor`), extracted verbatim from
AutoFlow USA `components/Icon.tsx` (32 icons) plus the AutoFlow Rent additions
key/wrench/wallet/receipt/building/money, the AutoFlow Showroom additions
kanban/store/tag, and the AutoFlow Edu additions from Lucide (ISC License,
Copyright (c) Lucide Icons and Contributors): graduation-cap, mail, map-pin,
chevron-down, menu, user, wifi, wifi-off, arrow-left, scale, tick (52 total). No icon
font, no external assets.

```tsx
import { Icon, iconNames, type IconName } from "@autoflow/icons";
<Icon name="car" size={20} />
```
Decorative by default (`aria-hidden`); pass `title` for a labelled image.
`@autoflow/icons/paths` exports the raw `iconPaths` map without React.
Peer: `react ^18 || ^19`.
