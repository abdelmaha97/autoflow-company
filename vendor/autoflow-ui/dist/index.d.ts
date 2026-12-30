import { type ButtonHTMLAttributes, type FormEvent, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { type IconName } from "@autoflow/icons";
import { type Lang } from "@autoflow/config";
export type Tone = "ok" | "warn" | "bad" | "info" | "muted" | "brand";
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "ghost" | "danger" | "link";
    size?: "sm" | "md";
    href?: string;
    icon?: IconName;
    loading?: boolean;
}
export declare function Button({ variant, size, href, icon, loading, className, children, disabled, ...rest }: ButtonProps): import("react").JSX.Element;
export declare function Card({ title, icon, actions, className, children }: {
    title?: ReactNode;
    icon?: IconName;
    actions?: ReactNode;
    className?: string;
    children?: ReactNode;
}): import("react").JSX.Element;
export declare function StatCard({ label, value, sub, icon, href, tone }: {
    label: ReactNode;
    value: ReactNode;
    sub?: ReactNode;
    icon?: IconName;
    href?: string;
    tone?: Tone;
}): import("react").JSX.Element;
/** Stats strip: 4 KPI cards in a row (2 on phone/tablet). Children are StatCards. */
export declare function StatsStrip({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
interface FieldShell {
    label?: ReactNode;
    hint?: ReactNode;
    error?: ReactNode;
    required?: boolean;
    full?: boolean;
}
export interface InputProps extends InputHTMLAttributes<HTMLInputElement>, FieldShell {
}
export declare function Input({ label, hint, error, full, id, className, ...rest }: InputProps): import("react").JSX.Element;
export interface SelectOption {
    value: string;
    label: string;
}
export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement>, FieldShell {
    options: SelectOption[];
    emptyLabel?: string;
}
export declare function Select({ label, hint, error, full, id, className, options, emptyLabel, children, ...rest }: SelectProps): import("react").JSX.Element;
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FieldShell {
}
export declare function Textarea({ label, hint, error, full, id, className, ...rest }: TextareaProps): import("react").JSX.Element;
export declare function SearchInput({ value, onChange, placeholder, label, name, className }: {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    label?: string;
    name?: string;
    className?: string;
}): import("react").JSX.Element;
export declare function Table({ head, children, empty, className }: {
    head: ReactNode[];
    children?: ReactNode;
    empty?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export interface Column<T> {
    key: string;
    header: ReactNode;
    render: (row: T) => ReactNode;
    numeric?: boolean;
    /** When set, the header is a sort button; sorting itself stays with the caller. */
    sortable?: boolean;
}
export declare function DataTable<T>({ columns, rows, rowKey, empty, caption, sort, onSort, footer, className }: {
    columns: Column<T>[];
    rows: T[];
    rowKey: (row: T, index: number) => string | number;
    empty?: ReactNode;
    caption?: ReactNode;
    sort?: {
        key: string;
        direction: "asc" | "desc";
    };
    onSort?: (key: string) => void;
    footer?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function Modal({ open, onClose, title, children, footer, closeLabel, size }: {
    open: boolean;
    onClose: () => void;
    title?: ReactNode;
    children?: ReactNode;
    footer?: ReactNode;
    closeLabel?: string;
    size?: "sm" | "md" | "lg";
}): import("react").JSX.Element | null;
export declare const Dialog: typeof Modal;
export declare function Alert({ tone, title, children, icon }: {
    tone?: Exclude<Tone, "muted" | "brand">;
    title?: ReactNode;
    children?: ReactNode;
    icon?: IconName;
}): import("react").JSX.Element;
export interface ToastItem {
    id: string | number;
    tone?: Exclude<Tone, "muted" | "brand">;
    title?: ReactNode;
    message?: ReactNode;
}
export declare function Toast({ tone, title, message, onDismiss, dismissLabel }: Omit<ToastItem, "id"> & {
    onDismiss?: () => void;
    dismissLabel?: string;
}): import("react").JSX.Element;
export declare function ToastStack({ toasts, onDismiss }: {
    toasts: ToastItem[];
    onDismiss?: (id: string | number) => void;
}): import("react").JSX.Element | null;
export declare function Badge({ tone, children, className }: {
    tone?: Tone;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function EmptyState({ icon, title, children, action }: {
    /** Pass null for a plain text-only empty box (Showroom `Empty` pattern). */
    icon?: IconName | null;
    title?: ReactNode;
    children?: ReactNode;
    action?: ReactNode;
}): import("react").JSX.Element;
export declare function Loading({ label, skeleton, rows }: {
    label?: ReactNode;
    skeleton?: boolean;
    rows?: number;
}): import("react").JSX.Element;
export declare function ErrorState({ title, children, onRetry, retryLabel }: {
    title?: ReactNode;
    children?: ReactNode;
    onRetry?: () => void;
    retryLabel?: string;
}): import("react").JSX.Element;
export declare function Pagination({ page, pages, hrefForPage, onPage, prevLabel, nextLabel, hideDisabled, label, numbered, pageLabel }: {
    page: number;
    pages: number;
    hrefForPage?: (page: number) => string;
    onPage?: (page: number) => void;
    prevLabel?: string;
    nextLabel?: string;
    /** Render numbered page buttons (1 … window … last) instead of "page / pages". */
    numbered?: boolean;
    pageLabel?: (page: number) => string;
    /** Omit the prev/next control at the ends instead of rendering it disabled (Showroom `Pager` pattern). */
    hideDisabled?: boolean;
    /** aria-label for the nav (localise it; defaults to English "Pagination"). */
    label?: string;
}): import("react").JSX.Element | null;
export interface ChipItem {
    key: string;
    label: ReactNode;
    href: string;
    current?: boolean;
    count?: number;
}
/** Link-based tabs/filters (?tab=…): work without JS, deep-linkable. Plain <a>, no router. */
export declare function Chips({ items, label, className }: {
    items: ChipItem[];
    label: string;
    className?: string;
}): import("react").JSX.Element;
export declare function PageHead({ title, sub, children, welcome }: {
    title: ReactNode;
    sub?: ReactNode;
    children?: ReactNode;
    welcome?: boolean;
}): import("react").JSX.Element;
export interface NavItem {
    label: ReactNode;
    href: string;
    icon?: IconName;
    current?: boolean;
}
export declare function Sidebar({ items, label, children }: {
    items?: NavItem[];
    label?: string;
    children?: ReactNode;
}): import("react").JSX.Element;
/** USA dashboard topbar (.topbar): brand link (mark + name + tenant sub), middle
 *  slot (search), actions (clock/showroom/AI/theme/bell/lang/who/logout).
 *  Header sub-component class names (hdr-*, lang-pill, theme-btn) are USA's, kept
 *  in ui.css so system header pieces drop into the slots unchanged. */
export declare function Header({ brand, sub, logo, brandHref, who, actions, children, className }: {
    brand?: ReactNode;
    sub?: ReactNode;
    logo?: ReactNode;
    brandHref?: string;
    who?: ReactNode;
    actions?: ReactNode;
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
/** USA landing site header (.lp-top): sticky white bar, logo (full >=400px /
 *  mark below via CSS), section links (hidden <960px), actions + primary CTA. */
export interface SiteNavLink {
    href: string;
    label: ReactNode;
}
export declare function SiteHeader({ logo, logoHref, logoLabel, links, navLabel, actions, cta }: {
    logo?: ReactNode;
    logoHref?: string;
    logoLabel?: string;
    links?: SiteNavLink[];
    navLabel?: string;
    actions?: ReactNode;
    cta?: {
        href: string;
        label: ReactNode;
    };
}): import("react").JSX.Element;
/** USA public/showroom header (.site-top): navy patterned bar, brand mark/name/sub, actions. */
export declare function PublicHeader({ logo, name, sub, homeHref, actions }: {
    logo?: ReactNode;
    name?: ReactNode;
    sub?: ReactNode;
    homeHref?: string;
    actions?: ReactNode;
}): import("react").JSX.Element;
export declare function Footer({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
/** Legal SiteFooter, literally: without `full` the single centered bottom bar
 *  (variant "dash" = dashboard .dash-foot surface, "site" = navy .site-foot);
 *  with `full` the deep 3-column footer (brand/about, quick links + sign-in,
 *  AI note) over the same bottom bar. Content is props; defaults are USA's. */
export declare function SiteFooter({ variant, locale, full, brandLine, bottom, devUrl, devLabel, developedByLabel }: {
    variant?: "site" | "dash";
    locale?: Lang;
    brandLine?: ReactNode;
    devUrl?: string;
    devLabel?: ReactNode;
    developedByLabel?: ReactNode;
    /** Set false when the app layout already renders the bottom bar on every page. */
    bottom?: boolean;
    full?: {
        appName: ReactNode;
        about: ReactNode;
        icon: IconName;
        quickLinks: string;
        links: SiteNavLink[];
        signIn?: ReactNode;
        signInHref?: string;
        aiNoteTitle: ReactNode;
        aiNote: ReactNode;
        aiNoteIcon?: IconName;
    };
}): import("react").JSX.Element;
/** USA dashboard shell: top bar + nav (horizontal on phone, sidebar >=960px) + content + footer. */
export declare function DashboardShell({ header, nav, footer, children }: {
    header: ReactNode;
    nav?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
/** Decorative hero artwork: two capsule ribbons on an S-curve (currentColor,
 *  follows light/dark) with the product icon in a central disc. USA default
 *  icon is "car"; pass `icon` to swap only the central glyph. */
export declare function HeroArt({ className, icon }: {
    className?: string;
    icon?: IconName;
}): import("react").JSX.Element;
export interface LandingHeroText {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    primaryHref: string;
    secondaryCta: string;
    secondaryHref: string;
    statValue: string;
    statLabel: string;
    chip: string;
    points?: string[];
}
/** Legal LandingHero literally (aurora + pattern fade, gradient title, ink/soft
 *  CTAs, check points, floating art + stat card + glass chip). */
export declare function LandingHero({ locale, t, artIcon, chipIcon, ctaIcon }: {
    locale: string;
    t: LandingHeroText;
    artIcon?: IconName;
    chipIcon?: IconName;
    ctaIcon?: IconName;
}): import("react").JSX.Element;
/** Navy patterned wrap, 420px white card, centered brand head (logo slot,
 *  title — `titleSrOnly` for USA's logo + sr-only "AutoFlow" pattern — and
 *  .af-login-sub), optional language slot above the card, back link below. */
export declare function LoginCard({ title, titleSrOnly, subtitle, logo, lang, actions, error, children, footer, backHref, backLabel }: {
    title?: ReactNode;
    titleSrOnly?: boolean;
    subtitle?: ReactNode;
    logo?: ReactNode;
    lang?: ReactNode;
    actions?: ReactNode;
    error?: ReactNode;
    children?: ReactNode;
    footer?: ReactNode;
    backHref?: string;
    backLabel?: ReactNode;
}): import("react").JSX.Element;
/** AutoFlow platform logo (wordmark incl. «للحلول الرقمية» / square mark).
 *  Dark + light artwork embedded centrally (brand-logo-data.ts, USA literal);
 *  no per-app /brand route needed. Both imgs are
 *  rendered; ui.css html[data-theme] rules show one. surface="navy" always
 *  renders the white artwork. This is the ONLY BrandLogo — systems import it
 *  from @autoflow/ui, no local copies. */
export declare function BrandLogo({ variant, height, large, alt, className, priority, surface }: {
    variant?: "full" | "mark";
    height?: number;
    large?: boolean;
    alt?: string;
    className?: string;
    priority?: boolean;
    surface?: "auto" | "navy";
}): import("react").JSX.Element;
/** USA LangToggle markup literally: globe + EN | عربي segmented pill.
 *  Logic stays per system: pass `hrefs` (crawlable links), `formAction`
 *  (POST form, buttons name="lang"), or `onSelect` (client switch).
 *  Labels are unified (@autoflow/config langLabels): EN | عربي in BOTH
 *  locales — never AR / English / العربية. */
export declare function LangPill({ lang, label, className, hrefs, formAction, nextPath, onSelect, pending, titles, onSubmit }: {
    lang: "ar" | "en";
    label: string;
    className?: string;
    hrefs?: {
        ar: string;
        en: string;
    };
    formAction?: string;
    nextPath?: string;
    onSelect?: (next: "ar" | "en") => void;
    pending?: boolean;
    onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
    titles?: {
        toEn?: string;
        toAr?: string;
    };
}): import("react").JSX.Element;
/** USA ThemeToggle button markup literally (moon/sun, CSS picks by theme).
 *  Theme state/persistence stays per system; this is the only button. */
export declare function ThemeButton({ label, className, onClick }: {
    label: string;
    className?: string;
    onClick?: () => void;
}): import("react").JSX.Element;
export interface DropdownItem {
    key: string;
    label: ReactNode;
    icon?: IconName;
    href?: string;
    danger?: boolean;
    disabled?: boolean;
    onSelect?: () => void;
}
/** USA header dropdown panel (.hdr-pop) as a reusable menu: button trigger,
 *  Escape/outside-click close, menu/menuitem roles. Items are links or actions. */
export declare function Dropdown({ label, items, align, className, buttonClassName }: {
    label: ReactNode;
    items: DropdownItem[];
    align?: "start" | "end";
    className?: string;
    buttonClassName?: string;
}): import("react").JSX.Element;
/** Side drawer (mobile nav / filters): backdrop + panel from inline-start/end,
 *  Escape/backdrop close, dialog semantics. Content is the caller's. */
export declare function Drawer({ open, onClose, title, children, footer, side, closeLabel }: {
    open: boolean;
    onClose: () => void;
    title?: ReactNode;
    children?: ReactNode;
    footer?: ReactNode;
    side?: "start" | "end";
    closeLabel?: string;
}): import("react").JSX.Element | null;
export interface TabItem {
    key: string;
    label: ReactNode;
    content: ReactNode;
    disabled?: boolean;
}
/** In-page tabs (distinct from Chips, which are link tabs): roving selection,
 *  Arrow/Home/End keys, tab/tabpanel wiring. Controlled or uncontrolled. */
export declare function Tabs({ items, value, defaultValue, onChange, label, className }: {
    items: TabItem[];
    value?: string;
    defaultValue?: string;
    onChange?: (key: string) => void;
    label: string;
    className?: string;
}): import("react").JSX.Element;
/** Toggle switch (settings screens): native checkbox semantics + switch role. */
export declare function Switch({ checked, onChange, label, disabled, name }: {
    checked: boolean;
    onChange?: (checked: boolean) => void;
    label?: ReactNode;
    disabled?: boolean;
    name?: string;
}): import("react").JSX.Element;
/** Checkbox with label/hint (USA forms). */
export declare function Checkbox({ label, hint, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & {
    label?: ReactNode;
    hint?: ReactNode;
}): import("react").JSX.Element;
/** Password field (USA login/registration: dir=ltr, autocomplete) with a
 *  show/hide toggle. Labels are props so ar/en wording stays with the caller. */
export interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type">, FieldShell {
    showLabel?: string;
    hideLabel?: string;
}
export declare function PasswordInput({ label, hint, error, full, id, className, showLabel, hideLabel, autoComplete, ...rest }: PasswordInputProps): import("react").JSX.Element;
/** Two-column form grid (USA screens): fields stack on phone, .af-field-full spans. */
export declare function FormGrid({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
/** Registration screen card: USA login shell, wider for multi-field sign-up
 *  (name/email/password/confirm), same navy patterned wrap + back link. */
export declare function RegistrationCard({ title, subtitle, logo, lang, error, children, footer, backHref, backLabel }: {
    title?: ReactNode;
    subtitle?: ReactNode;
    logo?: ReactNode;
    lang?: ReactNode;
    error?: ReactNode;
    children?: ReactNode;
    footer?: ReactNode;
    backHref?: string;
    backLabel?: ReactNode;
}): import("react").JSX.Element;
export {};
