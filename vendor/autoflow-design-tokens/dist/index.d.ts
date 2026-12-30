export declare const colors: {
    readonly bg: "#f3f6fb";
    readonly card: "#ffffff";
    readonly ink: "#0f1b33";
    readonly muted: "#5b6780";
    readonly line: "#e2e8f2";
    readonly navy: "#0a2a6b";
    readonly navy2: "#123a8f";
    readonly brand: "#1d4ed8";
    readonly brand2: "#2563eb";
    readonly brandSoft: "#eaf1ff";
    readonly brandLine: "#c9d8fb";
    readonly mint: "#e6f7f1";
    readonly warn: "#8a5300";
    readonly warnBg: "#fff6e5";
    readonly warnLine: "#f3d08b";
    readonly bad: "#a32020";
    readonly badBg: "#fdecec";
    readonly badLine: "#f0b4b4";
    readonly ok: "#17663a";
    readonly okBg: "#e8f6ee";
    readonly okLine: "#a9dcbc";
    readonly info: "#1e3a8a";
    readonly infoBg: "#eef3ff";
    readonly infoLine: "#c9d8fb";
};
export declare const colorsDark: {
    readonly bg: "#0b1220";
    readonly card: "#121b2f";
    readonly ink: "#e5ebf7";
    readonly muted: "#9aa8c3";
    readonly line: "#23324f";
    readonly navy: "#a9c3ff";
    readonly navy2: "#1a3a80";
    readonly brand: "#4a7ff5";
    readonly brand2: "#6b97ff";
    readonly brandSoft: "#182a50";
    readonly brandLine: "#2c4685";
    readonly mint: "#0f2621";
    readonly warn: "#f2c46d";
    readonly warnBg: "#2a2111";
    readonly warnLine: "#5b461c";
    readonly bad: "#ff9393";
    readonly badBg: "#2d1518";
    readonly badLine: "#6b2b31";
    readonly ok: "#82d9a7";
    readonly okBg: "#0f2a1d";
    readonly okLine: "#2a5b3f";
    readonly info: "#b3c8ff";
    readonly infoBg: "#15223f";
    readonly infoLine: "#2c4685";
};
export declare const fontSans = "\"IBM Plex Sans Arabic\", \"IBM Plex Sans\", system-ui, -apple-system, \"Segoe UI\", Tahoma, \"Noto Sans Arabic\", \"Geeza Pro\", Arial, sans-serif";
export declare const radii: {
    readonly sm: "9px";
    readonly md: "12px";
    readonly lg: "14px";
    readonly xl: "16px";
    readonly pill: "999px";
};
export declare const spacing: {
    readonly xs: "4px";
    readonly sm: "8px";
    readonly md: "12px";
    readonly lg: "16px";
    readonly xl: "24px";
    readonly xxl: "36px";
};
export declare const layout: {
    readonly tapTarget: "44px";
    readonly sidebarWidth: "248px";
    readonly topbarHeight: "64px";
    readonly contentMax: "1400px";
    readonly loginMax: "420px";
};
export declare const shadows: {
    readonly card: "0 1px 2px rgba(10,42,107,.04), 0 6px 18px rgba(10,42,107,.06)";
    readonly cardDark: "0 1px 2px rgba(0,0,0,.35), 0 8px 22px rgba(0,0,0,.28)";
    readonly primary: "0 4px 12px rgba(29,78,216,.22)";
};
/** Breakpoints actually used by USA globals.css media queries (px, min-width). */
export declare const breakpoints: {
    readonly xs: 520;
    readonly sm: 600;
    readonly md: 760;
    readonly lg: 960;
    readonly xl: 1280;
};
/** HeroUI theme mapping (Cont): USA anchors + interpolated ramp steps.
 *  Values are exactly Cont's former hand-maintained DEFAULT_BRAND_COLORS;
 *  tenant overrides (buildBrandCss) still win at runtime. Dark-mode lifts
 *  stay in the consumer's tailwind config (AA-documented there). */
export declare const heroui: {
    readonly primary: {
        readonly 50: "#eaf1ff";
        readonly 100: "#dbe7fd";
        readonly 200: "#c9d8fb";
        readonly 300: "#8fb0f5";
        readonly 400: "#4f83e8";
        readonly 500: "#2563eb";
        readonly 600: "#1d4ed8";
        readonly 700: "#123a8f";
        readonly 800: "#0a2a6b";
        readonly 900: "#081f4d";
        readonly DEFAULT: "#1d4ed8";
        readonly foreground: "#ffffff";
    };
    readonly secondary: {
        readonly DEFAULT: "#0a2a6b";
        readonly foreground: "#ffffff";
    };
    readonly accent: {
        readonly DEFAULT: "#2563eb";
        readonly foreground: "#ffffff";
    };
    readonly danger: {
        readonly DEFAULT: "#a32020";
        readonly foreground: "#ffffff";
    };
    readonly success: {
        readonly DEFAULT: "#17663a";
        readonly foreground: "#ffffff";
    };
    readonly warning: {
        readonly DEFAULT: "#8a5300";
        readonly foreground: "#ffffff";
    };
};
/** USA site (Hero/Footer) palette — the --color-* tokens in tokens.css, literal. */
export declare const siteColors: {
    readonly deep: "#001748";
    readonly onDeep: "#ffffff";
    readonly ink: "#0a2a6b";
    readonly tint: "#eef2fd";
    readonly primary100: "#eaf1ff";
    readonly primary500: "#1d4ed8";
    readonly primary600: "#2563eb";
    readonly secondary500: "#0e9f6e";
    readonly accent: "#38B6FF";
    readonly pattern: "#1d4ed8";
    readonly surface: "#ffffff";
    readonly textMuted: "#5b6478";
    readonly radiusLg: "18px";
};
export declare const siteColorsDark: {
    readonly onDeep: "#eef2ff";
    readonly ink: "#e8edfb";
    readonly tint: "#16213f";
    readonly primary100: "#1a2a55";
    readonly primary500: "#38B6FF";
    readonly primary600: "#86a8ff";
    readonly accent: "#fbbf24";
    readonly pattern: "#86a8ff";
    readonly surface: "#111a33";
    readonly textMuted: "#9aa6c3";
};
export type ColorToken = keyof typeof colors;
export type ThemeName = "light" | "dark";
export declare const tokens: {
    readonly colors: {
        readonly bg: "#f3f6fb";
        readonly card: "#ffffff";
        readonly ink: "#0f1b33";
        readonly muted: "#5b6780";
        readonly line: "#e2e8f2";
        readonly navy: "#0a2a6b";
        readonly navy2: "#123a8f";
        readonly brand: "#1d4ed8";
        readonly brand2: "#2563eb";
        readonly brandSoft: "#eaf1ff";
        readonly brandLine: "#c9d8fb";
        readonly mint: "#e6f7f1";
        readonly warn: "#8a5300";
        readonly warnBg: "#fff6e5";
        readonly warnLine: "#f3d08b";
        readonly bad: "#a32020";
        readonly badBg: "#fdecec";
        readonly badLine: "#f0b4b4";
        readonly ok: "#17663a";
        readonly okBg: "#e8f6ee";
        readonly okLine: "#a9dcbc";
        readonly info: "#1e3a8a";
        readonly infoBg: "#eef3ff";
        readonly infoLine: "#c9d8fb";
    };
    readonly colorsDark: {
        readonly bg: "#0b1220";
        readonly card: "#121b2f";
        readonly ink: "#e5ebf7";
        readonly muted: "#9aa8c3";
        readonly line: "#23324f";
        readonly navy: "#a9c3ff";
        readonly navy2: "#1a3a80";
        readonly brand: "#4a7ff5";
        readonly brand2: "#6b97ff";
        readonly brandSoft: "#182a50";
        readonly brandLine: "#2c4685";
        readonly mint: "#0f2621";
        readonly warn: "#f2c46d";
        readonly warnBg: "#2a2111";
        readonly warnLine: "#5b461c";
        readonly bad: "#ff9393";
        readonly badBg: "#2d1518";
        readonly badLine: "#6b2b31";
        readonly ok: "#82d9a7";
        readonly okBg: "#0f2a1d";
        readonly okLine: "#2a5b3f";
        readonly info: "#b3c8ff";
        readonly infoBg: "#15223f";
        readonly infoLine: "#2c4685";
    };
    readonly siteColors: {
        readonly deep: "#001748";
        readonly onDeep: "#ffffff";
        readonly ink: "#0a2a6b";
        readonly tint: "#eef2fd";
        readonly primary100: "#eaf1ff";
        readonly primary500: "#1d4ed8";
        readonly primary600: "#2563eb";
        readonly secondary500: "#0e9f6e";
        readonly accent: "#38B6FF";
        readonly pattern: "#1d4ed8";
        readonly surface: "#ffffff";
        readonly textMuted: "#5b6478";
        readonly radiusLg: "18px";
    };
    readonly siteColorsDark: {
        readonly onDeep: "#eef2ff";
        readonly ink: "#e8edfb";
        readonly tint: "#16213f";
        readonly primary100: "#1a2a55";
        readonly primary500: "#38B6FF";
        readonly primary600: "#86a8ff";
        readonly accent: "#fbbf24";
        readonly pattern: "#86a8ff";
        readonly surface: "#111a33";
        readonly textMuted: "#9aa6c3";
    };
    readonly fontSans: "\"IBM Plex Sans Arabic\", \"IBM Plex Sans\", system-ui, -apple-system, \"Segoe UI\", Tahoma, \"Noto Sans Arabic\", \"Geeza Pro\", Arial, sans-serif";
    readonly radii: {
        readonly sm: "9px";
        readonly md: "12px";
        readonly lg: "14px";
        readonly xl: "16px";
        readonly pill: "999px";
    };
    readonly spacing: {
        readonly xs: "4px";
        readonly sm: "8px";
        readonly md: "12px";
        readonly lg: "16px";
        readonly xl: "24px";
        readonly xxl: "36px";
    };
    readonly layout: {
        readonly tapTarget: "44px";
        readonly sidebarWidth: "248px";
        readonly topbarHeight: "64px";
        readonly contentMax: "1400px";
        readonly loginMax: "420px";
    };
    readonly shadows: {
        readonly card: "0 1px 2px rgba(10,42,107,.04), 0 6px 18px rgba(10,42,107,.06)";
        readonly cardDark: "0 1px 2px rgba(0,0,0,.35), 0 8px 22px rgba(0,0,0,.28)";
        readonly primary: "0 4px 12px rgba(29,78,216,.22)";
    };
    readonly breakpoints: {
        readonly xs: 520;
        readonly sm: 600;
        readonly md: 760;
        readonly lg: 960;
        readonly xl: 1280;
    };
    readonly heroui: {
        readonly primary: {
            readonly 50: "#eaf1ff";
            readonly 100: "#dbe7fd";
            readonly 200: "#c9d8fb";
            readonly 300: "#8fb0f5";
            readonly 400: "#4f83e8";
            readonly 500: "#2563eb";
            readonly 600: "#1d4ed8";
            readonly 700: "#123a8f";
            readonly 800: "#0a2a6b";
            readonly 900: "#081f4d";
            readonly DEFAULT: "#1d4ed8";
            readonly foreground: "#ffffff";
        };
        readonly secondary: {
            readonly DEFAULT: "#0a2a6b";
            readonly foreground: "#ffffff";
        };
        readonly accent: {
            readonly DEFAULT: "#2563eb";
            readonly foreground: "#ffffff";
        };
        readonly danger: {
            readonly DEFAULT: "#a32020";
            readonly foreground: "#ffffff";
        };
        readonly success: {
            readonly DEFAULT: "#17663a";
            readonly foreground: "#ffffff";
        };
        readonly warning: {
            readonly DEFAULT: "#8a5300";
            readonly foreground: "#ffffff";
        };
    };
};
export default tokens;
