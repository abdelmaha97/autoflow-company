# @autoflow/config (0.2.5)

Shared config **values only** — no secrets, no env access, no business rules.

- `brand` — AutoFlow / AutoFlow Digital Solutions / أوتوفلو للحلول الرقمية,
  tagline, navy/brand colors, font family.
- `locales`, `defaultLang` (`"ar"`), `defaultTheme` (`"light"`), `dirOf`, `isLang`.
- `langLabels` (EN | عربي, both locales) and `labels` (login «دخول»/"Log in",
  `loginTitle`, `backToLogin`, identifier/username, remember-me, theme/
  notifications/logout/menu, footer credit) — the only chrome wording.
- `footerLine(brandName)` / `stripFixedYear` — footer year is always the
  current year, appended centrally; fixed years in brand strings are stripped.
- `breakpoints` (px, min-width, matching USA CSS): xs 520, sm 600, md 760,
  lg 960, xl 1280.
- `timeZone` (`Asia/Muscat`), `currency` (OMR/baisa), `phone` (+968).
- `versionPinPolicy` — exact-pin while 0.x; see root README.
