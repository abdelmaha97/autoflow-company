# @autoflow/design-tokens (0.2.3)

Canonical AutoFlow design tokens, extracted from AutoFlow USA
(`us-cars-oman/repo/web/app/globals.css`): navy `#0a2a6b`, brand `#1d4ed8`,
IBM Plex Sans Arabic / IBM Plex Sans, light + dark palettes, radii, shadows,
layout sizes. (Breakpoints: `@autoflow/config`.)

## Use
```css
@import "@autoflow/design-tokens/tokens.css";
```
```ts
import { colors, colorsDark, tokens } from "@autoflow/design-tokens";
import { breakpoints } from "@autoflow/config";
```
CSS variables are `--af-*`. Legacy USA names (`--navy`, `--brand`, `--bg`, ...)
are defined as aliases so existing system CSS keeps working during migration;
new code must use `--af-*`.

Theming: light by default, `html[data-theme="dark"]` for dark, OS preference
when no `data-theme` is set. Direction: use CSS logical properties and flip
only `<html lang dir>` (ar = RTL, en = LTR); `.af-ltr` / `.af-num` keep
numbers and phones LTR-isolated. Fonts are not bundled — each app self-hosts
IBM Plex (e.g. `@fontsource/ibm-plex-sans-arabic` + `@fontsource/ibm-plex-sans`).
