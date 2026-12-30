// @autoflow/ui/vanilla — framework-free renderer for non-React consumers
// (plain HTML pages, server templates, other frameworks). Same .af-* classes
// and ui.css as the React components; no React import. All interpolated text
// is HTML-escaped — callers pass data, never markup, unless they opt into
// the explicit `html` fields. Interactive mounts return a destroy() handle.
import { footerLine, labels, langLabels, stripFixedYear } from "@autoflow/config";
import { iconPaths } from "@autoflow/icons/paths";
export function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const cx = (...parts) => parts.filter(Boolean).join(" ");
/** Page-number window: first, last, current ±1, null = ellipsis gap.
 *  Canonical home — the React Pagination re-exports this, no second copy. */
export function paginationWindow(page, pages) {
    const wanted = [1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages);
    const nums = [...new Set(wanted)].sort((a, b) => a - b);
    const out = [];
    for (const n of nums) {
        if (out.length && n - out[out.length - 1] > 1)
            out.push(null);
        out.push(n);
    }
    return out;
}
export function buttonHTML(p) {
    const cls = cx("af-btn", `af-btn-${p.variant ?? "primary"}`, p.size === "sm" && "af-btn-sm");
    if (p.href && !p.disabled)
        return `<a class="${cls}" href="${escapeHtml(p.href)}">${escapeHtml(p.label)}</a>`;
    return `<button type="button" class="${cls}"${p.disabled ? " disabled" : ""}>${escapeHtml(p.label)}</button>`;
}
export function badgeHTML(p) {
    return `<span class="af-badge af-badge-${p.tone ?? "muted"}">${escapeHtml(p.label)}</span>`;
}
export function alertHTML(p) {
    const tone = p.tone ?? "info";
    return `<div class="af-alert af-alert-${tone}" role="${tone === "bad" ? "alert" : "status"}"><div>${p.title ? `<strong>${escapeHtml(p.title)}</strong>` : ""}${escapeHtml(p.message)}</div></div>`;
}
export function cardHTML(p) {
    return `<section class="af-card">${p.title ? `<div class="af-card-head"><h2 class="af-card-title">${escapeHtml(p.title)}</h2></div>` : ""}${p.bodyHtml}</section>`;
}
export function statCardHTML(p) {
    const body = `<div class="af-stat-value af-num">${escapeHtml(p.value)}</div><div class="af-stat-label">${escapeHtml(p.label)}</div>${p.sub ? `<div class="af-small af-muted">${escapeHtml(p.sub)}</div>` : ""}`;
    return p.href ? `<a class="af-stat af-stat-link" href="${escapeHtml(p.href)}">${body}</a>` : `<div class="af-stat">${body}</div>`;
}
export function emptyStateHTML(p) {
    return `<div class="af-empty">${p.title ? `<p class="af-empty-title">${escapeHtml(p.title)}</p>` : ""}${p.message ? `<div class="af-muted">${escapeHtml(p.message)}</div>` : ""}</div>`;
}
export function paginationHTML(p) {
    if (p.pages <= 1)
        return "";
    const ctrl = (target, label, enabled) => enabled
        ? `<a class="af-btn af-btn-ghost af-btn-sm" href="${escapeHtml(p.hrefForPage(target))}">${escapeHtml(label)}</a>`
        : `<span class="af-btn af-btn-ghost af-btn-sm af-btn-disabled" aria-disabled="true">${escapeHtml(label)}</span>`;
    const middle = p.numbered
        ? paginationWindow(p.page, p.pages).map((n) => n === null
            ? `<span class="af-pagination-gap" aria-hidden="true">…</span>`
            : `<a class="af-btn af-btn-sm ${n === p.page ? "af-btn-primary" : "af-btn-ghost"}" href="${escapeHtml(p.hrefForPage(n))}"${n === p.page ? ' aria-current="page"' : ""}>${n}</a>`).join("")
        : `<span class="af-small af-muted af-num">${p.page} / ${p.pages}</span>`;
    return `<nav class="af-actions af-pagination" aria-label="${escapeHtml(p.label ?? "Pagination")}">${ctrl(p.page - 1, p.prevLabel ?? "Previous", p.page > 1)}${middle}${ctrl(p.page + 1, p.nextLabel ?? "Next", p.page < p.pages)}</nav>`;
}
export function dataTableHTML(p) {
    const head = p.columns.map((c) => `<th${c.numeric ? ' class="af-num-cell"' : ""}>${escapeHtml(c.header)}</th>`).join("");
    const body = p.rows.length
        ? p.rows.map((row) => `<tr>${p.columns.map((c) => `<td${c.numeric ? ' class="af-num-cell af-num"' : ""}>${escapeHtml(row[c.key])}</td>`).join("")}</tr>`).join("")
        : `<tr><td colspan="${p.columns.length}" class="af-muted">${escapeHtml(p.empty ?? "")}</td></tr>`;
    return `<div class="af-table-wrap"><table class="af-table">${p.caption ? `<caption class="af-table-caption">${escapeHtml(p.caption)}</caption>` : ""}<thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}
export function switchHTML(p) {
    return `<label class="af-switch-row${p.disabled ? " af-switch-disabled" : ""}"><button type="button" role="switch" aria-checked="${p.checked}"${p.id ? ` id="${escapeHtml(p.id)}"` : ""}${p.disabled ? " disabled" : ""} class="af-switch${p.checked ? " af-switch-on" : ""}"><span class="af-switch-thumb" aria-hidden="true"></span></button>${p.label ? `<span>${escapeHtml(p.label)}</span>` : ""}</label>`;
}
export function passwordInputHTML(p) {
    const L = labels[p.locale ?? "ar"];
    const toggle = p.toggle ?? true;
    const btn = toggle ? `<button type="button" class="af-password-toggle" data-af-password-toggle="${escapeHtml(p.id)}" aria-pressed="false" aria-label="${escapeHtml(p.showLabel ?? L.showPassword)}" data-show-label="${escapeHtml(p.showLabel ?? L.showPassword)}" data-hide-label="${escapeHtml(p.hideLabel ?? L.hidePassword)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/></svg></button>` : "";
    return `<div class="af-field"><label class="af-label" for="${escapeHtml(p.id)}">${escapeHtml(p.label)}${p.required ? " *" : ""}</label><div class="af-password${toggle ? "" : " af-password-no-toggle"}"><input id="${escapeHtml(p.id)}" name="${escapeHtml(p.name ?? "password")}" type="password" dir="ltr" autocomplete="${escapeHtml(p.autoComplete ?? "current-password")}" placeholder="${escapeHtml(p.placeholder ?? L.passwordPlaceholder)}" class="af-input"${p.required ? " required" : ""}${p.disabled ? " disabled" : ""}${p.value ? ` value="${escapeHtml(p.value)}"` : ""}>${btn}</div></div>`;
}
export function tabsHTML(p) {
    const active = p.active ?? p.items.find((i) => !i.disabled)?.key;
    const tabs = p.items.map((i) => `<button type="button" role="tab" id="${escapeHtml(p.idPrefix)}-${escapeHtml(i.key)}-tab" data-af-tab="${escapeHtml(i.key)}" aria-selected="${i.key === active}" aria-controls="${escapeHtml(p.idPrefix)}-${escapeHtml(i.key)}-panel" tabindex="${i.key === active ? 0 : -1}"${i.disabled ? " disabled" : ""} class="af-tab">${escapeHtml(i.label)}</button>`).join("");
    const panels = p.items.filter((i) => i.key === active).map((i) => `<div role="tabpanel" id="${escapeHtml(p.idPrefix)}-${escapeHtml(i.key)}-panel" aria-labelledby="${escapeHtml(p.idPrefix)}-${escapeHtml(i.key)}-tab" class="af-tabpanel">${i.contentHtml}</div>`).join("");
    return `<div class="af-tabs"><div class="af-tablist" role="tablist" aria-label="${escapeHtml(p.label)}">${tabs}</div>${panels}</div>`;
}
export function dropdownHTML(p) {
    const items = p.items.map((i) => i.href && !i.disabled
        ? `<a href="${escapeHtml(i.href)}" role="menuitem" class="af-dropdown-item${i.danger ? " af-dropdown-item-danger" : ""}">${escapeHtml(i.label)}</a>`
        : `<button type="button" role="menuitem" data-af-dropdown-item="${escapeHtml(i.key)}"${i.disabled ? " disabled" : ""} class="af-dropdown-item${i.danger ? " af-dropdown-item-danger" : ""}">${escapeHtml(i.label)}</button>`).join("");
    return `<div class="af-dropdown"><button type="button" class="af-btn af-btn-ghost af-btn-sm" data-af-dropdown-trigger aria-haspopup="menu" aria-expanded="false">${escapeHtml(p.label)}</button><div class="af-dropdown-menu" role="menu" hidden>${items}</div></div>`;
}
export function modalHTML(p) {
    return `<div class="af-modal-backdrop" data-af-overlay><div class="af-modal${p.size && p.size !== "md" ? ` af-modal-${p.size}` : ""}" role="dialog" aria-modal="true" aria-label="${escapeHtml(p.title ?? p.closeLabel ?? "Close")}"><div class="af-modal-head">${p.title ? `<h2 class="af-modal-title">${escapeHtml(p.title)}</h2>` : ""}<button type="button" class="af-icon-btn" data-af-close aria-label="${escapeHtml(p.closeLabel ?? "Close")}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div><div class="af-modal-body">${p.bodyHtml}</div></div></div>`;
}
export function drawerHTML(p) {
    return `<div class="af-drawer-backdrop" data-af-overlay><div class="af-drawer${p.side === "end" ? " af-drawer-end" : ""}" role="dialog" aria-modal="true" aria-label="${escapeHtml(p.title ?? p.closeLabel ?? "Close")}"><div class="af-modal-head">${p.title ? `<h2 class="af-modal-title">${escapeHtml(p.title)}</h2>` : ""}<button type="button" class="af-icon-btn" data-af-close aria-label="${escapeHtml(p.closeLabel ?? "Close")}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div><div class="af-drawer-body">${p.bodyHtml}</div></div></div>`;
}
/* ---------- Unified chrome (static/vanilla consumers) ----------
   Same markup/labels as the React components: EN | عربي pill, light/dark
   logo pair, unified login form, translated footer with current year.
   Static systems render these (or copy the exact classes) — no local
   wording, no hard-coded year, no single-variant logo. */
export function langPillHTML(p) {
    const L = labels[p.lang];
    return `<span class="lang-pill" role="group" aria-label="${escapeHtml(p.label ?? L.language)}"><span class="lang-globe" aria-hidden="true"><svg class="af-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><button type="button" data-af-lang="en" lang="en" aria-pressed="${p.lang === "en"}">${langLabels.en}</button><button type="button" data-af-lang="ar" lang="ar" aria-pressed="${p.lang === "ar"}">${langLabels.ar}</button></span>`;
}
export function brandLogoHTML(p) {
    const h = p.height ?? 40;
    const cls = `af-logo af-logo-${p.variant ?? "full"}${p.className ? " " + escapeHtml(p.className) : ""}`;
    return `<img class="${cls} af-v-lt" src="${escapeHtml(p.lightSrc)}" alt="${escapeHtml(p.alt ?? "AutoFlow")}" height="${h}"><img class="${cls} af-v-dk" src="${escapeHtml(p.darkSrc)}" alt="${escapeHtml(p.alt ?? "AutoFlow")}" height="${h}">`;
}
/** Unified vanilla login form, same slots/labels as React LoginForm.
 *  `locale` is REQUIRED (0.2.5): no silent Arabic default. Defaults keep the
 *  email+password shape; `identifier`/`password` adapt Cont/Edu/Legal-style
 *  logins, `*Html` fields are the explicit extra-content opt-in. */
export function loginFormHTML(p) {
    if (p.locale !== "ar" && p.locale !== "en")
        throw new Error("@autoflow/ui/vanilla loginFormHTML: locale is required (no default language).");
    const L = labels[p.locale];
    const idf = p.identifier ?? {};
    const pw = p.password ?? {};
    const idType = idf.type ?? "email";
    const emailId = idf.id ?? p.emailId ?? "email";
    const passwordId = pw.id ?? p.passwordId ?? "password";
    const dis = p.disabled ? " disabled" : "";
    const forgot = p.forgotHref
        ? `<div class="af-login-row"><a href="${escapeHtml(p.forgotHref)}" class="af-login-forgot">${escapeHtml(L.forgotPassword)}</a></div>`
        : p.forgot ? `<div class="af-login-row"><button type="button" class="af-login-forgot" data-af-forgot>${escapeHtml(L.forgotPassword)}</button></div>` : "";
    return `<form class="af-login-form" data-af-login-form>${p.hiddenHtml ?? ""}${p.beforeFieldsHtml ?? ""}<div class="af-field"><label class="af-label" for="${escapeHtml(emailId)}">${escapeHtml(idf.label ?? (idType === "email" ? L.email : L.identifier))}</label><input id="${escapeHtml(emailId)}" name="${escapeHtml(idf.name ?? "email")}" type="${idType}" dir="ltr" autocomplete="${escapeHtml(idf.autoComplete ?? "username")}"${idf.required ?? true ? " required" : ""}${idf.placeholder ?? (idType === "email" ? L.emailPlaceholder : undefined) ? ` placeholder="${escapeHtml(idf.placeholder ?? L.emailPlaceholder)}"` : ""}${idf.value ? ` value="${escapeHtml(idf.value)}"` : ""}${dis} class="af-input"></div>${passwordInputHTML({ label: pw.label ?? L.password, id: passwordId, name: pw.name, locale: p.locale, required: pw.required ?? true, autoComplete: pw.autoComplete, placeholder: pw.placeholder, toggle: p.showPasswordToggle ?? true, disabled: p.disabled })}${p.childrenHtml ?? ""}<p class="af-alert af-alert-bad" role="alert" data-af-login-error${p.error ? "" : " hidden"}>${escapeHtml(p.error ?? "")}</p><button type="submit" class="af-btn af-btn-primary af-login-submit"${p.busy || p.disabled ? " disabled" : ""}>${escapeHtml(p.busy ? L.loginBusy : L.login)}</button>${forgot}${p.footerHtml ?? ""}</form>`;
}
/** Vanilla footer bar, same contract as React SiteFooter: `brandName` and
 *  `locale` required, current year appended centrally, `brandLine` is a
 *  year-less text prefix (any fixed year in it is stripped). */
export function siteFooterHTML(p) {
    if (!p.brandName || (p.locale !== "ar" && p.locale !== "en"))
        throw new Error("@autoflow/ui/vanilla siteFooterHTML: brandName and locale are required (no default identity/language).");
    const L = labels[p.locale];
    const line = p.brandLine ? footerLine(stripFixedYear(p.brandLine)) : footerLine(p.brandName);
    const inner = `${escapeHtml(line)} · ${escapeHtml(L.developedBy)} <a href="${escapeHtml(p.devUrl ?? "https://autoflow-company-production.up.railway.app")}" target="_blank" rel="noopener noreferrer">AutoFlow</a>`;
    return `<footer class="${p.variant === "dash" ? "af-footer af-foot" : "af-site-foot af-foot"}"><div class="af-foot-in"><span>${inner}</span></div></footer>`;
}
export function loginBackHTML(p) {
    if (p.locale !== "ar" && p.locale !== "en")
        throw new Error("@autoflow/ui/vanilla loginBackHTML: locale is required (no default language).");
    const label = p.to === "login" ? labels[p.locale].backToLogin : labels[p.locale].backToSite;
    return `<a href="${escapeHtml(p.href)}" class="af-login-back"><span aria-hidden="true">${p.locale === "ar" ? "→" : "←"}</span> ${escapeHtml(label)}</a>`;
}
/* ---------- Vanilla dashboard header/sidebar (2026-12-30 closure) ----------
   Generic chrome markup for framework-free consumers, moved from Car
   Service Next public/shell.js (which keeps only its domain data: nav
   groups, role/mode filtering, notifications API, click delegation).
   Same classes/ids as the React Header/Sidebar + ui.css (.af-top-actions,
   .hdr-icon-btn, .lang-pill, .af-sidebar links, .nav-group, .bell-*). */
/** Inline stroke icon by central @autoflow/icons name (same svg shell as
 *  the React Icon component). Unknown names render an empty path. */
export function iconSVGHTML(name, size = 20) {
    const d = iconPaths[name] ?? "";
    return `<svg class="af-ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
}
/** Header tools cluster: [bell] theme toggle, EN | عربي pill, [logout].
 *  Wiring is the consumer's: #afBell/#afBellPanel/#afBellDot, #afTheme,
 *  #afLogout, and [data-af-lang] buttons inside the pill. */
export function headerToolsHTML(p = {}) {
    const locale = p.locale ?? "ar";
    const L = labels[locale];
    const bell = p.bell ?? p.app ?? false;
    const logout = p.logout ?? p.app ?? false;
    return `<div class="af-top-actions">` +
        (bell ? `<span class="hdr-bell bell-wrap"><button class="hdr-icon-btn" id="afBell" aria-label="${escapeHtml(p.notificationsLabel ?? L.notifications)}">${iconSVGHTML("bell")}<span class="hdr-badge" id="afBellDot" hidden></span></button><div class="bell-panel" id="afBellPanel" hidden></div></span>` : "") +
        `<button class="hdr-icon-btn theme-btn" id="afTheme" aria-label="${escapeHtml(p.themeLabel ?? L.theme)}"><span class="th-moon">${iconSVGHTML("moon")}</span><span class="th-sun">${iconSVGHTML("sun")}</span></button>` +
        langPillHTML({ lang: locale }) +
        (logout ? `<button class="hdr-icon-btn hdr-logout" id="afLogout" aria-label="${escapeHtml(p.logoutLabel ?? L.logout)}" title="${escapeHtml(p.logoutLabel ?? L.logout)}">${iconSVGHTML("logout")}</button>` : "") +
        `</div>`;
}
/** Grouped sidebar nav inner markup for <nav class="af-sidebar">.
 *  `current` is the href of the active page (aria-current="page"). */
export function sidebarNavHTML(p) {
    return p.groups.filter((g) => g.links.length).map((g) => (g.label ? `<div class="nav-group">${escapeHtml(g.label)}</div>` : "") +
        g.links.map((l) => `<a href="${escapeHtml(l.href)}"${p.current === l.href ? ` aria-current="page"` : ""}>${l.icon ? iconSVGHTML(l.icon) : ""}<span>${escapeHtml(l.label)}</span></a>`).join("")).join("");
}
function mountHTML(el, html) { el.innerHTML = html; }
/** Wire a rendered password toggle inside `root`. */
export function mountPasswordToggle(root) {
    const onClick = (e) => {
        const btn = e.target.closest?.("[data-af-password-toggle]");
        if (!btn)
            return;
        const input = root.querySelector(`#${CSS.escape(btn.dataset.afPasswordToggle ?? "")}`);
        if (!input)
            return;
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.setAttribute("aria-pressed", String(show));
        btn.setAttribute("aria-label", show ? (btn.dataset.hideLabel ?? "") : (btn.dataset.showLabel ?? ""));
    };
    root.addEventListener("click", onClick);
    return { destroy: () => root.removeEventListener("click", onClick) };
}
/** Render + wire a dropdown; onSelect receives the item key. */
export function mountDropdown(el, p) {
    mountHTML(el, dropdownHTML(p));
    const trigger = el.querySelector("[data-af-dropdown-trigger]");
    const menu = el.querySelector(".af-dropdown-menu");
    const setOpen = (open) => { if (menu)
        menu.hidden = !open; trigger?.setAttribute("aria-expanded", String(open)); };
    const onClick = (e) => {
        const t = e.target;
        if (t.closest("[data-af-dropdown-trigger]")) {
            setOpen(menu?.hidden ?? true);
            return;
        }
        const item = t.closest("[data-af-dropdown-item]");
        if (item) {
            setOpen(false);
            p.onSelect?.(item.dataset.afDropdownItem ?? "");
            return;
        }
        if (!el.contains(t))
            setOpen(false);
    };
    const onKey = (e) => { if (e.key === "Escape")
        setOpen(false); };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return { destroy: () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); el.innerHTML = ""; } };
}
/** Render + wire tabs; re-renders on selection, calls onChange. */
export function mountTabs(el, p) {
    let active = p.active;
    const render = () => mountHTML(el, tabsHTML({ ...p, active }));
    render();
    const onClick = (e) => {
        const tab = e.target.closest("[data-af-tab]");
        if (!tab || tab.disabled)
            return;
        active = tab.dataset.afTab;
        render();
        p.onChange?.(active ?? "");
    };
    el.addEventListener("click", onClick);
    return { destroy: () => { el.removeEventListener("click", onClick); el.innerHTML = ""; } };
}
/** Render + wire a switch; keeps its own state, calls onChange. */
export function mountSwitch(el, p) {
    let checked = p.checked;
    const render = () => mountHTML(el, switchHTML({ ...p, checked }));
    render();
    const onClick = (e) => {
        if (!e.target.closest('[role="switch"]') || p.disabled)
            return;
        checked = !checked;
        render();
        p.onChange?.(checked);
    };
    el.addEventListener("click", onClick);
    return { destroy: () => { el.removeEventListener("click", onClick); el.innerHTML = ""; } };
}
/** Show a modal/drawer overlay; closes on backdrop, ✕, or Escape. */
export function mountOverlay(html, onClose) {
    const host = document.createElement("div");
    host.innerHTML = html;
    document.body.appendChild(host);
    const close = () => { destroy(); onClose?.(); };
    const onClick = (e) => {
        const t = e.target;
        if (t.closest("[data-af-close]") || t.hasAttribute("data-af-overlay"))
            close();
    };
    const onKey = (e) => { if (e.key === "Escape")
        close(); };
    host.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    const destroy = () => { host.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); host.remove(); };
    return { destroy };
}
export const mountModal = (p, onClose) => mountOverlay(modalHTML(p), onClose);
export const mountDrawer = (p, onClose) => mountOverlay(drawerHTML(p), onClose);
