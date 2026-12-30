/* AutoFlow landing pages: ar/en toggle + lead-form handoff.
 *
 * Lead form safety model (foundation week):
 *  - Nothing is sent to any server and nothing is stored by this site.
 *  - On explicit submit (with consent checked) the visitor's own WhatsApp
 *    opens with a pre-written message; the visitor presses send themselves.
 *  - A mailto alternative is offered the same way.
 *  - The lead_form_submit measurement event carries no form contents.
 */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "96897238047";
  var EMAIL = "autoflow.digitalsolutions@outlook.com";
  function metaContent(name) {
    var el = document.querySelector('meta[name="' + name + '"]');
    return el ? el.getAttribute("content") || el.content || "" : "";
  }
  var system = metaContent("autoflow-system");
  var systemName = metaContent("autoflow-system-name") || system;

  function storedLang() {
    try {
      var l = localStorage.getItem("af-lang") || localStorage.getItem("autoflow-lang");
      return l === "en" ? "en" : "ar";
    } catch (e) {
      return "ar";
    }
  }

  var lang = storedLang();

  function applyLang(next, save) {
    lang = next;
    var root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.querySelectorAll("[data-ar]").forEach(function (el) {
      el.textContent = lang === "ar" ? el.getAttribute("data-ar") : el.getAttribute("data-en");
    });
    document.querySelectorAll("[data-ar-ph]").forEach(function (el) {
      el.setAttribute("placeholder", lang === "ar" ? el.getAttribute("data-ar-ph") : el.getAttribute("data-en-ph"));
    });
    document.querySelectorAll(".lang-pill [data-af-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-af-lang") === lang ? "true" : "false");
    });
    var menuBtnEl = document.getElementById("menuBtn");
    if (menuBtnEl) menuBtnEl.setAttribute("aria-label", lang === "ar" ? "القائمة" : "Menu");
    var pill = document.querySelector(".lang-pill");
    if (pill) pill.setAttribute("aria-label", lang === "ar" ? "اللغة" : "Language");
    var closeBtn = document.getElementById("drawerClose");
    if (closeBtn) closeBtn.setAttribute("aria-label", lang === "ar" ? "إغلاق القائمة" : "Close menu");
    syncThemeLabel();
    var title = document.querySelector("title");
    if (title && title.getAttribute("data-ar")) {
      title.textContent = lang === "ar" ? title.getAttribute("data-ar") : title.getAttribute("data-en");
    }
    if (save) {
      try { localStorage.setItem("af-lang", lang); } catch (e) { /* ignore */ }
    }
    refreshWhatsAppLinks();
  }

  // WhatsApp links carry a per-system keyword (+ sanitized campaign code when
  // present) so the source of a conversation is identifiable. No personal data.
  function whatsappUrl(message) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }

  function sourceTag() {
    var tag = "[" + systemName + "]";
    if (window.AutoFlowMeasure) {
      var utm = window.AutoFlowMeasure.utm();
      if (utm.utm_campaign) tag += " [" + utm.utm_campaign + "]";
      if (utm.utm_source) tag += " [" + utm.utm_source + "]";
    }
    return tag;
  }

  function defaultMessage() {
    return lang === "ar"
      ? "السلام عليكم، أرغب في معرفة المزيد عن نظام " + systemName + ". " + sourceTag()
      : "Hello, I would like to know more about " + systemName + ". " + sourceTag();
  }

  function refreshWhatsAppLinks() {
    document.querySelectorAll('a[data-wa="default"]').forEach(function (a) {
      a.href = whatsappUrl(defaultMessage());
    });
  }

  /* ---------- Lead / interest form ---------- */
  function fieldValue(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function composeLeadMessage() {
    var name = fieldValue("leadName");
    var phone = fieldValue("leadPhone");
    var business = fieldValue("leadBusiness");
    var note = fieldValue("leadNote");
    var lines = lang === "ar"
      ? ["السلام عليكم، أرغب في تجربة/معرفة المزيد عن نظام " + systemName + "."]
      : ["Hello, I would like to try / learn more about " + systemName + "."];
    if (name) lines.push((lang === "ar" ? "الاسم: " : "Name: ") + name);
    if (phone) lines.push((lang === "ar" ? "رقم التواصل: " : "Phone: ") + phone);
    if (business) lines.push((lang === "ar" ? "طبيعة النشاط/الفروع: " : "Business / branches: ") + business);
    if (note) lines.push((lang === "ar" ? "ملاحظة: " : "Note: ") + note);
    lines.push(sourceTag());
    return lines.join("\n");
  }

  function validate() {
    var consent = document.getElementById("leadConsent");
    var error = document.getElementById("leadError");
    var ok = fieldValue("leadName") !== "" && fieldValue("leadPhone") !== "" && consent && consent.checked;
    if (error) error.classList.toggle("show", !ok);
    return ok;
  }

  function onLeadSubmit(channel) {
    if (!validate()) return;
    // Measurement first: event only, never form contents.
    if (window.AutoFlowMeasure) window.AutoFlowMeasure.track("lead_form_submit");
    var message = composeLeadMessage();
    if (channel === "email") {
      var subject = (lang === "ar" ? "اهتمام بنظام " : "Interest in ") + systemName;
      window.location.href =
        "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(message);
    } else {
      window.open(whatsappUrl(message), "_blank", "noopener");
    }
    var done = document.getElementById("leadDone");
    if (done) done.classList.add("show");
  }


  /* One logo img only: swap its artwork (light/dark, full/mark <400px)
     instead of rendering light+dark+mark imgs and hiding extras in CSS —
     that pair rendering is what showed a repeated logo and pushed the
     menu button off the header edge. */
  function syncLogos() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    var mark = window.innerWidth < 400;
    document.querySelectorAll("img[data-logo-light]").forEach(function (img) {
      var useMark = mark && img.getAttribute("data-logo-mark-light");
      img.src = useMark
        ? img.getAttribute(dark ? "data-logo-mark-dark" : "data-logo-mark-light")
        : img.getAttribute(dark ? "data-logo-dark" : "data-logo-light");
      if (img.classList.contains("af-site-logo-full") || img.classList.contains("af-site-logo-mark")) {
        img.className = useMark ? "af-logo af-logo-mark af-site-logo-mark"
                                : "af-logo af-logo-full af-site-logo-full";
        img.width = useMark ? 40 : 133;
        img.height = 40;
      }
    });
  }
  window.addEventListener("resize", syncLogos);
  function syncThemeLabel() {
    var themeBtn = document.getElementById("themeBtn");
    if (!themeBtn) return;
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    var label = lang === "ar" ? (dark ? "الوضع النهاري" : "الوضع الليلي")
                              : (dark ? "Light mode" : "Dark mode");
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
  }

  function init() {
    applyLang(lang, false);
    document.querySelectorAll(".lang-pill [data-af-lang]").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-af-lang"), true); });
    });
    var themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("af-theme", next); } catch (e) { /* ignore */ }
        syncThemeLabel();
        syncLogos();
      });
    }
    syncLogos();
    var menuBtn = document.getElementById("menuBtn");
    var drawer = document.getElementById("landingDrawer");
    var drawerClose = document.getElementById("drawerClose");
    if (menuBtn && drawer) {
      var setDrawer = function (open) {
        drawer.hidden = !open;
        document.body.classList.toggle("no-scroll", open);
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        if (open && drawerClose) drawerClose.focus();
      };
      menuBtn.addEventListener("click", function () { setDrawer(drawer.hidden); });
      if (drawerClose) drawerClose.addEventListener("click", function () {
        setDrawer(false); menuBtn.focus();
      });
      drawer.addEventListener("click", function (e) {
        if (e.target === drawer || e.target.closest("a")) setDrawer(false);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !drawer.hidden) { setDrawer(false); menuBtn.focus(); }
      });
    }
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
    var form = document.getElementById("leadForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        onLeadSubmit("whatsapp");
      });
    }
    var emailBtn = document.getElementById("leadEmailBtn");
    if (emailBtn) {
      emailBtn.addEventListener("click", function () { onLeadSubmit("email"); });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
