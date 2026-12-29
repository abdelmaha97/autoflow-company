"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
// @autoflow/ui — props-driven presentational components, no business logic,
// no data fetching, no router dependency (plain <a href> / callbacks).
// Patterns follow AutoFlow USA + Showroom/Rent components/ui.tsx (PageHead, Kpi,
// Pill, Pager, Field, Table). Styling: ../ui.css (.af-* classes, tokens based).
// Import once in the app:  import "@autoflow/ui/ui.css";
import { useEffect, useId } from "react";
import { Icon } from "@autoflow/icons";
import { cx } from "@autoflow/utils";
export function Button({ variant = "primary", size = "md", href, icon, loading, className, children, disabled, ...rest }) {
    const cls = cx("af-btn", `af-btn-${variant}`, size === "sm" && "af-btn-sm", className);
    const body = (_jsxs(_Fragment, { children: [loading ? _jsx("span", { className: "af-spinner", "aria-hidden": "true" }) : icon ? _jsx(Icon, { name: icon, size: 18 }) : null, children] }));
    if (href && !disabled && !loading)
        return _jsx("a", { className: cls, href: href, children: body });
    return _jsx("button", { className: cls, disabled: disabled || loading, "aria-busy": loading || undefined, ...rest, children: body });
}
/* ---------- Card / StatCard ---------- */
export function Card({ title, icon, actions, className, children }) {
    return (_jsxs("section", { className: cx("af-card", className), children: [(title || actions) && (_jsxs("div", { className: "af-card-head", children: [title && _jsxs("h2", { className: "af-card-title", children: [icon && _jsx(Icon, { name: icon, size: 19 }), title] }), actions && _jsx("div", { className: "af-actions", children: actions })] })), children] }));
}
export function StatCard({ label, value, sub, icon, href, tone }) {
    const body = (_jsxs(_Fragment, { children: [icon && _jsx("span", { className: "af-stat-ico", "aria-hidden": "true", children: _jsx(Icon, { name: icon, size: 20 }) }), _jsx("div", { className: cx("af-stat-value", "af-num", tone && `af-tone-${tone}`), children: value }), _jsx("div", { className: "af-stat-label", children: label }), sub && _jsx("div", { className: "af-small af-muted", children: sub })] }));
    return href ? _jsx("a", { className: "af-stat af-stat-link", href: href, children: body }) : _jsx("div", { className: "af-stat", children: body });
}
function FieldWrap({ id, label, hint, error, required, full, children }) {
    return (_jsxs("div", { className: cx("af-field", full && "af-field-full"), children: [label && _jsxs("label", { className: "af-label", htmlFor: id, children: [label, required ? " *" : ""] }), children, error ? _jsx("p", { className: "af-field-error", role: "alert", children: error }) : hint ? _jsx("p", { className: "af-field-hint", children: hint }) : null] }));
}
export function Input({ label, hint, error, full, id, className, ...rest }) {
    const auto = useId();
    const fieldId = id ?? auto;
    return (_jsx(FieldWrap, { id: fieldId, label: label, hint: hint, error: error, required: rest.required, full: full, children: _jsx("input", { id: fieldId, className: cx("af-input", error ? "af-input-error" : undefined, className), "aria-invalid": error ? true : undefined, ...rest }) }));
}
export function Select({ label, hint, error, full, id, className, options, emptyLabel, children, ...rest }) {
    const auto = useId();
    const fieldId = id ?? auto;
    return (_jsx(FieldWrap, { id: fieldId, label: label, hint: hint, error: error, required: rest.required, full: full, children: _jsxs("select", { id: fieldId, className: cx("af-input", error ? "af-input-error" : undefined, className), "aria-invalid": error ? true : undefined, ...rest, children: [emptyLabel !== undefined && _jsx("option", { value: "", children: emptyLabel }), options.map((o) => _jsx("option", { value: o.value, children: o.label }, o.value)), children] }) }));
}
export function Textarea({ label, hint, error, full, id, className, ...rest }) {
    const auto = useId();
    const fieldId = id ?? auto;
    return (_jsx(FieldWrap, { id: fieldId, label: label, hint: hint, error: error, required: rest.required, full: full, children: _jsx("textarea", { id: fieldId, className: cx("af-input", "af-textarea", error ? "af-input-error" : undefined, className), "aria-invalid": error ? true : undefined, ...rest }) }));
}
export function SearchInput({ value, onChange, placeholder, label, name = "q", className }) {
    return (_jsxs("div", { className: cx("af-search", className), children: [_jsx(Icon, { name: "search", size: 18, className: "af-search-ico" }), _jsx("input", { type: "search", name: name, className: "af-input af-search-input", value: value, placeholder: placeholder, "aria-label": label ?? placeholder, onChange: onChange ? (e) => onChange(e.target.value) : undefined })] }));
}
/* ---------- Table ---------- */
export function Table({ head, children, empty, className }) {
    return (_jsx("div", { className: cx("af-table-wrap", className), children: _jsxs("table", { className: "af-table", children: [_jsx("thead", { children: _jsx("tr", { children: head.map((h, i) => _jsx("th", { children: h }, i)) }) }), _jsxs("tbody", { children: [children, empty ? _jsx("tr", { children: _jsx("td", { colSpan: head.length, className: "af-muted", children: empty }) }) : null] })] }) }));
}
export function DataTable({ columns, rows, rowKey, empty }) {
    return (_jsx("div", { className: "af-table-wrap", children: _jsxs("table", { className: "af-table", children: [_jsx("thead", { children: _jsx("tr", { children: columns.map((c) => _jsx("th", { className: c.numeric ? "af-num-cell" : undefined, children: c.header }, c.key)) }) }), _jsxs("tbody", { children: [rows.map((row, i) => (_jsx("tr", { children: columns.map((c) => _jsx("td", { className: c.numeric ? "af-num-cell af-num" : undefined, children: c.render(row) }, c.key)) }, rowKey(row, i)))), rows.length === 0 && empty ? _jsx("tr", { children: _jsx("td", { colSpan: columns.length, className: "af-muted", children: empty }) }) : null] })] }) }));
}
/* ---------- Modal / Dialog ---------- */
export function Modal({ open, onClose, title, children, footer, closeLabel = "Close" }) {
    useEffect(() => {
        if (!open)
            return;
        const onKey = (e) => { if (e.key === "Escape")
            onClose(); };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open, onClose]);
    if (!open)
        return null;
    return (_jsx("div", { className: "af-modal-backdrop", onClick: onClose, children: _jsxs("div", { className: "af-modal", role: "dialog", "aria-modal": "true", "aria-label": typeof title === "string" ? title : undefined, onClick: (e) => e.stopPropagation(), children: [(title || closeLabel) && (_jsxs("div", { className: "af-modal-head", children: [title && _jsx("h2", { className: "af-modal-title", children: title }), _jsx("button", { type: "button", className: "af-icon-btn", onClick: onClose, "aria-label": closeLabel, children: _jsx(Icon, { name: "x", size: 18 }) })] })), _jsx("div", { className: "af-modal-body", children: children }), footer && _jsx("div", { className: "af-modal-foot af-actions", children: footer })] }) }));
}
export const Dialog = Modal;
/* ---------- Alert / Toast / Badge ---------- */
export function Alert({ tone = "info", title, children, icon }) {
    return (_jsxs("div", { className: `af-alert af-alert-${tone}`, role: tone === "bad" ? "alert" : "status", children: [icon && _jsx(Icon, { name: icon, size: 18 }), _jsxs("div", { children: [title && _jsx("strong", { children: title }), children] })] }));
}
export function Toast({ tone = "info", title, message, onDismiss, dismissLabel = "Dismiss" }) {
    return (_jsxs("div", { className: `af-toast af-alert-${tone}`, role: "status", children: [_jsxs("div", { children: [title && _jsx("strong", { children: title }), message] }), onDismiss && _jsx("button", { type: "button", className: "af-icon-btn", onClick: onDismiss, "aria-label": dismissLabel, children: _jsx(Icon, { name: "x", size: 16 }) })] }));
}
export function ToastStack({ toasts, onDismiss }) {
    if (toasts.length === 0)
        return null;
    return (_jsx("div", { className: "af-toast-stack", "aria-live": "polite", children: toasts.map((t) => _jsx(Toast, { ...t, onDismiss: onDismiss ? () => onDismiss(t.id) : undefined }, t.id)) }));
}
export function Badge({ tone = "muted", children, className }) {
    return _jsx("span", { className: cx("af-badge", `af-badge-${tone}`, className), children: children });
}
/* ---------- States ---------- */
export function EmptyState({ icon = "list", title, children, action }) {
    return (_jsxs("div", { className: "af-empty", children: [icon && _jsx("span", { className: "af-empty-ico", "aria-hidden": "true", children: _jsx(Icon, { name: icon, size: 26 }) }), title && _jsx("p", { className: "af-empty-title", children: title }), children && _jsx("div", { className: "af-muted", children: children }), action && _jsx("div", { className: "af-actions af-empty-action", children: action })] }));
}
export function Loading({ label, skeleton = false, rows = 3 }) {
    if (skeleton)
        return (_jsx("div", { className: "af-skeleton", role: "status", "aria-label": typeof label === "string" ? label : undefined, children: Array.from({ length: rows }, (_, i) => _jsx("div", { className: "af-skeleton-row" }, i)) }));
    return _jsxs("div", { className: "af-loading", role: "status", children: [_jsx("span", { className: "af-spinner", "aria-hidden": "true" }), label] });
}
export function ErrorState({ title, children, onRetry, retryLabel = "Retry" }) {
    return (_jsxs("div", { className: "af-empty af-error-state", role: "alert", children: [_jsx("span", { className: "af-empty-ico af-tone-bad", "aria-hidden": "true", children: _jsx(Icon, { name: "alert", size: 26 }) }), title && _jsx("p", { className: "af-empty-title", children: title }), children && _jsx("div", { className: "af-muted", children: children }), onRetry && _jsx("div", { className: "af-actions af-empty-action", children: _jsx(Button, { variant: "ghost", size: "sm", onClick: onRetry, children: retryLabel }) })] }));
}
/* ---------- Pagination ---------- */
export function Pagination({ page, pages, hrefForPage, onPage, prevLabel = "Previous", nextLabel = "Next", hideDisabled, label = "Pagination" }) {
    if (pages <= 1)
        return null;
    const control = (target, label, enabled) => {
        if (!enabled)
            return hideDisabled ? null : _jsx("span", { className: "af-btn af-btn-ghost af-btn-sm af-btn-disabled", "aria-disabled": "true", children: label });
        if (hrefForPage)
            return _jsx("a", { className: "af-btn af-btn-ghost af-btn-sm", href: hrefForPage(target), children: label });
        return _jsx("button", { type: "button", className: "af-btn af-btn-ghost af-btn-sm", onClick: () => onPage?.(target), children: label });
    };
    return (_jsxs("nav", { className: "af-actions af-pagination", "aria-label": label, children: [control(page - 1, prevLabel, page > 1), _jsxs("span", { className: "af-small af-muted af-num", children: [page, " / ", pages] }), control(page + 1, nextLabel, page < pages)] }));
}
/** Link-based tabs/filters (?tab=…): work without JS, deep-linkable. Plain <a>, no router. */
export function Chips({ items, label, className }) {
    return (_jsx("nav", { className: cx("af-chips", className), "aria-label": label, children: items.map((item) => (_jsxs("a", { href: item.href, className: "af-chip", "aria-current": item.current ? "true" : undefined, children: [item.label, item.count !== undefined && _jsx("span", { className: "af-chip-cnt", children: item.count })] }, item.key))) }));
}
/* ---------- Page head / shell ---------- */
export function PageHead({ title, sub, children, welcome }) {
    return (_jsxs("div", { className: cx("af-page-head", welcome && "af-page-head-welcome"), children: [_jsxs("div", { children: [_jsx("h1", { children: title }), sub && _jsx("p", { children: sub })] }), children && _jsx("div", { className: "af-actions", children: children })] }));
}
export function Sidebar({ items, label, children }) {
    return (_jsxs("nav", { className: "af-sidebar", "aria-label": label, children: [items?.map((item, i) => (_jsxs("a", { href: item.href, "aria-current": item.current ? "page" : undefined, children: [item.icon && _jsx(Icon, { name: item.icon, size: 19 }), item.label] }, i))), children] }));
}
export function Header({ brand, sub, logo, actions, children }) {
    return (_jsxs("header", { className: "af-header", children: [_jsxs("div", { className: "af-header-brand", children: [logo, (brand || sub) && _jsxs("span", { className: "af-brand-txt", children: [brand, sub && _jsx("small", { children: sub })] })] }), children, actions && _jsx("div", { className: "af-actions af-header-actions", children: actions })] }));
}
export function Footer({ children }) {
    return _jsx("footer", { className: "af-footer", children: children });
}
/** USA dashboard shell: top bar + nav (horizontal on phone, sidebar >=960px) + content + footer. */
export function DashboardShell({ header, nav, footer, children }) {
    return (_jsxs("div", { className: "af-shell", children: [header, nav, _jsxs("div", { className: "af-shell-body", children: [_jsx("main", { className: "af-main", children: children }), footer] })] }));
}
/* ---------- Login ---------- */
export function LoginCard({ title, subtitle, logo, error, children, footer }) {
    return (_jsx("main", { className: "af-login-wrap", children: _jsxs("div", { className: "af-login-box", children: [_jsxs("section", { className: "af-card af-login-card", children: [_jsxs("div", { className: "af-login-head", children: [logo, title && _jsx("h1", { children: title }), subtitle && _jsx("p", { className: "af-muted", children: subtitle })] }), error && _jsx(Alert, { tone: "bad", children: error }), children] }), footer && _jsx("div", { className: "af-login-foot", children: footer })] }) }));
}
