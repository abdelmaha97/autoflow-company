#!/usr/bin/env python3
"""Generate the seven AutoFlow system landing pages into systems/*.html.

Source of truth for landing copy. Re-run after editing:
    python3 tools/build-landings.py

Guardrails (Mohamed 2026-12-30 evening): seven public systems in the
canonical order USA / Showroom / Rent / Car Service (Next) / Legal / Edu /
Cont (no Market; Rent is public again — Reels publishing stays deferred).
The old car-service system is cancelled outright:
AutoFlow Car Service (Next) at autoflow-car-service-next-production.up.railway.app is the sole
destination for car-service; /systems/car-service is its landing page.
no prices, no WhatsApp-AI-live claims, no Mohamed face/persona,
Arabic first with full English, IBM Plex, blue/white.
"""
import html
import re
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "systems")

SYSTEMS = [
    {
        "slug": "usa",
        "icons": ['calc', 'ship', 'store', 'users'],
        "name": "AutoFlow USA",
        "demo": "https://autoflow-web-production-772c86d8.up.railway.app",
        "sector_ar": "معارض استيراد السيارات الأمريكية",
        "sector_en": "US-import car showrooms",
        "hook_ar": "لسّا تحسب تكلفة الاستيراد في Excel وتتابع الشحنات في الدفاتر؟",
        "hook_en": "Still calculating import costs in Excel and tracking shipments in notebooks?",
        "desc_ar": "من الشراء والشحن حتى البيع: تكلفة الاستيراد، عروض الأسعار، ومتابعة العملاء والسيارات في نظام واحد بالعربية.",
        "desc_en": "From purchase and shipping to sale: import costs, price quotes, and customer and vehicle tracking in one Arabic-first system.",
        "benefits": [
            ("حاسبة تكلفة الاستيراد", "Import-cost calculator",
             "احسب التكلفة الكاملة للسيارة من المزاد حتى باب المعرض، وأصدر عرض سعر PDF واضح للعميل.",
             "Calculate the full landed cost from auction to your showroom door, and issue a clear PDF quote for the customer."),
            ("تتبّع السيارات والشحن", "Vehicle & shipping tracking",
             "كل سيارة وحالتها ومرحلة شحنها في مكان واحد، بدل ملفات متناثرة ومحادثات ضائعة.",
             "Every vehicle, its status and shipping stage in one place, instead of scattered files and lost chats."),
            ("معرض رقمي عام", "Public digital showroom",
             "صفحة معرض رقمية لسياراتك يتصفحها العميل مباشرة، مرتبطة بمخزونك الحقيقي.",
             "A digital showroom page customers can browse directly, connected to your real inventory."),
            ("متابعة العملاء والطلبات", "Customer & lead tracking",
             "طلبات العملاء ومتابعاتهم منظمة بمراحل واضحة حتى إتمام البيع.",
             "Customer requests and follow-ups organized in clear stages through to the sale."),
        ],
    },
    {
        "slug": "showroom",
        "icons": ['car', 'store', 'receipt', 'users'],
        "name": "AutoFlow Showroom",
        "demo": "https://autoflow-showroom-production.up.railway.app",
        "sector_ar": "معارض السيارات العامة",
        "sector_en": "Car showrooms",
        "hook_ar": "مخزونك وعملاؤك وعروضك موزعة بين الدفاتر والملفات؟",
        "hook_en": "Is your inventory, customer list and quoting scattered across notebooks and files?",
        "desc_ar": "معرض رقمي ومخزون وعملاء وعروض أسعار في نظام واحد، بدل الدفاتر والملفات المتناثرة.",
        "desc_en": "A digital showroom, inventory, customers and quotes in one system, instead of notebooks and scattered files.",
        "benefits": [
            ("مخزون منظم", "Organized inventory",
             "سياراتك بمواصفاتها وصورها وحالتها محدثة في مكان واحد يعرفه فريقك كله.",
             "Your cars with specs, photos and status kept up to date in one place your whole team can see."),
            ("معرض رقمي للعملاء", "Customer-facing digital showroom",
             "رابط واحد يتصفح منه العميل سياراتك المتاحة بدل إرسال الصور يدويًا كل مرة.",
             "One link where customers browse your available cars, instead of sending photos manually every time."),
            ("عروض أسعار وفواتير", "Quotes & invoices",
             "عروض وفواتير مرتبة بالعربية والإنجليزية جاهزة للطباعة أو الإرسال PDF.",
             "Tidy quotes and invoices in Arabic and English, ready to print or send as PDF."),
            ("متابعة العملاء", "Customer follow-up",
             "من سأل عن أي سيارة، ومن يحتاج متابعة اليوم — دون الاعتماد على الذاكرة.",
             "Who asked about which car, and who needs a follow-up today — without relying on memory."),
        ],
    },
    {
        "slug": "rent",
        "icons": ['car', 'calendar', 'key', 'receipt'],
        "name": "AutoFlow Rent",
        "demo": "https://autoflow-rent-production.up.railway.app",
        "sector_ar": "مكاتب تأجير السيارات",
        "sector_en": "Car Rental Offices",
        "hook_ar": "حجوزات وعقود وأسطول في جداول لا تتكلم مع بعضها؟",
        "hook_en": "Bookings, contracts and fleet in spreadsheets that don't talk to each other?",
        "desc_ar": "الأسطول والحجوزات والعقود والتسليم والاستلام والفواتير والمخالفات والصيانة في نظام واحد.",
        "desc_en": "Fleet, bookings, contracts, handover and return, invoices, fines and maintenance in one system.",
        "benefits": [
            ("الأسطول والحجوزات", "Fleet & bookings",
             "كل سيارة وحالتها وتوفرها وحجوزاتها في مكان واحد، فلا حجز مزدوج ولا سيارة ضائعة.",
             "Every car, its status, availability and bookings in one place — no double bookings, no lost cars."),
            ("العقود والتسليم والاستلام", "Contracts, handover & return",
             "عقد واضح وتسليم واستلام موثقان بحالة السيارة، من الاستلام حتى الإرجاع.",
             "A clear contract with documented handover and return of the car's condition, start to finish."),
            ("الفواتير والمخالفات", "Invoices & fines",
             "فواتير مرتبة ومخالفات مرتبطة بالعقد والعميل، دون مطاردة في الدفاتر.",
             "Tidy invoices and fines linked to the contract and customer, without chasing notebooks."),
            ("الصيانة الدورية", "Periodic maintenance",
             "مواعيد صيانة مجدولة للأسطول قبل أن تتعطل سيارة أثناء تأجيرها.",
             "Scheduled fleet maintenance before a car breaks down mid-rental."),
        ],
    },
    {
        "slug": "car-service",
        "icons": ['sliders', 'calendar', 'receipt', 'building'],
        "name": "AutoFlow Car Service (Next)",
        "demo": "https://autoflow-car-service-next-production.up.railway.app/",
        "sector_ar": "مغاسل السيارات والورش",
        "sector_en": "Car washes & workshops",
        "hook_ar": "الحجوزات والاستقبال والفواتير ومتابعة الصيانة كلّ في دفتر؟",
        "hook_en": "Bookings, reception, invoices and maintenance follow-up each in a different notebook?",
        "desc_ar": "نظام واحد للمغسلة أو الورشة أو الاثنين معًا: حجز واستقبال وفواتير ومتابعة صيانة، بفروع متعددة وبيانات موحّدة.",
        "desc_en": "One system for a wash, a workshop, or both together: bookings, reception, invoices and maintenance follow-up, multi-branch with unified data.",
        "benefits": [
            ("ثلاثة أوضاع تشغيل", "Three operating modes",
             "مغسلة فقط، ورشة فقط، أو القسمان معًا — ببيانات عميل وسيارة وزيارة موحّدة.",
             "Wash only, workshop only, or both departments — with unified customer, vehicle and visit data."),
            ("حجز واستقبال", "Booking & reception",
             "حجوزات منظمة واستقبال سريع يعرف تاريخ السيارة وزياراتها السابقة.",
             "Organized bookings and fast reception that knows the car's history and previous visits."),
            ("فواتير ومتابعة صيانة", "Invoices & maintenance follow-up",
             "فواتير واضحة وتذكير بمواعيد الصيانة الدورية بدل نسيانها.",
             "Clear invoices and periodic-maintenance reminders instead of forgetting them."),
            ("فروع متعددة", "Multi-branch",
             "كل فرع يعمل باستقلال، والإدارة ترى الصورة كاملة من مكان واحد.",
             "Each branch operates independently while management sees the full picture in one place."),
        ],
    },
    {
        "slug": "legal",
        "icons": ['doc', 'calendar', 'list', 'shield'],
        "name": "AutoFlow Legal",
        "demo": "https://autoflow-legal-production.up.railway.app",
        "sector_ar": "مكاتب المحاماة",
        "sector_en": "Law firms",
        "hook_ar": "القضايا والمواعيد والمستندات موزعة بين الملفات والمحادثات؟",
        "hook_en": "Cases, appointments and documents scattered across files and chats?",
        "desc_ar": "قضايا ومواعيد ومستندات بسرّية تامة في نظام واحد — تنظيم لعمل المكتب، دون أي استشارة قانونية آلية.",
        "desc_en": "Cases, appointments and documents with full confidentiality in one system — organizing the firm's work, with no automated legal advice.",
        "benefits": [
            ("ملفات القضايا", "Case files",
             "كل قضية بمراحلها وجلساتها وملاحظاتها مرتبة في ملف واحد.",
             "Every case with its stages, hearings and notes organized in a single file."),
            ("المواعيد والجلسات", "Appointments & hearings",
             "تقويم واضح للجلسات والمواعيد حتى لا يفوت المكتب أي التزام.",
             "A clear calendar of hearings and appointments so the firm never misses a commitment."),
            ("المستندات", "Documents",
             "مستندات كل قضية مرتبطة بملفها، بصلاحيات وصول محددة.",
             "Each case's documents attached to its file, with defined access permissions."),
            ("سرّية تامة", "Full confidentiality",
             "بيانات العميل لا تظهر إلا لمن له صلاحية، وبعزل كامل بين المكاتب.",
             "Client data is visible only to those authorized, with complete isolation between firms."),
        ],
    },
    {
        "slug": "edu",
        "icons": ['graduation-cap', 'wallet', 'calendar', 'shield'],
        "name": "AutoFlow Edu",
        "demo": "https://autoflow-edu-production.up.railway.app",
        "sector_ar": "المدارس والمعاهد ومراكز التدريب",
        "sector_en": "Schools, institutes & training centers",
        "hook_ar": "الطلاب والرسوم والحضور وتواصل أولياء الأمور في جداول منفصلة؟",
        "hook_en": "Students, fees, attendance and parent communication in separate spreadsheets?",
        "desc_ar": "طلاب ورسوم وحضور وتواصل أولياء أمور بخصوصية صارمة، في نظام واحد بالعربية.",
        "desc_en": "Students, fees, attendance and parent communication with strict privacy, in one Arabic-first system.",
        "benefits": [
            ("ملفات الطلاب", "Student records",
             "بيانات الطالب ومرحلته وملفه كاملًا في مكان واحد آمن.",
             "Student data, level and full record in one secure place."),
            ("الرسوم والمدفوعات", "Fees & payments",
             "رسوم كل طالب وما دُفع وما تبقّى، بتقارير واضحة للإدارة.",
             "Each student's fees, what was paid and what remains, with clear reports for management."),
            ("الحضور والغياب", "Attendance",
             "تسجيل حضور يومي سريع ومتابعة غياب دون أوراق متراكمة.",
             "Fast daily attendance recording and absence tracking without piles of paper."),
            ("خصوصية صارمة", "Strict privacy",
             "بيانات الطالب الخاصة لا تصل إلا لولي أمر موثّق، وبصلاحيات محددة لكل دور.",
             "A student's private data reaches only a verified parent, with defined permissions per role."),
        ],
    },
    {
        "slug": "cont",
        "icons": ['chart', 'wrench', 'key', 'clock'],
        "name": "AutoFlow Cont",
        "demo": "https://autoflow-cont-production.up.railway.app",
        "sector_ar": "المقاولات والمعدات والشاحنات",
        "sector_en": "Contracting, equipment & trucks",
        "hook_ar": "المشاريع والمعدات والتأجير والتكاليف في جداول لا تتكلم مع بعضها؟",
        "hook_en": "Projects, equipment, rentals and costs in spreadsheets that don't talk to each other?",
        "desc_ar": "مشاريع ومعدات وشاحنات وتأجير وصيانة وتكاليف مرتبطة في نظام واحد، لا جداول منفصلة.",
        "desc_en": "Projects, equipment, trucks, rentals, maintenance and linked costs in one system, not separate spreadsheets.",
        "benefits": [
            ("المشاريع وتكاليفها", "Projects & their costs",
             "كل مشروع بتكاليفه المرتبطة به أولًا بأول، لتعرف ربحيته الحقيقية.",
             "Each project with its costs posted as they happen, so you know its true profitability."),
            ("المعدات والشاحنات", "Equipment & trucks",
             "سجل تشغيل لكل معدة وشاحنة: أين تعمل، وكم ساعة، وبأي حالة.",
             "An operation log for every machine and truck: where it works, how many hours, and in what condition."),
            ("التأجير والحجوزات", "Rentals & bookings",
             "حجوزات تأجير منظمة تتحول إلى فواتير مسودة للمراجعة والاعتماد.",
             "Organized rental bookings that become draft invoices for review and approval."),
            ("الصيانة الدورية", "Periodic maintenance",
             "مواعيد صيانة مجدولة للمعدات والشاحنات قبل أن تتعطل في موقع العمل.",
             "Scheduled maintenance for equipment and trucks before they break down on site."),
        ],
    },
]

# Icons come from central @autoflow/icons (vendored paths) — no local copies.
def _central_icon_paths():
    src = open(os.path.join(ROOT, "vendor", "autoflow-icons", "dist", "paths.js"),
               encoding="utf-8").read()
    return dict(re.findall(r'^\s*"?([a-z-]+)"?: "([^"]+)",', src, re.M))

ICON_PATHS = _central_icon_paths()

def icon(name, size=24):
    return (f'<svg class="af-ico" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" '
            f'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" '
            f'stroke-linejoin="round" aria-hidden="true"><path d="{ICON_PATHS[name]}"/></svg>')

# Central BrandLogo artwork + LangPill/ThemeButton markup (static rendering
# of @autoflow/ui components; CSS/logos served by server.js from vendor/).
# ONE logo img only (Mohamed 2026-12-30: repeated logo + menu pushed off
# the edge). Central BrandLogo classes/artwork; landing.js swaps the single
# img's src between light/dark and full/mark (<400px) artwork — no pair of
# imgs relying on CSS show/hide, so the logo can never render twice.
LOGO = ('<img class="af-logo af-logo-full af-site-logo-full" src="/assets/shared/logo-full-on-light.webp" '
        'alt="AutoFlow Digital Solutions" width="133" height="40" '
        'data-logo-light="/assets/shared/logo-full-on-light.webp" '
        'data-logo-dark="/assets/shared/logo-full-on-dark.webp" '
        'data-logo-mark-light="/assets/shared/logo-mark-on-light.webp" '
        'data-logo-mark-dark="/assets/shared/logo-mark-on-dark.webp" />')
# Exact @autoflow/ui/vanilla langPillHTML markup (data-af-lang wiring).
LANG_PILL = ('<span class="lang-pill" role="group" aria-label="اللغة">'
             f'<span class="lang-globe" aria-hidden="true">{icon("globe", 16)}</span>'
             '<button type="button" data-af-lang="en" lang="en" aria-pressed="false">EN</button>'
             '<button type="button" data-af-lang="ar" lang="ar" aria-pressed="true">عربي</button></span>')
THEME_BTN = ('<button type="button" class="hdr-icon-btn theme-btn" id="themeBtn" '
             'aria-label="الوضع الليلي" title="الوضع الليلي">'
             f'<span class="th-moon">{icon("moon", 18)}</span>'
             f'<span class="th-sun">{icon("sun", 18)}</span></button>')
# Central .af-menu-btn as the LAST header child (inline-end edge, RTL/LTR),
# outside the actions cluster: the 7-link header
# hides inline links below 1100px in favour of it (ui.css 0.2.5).
MENU_BTN = ('<button type="button" class="af-menu-btn" id="menuBtn" aria-label="القائمة" '
            'aria-expanded="false" aria-controls="landingDrawer">'
            f'{icon("menu", 20)}<span data-ar="القائمة" data-en="Menu">القائمة</span></button>')

# Shared UI strings: (arabic, english)
UI = {
    "home": ("الرئيسية", "Home"),
    "try_demo": ("جرّب الـDemo الآن", "Try the demo now"),
    "whatsapp": ("راسلنا واتساب", "Message us on WhatsApp"),
    "interest": ("سجّل اهتمامك", "Register your interest"),
    "demo_note": ("الـDemo بيانات تجريبية موسومة DEMO للتجربة فقط — ليست بيانات عملاء حقيقيين.",
                  "The demo uses sample data labelled DEMO for trying the system — not real customer data."),
    "benefits_title": ("ماذا يدير لك النظام؟", "What does the system run for you?"),
    "steps_title": ("كيف تبدأ؟", "How do you start?"),
    "step1_t": ("جرّب الـDemo", "Try the demo"),
    "step1_p": ("افتح النظام ببيانات تجريبية وتجوّل فيه بنفسك، بالعربية أو الإنجليزية.",
                "Open the system with sample data and explore it yourself, in Arabic or English."),
    "step2_t": ("راسلنا أو سجّل اهتمامك", "Message us or register interest"),
    "step2_p": ("أخبرنا بطبيعة نشاطك وعدد فروعك، وسنرد عليك بخطوات عملية واضحة.",
                "Tell us about your business and branches, and we will reply with clear practical steps."),
    "step3_t": ("عرض سريع على مقاسك", "A quick tailored walkthrough"),
    "step3_p": ("نريك الأجزاء المناسبة لعملك في عرض قصير، دون أي التزام.",
                "We show you the parts that fit your work in a short walkthrough, with no commitment."),
    "form_title": ("سجّل اهتمامك بالنظام", "Register your interest"),
    "form_desc": ("نموذج قصير. لا يُرسل أي شيء تلقائيًا ولا يُحفظ في الموقع: عند الضغط على الإرسال سيفتح واتساب (أو بريدك) برسالة جاهزة، وأنت من يرسلها بنفسك.",
                  "A short form. Nothing is sent automatically and nothing is stored on this site: pressing send opens WhatsApp (or your email) with a ready message, and you send it yourself."),
    "f_name": ("الاسم", "Name"),
    "f_name_ph": ("اسمك أو اسم شركتك", "Your name or company"),
    "f_phone": ("رقم التواصل (واتساب)", "Contact number (WhatsApp)"),
    "f_business": ("طبيعة النشاط وعدد الفروع (اختياري)", "Business type & branches (optional)"),
    "f_business_ph": ("مثال: معرض سيارات — فرعان", "e.g. Car showroom — 2 branches"),
    "f_note": ("ما أكثر ما يضايقك حاليًا؟ (اختياري)", "What is your biggest current pain? (optional)"),
    "consent": ("أوافق على أن يتواصل معي فريق AutoFlow بخصوص هذا النظام عبر الرقم الذي أدخلته.",
                "I agree that the AutoFlow team may contact me about this system on the number I entered."),
    "send_wa": ("إرسال عبر واتساب", "Send via WhatsApp"),
    "send_email": ("إرسال عبر البريد", "Send via email"),
    "form_note": ("لن تصلك رسائل تسويقية دون موافقتك، ويمكنك طلب إيقاف التواصل في أي وقت.",
                  "No marketing messages without your consent, and you can ask us to stop contacting you at any time."),
    "form_error": ("من فضلك أدخل الاسم ورقم التواصل ووافق على التواصل حتى نتمكن من الرد عليك.",
                   "Please enter your name and contact number and agree to be contacted so we can reply."),
    "form_done": ("فتحنا لك واتساب/البريد برسالة جاهزة — راجعها واضغط إرسال بنفسك لإتمام الطلب.",
                  "We opened WhatsApp/email with a ready message — review it and press send yourself to complete your request."),
    "others_title": ("أنظمة AutoFlow الأخرى", "Other AutoFlow systems"),
    "others_desc": ("عائلة من سبعة أنظمة قطاعية متخصصة، بهوية واحدة ونواة مجربة.",
                    "A family of seven specialized sector systems, with one identity and a proven core."),
    "footer_tag": ("أوتوفلو للحلول الرقمية — أنظمة قطاعية عُمانية بالعربية أولاً. Automate. Connect. Simplify.",
                   "AutoFlow Digital Solutions — Omani sector systems, Arabic first. Automate. Connect. Simplify."),
    "oman": ("سلطنة عُمان", "Sultanate of Oman"),
    "developed_by": ("تم التطوير بواسطة", "Developed by"),
}


def esc(text):
    return html.escape(text, quote=True)


def t(key):
    ar, en = UI[key]
    return f'data-ar="{esc(ar)}" data-en="{esc(en)}">{esc(ar)}<'


def render(system):
    slug = system["slug"]
    nav = "\n".join(
        f'          <a href="/systems/{s["slug"]}"'
        + (' aria-current="page"' if s["slug"] == slug else "")
        + f'>{esc(s["name"].replace("AutoFlow ", ""))}</a>'
        for s in SYSTEMS
    )
    benefits = "\n".join(
        f"""          <article class="benefit">
            <div class="icon-badge">{icon(system["icons"][i])}</div>
            <h3 data-ar="{esc(b[0])}" data-en="{esc(b[1])}">{esc(b[0])}</h3>
            <p data-ar="{esc(b[2])}" data-en="{esc(b[3])}">{esc(b[2])}</p>
          </article>"""
        for i, b in enumerate(system["benefits"])
    )
    others = "\n".join(
        f"""          <a class="other" href="/systems/{s['slug']}">
            <strong>{esc(s['name'])}</strong>
            <span data-ar="{esc(s['sector_ar'])}" data-en="{esc(s['sector_en'])}">{esc(s['sector_ar'])}</span>
          </a>"""
        for s in SYSTEMS if s["slug"] != slug
    )
    title_ar = f"{system['name']} | {system['sector_ar']} — AutoFlow"
    title_en = f"{system['name']} | {system['sector_en']} — AutoFlow"
    return f"""<!doctype html>
<html lang="ar" dir="rtl" data-theme="light">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#0a2a6b" />
    <meta name="description" content="{esc(system['desc_ar'])}" />
    <meta name="autoflow-system" content="{slug}" />
    <meta name="autoflow-system-name" content="{esc(system['name'])}" />
    <link rel="canonical" href="https://autoflow-company-production.up.railway.app/systems/{slug}" />
    <meta property="og:title" content="{esc(title_ar)}" />
    <meta property="og:description" content="{esc(system['desc_ar'])}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://autoflow-company-production.up.railway.app/systems/{slug}" />
    <meta property="og:locale" content="ar_OM" />
    <meta property="og:locale:alternate" content="en_US" />
    <title data-ar="{esc(title_ar)}" data-en="{esc(title_en)}">{esc(title_ar)}</title>
    <script>/* @autoflow/config LOCALE_BOOT_SCRIPT (exact): default Arabic + light, never OS */
      (function(){{try{{var d=document.documentElement,t=null,l=null;try{{t=localStorage.getItem("af-theme")||localStorage.getItem("autoflow-theme")||localStorage.getItem("theme");l=localStorage.getItem("af-lang")||localStorage.getItem("autoflow-lang")||localStorage.getItem("lang")}}catch(e){{}}if(t!=="dark"&&t!=="light")t="light";if(l!=="en"&&l!=="ar")l="ar";d.setAttribute("data-theme",t);d.style.colorScheme=t;d.setAttribute("lang",l);d.setAttribute("dir",l==="ar"?"rtl":"ltr")}}catch(e){{}}}})();
    </script>
    <link rel="icon" type="image/webp" href="/assets/shared/logo-mark-on-light.webp" />
    <link rel="stylesheet" href="/assets/shared/fonts.css" />
    <!-- Central @autoflow/* 0.2.5 CSS served by server.js from vendor/ (no local copies) -->
    <link rel="stylesheet" href="/assets/shared/tokens.css" />
    <link rel="stylesheet" href="/assets/shared/ui.css" />
    <link rel="stylesheet" href="/assets/landing.css" />
  </head>
  <body>
    <header class="af-site-top">
      <div class="af-lp-wrap af-site-top-in">
        <a class="af-site-logo" href="/" aria-label="AutoFlow Digital Solutions">{LOGO}</a>
        <nav class="af-site-links" aria-label="AutoFlow systems">
          <a href="/" {t("home")}/a>
{nav}
        </nav>
        <div class="af-site-top-actions">{LANG_PILL}{THEME_BTN}</div>{MENU_BTN}
      </div>
    </header>
    <script>/* One-logo artwork before first paint (theme set by boot script). */(function(){{var i=document.querySelector('.af-site-logo img[data-logo-light]');if(!i)return;var d=document.documentElement.getAttribute('data-theme')==='dark',m=window.innerWidth<400;i.src=m?(d?i.getAttribute('data-logo-mark-dark'):i.getAttribute('data-logo-mark-light')):(d?i.getAttribute('data-logo-dark'):i.getAttribute('data-logo-light'));if(m){{i.className='af-logo af-logo-mark af-site-logo-mark';i.width=40;i.height=40}}}})();</script>
    <!-- Central @autoflow/ui drawer (af-drawer-backdrop/af-drawer-end/
         af-modal-head/af-drawer-body); only the nav links are content. -->
    <div class="af-drawer-backdrop" id="landingDrawer" hidden>
      <aside class="af-drawer af-drawer-end" role="dialog" aria-modal="true" aria-label="القائمة">
        <div class="af-modal-head"><h2 class="af-modal-title">{esc(system['name'])}</h2><button type="button" class="af-icon-btn" id="drawerClose" aria-label="إغلاق القائمة">{icon("x", 18)}</button></div>
        <div class="af-drawer-body">
          <nav class="menu-nav" aria-label="AutoFlow systems">
            <a href="/" {t("home")}/a>
{nav}
          </nav>
        </div>
      </aside>
    </div>

    <main>
      <div class="af-hero bg-hero pattern-bg">
        <div class="af-hero-in af-hero-in-single"><div class="af-hero-copy">
          <span class="eyebrow">{esc(system['name'])}</span>
          <h1 data-ar="{esc(system['hook_ar'])}" data-en="{esc(system['hook_en'])}">{esc(system['hook_ar'])}</h1>
          <p class="hook" data-ar="{esc(system['desc_ar'])}" data-en="{esc(system['desc_en'])}">{esc(system['desc_ar'])}</p>
          <p class="audience" data-ar="{esc(system['sector_ar'])} — سلطنة عُمان" data-en="{esc(system['sector_en'])} — Sultanate of Oman">{esc(system['sector_ar'])} — سلطنة عُمان</p>
          <div class="af-hero-cta">
            <a class="af-lp-btn af-lp-btn-primary" href="{system['demo']}" target="_blank" rel="noopener" data-event="demo_click" data-system="{slug}" {t("try_demo")}/a>
            <a class="af-lp-btn af-lp-btn-outline" href="https://wa.me/96897238047" target="_blank" rel="noopener" data-wa="default" data-event="whatsapp_click" data-system="{slug}" {t("whatsapp")}/a>
            <a class="af-lp-btn af-lp-btn-outline" href="#interest" {t("interest")}/a>
          </div>
          <p class="demo-note" {t("demo_note")}/p>
        </div></div>
      </div>

      <section>
        <div class="af-lp-wrap">
          <div class="section-head">
            <h2 {t("benefits_title")}/h2>
          </div>
          <div class="benefits">
{benefits}
          </div>
        </div>
      </section>

      <section style="padding-top:0">
        <div class="af-lp-wrap">
          <div class="section-head">
            <h2 {t("steps_title")}/h2>
          </div>
          <div class="steps">
            <article class="step"><h3 {t("step1_t")}/h3><p {t("step1_p")}/p></article>
            <article class="step"><h3 {t("step2_t")}/h3><p {t("step2_p")}/p></article>
            <article class="step"><h3 {t("step3_t")}/h3><p {t("step3_p")}/p></article>
          </div>
        </div>
      </section>

      <section id="interest" style="padding-top:0">
        <div class="af-lp-wrap">
          <div class="lead">
            <h2 {t("form_title")}/h2>
            <p class="desc" {t("form_desc")}/p>
            <form id="leadForm" novalidate>
              <div class="form-grid">
                <div class="af-field">
                  <label class="af-label" for="leadName" {t("f_name")}/label>
                  <input class="af-input" id="leadName" name="name" type="text" autocomplete="name" required
                         data-ar-ph="{esc(UI['f_name_ph'][0])}" data-en-ph="{esc(UI['f_name_ph'][1])}"
                         placeholder="{esc(UI['f_name_ph'][0])}" />
                </div>
                <div class="af-field">
                  <label class="af-label" for="leadPhone" {t("f_phone")}/label>
                  <input class="af-input" id="leadPhone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required placeholder="+968 ..." />
                </div>
                <div class="af-field af-field-full">
                  <label class="af-label" for="leadBusiness" {t("f_business")}/label>
                  <input class="af-input" id="leadBusiness" name="business" type="text"
                         data-ar-ph="{esc(UI['f_business_ph'][0])}" data-en-ph="{esc(UI['f_business_ph'][1])}"
                         placeholder="{esc(UI['f_business_ph'][0])}" />
                </div>
                <div class="af-field af-field-full">
                  <label class="af-label" for="leadNote" {t("f_note")}/label>
                  <textarea class="af-input af-textarea" id="leadNote" name="note"></textarea>
                </div>
              </div>
              <label class="consent">
                <input id="leadConsent" type="checkbox" required />
                <span {t("consent")}/span>
              </label>
              <p class="form-error" id="leadError" role="alert" {t("form_error")}/p>
              <div class="form-actions">
                <button class="af-lp-btn af-lp-btn-primary" type="submit" {t("send_wa")}/button>
                <button class="af-lp-btn af-lp-btn-outline" type="button" id="leadEmailBtn" {t("send_email")}/button>
              </div>
              <p class="form-note" {t("form_note")}/p>
              <p class="form-done" id="leadDone" {t("form_done")}/p>
            </form>
          </div>
        </div>
      </section>

      <section style="padding-top:0">
        <div class="af-lp-wrap">
          <div class="section-head">
            <h2 {t("others_title")}/h2>
            <p {t("others_desc")}/p>
          </div>
          <div class="others">
{others}
          </div>
        </div>
      </section>
    </main>

    <footer class="af-site-foot">
      <div class="af-lp-wrap">
        <div>
          <strong>AutoFlow Digital Solutions</strong>
          <span {t("oman")}/span>
        </div>
        <div>
          <a class="phone" href="tel:+96897238047">+968 9723 8047</a>
          <a href="https://wa.me/96897238047" target="_blank" rel="noopener" data-wa="default" data-event="whatsapp_click" data-system="{slug}">WhatsApp</a>
          <a href="mailto:info@autoflowdigital.com">info@autoflowdigital.com</a>
          <a href="https://www.instagram.com/autoflow.digitalsolutions" target="_blank" rel="noopener">Instagram</a>
          <a href="https://www.facebook.com/AutoFlowDigitalSolutions" target="_blank" rel="noopener">Facebook</a>
          <a href="https://www.linkedin.com/company/autoflow-digital-solutions/" target="_blank" rel="noopener">LinkedIn</a>
        </div>
        <p {t("footer_tag")}/p>
      </div>
      <div class="af-foot-bottom"><span>AutoFlow Digital Solutions | <span data-year></span> · <span {t("developed_by")}/span> <a href="/">AutoFlow</a></span></div>
    </footer>

    <script src="/assets/measurement.js" defer></script>
    <script src="/assets/landing.js" defer></script>
  </body>
</html>
"""


def main():
    os.makedirs(OUT, exist_ok=True)
    for system in SYSTEMS:
        path = os.path.join(OUT, system["slug"] + ".html")
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(render(system))
        print("wrote", path)


if __name__ == "__main__":
    main()
