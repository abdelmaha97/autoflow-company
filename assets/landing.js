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
      var l = localStorage.getItem("autoflow-lang");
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
    document.querySelectorAll(".lang-pill [data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    var title = document.querySelector("title");
    if (title && title.getAttribute("data-ar")) {
      title.textContent = lang === "ar" ? title.getAttribute("data-ar") : title.getAttribute("data-en");
    }
    if (save) {
      try { localStorage.setItem("autoflow-lang", lang); } catch (e) { /* ignore */ }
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

  function init() {
    applyLang(lang, false);
    document.querySelectorAll(".lang-pill [data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang"), true); });
    });
    var themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("autoflow-theme", next); } catch (e) { /* ignore */ }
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
