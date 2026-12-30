import { type ButtonHTMLAttributes, type ChangeEvent, type CSSProperties, type ElementType, type FormEvent, type InputHTMLAttributes, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent as ReactMouseEvent, type ReactElement, type ReactNode, type Ref, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { type IconName } from "@autoflow/icons";
import { type Lang } from "@autoflow/config";
export type Tone = "ok" | "warn" | "bad" | "info" | "muted" | "brand";
/** Semantic colour names shared by the central primitives (USA palette). */
export type AfColor = "primary" | "secondary" | "success" | "warning" | "danger" | "default";
export type AfSize = "sm" | "md" | "lg";
export type Key = string | number;
export type Selection = "all" | Set<Key>;
export interface SortDescriptor {
    column?: Key;
    direction?: "ascending" | "descending";
}
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
    variant?: "primary" | "ghost" | "danger" | "link" | "solid" | "flat" | "light" | "bordered" | "faded" | "shadow";
    color?: AfColor;
    size?: AfSize;
    href?: string;
    icon?: IconName;
    loading?: boolean;
    isLoading?: boolean;
    isDisabled?: boolean;
    isIconOnly?: boolean;
    fullWidth?: boolean;
    startContent?: ReactNode;
    endContent?: ReactNode;
    onPress?: (e: ReactMouseEvent) => void;
    as?: ElementType;
    radius?: "none" | "sm" | "md" | "lg" | "full";
    disableRipple?: boolean;
    target?: string;
    rel?: string;
}
export declare function Button({ variant, color, size, href, icon, loading, isLoading, isDisabled, isIconOnly, fullWidth, startContent, endContent, onPress, as, radius, disableRipple: _disableRipple, className, children, disabled, onClick, type, ...rest }: ButtonProps): import("react").JSX.Element;
export declare function ButtonGroup({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function Card({ title, icon, actions, className, children, as, href, isPressable, onPress, shadow, radius, style, draggable, onDragStart, onDragEnd }: {
    title?: ReactNode;
    icon?: IconName;
    actions?: ReactNode;
    className?: string;
    children?: ReactNode;
    as?: ElementType;
    href?: string;
    isPressable?: boolean;
    onPress?: () => void;
    shadow?: "none" | "sm" | "md" | "lg";
    radius?: "none" | "sm" | "md" | "lg";
    style?: CSSProperties;
    draggable?: boolean;
    onDragStart?: (e: ReactMouseEvent) => void;
    onDragEnd?: (e: ReactMouseEvent) => void;
}): import("react").JSX.Element;
export declare function CardBody({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function CardHeader({ children, className, onClick, onKeyDown, role, tabIndex, ...rest }: {
    children?: ReactNode;
    className?: string;
    onClick?: () => void;
    onKeyDown?: (e: ReactKeyboardEvent) => void;
    role?: string;
    tabIndex?: number;
    "aria-expanded"?: boolean;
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
    requiredMark?: boolean;
}
interface FieldExtras {
    description?: ReactNode;
    errorMessage?: ReactNode;
    isInvalid?: boolean;
    isRequired?: boolean;
    isDisabled?: boolean;
    isReadOnly?: boolean;
    variant?: "bordered" | "flat" | "faded" | "underlined";
    size?: AfSize;
    startContent?: ReactNode;
    endContent?: ReactNode;
    classNames?: Record<string, string>;
}
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">, FieldShell, FieldExtras {
    onValueChange?: (value: string) => void;
    ref?: Ref<HTMLInputElement>;
}
export declare function Input({ ref, label, hint, error, full, requiredMark, id, className, description, errorMessage, isInvalid, isRequired, isDisabled, isReadOnly, variant: _variant, size, startContent, endContent, classNames, onValueChange, onChange, ...rest }: InputProps): import("react").JSX.Element;
export interface SelectOption {
    value: string;
    label: string;
}
export declare function SelectItem({ children, className, isDisabled, textValue }: {
    children?: ReactNode;
    className?: string;
    isDisabled?: boolean;
    textValue?: string;
}): import("react").JSX.Element;
export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size">, FieldShell, FieldExtras {
    options?: SelectOption[];
    emptyLabel?: string;
    selectedKeys?: Iterable<Key>;
    defaultSelectedKeys?: Iterable<Key>;
    onSelectionChange?: (keys: Set<Key>) => void;
    placeholder?: string;
    selectionMode?: "single" | "multiple";
}
export declare function Select({ label, hint, error, full, id, className, options, emptyLabel, children, description, errorMessage, isInvalid, isRequired, isDisabled, isReadOnly: _isReadOnly, variant: _variant, size, startContent, endContent, classNames, selectedKeys, defaultSelectedKeys, onSelectionChange, placeholder, selectionMode, value, defaultValue, onChange, ...rest }: SelectProps): import("react").JSX.Element;
export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size">, FieldShell, FieldExtras {
    onValueChange?: (value: string) => void;
    minRows?: number;
    maxRows?: number;
    ref?: Ref<HTMLTextAreaElement>;
}
export declare function Textarea({ ref, label, hint, error, full, id, className, description, errorMessage, isInvalid, isRequired, isDisabled, isReadOnly, variant: _variant, size, startContent: _startContent, endContent: _endContent, classNames, onValueChange, onChange, minRows, maxRows: _maxRows, rows, ...rest }: TextareaProps): import("react").JSX.Element;
export declare function SearchInput({ value, onChange, onFocus, placeholder, label, name, className }: {
    value?: string;
    onChange?: (value: string) => void;
    onFocus?: () => void;
    placeholder?: string;
    label?: string;
    name?: string;
    className?: string;
}): import("react").JSX.Element;
export declare function Table({ head, children, empty, className, removeWrapper, shadow: _shadow, isStriped, selectionMode, selectedKeys, onSelectionChange, sortDescriptor, onSortChange, ...rest }: {
    head?: ReactNode[];
    children?: ReactNode;
    empty?: ReactNode;
    className?: string;
    removeWrapper?: boolean;
    shadow?: "none" | "sm" | "md" | "lg";
    isStriped?: boolean;
    selectionMode?: "none" | "single" | "multiple";
    selectedKeys?: Selection;
    onSelectionChange?: (keys: Selection) => void;
    sortDescriptor?: SortDescriptor;
    onSortChange?: (descriptor: SortDescriptor) => void;
    "aria-label"?: string;
}): import("react").JSX.Element;
export declare function TableHeader({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function TableColumn({ children, className, allowsSorting, __afColKey }: {
    children?: ReactNode;
    className?: string;
    allowsSorting?: boolean;
    __afColKey?: string;
}): import("react").JSX.Element;
export declare function TableBody<T>({ children, items, emptyContent, isLoading, className }: {
    children?: ReactNode | ((item: T) => ReactNode);
    items?: T[];
    emptyContent?: ReactNode;
    isLoading?: boolean;
    className?: string;
}): import("react").JSX.Element;
export declare function TableRow({ children, className, __afRowKey }: {
    children?: ReactNode;
    className?: string;
    __afRowKey?: string;
}): import("react").JSX.Element;
export declare function TableCell({ children, className }: {
    children?: ReactNode;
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
export type ModalSize = "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "full";
export declare function Modal({ open, isOpen, onClose, onOpenChange, title, children, footer, closeLabel, size, backdrop, placement: _placement, scrollBehavior: _scrollBehavior, hideCloseButton, dir, className }: {
    open?: boolean;
    isOpen?: boolean;
    onClose?: () => void;
    onOpenChange?: (open: boolean) => void;
    title?: ReactNode;
    children?: ReactNode;
    footer?: ReactNode;
    closeLabel?: string;
    size?: ModalSize;
    backdrop?: "opaque" | "blur" | "transparent";
    placement?: string;
    scrollBehavior?: "inside" | "outside";
    hideCloseButton?: boolean;
    dir?: string;
    className?: string;
}): import("react").JSX.Element | null;
export declare const Dialog: typeof Modal;
export declare function ModalContent({ children, className }: {
    children?: ReactNode | ((onClose: () => void) => ReactNode);
    className?: string;
}): import("react").JSX.Element;
export declare function ModalHeader({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function ModalBody({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function ModalFooter({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function useDisclosure(defaultOpen?: boolean): {
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
    onOpenChange: (open?: boolean) => void;
};
export declare function Alert({ tone, color, variant: _variant, title, description, children, icon, className }: {
    tone?: Exclude<Tone, "muted" | "brand">;
    color?: AfColor;
    variant?: string;
    title?: ReactNode;
    description?: ReactNode;
    children?: ReactNode;
    icon?: IconName;
    className?: string;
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
export declare function Badge({ tone, color, content, isInvisible, shape: _shape, size: _size, children, className }: {
    tone?: Tone;
    color?: AfColor;
    content?: ReactNode;
    isInvisible?: boolean;
    shape?: "circle" | "rectangle";
    size?: AfSize;
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
interface ToastPush {
    title?: ReactNode;
    description?: ReactNode;
    color?: AfColor;
    timeout?: number;
}
export declare function addToast({ title, description, color, timeout }: ToastPush): number;
export declare function ToastProvider(): import("react").JSX.Element;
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
export declare function Pagination({ page, pages: pagesProp, total, onChange, showControls, color: _color, size: _size, classNames, hrefForPage, onPage, prevLabel, nextLabel, hideDisabled, label, numbered, pageLabel }: {
    page: number;
    pages?: number;
    total?: number;
    onChange?: (page: number) => void;
    showControls?: boolean;
    color?: AfColor;
    size?: AfSize;
    classNames?: Record<string, string>;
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
export declare function SiteHeader({ logo, logoHref, logoLabel, links, navLabel, actions, cta, locale }: {
    logo?: ReactNode;
    logoHref?: string;
    logoLabel?: string;
    links?: SiteNavLink[];
    navLabel?: string;
    actions?: ReactNode;
    /** Login CTA: label defaults to the unified central دخول / "Log in". */
    cta?: {
        href: string;
        label?: ReactNode;
    };
    locale?: Lang;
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
 *  AI note) over the same bottom bar. Content is props.
 *  `brandName` and `locale` are REQUIRED (0.2.5): there is no default product
 *  identity (the old USA line leaked into other systems) and no default
 *  language (the credit must match the page). The year is always the current
 *  year, appended centrally — a fixed year cannot be passed. */
export declare function SiteFooter({ variant, locale, full, brandLine, brandName, bottom, devUrl, devLabel }: {
    variant?: "site" | "dash";
    locale: Lang;
    /** Product name only, e.g. "AutoFlow Cont" — current year appended centrally. */
    brandName: string;
    /** Optional brand prefix INSTEAD of brandName in the bottom line, text only
     *  and WITHOUT a year: any embedded fixed year is stripped and the current
     *  year appended centrally. brandName stays required as the identity. */
    brandLine?: string;
    devUrl?: string;
    devLabel?: ReactNode;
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
    secondaryCta?: string;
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
export declare function LoginCard({ title, titleSrOnly, subtitle, logo, lang, actions, error, children, footer, backHref, backLabel, locale }: {
    title?: ReactNode;
    titleSrOnly?: boolean;
    subtitle?: ReactNode;
    logo?: ReactNode;
    /** Language pill slot; rendered TOGETHER with `actions` (neither replaces the other). */
    lang?: ReactNode;
    actions?: ReactNode;
    error?: ReactNode;
    children?: ReactNode;
    /** Footer line under the card; defaults to translated credit + current year. Pass null to hide. */
    footer?: ReactNode;
    backHref?: string;
    backLabel?: ReactNode;
    /** Required (0.2.5): credit/back wording must match the page language —
     *  no silent Arabic default on an English page. */
    locale: Lang;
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
export interface DropdownEntry {
    key: string;
    label: ReactNode;
    icon?: IconName;
    href?: string;
    danger?: boolean;
    disabled?: boolean;
    onSelect?: () => void;
}
export type DropdownItemData = DropdownEntry;
/** USA header dropdown panel (.hdr-pop) as a reusable menu: button trigger,
 *  Escape/outside-click close, menu/menuitem roles. Two shapes: data-driven
 *  (label + items) or composed (DropdownTrigger + DropdownMenu children). */
export declare function Dropdown({ label, items, align, className, buttonClassName, children, placement, isOpen, onOpenChange, classNames }: {
    label?: ReactNode;
    items?: DropdownEntry[];
    align?: "start" | "end";
    className?: string;
    buttonClassName?: string;
    children?: ReactNode;
    placement?: string;
    isOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    classNames?: Record<string, string>;
}): import("react").JSX.Element;
export declare function DropdownTrigger({ children }: {
    children?: ReactNode;
}): ReactElement<{
    onClick?: (e: ReactMouseEvent) => void;
}, string | import("react").JSXElementConstructor<any>>;
export declare function DropdownMenu({ children, className, onAction, emptyContent, classNames, itemClasses: _itemClasses, __afAlign, __afContentClass, ...rest }: {
    children?: ReactNode;
    className?: string;
    onAction?: (key: Key) => void;
    emptyContent?: ReactNode;
    classNames?: Record<string, string>;
    itemClasses?: Record<string, string>;
    __afAlign?: string;
    __afContentClass?: string;
    "aria-label"?: string;
}): import("react").JSX.Element | null;
export declare function DropdownSection({ children, title, showDivider, className, ...rest }: {
    children?: ReactNode;
    title?: ReactNode;
    showDivider?: boolean;
    className?: string;
    "aria-label"?: string;
}): import("react").JSX.Element;
export declare function DropdownItem({ children, className, startContent, endContent, color, isReadOnly, textValue: _textValue, as, href, onPress, __afKey }: {
    children?: ReactNode;
    className?: string;
    startContent?: ReactNode;
    endContent?: ReactNode;
    color?: AfColor;
    isReadOnly?: boolean;
    textValue?: string;
    as?: ElementType;
    href?: string;
    onPress?: () => void;
    __afKey?: string;
}): import("react").JSX.Element;
/** Side drawer (mobile nav / filters): backdrop + panel from inline-start/end,
 *  Escape/backdrop close, dialog semantics. Content is the caller's. Composed
 *  shape (DrawerContent/Header/Body/Footer) and data shape (title/footer). */
export declare function Drawer({ open, isOpen, onClose, onOpenChange, title, children, footer, side, placement, size, backdrop, closeLabel, className }: {
    open?: boolean;
    isOpen?: boolean;
    onClose?: () => void;
    onOpenChange?: (open: boolean) => void;
    title?: ReactNode;
    children?: ReactNode;
    footer?: ReactNode;
    side?: "start" | "end";
    placement?: "left" | "right" | "top" | "bottom";
    size?: ModalSize;
    backdrop?: "opaque" | "blur" | "transparent";
    closeLabel?: string;
    className?: string;
}): import("react").JSX.Element | null;
export declare function DrawerContent({ children, className }: {
    children?: ReactNode | ((onClose: () => void) => ReactNode);
    className?: string;
}): import("react").JSX.Element;
export declare function DrawerHeader({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function DrawerBody({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function DrawerFooter({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export interface TabItem {
    key: string;
    label: ReactNode;
    content: ReactNode;
    disabled?: boolean;
}
export declare function Tab({ children }: {
    title?: ReactNode;
    children?: ReactNode;
    isDisabled?: boolean;
}): import("react").JSX.Element;
/** In-page tabs (distinct from Chips, which are link tabs): roving selection,
 *  Arrow/Home/End keys, tab/tabpanel wiring. Controlled or uncontrolled.
 *  Data shape (items) or composed shape (<Tab key title> children). */
export declare function Tabs({ items: itemsProp, value, selectedKey, defaultValue, onChange, onSelectionChange, label, className, children, variant, color: _color, size: _size, radius: _radius, classNames, ...rest }: {
    items?: TabItem[];
    value?: string;
    selectedKey?: Key;
    defaultValue?: string;
    onChange?: (key: string) => void;
    onSelectionChange?: (key: Key) => void;
    label?: string;
    className?: string;
    children?: ReactNode;
    variant?: "solid" | "underlined" | "bordered" | "light";
    color?: AfColor;
    size?: AfSize;
    radius?: string;
    classNames?: Record<string, string>;
    "aria-label"?: string;
}): import("react").JSX.Element;
/** Toggle switch (settings screens): native checkbox semantics + switch role. */
export declare function Switch({ checked, isSelected, onChange, onValueChange, label, children, disabled, isDisabled, name, size }: {
    checked?: boolean;
    isSelected?: boolean;
    onChange?: (checked: boolean) => void;
    onValueChange?: (checked: boolean) => void;
    label?: ReactNode;
    children?: ReactNode;
    disabled?: boolean;
    isDisabled?: boolean;
    name?: string;
    size?: AfSize;
}): import("react").JSX.Element;
export declare function CheckboxGroup({ value, onValueChange, children, label, className }: {
    value?: string[];
    onValueChange?: (value: string[]) => void;
    children?: ReactNode;
    label?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
/** Checkbox with label/hint (USA forms). */
export declare function Checkbox({ label, hint, className, children, isSelected, onValueChange, isDisabled, isIndeterminate, color: _color, size: _size, value, checked, onChange, ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
    label?: ReactNode;
    hint?: ReactNode;
    children?: ReactNode;
    isSelected?: boolean;
    onValueChange?: (checked: boolean) => void;
    isDisabled?: boolean;
    isIndeterminate?: boolean;
    color?: AfColor;
    size?: AfSize;
}): import("react").JSX.Element;
/** Radio option (same row pattern as Checkbox). */
export declare function Radio({ label, hint, className, children, isSelected, onValueChange, isDisabled, checked, onChange, ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
    label?: ReactNode;
    hint?: ReactNode;
    children?: ReactNode;
    isSelected?: boolean;
    onValueChange?: (checked: boolean) => void;
    isDisabled?: boolean;
}): import("react").JSX.Element;
/** Password field (USA login/registration: dir=ltr, autocomplete) with a
 *  show/hide toggle. Labels are props so ar/en wording stays with the caller. */
export interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type">, FieldShell {
    showLabel?: string;
    hideLabel?: string;
    locale?: Lang;
    /** Show/hide eye toggle (default true). Set false only where a system
     *  deliberately has no reveal affordance. */
    toggle?: boolean;
}
export declare function PasswordInput({ label, hint, error, full, requiredMark, id, className, locale, showLabel, hideLabel, toggle, placeholder, autoComplete, ...rest }: PasswordInputProps): import("react").JSX.Element;
/** Unified login form — the ONLY login fields in every system: central
 *  labels/placeholders (config), PasswordInput show/hide, دخول/"Log in"
 *  submit, optional forgot-password (only where a reset flow exists —
 *  never a dead link) and an MFA slot. Auth logic stays with the caller.
 *  Defaults are the USA/Showroom/Rent shape (email + password, ids/names
 *  "email"/"password") — existing callers need no change. Systems whose
 *  login differs (Cont/Edu/Legal) use the slots instead of a local form:
 *  `identifier` (username/phone/email-or-username field), `password`
 *  (name/id/autocomplete/controlled value), `showPasswordToggle`,
 *  `beforeFields`/`children`/`footer` extra content, field errors. */
export interface LoginIdentifierProps {
    /** Form field name (default "email"). */ name?: string;
    /** Input id (default "email"). */ id?: string;
    type?: "email" | "text" | "tel";
    /** Field title; defaults to the central email/identifier label by type. */
    label?: ReactNode;
    placeholder?: string;
    autoComplete?: string;
    dir?: "ltr" | "rtl";
    required?: boolean;
    value?: string;
    defaultValue?: string;
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
    error?: ReactNode;
    hint?: ReactNode;
}
export interface LoginPasswordProps {
    name?: string;
    id?: string;
    label?: ReactNode;
    placeholder?: string;
    autoComplete?: string;
    required?: boolean;
    value?: string;
    defaultValue?: string;
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
    error?: ReactNode;
    hint?: ReactNode;
}
export declare function LoginForm({ locale, onSubmit, action, method, error, busy, disabled, mfa, forgotHref, onForgot, emailLabel, passwordLabel, submitLabel, identifier, password, showPasswordToggle, beforeFields, children, footer, hidden, className, id }: {
    locale?: Lang;
    onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
    action?: string;
    method?: string;
    error?: ReactNode;
    busy?: boolean;
    /** Disable every field + submit (busy only disables the submit). */
    disabled?: boolean;
    mfa?: ReactNode;
    forgotHref?: string;
    onForgot?: () => void;
    /** Legacy label overrides; prefer identifier.label / password.label. */
    emailLabel?: ReactNode;
    passwordLabel?: ReactNode;
    submitLabel?: ReactNode;
    identifier?: LoginIdentifierProps;
    password?: LoginPasswordProps;
    /** Password eye toggle (default true). */ showPasswordToggle?: boolean;
    /** Extra content above the fields (e.g. tenant/role picker). */
    beforeFields?: ReactNode;
    /** Extra fields between password/MFA and the submit (remember-me, captcha…). */
    children?: ReactNode;
    /** Extra content below submit/forgot (e.g. register/back-to-login link). */
    footer?: ReactNode;
    hidden?: ReactNode;
    className?: string;
    id?: string;
}): import("react").JSX.Element;
/** Two-column form grid (USA screens): fields stack on phone, .af-field-full spans. */
export declare function FormGrid({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
/** Registration screen card: USA login shell, wider for multi-field sign-up
 *  (name/email/password/confirm), same navy patterned wrap + back link. */
export declare function RegistrationCard({ title, subtitle, logo, lang, actions, error, children, footer, backHref, backLabel, locale }: {
    title?: ReactNode;
    subtitle?: ReactNode;
    logo?: ReactNode;
    /** Language pill + extra actions, rendered together above the card. */
    lang?: ReactNode;
    actions?: ReactNode;
    error?: ReactNode;
    children?: ReactNode;
    footer?: ReactNode;
    backHref?: string;
    backLabel?: ReactNode;
    /** Required (0.2.5), same rule as LoginCard. */ locale: Lang;
}): import("react").JSX.Element;
export declare function Chip({ children, color, variant, size, startContent, endContent, onClose, onClick, className, classNames }: {
    children?: ReactNode;
    color?: AfColor;
    variant?: "solid" | "flat" | "bordered" | "light" | "dot" | "shadow" | "faded";
    size?: AfSize;
    startContent?: ReactNode;
    endContent?: ReactNode;
    onClose?: () => void;
    onClick?: () => void;
    className?: string;
    classNames?: Record<string, string>;
}): import("react").JSX.Element;
export declare function Spinner({ size, label, color: _color, className }: {
    size?: AfSize;
    label?: ReactNode;
    color?: AfColor | "white" | "current";
    className?: string;
}): import("react").JSX.Element;
export declare function Divider({ orientation, className }: {
    orientation?: "horizontal" | "vertical";
    className?: string;
}): import("react").JSX.Element;
export declare function Skeleton({ className, style }: {
    className?: string;
    style?: CSSProperties;
}): import("react").JSX.Element;
export declare function Avatar({ src, name, size, className, isBordered: _isBordered, color: _color }: {
    src?: string;
    name?: string;
    size?: AfSize;
    className?: string;
    isBordered?: boolean;
    color?: AfColor;
}): import("react").JSX.Element;
export declare function Progress({ value, maxValue, color, size, label, showValueLabel, className, ...rest }: {
    value?: number;
    maxValue?: number;
    color?: AfColor;
    size?: AfSize;
    label?: ReactNode;
    showValueLabel?: boolean;
    className?: string;
    "aria-label"?: string;
}): import("react").JSX.Element;
export declare function Tooltip({ content, children, placement, closeDelay: _closeDelay, className }: {
    content?: ReactNode;
    children?: ReactNode;
    placement?: string;
    closeDelay?: number;
    className?: string;
}): import("react").JSX.Element;
export declare function Accordion({ children, selectionMode, variant: _variant, className }: {
    children?: ReactNode;
    selectionMode?: "single" | "multiple" | "none";
    variant?: string;
    className?: string;
}): import("react").JSX.Element;
export declare function AccordionItem({ title, children, className, __afKey, ...rest }: {
    title?: ReactNode;
    children?: ReactNode;
    className?: string;
    __afKey?: string;
    "aria-label"?: string;
}): import("react").JSX.Element;
export declare function Code({ children, className, color: _color, size: _size }: {
    children?: ReactNode;
    className?: string;
    color?: AfColor;
    size?: AfSize;
}): import("react").JSX.Element;
export declare function Slider({ label, value, defaultValue, minValue, maxValue, step, onChange, getValue, className, isDisabled }: {
    label?: ReactNode;
    value?: number;
    defaultValue?: number;
    minValue?: number;
    maxValue?: number;
    step?: number;
    onChange?: (value: number) => void;
    getValue?: (value: number) => ReactNode;
    className?: string;
    isDisabled?: boolean;
}): import("react").JSX.Element;
export declare function Navbar({ children, className, classNames, isBordered, isMenuOpen, onMenuOpenChange, maxWidth: _maxWidth, position: _position }: {
    children?: ReactNode;
    className?: string;
    classNames?: Record<string, string>;
    isBordered?: boolean;
    isMenuOpen?: boolean;
    onMenuOpenChange?: (open: boolean) => void;
    maxWidth?: string;
    position?: string;
}): import("react").JSX.Element;
export declare function NavbarContent({ children, className, justify }: {
    children?: ReactNode;
    className?: string;
    justify?: "start" | "center" | "end";
}): import("react").JSX.Element;
export declare function NavbarBrand({ children, className }: {
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function NavbarItem({ children, className, isActive }: {
    children?: ReactNode;
    className?: string;
    isActive?: boolean;
}): import("react").JSX.Element;
export declare function NavbarMenuToggle({ className, icon, ...rest }: {
    className?: string;
    icon?: ReactNode | ((isOpen: boolean) => ReactNode);
    "aria-label"?: string;
}): import("react").JSX.Element;
export declare function NavbarMenu({ children, className, dir }: {
    children?: ReactNode;
    className?: string;
    dir?: string;
}): import("react").JSX.Element | null;
export declare function NavbarMenuItem({ children, className, isActive }: {
    children?: ReactNode;
    className?: string;
    isActive?: boolean;
}): import("react").JSX.Element;
/** Variant class builder (base + variant axes + compound variants). */
export declare function tv(config: {
    base?: string;
    variants?: Record<string, Record<string, string>>;
    compoundVariants?: (Record<string, string | boolean> & {
        className?: string;
        class?: string;
    })[];
    defaultVariants?: Record<string, string | boolean>;
}): (props?: Record<string, string | boolean | undefined> & {
    className?: string;
    class?: string;
}) => string;
/**
 * Reveals its content with a soft fade-up when it scrolls into view. Content is visible by default
 * (server render, no JavaScript, reduced motion); only elements that start below the fold are hidden
 * once the script runs, so nothing can stay invisible.
 */
export declare function Reveal({ children, index, as: Tag, className }: {
    children: ReactNode;
    index?: number;
    as?: "div" | "li" | "section";
    className?: string;
}): import("react").JSX.Element;
/**
 * Counts up to the number inside a formatted value when it first becomes visible ("1,250", "SDG 3,400.50",
 * "92.5%"); prefix, suffix, grouping and decimals are kept. Values without Latin digits are shown as they are.
 */
export declare function CountUp({ value, duration }: {
    value: string;
    locale?: "ar" | "en";
    duration?: number;
}): import("react").JSX.Element;
/**
 * Pointer parallax: children marked data-depth (with --depth-px) drift with the pointer. One rAF-batched
 * CSS-variable update per frame; disabled on touch screens and under reduced motion.
 */
export declare function Parallax({ children, className }: {
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export {};
