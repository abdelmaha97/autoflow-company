import { type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { type IconName } from "@autoflow/icons";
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
}
export declare function DataTable<T>({ columns, rows, rowKey, empty }: {
    columns: Column<T>[];
    rows: T[];
    rowKey: (row: T, index: number) => string | number;
    empty?: ReactNode;
}): import("react").JSX.Element;
export declare function Modal({ open, onClose, title, children, footer, closeLabel }: {
    open: boolean;
    onClose: () => void;
    title?: ReactNode;
    children?: ReactNode;
    footer?: ReactNode;
    closeLabel?: string;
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
export declare function Pagination({ page, pages, hrefForPage, onPage, prevLabel, nextLabel, hideDisabled, label }: {
    page: number;
    pages: number;
    hrefForPage?: (page: number) => string;
    onPage?: (page: number) => void;
    prevLabel?: string;
    nextLabel?: string;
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
export declare function Header({ brand, sub, logo, actions, children }: {
    brand?: ReactNode;
    sub?: ReactNode;
    logo?: ReactNode;
    actions?: ReactNode;
    children?: ReactNode;
}): import("react").JSX.Element;
export declare function Footer({ children }: {
    children?: ReactNode;
}): import("react").JSX.Element;
/** USA dashboard shell: top bar + nav (horizontal on phone, sidebar >=960px) + content + footer. */
export declare function DashboardShell({ header, nav, footer, children }: {
    header: ReactNode;
    nav?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function LoginCard({ title, subtitle, logo, error, children, footer }: {
    title?: ReactNode;
    subtitle?: ReactNode;
    logo?: ReactNode;
    error?: ReactNode;
    children?: ReactNode;
    footer?: ReactNode;
}): import("react").JSX.Element;
export {};
