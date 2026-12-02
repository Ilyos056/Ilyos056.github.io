/* ============================================================
   Ilyosjon Lutfiyev — portfolio
   i18n (uz/en/ru), tema, mobil menyu, scroll reveal
   ============================================================ */

/* ---------- i18n ---------- */
const I18N = {
  uz: {
    "skip": "Asosiy qismga o'tish",
    "nav.work": "Ishlar",
    "nav.services": "Xizmatlar",
    "nav.about": "Haqimda",
    "nav.certs": "Sertifikatlar",
    "nav.contact": "Aloqa",
    "hero.status": "Yangi loyihalar uchun ochiqman",
    "hero.title": "Biznes uchun saytlar, tizimlar va botlar <em>yarataman.</em>",
    "hero.lead": "Men Ilyosjon — fullstack dasturchiman. Mijozlar uchun jonli veb-saytlar, CRM/ERP tizimlari va Telegram botlarni g'oyadan to ishga tushirishgacha o'zim olib boraman.",
    "cta.telegram": "Telegramda yozish",
    "cta.work": "Ishlarni ko'rish",
    "facts.based": "Joylashuv",
    "facts.basedV": "Toshkent, O'zbekiston",
    "facts.focus": "Yo'nalish",
    "facts.focusV": "Fullstack · Web",
    "facts.edu": "Ta'lim",
    "facts.live": "Jonli loyihalar",
    "facts.liveV": "3 ta sayt",
    "work.title": "Tanlangan ishlar",
    "work.sub": "Hozir ishlab turgan, real foydalanuvchilarga xizmat qilayotgan saytlar.",
    "w1.desc": "O'zbekiston bo'ylab premium sayohatlar tashkil qiluvchi turoperator uchun sayt: turlar katalogi, yo'nalishlar, galereya, ko'p tillilik, valyuta tanlash va admin panel orqali boshqariladigan kontent.",
    "w2.desc": "Profnastil sexlari uchun boshqaruv tizimi (ERP/CRM/POS) landing sahifasi — interaktiv hisoblagich va 3 tilli versiya.",
    "w3.desc": "Metall tom materiallari dileri uchun katalog va onlayn buyurtma: savat, admin panel, Telegram'ga buyurtma xabarlari.",
    "tag.client": "Mijoz loyihasi",
    "work.other": "Boshqa loyihalar",
    "badge.wip": "ishlanmoqda",
    "r1.desc": "Sanoat uskunalari, ijara va xizmatlar uchun B2B marketplace — e'lonlar, admin panel, to'lovlar.",
    "r2.desc": "O'quv markazi uchun CRM + ERP: guruhlar, davomat, to'lovlar, hisobotlar.",
    "r3.desc": "Klinika uchun tibbiy yozuvlar tizimi — Pearson BTEC Level 3 bitiruv loyihasi.",
    "r4.desc": "Ofis kirishi uchun yuzni tanish va salomlashish tizimi.",
    "r5.desc": "O'yinchilar reytingini boshqaruvchi SPA — AI bashoratchi, radar diagramma, FUT kartalar.",
    "r6.desc": "Talabalar uchun kun rejalashtiruvchi PWA va uning Android versiyasi.",
    "r7.desc": "Davomatni avtomatik yurituvchi Telegram bot.",
    "work.more": "Barcha repozitoriylar GitHub'da →",
    "services.title": "Nima qila olaman",
    "services.sub": "Dizayndan serverga joylashgacha — bitta odam bilan ishlaysiz.",
    "s1.title": "Veb-saytlar",
    "s1.desc": "Landing, korporativ sayt va katalog — tez yuklanadigan, mobilga mos, SEO tayyor.",
    "s2.title": "Biznes tizimlari",
    "s2.desc": "CRM, ERP va admin panellar: buyurtmalar, mijozlar, ombor va hisobotlar bir joyda.",
    "s3.title": "Telegram botlar",
    "s3.desc": "Buyurtma, davomat va bildirishnoma botlari — saytingiz yoki tizimingiz bilan bog'langan.",
    "s4.title": "Backend va API",
    "s4.desc": "Java/Spring Boot yoki Node.js'da API, ma'lumotlar bazasi, to'lov va integratsiyalar.",
    "about.title": "Haqimda",
    "about.p1": "Men <strong>PDP University</strong> talabasiman va <strong>Pearson BTEC Level 3 Full Stack Development</strong> dasturini tamomlaganman.",
    "about.p2": "Backend'da Java/Spring Boot va Node.js, frontend'da React va Next.js bilan ishlayman. Eng yoqtiradigan ishim — biznesning real muammosini oddiy va ishonchli dasturga aylantirish.",
    "tl.now": "hozir",
    "tl.done": "tamomlangan",
    "tl.btec": "Full Stack Development · bitiruv loyihasi CareTrack Clinic",
    "stack.data": "Ma'lumotlar",
    "stack.other": "Boshqa",
    "certs.title": "Sertifikatlar",
    "certs.sub": "Hackathonlar va kurslar. Kattaroq ko'rish uchun bosing.",
    "certs.hack": "Hackathon",
    "certs.course": "Kurs",
    "c1.meta": "Digital.uz · IT Park · Noyabr 2026",
    "c2.meta": "Paynet · Certificate of Achievement",
    "c3.meta": "NASA · Galactic Problem Solver · Oktabr 2025",
    "c4.meta": "42.uz · May 2026",
    "contact.title": "Loyihangiz bormi? Keling, gaplashamiz.",
    "contact.lead": "Odatda bir kun ichida javob beraman. Eng tezkor yo'l — Telegram.",
    "contact.cv": "CV",
    "footer.top": "Yuqoriga ↑",
  },
  en: {
    "skip": "Skip to content",
    "nav.work": "Work",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.certs": "Certificates",
    "nav.contact": "Contact",
    "hero.status": "Available for new projects",
    "hero.title": "I build websites, systems and bots <em>for businesses.</em>",
    "hero.lead": "I'm Ilyosjon, a fullstack developer. I take live websites, CRM/ERP systems and Telegram bots for clients from idea all the way to launch.",
    "cta.telegram": "Message on Telegram",
    "cta.work": "See my work",
    "facts.based": "Based in",
    "facts.basedV": "Tashkent, Uzbekistan",
    "facts.focus": "Focus",
    "facts.focusV": "Fullstack · Web",
    "facts.edu": "Education",
    "facts.live": "Live projects",
    "facts.liveV": "3 websites",
    "work.title": "Selected work",
    "work.sub": "Sites that are live right now and serving real users.",
    "w1.desc": "Website for a premium inbound tour operator in Uzbekistan: tour catalog, destinations, gallery, multiple languages, currency switcher and content managed through an admin panel.",
    "w2.desc": "Landing page for an ERP/CRM/POS system for roofing-sheet workshops — with an interactive calculator and three languages.",
    "w3.desc": "Catalog and online ordering for a metal roofing dealer: cart, admin panel and order notifications to Telegram.",
    "tag.client": "Client project",
    "work.other": "Other projects",
    "badge.wip": "in progress",
    "r1.desc": "B2B marketplace for industrial equipment, rentals and services — listings, admin panel, payments.",
    "r2.desc": "CRM + ERP for a learning center: groups, attendance, payments, reports.",
    "r3.desc": "Medical records system for a clinic — Pearson BTEC Level 3 final project.",
    "r4.desc": "Face recognition and greeting system for an office entrance.",
    "r5.desc": "SPA for managing player ratings — AI predictor, radar charts, FUT cards.",
    "r6.desc": "Daily planner PWA for students, plus its Android version.",
    "r7.desc": "Telegram bot that keeps attendance automatically.",
    "work.more": "All repositories on GitHub →",
    "services.title": "What I do",
    "services.sub": "From design to deployment — you work with one person.",
    "s1.title": "Websites",
    "s1.desc": "Landing pages, company sites and catalogs — fast, mobile-friendly and SEO-ready.",
    "s2.title": "Business systems",
    "s2.desc": "CRM, ERP and admin panels: orders, customers, stock and reports in one place.",
    "s3.title": "Telegram bots",
    "s3.desc": "Ordering, attendance and notification bots — connected to your website or system.",
    "s4.title": "Backend & APIs",
    "s4.desc": "APIs in Java/Spring Boot or Node.js, databases, payments and integrations.",
    "about.title": "About",
    "about.p1": "I'm a student at <strong>PDP University</strong> and a graduate of the <strong>Pearson BTEC Level 3 Full Stack Development</strong> program.",
    "about.p2": "I work with Java/Spring Boot and Node.js on the backend, React and Next.js on the frontend. What I enjoy most is turning a real business problem into simple, reliable software.",
    "tl.now": "now",
    "tl.done": "completed",
    "tl.btec": "Full Stack Development · final project CareTrack Clinic",
    "stack.data": "Data",
    "stack.other": "Other",
    "certs.title": "Certificates",
    "certs.sub": "Hackathons and courses. Click to enlarge.",
    "certs.hack": "Hackathon",
    "certs.course": "Course",
    "c1.meta": "Digital.uz · IT Park · November 2026",
    "c2.meta": "Paynet · Certificate of Achievement",
    "c3.meta": "NASA · Galactic Problem Solver · October 2025",
    "c4.meta": "42.uz · May 2026",
    "contact.title": "Have a project? Let's talk.",
    "contact.lead": "I usually reply within a day. Telegram is the fastest way.",
    "contact.cv": "CV",
    "footer.top": "Back to top ↑",
  },
  ru: {
    "skip": "Перейти к содержимому",
    "nav.work": "Работы",
    "nav.services": "Услуги",
    "nav.about": "Обо мне",
    "nav.certs": "Сертификаты",
    "nav.contact": "Контакты",
    "hero.status": "Открыт для новых проектов",
    "hero.title": "Создаю сайты, системы и ботов <em>для бизнеса.</em>",
    "hero.lead": "Я Ильёсжон — fullstack-разработчик. Веду сайты, CRM/ERP-системы и Telegram-ботов для клиентов от идеи до запуска.",
    "cta.telegram": "Написать в Telegram",
    "cta.work": "Смотреть работы",
    "facts.based": "Город",
    "facts.basedV": "Ташкент, Узбекистан",
    "facts.focus": "Направление",
    "facts.focusV": "Fullstack · Web",
    "facts.edu": "Образование",
    "facts.live": "Живые проекты",
    "facts.liveV": "3 сайта",
    "work.title": "Избранные работы",
    "work.sub": "Сайты, которые работают прямо сейчас и обслуживают реальных пользователей.",
    "w1.desc": "Сайт премиального туроператора по Узбекистану: каталог туров, направления, галерея, мультиязычность, выбор валюты и контент через админ-панель.",
    "w2.desc": "Лендинг системы управления (ERP/CRM/POS) для цехов профнастила — с интерактивным калькулятором и тремя языками.",
    "w3.desc": "Каталог и онлайн-заказ для дилера металлической кровли: корзина, админ-панель, уведомления о заказах в Telegram.",
    "tag.client": "Клиентский проект",
    "work.other": "Другие проекты",
    "badge.wip": "в работе",
    "r1.desc": "B2B-маркетплейс промышленного оборудования, аренды и услуг — объявления, админ-панель, оплата.",
    "r2.desc": "CRM + ERP для учебного центра: группы, посещаемость, оплаты, отчёты.",
    "r3.desc": "Система медицинских записей для клиники — выпускной проект Pearson BTEC Level 3.",
    "r4.desc": "Распознавание лиц и приветствие на входе в офис.",
    "r5.desc": "SPA для управления рейтингами игроков — AI-прогноз, радарные диаграммы, FUT-карточки.",
    "r6.desc": "PWA-планировщик для студентов и его Android-версия.",
    "r7.desc": "Telegram-бот, автоматически ведущий учёт посещаемости.",
    "work.more": "Все репозитории на GitHub →",
    "services.title": "Чем могу помочь",
    "services.sub": "От дизайна до размещения на сервере — вы работаете с одним человеком.",
    "s1.title": "Сайты",
    "s1.desc": "Лендинги, корпоративные сайты и каталоги — быстрые, адаптивные, готовые к SEO.",
    "s2.title": "Бизнес-системы",
    "s2.desc": "CRM, ERP и админ-панели: заказы, клиенты, склад и отчёты в одном месте.",
    "s3.title": "Telegram-боты",
    "s3.desc": "Боты для заказов, посещаемости и уведомлений — связанные с вашим сайтом или системой.",
    "s4.title": "Backend и API",
    "s4.desc": "API на Java/Spring Boot или Node.js, базы данных, оплата и интеграции.",
    "about.title": "Обо мне",
    "about.p1": "Я студент <strong>PDP University</strong> и выпускник программы <strong>Pearson BTEC Level 3 Full Stack Development</strong>.",
    "about.p2": "На бэкенде работаю с Java/Spring Boot и Node.js, на фронтенде — с React и Next.js. Больше всего люблю превращать реальную задачу бизнеса в простую и надёжную программу.",
    "tl.now": "сейчас",
    "tl.done": "завершено",
    "tl.btec": "Full Stack Development · выпускной проект CareTrack Clinic",
    "stack.data": "Данные",
    "stack.other": "Прочее",
    "certs.title": "Сертификаты",
    "certs.sub": "Хакатоны и курсы. Нажмите, чтобы увеличить.",
    "certs.hack": "Хакатон",
    "certs.course": "Курс",
    "c1.meta": "Digital.uz · IT Park · Ноябрь 2026",
    "c2.meta": "Paynet · Certificate of Achievement",
    "c3.meta": "NASA · Galactic Problem Solver · Октябрь 2025",
    "c4.meta": "42.uz · Май 2026",
    "contact.title": "Есть проект? Давайте обсудим.",
    "contact.lead": "Обычно отвечаю в течение дня. Быстрее всего — в Telegram.",
    "contact.cv": "Резюме",
    "footer.top": "Наверх ↑",
  },
};

const LANGS = Object.keys(I18N);
const root = document.documentElement;

function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch (e) {
    return null;
  }
}

/* ---------- API kontenti ----------
   <meta name="api-base"> berilgan bo'lsa, loyihalar va sertifikatlar admin paneldan
   (portfolio-api) olinadi. API ishlamasa, HTML'dagi statik kontent qoladi. */
const API_BASE = (document.querySelector('meta[name="api-base"]')?.content || "").replace(/\/$/, "");
const apiData = { projects: null, certificates: null };

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null && v !== false) node.setAttribute(k, v);
  for (const c of children.flat()) if (c != null && c !== false && c !== "") node.append(c);
  return node;
}

function arrowIcon() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", "M7 17 17 7M8 7h9v9");
  svg.append(path);
  return svg;
}

const pick = (obj, lang) => (obj && (obj[lang] || obj.uz)) || "";
const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch (e) {
    return url;
  }
};
const ext = { target: "_blank", rel: "noopener" };

function caseCard(p, lang) {
  const dict = I18N[lang];
  const img = p.image && el("img", { src: p.image, alt: p.title, width: 1200, height: 541, loading: "lazy" });
  const shot = img && (p.url ? el("a", { class: "case__shot", href: p.url, "aria-label": p.title, ...ext }, img) : el("div", { class: "case__shot" }, img));
  return el(
    "article",
    { class: "case reveal in" },
    shot,
    el(
      "div",
      {},
      el(
        "div",
        { class: "case__top" },
        el("h3", {}, p.title),
        p.url && el("a", { class: "case__url", href: p.url, ...ext }, `${hostOf(p.url)} ↗`)
      ),
      el("p", {}, pick(p.description, lang)),
      el("ul", { class: "tags" }, p.stack.map((s) => el("li", {}, s)), p.is_client && el("li", {}, dict["tag.client"]))
    )
  );
}

function projectRow(p, lang) {
  const badge = pick(p.badge, lang);
  const children = [
    el("span", { class: "row__name" }, p.title, badge && " ", badge && el("small", {}, badge)),
    el("span", { class: "row__desc" }, pick(p.description, lang)),
    el("span", { class: "row__stack" }, p.stack.join(" · ")),
    p.url ? el("span", { class: "row__arrow" }, arrowIcon()) : el("span"),
  ];
  return p.url ? el("a", { class: "row reveal in", href: p.url, ...ext }, children) : el("div", { class: "row reveal in" }, children);
}

function certCard(c, lang) {
  const dict = I18N[lang];
  return el(
    "button",
    { type: "button", class: "cert reveal in", "data-full": c.image || c.thumb },
    el("span", { class: "cert__img" }, el("img", { src: c.thumb || c.image, alt: c.title, loading: "lazy" })),
    el("span", { class: "cert__kind label" }, c.kind === "course" ? dict["certs.course"] : dict["certs.hack"]),
    el("span", { class: "cert__title" }, c.title),
    el("span", { class: "cert__meta" }, pick(c.meta, lang))
  );
}

function renderApiContent(lang) {
  if (apiData.projects) {
    const featured = apiData.projects.filter((p) => p.kind === "featured");
    const others = apiData.projects.filter((p) => p.kind !== "featured");
    document.querySelector(".work").replaceChildren(...featured.map((p) => caseCard(p, lang)));
    document.querySelector(".rows").replaceChildren(...others.map((p) => projectRow(p, lang)));
  }
  if (apiData.certificates) {
    document.querySelector(".certs").replaceChildren(...apiData.certificates.map((c) => certCard(c, lang)));
  }
}

async function loadApiContent() {
  if (!API_BASE) return;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5000);
  try {
    const get = async (path) => {
      const res = await fetch(`${API_BASE}/api/public/${path}`, { signal: ctrl.signal });
      if (!res.ok) throw new Error(res.status);
      return (await res.json()).data;
    };
    const [projects, certificates] = await Promise.all([get("projects"), get("certificates")]);
    // bo'sh javob statik kontentni o'chirib yubormasin
    if (projects.length) apiData.projects = projects;
    if (certificates.length) apiData.certificates = certificates;
    renderApiContent(root.lang);
  } catch (e) {
    /* API ishlamayapti — statik kontent qoladi */
  } finally {
    clearTimeout(timer);
  }
}

function setLang(lang) {
  if (!LANGS.includes(lang)) lang = "uz";
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const v = dict[el.dataset.i18nHtml];
    if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll("[data-lang]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });
  root.lang = lang;
  store("lang", lang);
  renderApiContent(lang);
}

document.querySelectorAll("[data-lang]").forEach((b) => {
  b.addEventListener("click", () => setLang(b.dataset.lang));
});
setLang(store("lang") || "uz");

/* ---------- tema ---------- */
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : darkQuery.matches);

document.getElementById("theme-btn").addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  root.dataset.theme = next;
  store("theme", next);
});

/* ---------- mobil menyu ---------- */
const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menu-btn");

function toggleMenu(open) {
  nav.classList.toggle("is-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", () => toggleMenu(!nav.classList.contains("is-open")));
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});

/* ---------- header chegarasi ---------- */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- scroll reveal ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

/* ---------- sertifikat lightbox ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");

// API'dan qayta chizilgan kartochkalar ham ishlashi uchun delegatsiya
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".cert");
  if (!btn) return;
  lightboxImg.src = btn.dataset.full;
  lightboxImg.alt = btn.querySelector("img")?.alt || "";
  lightbox.showModal();
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target.closest(".lightbox__close")) lightbox.close();
});
lightbox.addEventListener("close", () => lightboxImg.removeAttribute("src"));

loadApiContent();

/* ---------- yil ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- eski PWA service worker'ni o'chirish ---------- */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister()));
  if (window.caches) caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
}
