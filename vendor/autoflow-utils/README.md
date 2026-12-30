# @autoflow/utils (0.2.3)

Pure, framework-free helpers (safe on server and client).

- Money (Oman, 1 OMR = 1000 baisa): `formatMoney(omr, {lang})`,
  `formatBaisa(baisa)`, `toBaisa`, `fromBaisa`, `BAISA_PER_OMR`.
  Default 3 decimals (baisa precision), `ar-OM` / `en-OM`.
- Dates: `formatDate(value, {lang, style, withTime, timeZone})`,
  `formatDateTime` — default timezone `Asia/Muscat`, invalid input -> `""`.
- Oman phones: `normalizePhone(raw)` -> E.164 `+968XXXXXXXX` or `null`
  (accepts local 8-digit, `968…`, `+968…`, `00968…`, spaces/dashes,
  Arabic-Indic digits; national part must start 2/7/9),
  `isValidOmanPhone`, `formatPhone` (`+968 9XXX XXXX`), `whatsAppLink`.
- `cx(...)` class-name join, `clamp(value, min, max)`.
