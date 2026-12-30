import { type Lang } from "@autoflow/config";
export type VanillaTone = "ok" | "warn" | "bad" | "info" | "muted" | "brand";
export declare function escapeHtml(value: unknown): string;
/** Page-number window: first, last, current ±1, null = ellipsis gap.
 *  Canonical home — the React Pagination re-exports this, no second copy. */
export declare function paginationWindow(page: number, pages: number): (number | null)[];
export declare function buttonHTML(p: {
    label: string;
    variant?: "primary" | "ghost" | "danger" | "link";
    size?: "sm" | "md";
    href?: string;
    disabled?: boolean;
}): string;
export declare function badgeHTML(p: {
    label: string;
    tone?: VanillaTone;
}): string;
export declare function alertHTML(p: {
    title?: string;
    message: string;
    tone?: Exclude<VanillaTone, "muted" | "brand">;
}): string;
export declare function cardHTML(p: {
    title?: string;
    bodyHtml: string;
}): string;
export declare function statCardHTML(p: {
    label: string;
    value: string;
    sub?: string;
    href?: string;
}): string;
export declare function emptyStateHTML(p: {
    title?: string;
    message?: string;
}): string;
export declare function paginationHTML(p: {
    page: number;
    pages: number;
    hrefForPage: (page: number) => string;
    prevLabel?: string;
    nextLabel?: string;
    label?: string;
    numbered?: boolean;
}): string;
export interface VanillaColumn {
    key: string;
    header: string;
    numeric?: boolean;
}
export declare function dataTableHTML(p: {
    columns: VanillaColumn[];
    rows: Record<string, unknown>[];
    empty?: string;
    caption?: string;
}): string;
export declare function switchHTML(p: {
    checked: boolean;
    label?: string;
    disabled?: boolean;
    id?: string;
}): string;
export declare function passwordInputHTML(p: {
    label: string;
    name?: string;
    id: string;
    showLabel?: string;
    hideLabel?: string;
    required?: boolean;
    autoComplete?: string;
    placeholder?: string;
    locale?: Lang;
    toggle?: boolean;
    disabled?: boolean;
    value?: string;
}): string;
export declare function tabsHTML(p: {
    label: string;
    items: {
        key: string;
        label: string;
        contentHtml: string;
        disabled?: boolean;
    }[];
    active?: string;
    idPrefix: string;
}): string;
export declare function dropdownHTML(p: {
    label: string;
    items: {
        key: string;
        label: string;
        href?: string;
        danger?: boolean;
        disabled?: boolean;
    }[];
}): string;
export declare function modalHTML(p: {
    title?: string;
    bodyHtml: string;
    closeLabel?: string;
    size?: "sm" | "md" | "lg";
}): string;
export declare function drawerHTML(p: {
    title?: string;
    bodyHtml: string;
    closeLabel?: string;
    side?: "start" | "end";
}): string;
export declare function langPillHTML(p: {
    lang: Lang;
    label?: string;
}): string;
export declare function brandLogoHTML(p: {
    lightSrc: string;
    darkSrc: string;
    alt?: string;
    height?: number;
    variant?: "full" | "mark";
    className?: string;
}): string;
/** Unified vanilla login form, same slots/labels as React LoginForm.
 *  `locale` is REQUIRED (0.2.5): no silent Arabic default. Defaults keep the
 *  email+password shape; `identifier`/`password` adapt Cont/Edu/Legal-style
 *  logins, `*Html` fields are the explicit extra-content opt-in. */
export declare function loginFormHTML(p: {
    locale: Lang;
    forgot?: boolean;
    forgotHref?: string;
    emailId?: string;
    passwordId?: string;
    identifier?: {
        name?: string;
        id?: string;
        type?: "email" | "text" | "tel";
        label?: string;
        placeholder?: string;
        autoComplete?: string;
        required?: boolean;
        value?: string;
    };
    password?: {
        name?: string;
        id?: string;
        label?: string;
        placeholder?: string;
        autoComplete?: string;
        required?: boolean;
    };
    showPasswordToggle?: boolean;
    error?: string;
    busy?: boolean;
    disabled?: boolean;
    beforeFieldsHtml?: string;
    childrenHtml?: string;
    footerHtml?: string;
    hiddenHtml?: string;
}): string;
/** Vanilla footer bar, same contract as React SiteFooter: `brandName` and
 *  `locale` required, current year appended centrally, `brandLine` is a
 *  year-less text prefix (any fixed year in it is stripped). */
export declare function siteFooterHTML(p: {
    locale: Lang;
    brandName: string;
    brandLine?: string;
    variant?: "site" | "dash";
    devUrl?: string;
}): string;
export declare function loginBackHTML(p: {
    locale: Lang;
    href: string;
    to?: "site" | "login";
}): string;
/** Inline stroke icon by central @autoflow/icons name (same svg shell as
 *  the React Icon component). Unknown names render an empty path. */
export declare function iconSVGHTML(name: string, size?: number): string;
export interface HeaderToolsOptions {
    locale?: Lang;
    /** App (signed-in) pages get the notifications bell + logout button. */
    app?: boolean;
    bell?: boolean;
    logout?: boolean;
    notificationsLabel?: string;
    logoutLabel?: string;
    themeLabel?: string;
}
/** Header tools cluster: [bell] theme toggle, EN | عربي pill, [logout].
 *  Wiring is the consumer's: #afBell/#afBellPanel/#afBellDot, #afTheme,
 *  #afLogout, and [data-af-lang] buttons inside the pill. */
export declare function headerToolsHTML(p?: HeaderToolsOptions): string;
export interface SidebarNavLink {
    href: string;
    label: string;
    icon?: string;
}
export interface SidebarNavGroup {
    label?: string;
    links: SidebarNavLink[];
}
/** Grouped sidebar nav inner markup for <nav class="af-sidebar">.
 *  `current` is the href of the active page (aria-current="page"). */
export declare function sidebarNavHTML(p: {
    groups: SidebarNavGroup[];
    current?: string;
}): string;
export interface MountHandle {
    destroy: () => void;
}
/** Wire a rendered password toggle inside `root`. */
export declare function mountPasswordToggle(root: ParentNode): MountHandle;
/** Render + wire a dropdown; onSelect receives the item key. */
export declare function mountDropdown(el: Element, p: Parameters<typeof dropdownHTML>[0] & {
    onSelect?: (key: string) => void;
}): MountHandle;
/** Render + wire tabs; re-renders on selection, calls onChange. */
export declare function mountTabs(el: Element, p: Parameters<typeof tabsHTML>[0] & {
    onChange?: (key: string) => void;
}): MountHandle;
/** Render + wire a switch; keeps its own state, calls onChange. */
export declare function mountSwitch(el: Element, p: Parameters<typeof switchHTML>[0] & {
    onChange?: (checked: boolean) => void;
}): MountHandle;
/** Show a modal/drawer overlay; closes on backdrop, ✕, or Escape. */
export declare function mountOverlay(html: string, onClose?: () => void): MountHandle;
export declare const mountModal: (p: Parameters<typeof modalHTML>[0], onClose?: () => void) => MountHandle;
export declare const mountDrawer: (p: Parameters<typeof drawerHTML>[0], onClose?: () => void) => MountHandle;
