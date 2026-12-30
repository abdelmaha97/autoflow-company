/* AutoFlow measurement — privacy-safe, local only.
 *
 * What this does:
 *  - Captures UTM parameters (allowlisted keys, sanitized values only) and
 *    persists first-touch + last-touch attribution in localStorage (30 days).
 *  - Emits funnel events: page_view, demo_click, whatsapp_click,
 *    lead_form_submit. Events carry ONLY: event name, system slug, page path,
 *    language, sanitized UTM, timestamp. Never names, phone numbers, form
 *    contents, or any personal data.
 *  - Delivers events locally: window.dataLayer array, a `autoflow:event`
 *    CustomEvent, console.debug, and a capped local ring buffer
 *    (localStorage "autoflow-events", max 50) for manual QA.
 *
 * What this does NOT do:
 *  - No external analytics, no network requests, no cookies, no spending.
 *    Wiring events to a real analytics endpoint is a separate decision for
 *    Mohamed (deploy gate) — see foundation-week report.
 */
(function () {
  "use strict";

  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  // Campaign codes only: lowercase letters, digits, underscore, hyphen.
  // Anything else (emails, phone numbers, free text) is dropped, never stored.
  var SAFE_VALUE = /^[a-z0-9][a-z0-9_-]{0,63}$/;
  var ATTR_KEY = "autoflow-attribution";
  var EVENTS_KEY = "autoflow-events";
  var MAX_EVENTS = 50;
  var ATTR_TTL_MS = 30 * 24 * 60 * 60 * 1000;

  function sanitizeUtm(params) {
    var utm = {};
    UTM_KEYS.forEach(function (key) {
      var raw = params.get(key);
      if (!raw) return;
      var value = raw.trim().toLowerCase();
      if (SAFE_VALUE.test(value)) utm[key] = value;
    });
    return utm;
  }

  function readAttribution() {
    try {
      var raw = localStorage.getItem(ATTR_KEY);
      if (!raw) return null;
      var attr = JSON.parse(raw);
      if (!attr || typeof attr !== "object") return null;
      if (attr.last && Date.now() - attr.last.ts > ATTR_TTL_MS) return null;
      return attr;
    } catch (e) {
      return null;
    }
  }

  function captureAttribution() {
    var utm = sanitizeUtm(new URLSearchParams(window.location.search));
    var attr = readAttribution() || {};
    if (Object.keys(utm).length > 0) {
      var touch = { utm: utm, path: window.location.pathname, ts: Date.now() };
      if (!attr.first) attr.first = touch;
      attr.last = touch;
      try {
        localStorage.setItem(ATTR_KEY, JSON.stringify(attr));
      } catch (e) { /* storage unavailable: attribution is best-effort */ }
    }
    return attr;
  }

  var attribution = captureAttribution();

  function currentUtm() {
    return (attribution.last && attribution.last.utm) || {};
  }

  function pageSystem() {
    var meta = document.querySelector('meta[name="autoflow-system"]');
    if (meta && meta.getAttribute("content")) return meta.getAttribute("content");
    var match = window.location.pathname.match(/\/systems\/([a-z-]+)/);
    return match ? match[1] : "home";
  }

  function track(event, extra) {
    var payload = {
      event: event,
      system: (extra && extra.system) || pageSystem(),
      path: window.location.pathname,
      lang: document.documentElement.getAttribute("lang") || "ar",
      utm: currentUtm(),
      ts: new Date().toISOString()
    };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    try {
      document.dispatchEvent(new CustomEvent("autoflow:event", { detail: payload }));
    } catch (e) { /* older browsers: dataLayer + buffer still recorded */ }
    try {
      var buffer = JSON.parse(localStorage.getItem(EVENTS_KEY) || "[]");
      if (!Array.isArray(buffer)) buffer = [];
      buffer.push(payload);
      if (buffer.length > MAX_EVENTS) buffer = buffer.slice(-MAX_EVENTS);
      localStorage.setItem(EVENTS_KEY, JSON.stringify(buffer));
    } catch (e) { /* storage unavailable */ }
    if (window.console && console.debug) console.debug("[autoflow:event]", payload);
    return payload;
  }

  // Append sanitized UTM to outbound demo links so attribution survives the
  // jump into a system demo. Only allowlisted, sanitized values are added.
  function decorateDemoLinks() {
    var utm = currentUtm();
    var keys = Object.keys(utm);
    if (keys.length === 0) return;
    document.querySelectorAll('a[data-event="demo_click"]').forEach(function (a) {
      try {
        var url = new URL(a.href);
        keys.forEach(function (key) {
          if (!url.searchParams.has(key)) url.searchParams.set(key, utm[key]);
        });
        a.href = url.toString();
      } catch (e) { /* leave href untouched */ }
    });
  }

  function bindClicks() {
    document.querySelectorAll("[data-event]").forEach(function (el) {
      el.addEventListener("click", function () {
        track(el.getAttribute("data-event"), {
          system: el.getAttribute("data-system") || undefined
        });
      });
    });
  }

  function init() {
    decorateDemoLinks();
    bindClicks();
    track("page_view");
  }

  // Public API for the lead form and future approved analytics wiring.
  window.AutoFlowMeasure = {
    track: track,
    utm: currentUtm,
    attribution: function () { return attribution; }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
