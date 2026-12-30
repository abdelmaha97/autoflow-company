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
