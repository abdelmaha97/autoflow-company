(function () {
  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme (saved choice wins, else light; never OS) ---------- */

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
  var themeBtn = document.getElementById("themeBtn");
  function applyTheme(t, save) {
    root.setAttribute("data-theme", t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0b1220" : "#0a2a6b");
    if (save) store.set("af-theme", t);
    syncLogos();
    syncLabels();
  }
  themeBtn.addEventListener("click", function () {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });

  /* ---------- Side drawer (central .af-drawer shell) ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var drawer = document.getElementById("drawer");
  var drawerClose = document.getElementById("drawerClose");
  function setDrawer(open) {
    drawer.hidden = !open;
    document.body.classList.toggle("no-scroll", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) drawerClose.focus();
  }
  menuBtn.addEventListener("click", function () { setDrawer(drawer.hidden); });
  drawerClose.addEventListener("click", function () { setDrawer(false); menuBtn.focus(); });
  drawer.addEventListener("click", function (e) {
    if (e.target === drawer || (e.target.closest && e.target.closest("a"))) setDrawer(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !drawer.hidden) { setDrawer(false); menuBtn.focus(); }
  });

  /* ---------- Header shadow, progress, back-to-top ---------- */
  var progress = document.getElementById("progress");
  var toTop = document.getElementById("toTop");
  function onScroll() {
    var y = window.scrollY || 0;
    toTop.classList.toggle("show", y > 600);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
          setTimeout(function () { en.target.style.transitionDelay = "0ms"; }, 900);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 90 + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Active nav link ---------- */
  var navLinks = document.querySelectorAll("[data-nav]");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navLinks.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("data-nav") === en.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["about", "ceo", "services", "products", "sectors", "process", "faq", "contact"].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) spy.observe(s);
    });
  }

  /* ---------- Marquee: duplicate track for a seamless loop ---------- */
  var track = document.getElementById("marqueeTrack");
  track.innerHTML += track.innerHTML;

  /* ---------- Hero console: product switcher ---------- */
  var consoleEl = document.getElementById("heroConsole");
  var consoleBtns = Array.prototype.slice.call(consoleEl.querySelectorAll("[data-console]"));
  var cmName = document.getElementById("cmName");
  var cmSector = document.getElementById("cmSector");
  var cmDesc = document.getElementById("cmDesc");
  var cmBars = [document.getElementById("cmBar1"), document.getElementById("cmBar2"), document.getElementById("cmBar3")];
  var barSets = {
    usa: [78, 56, 88], showroom: [64, 72, 58], rent: [72, 84, 66],
    carservice: [58, 82, 66], legal: [70, 60, 92], edu: [86, 68, 74], cont: [90, 76, 62]
  };
  var currentProduct = "usa";
  function selectProduct(key) {
    currentProduct = key;
    var card = document.getElementById("product-" + key);
    if (!card) return;
    cmName.textContent = card.querySelector(".pen").textContent;
    cmSector.textContent = card.querySelector(".par").textContent;
    cmDesc.textContent = card.querySelector(".pdesc").textContent;
    var bars = barSets[key] || [70, 60, 80];
    cmBars.forEach(function (b, i) { b.style.width = bars[i] + "%"; });
    consoleBtns.forEach(function (btn) {
      var on = btn.getAttribute("data-console") === key;
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
  }
  var cycleTimer = null;
  function startCycle() {
    if (reduced || cycleTimer) return;
    cycleTimer = setInterval(function () {
      var idx = consoleBtns.findIndex(function (b) { return b.getAttribute("data-console") === currentProduct; });
      selectProduct(consoleBtns[(idx + 1) % consoleBtns.length].getAttribute("data-console"));
    }, 3600);
  }
  function stopCycle() { if (cycleTimer) { clearInterval(cycleTimer); cycleTimer = null; } }
  consoleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      stopCycle();
      selectProduct(btn.getAttribute("data-console"));
    });
  });
  consoleEl.addEventListener("mouseenter", stopCycle);
  consoleEl.addEventListener("mouseleave", startCycle);
  consoleEl.addEventListener("focusin", stopCycle);
  startCycle();

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    btn.addEventListener("click", function () {
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
    });
  });

  /* ---------- i18n ---------- */
  var EN = {
    skip: "Skip to content",
    navAbout: "About Us", navServices: "Services", navProducts: "Our Products",
    navSectors: "Sectors", navProcess: "How We Work", navFaq: "FAQ", navContact: "Contact Us",
    menuLabel: "Menu",
    drawerBrandSub: "Digital Solutions",
    drawerProducts: "The AutoFlow Product Family",
    heroKicker: "AutoFlow Digital Solutions — Sultanate of Oman",
    heroTitle: 'We turn your business into <span class="text-gradient">smart systems</span> that work for you',
    heroSub: "An integrated digital solutions company with a family of seven specialized software products, building whatever you need from scratch: software, SaaS platforms, AI automation, and a brand identity worthy of your ambition.",
    slogan1: "Automate.", slogan2: "Connect.", slogan3: "Simplify.",
    ctaExplore: "Explore our products", ctaStart: "Start your project",
    ctaWhatsApp: "Chat with us on WhatsApp",
    hp1: "Seven specialized systems, ready now", hp2: "Fully Arabic & English",
    hp3: "From idea to launch and support",
    mockBadge: "Smart automation 24/7", consoleSide: "Product family",
    statusAvailable: "Available",
    cmRow1: "New requests", cmRow2: "Customer follow-up", cmRow3: "Operations completed",
    cmChat: 'Your customer requests organized in one place, and your team follows them up <b>clearly</b> through to the sale.',
    chipTitle: "WhatsApp Business", chipDesc: "Organized contact & follow-up, no message lost",
    mq1: "Software Development", mq2: "Cloud Systems & SaaS", mq3: "AI & Automation",
    mq4: "WhatsApp Business Solutions", mq5: "Website Design & Development",
    mq6: "E-Commerce Stores", mq7: "Integrations", mq8: "UI/UX Design",
    mq9: "Brand Identity & Logos", mq10: "Advertising & Print Design",
    aboutEyebrow: "About Us",
    aboutCardTitle: "One identity, a complete family",
    aboutCardDesc: "Seven specialized systems on the same proven core with a consistent identity — each sector with its own independent system.",
    aboutTitle: "A software company building systems that live and grow with your business",
    aboutDesc: "AutoFlow Digital Solutions is an Omani company bringing software development, design and automation together under one roof. We do not sell you a ready-made template; we understand how you work and build around it a system that saves your team's time and brings you closer to your customer.",
    ap1t: "Ready products or custom solutions",
    ap1d: "Start with one of the seven family systems, or let us build your own on the same core.",
    ap2t: "Design & identity as strong as the engineering",
    ap2d: "Beautiful, easy interfaces in Arabic and English, and a complete brand identity.",
    ap3t: "A partner after launch, not just before it",
    ap3d: "Team training, follow-up and continuous development as your business grows.",
    navCeo: "CEO Message",
    ceoTitle: "Message from the CEO", ceoName: "Mohamed Abdelmahmoud Al-Jamri", ceoRole: "Chief Executive Officer",
    ceoP1: "AutoFlow did not begin as just an idea for starting a software company. It began with a vision: technology should be a true partner in business success, not an added burden on it.",
    ceoP2: "I saw how companies waste a great deal of time and effort on manual procedures and repetitive processes, while smart digital solutions can make them faster, more efficient and more accurate. That is where our vision came from: to develop practical technology solutions that help business owners simplify their operations, manage their resources better, and focus on growth and success.",
    ceoP3: "At AutoFlow, we believe every sector has its own challenges and needs. So we build digital systems and products that start from real problems and offer solutions that can be applied and developed — from managing showrooms, schools, law firms and workshops to service platforms and integrated business solutions.",
    ceoP4: "Our ambition is to make technology easier and more effective, and to build long-term partnerships with our clients, based on trust, innovation and tangible results.",
    ceoP5: "AutoFlow is not just software systems. It is a technology partner that helps develop today’s business and create tomorrow’s opportunities.",
    servicesEyebrow: "Our Services",
    servicesTitle: "Ten services covering your full digital journey",
    servicesSub: "From your brand identity and your first customer, to closing the deal, following it up and growing your business — everything you need under one roof.",
    serviceCta: "Request this service",
    s1t: "Custom Software & Systems Development",
    s1d: "Systems designed around the way you work — not around ready-made templates that dictate how you should.",
    s2t: "Cloud Systems & SaaS Platforms",
    s2d: "Multi-user, multi-branch, multi-tenant platforms that are secure and available to your team from anywhere.",
    s3t: "AI & Automation",
    s3d: "Smart assistants that reply, follow up and handle repetitive tasks, handing over to your team when needed.",
    s4t: "WhatsApp Business Solutions",
    s4d: "An organized contact channel for your business: conversation management and customer follow-up with no message lost.",
    s5t: "Website Design & Development",
    s5d: "Fast, responsive company websites in Arabic and English, designed to turn visitors into customers.",
    s6t: "E-Commerce Store Design",
    s6d: "Stores and digital showrooms that showcase your products and receive orders and bookings around the clock.",
    s7t: "Integrations Between Systems",
    s7d: "We connect your existing systems together: payments, accounting, CRM and APIs.",
    s8t: "UI/UX Design",
    s8d: "Beautiful, easy interfaces and user experience in Arabic and English, on every screen.",
    s9t: "Brand Identity & Logo Building",
    s9d: "A distinctive logo and a complete identity with colors, fonts and a usage guide worthy of your ambition.",
    s10t: "Advertising & Print Design",
    s10d: "Posts, campaigns, brochures, business cards and marketing materials that catch the eye and sell.",
    brandEyebrow: "Featured Service",
    brandTitle: "Brand identity & design, from the idea to the last post",
    brandDesc: "Your brand is the first thing your customer sees and the last thing they forget. We build you a complete, consistent identity through five considered stages — not a logo detached from the rest of your presence.",
    b1t: "Discovery & strategy", b1d: "We understand your business, audience and competitors, and define your brand's personality and message.",
    b2t: "Logo & visual direction", b2d: "Considered logo concepts with colors and fonts that reflect your sector and ambition.",
    b3t: "Brand guide", b3d: "Clear rules for colors, fonts and usage, with light and dark versions.",
    b4t: "Applications & print", b4d: "Cards, brochures, company profiles, packaging and consistent digital interfaces.",
    b5t: "Launch & marketing", b5d: "Posts and ad campaigns with one identity everywhere your customer sees you.",
    brandCta: "Request your brand identity",
    productsEyebrow: "Our Products",
    productsTitle: "The Seven AutoFlow Products",
    productsSub: "Ready, specialized systems for every sector, with one identity and a proven core. Visit a system directly, or request a demo and we will show you how it fits your business.",
    visitSystem: "Visit the system", requestDemo: "Explore the system",
    pUsaAr: "Imported American Car Showrooms",
    pUsaDesc: "From the American auction to your showroom door: track cars, shipping and costs, with ready price quotes for your customers and a public digital showroom.",
    pUsaF1: "Auctions, shipping & car tracking", pUsaF2: "Import calculator & PDF quotes", pUsaF3: "Public digital showroom & customer tracking",
    pShowAr: "Car Showroom Management & Sales",
    pShowDesc: "Management and sales for local car showrooms: inventory, bookings, installments and customer follow-up, with a public showroom showcasing your cars.",
    pShowF1: "Inventory & available cars", pShowF2: "Sales, bookings & installments", pShowF3: "Digital showroom & customer follow-up",
    pRentAr: "Car Rental Offices",
    pRentDesc: "Fleet, bookings, contracts, handover and return, invoices, fines and maintenance in one system for car rental offices.",
    pRentF1: "Fleet & bookings", pRentF2: "Contracts, handover & return", pRentF3: "Invoices, fines & maintenance",
    pCarAr: "Car Services & Maintenance Centers",
    pCarDesc: "An integrated solution for car washes, workshops, or a company combining both: bookings, work orders, invoices, inventory and spare parts.",
    pCarF1: "Bookings & work orders", pCarF2: "Invoices, customers & vehicles", pCarF3: "Inventory, spare parts & branches",
    pLegalAr: "Digital Solutions for Law Firms",
    pLegalDesc: "A system for law firms organizing cases, hearings, clients, documents, tasks and invoices — so no appointment or file is ever lost.",
    pLegalF1: "Cases, hearings & appointments", pLegalF2: "Clients, documents & tasks", pLegalF3: "Invoices & legal follow-up",
    pEduAr: "Schools & Educational Institutions",
    pEduDesc: "A management system for schools and educational institutions bringing students, teachers, classes, attendance, grades and fees together in one place.",
    pEduF1: "Students, teachers & classes", pEduF2: "Attendance, grades & schedules", pEduF3: "Fees & administrative operations",
    pContAr: "Contracting & Equipment",
    pContDesc: "An ERP platform for contracting companies and heavy-equipment rental and operation: projects, contracts, costs, equipment, warehouses, procurement and finance.",
    pContF1: "Projects, contracts & costs", pContF2: "Heavy equipment & its operation", pContF3: "Warehouses, procurement & finance",
    pCtaTitle: "Your sector is not here?",
    pCtaDesc: "We build your own system on the same proven AutoFlow core, or tailor one of the family products to fit your business exactly.",
    pCtaBtn: "Talk to us about your project",
    sectorsEyebrow: "Sectors We Serve",
    sectorsTitle: "Solutions that understand your sector, not generic systems",
    sectorsSub: "Every sector has its own language, operations and challenges. Our products and services are built around those details, not on top of them.",
    sec1t: "Car Showrooms & Import", sec1d: "Auctions, shipping, sales, digital showrooms and customer tracking.",
    sec2t: "Car Maintenance & Services", sec2d: "Washes, workshops and care centers with bookings, work orders and invoices.",
    sec3t: "Education & Schools", sec3d: "Students, teachers, attendance, grades and fees in one system.",
    sec4t: "Law Firms", sec4d: "Cases, hearings, documents and tasks where nothing gets lost.",
    sec5t: "Contracting & Equipment", sec5d: "Projects, contracts, costs, heavy equipment, warehouses and finance.",
    sec6t: "Services & E-Commerce", sec6d: "Online stores and service businesses receiving orders around the clock.",
    sec7t: "Startups & Small Businesses", sec7d: "Identity, website and a system that starts small and grows with you step by step.",
    sec8t: "Service Entities & Institutions", sec8d: "Internal systems, integrations and automation that cut manual procedures.",
    whyEyebrow: "Why Choose AutoFlow?",
    whyTitle: "A technology partner who understands your business, not just a software vendor",
    w1t: "A proven product family", w1d: "Seven specialized systems already working — start from them instead of from zero, and do not pay the price of experimentation.",
    w2t: "Designed for our market", w2d: "We understand how businesses in Oman and the Gulf operate, and build around that in Arabic and English.",
    w3t: "Everything under one roof", w3d: "Identity, design, development, automation and support from one team, with no running between vendors.",
    w4t: "Grows with you", w4d: "We start with what you actually need today, and add features step by step as your business grows.",
    valueTitle: "How do our solutions cut your costs and raise your efficiency?",
    valueDesc: "Every repetitive manual task is time paid for twice: once to do it, and once to fix its mistakes. The right automation gives that time back to your team to sell and serve your customer instead of chasing them through spreadsheets and messages.",
    v1t: "Less time on repetitive tasks", v1d: "Replies, follow-ups and quotes are handled automatically, and your team focuses on selling and serving.",
    v2t: "Fewer errors, follow-up that never gets lost", v2d: "Every request, appointment and conversation is recorded and followed up — no customer forgotten, no appointment missed.",
    v3t: "Decisions based on data", v3d: "Live dashboards and reports showing your sales and operations instead of guesswork.",
    v4t: "Growth without inflating your team", v4d: "The same team serves more customers, because the system carries the routine burden.",
    processEyebrow: "How We Work",
    processTitle: "From idea to launch in five steps",
    pr1t: "We understand your business", pr1d: "A discovery session where we hear your goals and challenges, and pinpoint where technology makes a real difference.",
    pr2t: "We design the solution", pr2d: "We shape the user experience and identity, so you see your product before we write a single line of code.",
    pr3t: "We build in phases", pr3d: "Gradual development with regular demos where you see the progress and steer it as we go.",
    pr4t: "We test & launch", pr4d: "Thorough testing on phone, tablet and desktop, then deployment and team training.",
    pr5t: "We support & develop", pr5d: "Follow-up after launch and continuous feature development as your business grows.",
    ctaTitle: "Have an idea, or a system that needs upgrading?",
    ctaDesc: "Start with a free consultation: we hear your need and propose the best fit — a ready family product or a custom system — with a clear plan and practical steps.",
    faqEyebrow: "FAQ", faqTitle: "Questions we hear often",
    q1: "How do I start? Can I see a demo before deciding?",
    a1: "Absolutely. Choose “Request a demo” on any product or fill in the contact form, and we will show you the system live and explain how it is tailored to your business before any commitment.",
    q2: "How long will my project take?",
    a2: "It depends on the size of the project, but we work in phases: you start with the core version you actually need as soon as possible — faster still if you launch from a family product — then we add features step by step with regular demos.",
    q3: "Can you upgrade my existing system instead of rebuilding it?",
    a3: "Yes. We start by reviewing your current system, upgrade what can be upgraded, and connect it to other systems through integrations. We only rebuild when necessary, after explaining the reasons to you.",
    q4: "Do your solutions work in Arabic and English?",
    a4: "Fully: bilingual interfaces in both RTL and LTR, light and dark modes, and a responsive experience across phone, tablet and desktop — exactly as you see on this website.",
    q5: "Does your service include design and brand identity?",
    a5: "Yes, we offer an integrated brand identity and design service: logos and identities, print and marketing materials, website and app interfaces, and advertising design.",
    q6: "What happens after launch?",
    a6: "We do not disappear after launch: we train your team, follow up on performance, and develop features step by step as your business grows.",
    contactTitle: "Ready to grow your business?",
    contactDesc: "Tell us what you need — a new system, a demo of one of our products, WhatsApp automation, or a brand identity — and we will reply with a clear plan and practical steps.",
    contactCta: "Start the chat on WhatsApp", contactEmail: "Email us", contactFollow: "Follow us",contactLoc: "Sultanate of Oman",
    formTitle: "Request a free consultation",
    formName: "Name", formNamePh: "Your name or company name",
    formPhone: "Phone number", formPhonePh: "+968 ...",
    formService: "Type of service needed",
    optGroupServices: "Services", optGroupProducts: "Product demo",
    optSoftware: "Custom software & systems development",
    optSaas: "Cloud systems & SaaS platforms",
    optAi: "AI & automation",
    optWhatsApp: "WhatsApp Business solutions",
    optWebsite: "Website design & development",
    optStore: "E-commerce store design",
    optIntegration: "Integrations between systems",
    optUiux: "UI/UX design",
    optDesign: "Brand identity & logo building",
    optAds: "Advertising & print design",
    optUsa: "AutoFlow USA — Imported American cars",
    optShowroom: "AutoFlow Showroom — Car showrooms",
    optRent: "AutoFlow Rent — Car rental offices",
    optCarService: "AutoFlow Car Service (Next) — Car services",
    optLegal: "AutoFlow Legal — Law firms",
    optEdu: "AutoFlow Edu — Education",
    optCont: "AutoFlow Cont — Contracting & equipment",
    optOther: "Something else",
    formMsg: "Project details", formMsgPh: "Tell us briefly about your project or need…",
    formSend: "Send via WhatsApp",
    formNote: "WhatsApp will open with your message organized and ready to send to our team.",
    footerSlogan: "Automate. Connect. Simplify. — AutoFlow Digital Solutions: software, SaaS platforms, automation and brand identities, with a specialized product family from the Sultanate of Oman.",
    footerNavTitle: "Website", footerProductsTitle: "Our Products", footerServicesTitle: "Our Services",
    footerQuickLinks: "Quick links", footerAiTitle: "Responsible AI", footerAiNote: "Our AI solutions are built with human review: outputs are drafts reviewed and approved by your team before use, never approved automatically.",
    footerBy: "Developed by"
  };

  var lang = root.getAttribute("lang") === "en" ? "en" : "ar";
  var langBtns = document.querySelectorAll(".lang-pill [data-af-lang]");
  var textEls, htmlEls, phEls, labelEls, AR = {}, AR_PH = {}, AR_LABEL = {};

  function collect() {
    textEls = document.querySelectorAll("[data-i18n]");
    htmlEls = document.querySelectorAll("[data-i18n-html]");
    phEls = document.querySelectorAll("[data-i18n-ph]");
    labelEls = document.querySelectorAll("[data-i18n-label]");
    textEls.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (AR[k] === undefined) AR[k] = el.textContent;
    });
    htmlEls.forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (AR[k] === undefined) AR[k] = el.innerHTML;
    });
    phEls.forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (AR_PH[k] === undefined) AR_PH[k] = el.getAttribute("placeholder") || "";
    });
    labelEls.forEach(function (el) {
      var k = el.getAttribute("data-i18n-label");
      if (AR_LABEL[k] === undefined) AR_LABEL[k] = el.getAttribute("label") || "";
    });
  }
  collect();

  function syncLabels() {
    var dark = root.getAttribute("data-theme") === "dark";
    var themeLabel = lang === "ar" ? (dark ? "الوضع النهاري" : "الوضع الليلي")
                                   : (dark ? "Light mode" : "Dark mode");
    themeBtn.setAttribute("aria-label", themeLabel);
    themeBtn.setAttribute("title", themeLabel);
    var pill = document.querySelector(".lang-pill");
    if (pill) pill.setAttribute("aria-label", lang === "ar" ? "اللغة" : "Language");
    menuBtn.setAttribute("aria-label", lang === "ar" ? "القائمة" : "Menu");
    drawerClose.setAttribute("aria-label", lang === "ar" ? "إغلاق القائمة" : "Close menu");
    toTop.setAttribute("aria-label", lang === "ar" ? "العودة إلى الأعلى" : "Back to top");
    langBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-af-lang") === lang ? "true" : "false");
    });
  }

  function applyLang(next, save) {
    lang = next;
    var dict = lang === "en" ? EN : AR;
    textEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    htmlEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    phEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n-ph");
      var val = lang === "en" ? EN[key] : AR_PH[key];
      if (val !== undefined) el.setAttribute("placeholder", val);
    });
    labelEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n-label");
      var val = lang === "en" ? EN[key] : AR_LABEL[key];
      if (val !== undefined) el.setAttribute("label", val);
    });
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.title = lang === "ar"
      ? "AutoFlow Digital Solutions | أوتوفلو للحلول الرقمية — برمجيات وأتمتة ومنصات SaaS"
      : "AutoFlow Digital Solutions | Software, SaaS, AI Automation & Brand Identity";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", lang === "ar"
      ? "AutoFlow Digital Solutions — أوتوفلو للحلول الرقمية: تطوير برمجيات وأنظمة مخصصة، منصات SaaS سحابية، ذكاء اصطناعي وأتمتة، حلول WhatsApp Business، مواقع ومتاجر إلكترونية، وهوية بصرية. عائلة من ستة منتجات متخصصة للسيارات والتعليم والقانون والمقاولات من سلطنة عُمان."
      : "AutoFlow Digital Solutions: custom software development, cloud SaaS platforms, AI and automation, WhatsApp Business solutions, websites, e-commerce stores and brand identity — with a family of seven specialized products for automotive, education, legal and contracting, from the Sultanate of Oman.");
    selectProduct(currentProduct);
    if (save) store.set("af-lang", lang);
    syncLabels();
  }

  langBtns.forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-af-lang"), true); });
  });
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
  if (lang === "en") applyLang("en", false); else syncLabels();
  applyTheme(root.getAttribute("data-theme") || "light", false);

  /* ---------- Contact form -> WhatsApp ---------- */
  var form = document.getElementById("contactForm");
  var serviceSelect = document.getElementById("fService");
  document.querySelectorAll("[data-service-link]").forEach(function (a) {
    a.addEventListener("click", function () {
      serviceSelect.value = a.getAttribute("data-service-link");
    });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("fName").value.trim();
    var phone = document.getElementById("fPhone").value.trim();
    var msg = document.getElementById("fMsg").value.trim();
    var serviceText = serviceSelect.options[serviceSelect.selectedIndex].textContent.trim();
    var lines = lang === "ar"
      ? ["السلام عليكم، أتواصل معكم من موقع AutoFlow Digital Solutions."]
      : ["Hello, I am contacting you from the AutoFlow Digital Solutions website."];
    if (name) lines.push((lang === "ar" ? "الاسم: " : "Name: ") + name);
    if (phone) lines.push((lang === "ar" ? "رقم التواصل: " : "Phone: ") + phone);
    lines.push((lang === "ar" ? "نوع الخدمة: " : "Service type: ") + serviceText);
    if (msg) lines.push((lang === "ar" ? "تفاصيل المشروع: " : "Project details: ") + msg);
    if (window.AutoFlowMeasure) {
      window.AutoFlowMeasure.track("lead_form_submit");
      var utm = window.AutoFlowMeasure.utm();
      if (utm.utm_campaign) lines.push("[" + utm.utm_campaign + (utm.utm_source ? " / " + utm.utm_source : "") + "]");
    }
    window.open("https://wa.me/96897238047?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });
})();
