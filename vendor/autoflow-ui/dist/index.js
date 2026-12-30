"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
// @autoflow/ui — props-driven presentational components, no business logic,
// no data fetching, no router dependency (plain <a href> / callbacks).
// Source of truth: AutoFlow USA for Header/nav/registration/screens/forms/
// buttons/tables/sidebar/cards; Hero/Footer (LandingHero/HeroArt/SiteFooter)
// are the AutoFlow Legal components, housed here centrally — Legal itself
// imports them from @autoflow/ui and keeps no local copy. Styling: ../ui.css.
// Import once in the app:  import "@autoflow/ui/ui.css";
import { Children, cloneElement, createContext, createElement, isValidElement, useCallback, useContext, useEffect, useId, useRef, useState } from "react";
import { Icon, iconPaths } from "@autoflow/icons";
import { cx } from "@autoflow/utils";
import { footerLine, labels, langLabels, stripFixedYear } from "@autoflow/config";
import { LOGO_FULL_LG, LOGO_FULL_SM, LOGO_LIGHT_DATA, LOGO_MARK, LOGO_RATIO } from "./brand-logo-data.js";
import { paginationWindow } from "./vanilla.js";
const toneOfColor = (color) => color === "success" ? "ok" : color === "warning" ? "warn" : color === "danger" ? "bad"
    : color === "primary" || color === "secondary" ? "brand" : "muted";
export function Button({ variant, color, size = "md", href, icon, loading, isLoading, isDisabled, isIconOnly, fullWidth, startContent, endContent, onPress, as, radius, disableRipple: _disableRipple, className, children, disabled, onClick, type, ...rest }) {
    const busy = loading || isLoading;
    const off = disabled || isDisabled;
    const v = variant ?? (color ? "solid" : "primary");
    const cls = cx("af-btn", v === "solid" ? `af-btn-solid af-btn-solid-${color ?? "primary"}`
        : v === "flat" ? `af-btn-flat af-btn-flat-${color ?? "default"}`
            : v === "light" ? `af-btn-light af-btn-light-${color ?? "default"}`
                : v === "bordered" || v === "faded" ? `af-btn-bordered af-btn-bordered-${color ?? "default"}`
                    : v === "shadow" ? `af-btn-solid af-btn-solid-${color ?? "primary"} af-btn-shadow`
                        : `af-btn-${v}`, size === "sm" && "af-btn-sm", size === "lg" && "af-btn-lg", isIconOnly && "af-btn-icon-only", fullWidth && "af-btn-full", radius === "full" && "af-btn-radius-full", className);
    const body = (_jsxs(_Fragment, { children: [busy ? _jsx("span", { className: "af-spinner", "aria-hidden": "true" }) : icon ? _jsx(Icon, { name: icon, size: 18 }) : startContent, children, endContent] }));
    const handle = (e) => { onClick?.(e); onPress?.(e); };
    if (as && as !== "button") {
        return createElement(as, { className: cls, href, onClick: off || busy ? undefined : handle,
            "aria-disabled": off || busy || undefined, ...rest }, body);
    }
    if (href && !off && !busy)
        return _jsx("a", { className: cls, href: href, onClick: handle, ...rest, children: body });
    return _jsx("button", { type: type, className: cls, disabled: off || busy, "aria-busy": busy || undefined, onClick: handle, ...rest, children: body });
}
export function ButtonGroup({ children, className }) {
    return _jsx("div", { className: cx("af-btn-group", className), role: "group", children: children });
}
/* ---------- Card / StatCard ---------- */
export function Card({ title, icon, actions, className, children, as, href, isPressable, onPress, shadow, radius, style, draggable, onDragStart, onDragEnd }) {
    const cls = cx("af-card", shadow === "none" && "af-card-no-shadow", isPressable && "af-card-pressable", className);
    const inner = (_jsxs(_Fragment, { children: [(title || actions) && (_jsxs("div", { className: "af-card-head", children: [title && _jsxs("h2", { className: "af-card-title", children: [icon && _jsx(Icon, { name: icon, size: 19 }), title] }), actions && _jsx("div", { className: "af-actions", children: actions })] })), children] }));
    const extra = { className: cls, style, draggable, onDragStart, onDragEnd,
        onClick: onPress, role: isPressable && !href && !as ? "button" : undefined,
        tabIndex: isPressable && !href && !as ? 0 : undefined };
    if (as)
        return createElement(as, { ...extra, href }, inner);
    if (href)
        return _jsx("a", { ...extra, href: href, style: { textDecoration: "none", color: "inherit", ...style }, children: inner });
    return _jsx("section", { ...extra, children: inner });
}
export function CardBody({ children, className }) {
    return _jsx("div", { className: cx("af-card-body", className), children: children });
}
export function CardHeader({ children, className, onClick, onKeyDown, role, tabIndex, ...rest }) {
    return _jsx("div", { className: cx("af-card-header", className), onClick: onClick, onKeyDown: onKeyDown, role: role, tabIndex: tabIndex, ...rest, children: children });
}
export function StatCard({ label, value, sub, icon, href, tone }) {
    const body = (_jsxs(_Fragment, { children: [icon && _jsx("span", { className: "af-stat-ico", "aria-hidden": "true", children: _jsx(Icon, { name: icon, size: 20 }) }), _jsx("div", { className: cx("af-stat-value", "af-num", tone && `af-tone-${tone}`), children: value }), _jsx("div", { className: "af-stat-label", children: label }), sub && _jsx("div", { className: "af-small af-muted", children: sub })] }));
    return href ? _jsx("a", { className: "af-stat af-stat-link", href: href, children: body }) : _jsx("div", { className: "af-stat", children: body });
}
/** Stats strip: 4 KPI cards in a row (2 on phone/tablet). Children are StatCards. */
export function StatsStrip({ children, className }) {
    return _jsx("div", { className: cx("af-stats", className), children: children });
}
function FieldWrap({ id, label, hint, error, required, full, requiredMark = true, children }) {
    return (_jsxs("div", { className: cx("af-field", full && "af-field-full"), children: [label && _jsxs("label", { className: "af-label", htmlFor: id, children: [label, required && requiredMark ? " *" : ""] }), children, error ? _jsx("p", { className: "af-field-error", role: "alert", children: error }) : hint ? _jsx("p", { className: "af-field-hint", children: hint }) : null] }));
}
export function Input({ ref, label, hint, error, full, requiredMark, id, className, description, errorMessage, isInvalid, isRequired, isDisabled, isReadOnly, variant: _variant, size, startContent, endContent, classNames, onValueChange, onChange, ...rest }) {
    const auto = useId();
    const fieldId = id ?? auto;
    const err = error ?? (isInvalid ? errorMessage : undefined);
    const field = (_jsx("input", { ref: ref, id: fieldId, className: cx("af-input", size === "sm" && "af-input-sm", err ? "af-input-error" : undefined, classNames?.input, className), "aria-invalid": err || isInvalid ? true : undefined, required: rest.required || isRequired, disabled: rest.disabled || isDisabled, readOnly: rest.readOnly || isReadOnly, onChange: (e) => { onChange?.(e); onValueChange?.(e.target.value); }, ...rest }));
    return (_jsx(FieldWrap, { id: fieldId, label: label, hint: hint ?? description, error: err, required: rest.required || isRequired, full: full, requiredMark: requiredMark, children: (startContent || endContent)
            ? _jsxs("div", { className: cx("af-input-wrap", classNames?.inputWrapper), children: [startContent && _jsx("span", { className: "af-input-affix", children: startContent }), field, endContent && _jsx("span", { className: "af-input-affix", children: endContent })] })
            : field }));
}
export function SelectItem({ children, className, isDisabled, textValue }) {
    return _jsx("option", { className: className, disabled: isDisabled, label: textValue, children: children });
}
export function Select({ label, hint, error, full, id, className, options = [], emptyLabel, children, description, errorMessage, isInvalid, isRequired, isDisabled, isReadOnly: _isReadOnly, variant: _variant, size, startContent, endContent, classNames, selectedKeys, defaultSelectedKeys, onSelectionChange, placeholder, selectionMode, value, defaultValue, onChange, ...rest }) {
    const auto = useId();
    const fieldId = id ?? auto;
    const err = error ?? (isInvalid ? errorMessage : undefined);
    const items = [];
    const collect = (node) => {
        Children.forEach(node, (child) => {
            if (!isValidElement(child)) {
                if (child != null && child !== false)
                    items.push(child);
                return;
            }
            const el = child;
            if (el.type === SelectItem) {
                const key = el.key != null ? String(el.key).replace(/^\.\$/, "") : "";
                items.push(_jsx("option", { value: key, className: el.props.className, disabled: el.props.isDisabled, children: el.props.children ?? el.props.textValue }, key));
            }
            else if (el.type === "option" || el.type === "optgroup")
                items.push(el);
            else
                collect(el.props.children);
        });
    };
    collect(children);
    const selected = selectedKeys ? [...selectedKeys].map(String) : undefined;
    const selValue = selectionMode === "multiple" ? selected
        : value ?? (selected ? (selected[0] ?? "") : undefined);
    const field = (_jsxs("select", { id: fieldId, className: cx("af-input", size === "sm" && "af-input-sm", err ? "af-input-error" : undefined, classNames?.trigger, className), "aria-invalid": err || isInvalid ? true : undefined, required: rest.required || isRequired, disabled: rest.disabled || isDisabled, multiple: selectionMode === "multiple", value: selValue, defaultValue: selValue === undefined ? (defaultValue ?? (defaultSelectedKeys ? [...defaultSelectedKeys].map(String)[0] : undefined)) : undefined, onChange: (e) => {
            onChange?.(e);
            const vals = selectionMode === "multiple"
                ? [...e.target.selectedOptions].map((o) => o.value) : [e.target.value];
            onSelectionChange?.(new Set(vals.filter((v) => v !== "" || placeholder === undefined)));
        }, ...rest, children: [placeholder !== undefined && _jsx("option", { value: "", children: placeholder }), emptyLabel !== undefined && _jsx("option", { value: "", children: emptyLabel }), options.map((o) => _jsx("option", { value: o.value, children: o.label }, o.value)), items] }));
    return (_jsx(FieldWrap, { id: fieldId, label: label, hint: hint ?? description, error: err, required: rest.required || isRequired, full: full, children: (startContent || endContent)
            ? _jsxs("div", { className: "af-input-wrap", children: [startContent && _jsx("span", { className: "af-input-affix", children: startContent }), field, endContent && _jsx("span", { className: "af-input-affix", children: endContent })] })
            : field }));
}
export function Textarea({ ref, label, hint, error, full, id, className, description, errorMessage, isInvalid, isRequired, isDisabled, isReadOnly, variant: _variant, size, startContent: _startContent, endContent: _endContent, classNames, onValueChange, onChange, minRows, maxRows: _maxRows, rows, ...rest }) {
    const auto = useId();
    const fieldId = id ?? auto;
    const err = error ?? (isInvalid ? errorMessage : undefined);
    return (_jsx(FieldWrap, { id: fieldId, label: label, hint: hint ?? description, error: err, required: rest.required || isRequired, full: full, children: _jsx("textarea", { ref: ref, id: fieldId, rows: rows ?? minRows, className: cx("af-input", "af-textarea", size === "sm" && "af-input-sm", err ? "af-input-error" : undefined, classNames?.input, className), "aria-invalid": err || isInvalid ? true : undefined, required: rest.required || isRequired, disabled: rest.disabled || isDisabled, readOnly: rest.readOnly || isReadOnly, onChange: (e) => { onChange?.(e); onValueChange?.(e.target.value); }, ...rest }) }));
}
export function SearchInput({ value, onChange, onFocus, placeholder, label, name = "q", className }) {
    return (_jsxs("div", { className: cx("af-search", className), children: [_jsx(Icon, { name: "search", size: 18, className: "af-search-ico" }), _jsx("input", { type: "search", name: name, className: "af-input af-search-input", value: value, placeholder: placeholder, "aria-label": label ?? placeholder, onFocus: onFocus, onChange: onChange ? (e) => onChange(e.target.value) : undefined })] }));
}
const TableContext = createContext({ rowKeys: [] });
export function Table({ head, children, empty, className, removeWrapper, shadow: _shadow, isStriped, selectionMode, selectedKeys, onSelectionChange, sortDescriptor, onSortChange, ...rest }) {
    // Collect row keys (for select-all) from TableBody children when static.
    const rowKeys = [];
    const scan = (node) => Children.forEach(node, (c) => {
        if (!isValidElement(c))
            return;
        const el = c;
        if (el.type === TableRow && el.key != null)
            rowKeys.push(String(el.key).replace(/^\.\$/, ""));
        else if (typeof el.props.children !== "function")
            scan(el.props.children);
    });
    scan(children);
    const table = head ? (_jsxs("table", { className: cx("af-table", isStriped && "af-table-striped"), ...rest, children: [_jsx("thead", { children: _jsx("tr", { children: head.map((h, i) => _jsx("th", { children: h }, i)) }) }), _jsxs("tbody", { children: [children, empty ? _jsx("tr", { children: _jsx("td", { colSpan: head.length, className: "af-muted", children: empty }) }) : null] })] })) : (_jsx(TableContext.Provider, { value: { selectionMode, selectedKeys, onSelectionChange, sortDescriptor, onSortChange, rowKeys }, children: _jsx("table", { className: cx("af-table", isStriped && "af-table-striped"), ...rest, children: children }) }));
    return removeWrapper ? table : _jsx("div", { className: cx("af-table-wrap", className), children: table });
}
export function TableHeader({ children, className }) {
    const ctx = useContext(TableContext);
    const selectable = ctx.selectionMode === "multiple" && ctx.onSelectionChange;
    const allSelected = ctx.selectedKeys === "all" ||
        (ctx.selectedKeys instanceof Set && ctx.rowKeys.length > 0 && ctx.rowKeys.every((k) => ctx.selectedKeys.has(k) || ctx.selectedKeys.has(String(k))));
    return (_jsx("thead", { className: className, children: _jsxs("tr", { children: [selectable && (_jsx("th", { className: "af-table-check", children: _jsx("input", { type: "checkbox", className: "af-check", "aria-label": "Select all", checked: !!allSelected, onChange: (e) => ctx.onSelectionChange?.(e.target.checked ? "all" : new Set()) }) })), Children.map(children, (c) => isValidElement(c) && c.type === TableColumn
                    ? cloneElement(c, { __afColKey: c.key != null ? String(c.key).replace(/^\.\$/, "") : undefined })
                    : c)] }) }));
}
export function TableColumn({ children, className, allowsSorting, __afColKey }) {
    const ctx = useContext(TableContext);
    const active = __afColKey != null && String(ctx.sortDescriptor?.column) === __afColKey;
    if (allowsSorting && ctx.onSortChange && __afColKey != null) {
        const dir = active && ctx.sortDescriptor?.direction === "ascending" ? "descending" : "ascending";
        return (_jsx("th", { className: className, "aria-sort": active ? ctx.sortDescriptor?.direction : "none", children: _jsxs("button", { type: "button", className: "af-th-sort", onClick: () => ctx.onSortChange?.({ column: __afColKey, direction: dir }), children: [children, _jsx("span", { "aria-hidden": "true", children: active ? (ctx.sortDescriptor?.direction === "ascending" ? " ↑" : " ↓") : " ↕" })] }) }));
    }
    return _jsx("th", { className: className, children: children });
}
export function TableBody({ children, items, emptyContent, isLoading, className }) {
    const rows = typeof children === "function"
        ? (items ?? []).map((item) => children(item))
        : children;
    const isEmpty = !isLoading && Children.count(rows) === 0;
    const withKeys = Children.map(rows, (c) => isValidElement(c) && c.type === TableRow
        ? cloneElement(c, { __afRowKey: c.key != null ? String(c.key).replace(/^\.\$/, "") : undefined })
        : c);
    return (_jsxs("tbody", { className: className, children: [withKeys, isEmpty && emptyContent != null && (_jsx("tr", { children: _jsx("td", { colSpan: 99, className: "af-muted af-table-empty", children: emptyContent }) }))] }));
}
export function TableRow({ children, className, __afRowKey }) {
    const ctx = useContext(TableContext);
    const selectable = ctx.selectionMode === "multiple" && ctx.onSelectionChange && __afRowKey != null;
    const checked = ctx.selectedKeys === "all" ||
        (ctx.selectedKeys instanceof Set && (ctx.selectedKeys.has(__afRowKey) || ctx.selectedKeys.has(Number(__afRowKey))));
    return (_jsxs("tr", { className: cx(className, checked && selectable ? "af-table-row-selected" : undefined), children: [selectable && (_jsx("td", { className: "af-table-check", children: _jsx("input", { type: "checkbox", className: "af-check", "aria-label": "Select row", checked: !!checked, onChange: (e) => {
                        const next = new Set(ctx.selectedKeys instanceof Set ? ctx.selectedKeys : ctx.rowKeys);
                        if (e.target.checked)
                            next.add(/^-?\d+$/.test(__afRowKey) ? Number(__afRowKey) : __afRowKey);
                        else {
                            next.delete(__afRowKey);
                            next.delete(Number(__afRowKey));
                        }
                        ctx.onSelectionChange?.(next);
                    } }) })), children] }));
}
export function TableCell({ children, className }) {
    return _jsx("td", { className: className, children: children });
}
export function DataTable({ columns, rows, rowKey, empty, caption, sort, onSort, footer, className }) {
    return (_jsx("div", { className: cx("af-table-wrap", className), children: _jsxs("table", { className: "af-table", children: [caption && _jsx("caption", { className: "af-table-caption", children: caption }), _jsx("thead", { children: _jsx("tr", { children: columns.map((c) => {
                            const active = sort?.key === c.key;
                            return (_jsx("th", { className: c.numeric ? "af-num-cell" : undefined, "aria-sort": c.sortable ? (active ? (sort.direction === "asc" ? "ascending" : "descending") : "none") : undefined, children: c.sortable && onSort
                                    ? _jsxs("button", { type: "button", className: "af-th-sort", onClick: () => onSort(c.key), children: [c.header, _jsx("span", { "aria-hidden": "true", children: active ? (sort.direction === "asc" ? " ↑" : " ↓") : " ↕" })] })
                                    : c.header }, c.key));
                        }) }) }), _jsxs("tbody", { children: [rows.map((row, i) => (_jsx("tr", { children: columns.map((c) => _jsx("td", { className: c.numeric ? "af-num-cell af-num" : undefined, children: c.render(row) }, c.key)) }, rowKey(row, i)))), rows.length === 0 && empty ? _jsx("tr", { children: _jsx("td", { colSpan: columns.length, className: "af-muted", children: empty }) }) : null] }), footer && _jsx("tfoot", { children: _jsx("tr", { children: _jsx("td", { colSpan: columns.length, children: footer }) }) })] }) }));
}
/* ---------- Modal / Dialog ---------- */
const ModalContext = createContext({ close: () => { } });
export function Modal({ open, isOpen, onClose, onOpenChange, title, children, footer, closeLabel = "Close", size = "md", backdrop, placement: _placement, scrollBehavior: _scrollBehavior, hideCloseButton, dir, className }) {
    const shown = open ?? isOpen ?? false;
    const close = useCallback(() => { onClose?.(); onOpenChange?.(false); }, [onClose, onOpenChange]);
    const titleId = useId();
    useEffect(() => {
        if (!shown)
            return;
        const onKey = (e) => { if (e.key === "Escape")
            close(); };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [shown, close]);
    if (!shown)
        return null;
    const composed = Children.toArray(children).some((c) => isValidElement(c) && c.type === ModalContent);
    return (_jsx("div", { className: cx("af-modal-backdrop", backdrop === "blur" && "af-backdrop-blur", backdrop === "transparent" && "af-backdrop-clear"), onClick: close, dir: dir, children: _jsx("div", { className: cx("af-modal", size !== "md" && `af-modal-${size}`, composed && "af-modal-composed", className), role: "dialog", "aria-modal": "true", "aria-labelledby": title ? titleId : undefined, "aria-label": !title ? closeLabel : undefined, onClick: (e) => e.stopPropagation(), children: _jsx(ModalContext.Provider, { value: { close }, children: composed ? (_jsxs(_Fragment, { children: [!hideCloseButton && (_jsx("button", { type: "button", className: "af-icon-btn af-modal-close", onClick: close, "aria-label": closeLabel, children: _jsx(Icon, { name: "x", size: 18 }) })), children] })) : (_jsxs(_Fragment, { children: [(title || closeLabel) && (_jsxs("div", { className: "af-modal-head", children: [title && _jsx("h2", { id: titleId, className: "af-modal-title", children: title }), !hideCloseButton && _jsx("button", { type: "button", className: "af-icon-btn", onClick: close, "aria-label": closeLabel, children: _jsx(Icon, { name: "x", size: 18 }) })] })), _jsx("div", { className: "af-modal-body", children: children }), footer && _jsx("div", { className: "af-modal-foot af-actions", children: footer })] })) }) }) }));
}
export const Dialog = Modal;
export function ModalContent({ children, className }) {
    const { close } = useContext(ModalContext);
    return _jsx("div", { className: cx("af-modal-content", className), children: typeof children === "function" ? children(close) : children });
}
export function ModalHeader({ children, className }) {
    return _jsx("div", { className: cx("af-modal-header", className), children: children });
}
export function ModalBody({ children, className }) {
    return _jsx("div", { className: cx("af-modal-body", className), children: children });
}
export function ModalFooter({ children, className }) {
    return _jsx("div", { className: cx("af-modal-foot af-actions", className), children: children });
}
export function useDisclosure(defaultOpen = false) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const onOpen = useCallback(() => setIsOpen(true), []);
    const onClose = useCallback(() => setIsOpen(false), []);
    const onOpenChange = useCallback((open) => setIsOpen((o) => open ?? !o), []);
    return { isOpen, onOpen, onClose, onOpenChange };
}
/* ---------- Alert / Toast / Badge ---------- */
export function Alert({ tone, color, variant: _variant, title, description, children, icon, className }) {
    const t = tone ?? (color === "danger" ? "bad" : color === "success" ? "ok" : color === "warning" ? "warn" : "info");
    return (_jsxs("div", { className: cx(`af-alert af-alert-${t}`, className), role: t === "bad" ? "alert" : "status", children: [icon && _jsx(Icon, { name: icon, size: 18 }), _jsxs("div", { children: [title && _jsx("strong", { children: title }), description, children] })] }));
}
export function Toast({ tone = "info", title, message, onDismiss, dismissLabel = "Dismiss" }) {
    return (_jsxs("div", { className: `af-toast af-alert-${tone}`, role: "status", children: [_jsxs("div", { children: [title && _jsx("strong", { children: title }), message] }), onDismiss && _jsx("button", { type: "button", className: "af-icon-btn", onClick: onDismiss, "aria-label": dismissLabel, children: _jsx(Icon, { name: "x", size: 16 }) })] }));
}
export function ToastStack({ toasts, onDismiss }) {
    if (toasts.length === 0)
        return null;
    return (_jsx("div", { className: "af-toast-stack", "aria-live": "polite", children: toasts.map((t) => _jsx(Toast, { ...t, onDismiss: onDismiss ? () => onDismiss(t.id) : undefined }, t.id)) }));
}
export function Badge({ tone, color, content, isInvisible, shape: _shape, size: _size, children, className }) {
    const t = tone ?? toneOfColor(color);
    if (content !== undefined || isInvisible !== undefined) {
        return (_jsxs("span", { className: "af-badge-wrap", children: [children, !isInvisible && content != null && content !== "" && (_jsx("span", { className: cx("af-badge af-badge-count", `af-badge-${t}`, className), children: content }))] }));
    }
    return _jsx("span", { className: cx("af-badge", `af-badge-${t}`, className), children: children });
}
const toastListeners = new Set();
let toastSeq = 0;
export function addToast({ title, description, color, timeout = 5000 }) {
    const tone = color === "danger" ? "bad" : color === "success" ? "ok" : color === "warning" ? "warn" : "info";
    const item = { id: ++toastSeq, tone: tone, title, message: description, timeout };
    toastListeners.forEach((fn) => fn(item));
    return item.id;
}
export function ToastProvider() {
    const [toasts, setToasts] = useState([]);
    useEffect(() => {
        const fn = (t) => {
            setToasts((prev) => [...prev.slice(-4), t]);
            if (t.timeout)
                setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== t.id)), t.timeout);
        };
        toastListeners.add(fn);
        return () => { toastListeners.delete(fn); };
    }, []);
    return _jsx(ToastStack, { toasts: toasts, onDismiss: (id) => setToasts((prev) => prev.filter((x) => x.id !== id)) });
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
export function Pagination({ page, pages: pagesProp, total, onChange, showControls, color: _color, size: _size, classNames, hrefForPage, onPage, prevLabel = "Previous", nextLabel = "Next", hideDisabled, label = "Pagination", numbered, pageLabel }) {
    const pages = pagesProp ?? total ?? 1;
    const go = onPage ?? onChange;
    const isNumbered = numbered ?? (total !== undefined);
    if (pages <= 1)
        return null;
    const control = (target, label, enabled) => {
        if (!enabled)
            return hideDisabled ? null : _jsx("span", { className: "af-btn af-btn-ghost af-btn-sm af-btn-disabled", "aria-disabled": "true", children: label });
        if (hrefForPage)
            return _jsx("a", { className: "af-btn af-btn-ghost af-btn-sm", href: hrefForPage(target), children: label });
        return _jsx("button", { type: "button", className: "af-btn af-btn-ghost af-btn-sm", onClick: () => go?.(target), children: label });
    };
    return (_jsxs("nav", { className: "af-actions af-pagination", "aria-label": label, children: [control(page - 1, prevLabel, page > 1), isNumbered ? paginationWindow(page, pages).map((n, i) => n === null
                ? _jsx("span", { className: "af-pagination-gap", "aria-hidden": "true", children: "\u2026" }, `gap-${i}`)
                : hrefForPage
                    ? _jsx("a", { className: cx("af-btn af-btn-sm", n === page ? cx("af-btn-primary", classNames?.cursor) : "af-btn-ghost"), href: hrefForPage(n), "aria-current": n === page ? "page" : undefined, "aria-label": pageLabel?.(n), children: n }, n)
                    : _jsx("button", { type: "button", className: cx("af-btn af-btn-sm", n === page ? cx("af-btn-primary", classNames?.cursor) : "af-btn-ghost"), onClick: () => go?.(n), "aria-current": n === page ? "page" : undefined, "aria-label": pageLabel?.(n), children: n }, n))
                : _jsxs("span", { className: "af-small af-muted af-num", children: [page, " / ", pages] }), control(page + 1, nextLabel, page < pages)] }));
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
/** USA dashboard topbar (.topbar): brand link (mark + name + tenant sub), middle
 *  slot (search), actions (clock/showroom/AI/theme/bell/lang/who/logout).
 *  Header sub-component class names (hdr-*, lang-pill, theme-btn) are USA's, kept
 *  in ui.css so system header pieces drop into the slots unchanged. */
export function Header({ brand, sub, logo, brandHref, who, actions, children, className }) {
    const brandInner = (_jsxs(_Fragment, { children: [logo ?? _jsx(BrandLogo, { variant: "mark", height: 38, alt: "", priority: true }), (brand || sub) && _jsxs("span", { className: "af-brand-txt", children: [brand, sub && _jsx("small", { children: sub })] })] }));
    return (_jsxs("header", { className: cx("af-header", className), children: [brandHref
                ? _jsx("a", { href: brandHref, className: "af-header-brand", style: { textDecoration: "none" }, children: brandInner })
                : _jsx("div", { className: "af-header-brand", children: brandInner }), children, (actions || who) && (_jsxs("div", { className: "af-top-actions", children: [actions, who && _jsx("span", { className: "af-who", children: who })] }))] }));
}
export function SiteHeader({ logo, logoHref = "/", logoLabel = "AutoFlow", links, navLabel, actions, cta, locale = "ar" }) {
    return (_jsx("header", { className: "af-site-top", children: _jsxs("div", { className: "af-lp-wrap af-site-top-in", children: [_jsx("a", { href: logoHref, className: "af-site-logo", style: { textDecoration: "none" }, "aria-label": logoLabel, children: logo ?? (_jsxs(_Fragment, { children: [_jsx(BrandLogo, { variant: "full", height: 40, alt: "", priority: true, className: "af-site-logo-full" }), _jsx(BrandLogo, { variant: "mark", height: 40, alt: "", priority: true, className: "af-site-logo-mark" })] })) }), links && links.length > 0 && (_jsx("nav", { className: "af-site-links", "aria-label": navLabel, children: links.map((l) => _jsx("a", { href: l.href, children: l.label }, l.href)) })), (actions || cta) && (_jsxs("div", { className: "af-site-top-actions", children: [actions, cta && _jsx("a", { href: cta.href, className: "af-lp-btn af-lp-btn-primary", children: cta.label ?? labels[locale].login })] }))] }) }));
}
/** USA public/showroom header (.site-top): navy patterned bar, brand mark/name/sub, actions. */
export function PublicHeader({ logo, name, sub, homeHref = "/", actions }) {
    return (_jsx("header", { className: "af-public-top", children: _jsxs("div", { className: "af-lp-wrap", children: [_jsxs("a", { href: homeHref, className: "af-public-brand", style: { color: "inherit", textDecoration: "none" }, children: [logo ?? _jsx(BrandLogo, { variant: "mark", height: 36, alt: "", priority: true, surface: "navy" }), (name || sub) && _jsxs("span", { children: [name, sub && _jsx("small", { children: sub })] })] }), actions && _jsx("div", { className: "af-public-top-actions", children: actions })] }) }));
}
export function Footer({ children, className }) {
    return _jsx("footer", { className: cx("af-footer", className), children: children });
}
/** Legal SiteFooter, literally: without `full` the single centered bottom bar
 *  (variant "dash" = dashboard .dash-foot surface, "site" = navy .site-foot);
 *  with `full` the deep 3-column footer (brand/about, quick links + sign-in,
 *  AI note) over the same bottom bar. Content is props.
 *  `brandName` and `locale` are REQUIRED (0.2.5): there is no default product
 *  identity (the old USA line leaked into other systems) and no default
 *  language (the credit must match the page). The year is always the current
 *  year, appended centrally — a fixed year cannot be passed. */
export function SiteFooter({ variant = "site", locale, full, brandLine, brandName, bottom = true, devUrl = "https://autoflow-company-production.up.railway.app", devLabel = "AutoFlow" }) {
    if (!brandName || (locale !== "ar" && locale !== "en"))
        throw new Error("@autoflow/ui SiteFooter: brandName and locale are required (no default identity/language).");
    const year = new Date().getFullYear();
    const line = brandLine ? footerLine(stripFixedYear(brandLine), year) : footerLine(brandName, year);
    const bottomInner = (_jsxs(_Fragment, { children: [line, " \u00B7 ", labels[locale].developedBy, " ", _jsx("a", { href: devUrl, target: "_blank", rel: "noopener noreferrer", children: devLabel })] }));
    if (!full) {
        return (_jsx("footer", { className: variant === "dash" ? "af-footer af-foot" : "af-site-foot af-foot", children: _jsx("div", { className: "af-foot-in", children: _jsx("span", { children: bottomInner }) }) }));
    }
    return (_jsxs("footer", { className: "af-foot-full pattern-bg", children: [_jsxs("div", { className: "af-foot-grid", children: [_jsxs("div", { className: "af-foot-col", children: [_jsxs("p", { className: "af-foot-brand", children: [_jsx("span", { className: "af-foot-icon", "aria-hidden": "true", children: _jsx(Icon, { name: full.icon, size: 20 }) }), full.appName] }), _jsx("p", { className: "af-foot-about", children: full.about })] }), _jsxs("nav", { "aria-label": full.quickLinks, className: "af-foot-col", children: [_jsx("p", { className: "af-foot-title", children: full.quickLinks }), _jsxs("ul", { className: "af-foot-links", children: [full.links.map((link) => _jsx("li", { children: _jsx("a", { href: link.href, children: link.label }) }, link.href)), _jsx("li", { children: _jsx("a", { href: full.signInHref ?? "/login", children: full.signIn ?? labels[locale].login }) })] })] }), _jsxs("div", { className: "af-foot-col", children: [_jsx("p", { className: "af-foot-title", children: full.aiNoteTitle }), _jsxs("p", { className: "af-foot-note", children: [_jsx(Icon, { name: full.aiNoteIcon ?? "sparkle", size: 16 }), full.aiNote] })] })] }), bottom && _jsx("div", { className: "af-foot-bottom", children: _jsx("span", { children: bottomInner }) })] }));
}
/** USA dashboard shell: top bar + nav (horizontal on phone, sidebar >=960px) + content + footer. */
export function DashboardShell({ header, nav, footer, children }) {
    return (_jsxs("div", { className: "af-shell", children: [header, nav, _jsxs("div", { className: "af-shell-body", children: [_jsx("main", { className: "af-main", children: children }), footer] })] }));
}
function heroRibbon(offset, phase, count) {
    const out = [];
    for (let i = 0; i < count; i++) {
        const t = i / (count - 1);
        const y = 30 + t * 460;
        const x = 260 + offset + 150 * Math.sin(t * Math.PI * 2.1 + phase);
        const dx = 150 * Math.PI * 2.1 * Math.cos(t * Math.PI * 2.1 + phase);
        const a = (Math.atan2(460, dx) * 180) / Math.PI + 90;
        out.push({ x, y, a, o: 0.45 + 0.55 * Math.sin(Math.PI * t), w: 52 + 12 * Math.sin(i * 0.9) });
    }
    return out;
}
const heroBack = heroRibbon(58, 0.55, 30);
const heroFront = heroRibbon(0, 0, 34);
const heroRound = (n) => Math.round(n * 10) / 10;
/** Decorative hero artwork: two capsule ribbons on an S-curve (currentColor,
 *  follows light/dark) with the product icon in a central disc. USA default
 *  icon is "car"; pass `icon` to swap only the central glyph. */
export function HeroArt({ className, icon = "car" }) {
    const r = heroRound;
    return (_jsxs("svg", { viewBox: "0 0 520 520", className: className, "aria-hidden": "true", focusable: "false", children: [_jsx("defs", { children: _jsxs("radialGradient", { id: "hero-glow", cx: "50%", cy: "50%", r: "50%", children: [_jsx("stop", { offset: "0%", stopColor: "currentColor", stopOpacity: "0.18" }), _jsx("stop", { offset: "100%", stopColor: "currentColor", stopOpacity: "0" })] }) }), _jsx("circle", { cx: "260", cy: "260", r: "250", fill: "url(#hero-glow)" }), _jsx("circle", { cx: "260", cy: "260", r: "200", fill: "none", stroke: "currentColor", strokeOpacity: "0.12", strokeDasharray: "4 10" }), _jsx("circle", { cx: "260", cy: "260", r: "140", fill: "none", stroke: "currentColor", strokeOpacity: "0.1" }), _jsx("g", { opacity: "0.45", children: heroBack.map((c, i) => (_jsx("rect", { x: r(c.x - c.w / 2), y: r(c.y - 12), width: r(c.w), height: "24", rx: "12", fill: "currentColor", fillOpacity: r(c.o * 0.6), transform: `rotate(${r(c.a)} ${r(c.x)} ${r(c.y)})` }, `b${i}`))) }), _jsx("g", { children: heroFront.map((c, i) => (_jsxs("g", { transform: `rotate(${r(c.a)} ${r(c.x)} ${r(c.y)})`, children: [_jsx("rect", { x: r(c.x - c.w / 2), y: r(c.y - 14), width: r(c.w), height: "28", rx: "14", fill: "currentColor", fillOpacity: r(c.o) }), _jsx("rect", { x: r(c.x - c.w / 2 + 8), y: r(c.y - 4), width: r(c.w - 16), height: "8", rx: "4", fill: "var(--color-surface)", fillOpacity: "0.35" })] }, `f${i}`))) }), _jsx("circle", { cx: "260", cy: "260", r: "64", fill: "var(--color-surface)", fillOpacity: "0.92" }), _jsx("circle", { cx: "260", cy: "260", r: "64", fill: "none", stroke: "currentColor", strokeOpacity: "0.25", strokeWidth: "2" }), _jsx("g", { transform: "translate(212 212) scale(4)", fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round", children: _jsx("path", { d: iconPaths[icon] }) })] }));
}
/** Legal LandingHero literally (aurora + pattern fade, gradient title, ink/soft
 *  CTAs, check points, floating art + stat card + glass chip). */
export function LandingHero({ locale, t, artIcon = "car", chipIcon = "globe", ctaIcon = "logout" }) {
    return (_jsxs("section", { className: "bg-hero pattern-bg pattern-fade af-hero", children: [_jsxs("div", { className: "aurora", "aria-hidden": "true", children: [_jsx("span", {}), _jsx("span", {}), _jsx("span", {})] }), _jsxs("div", { className: "af-hero-in", children: [_jsxs("div", { className: "af-hero-copy", children: [_jsx("span", { className: "eyebrow animate-fade-up", children: t.eyebrow }), _jsx("h1", { className: "text-gradient animate-fade-up", style: { ["--i"]: 1 }, children: t.title }), _jsx("p", { className: "af-hero-sub animate-fade-up", style: { ["--i"]: 2 }, children: t.subtitle }), _jsxs("div", { className: "af-hero-cta animate-fade-up", style: { ["--i"]: 3 }, children: [_jsxs("a", { href: t.primaryHref, className: "btn-ink", children: [t.primaryCta, _jsx("span", { style: { display: "inline-flex", transform: locale === "ar" ? "scaleX(-1)" : undefined }, children: _jsx(Icon, { name: ctaIcon, size: 18 }) })] }), _jsx("a", { href: t.secondaryHref, className: "btn-soft", children: t.secondaryCta ?? labels[locale === "en" ? "en" : "ar"].login })] }), t.points && t.points.length > 0 && (_jsx("ul", { className: "af-hero-points animate-fade-up", style: { ["--i"]: 4 }, children: t.points.map((pt) => _jsxs("li", { children: [_jsx(Icon, { name: "tick", size: 18 }), " ", pt] }, pt)) }))] }), _jsxs("div", { className: "af-hero-art", children: [_jsx(HeroArt, { className: "animate-float", icon: artIcon }), _jsxs("div", { className: "af-hero-stat animate-fade-up", style: { ["--i"]: 4 }, children: [_jsx("b", { children: t.statValue }), _jsx("span", { children: t.statLabel })] }), _jsx("div", { className: "af-hero-chip", children: _jsx("div", { className: "animate-fade-up", style: { ["--i"]: 5 }, children: _jsxs("div", { className: "glass animate-float-slow af-hero-chip-in", children: [_jsx("span", { className: "icon-badge", children: _jsx(Icon, { name: chipIcon, size: 16 }) }), _jsx("span", { children: t.chip })] }) }) })] })] })] }));
}
/* ---------- Login (USA app/login/page.tsx structure, literal) ---------- */
/** Navy patterned wrap, 420px white card, centered brand head (logo slot,
 *  title — `titleSrOnly` for USA's logo + sr-only "AutoFlow" pattern — and
 *  .af-login-sub), optional language slot above the card, back link below. */
export function LoginCard({ title, titleSrOnly, subtitle, logo, lang, actions, error, children, footer, backHref, backLabel, locale }) {
    if (locale !== "ar" && locale !== "en")
        throw new Error("@autoflow/ui LoginCard: locale is required (no default language).");
    const foot = footer === undefined
        ? _jsxs(_Fragment, { children: [labels[locale].developedBy, " AutoFlow \u00B7 ", new Date().getFullYear()] }) : footer;
    return (_jsx("main", { className: "af-login-wrap", children: _jsxs("div", { className: "af-login-box", children: [(lang || actions) && _jsxs("div", { className: "af-login-lang", children: [lang, actions] }), _jsxs("section", { className: "af-card af-login-card", children: [_jsxs("div", { className: "af-login-head", children: [logo ?? _jsx(BrandLogo, { variant: "full", height: 84, alt: "", priority: true, className: "af-login-logo-img" }), title && _jsx("h1", { className: titleSrOnly ? "af-ltr-title af-sr-only" : undefined, children: title }), subtitle && _jsx("p", { className: "af-login-sub", children: subtitle })] }), error && _jsx(Alert, { tone: "bad", children: error }), children] }), backHref && (_jsxs("a", { href: backHref, className: "af-login-back", children: [_jsx("span", { "aria-hidden": "true", children: locale === "ar" ? "→" : "←" }), " ", backLabel ?? labels[locale].backToSite] })), foot && _jsx("div", { className: "af-login-foot", children: foot })] }) }));
}
/* ---------- Brand logo / language pill / theme button (USA literal) ---------- */
/** AutoFlow platform logo (wordmark incl. «للحلول الرقمية» / square mark).
 *  Dark + light artwork embedded centrally (brand-logo-data.ts, USA literal);
 *  no per-app /brand route needed. Both imgs are
 *  rendered; ui.css html[data-theme] rules show one. surface="navy" always
 *  renders the white artwork. This is the ONLY BrandLogo — systems import it
 *  from @autoflow/ui, no local copies. */
export function BrandLogo({ variant = "full", height = 40, large = false, alt = "AutoFlow", className = "", priority = false, surface = "auto" }) {
    const cls = `af-logo af-logo-${variant}${className ? " " + className : ""}`;
    const loading = priority ? "eager" : "lazy";
    const isMark = variant === "mark";
    const width = isMark ? height : Math.round(height * LOGO_RATIO);
    const src = isMark ? LOGO_MARK : large ? LOGO_FULL_LG : LOGO_FULL_SM;
    if (surface === "navy") {
        return _jsx("img", { src: src, alt: alt, width: width, height: height, className: cls, loading: loading, decoding: "async", "data-af-logo": variant });
    }
    const lightSrc = isMark ? LOGO_LIGHT_DATA.mark : large ? LOGO_LIGHT_DATA.fullLg : LOGO_LIGHT_DATA.fullSm;
    return (_jsxs(_Fragment, { children: [_jsx("img", { src: src, alt: alt, width: width, height: height, className: `${cls} af-v-dk`, loading: loading, decoding: "async", "data-af-logo": variant, "data-af-theme": "dark" }), _jsx("img", { src: lightSrc, alt: alt, width: width, height: height, className: `${cls} af-v-lt`, loading: loading, decoding: "async", "data-af-logo": variant, "data-af-theme": "light" })] }));
}
/** USA LangToggle markup literally: globe + EN | عربي segmented pill.
 *  Logic stays per system: pass `hrefs` (crawlable links), `formAction`
 *  (POST form, buttons name="lang"), or `onSelect` (client switch).
 *  Labels are unified (@autoflow/config langLabels): EN | عربي in BOTH
 *  locales — never AR / English / العربية. */
export function LangPill({ lang, label, className, hrefs, formAction, nextPath, onSelect, pending, titles, onSubmit }) {
    const cls = `lang-pill${className ? " " + className : ""}`;
    const globe = _jsx("span", { className: "lang-globe", "aria-hidden": "true", children: _jsx(Icon, { name: "globe", size: 16 }) });
    const arLabel = langLabels.ar;
    if (hrefs) {
        return (_jsxs("nav", { className: cls, "aria-label": label, children: [globe, _jsx("a", { href: hrefs.en, lang: "en", "aria-current": lang === "en" ? "true" : undefined, hrefLang: "en", children: langLabels.en }), _jsx("a", { href: hrefs.ar, lang: "ar", "aria-current": lang === "ar" ? "true" : undefined, hrefLang: "ar", children: arLabel })] }));
    }
    const buttons = (_jsxs(_Fragment, { children: [globe, _jsx("button", { type: formAction ? "submit" : "button", name: formAction ? "lang" : undefined, value: formAction ? "en" : undefined, lang: "en", "aria-pressed": lang === "en", title: titles?.toEn, disabled: lang === "en" || pending, onClick: onSelect ? () => onSelect("en") : undefined, children: langLabels.en }), _jsx("button", { type: formAction ? "submit" : "button", name: formAction ? "lang" : undefined, value: formAction ? "ar" : undefined, lang: "ar", "aria-pressed": lang === "ar", title: titles?.toAr, disabled: lang === "ar" || pending, onClick: onSelect ? () => onSelect("ar") : undefined, children: arLabel })] }));
    if (formAction) {
        return (_jsxs("form", { action: formAction, method: "post", className: cls, role: "group", "aria-label": label, "aria-busy": pending || undefined, onSubmit: onSubmit, children: [nextPath !== undefined && _jsx("input", { type: "hidden", name: "next", value: nextPath }), buttons] }));
    }
    return _jsx("span", { className: cls, role: "group", "aria-label": label, children: buttons });
}
/** USA ThemeToggle button markup literally (moon/sun, CSS picks by theme).
 *  Theme state/persistence stays per system; this is the only button. */
export function ThemeButton({ label, className, onClick }) {
    return (_jsxs("button", { type: "button", className: `hdr-icon-btn theme-btn${className ? " " + className : ""}`, "aria-label": label, title: label, onClick: onClick, children: [_jsx("span", { className: "th-moon", children: _jsx(Icon, { name: "moon", size: 18 }) }), _jsx("span", { className: "th-sun", children: _jsx(Icon, { name: "sun", size: 18 }) })] }));
}
const DropdownContext = createContext({ open: false, setOpen: () => { } });
/** USA header dropdown panel (.hdr-pop) as a reusable menu: button trigger,
 *  Escape/outside-click close, menu/menuitem roles. Two shapes: data-driven
 *  (label + items) or composed (DropdownTrigger + DropdownMenu children). */
export function Dropdown({ label, items, align = "end", className, buttonClassName, children, placement, isOpen, onOpenChange, classNames }) {
    const [innerOpen, setInnerOpen] = useState(false);
    const open = isOpen ?? innerOpen;
    const setOpen = useCallback((next) => { setInnerOpen(next); onOpenChange?.(next); }, [onOpenChange]);
    const rootRef = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        const onDoc = (e) => { if (!rootRef.current?.contains(e.target))
            setOpen(false); };
        const onKey = (e) => { if (e.key === "Escape")
            setOpen(false); };
        document.addEventListener("mousedown", onDoc);
        document.addEventListener("keydown", onKey);
        return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
    }, [open, setOpen]);
    const menuAlign = placement?.includes("start") ? "start" : placement?.includes("end") ? "end" : align;
    if (children) {
        return (_jsx("div", { className: cx("af-dropdown", className), ref: rootRef, children: _jsx(DropdownContext.Provider, { value: { open, setOpen }, children: Children.map(children, (c) => isValidElement(c) && c.type === DropdownMenu
                    ? cloneElement(c, { __afAlign: menuAlign, __afContentClass: classNames?.content })
                    : c) }) }));
    }
    return (_jsxs("div", { className: cx("af-dropdown", className), ref: rootRef, children: [_jsxs("button", { type: "button", className: cx("af-btn af-btn-ghost af-btn-sm", buttonClassName), "aria-haspopup": "menu", "aria-expanded": open, onClick: () => setOpen(!open), children: [label, _jsx(Icon, { name: "chevron-down", size: 16 })] }), open && (_jsx("div", { className: cx("af-dropdown-menu", menuAlign === "start" && "af-dropdown-menu-start"), role: "menu", children: (items ?? []).map((item) => item.href && !item.disabled ? (_jsxs("a", { href: item.href, role: "menuitem", className: cx("af-dropdown-item", item.danger && "af-dropdown-item-danger"), onClick: () => setOpen(false), children: [item.icon && _jsx(Icon, { name: item.icon, size: 17 }), item.label] }, item.key)) : (_jsxs("button", { type: "button", role: "menuitem", disabled: item.disabled, className: cx("af-dropdown-item", item.danger && "af-dropdown-item-danger"), onClick: () => { setOpen(false); item.onSelect?.(); }, children: [item.icon && _jsx(Icon, { name: item.icon, size: 17 }), item.label] }, item.key))) }))] }));
}
export function DropdownTrigger({ children }) {
    const { open, setOpen } = useContext(DropdownContext);
    const child = Children.only(children);
    return cloneElement(child, {
        onClick: (e) => { child.props.onClick?.(e); setOpen(!open); },
        "aria-haspopup": "menu", "aria-expanded": open,
    });
}
export function DropdownMenu({ children, className, onAction, emptyContent, classNames, itemClasses: _itemClasses, __afAlign, __afContentClass, ...rest }) {
    const { open, setOpen } = useContext(DropdownContext);
    if (!open)
        return null;
    const hasItems = Children.count(children) > 0;
    return (_jsx("div", { className: cx("af-dropdown-menu", __afAlign === "start" && "af-dropdown-menu-start", __afContentClass, classNames?.base, className), role: "menu", ...rest, children: _jsx(DropdownContext.Provider, { value: { open, setOpen, onAction }, children: _jsx("div", { className: cx("af-dropdown-list", classNames?.list), children: hasItems ? Children.map(children, (c) => {
                    if (!isValidElement(c))
                        return c;
                    const el = c;
                    if (el.type === DropdownItem)
                        return cloneElement(el, { __afKey: el.key != null ? String(el.key).replace(/^\.\$/, "") : undefined });
                    if (el.type === DropdownSection)
                        return cloneElement(el, {}, Children.map(el.props.children, (s) => isValidElement(s) && s.type === DropdownItem
                            ? cloneElement(s, { __afKey: s.key != null ? String(s.key).replace(/^\.\$/, "") : undefined })
                            : s));
                    return c;
                }) : emptyContent }) }) }));
}
export function DropdownSection({ children, title, showDivider, className, ...rest }) {
    return (_jsxs("div", { className: cx("af-dropdown-section", className), role: "group", ...rest, children: [title && _jsx("div", { className: "af-dropdown-section-title", children: title }), children, showDivider && _jsx("hr", { className: "af-divider" })] }));
}
export function DropdownItem({ children, className, startContent, endContent, color, isReadOnly, textValue: _textValue, as, href, onPress, __afKey }) {
    const { setOpen, onAction } = useContext(DropdownContext);
    const cls = cx("af-dropdown-item", color === "danger" && "af-dropdown-item-danger", isReadOnly && "af-dropdown-item-readonly", className);
    const body = (_jsxs(_Fragment, { children: [startContent, _jsx("span", { className: "af-dropdown-item-body", children: children }), endContent] }));
    if (isReadOnly)
        return _jsx("div", { className: cls, role: "menuitem", children: body });
    const act = () => { setOpen(false); onPress?.(); if (__afKey != null)
        onAction?.(__afKey); };
    if (as)
        return createElement(as, { className: cls, href, role: "menuitem", onClick: act }, body);
    if (href)
        return _jsx("a", { className: cls, href: href, role: "menuitem", onClick: act, children: body });
    return _jsx("button", { type: "button", className: cls, role: "menuitem", onClick: act, children: body });
}
/** Side drawer (mobile nav / filters): backdrop + panel from inline-start/end,
 *  Escape/backdrop close, dialog semantics. Content is the caller's. Composed
 *  shape (DrawerContent/Header/Body/Footer) and data shape (title/footer). */
export function Drawer({ open, isOpen, onClose, onOpenChange, title, children, footer, side = "start", placement, size, backdrop, closeLabel = "Close", className }) {
    const shown = open ?? isOpen ?? false;
    const close = useCallback(() => { onClose?.(); onOpenChange?.(false); }, [onClose, onOpenChange]);
    const titleId = useId();
    useEffect(() => {
        if (!shown)
            return;
        const onKey = (e) => { if (e.key === "Escape")
            close(); };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [shown, close]);
    if (!shown)
        return null;
    const composed = Children.toArray(children).some((c) => isValidElement(c) && c.type === DrawerContent);
    const physical = placement === "right" ? "af-drawer-right" : placement === "left" ? "af-drawer-left" : undefined;
    return (_jsx("div", { className: cx("af-drawer-backdrop", backdrop === "blur" && "af-backdrop-blur"), onClick: close, children: _jsx("div", { className: cx("af-drawer", side === "end" && "af-drawer-end", physical, size && `af-drawer-${size}`, className), role: "dialog", "aria-modal": "true", "aria-labelledby": title ? titleId : undefined, "aria-label": !title ? closeLabel : undefined, onClick: (e) => e.stopPropagation(), children: composed ? (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "af-icon-btn af-modal-close", onClick: close, "aria-label": closeLabel, children: _jsx(Icon, { name: "x", size: 18 }) }), children] })) : (_jsxs(_Fragment, { children: [_jsxs("div", { className: "af-modal-head", children: [title && _jsx("h2", { id: titleId, className: "af-modal-title", children: title }), _jsx("button", { type: "button", className: "af-icon-btn", onClick: close, "aria-label": closeLabel, children: _jsx(Icon, { name: "x", size: 18 }) })] }), _jsx("div", { className: "af-drawer-body", children: children }), footer && _jsx("div", { className: "af-modal-foot af-actions", children: footer })] })) }) }));
}
export function DrawerContent({ children, className }) {
    return _jsx("div", { className: cx("af-drawer-content", className), children: typeof children === "function" ? children(() => { }) : children });
}
export function DrawerHeader({ children, className }) {
    return _jsx("div", { className: cx("af-modal-header", className), children: children });
}
export function DrawerBody({ children, className }) {
    return _jsx("div", { className: cx("af-drawer-body", className), children: children });
}
export function DrawerFooter({ children, className }) {
    return _jsx("div", { className: cx("af-modal-foot af-actions", className), children: children });
}
export function Tab({ children }) {
    return _jsx(_Fragment, { children: children });
}
/** In-page tabs (distinct from Chips, which are link tabs): roving selection,
 *  Arrow/Home/End keys, tab/tabpanel wiring. Controlled or uncontrolled.
 *  Data shape (items) or composed shape (<Tab key title> children). */
export function Tabs({ items: itemsProp, value, selectedKey, defaultValue, onChange, onSelectionChange, label, className, children, variant, color: _color, size: _size, radius: _radius, classNames, ...rest }) {
    const baseId = useId();
    const items = itemsProp ?? Children.toArray(children)
        .filter((c) => isValidElement(c) && c.type === Tab)
        .map((c) => ({
        key: String(c.key).replace(/^\.\$/, ""),
        label: c.props.title,
        content: c.props.children,
        disabled: c.props.isDisabled,
    }));
    const [inner, setInner] = useState(defaultValue ?? items.find((i) => !i.disabled)?.key);
    const active = value ?? (selectedKey != null ? String(selectedKey) : undefined) ?? inner;
    const select = (key) => { setInner(key); onChange?.(key); onSelectionChange?.(key); };
    const onKey = (e) => {
        const enabled = items.filter((i) => !i.disabled);
        const idx = enabled.findIndex((i) => i.key === active);
        let next;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            const rtl = typeof document !== "undefined" && document.documentElement.dir === "rtl";
            const step = (e.key === "ArrowRight") !== rtl ? 1 : -1;
            next = enabled[(idx + step + enabled.length) % enabled.length];
        }
        else if (e.key === "Home")
            next = enabled[0];
        else if (e.key === "End")
            next = enabled[enabled.length - 1];
        if (next) {
            e.preventDefault();
            select(next.key);
            document.getElementById(`${baseId}-${next.key}-tab`)?.focus();
        }
    };
    return (_jsxs("div", { className: cx("af-tabs", variant && `af-tabs-${variant}`, className), children: [_jsx("div", { className: cx("af-tablist", classNames?.tabList), role: "tablist", "aria-label": label ?? rest["aria-label"], onKeyDown: onKey, children: items.map((item) => (_jsx("button", { type: "button", role: "tab", id: `${baseId}-${item.key}-tab`, "aria-selected": item.key === active, "aria-controls": `${baseId}-${item.key}-panel`, tabIndex: item.key === active ? 0 : -1, disabled: item.disabled, className: cx("af-tab", item.key === active && classNames?.cursor), onClick: () => select(item.key), children: _jsx("span", { className: classNames?.tabContent, children: item.label }) }, item.key))) }), items.map((item) => item.key === active && (_jsx("div", { role: "tabpanel", id: `${baseId}-${item.key}-panel`, "aria-labelledby": `${baseId}-${item.key}-tab`, className: "af-tabpanel", children: item.content }, item.key)))] }));
}
/** Toggle switch (settings screens): native checkbox semantics + switch role. */
export function Switch({ checked, isSelected, onChange, onValueChange, label, children, disabled, isDisabled, name, size }) {
    const on = checked ?? isSelected ?? false;
    const off = disabled || isDisabled;
    const toggle = () => { onChange?.(!on); onValueChange?.(!on); };
    return (_jsxs("label", { className: cx("af-switch-row", off && "af-switch-disabled"), children: [_jsx("button", { type: "button", role: "switch", "aria-checked": on, disabled: off, name: name, className: cx("af-switch", on && "af-switch-on", size === "sm" && "af-switch-sm"), onClick: toggle, children: _jsx("span", { className: "af-switch-thumb", "aria-hidden": "true" }) }), (label ?? children) && _jsx("span", { children: label ?? children })] }));
}
const CheckboxGroupContext = createContext(null);
export function CheckboxGroup({ value, onValueChange, children, label, className }) {
    const toggle = (v, checked) => {
        const next = new Set(value ?? []);
        if (checked)
            next.add(v);
        else
            next.delete(v);
        onValueChange?.([...next]);
    };
    return (_jsxs("div", { className: cx("af-checkbox-group", className), role: "group", "aria-label": typeof label === "string" ? label : undefined, children: [label && _jsx("span", { className: "af-label", children: label }), _jsx(CheckboxGroupContext.Provider, { value: { value, toggle }, children: children })] }));
}
/** Checkbox with label/hint (USA forms). */
export function Checkbox({ label, hint, className, children, isSelected, onValueChange, isDisabled, isIndeterminate, color: _color, size: _size, value, checked, onChange, ...rest }) {
    const auto = useId();
    const id = rest.id ?? auto;
    const group = useContext(CheckboxGroupContext);
    const groupChecked = group && value != null ? (group.value ?? []).includes(String(value)) : undefined;
    const isChecked = checked ?? isSelected ?? groupChecked;
    return (_jsxs("div", { className: cx("af-check-row", className), children: [_jsx("input", { ...rest, id: id, type: "checkbox", className: "af-check", value: value, checked: isChecked, disabled: rest.disabled || isDisabled, ref: (el) => { if (el)
                    el.indeterminate = !!isIndeterminate; }, onChange: (e) => {
                    onChange?.(e);
                    onValueChange?.(e.target.checked);
                    if (group?.toggle && value != null)
                        group.toggle(String(value), e.target.checked);
                } }), _jsxs("label", { htmlFor: id, children: [label ?? children, hint && _jsx("span", { className: "af-field-hint af-check-hint", children: hint })] })] }));
}
/** Radio option (same row pattern as Checkbox). */
export function Radio({ label, hint, className, children, isSelected, onValueChange, isDisabled, checked, onChange, ...rest }) {
    const auto = useId();
    const id = rest.id ?? auto;
    return (_jsxs("div", { className: cx("af-check-row", className), children: [_jsx("input", { ...rest, id: id, type: "radio", className: "af-radio", checked: checked ?? isSelected, disabled: rest.disabled || isDisabled, onChange: (e) => { onChange?.(e); onValueChange?.(e.target.checked); } }), _jsxs("label", { htmlFor: id, children: [label ?? children, hint && _jsx("span", { className: "af-field-hint af-check-hint", children: hint })] })] }));
}
export function PasswordInput({ label, hint, error, full, requiredMark, id, className, locale = "ar", showLabel, hideLabel, toggle = true, placeholder, autoComplete = "current-password", ...rest }) {
    const show = showLabel ?? labels[locale].showPassword;
    const hide = hideLabel ?? labels[locale].hidePassword;
    const auto = useId();
    const fieldId = id ?? auto;
    const [visible, setVisible] = useState(false);
    return (_jsx(FieldWrap, { id: fieldId, label: label, hint: hint, error: error, required: rest.required, full: full, requiredMark: requiredMark, children: _jsxs("div", { className: toggle ? "af-password" : "af-password af-password-no-toggle", children: [_jsx("input", { id: fieldId, type: visible ? "text" : "password", dir: "ltr", autoComplete: autoComplete, placeholder: placeholder ?? labels[locale].passwordPlaceholder, className: cx("af-input", error ? "af-input-error" : undefined, className), "aria-invalid": error ? true : undefined, ...rest }), toggle && (_jsx("button", { type: "button", className: "af-password-toggle", "aria-pressed": visible, "aria-label": visible ? hide : show, title: visible ? hide : show, onClick: () => setVisible((v) => !v), children: _jsx(Icon, { name: visible ? "eye-off" : "eye", size: 18 }) }))] }) }));
}
export function LoginForm({ locale = "ar", onSubmit, action, method = "post", error, busy, disabled, mfa, forgotHref, onForgot, emailLabel, passwordLabel, submitLabel, identifier, password, showPasswordToggle = true, beforeFields, children, footer, hidden, className, id }) {
    const L = labels[locale];
    const idType = identifier?.type ?? "email";
    return (_jsxs("form", { id: id, onSubmit: onSubmit, action: action, method: action ? method : undefined, className: cx("af-login-form", className), noValidate: !!onSubmit, children: [hidden, beforeFields, _jsx(Input, { id: identifier?.id ?? "email", name: identifier?.name ?? "email", type: idType, label: identifier?.label ?? emailLabel ?? (idType === "email" ? L.email : L.identifier), placeholder: identifier?.placeholder ?? (idType === "email" ? L.emailPlaceholder : undefined), autoComplete: identifier?.autoComplete ?? "username", required: identifier?.required ?? true, requiredMark: false, dir: identifier?.dir ?? "ltr", disabled: disabled, value: identifier?.value, defaultValue: identifier?.defaultValue, onChange: identifier?.onChange, error: identifier?.error, hint: identifier?.hint }), _jsx(PasswordInput, { id: password?.id ?? "password", name: password?.name ?? "password", label: password?.label ?? passwordLabel ?? L.password, placeholder: password?.placeholder, locale: locale, autoComplete: password?.autoComplete ?? "current-password", required: password?.required ?? true, requiredMark: false, toggle: showPasswordToggle, disabled: disabled, value: password?.value, defaultValue: password?.defaultValue, onChange: password?.onChange, error: password?.error, hint: password?.hint }), mfa, children, error && _jsx(Alert, { tone: "bad", children: error }), _jsx(Button, { variant: "primary", type: "submit", disabled: busy || disabled, loading: busy, className: "af-login-submit", children: busy ? L.loginBusy : submitLabel ?? L.login }), (forgotHref || onForgot) && (_jsx("div", { className: "af-login-row", children: forgotHref
                    ? _jsx("a", { href: forgotHref, className: "af-login-forgot", children: L.forgotPassword })
                    : _jsx("button", { type: "button", className: "af-login-forgot", onClick: onForgot, children: L.forgotPassword }) })), footer] }));
}
/** Two-column form grid (USA screens): fields stack on phone, .af-field-full spans. */
export function FormGrid({ children, className }) {
    return _jsx("div", { className: cx("af-form-grid", className), children: children });
}
/** Registration screen card: USA login shell, wider for multi-field sign-up
 *  (name/email/password/confirm), same navy patterned wrap + back link. */
export function RegistrationCard({ title, subtitle, logo, lang, actions, error, children, footer, backHref, backLabel, locale }) {
    if (locale !== "ar" && locale !== "en")
        throw new Error("@autoflow/ui RegistrationCard: locale is required (no default language).");
    const foot = footer === undefined
        ? _jsxs(_Fragment, { children: [labels[locale].developedBy, " AutoFlow \u00B7 ", new Date().getFullYear()] }) : footer;
    return (_jsx("main", { className: "af-login-wrap", children: _jsxs("div", { className: "af-login-box af-register-box", children: [(lang || actions) && _jsxs("div", { className: "af-login-lang", children: [lang, actions] }), _jsxs("section", { className: "af-card af-login-card af-register-card", children: [_jsxs("div", { className: "af-login-head", children: [logo ?? _jsx(BrandLogo, { variant: "full", height: 84, alt: "", priority: true, className: "af-login-logo-img" }), title && _jsx("h1", { children: title }), subtitle && _jsx("p", { className: "af-login-sub", children: subtitle })] }), error && _jsx(Alert, { tone: "bad", children: error }), children] }), backHref && (_jsxs("a", { href: backHref, className: "af-login-back", children: [_jsx("span", { "aria-hidden": "true", children: locale === "ar" ? "→" : "←" }), " ", backLabel ?? labels[locale].backToSite] })), foot && _jsx("div", { className: "af-login-foot", children: foot })] }) }));
}
/* ---------- Primitives (USA palette, .af-* classes) ---------- */
export function Chip({ children, color, variant = "flat", size = "md", startContent, endContent, onClose, onClick, className, classNames }) {
    const cls = cx("af-badge", `af-badge-${toneOfColor(color)}`, "af-chip-badge", variant === "solid" && `af-chip-solid-${color ?? "default"}`, variant === "bordered" && "af-chip-bordered", size === "sm" && "af-chip-sm", size === "lg" && "af-chip-lg", classNames?.base, className);
    const body = (_jsxs(_Fragment, { children: [variant === "dot" && _jsx("span", { className: "af-chip-dot", "aria-hidden": "true" }), startContent, _jsx("span", { className: classNames?.content, children: children }), endContent, onClose && (_jsx("button", { type: "button", className: "af-chip-close", "aria-label": "Remove", onClick: (e) => { e.stopPropagation(); onClose(); }, children: _jsx(Icon, { name: "x", size: 12 }) }))] }));
    return onClick
        ? _jsx("button", { type: "button", className: cls, onClick: onClick, children: body })
        : _jsx("span", { className: cls, children: body });
}
export function Spinner({ size = "md", label, color: _color, className }) {
    return (_jsxs("span", { className: cx("af-spinner-wrap", className), role: "status", children: [_jsx("span", { className: cx("af-spinner", size === "sm" && "af-spinner-sm", size === "lg" && "af-spinner-lg"), "aria-hidden": "true" }), label && _jsx("span", { children: label })] }));
}
export function Divider({ orientation = "horizontal", className }) {
    return orientation === "vertical"
        ? _jsx("span", { className: cx("af-divider-v", className), role: "separator", "aria-orientation": "vertical" })
        : _jsx("hr", { className: cx("af-divider", className) });
}
export function Skeleton({ className, style }) {
    return _jsx("div", { className: cx("af-skeleton-block", className), style: style, "aria-hidden": "true" });
}
export function Avatar({ src, name, size = "md", className, isBordered: _isBordered, color: _color }) {
    const [failed, setFailed] = useState(false);
    const cls = cx("af-avatar", size === "sm" && "af-avatar-sm", size === "lg" && "af-avatar-lg", className);
    if (src && !failed)
        return _jsx("img", { src: src, alt: name ?? "", className: cls, onError: () => setFailed(true) });
    const initials = (name ?? "?").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    return _jsx("span", { className: cls, role: "img", "aria-label": name, children: initials });
}
export function Progress({ value = 0, maxValue = 100, color = "primary", size = "md", label, showValueLabel, className, ...rest }) {
    const pct = Math.max(0, Math.min(100, (value / (maxValue || 100)) * 100));
    return (_jsxs("div", { className: cx("af-progress-wrap", className), children: [(label || showValueLabel) && (_jsxs("div", { className: "af-progress-head", children: [label && _jsx("span", { children: label }), showValueLabel && _jsxs("span", { className: "af-num", children: [Math.round(pct), "%"] })] })), _jsx("div", { className: cx("af-progress", size === "sm" && "af-progress-sm"), role: "progressbar", "aria-valuenow": value, "aria-valuemin": 0, "aria-valuemax": maxValue, ...rest, children: _jsx("div", { className: cx("af-progress-bar", `af-progress-${color}`), style: { width: `${pct}%` } }) })] }));
}
export function Tooltip({ content, children, placement = "top", closeDelay: _closeDelay, className }) {
    const [show, setShow] = useState(false);
    return (_jsxs("span", { className: cx("af-tooltip-wrap", className), onMouseEnter: () => setShow(true), onMouseLeave: () => setShow(false), onFocus: () => setShow(true), onBlur: () => setShow(false), children: [children, show && content != null && (_jsx("span", { className: cx("af-tooltip", placement.startsWith("bottom") && "af-tooltip-bottom"), role: "tooltip", children: content }))] }));
}
const AccordionContext = createContext({
    open: new Set(), toggle: () => { },
});
export function Accordion({ children, selectionMode = "single", variant: _variant, className }) {
    const [open, setOpen] = useState(new Set());
    const toggle = (key) => setOpen((prev) => {
        const next = selectionMode === "multiple" ? new Set(prev) : new Set();
        if (!prev.has(key))
            next.add(key);
        return next;
    });
    return (_jsx("div", { className: cx("af-accordion", className), children: _jsx(AccordionContext.Provider, { value: { open, toggle }, children: Children.map(children, (c) => isValidElement(c) && c.type === AccordionItem
                ? cloneElement(c, { __afKey: c.key != null ? String(c.key).replace(/^\.\$/, "") : undefined })
                : c) }) }));
}
export function AccordionItem({ title, children, className, __afKey, ...rest }) {
    const { open, toggle } = useContext(AccordionContext);
    const key = __afKey ?? String(title);
    const isOpen = open.has(key);
    return (_jsxs("div", { className: cx("af-accordion-item", className), children: [_jsxs("button", { type: "button", className: "af-accordion-head", "aria-expanded": isOpen, "aria-label": rest["aria-label"], onClick: () => toggle(key), children: [_jsx("span", { children: title }), _jsx(Icon, { name: "chevron-down", size: 18, className: cx("af-accordion-chev", isOpen && "af-accordion-chev-open") })] }), isOpen && _jsx("div", { className: "af-accordion-body", children: children })] }));
}
export function Code({ children, className, color: _color, size: _size }) {
    return _jsx("code", { className: cx("af-code", className), children: children });
}
export function Slider({ label, value, defaultValue, minValue = 0, maxValue = 100, step = 1, onChange, getValue, className, isDisabled }) {
    const id = useId();
    const shown = value ?? defaultValue ?? minValue;
    return (_jsxs("div", { className: cx("af-field", className), children: [label && (_jsxs("label", { className: "af-label af-slider-head", htmlFor: id, children: [_jsx("span", { children: label }), _jsx("span", { className: "af-num", children: getValue ? getValue(shown) : shown })] })), _jsx("input", { id: id, type: "range", className: "af-slider", min: minValue, max: maxValue, step: step, value: value, defaultValue: value === undefined ? defaultValue : undefined, disabled: isDisabled, onChange: (e) => onChange?.(Number(e.target.value)) })] }));
}
/* ---------- Navbar (public site bar) ---------- */
const NavbarContext = createContext({
    menuOpen: false, toggleMenu: () => { },
});
export function Navbar({ children, className, classNames, isBordered, isMenuOpen, onMenuOpenChange, maxWidth: _maxWidth, position: _position }) {
    const [inner, setInner] = useState(false);
    const menuOpen = isMenuOpen ?? inner;
    const toggleMenu = useCallback(() => {
        const next = !menuOpen;
        setInner(next);
        onMenuOpenChange?.(next);
    }, [menuOpen, onMenuOpenChange]);
    return (_jsx("header", { className: cx("af-navbar", isBordered && "af-navbar-bordered", classNames?.base, className), children: _jsx(NavbarContext.Provider, { value: { menuOpen, toggleMenu }, children: _jsx("div", { className: cx("af-navbar-in", classNames?.wrapper), children: children }) }) }));
}
export function NavbarContent({ children, className, justify = "start" }) {
    return _jsx("div", { className: cx("af-navbar-content", `af-navbar-${justify}`, className), children: children });
}
export function NavbarBrand({ children, className }) {
    return _jsx("div", { className: cx("af-navbar-brand", className), children: children });
}
export function NavbarItem({ children, className, isActive }) {
    return _jsx("div", { className: cx("af-navbar-item", isActive && "af-navbar-item-active", className), children: children });
}
export function NavbarMenuToggle({ className, icon, ...rest }) {
    const { menuOpen, toggleMenu } = useContext(NavbarContext);
    return (_jsx("button", { type: "button", className: cx("af-icon-btn", className), "aria-expanded": menuOpen, onClick: toggleMenu, ...rest, children: typeof icon === "function" ? icon(menuOpen) : icon ?? _jsx(Icon, { name: menuOpen ? "x" : "list", size: 20 }) }));
}
export function NavbarMenu({ children, className, dir }) {
    const { menuOpen } = useContext(NavbarContext);
    if (!menuOpen)
        return null;
    return _jsx("nav", { className: cx("af-navbar-menu", className), dir: dir, children: children });
}
export function NavbarMenuItem({ children, className, isActive }) {
    return _jsx("div", { className: cx("af-navbar-menu-item", isActive && "af-navbar-item-active", className), children: children });
}
/** Variant class builder (base + variant axes + compound variants). */
export function tv(config) {
    return (props = {}) => {
        const parts = [config.base];
        for (const [axis, options] of Object.entries(config.variants ?? {})) {
            const value = props[axis] ?? config.defaultVariants?.[axis];
            if (value !== undefined)
                parts.push(options[String(value)]);
        }
        for (const compound of config.compoundVariants ?? []) {
            const { className, class: cls, ...conditions } = compound;
            const match = Object.entries(conditions).every(([axis, expected]) => String(props[axis] ?? config.defaultVariants?.[axis]) === String(expected));
            if (match)
                parts.push(className ?? cls);
        }
        parts.push(props.className ?? props.class);
        return parts.filter(Boolean).join(" ");
    };
}
/* ---------- Motion (Reveal / CountUp / Parallax) ----------
   One central copy (was duplicated in Edu and Legal); CSS in ui.css
   ([data-reveal], [data-depth], .af-animate-*). Reduced-motion safe;
   content is visible by default without JavaScript. */
/**
 * Reveals its content with a soft fade-up when it scrolls into view. Content is visible by default
 * (server render, no JavaScript, reduced motion); only elements that start below the fold are hidden
 * once the script runs, so nothing can stay invisible.
 */
export function Reveal({ children, index = 0, as: Tag = "div", className }) {
    const ref = useRef(null);
    // "static" (no transition) → "pending" (hidden, below the fold) → "shown" (animating) → back to "static",
    // so hover effects on the element keep their own fast transitions afterwards.
    const [state, setState] = useState("static");
    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === "undefined")
            return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        if (el.getBoundingClientRect().top < window.innerHeight)
            return; // already on screen
        setState("pending");
        const io = new IntersectionObserver((entries) => {
            if (entries.some((e) => e.isIntersecting)) {
                setState("shown");
                io.disconnect();
            }
        }, { rootMargin: "0px 0px -8% 0px" });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return (_jsx(Tag, { ref: ref, "data-reveal": state, className: className, style: { ["--i"]: index }, onTransitionEnd: state === "shown" ? (e) => { if (e.target === e.currentTarget && e.propertyName === "opacity")
            setState("static"); } : undefined, children: children }));
}
/**
 * Counts up to the number inside a formatted value when it first becomes visible ("1,250", "SDG 3,400.50",
 * "92.5%"); prefix, suffix, grouping and decimals are kept. Values without Latin digits are shown as they are.
 */
export function CountUp({ value, duration = 1200 }) {
    const m = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(value.trim());
    const raw = m ? m[2].replace(/,/g, "") : "";
    const target = m ? Number(raw) : NaN;
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const grouped = !!m && m[2].includes(",");
    const ref = useRef(null);
    const [n, setN] = useState(target);
    useEffect(() => {
        const el = ref.current;
        if (!el || !Number.isFinite(target) || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        let raf = 0;
        let settle;
        const io = new IntersectionObserver((entries) => {
            if (!entries.some((e) => e.isIntersecting))
                return;
            io.disconnect();
            // Whatever happens to animation frames (background tab, throttling), end on the real number.
            settle = setTimeout(() => { cancelAnimationFrame(raf); setN(target); }, duration + 300);
            // Starts from zero only inside an animation frame, so the real number stays if frames never run.
            let start = 0;
            const tick = (now) => {
                start ||= now;
                const p = Math.min(1, (now - start) / duration);
                setN(target * (1 - Math.pow(1 - p, 3)));
                if (p < 1)
                    raf = requestAnimationFrame(tick);
                else
                    setN(target);
            };
            raf = requestAnimationFrame(tick);
        });
        io.observe(el);
        return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(settle); };
    }, [target, duration]);
    if (!m || !Number.isFinite(target))
        return _jsx("span", { children: value });
    const shown = n === target ? m[2] : new Intl.NumberFormat("en-US", { useGrouping: grouped, minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n);
    return (_jsxs("span", { ref: ref, className: "af-num", "aria-label": value, children: [m[1], shown, m[3]] }));
}
/**
 * Pointer parallax: children marked data-depth (with --depth-px) drift with the pointer. One rAF-batched
 * CSS-variable update per frame; disabled on touch screens and under reduced motion.
 */
export function Parallax({ children, className }) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        let raf = 0;
        let x = 0, y = 0;
        const apply = () => { raf = 0; el.style.setProperty("--px", x.toFixed(3)); el.style.setProperty("--py", y.toFixed(3)); };
        const onMove = (e) => {
            const r = el.getBoundingClientRect();
            x = ((e.clientX - r.left) / r.width - 0.5) * 2;
            y = ((e.clientY - r.top) / r.height - 0.5) * 2;
            raf ||= requestAnimationFrame(apply);
        };
        const onLeave = () => { x = 0; y = 0; raf ||= requestAnimationFrame(apply); };
        el.addEventListener("pointermove", onMove, { passive: true });
        el.addEventListener("pointerleave", onLeave);
        return () => { el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave); cancelAnimationFrame(raf); };
    }, []);
    return _jsx("div", { ref: ref, className: className, children: children });
}
