/* ============================================================
   Ilyosjon Lutfiyev — portfolio
   Preloader, hero intro, i18n (uz/en/ru), terminal, reveal
   ============================================================ */

/* ---------- i18n ---------- */
const I18N = {
  uz: {
    "nav.about": "Haqimda",
    "nav.services": "Xizmatlar",
    "nav.stack": "Stack",
    "nav.projects": "Loyihalar",
    "nav.contact": "Aloqa",
    "hero.badge": "Yangi loyihalar uchun ochiqman",
    "hero.subtitle": "Java/Spring Boot va zamonaviy web texnologiyalar bilan saytlar, Telegram botlar va mobil ilovalar yarataman — g'oyadan to ishga tushirishgacha.",
    "hero.cta1": "Bog'lanish",
    "hero.cta2": "Loyihalarim",
    "hero.hint": 'Terminalga "help" deb yozib ko\'ring →',
    "sec.about": "Men haqimda",
    "sub.about": "Qisqacha tanishuv.",
    "about.p1": "Men Toshkentdagi PDP University talabasiman va fullstack yo'nalishida rivojlanyapman. Pearson BTEC Level 3 Full Stack Development dasturini tamomlaganman — bitiruv loyiham CareTrack Clinic tibbiy tizimi.",
    "about.p2": "Backend'da Java va Spring Boot, frontend'da React bilan ishlayman. UZ Combinator Buildathon kabi hackathonlarda qatnashaman va GitHub'da 24 dan ortiq ochiq loyiham bor.",
    "about.c1": "Toshkent, O'zbekiston",
    "about.gh": "GitHub profilim",
    "sec.services": "Xizmatlar",
    "sub.services": "G'oyadan ishlaydigan mahsulotgacha — to'liq sikl.",
    "s1.title": "Web saytlar",
    "s1.desc": "Landing sahifalar, korporativ saytlar va murakkab web ilovalar. Tez, xavfsiz va SEO uchun optimallashtirilgan.",
    "s2.title": "Telegram botlar",
    "s2.desc": "Buyurtma qabul qilish, davomat va boshqaruv botlari. Java va Python'da — biznesingizni avtomatlashtiraman.",
    "s3.title": "Mobil / PWA ilovalar",
    "s3.desc": "PWA va Android ilovalar — Capacitor bilan web'dan to'g'ridan-to'g'ri APK'gacha. Offline rejim va push bildirishnomalar.",
    "s4.title": "Backend / API",
    "s4.desc": "Spring Boot'da ishonchli API'lar: model, DTO, service, controller, security — to'liq arxitektura va ma'lumotlar bazasi.",
    "sec.stack": "Texnologiyalar",
    "sub.stack": "Har kuni ishlatadigan vositalarim.",
    "sec.projects": "Loyihalar",
    "sub.projects": "Tanlangan ishlarim — jonli saytlar va ochiq kod.",
    "projects.more": "Barchasini GitHub'da ko'rish →",
    "p7.desc": "O'zbekiston bo'ylab hashamatli sayohatlar uchun jonli veb-sayt — turlar, yo'nalishlar va onlayn so'rov. Real mijoz uchun .uz domenida ishlaydi.",
    "p1.desc": "FIFA 24 o'yinchilari reytingini boshqaruvchi React SPA — AI reyting bashoratchisi, radar diagramma va FUT kartalari bilan.",
    "p2.desc": "Tibbiy yozuvlarni boshqarish tizimi (MRMS) — Pearson BTEC Level 3 Full Stack Development bitiruv loyihasi.",
    "p3.desc": "Yuzni tanish, video pleyer va aqlli salomlashish tizimi — ofis kirishi uchun. UZ Combinator Buildathon loyihasi.",
    "p4.desc": "Talabalar uchun PWA kun rejalashtiruvchi: darslar, vazifalar, pomodoro, imtihonlar va statistika.",
    "p5.desc": "Student Planner'ning Android versiyasi — Capacitor yordamida PWA'dan APK'ga qadoqlangan.",
    "p6.desc": "Davomatni avtomatik yurituvchi Telegram bot — Python'da yozilgan.",
    "st1": "GitHub repo",
    "st2": "dasturlash tili",
    "st3": "hackathon ishtiroki",
    "st4": "GitHub obunachi",
    "sec.process": "Ish jarayoni",
    "sub.process": "Qanday ishlayman — oddiy va shaffof.",
    "pr1.title": "Suhbat",
    "pr1.desc": "G'oyangizni tinglayman, maqsad va talablarni aniqlaymiz.",
    "pr2.title": "Reja",
    "pr2.desc": "Texnik yechim, muddat va narxni kelishib olamiz.",
    "pr3.title": "Ishlab chiqish",
    "pr3.desc": "Bosqichma-bosqich kod yozaman, jarayonni doim ko'rsatib boraman.",
    "pr4.title": "Topshirish",
    "pr4.desc": "Loyihani ishga tushiramiz, qo'llab-quvvatlash davom etadi.",
    "contact.title": "Keling, loyihangizni birga quramiz",
    "contact.lead": "Loyihangiz bormi? Yozing — 24 soat ichida javob beraman.",
    "footer.made": "Qahva va kod bilan yaratilgan",
    "about.cv": "CV ko'rish (PDF)",
    "f.all": "Hammasi",
    "sec.journey": "Yo'lim",
    "sub.journey": "Qisqa xronologiya.",
    "t1.title": "PDP University & GitHub",
    "t1.desc": "PDP University'da o'qishni va GitHub'da ochiq kod yo'lini boshladim.",
    "t2.title": "Java backend'ga chuqurlashish",
    "t2.desc": "Spring Boot'da to'liq arxitekturali loyihalar: DemirShop, MaxWay, ClickUp klonlari va Telegram botlar.",
    "t3.title": "Hackathonlar va AI",
    "t3.desc": "UZ Combinator Buildathon'da Face Greeter (yuzni tanish); FIFA 24 Rating Manager'da AI bashoratchi.",
    "t4.title": "Pearson BTEC Level 3",
    "t4.desc": "Full Stack Development dasturini tamomladim — bitiruv loyiha: CareTrack Clinic tibbiy tizimi.",
    "form.name": "Ismingiz",
    "form.contact": "Telegram yoki telefon",
    "form.msg": "Xabaringiz...",
    "form.send": "Yuborish",
    "form.or": "— yoki to'g'ridan-to'g'ri yozing —",
    "form.sent": "✓ Yuborildi! Tez orada javob beraman.",
    "form.err": "Yuborilmadi — Telegram orqali yozing.",
    "form.fallback": "Pochta ilovangiz ochildi — xabarni shu yerdan yuboring.",
    "form.req": "Ism va xabar maydonlari majburiy.",
  },
  en: {
    "nav.about": "About",
    "nav.services": "Services",
    "nav.stack": "Stack",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "hero.badge": "Open to new projects",
    "hero.subtitle": "I build websites, Telegram bots and mobile apps with Java/Spring Boot and modern web technologies — from idea to launch.",
    "hero.cta1": "Get in touch",
    "hero.cta2": "My projects",
    "hero.hint": 'Try typing "help" in the terminal →',
    "sec.about": "About me",
    "sub.about": "A quick introduction.",
    "about.p1": "I'm a student at PDP University in Tashkent, growing as a fullstack developer. I completed the Pearson BTEC Level 3 Full Stack Development programme — my final project was the CareTrack Clinic medical system.",
    "about.p2": "I work with Java and Spring Boot on the backend and React on the frontend. I take part in hackathons like UZ Combinator Buildathon and have 24+ open projects on GitHub.",
    "about.c1": "Tashkent, Uzbekistan",
    "about.gh": "My GitHub profile",
    "sec.services": "Services",
    "sub.services": "From idea to working product — full cycle.",
    "s1.title": "Websites",
    "s1.desc": "Landing pages, corporate sites and complex web apps. Fast, secure and SEO-optimized.",
    "s2.title": "Telegram bots",
    "s2.desc": "Bots for orders, attendance and management. Built in Java and Python — I automate your business.",
    "s3.title": "Mobile / PWA apps",
    "s3.desc": "PWA and Android apps — from web straight to APK with Capacitor. Offline mode and push notifications.",
    "s4.title": "Backend / API",
    "s4.desc": "Reliable APIs in Spring Boot: model, DTO, service, controller, security — full architecture and database design.",
    "sec.stack": "Technologies",
    "sub.stack": "Tools I use every day.",
    "sec.projects": "Projects",
    "sub.projects": "Selected work — live sites and open source.",
    "projects.more": "View all on GitHub →",
    "p7.desc": "Live website for luxury travel across Uzbekistan — tours, destinations and online inquiries. Running in production on a .uz domain for a real client.",
    "p1.desc": "React SPA for managing FIFA 24 player ratings — with AI rating predictor, radar chart and FUT cards.",
    "p2.desc": "Medical Records Management System (MRMS) — Pearson BTEC Level 3 Full Stack Development final project.",
    "p3.desc": "Face recognition, video player and smart greeting system for an office entrance. UZ Combinator Buildathon project.",
    "p4.desc": "PWA day planner for students: lessons, tasks, pomodoro, exams and statistics.",
    "p5.desc": "Android version of Student Planner — packaged from PWA to APK with Capacitor.",
    "p6.desc": "Telegram bot that tracks attendance automatically — written in Python.",
    "st1": "GitHub repos",
    "st2": "programming languages",
    "st3": "hackathons",
    "st4": "GitHub followers",
    "sec.process": "Work process",
    "sub.process": "How I work — simple and transparent.",
    "pr1.title": "Talk",
    "pr1.desc": "I listen to your idea, we define goals and requirements.",
    "pr2.title": "Plan",
    "pr2.desc": "We agree on the technical solution, timeline and price.",
    "pr3.title": "Build",
    "pr3.desc": "I code step by step and keep you in the loop the whole time.",
    "pr4.title": "Launch",
    "pr4.desc": "We ship the project; support continues after launch.",
    "contact.title": "Let's build your project together",
    "contact.lead": "Have a project? Write me — I reply within 24 hours.",
    "footer.made": "Made with coffee and code",
    "about.cv": "View CV (PDF)",
    "f.all": "All",
    "sec.journey": "My journey",
    "sub.journey": "A short timeline.",
    "t1.title": "PDP University & GitHub",
    "t1.desc": "Started studying at PDP University and my open-source journey on GitHub.",
    "t2.title": "Deep dive into Java backend",
    "t2.desc": "Full-architecture Spring Boot projects: DemirShop, MaxWay, ClickUp clones and Telegram bots.",
    "t3.title": "Hackathons & AI",
    "t3.desc": "Face Greeter (face recognition) at UZ Combinator Buildathon; AI predictor in FIFA 24 Rating Manager.",
    "t4.title": "Pearson BTEC Level 3",
    "t4.desc": "Completed the Full Stack Development programme — final project: CareTrack Clinic medical system.",
    "form.name": "Your name",
    "form.contact": "Telegram or phone",
    "form.msg": "Your message...",
    "form.send": "Send",
    "form.or": "— or write me directly —",
    "form.sent": "✓ Sent! I'll reply soon.",
    "form.err": "Failed to send — please write on Telegram.",
    "form.fallback": "Your mail app opened — send the message from there.",
    "form.req": "Name and message are required.",
  },
  ru: {
    "nav.about": "Обо мне",
    "nav.services": "Услуги",
    "nav.stack": "Стек",
    "nav.projects": "Проекты",
    "nav.contact": "Контакты",
    "hero.badge": "Открыт для новых проектов",
    "hero.subtitle": "Создаю сайты, Telegram-боты и мобильные приложения на Java/Spring Boot и современных веб-технологиях — от идеи до запуска.",
    "hero.cta1": "Связаться",
    "hero.cta2": "Мои проекты",
    "hero.hint": 'Напишите "help" в терминале →',
    "sec.about": "Обо мне",
    "sub.about": "Краткое знакомство.",
    "about.p1": "Я студент PDP University в Ташкенте, развиваюсь как fullstack-разработчик. Завершил программу Pearson BTEC Level 3 Full Stack Development — моим выпускным проектом стала медицинская система CareTrack Clinic.",
    "about.p2": "На backend работаю с Java и Spring Boot, на frontend — с React. Участвую в хакатонах, таких как UZ Combinator Buildathon, и имею более 24 открытых проектов на GitHub.",
    "about.c1": "Ташкент, Узбекистан",
    "about.gh": "Мой GitHub",
    "sec.services": "Услуги",
    "sub.services": "От идеи до работающего продукта — полный цикл.",
    "s1.title": "Сайты",
    "s1.desc": "Лендинги, корпоративные сайты и сложные веб-приложения. Быстро, безопасно и с SEO-оптимизацией.",
    "s2.title": "Telegram-боты",
    "s2.desc": "Боты для заказов, посещаемости и управления. На Java и Python — автоматизирую ваш бизнес.",
    "s3.title": "Мобильные / PWA приложения",
    "s3.desc": "PWA и Android-приложения — из веба прямо в APK через Capacitor. Офлайн-режим и push-уведомления.",
    "s4.title": "Backend / API",
    "s4.desc": "Надёжные API на Spring Boot: model, DTO, service, controller, security — полная архитектура и базы данных.",
    "sec.stack": "Технологии",
    "sub.stack": "Инструменты, которые я использую каждый день.",
    "sec.projects": "Проекты",
    "sub.projects": "Избранные работы — живые сайты и открытый код.",
    "projects.more": "Смотреть все на GitHub →",
    "p7.desc": "Действующий сайт для люксовых путешествий по Узбекистану — туры, направления и онлайн-заявки. Работает на домене .uz для реального клиента.",
    "p1.desc": "React SPA для управления рейтингами игроков FIFA 24 — с AI-предсказателем рейтинга, радарной диаграммой и FUT-картами.",
    "p2.desc": "Система управления медицинскими записями (MRMS) — выпускной проект Pearson BTEC Level 3 Full Stack Development.",
    "p3.desc": "Распознавание лиц, видеоплеер и умная система приветствия для входа в офис. Проект UZ Combinator Buildathon.",
    "p4.desc": "PWA-планировщик дня для студентов: занятия, задачи, помодоро, экзамены и статистика.",
    "p5.desc": "Android-версия Student Planner — упакована из PWA в APK с помощью Capacitor.",
    "p6.desc": "Telegram-бот для автоматического учёта посещаемости — написан на Python.",
    "st1": "GitHub репозиториев",
    "st2": "языков программирования",
    "st3": "хакатона",
    "st4": "подписчиков GitHub",
    "sec.process": "Процесс работы",
    "sub.process": "Как я работаю — просто и прозрачно.",
    "pr1.title": "Разговор",
    "pr1.desc": "Слушаю вашу идею, определяем цели и требования.",
    "pr2.title": "План",
    "pr2.desc": "Согласуем техническое решение, сроки и цену.",
    "pr3.title": "Разработка",
    "pr3.desc": "Пишу код поэтапно и постоянно показываю прогресс.",
    "pr4.title": "Запуск",
    "pr4.desc": "Запускаем проект, поддержка продолжается.",
    "contact.title": "Давайте построим ваш проект вместе",
    "contact.lead": "Есть проект? Напишите — отвечу в течение 24 часов.",
    "footer.made": "Сделано на кофе и коде",
    "about.cv": "Открыть CV (PDF)",
    "f.all": "Все",
    "sec.journey": "Мой путь",
    "sub.journey": "Краткая хронология.",
    "t1.title": "PDP University и GitHub",
    "t1.desc": "Начал учёбу в PDP University и путь open-source на GitHub.",
    "t2.title": "Углубление в Java backend",
    "t2.desc": "Spring Boot проекты с полной архитектурой: клоны DemirShop, MaxWay, ClickUp и Telegram-боты.",
    "t3.title": "Хакатоны и AI",
    "t3.desc": "Face Greeter (распознавание лиц) на UZ Combinator Buildathon; AI-предсказатель в FIFA 24 Rating Manager.",
    "t4.title": "Pearson BTEC Level 3",
    "t4.desc": "Завершил программу Full Stack Development — выпускной проект: медицинская система CareTrack Clinic.",
    "form.name": "Ваше имя",
    "form.contact": "Telegram или телефон",
    "form.msg": "Ваше сообщение...",
    "form.send": "Отправить",
    "form.or": "— или напишите напрямую —",
    "form.sent": "✓ Отправлено! Скоро отвечу.",
    "form.err": "Не отправилось — напишите в Telegram.",
    "form.fallback": "Открылось почтовое приложение — отправьте оттуда.",
    "form.req": "Имя и сообщение обязательны.",
  },
};

/* localStorage maxfiy rejimda xato berishi mumkin */
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, val) { try { localStorage.setItem(key, val); } catch {} },
};

let currentLang = storage.get("lang") || "uz";

function setLang(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  storage.set("lang", lang);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const key = el.dataset.i18nPh;
    if (I18N[lang][key]) {
      el.placeholder = I18N[lang][key];
      el.setAttribute("aria-label", I18N[lang][key]);
    }
  });
  document.querySelectorAll("#lang-switcher button").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
}

document.querySelectorAll("#lang-switcher button").forEach((b) => {
  b.addEventListener("click", () => setLang(b.dataset.lang));
});

/* ---------- Hero title: per-letter split ---------- */
(() => {
  const title = document.getElementById("hero-title");
  const fullName = title.textContent.trim();
  /* screen reader'lar ismni butun o'qishi uchun */
  title.setAttribute("aria-label", fullName);
  const words = fullName.split(" ");
  title.textContent = "";
  let i = 0;
  words.forEach((word, w) => {
    const wEl = document.createElement("span");
    wEl.className = "word";
    wEl.setAttribute("aria-hidden", "true");
    [...word].forEach((ch) => {
      const c = document.createElement("span");
      c.className = "ch";
      c.style.setProperty("--i", i++);
      c.textContent = ch;
      wEl.appendChild(c);
    });
    title.appendChild(wEl);
    if (w < words.length - 1) title.appendChild(document.createTextNode(" "));
  });
})();

/* ---------- Preloader ---------- */
(() => {
  const preloader = document.getElementById("preloader");
  const typed = document.getElementById("preloader-typed");
  const text = "ilyos.dev";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function finish() {
    preloader.classList.add("done");
    document.body.classList.remove("lock");
    document.body.classList.add("loaded");
    setTimeout(() => preloader.remove(), 700);
  }

  if (reduced) {
    finish();
    return;
  }

  let i = 0;
  const iv = setInterval(() => {
    typed.textContent = text.slice(0, ++i);
    if (i >= text.length) {
      clearInterval(iv);
      setTimeout(finish, 500);
    }
  }, 90);

  /* safety: never block the page longer than 3s */
  setTimeout(() => {
    if (!document.body.classList.contains("loaded")) finish();
  }, 3000);
})();

/* ---------- Theme (dark/light) ---------- */
const themeToggle = document.getElementById("theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function setTheme(light) {
  document.documentElement.classList.toggle("light", light);
  storage.set("theme", light ? "light" : "dark");
  if (themeMeta) themeMeta.content = light ? "#f5f7fb" : "#050810";
}

themeToggle.addEventListener("click", () =>
  setTheme(!document.documentElement.classList.contains("light"))
);

/* head'dagi inline skript klassni qo'ygan bo'lsa, meta'ni ham moslab olamiz */
if (document.documentElement.classList.contains("light") && themeMeta) {
  themeMeta.content = "#f5f7fb";
}

/* ---------- Hero role rotation ---------- */
const ROLES = {
  uz: ["Fullstack Developer", "Java / Spring Boot dasturchisi", "Telegram bot yaratuvchisi", "Web & Mobile dasturchisi"],
  en: ["Fullstack Developer", "Java / Spring Boot Developer", "Telegram Bot Builder", "Web & Mobile Developer"],
  ru: ["Fullstack-разработчик", "Java / Spring Boot разработчик", "Создатель Telegram-ботов", "Web & Mobile разработчик"],
};
(() => {
  const el = document.getElementById("hero-role-text");
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let role = 0, chr = el.textContent.length, deleting = true;
  function tick() {
    const list = ROLES[currentLang] || ROLES.uz;
    const word = list[role % list.length];
    chr += deleting ? -1 : 1;
    el.textContent = word.slice(0, Math.max(chr, 0));
    let delay = deleting ? 38 : 72;
    if (!deleting && chr >= word.length) { delay = 2400; deleting = true; }
    else if (deleting && chr <= 0) { deleting = false; role++; delay = 380; }
    setTimeout(tick, delay);
  }
  /* preloader va hero kirish animatsiyasidan keyin boshlanadi */
  setTimeout(tick, 4200);
})();

/* ---------- Live GitHub stats ---------- */
(() => {
  fetch("https://api.github.com/users/Ilyos056")
    .then((r) => (r.ok ? r.json() : null))
    .then((u) => {
      if (!u) return;
      [
        [document.getElementById("stat-repos"), u.public_repos],
        [document.getElementById("stat-followers"), u.followers],
      ].forEach(([el, val]) => {
        if (!el || !val) return;
        el.dataset.count = val;
        /* hisoblagich allaqachon ishlagan bo'lsa — to'g'ridan-to'g'ri yangilaymiz */
        if (el.classList.contains("counted")) el.textContent = val;
      });
    })
    .catch(() => {}); /* offline bo'lsa statik raqamlar qoladi */
})();

/* ---------- Project filters ---------- */
(() => {
  const btns = document.querySelectorAll("#project-filters button");
  btns.forEach((btn) =>
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.toggle("active", b === btn));
      const cat = btn.dataset.filter;
      document.querySelectorAll(".project").forEach((p) => {
        const show = cat === "all" || (p.dataset.cat || "").split(" ").includes(cat);
        p.classList.toggle("hidden", !show);
        if (show) p.classList.add("visible"); /* reveal kutib qolmasin */
      });
    })
  );
})();

/* ---------- Contact form ---------- */
/* ⚠️ Telegram'ga to'g'ridan-to'g'ri xabar olish uchun: @BotFather'dan bot
   yarating, token va o'z chat_id'ingizni quyiga yozing. Bo'sh qolsa —
   forma email (mailto) orqali ishlaydi. */
const TG_FORM = { botToken: "", chatId: "" };

(() => {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("cf-status");
  const t = (k) => (I18N[currentLang] && I18N[currentLang][k]) || I18N.uz[k];

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (document.getElementById("cf-hp").value) return; /* spam-bot tuzoq */
    const name = document.getElementById("cf-name").value.trim();
    const contact = document.getElementById("cf-contact").value.trim();
    const msg = document.getElementById("cf-msg").value.trim();
    if (!name || !msg) {
      status.textContent = t("form.req");
      status.className = "cf-status err";
      return;
    }
    const text = `📩 Portfolio'dan yangi xabar\n👤 ${name}\n📞 ${contact || "-"}\n\n${msg}`;

    if (TG_FORM.botToken && TG_FORM.chatId) {
      try {
        const res = await fetch(`https://api.telegram.org/bot${TG_FORM.botToken}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: TG_FORM.chatId, text }),
        });
        if (!res.ok) throw new Error("tg error");
        status.textContent = t("form.sent");
        status.className = "cf-status ok";
        form.reset();
      } catch {
        status.textContent = t("form.err");
        status.className = "cf-status err";
      }
    } else {
      /* token sozlanmagan — email orqali yuborish */
      location.href =
        "mailto:ilyoslutfiyev@gmail.com?subject=" +
        encodeURIComponent("Portfolio: " + name) +
        "&body=" + encodeURIComponent(text);
      status.textContent = t("form.fallback");
      status.className = "cf-status ok";
    }
  });
})();

/* ---------- Header scroll state + progress bar ---------- */
const header = document.getElementById("header");
const progress = document.getElementById("progress");

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 10);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Mobile menu ---------- */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Scroll reveal (staggered) ---------- */
document.querySelectorAll(".reveal").forEach((el) => {
  const siblings = el.parentElement
    ? [...el.parentElement.children].filter((c) => c.classList.contains("reveal"))
    : [el];
  el.style.setProperty("--d", (siblings.indexOf(el) % 6) * 0.08 + "s");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- Cursor spotlight on cards ---------- */
document.querySelectorAll(".glow-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  });
});

/* ---------- Stats counters ---------- */
function animateCount(el) {
  el.classList.add("counted");
  const target = +el.dataset.count;
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animateCount(e.target);
        statsObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll(".stat__num").forEach((el) => statsObserver.observe(el));

/* ---------- Terminal ---------- */
const termOutput = document.getElementById("terminal-output");
const termInput = document.getElementById("terminal-input");
const termBody = document.getElementById("terminal-body");

const PROMPT = "ilyos@portfolio:~$";

function termLine(text, cls = "line--out") {
  const div = document.createElement("div");
  div.className = "line " + cls;
  div.textContent = text;
  termOutput.appendChild(div);
  termBody.scrollTop = termBody.scrollHeight;
  return div;
}

function termCmdLine(cmd) {
  const div = document.createElement("div");
  div.className = "line line--cmd";
  const p = document.createElement("span");
  p.className = "terminal__prompt";
  p.textContent = PROMPT;
  div.appendChild(p);
  div.appendChild(document.createTextNode(" " + cmd));
  termOutput.appendChild(div);
  termBody.scrollTop = termBody.scrollHeight;
}

/* typing animation for the intro */
function typeCommand(cmd, output, done) {
  const div = document.createElement("div");
  div.className = "line line--cmd";
  const p = document.createElement("span");
  p.className = "terminal__prompt";
  p.textContent = PROMPT;
  div.appendChild(p);
  const txt = document.createTextNode(" ");
  div.appendChild(txt);
  termOutput.appendChild(div);

  let i = 0;
  const iv = setInterval(() => {
    txt.textContent = " " + cmd.slice(0, ++i);
    termBody.scrollTop = termBody.scrollHeight;
    if (i >= cmd.length) {
      clearInterval(iv);
      setTimeout(() => {
        output.forEach((o) => termLine(o.text, o.cls));
        done && setTimeout(done, 350);
      }, 250);
    }
  }, 55);
}

const COMMANDS = {
  help: () => [
    { text: "Mavjud buyruqlar / available commands:", cls: "line--out" },
    { text: "  whoami     — kim ekanimni bilish", cls: "line--out" },
    { text: "  stack      — texnologiyalarim", cls: "line--out" },
    { text: "  projects   — loyihalar bo'limiga o'tish", cls: "line--out" },
    { text: "  github     — GitHub profilimni ochish", cls: "line--out" },
    { text: "  cv         — CV'ni ochish (PDF)", cls: "line--out" },
    { text: "  contact    — bog'lanish ma'lumotlari", cls: "line--out" },
    { text: "  snake      — 🐍 ilon o'yini!", cls: "line--out" },
    { text: "  penalty    — ⚽ penalti o'yini!", cls: "line--out" },
    { text: "  theme      — light/dark rejim", cls: "line--out" },
    { text: "  lang       — til (lang uz|en|ru)", cls: "line--out" },
    { text: "  matrix     — yomg'irni kuchaytirish", cls: "line--out" },
    { text: "  clear      — terminalni tozalash", cls: "line--out" },
  ],
  whoami: () => [
    { text: "Ilyosjon Lutfiyev — Fullstack Developer", cls: "line--ok" },
    { text: "PDP University · Toshkent, O'zbekiston 🇺🇿", cls: "line--out" },
  ],
  stack: () => [
    { text: "Java · Spring Boot · Python · React", cls: "line--out" },
    { text: "JavaScript · TypeScript · PWA · Capacitor", cls: "line--out" },
    { text: "PostgreSQL · MySQL · OpenCV · Git", cls: "line--out" },
  ],
  github: () => {
    window.open("https://github.com/Ilyos056", "_blank", "noopener");
    return [{ text: "→ github.com/Ilyos056 ochildi", cls: "line--ok" }];
  },
  contact: () => [
    { text: "telegram : t.me/ilhomjonovich_723", cls: "line--ok" },
    { text: "tel      : +998 70 135 07 23", cls: "line--ok" },
    { text: "tel      : +998 91 557 07 23", cls: "line--ok" },
    { text: "email    : ilyoslutfiyev@gmail.com", cls: "line--ok" },
    { text: "github   : github.com/Ilyos056", cls: "line--ok" },
  ],
  projects: () => {
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
    return [{ text: "→ loyihalar bo'limiga o'tildi", cls: "line--ok" }];
  },
  clear: () => {
    termOutput.innerHTML = "";
    return [];
  },
  sudo: () => [{ text: "Bunga ruxsat yo'q 😄 (permission denied)", cls: "line--out" }],
  cv: () => {
    window.open("cv.html", "_blank", "noopener");
    return [{ text: "→ CV ochildi", cls: "line--ok" }];
  },
  theme: () => {
    setTheme(!document.documentElement.classList.contains("light"));
    return [{ text: "→ rejim almashtirildi", cls: "line--ok" }];
  },
  lang: (args) => {
    const l = (args[0] || "").toLowerCase();
    if (I18N[l]) {
      setLang(l);
      return [{ text: `→ til o'zgartirildi: ${l}`, cls: "line--ok" }];
    }
    return [{ text: "foydalanish: lang uz | en | ru", cls: "line--out" }];
  },
  matrix: () => {
    const c = document.getElementById("matrix-canvas");
    const boosted = c.style.opacity === "0.55";
    c.style.opacity = boosted ? "" : "0.55";
    return [{ text: boosted ? "→ yomg'ir normal holatga qaytdi" : "→ wake up, neo... 🟢", cls: "line--ok" }];
  },
  coffee: () => [{ text: "☕ qahva damlanyapti... kod davom etadi!", cls: "line--ok" }],
  snake: () => startSnake(),
  penalty: () => startPenalty(),
  futbol: () => startPenalty(),
};

/* ---------- Snake o'yini (terminal ichida) ---------- */
let snakeActive = false;
function startSnake() {
  if (snakeActive || penaltyActive) return [{ text: "o'yin allaqachon ketyapti!", cls: "line--out" }];
  snakeActive = true;

  const W = 26, H = 12;
  const wrap = document.createElement("div");
  const pre = document.createElement("pre");
  pre.className = "snake-grid";
  const score = document.createElement("div");
  score.className = "line line--out";
  wrap.appendChild(pre);
  wrap.appendChild(score);
  termOutput.appendChild(wrap);

  let snake = [{ x: 5, y: 6 }];
  let dir = { x: 1, y: 0 };
  let nextDir = dir;
  let food = null;
  let pts = 0;
  let timer;

  function placeFood() {
    do {
      food = { x: (Math.random() * W) | 0, y: (Math.random() * H) | 0 };
    } while (snake.some((s) => s.x === food.x && s.y === food.y));
  }
  placeFood();

  function draw() {
    let out = "";
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (snake.some((s) => s.x === x && s.y === y)) out += "█";
        else if (food.x === x && food.y === y) out += "◆";
        else out += "·";
      }
      out += "\n";
    }
    pre.textContent = out;
    score.textContent = `ochko: ${pts}   (WASD/strelkalar · q — chiqish)`;
    termBody.scrollTop = termBody.scrollHeight;
  }

  function end(msg) {
    clearInterval(timer);
    document.removeEventListener("keydown", onKey, true);
    snakeActive = false;
    termLine(`${msg} yakuniy ochko: ${pts} 🏆`, "line--ok");
    termInput.focus();
  }

  function onKey(e) {
    const k = e.key.toLowerCase();
    if (k === "q" || k === "escape") { e.preventDefault(); end("o'yin to'xtatildi."); return; }
    const map = {
      arrowup: { x: 0, y: -1 }, w: { x: 0, y: -1 },
      arrowdown: { x: 0, y: 1 }, s: { x: 0, y: 1 },
      arrowleft: { x: -1, y: 0 }, a: { x: -1, y: 0 },
      arrowright: { x: 1, y: 0 }, d: { x: 1, y: 0 },
    };
    const d = map[k];
    if (d) {
      e.preventDefault();
      if (d.x !== -dir.x || d.y !== -dir.y) nextDir = d; /* orqaga burilib bo'lmaydi */
    }
  }
  document.addEventListener("keydown", onKey, true);

  timer = setInterval(() => {
    dir = nextDir;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (head.x < 0 || head.x >= W || head.y < 0 || head.y >= H ||
        snake.some((s) => s.x === head.x && s.y === head.y)) {
      draw();
      end("o'yin tugadi!");
      return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) { pts += 10; placeFood(); }
    else snake.pop();
    draw();
  }, 140);

  draw();
  return [{ text: "🐍 Snake boshlandi! WASD yoki strelkalar bilan boshqaring.", cls: "line--ok" }];
}

/* ---------- Penalti o'yini (terminal ichida) ---------- */
let penaltyActive = false;
function startPenalty() {
  if (penaltyActive || snakeActive) return [{ text: "o'yin allaqachon ketyapti!", cls: "line--out" }];
  penaltyActive = true;

  const TOTAL = 5;
  let shot = 0;
  let goals = 0;
  let busy = false;

  const wrap = document.createElement("div");
  const pre = document.createElement("pre");
  pre.className = "penalty-grid";
  const info = document.createElement("div");
  info.className = "line line--out";
  wrap.appendChild(pre);
  wrap.appendChild(info);
  termOutput.appendChild(wrap);

  /* zona: 0 — chap, 1 — o'rta, 2 — o'ng */
  function drawField(ball, keeper, msg) {
    const cell = (z) => {
      const b = ball === z, k = keeper === z;
      if (b && k) return "  🧤⚽  ";
      if (b) return "   ⚽   ";
      if (k) return "   🧤   ";
      return "        ";
    };
    pre.textContent =
      "╔════════╦════════╦════════╗\n" +
      `║${cell(0)}║${cell(1)}║${cell(2)}║\n` +
      "╚════════╩════════╩════════╝\n" +
      (ball === null ? "              ⚽\n" : "\n") +
      "  [A] chap   [S] o'rta   [D] o'ng";
    info.textContent = msg;
    termBody.scrollTop = termBody.scrollHeight;
  }

  function end(finalMsg) {
    document.removeEventListener("keydown", onKey, true);
    penaltyActive = false;
    termLine(finalMsg, "line--ok");
    termInput.focus();
  }

  function finalVerdict() {
    const v =
      goals >= 5 ? "Messi darajasi! 🐐" :
      goals === 4 ? "Zo'r natija! 🔥" :
      goals === 3 ? "Yomon emas! 👏" :
      "Mashq qilish kerak 😅";
    end(`O'yin tugadi: ${goals}/${TOTAL} gol. ${v}`);
  }

  function kick(z) {
    if (busy) return;
    busy = true;
    shot++;
    /* darvozabon tasodifiy tomonga sakraydi */
    const keeper = (Math.random() * 3) | 0;
    const isGoal = keeper !== z;
    if (isGoal) goals++;
    drawField(z, keeper, `${isGoal ? "⚽ GOOOL!" : "🧤 Saqlab qoldi!"}   ${shot}/${TOTAL} · gollar: ${goals}`);
    setTimeout(() => {
      busy = false;
      if (shot >= TOTAL) finalVerdict();
      else drawField(null, 1, `Zarba ${shot + 1}/${TOTAL} — tomonni tanlang (q — chiqish)`);
    }, 1100);
  }

  function onKey(e) {
    const k = e.key.toLowerCase();
    if (k === "q" || k === "escape") {
      e.preventDefault();
      end(`o'yin to'xtatildi. gollar: ${goals}/${shot}`);
      return;
    }
    const map = {
      a: 0, arrowleft: 0, "1": 0,
      s: 1, arrowdown: 1, "2": 1,
      d: 2, arrowright: 2, "3": 2,
    };
    if (k in map) {
      e.preventDefault();
      kick(map[k]);
    }
  }
  document.addEventListener("keydown", onKey, true);

  drawField(null, 1, `Zarba 1/${TOTAL} — tomonni tanlang (q — chiqish)`);
  return [{ text: "⚽ Penalti! 5 ta zarba — A/S/D, strelkalar yoki 1/2/3 bilan tepiing.", cls: "line--ok" }];
}

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  termCmdLine(raw);
  const parts = cmd.split(/\s+/);
  const handler = COMMANDS[parts[0]];
  if (handler) {
    handler(parts.slice(1)).forEach((o) => termLine(o.text, o.cls));
  } else {
    termLine(`buyruq topilmadi: ${cmd}. "help" yozib ko'ring`, "line--out");
  }
  termBody.scrollTop = termBody.scrollHeight;
}

termInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    runCommand(termInput.value);
    termInput.value = "";
  }
});

/* clicking anywhere in the terminal focuses the input */
termBody.addEventListener("click", () => termInput.focus());

/* intro animation: whoami → uptime (starts after preloader) */
setTimeout(() => {
  typeCommand(
    "whoami",
    [
      { text: "Ilyosjon Lutfiyev — Fullstack Developer", cls: "line--ok" },
      { text: "PDP University · web · bots · mobile", cls: "line--out" },
    ],
    () =>
      typeCommand("git stats", [
        { text: "24+ repo · 5+ til · 2+ hackathon", cls: "line--ok" },
      ])
  );
}, 2300);

/* ---------- Matrix rain background ---------- */
(() => {
  const canvas = document.getElementById("matrix-canvas");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canvas || reduced) return;
  const ctx = canvas.getContext("2d");

  const CHARS = "01<>{}[]();$#=/*+ilyosdev";
  const FONT = 15;
  const COL_W = FONT * 1.6;
  let cols = 0;
  let drops = [];
  let speeds = [];

  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    cols = Math.ceil(innerWidth / COL_W);
    drops = Array.from({ length: cols }, () => Math.random() * -(innerHeight / FONT));
    speeds = Array.from({ length: cols }, () => 0.35 + Math.random() * 0.45);
    ctx.fillStyle = "rgba(0,0,0,0)";
  }
  resize();
  window.addEventListener("resize", resize);

  let last = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    if (t - last < 50) return; /* ~20fps — silliq va yengil */
    last = t;

    const light = document.documentElement.classList.contains("light");
    /* iz qoldirib o'chirish (trail effekti) */
    ctx.fillStyle = light ? "rgba(245,247,251,0.18)" : "rgba(5,8,16,0.18)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = FONT + 'px "JetBrains Mono", monospace';
    for (let i = 0; i < cols; i++) {
      const ch = CHARS[(Math.random() * CHARS.length) | 0];
      const y = drops[i] * FONT;
      /* har ustunning bosh belgisi yorqinroq */
      ctx.fillStyle = light ? "rgba(0,140,95,0.75)" : "rgba(0,255,163,0.85)";
      ctx.fillText(ch, i * COL_W, y);
      if (y > canvas.height && Math.random() > 0.972) {
        drops[i] = Math.random() * -8;
        speeds[i] = 0.35 + Math.random() * 0.45;
      }
      drops[i] += speeds[i];
    }
  }
  requestAnimationFrame(frame);
})();

/* ---------- Section background decorations ---------- */
(() => {
  const GLYPHS = ["</>", "{ }", "=>", ";", "#", "$", "( )", "[ ]", "01", "10", "&&", "//"];
  const MARKS = {
    about: "{ }",
    services: "</>",
    stack: "#",
    projects: "[ ]",
    process: "=>",
    contact: ";",
  };

  document.querySelectorAll(".hero, .section, .stats-band").forEach((sec, idx) => {
    const deco = document.createElement("div");
    deco.className = "bg-deco";
    deco.setAttribute("aria-hidden", "true");

    /* bo'limga xos ulkan belgi */
    if (MARKS[sec.id]) {
      const m = document.createElement("span");
      m.className = "bg-deco__mark";
      m.textContent = MARKS[sec.id];
      const right = idx % 2 === 0;
      m.style[right ? "right" : "left"] = "-2%";
      m.style.top = "6%";
      m.style.transform = `rotate(${right ? -8 : 8}deg)`;
      deco.appendChild(m);
    }

    /* yumshoq rangli shar (hero'da blob'lar bor, shar shart emas) */
    if (!sec.classList.contains("hero")) {
      const orb = document.createElement("span");
      orb.className = "bg-deco__orb bg-deco__orb--" + ["a", "b", "c"][idx % 3];
      orb.style[idx % 2 ? "left" : "right"] = "-130px";
      orb.style[idx % 3 ? "bottom" : "top"] = "-110px";
      deco.appendChild(orb);
    }

    /* suzuvchi kod belgilari */
    for (let i = 0; i < 7; i++) {
      const g = document.createElement("span");
      g.className = "bg-deco__glyph";
      g.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      g.style.left = 4 + Math.random() * 90 + "%";
      g.style.top = 6 + Math.random() * 84 + "%";
      g.style.fontSize = 12 + Math.random() * 22 + "px";
      g.style.setProperty("--dur", 10 + Math.random() * 12 + "s");
      g.style.setProperty("--delay", -Math.random() * 12 + "s");
      g.style.setProperty("--rot", Math.random() * 24 - 12 + "deg");
      deco.appendChild(g);
    }

    sec.prepend(deco);
  });
})();

/* ---------- Cursor FX: maxsus kursor + uchqun zarrachalar ---------- */
(() => {
  const fine = window.matchMedia("(pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduced) return;

  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const canvas = document.getElementById("fx-canvas");
  if (!dot || !ring || !canvas) return;
  const ctx = canvas.getContext("2d");

  document.documentElement.classList.add("cursor-on");

  /* --- canvas o'lchami (retina uchun) --- */
  let dpr = 1;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  /* --- holat --- */
  let mx = -100, my = -100;   // sichqoncha
  let rx = -100, ry = -100;   // halqa (kechikib ergashadi)
  let dx = -100, dy = -100;   // nuqta (tez ergashadi)
  let lastX = -100, lastY = -100;
  let shown = false;

  const DARK_COLORS = ["0,255,163", "0,212,255", "124,92,255"];
  const LIGHT_COLORS = ["0,150,100", "0,125,195", "98,70,235"];
  const isLight = () => document.documentElement.classList.contains("light");
  const palette = () => (isLight() ? LIGHT_COLORS : DARK_COLORS);
  const particles = [];
  const MAX_PARTICLES = 110;

  function spawn(x, y, count) {
    for (let i = 0; i < count && particles.length < MAX_PARTICLES; i++) {
      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.9,
        vy: (Math.random() - 0.5) * 0.9 - 0.35,
        size: 1.2 + Math.random() * 2.2,
        life: 1,
        decay: 0.012 + Math.random() * 0.02,
        color: (() => { const c = palette(); return c[(Math.random() * c.length) | 0]; })(),
      });
    }
  }

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!shown) {
      shown = true;
      rx = dx = mx; ry = dy = my;
      dot.classList.add("visible");
      ring.classList.add("visible");
    }
    /* harakat masofasiga qarab uchqun sochish */
    const dist = Math.hypot(mx - lastX, my - lastY);
    if (dist > 7) {
      spawn(mx, my, Math.min(2, Math.round(dist / 14) + 1));
      lastX = mx; lastY = my;
    }
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    shown = false;
    dot.classList.remove("visible");
    ring.classList.remove("visible");
  });

  /* interaktiv elementlarda halqa kattalashadi */
  const INTERACTIVE = "a, button, .tag, .chip, .project, input";
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(INTERACTIVE)) {
      dot.classList.add("hover");
      ring.classList.add("hover");
    }
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(INTERACTIVE)) {
      dot.classList.remove("hover");
      ring.classList.remove("hover");
    }
  });

  document.addEventListener("mousedown", () => {
    dot.classList.add("down");
    ring.classList.add("down");
  });
  document.addEventListener("mouseup", () => {
    dot.classList.remove("down");
    ring.classList.remove("down");
  });

  /* --- chizish sikli --- */
  function frame() {
    /* kursor: nuqta tez, halqa yumshoq kechikish bilan */
    dx += (mx - dx) * 0.55;
    dy += (my - dy) * 0.55;
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;

    /* zarrachalar: light mode'da "lighter" oqarib ko'rinmaydi */
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalCompositeOperation = isLight() ? "source-over" : "lighter";
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.004;
      p.life -= p.decay;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      const r = p.size * p.life;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
      g.addColorStop(0, `rgba(${p.color},${0.55 * p.life})`);
      g.addColorStop(1, `rgba(${p.color},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ---------- PWA service worker ---------- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Init lang ---------- */
if (currentLang !== "uz") setLang(currentLang);
