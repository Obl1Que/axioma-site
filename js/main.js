/* ============================================================
   АКСИОМА — скрипты сайта репетитора
   ============================================================ */
(() => {
  "use strict";

  /* =========================================================
     КОНТАКТЫ — лежат в content.js (раздел contacts).
     Здесь только запасной вариант, если content.js не подключён.
     ========================================================= */
  const CONTACTS = (window.CONTENT && window.CONTENT.contacts) || {
    telegram:  { text: "@aleksandr_tutor",       href: "https://t.me/aleksandr_tutor" },
    vk:        { text: "vk.com/aleksandr_tutor", href: "https://vk.com/aleksandr_tutor" },
    max:       { text: "max.ru/aleksandr_tutor", href: "https://max.ru/aleksandr_tutor" },
    whatsapp:  { text: "+7 999 123-45-67",       href: "https://wa.me/79991234567" }
  };

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  const C = window.CONTENT || null;

  /* =========================================================
     ПОДСТАНОВКА ТЕКСТОВ ИЗ content.js
     Обычно этот код трогать не нужно — все тексты правьте в content.js.
     ========================================================= */
  function applyContent() {
    if (!C) return;
    const get = (path) => String(path).split(".").reduce((o, k) => (o == null ? undefined : o[k]), C);
    const setHTML = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };

    /* --- meta / SEO --- */
    const M = C.meta || {};
    if (M.title) document.title = M.title;
    const md = $('meta[name="description"]'); if (md && M.description) md.setAttribute("content", M.description);
    const ogt = $('meta[property="og:title"]'); if (ogt && M.ogTitle) ogt.setAttribute("content", M.ogTitle);
    const ogd = $('meta[property="og:description"]'); if (ogd && M.ogDescription) ogd.setAttribute("content", M.ogDescription);
    const ldEl = $('script[type="application/ld+json"]');
    if (ldEl && M.personName) {
      try {
        const j = JSON.parse(ldEl.textContent);
        j.name = M.personName;
        if (M.jobTitle) j.jobTitle = M.jobTitle;
        if (M.schemaDescription) j.description = M.schemaDescription;
        if (Array.isArray(M.knowsAbout)) j.knowsAbout = M.knowsAbout;
        ldEl.textContent = JSON.stringify(j, null, 2);
      } catch (e) { /* некритично */ }
    }

    /* --- бренд, меню, шапка --- */
    const B = C.brand || {};
    if (B.mark) $$(".logo-mark").forEach((el) => { el.textContent = B.mark; });
    if (Array.isArray(C.marquee) && C.marquee.length) {
      const mg = $(".marquee-group");
      if (mg) mg.innerHTML = C.marquee.map((t) => "<span>" + t + "</span><i>✦</i>").join("");
    }
    const headLogo = $(".header .logo-text");
    if (headLogo && B.name) headLogo.innerHTML = B.name + (B.tagline ? "<small>" + B.tagline + "</small>" : "");
    const footLogo = $(".footer .logo-text");
    if (footLogo && B.name) footLogo.textContent = B.name;
    if (Array.isArray(C.nav)) {
      const navEl = $("#nav");
      if (navEl) navEl.innerHTML = C.nav.map((l) => '<a href="' + l.href + '">' + l.label + "</a>").join("");
    }

    /* --- простые тексты по data-атрибутам --- */
    $$("[data-c]").forEach((el) => {
      const v = get(el.getAttribute("data-c"));
      if (typeof v === "string" || typeof v === "number") el.textContent = v;
    });
    $$("[data-c-html]").forEach((el) => {
      const v = get(el.getAttribute("data-c-html"));
      if (typeof v === "string") el.innerHTML = v;
    });
    $$("[data-c-alt]").forEach((el) => {
      const v = get(el.getAttribute("data-c-alt"));
      if (typeof v === "string") el.setAttribute("alt", v);
    });
    $$("[data-c-placeholder]").forEach((el) => {
      const v = get(el.getAttribute("data-c-placeholder"));
      if (typeof v === "string") el.setAttribute("placeholder", v);
    });

    /* --- ГЕРОЙ --- */
    const hero = C.hero || {};
    if (Array.isArray(hero.chips)) $$(".hero .chip").forEach((el, i) => { if (hero.chips[i] != null) el.textContent = hero.chips[i]; });
    if (Array.isArray(hero.stats)) {
      setHTML(".hero-stats", hero.stats.map((s) => {
        const b = s.count != null ? '<span data-count="' + s.count + '">0</span>' + (s.suffix || "") : (s.text || "");
        return '<div class="stat"><b>' + b + '</b><i>' + s.label + '</i></div>';
      }).join(""));
    }

    /* --- ОБО МНЕ --- */
    const about = C.about || {};
    if (Array.isArray(about.checklist)) {
      setHTML(".check-list", about.checklist.map((it) => '<li data-reveal><span>' + it.icon + '</span>' + it.text + '</li>').join(""));
    }
    if (Array.isArray(about.stats)) {
      setHTML(".about-stats", about.stats.map((s) => {
        const b = s.count != null ? '<span data-count="' + s.count + '">0</span>' + (s.suffix || "") : (s.text || "");
        return '<div class="mini-stat" data-reveal><b>' + b + '</b><i>' + s.label + '</i></div>';
      }).join(""));
    }

    /* --- СИСТЕМА ОБУЧЕНИЯ --- */
    const subjects = C.subjects || {};
    if (Array.isArray(subjects.cards)) {
      setHTML(".system-grid", subjects.cards.map((c, i) =>
        '<article class="subject-card system-card" data-reveal' + (i ? ' data-delay="' + i * 90 + '"' : "") + '>' +
          '<div class="system-top"><span class="system-icon si-' + (i + 1) + '" aria-hidden="true">' + c.icon + '</span>' +
          '<span class="system-num">' + (i + 1 < 10 ? "0" : "") + (i + 1) + '</span></div>' +
          '<h3>' + c.title + '</h3><p>' + c.text + '</p>' +
        '</article>'
      ).join(""));
    }

    /* --- ТАРИФЫ --- */
    const pricing = C.pricing || {};
    if (Array.isArray(pricing.cards)) {
      setHTML(".price-grid", pricing.cards.map((c, i) =>
        '<article class="price-card' + (c.highlight ? " price-card-pop" : "") + '" data-reveal' + (i && i < 3 ? ' data-delay="' + i * 120 + '"' : "") + '>' +
          '<div class="price-tag' + (c.tagClass ? " " + c.tagClass : "") + '">' + c.tag + '</div>' +
          '<h3>' + c.title + '</h3>' +
          '<div class="price"><b>' + c.price + '</b><span>' + c.unit + '</span></div>' +
          '<p class="price-desc">' + c.desc + '</p>' +
          '<ul class="price-feats">' + (c.features || []).map((f) => "<li>✅ " + f + "</li>").join("") + '</ul>' +
          (c.note ? '<div class="price-note">' + c.note + '</div>' : "") +
          '<a href="' + c.button.href + '" class="btn btn-primary btn-block" data-format="' + c.button.format + '">' + c.button.label + '</a>' +
        '</article>'
      ).join(""));
    }

    /* --- БАННЕР «СОБЕРИТЕ ГРУППУ» --- */
    const group = C.group || {};
    if (Array.isArray(group.buttons)) {
      setHTML(".group-actions", group.buttons.map((b) =>
        '<a href="' + b.href + '" class="btn btn-' + (b.kind || "dark") + ' btn-lg"' + (b.format ? ' data-format="' + b.format + '"' : "") + '>' + b.label + '</a>'
      ).join(""));
    }
    const gp = $(".g-price");
    if (gp && group.badgeAmount != null) gp.innerHTML = group.badgeAmount + "<i>" + (group.badgeNote || "") + "</i>";

    /* --- CSCA --- */
    const csca = C.csca || {};
    if (Array.isArray(csca.features)) setHTML(".csca-list", csca.features.map((f) => "<li>" + f + "</li>").join(""));
    if (Array.isArray(csca.prices)) setHTML(".csca-prices", csca.prices.map((p) => '<div class="csca-price"><b>' + p.amount + '</b><i>' + p.note + '</i></div>').join(""));
    if (Array.isArray(csca.glyphs)) setHTML(".csca-glyphs", csca.glyphs.map((g) => "<span>" + g + "</span>").join(""));
    if (csca.document && Array.isArray(csca.document.rows)) {
      setHTML(".doc-fields", csca.document.rows.map((r) => '<div class="doc-row"><span>' + r.label + '</span><b>' + r.value + '</b></div>').join(""));
    }

    /* --- ОТЗЫВЫ --- */
    const reviews = C.reviews || {};
    if (Array.isArray(reviews.cards)) {
      setHTML(".reviews-grid", reviews.cards.map((c, i) =>
        '<article class="review-card" data-reveal' + (i ? ' data-delay="' + i * 120 + '"' : "") + '>\n' +
          '  <div class="stars" role="img" aria-label="' + (reviews.starsLabel || "Оценка 5 из 5") + '">' + (reviews.stars || "★★★★★") + '</div>\n' +
          '  <p>' + c.text + '</p>\n' +
          '  <div class="review-author"><span class="avatar av-' + (i + 1) + '">' + c.initial + '</span><div><b>' + c.name + '</b><i>' + c.role + '</i></div></div>\n' +
        '</article>'
      ).join(""));
    }

    /* --- FAQ --- */
    const faq = C.faq || {};
    if (Array.isArray(faq.items)) {
      setHTML(".faq-list", faq.items.map((it, i) =>
        '<details class="faq-item" data-reveal' + (i ? ' data-delay="' + i * 60 + '"' : "") + '>' +
          '<summary>' + it.q + '<span class="faq-icon" aria-hidden="true">+</span></summary>' +
          '<div class="faq-body"><div><p>' + it.a + '</p></div></div>' +
        '</details>'
      ).join(""));
    }

    /* --- КОНТАКТЫ, ФОРМА --- */
    const contact = C.contact || {};
    if (Array.isArray(contact.info)) {
      setHTML(".info-card", contact.info.map((it) => '<div class="info-line">' + it.icon + ' <span><b>' + it.title + '</b><i>' + it.text + '</i></span></div>').join(""));
    }
    const fm = contact.form || {};
    const gsel = $('select[name="grade"]');
    if (gsel && Array.isArray(fm.gradeOptions)) gsel.innerHTML = '<option value="">' + (fm.gradeEmpty || "Не выбран") + '</option>' + fm.gradeOptions.map((o) => "<option>" + o + "</option>").join("");
    const ssel = $('select[name="subject"]');
    if (ssel && Array.isArray(fm.subjectOptions)) ssel.innerHTML = fm.subjectOptions.map((o) => "<option>" + o + "</option>").join("");
    if (Array.isArray(fm.formatOptions)) setHTML("#format-select", fm.formatOptions.map((o) => '<option value="' + o.value + '">' + o.label + '</option>').join(""));
    $$(".contact-row").forEach((row) => {
      const key = row.querySelector("[data-contact-text]");
      const nm = row.querySelector(".c-text b");
      if (key && nm && C.contacts) {
        const cc = C.contacts[key.dataset.contactText];
        if (cc && cc.name) nm.textContent = cc.name;
      }
    });

    /* --- ПОДВАЛ --- */
    const footer = C.footer || {};
    if (Array.isArray(footer.columns)) {
      $$(".footer-grid .footer-col").forEach((col, i) => {
        const c = footer.columns[i];
        if (!c) return;
        col.innerHTML = "<h4>" + c.title + "</h4>" + c.links.map((l) => '<a href="' + l.href + '">' + l.label + "</a>").join("");
      });
    }
    const fb = $$(".footer-bottom > span");
    if (footer.copyright && fb[0]) fb[0].innerHTML = footer.copyright.replace("{year}", new Date().getFullYear());
    if (footer.madeWith && fb[1]) fb[1].textContent = footer.madeWith;
  }

  applyContent();

  /* ---------- Карусели: стрелки, точки, свайп (тарифы, система обучения, отзывы) ---------- */
  function initCarousel(cfg) {
    const track = cfg.track;
    if (!track) return;
    const cards = $$(cfg.item, track);
    if (cards.length < 2) return;
    const prevBtn = cfg.prev || null;
    const nextBtn = cfg.next || null;
    const dotsBox = cfg.dots || null;
    const enabled = cfg.enabled || (() => true);
    const label = cfg.label || "Страница";
    let step = 0;
    let pages = 1;
    let dots = [];

    const measure = () => {
      const a = cards[0].getBoundingClientRect();
      const b = cards[1].getBoundingClientRect();
      const gap = b.left - a.right;
      step = b.left - a.left;
      const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
      pages = Math.max(1, cards.length - perView + 1);
    };

    const current = () => (step ? Math.max(0, Math.min(pages - 1, Math.round(track.scrollLeft / step))) : 0);

    const update = () => {
      const i = current();
      dots.forEach((d, k) => {
        d.classList.toggle("is-active", k === i);
        if (k === i) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
      });
      if (prevBtn) prevBtn.disabled = i <= 0;
      if (nextBtn) nextBtn.disabled = i >= pages - 1;
    };

    const go = (i) => {
      i = Math.max(0, Math.min(pages - 1, i));
      track.scrollTo({ left: i * step, behavior: "smooth" });
    };

    const buildDots = () => {
      if (!dotsBox) return;
      dotsBox.innerHTML = "";
      dots = [];
      for (let i = 0; i < pages; i++) {
        const d = document.createElement("button");
        d.type = "button";
        d.className = "price-dot";
        d.setAttribute("aria-label", label + ": страница " + (i + 1) + " из " + pages);
        d.addEventListener("click", () => go(i));
        dotsBox.appendChild(d);
        dots.push(d);
      }
    };

    const refresh = () => {
      if (!enabled()) {
        if (dotsBox) dotsBox.innerHTML = "";
        dots = [];
        if (prevBtn) prevBtn.disabled = true;
        if (nextBtn) nextBtn.disabled = true;
        return;
      }
      measure();
      buildDots();
      update();
    };

    if (prevBtn) prevBtn.addEventListener("click", () => go(current() - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => go(current() + 1));
    track.addEventListener("scroll", () => {
      if (track.scrollTop !== 0) track.scrollTop = 0;
      requestAnimationFrame(update);
    }, { passive: true });

    let rz = 0;
    window.addEventListener("resize", () => {
      clearTimeout(rz);
      rz = setTimeout(refresh, 120);
    });

    refresh();
  }

  initCarousel({
    track: $("#price-track"), item: ".price-card",
    prev: $(".price-carousel .price-prev"), next: $(".price-carousel .price-next"), dots: $(".price-carousel .price-dots"),
    label: "Тарифы"
  });
  initCarousel({
    track: $("#subject-track"), item: ".system-card",
    prev: $(".subject-nav .subject-prev"), next: $(".subject-nav .subject-next"), dots: $(".subject-nav .subject-dots"),
    label: "Система обучения",
    enabled: () => window.matchMedia("(max-width: 980px)").matches
  });
  initCarousel({
    track: $("#review-track"), item: ".review-card",
    prev: $(".reviews-nav .review-prev"), next: $(".reviews-nav .review-next"), dots: $(".reviews-nav .review-dots"),
    label: "Отзывы"
  });

  /* Подставляем контакты во все ссылки сайта */
  $$("[data-contact]").forEach((el) => {
    const c = CONTACTS[el.dataset.contact];
    if (!c) return;
    el.href = c.href;
    if (el.hasAttribute("target")) { el.target = "_blank"; el.rel = "noopener"; }
  });
  $$("[data-contact-text]").forEach((el) => {
    const c = CONTACTS[el.dataset.contactText];
    if (c) el.textContent = c.text;
  });

  /* Год в подвале */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Мобильное меню ---------- */
  const burger = $("#burger");
  const nav = $("#nav");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Тень шапки при прокрутке ---------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Появление элементов при прокрутке ---------- */
  const reveals = $$("[data-reveal]");
  reveals.forEach((el) => {
    if (el.dataset.delay) el.style.setProperty("--d", el.dataset.delay + "ms");
  });
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  /* ---------- Анимация счётчиков ---------- */
  const counters = $$("[data-count]");
  if (reducedMotion) {
    counters.forEach((el) => { el.textContent = el.dataset.count; });
  } else {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = parseInt(el.dataset.count, 10);
        const t0 = performance.now();
        const dur = 1100;
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => cio.observe(el));
  }

  /* ---------- Лёгкий параллакс в герое ---------- */
  const hero = $(".hero");
  if (hero && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    const blobs = $$(".blob", hero);
    const chips = $$(".chip", hero);
    let tx = 0; let ty = 0; let cx = 0; let cy = 0;
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left - r.width / 2) / r.width;
      ty = (e.clientY - r.top - r.height / 2) / r.height;
    });
    const loop = () => {
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      blobs.forEach((b, i) => {
        b.style.translate = (cx * (14 + i * 8)).toFixed(1) + "px " + (cy * (10 + i * 6)).toFixed(1) + "px";
      });
      chips.forEach((c) => {
        c.style.translate = (-cx * 12).toFixed(1) + "px " + (-cy * 10).toFixed(1) + "px";
      });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------- Бегущая строка: заполняем до ширины экрана, чтобы не было пустот ---------- */
  const marqueeTrack = $(".marquee-track");
  const marqueeGroup = $(".marquee-group");
  if (marqueeTrack && marqueeGroup) {
    const baseItems = Array.from(marqueeGroup.children);
    const fillMarquee = () => {
      while (marqueeGroup.scrollWidth < window.innerWidth + 200) {
        baseItems.forEach((el) => marqueeGroup.appendChild(el.cloneNode(true)));
      }
      Array.from(marqueeTrack.children).slice(1).forEach((g) => g.remove());
      marqueeTrack.appendChild(marqueeGroup.cloneNode(true));
    };
    fillMarquee();
    window.addEventListener("resize", fillMarquee, { passive: true });
  }

  /* ---------- Ленты вузов CSCA: заполняем каждую до ширины экрана ---------- */
  $$(".uni-track").forEach((track) => {
    const group = $(".uni-group", track);
    if (!group) return;
    const fillUni = () => {
      while (group.scrollWidth < window.innerWidth + 200) {
        Array.from(group.children).forEach((el) => group.appendChild(el.cloneNode(true)));
      }
      Array.from(track.children).slice(1).forEach((g) => g.remove());
      track.appendChild(group.cloneNode(true));
    };
    fillUni();
    window.addEventListener("resize", fillUni, { passive: true });
  });

  /* ---------- Фоновые формулы: плавают по фону и отталкиваются от курсора ---------- */
  if (!reducedMotion) {
    const formulas = (C && Array.isArray(C.formulas) && C.formulas.length) ? C.formulas : ["∑(x²)", "∫f(x)dx", "x²+y²=1", "E=mc²", "Δ=b²−4ac", "√x", "πr²", "f′(x)", "lim x→0", "sin·cos", "(a+b)²", "log₂x", "∞", "φ", "∠α", "±√Δ", "y=kx+b", "x₁,₂"];
    const layer = document.createElement("div");
    layer.className = "bg-symbols";
    layer.setAttribute("aria-hidden", "true");

    const items = [];
    formulas.forEach((text) => {
      const wrap = document.createElement("span");
      wrap.className = "bg-sym";
      const glyph = document.createElement("i");
      glyph.textContent = text;
      glyph.style.fontSize = (18 + Math.random() * 26).toFixed(0) + "px";
      wrap.appendChild(glyph);
      layer.appendChild(wrap);
      items.push({ wrap: wrap });
    });
    document.body.appendChild(layer);

    const REPEL_RADIUS = 240;
    const REPEL_ACCEL = 1500;
    const REPEL_TAU = 0.5;
    const REPEL_MAX = 700;
    let mouseX = -9999;
    let mouseY = -9999;

    /* у каждой формулы — свой вектор: она плавает и заворачивает у краёв экрана, без вращения */
    items.forEach((it) => {
      const r = it.wrap.getBoundingClientRect();
      it.w = r.width || 100;
      it.h = r.height || 40;
      it.x = Math.random() * Math.max(40, window.innerWidth - it.w);
      it.y = Math.random() * Math.max(40, window.innerHeight - it.h);
      it.vx = (Math.random() < 0.5 ? -1 : 1) * (12 + Math.random() * 16);
      it.vy = (Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 12);
      it.ivx = 0;
      it.ivy = 0;
      it.wrap.style.left = "0";
      it.wrap.style.top = "0";
      it.wrap.style.transform = "translate(" + it.x.toFixed(1) + "px, " + it.y.toFixed(1) + "px)";
    });

    window.addEventListener("mousemove", (e) => { mouseX = e.clientX; mouseY = e.clientY; }, { passive: true });
    document.addEventListener("mouseleave", () => { mouseX = -9999; mouseY = -9999; });

    let lastT = performance.now();
    const step = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      items.forEach((it) => {
        /* импульс от курсора: пока он рядом — разгоняем отталкивание */
        const dx = it.x + it.w / 2 - mouseX;
        const dy = it.y + it.h / 2 - mouseY;
        const dist = Math.hypot(dx, dy);
        if (dist < REPEL_RADIUS) {
          const f = Math.pow(1 - dist / REPEL_RADIUS, 1.2);
          const ux = dist > 1 ? dx / dist : 0.6;
          const uy = dist > 1 ? dy / dist : -0.8;
          it.ivx += ux * f * REPEL_ACCEL * dt;
          it.ivy += uy * f * REPEL_ACCEL * dt;
        }

        /* скорость импульса плавно затухает — формула отлетает и постепенно останавливается */
        const damp = Math.exp(-dt / REPEL_TAU);
        it.ivx *= damp;
        it.ivy *= damp;
        const sp = Math.hypot(it.ivx, it.ivy);
        if (sp > REPEL_MAX) { it.ivx *= REPEL_MAX / sp; it.ivy *= REPEL_MAX / sp; }

        it.x += (it.vx + it.ivx) * dt;
        it.y += (it.vy + it.ivy) * dt;

        if (it.x < -it.w - 30) it.x = vw + 30;
        if (it.x > vw + 30) it.x = -it.w - 30;
        if (it.y < -it.h - 30) it.y = vh + 30;
        if (it.y > vh + 30) it.y = -it.h - 30;

        it.wrap.style.transform = "translate(" + it.x.toFixed(1) + "px, " + it.y.toFixed(1) + "px)";
      });

      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Иероглифы CSCA: плавают по тёмному фону ---------- */
  if (!reducedMotion) {
    $$(".csca-glyphs span").forEach((el) => {
      const rnd = (min, max) => min + Math.random() * (max - min);
      el.style.setProperty("--gdx", rnd(-85, 85).toFixed(0) + "px");
      el.style.setProperty("--gdy", rnd(-58, 58).toFixed(0) + "px");
      el.style.setProperty("--grot", rnd(-18, 18).toFixed(0) + "deg");
      el.style.setProperty("--gdur", rnd(8, 16).toFixed(0) + "s");
      el.style.setProperty("--gdelay", (-rnd(0, 16)).toFixed(0) + "s");
    });
  }

  /* ---------- Подсветка активного пункта меню ---------- */
  const navLinks = $$(".nav a");
  const spySections = $$("main section[id]").filter((sec) =>
    navLinks.some((a) => a.getAttribute("href") === "#" + sec.id));
  let spyTick = false;
  const runSpy = () => {
    const line = window.scrollY + window.innerHeight * 0.35;
    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
    let current = atBottom ? null : null;
    spySections.forEach((sec) => {
      if (sec.offsetTop <= line) current = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("active", current !== null && a.getAttribute("href") === "#" + current);
    });
  };
  window.addEventListener("scroll", () => {
    if (spyTick) return;
    spyTick = true;
    requestAnimationFrame(() => { runSpy(); spyTick = false; });
  }, { passive: true });
  runSpy();

  /* ---------- Кнопки тарифов подставляют формат в форму ---------- */
  const formatSel = $("#format-select");
  $$("[data-format]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (formatSel && btn.dataset.format) formatSel.value = btn.dataset.format;
    });
  });

  /* ---------- Форма записи ---------- */
  const form = $("#booking-form");
  const success = $("#form-success");
  const NL = String.fromCharCode(10);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const contact = String(fd.get("contact") || "").trim();

    let ok = true;
    const mark = (fieldName, bad) => {
      const f = form.elements[fieldName].closest(".field");
      f.classList.toggle("error", bad);
      if (bad) ok = false;
    };
    mark("name", !name);
    mark("contact", !contact);
    if (!ok) {
      const first = $(".field.error input", form);
      if (first) first.focus();
      return;
    }

    const SH = (C && C.share) || {};
    const fmtVal = String(fd.get("format") || "");
    const fmtOpts = (C && C.contact && C.contact.form && C.contact.form.formatOptions) || [];
    const fmtLabel = ((fmtOpts.filter((o) => o.value === fmtVal)[0] || {}).label || fmtVal || SH.notChosen || "не выбран");
    const lines = [
      (SH.name || "Имя: ") + name,
      (SH.contact || "Контакт: ") + contact,
      (SH.grade || "Класс: ") + (fd.get("grade") || SH.notSpecified || "не указан"),
      (SH.subject || "Предмет: ") + (fd.get("subject") || SH.notChosen || "не выбран"),
      (SH.format || "Формат: ") + fmtLabel
    ];
    const msg = String(fd.get("message") || "").trim();
    if (msg) lines.push((SH.comment || "Комментарий: ") + msg);
    const text = lines.join(NL);

    /* Демо-хранение заявок: браузер -> localStorage -> axioma-leads */
    try {
      const store = JSON.parse(localStorage.getItem("axioma-leads") || "[]");
      store.push({
        date: new Date().toISOString(),
        name: name,
        contact: contact,
        grade: fd.get("grade"),
        subject: fd.get("subject"),
        format: fd.get("format"),
        message: msg
      });
      localStorage.setItem("axioma-leads", JSON.stringify(store));
    } catch (err) { /* localStorage недоступен — не критично */ }

    const enc = encodeURIComponent(text);
    $("#send-tg").href = "https://t.me/share/url?url=" + encodeURIComponent(location.href) + "&text=" + enc;
    $("#send-wa").href = CONTACTS.whatsapp.href + "?text=" + enc;

    /* Уведомление владельцу в Telegram — через Cloudflare Worker (токен бота в его секретах) */
    const TG = (C && C.telegramNotify) || {};
    if (TG.enabled && TG.notifyUrl) {
      fetch(TG.notifyUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text })
      }).then((r) => r.json()).then((j) => { if (!j || !j.ok) console.warn("TG notify:", j); }).catch((err) => console.warn("TG notify error:", err));
    }

    form.hidden = true;
    success.hidden = false;
    confetti();
    success.setAttribute("tabindex", "-1");
    success.focus({ preventScroll: true });
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  $("#form-reset").addEventListener("click", () => {
    success.hidden = true;
    form.hidden = false;
    form.reset();
    $$(".field.error", form).forEach((f) => f.classList.remove("error"));
  });

  /* ---------- Конфетти ---------- */
  let confettiRaf = 0;
  function confetti() {
    if (reducedMotion) return;
    const canvas = $("#confetti-canvas");
    const ctx = canvas.getContext("2d");
    if (confettiRaf) cancelAnimationFrame(confettiRaf);
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#58CC02", "#FFC800", "#1CB0F6", "#FF9600", "#FF4B4B", "#CE82FF"];
    const parts = Array.from({ length: 140 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.4,
      w: 6 + Math.random() * 7,
      h: 8 + Math.random() * 8,
      vy: 2 + Math.random() * 3,
      vx: -1.6 + Math.random() * 3.2,
      rot: Math.random() * Math.PI,
      vr: -0.12 + Math.random() * 0.24,
      c: colors[Math.floor(Math.random() * colors.length)]
    }));
    const t0 = performance.now();
    const FADE_START = 2000;  // мс — столько конфетти падают в полную силу
    const FADE_DUR = 2400;    // мс — столько длится плавное растворение
    const step = (t) => {
      const elapsed = t - t0;
      const fade = elapsed <= FADE_START ? 1 : Math.max(0, 1 - (elapsed - FADE_START) / FADE_DUR);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (fade <= 0) { confettiRaf = 0; return; }
      ctx.globalAlpha = fade;
      parts.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.y * 0.02 + p.rot) * 0.7;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      ctx.globalAlpha = 1;
      confettiRaf = requestAnimationFrame(step);
    };
    confettiRaf = requestAnimationFrame(step);
  }
})();