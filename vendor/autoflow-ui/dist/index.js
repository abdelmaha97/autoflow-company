"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
// @autoflow/ui — props-driven presentational components, no business logic,
// no data fetching, no router dependency (plain <a href> / callbacks).
// Source of truth: AutoFlow USA for Header/nav/registration/screens/forms/
// buttons/tables/sidebar/cards; Hero/Footer (LandingHero/HeroArt/SiteFooter)
// are the AutoFlow Legal components, housed here centrally — Legal itself
// imports them from @autoflow/ui and keeps no local copy. Styling: ../ui.css.
// Import once in the app:  import "@autoflow/ui/ui.css";
import { useEffect, useId, useRef, useState } from "react";
import { Icon, iconPaths } from "@autoflow/icons";
import { cx } from "@autoflow/utils";
import { labels, langLabels } from "@autoflow/config";
import { LOGO_FULL_LG, LOGO_FULL_SM, LOGO_LIGHT_DATA, LOGO_MARK, LOGO_RATIO } from "./brand-logo-data.js";
import { paginationWindow } from "./vanilla.js";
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
/** Stats strip: 4 KPI cards in a row (2 on phone/tablet). Children are StatCards. */
export function StatsStrip({ children, className }) {
    return _jsx("div", { className: cx("af-stats", className), children: children });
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
export function DataTable({ columns, rows, rowKey, empty, caption, sort, onSort, footer, className }) {
    return (_jsx("div", { className: cx("af-table-wrap", className), children: _jsxs("table", { className: "af-table", children: [caption && _jsx("caption", { className: "af-table-caption", children: caption }), _jsx("thead", { children: _jsx("tr", { children: columns.map((c) => {
                            const active = sort?.key === c.key;
                            return (_jsx("th", { className: c.numeric ? "af-num-cell" : undefined, "aria-sort": c.sortable ? (active ? (sort.direction === "asc" ? "ascending" : "descending") : "none") : undefined, children: c.sortable && onSort
                                    ? _jsxs("button", { type: "button", className: "af-th-sort", onClick: () => onSort(c.key), children: [c.header, _jsx("span", { "aria-hidden": "true", children: active ? (sort.direction === "asc" ? " ↑" : " ↓") : " ↕" })] })
                                    : c.header }, c.key));
                        }) }) }), _jsxs("tbody", { children: [rows.map((row, i) => (_jsx("tr", { children: columns.map((c) => _jsx("td", { className: c.numeric ? "af-num-cell af-num" : undefined, children: c.render(row) }, c.key)) }, rowKey(row, i)))), rows.length === 0 && empty ? _jsx("tr", { children: _jsx("td", { colSpan: columns.length, className: "af-muted", children: empty }) }) : null] }), footer && _jsx("tfoot", { children: _jsx("tr", { children: _jsx("td", { colSpan: columns.length, children: footer }) }) })] }) }));
}
/* ---------- Modal / Dialog ---------- */
export function Modal({ open, onClose, title, children, footer, closeLabel = "Close", size = "md" }) {
    const titleId = useId();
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
    return (_jsx("div", { className: "af-modal-backdrop", onClick: onClose, children: _jsxs("div", { className: cx("af-modal", size !== "md" && `af-modal-${size}`), role: "dialog", "aria-modal": "true", "aria-labelledby": title ? titleId : undefined, "aria-label": !title ? closeLabel : undefined, onClick: (e) => e.stopPropagation(), children: [(title || closeLabel) && (_jsxs("div", { className: "af-modal-head", children: [title && _jsx("h2", { id: titleId, className: "af-modal-title", children: title }), _jsx("button", { type: "button", className: "af-icon-btn", onClick: onClose, "aria-label": closeLabel, children: _jsx(Icon, { name: "x", size: 18 }) })] })), _jsx("div", { className: "af-modal-body", children: children }), footer && _jsx("div", { className: "af-modal-foot af-actions", children: footer })] }) }));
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
export function Pagination({ page, pages, hrefForPage, onPage, prevLabel = "Previous", nextLabel = "Next", hideDisabled, label = "Pagination", numbered = false, pageLabel }) {
    if (pages <= 1)
        return null;
    const control = (target, label, enabled) => {
        if (!enabled)
            return hideDisabled ? null : _jsx("span", { className: "af-btn af-btn-ghost af-btn-sm af-btn-disabled", "aria-disabled": "true", children: label });
        if (hrefForPage)
            return _jsx("a", { className: "af-btn af-btn-ghost af-btn-sm", href: hrefForPage(target), children: label });
        return _jsx("button", { type: "button", className: "af-btn af-btn-ghost af-btn-sm", onClick: () => onPage?.(target), children: label });
    };
    return (_jsxs("nav", { className: "af-actions af-pagination", "aria-label": label, children: [control(page - 1, prevLabel, page > 1), numbered ? paginationWindow(page, pages).map((n, i) => n === null
                ? _jsx("span", { className: "af-pagination-gap", "aria-hidden": "true", children: "\u2026" }, `gap-${i}`)
                : hrefForPage
                    ? _jsx("a", { className: cx("af-btn af-btn-sm", n === page ? "af-btn-primary" : "af-btn-ghost"), href: hrefForPage(n), "aria-current": n === page ? "page" : undefined, "aria-label": pageLabel?.(n), children: n }, n)
                    : _jsx("button", { type: "button", className: cx("af-btn af-btn-sm", n === page ? "af-btn-primary" : "af-btn-ghost"), onClick: () => onPage?.(n), "aria-current": n === page ? "page" : undefined, "aria-label": pageLabel?.(n), children: n }, n))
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
    const brandInner = (_jsxs(_Fragment, { children: [logo, (brand || sub) && _jsxs("span", { className: "af-brand-txt", children: [brand, sub && _jsx("small", { children: sub })] })] }));
    return (_jsxs("header", { className: cx("af-header", className), children: [brandHref
                ? _jsx("a", { href: brandHref, className: "af-header-brand", style: { textDecoration: "none" }, children: brandInner })
                : _jsx("div", { className: "af-header-brand", children: brandInner }), children, (actions || who) && (_jsxs("div", { className: "af-top-actions", children: [actions, who && _jsx("span", { className: "af-who", children: who })] }))] }));
}
export function SiteHeader({ logo, logoHref = "/", logoLabel, links, navLabel, actions, cta }) {
    return (_jsx("header", { className: "af-site-top", children: _jsxs("div", { className: "af-lp-wrap af-site-top-in", children: [_jsx("a", { href: logoHref, className: "af-site-logo", style: { textDecoration: "none" }, "aria-label": logoLabel, children: logo }), links && links.length > 0 && (_jsx("nav", { className: "af-site-links", "aria-label": navLabel, children: links.map((l) => _jsx("a", { href: l.href, children: l.label }, l.href)) })), (actions || cta) && (_jsxs("div", { className: "af-site-top-actions", children: [actions, cta && _jsx("a", { href: cta.href, className: "af-lp-btn af-lp-btn-primary", children: cta.label })] }))] }) }));
}
/** USA public/showroom header (.site-top): navy patterned bar, brand mark/name/sub, actions. */
export function PublicHeader({ logo, name, sub, homeHref = "/", actions }) {
    return (_jsx("header", { className: "af-public-top", children: _jsxs("div", { className: "af-lp-wrap", children: [_jsxs("a", { href: homeHref, className: "af-public-brand", style: { color: "inherit", textDecoration: "none" }, children: [logo, (name || sub) && _jsxs("span", { children: [name, sub && _jsx("small", { children: sub })] })] }), actions && _jsx("div", { className: "af-public-top-actions", children: actions })] }) }));
}
export function Footer({ children, className }) {
    return _jsx("footer", { className: cx("af-footer", className), children: children });
}
/** Legal SiteFooter, literally: without `full` the single centered bottom bar
 *  (variant "dash" = dashboard .dash-foot surface, "site" = navy .site-foot);
 *  with `full` the deep 3-column footer (brand/about, quick links + sign-in,
 *  AI note) over the same bottom bar. Content is props; defaults are USA's. */
export function SiteFooter({ variant = "site", locale = "ar", full, brandLine, bottom = true, devUrl = "https://autoflow-company-production.up.railway.app", devLabel = "AutoFlow", developedByLabel }) {
    const year = new Date().getFullYear();
    const line = brandLine ?? (locale === "en"
        ? `AutoFlow USA — US-import cars | ${year}`
        : `AutoFlow USA — أوتوفلو للسيارات الأمريكية | ${year}`);
    const bottomInner = (_jsxs(_Fragment, { children: [line, " \u00B7 ", developedByLabel ?? labels[locale].developedBy, " ", _jsx("a", { href: devUrl, target: "_blank", rel: "noopener noreferrer", children: devLabel })] }));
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
    return (_jsxs("section", { className: "bg-hero pattern-bg pattern-fade af-hero", children: [_jsxs("div", { className: "aurora", "aria-hidden": "true", children: [_jsx("span", {}), _jsx("span", {}), _jsx("span", {})] }), _jsxs("div", { className: "af-hero-in", children: [_jsxs("div", { className: "af-hero-copy", children: [_jsx("span", { className: "eyebrow animate-fade-up", children: t.eyebrow }), _jsx("h1", { className: "text-gradient animate-fade-up", style: { ["--i"]: 1 }, children: t.title }), _jsx("p", { className: "af-hero-sub animate-fade-up", style: { ["--i"]: 2 }, children: t.subtitle }), _jsxs("div", { className: "af-hero-cta animate-fade-up", style: { ["--i"]: 3 }, children: [_jsxs("a", { href: t.primaryHref, className: "btn-ink", children: [t.primaryCta, _jsx("span", { style: { display: "inline-flex", transform: locale === "ar" ? "scaleX(-1)" : undefined }, children: _jsx(Icon, { name: ctaIcon, size: 18 }) })] }), _jsx("a", { href: t.secondaryHref, className: "btn-soft", children: t.secondaryCta })] }), t.points && t.points.length > 0 && (_jsx("ul", { className: "af-hero-points animate-fade-up", style: { ["--i"]: 4 }, children: t.points.map((pt) => _jsxs("li", { children: [_jsx(Icon, { name: "tick", size: 18 }), " ", pt] }, pt)) }))] }), _jsxs("div", { className: "af-hero-art", children: [_jsx(HeroArt, { className: "animate-float", icon: artIcon }), _jsxs("div", { className: "af-hero-stat animate-fade-up", style: { ["--i"]: 4 }, children: [_jsx("b", { children: t.statValue }), _jsx("span", { children: t.statLabel })] }), _jsx("div", { className: "af-hero-chip", children: _jsx("div", { className: "animate-fade-up", style: { ["--i"]: 5 }, children: _jsxs("div", { className: "glass animate-float-slow af-hero-chip-in", children: [_jsx("span", { className: "icon-badge", children: _jsx(Icon, { name: chipIcon, size: 16 }) }), _jsx("span", { children: t.chip })] }) }) })] })] })] }));
}
/* ---------- Login (USA app/login/page.tsx structure, literal) ---------- */
/** Navy patterned wrap, 420px white card, centered brand head (logo slot,
 *  title — `titleSrOnly` for USA's logo + sr-only "AutoFlow" pattern — and
 *  .af-login-sub), optional language slot above the card, back link below. */
export function LoginCard({ title, titleSrOnly, subtitle, logo, lang, actions, error, children, footer, backHref, backLabel }) {
    return (_jsx("main", { className: "af-login-wrap", children: _jsxs("div", { className: "af-login-box", children: [(lang ?? actions) && _jsx("div", { className: "af-login-lang", children: lang ?? actions }), _jsxs("section", { className: "af-card af-login-card", children: [_jsxs("div", { className: "af-login-head", children: [logo, title && _jsx("h1", { className: titleSrOnly ? "af-ltr-title af-sr-only" : undefined, children: title }), subtitle && _jsx("p", { className: "af-login-sub", children: subtitle })] }), error && _jsx(Alert, { tone: "bad", children: error }), children] }), backHref
                    ? _jsx("a", { href: backHref, className: "af-login-back", children: backLabel })
                    : footer && _jsx("div", { className: "af-login-foot", children: footer })] }) }));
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
/** USA header dropdown panel (.hdr-pop) as a reusable menu: button trigger,
 *  Escape/outside-click close, menu/menuitem roles. Items are links or actions. */
export function Dropdown({ label, items, align = "end", className, buttonClassName }) {
    const [open, setOpen] = useState(false);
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
    }, [open]);
    return (_jsxs("div", { className: cx("af-dropdown", className), ref: rootRef, children: [_jsxs("button", { type: "button", className: cx("af-btn af-btn-ghost af-btn-sm", buttonClassName), "aria-haspopup": "menu", "aria-expanded": open, onClick: () => setOpen((o) => !o), children: [label, _jsx(Icon, { name: "chevron-down", size: 16 })] }), open && (_jsx("div", { className: cx("af-dropdown-menu", align === "start" && "af-dropdown-menu-start"), role: "menu", children: items.map((item) => item.href && !item.disabled ? (_jsxs("a", { href: item.href, role: "menuitem", className: cx("af-dropdown-item", item.danger && "af-dropdown-item-danger"), onClick: () => setOpen(false), children: [item.icon && _jsx(Icon, { name: item.icon, size: 17 }), item.label] }, item.key)) : (_jsxs("button", { type: "button", role: "menuitem", disabled: item.disabled, className: cx("af-dropdown-item", item.danger && "af-dropdown-item-danger"), onClick: () => { setOpen(false); item.onSelect?.(); }, children: [item.icon && _jsx(Icon, { name: item.icon, size: 17 }), item.label] }, item.key))) }))] }));
}
/** Side drawer (mobile nav / filters): backdrop + panel from inline-start/end,
 *  Escape/backdrop close, dialog semantics. Content is the caller's. */
export function Drawer({ open, onClose, title, children, footer, side = "start", closeLabel = "Close" }) {
    const titleId = useId();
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
    return (_jsx("div", { className: "af-drawer-backdrop", onClick: onClose, children: _jsxs("div", { className: cx("af-drawer", side === "end" && "af-drawer-end"), role: "dialog", "aria-modal": "true", "aria-labelledby": title ? titleId : undefined, "aria-label": !title ? closeLabel : undefined, onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: "af-modal-head", children: [title && _jsx("h2", { id: titleId, className: "af-modal-title", children: title }), _jsx("button", { type: "button", className: "af-icon-btn", onClick: onClose, "aria-label": closeLabel, children: _jsx(Icon, { name: "x", size: 18 }) })] }), _jsx("div", { className: "af-drawer-body", children: children }), footer && _jsx("div", { className: "af-modal-foot af-actions", children: footer })] }) }));
}
/** In-page tabs (distinct from Chips, which are link tabs): roving selection,
 *  Arrow/Home/End keys, tab/tabpanel wiring. Controlled or uncontrolled. */
export function Tabs({ items, value, defaultValue, onChange, label, className }) {
    const baseId = useId();
    const [inner, setInner] = useState(defaultValue ?? items.find((i) => !i.disabled)?.key);
    const active = value ?? inner;
    const select = (key) => { setInner(key); onChange?.(key); };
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
    return (_jsxs("div", { className: cx("af-tabs", className), children: [_jsx("div", { className: "af-tablist", role: "tablist", "aria-label": label, onKeyDown: onKey, children: items.map((item) => (_jsx("button", { type: "button", role: "tab", id: `${baseId}-${item.key}-tab`, "aria-selected": item.key === active, "aria-controls": `${baseId}-${item.key}-panel`, tabIndex: item.key === active ? 0 : -1, disabled: item.disabled, className: "af-tab", onClick: () => select(item.key), children: item.label }, item.key))) }), items.map((item) => item.key === active && (_jsx("div", { role: "tabpanel", id: `${baseId}-${item.key}-panel`, "aria-labelledby": `${baseId}-${item.key}-tab`, className: "af-tabpanel", children: item.content }, item.key)))] }));
}
/** Toggle switch (settings screens): native checkbox semantics + switch role. */
export function Switch({ checked, onChange, label, disabled, name }) {
    return (_jsxs("label", { className: cx("af-switch-row", disabled && "af-switch-disabled"), children: [_jsx("button", { type: "button", role: "switch", "aria-checked": checked, disabled: disabled, name: name, className: cx("af-switch", checked && "af-switch-on"), onClick: () => onChange?.(!checked), children: _jsx("span", { className: "af-switch-thumb", "aria-hidden": "true" }) }), label && _jsx("span", { children: label })] }));
}
/** Checkbox with label/hint (USA forms). */
export function Checkbox({ label, hint, className, ...rest }) {
    const auto = useId();
    const id = rest.id ?? auto;
    return (_jsxs("div", { className: cx("af-check-row", className), children: [_jsx("input", { ...rest, id: id, type: "checkbox", className: "af-check" }), _jsxs("label", { htmlFor: id, children: [label, hint && _jsx("span", { className: "af-field-hint af-check-hint", children: hint })] })] }));
}
export function PasswordInput({ label, hint, error, full, id, className, showLabel = "Show password", hideLabel = "Hide password", autoComplete = "current-password", ...rest }) {
    const auto = useId();
    const fieldId = id ?? auto;
    const [visible, setVisible] = useState(false);
    return (_jsx(FieldWrap, { id: fieldId, label: label, hint: hint, error: error, required: rest.required, full: full, children: _jsxs("div", { className: "af-password", children: [_jsx("input", { id: fieldId, type: visible ? "text" : "password", dir: "ltr", autoComplete: autoComplete, className: cx("af-input", error ? "af-input-error" : undefined, className), "aria-invalid": error ? true : undefined, ...rest }), _jsx("button", { type: "button", className: "af-password-toggle", "aria-pressed": visible, "aria-label": visible ? hideLabel : showLabel, title: visible ? hideLabel : showLabel, onClick: () => setVisible((v) => !v), children: _jsx(Icon, { name: visible ? "eye-off" : "eye", size: 18 }) })] }) }));
}
/** Two-column form grid (USA screens): fields stack on phone, .af-field-full spans. */
export function FormGrid({ children, className }) {
    return _jsx("div", { className: cx("af-form-grid", className), children: children });
}
/** Registration screen card: USA login shell, wider for multi-field sign-up
 *  (name/email/password/confirm), same navy patterned wrap + back link. */
export function RegistrationCard({ title, subtitle, logo, lang, error, children, footer, backHref, backLabel }) {
    return (_jsx("main", { className: "af-login-wrap", children: _jsxs("div", { className: "af-login-box af-register-box", children: [lang && _jsx("div", { className: "af-login-lang", children: lang }), _jsxs("section", { className: "af-card af-login-card af-register-card", children: [_jsxs("div", { className: "af-login-head", children: [logo, title && _jsx("h1", { children: title }), subtitle && _jsx("p", { className: "af-login-sub", children: subtitle })] }), error && _jsx(Alert, { tone: "bad", children: error }), children] }), backHref
                    ? _jsx("a", { href: backHref, className: "af-login-back", children: backLabel })
                    : footer && _jsx("div", { className: "af-login-foot", children: footer })] }) }));
}
