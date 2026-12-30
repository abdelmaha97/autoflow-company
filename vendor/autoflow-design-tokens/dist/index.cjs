"use strict";
// GENERATED from dist/index.js by scripts/build-cjs.mjs — do not edit.
// @autoflow/design-tokens — canonical AutoFlow design tokens.
// Source of truth: AutoFlow USA globals.css, extracted 2026-12-30.
// CSS variables live in ../tokens.css as --af-* (with legacy --navy/--brand/... aliases).
const colors = {
    bg: "#f3f6fb", card: "#ffffff", ink: "#0f1b33", muted: "#5b6780", line: "#e2e8f2",
    navy: "#0a2a6b", navy2: "#123a8f", brand: "#1d4ed8", brand2: "#2563eb",
    brandSoft: "#eaf1ff", brandLine: "#c9d8fb", mint: "#e6f7f1",
    warn: "#8a5300", warnBg: "#fff6e5", warnLine: "#f3d08b",
    bad: "#a32020", badBg: "#fdecec", badLine: "#f0b4b4",
    ok: "#17663a", okBg: "#e8f6ee", okLine: "#a9dcbc",
    info: "#1e3a8a", infoBg: "#eef3ff", infoLine: "#c9d8fb",
};
const colorsDark = {
    bg: "#0b1220", card: "#121b2f", ink: "#e5ebf7", muted: "#9aa8c3", line: "#23324f",
    navy: "#a9c3ff", navy2: "#1a3a80", brand: "#4a7ff5", brand2: "#6b97ff",
    brandSoft: "#182a50", brandLine: "#2c4685", mint: "#0f2621",
    warn: "#f2c46d", warnBg: "#2a2111", warnLine: "#5b461c",
    bad: "#ff9393", badBg: "#2d1518", badLine: "#6b2b31",
    ok: "#82d9a7", okBg: "#0f2a1d", okLine: "#2a5b3f",
    info: "#b3c8ff", infoBg: "#15223f", infoLine: "#2c4685",
};
const fontSans = '"IBM Plex Sans Arabic", "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", Tahoma, "Noto Sans Arabic", "Geeza Pro", Arial, sans-serif';
const radii = { sm: "9px", md: "12px", lg: "14px", xl: "16px", pill: "999px" };
const spacing = { xs: "4px", sm: "8px", md: "12px", lg: "16px", xl: "24px", xxl: "36px" };
const layout = { tapTarget: "44px", sidebarWidth: "248px", topbarHeight: "64px", contentMax: "1400px", loginMax: "420px" };
const shadows = {
    card: "0 1px 2px rgba(10,42,107,.04), 0 6px 18px rgba(10,42,107,.06)",
    cardDark: "0 1px 2px rgba(0,0,0,.35), 0 8px 22px rgba(0,0,0,.28)",
    primary: "0 4px 12px rgba(29,78,216,.22)",
};
/** Breakpoints actually used by USA globals.css media queries (px, min-width). */
const breakpoints = { xs: 520, sm: 600, md: 760, lg: 960, xl: 1280 };
/** HeroUI theme mapping (Cont): USA anchors + interpolated ramp steps.
 *  Values are exactly Cont's former hand-maintained DEFAULT_BRAND_COLORS;
 *  tenant overrides (buildBrandCss) still win at runtime. Dark-mode lifts
 *  stay in the consumer's tailwind config (AA-documented there). */
const heroui = {
    primary: {
        50: "#eaf1ff", 100: "#dbe7fd", 200: "#c9d8fb", 300: "#8fb0f5",
        400: "#4f83e8", 500: "#2563eb", 600: "#1d4ed8", 700: "#123a8f",
        800: "#0a2a6b", 900: "#081f4d", DEFAULT: "#1d4ed8", foreground: "#ffffff",
    },
    secondary: { DEFAULT: "#0a2a6b", foreground: "#ffffff" },
    accent: { DEFAULT: "#2563eb", foreground: "#ffffff" },
    danger: { DEFAULT: "#a32020", foreground: "#ffffff" },
    success: { DEFAULT: "#17663a", foreground: "#ffffff" },
    warning: { DEFAULT: "#8a5300", foreground: "#ffffff" },
};
/** USA site (Hero/Footer) palette — the --color-* tokens in tokens.css, literal. */
const siteColors = {
    deep: "#001748", onDeep: "#ffffff", ink: "#0a2a6b", tint: "#eef2fd",
    primary100: "#eaf1ff", primary500: "#1d4ed8", primary600: "#2563eb",
    secondary500: "#0e9f6e", accent: "#38B6FF", pattern: "#1d4ed8",
    surface: "#ffffff", textMuted: "#5b6478", radiusLg: "18px",
};
const siteColorsDark = {
    onDeep: "#eef2ff", ink: "#e8edfb", tint: "#16213f", primary100: "#1a2a55",
    primary500: "#38B6FF", primary600: "#86a8ff", accent: "#fbbf24",
    pattern: "#86a8ff", surface: "#111a33", textMuted: "#9aa6c3",
};
const tokens = { colors, colorsDark, siteColors, siteColorsDark, fontSans, radii, spacing, layout, shadows, breakpoints, heroui };


module.exports = { colors, colorsDark, fontSans, radii, spacing, layout, shadows, breakpoints, heroui, siteColors, siteColorsDark, tokens, default: tokens };
