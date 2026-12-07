(() => {
  "use strict";

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = urlLang || store.get("lang") || (navigator.language || "vi").slice(0, 2);
  if (!["vi", "en"].includes(lang)) lang = "en";
  let filter = "all";

  const t = (v) => (v && typeof v === "object" ? v[lang] ?? v.en ?? "" : v ?? "");
  const ui = (k) => t(SITE.ui[k]);

  /* ---------- static bindings ---------- */
  function bindStatic() {
    const p = SITE.profile;
    const values = {
      name: p.name, nameShort: p.nameShort, year: new Date().getFullYear(),
      location: t(p.location), availability: t(p.availability), role: t(p.role),
      intro: t(SITE.hero.intro), email: p.email, phone: p.phone || "",
      wordmark: SITE.hero.wordmark, bio: t(SITE.about.bio), bio2: t(SITE.about.bio2),
    };
    $$("[data-bind]").forEach((el) => { el.textContent = values[el.dataset.bind] ?? ""; });
    $$("[data-bind-html]").forEach((el) => { el.innerHTML = t(SITE.hero[el.dataset.bindHtml]); });
    $$("[data-bind-href]").forEach((el) => {
      const k = el.dataset.bindHref;
      if (k === "mailto") el.href = `mailto:${p.email}`;
      else if (k === "tel") { el.href = `tel:${(p.phone || "").replace(/[^\d+]/g, "")}`; el.hidden = !p.phone; }
      else el.href = p[k];
    });
    $$("[data-bind-src]").forEach((el) => {
      el.src = p[el.dataset.bindSrc];
      el.alt = `${p.name} — ${t(p.role)}`;
    });
    $$("[data-i18n]").forEach((el) => { el.textContent = ui(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = ui(el.dataset.i18nHtml); });
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.documentElement.lang = lang;
  }

  /* ---------- renderers ---------- */
  const marqueeHTML = (items) => {
    const once = items.map((s) => `<span>${esc(s)}</span>`).join("");
    return once + once; // duplicated for seamless loop
  };

  function renderStats() {
    $("#stats").innerHTML = SITE.stats.map((s) => `
      <div class="stat reveal">
        <div class="stat__value">${esc(s.value)}</div>
        <div class="stat__label mono">${esc(t(s.label))}</div>
      </div>`).join("");
  }

  function renderFilters() {
    const count = (id) => id === "all" ? SITE.projects.length : SITE.projects.filter((p) => p.category === id).length;
    $("#filters").innerHTML = SITE.categories
      .filter((c) => count(c.id) > 0)
      .map((c) => `<button class="chip" type="button" role="tab" data-filter="${c.id}" aria-selected="${c.id === filter}">${esc(t(c.label))}<sup>${count(c.id)}</sup></button>`)
      .join("");
  }

  const catLabel = (id) => t((SITE.categories.find((c) => c.id === id) || {}).label);

  function renderWork() {
    $("#workGrid").innerHTML = SITE.projects.map((p, i) => `
      <article class="card reveal${filter !== "all" && p.category !== filter ? " is-hidden" : ""}" tabindex="0" role="button" data-index="${i}" aria-label="${esc(ui("viewCase"))}: ${esc(t(p.title))}">
        <div class="card__media">
          <img src="${esc(p.cover)}" alt="${esc(t(p.title))} — ${esc(p.brand)}" loading="lazy">
          <span class="card__tag mono">${esc(catLabel(p.category))}</span>
          <span class="card__open" aria-hidden="true">↗</span>
        </div>
        <div class="card__meta mono"><span>${esc(p.brand)}</span><span>${esc(p.year)}</span></div>
        <h3 class="card__title">${esc(t(p.title))}</h3>
        <p class="card__role">${esc(t(p.role))}</p>
        ${p.metrics?.length ? `<div class="card__metrics">${p.metrics.map((m) => `<div class="metric"><b>${esc(m.value)}</b><span>${esc(t(m.label))}</span></div>`).join("")}</div>` : ""}
      </article>`).join("");
  }

  function renderDetails() {
    const body = (c) => {
      if (c.type === "tools") return `<ul class="detail__tools">${c.items.map((s) => `<li>${esc(t(s))}</li>`).join("")}</ul>`;
      if (c.type === "list") return `<ul class="detail__list">${c.items.map((e) => `<li><b>${esc(t(e.title))}</b><span>${esc(t(e.meta))}</span></li>`).join("")}</ul>`;
      return `<ul class="detail__bullets">${c.items.map((s) => `<li>${esc(t(s))}</li>`).join("")}</ul>`;
    };
    $("#details").innerHTML = SITE.details.map((c, i) => `
      <div class="detail reveal">
        <div class="detail__head"><span class="detail__num">${i + 1}</span><h4>${esc(t(c.title))}</h4></div>
        ${body(c)}
      </div>`).join("");
  }

  function renderArticles() {
    // hide the section (and its nav links) until articles are added
    const empty = !SITE.articles.length;
    $("#writing").hidden = empty;
    $$('a[href="#writing"]').forEach((a) => { a.hidden = empty; });
    $("#articles").innerHTML = SITE.articles.map((a) => `
      <li class="article reveal">
        <a href="${esc(a.url)}" target="_blank" rel="noopener">
          <span class="article__media">${a.thumb ? `<img src="${esc(a.thumb)}" alt="" loading="lazy">` : ""}</span>
          <span class="article__meta mono"><span>${esc(a.outlet)}</span><span>${esc(a.year)}</span></span>
          <span class="article__title">${esc(t(a.title))}</span>
          <span class="article__cta mono">${esc(ui("readArticle"))} <span class="article__arrow" aria-hidden="true">↗</span></span>
        </a>
      </li>`).join("");
  }

  function renderTimeline() {
    $("#timeline").innerHTML = SITE.experience.map((j) => `
      <li class="job reveal">
        <span class="job__dot" aria-hidden="true"></span>
        <p class="job__period mono">${esc(t(j.period))}</p>
        <h3 class="job__company">${esc(j.company)}</h3>
        ${j.roles.map((r) => `
          <div class="job__block">
            <p class="job__role">${esc(t(r.title))}</p>
            <ul class="job__points">${r.points.map((pt) => `<li>${esc(t(pt))}</li>`).join("")}</ul>
          </div>`).join("")}
      </li>`).join("");
  }

  function renderCaps() {
    $("#caps").innerHTML = SITE.capabilities.map((c, i) => `
      <div class="cap reveal">
        <span class="cap__num mono">(${String(i + 1).padStart(2, "0")})</span>
        <h3 class="cap__title">${esc(t(c.title))}</h3>
        <p class="cap__desc">${esc(t(c.desc))}</p>
        <ul class="cap__tools">${c.tools.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>`).join("");
  }

  function renderSocials() {
    $("#socials").hidden = !SITE.profile.socials.length;
    $("#socials").innerHTML = SITE.profile.socials.map((s) =>
      `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} <span aria-hidden="true">↗</span></a></li>`).join("");
  }

  // number visible sections and nav links in order: 01, 02, ...
  function renumber() {
    const pad = (n) => String(n).padStart(2, "0");
    $$("main > section").filter((s) => !s.hidden).flatMap((s) => $$(".sec-num", s))
      .forEach((el, i) => { el.textContent = pad(i + 1); });
    [".nav__links a", ".mobile-menu a"].forEach((sel) => {
      $$(sel).filter((a) => !a.hidden).forEach((a, i) => { $(".num, em", a).textContent = pad(i + 1); });
    });
  }

  function renderAll() {
    bindStatic();
    $("#skillsMarquee").innerHTML = marqueeHTML(SITE.skills);
    $("#clientsMarquee").innerHTML = marqueeHTML(SITE.clients);
    renderStats();
    renderDetails();
    renderFilters();
    renderWork();
    renderArticles();
    renderTimeline();
    renderCaps();
    renderSocials();
    renumber();
    observeReveal();
    if (lb.project != null) renderLightboxInfo();
  }

  /* ---------- reveal on scroll ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }), { rootMargin: "0px 0px -8% 0px" })
    : null;
  let revealedOnce = false;
  function observeReveal() {
    $$(".reveal:not(.is-in)").forEach((el) => {
      // after first paint, re-rendered content (language switch) shows immediately
      if (!io || revealedOnce) el.classList.add("is-in"); else io.observe(el);
    });
    revealedOnce = true;
  }

  /* ---------- lightbox ---------- */
  const lb = { project: null, index: 0, lastFocus: null };
  const lbEl = $("#lightbox");

  function openLightbox(pi) {
    lb.project = pi; lb.index = 0; lb.lastFocus = document.activeElement;
    lbEl.hidden = false;
    document.body.style.overflow = "hidden";
    renderLightboxInfo();
    showImage(0);
    $(".lb-close", lbEl).focus();
  }
  function closeLightbox() {
    lbEl.hidden = true; lb.project = null;
    document.body.style.overflow = "";
    lb.lastFocus?.focus();
  }
  function showImage(i) {
    const p = SITE.projects[lb.project];
    const n = p.images.length;
    lb.index = (i + n) % n;
    const img = $("#lbImg");
    img.src = p.images[lb.index];
    img.alt = `${t(p.title)} — ${lb.index + 1}/${n}`;
    img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    $("#lbCount").textContent = `${String(lb.index + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
    $$("#lbThumbs button").forEach((b, k) => b.setAttribute("aria-current", String(k === lb.index)));
    $(".lightbox__nav", lbEl).style.visibility = n > 1 ? "" : "hidden";
  }
  function renderLightboxInfo() {
    const p = SITE.projects[lb.project];
    $("#lbThumbs").innerHTML = p.images.length > 1
      ? p.images.map((src, k) => `<button type="button" data-thumb="${k}" aria-label="${k + 1}"><img src="${esc(src)}" alt=""></button>`).join("")
      : "";
    const block = (k) => p[k] ? `<div class="lb-block"><h3>${esc(ui(k))}</h3><p>${esc(t(p[k]))}</p></div>` : "";
    $("#lbInfo").innerHTML = `
      <p class="mono lb-brand">${esc(p.brand)} · ${esc(p.year)} · ${esc(catLabel(p.category))}</p>
      <h2 class="lb-title" id="lbTitle">${esc(t(p.title))}</h2>
      <p class="lb-role">${esc(t(p.role))}</p>
      ${p.metrics?.length ? `<div class="lb-metrics">${p.metrics.map((m) => `<div class="metric"><b>${esc(m.value)}</b><span>${esc(t(m.label))}</span></div>`).join("")}</div>` : ""}
      ${block("challenge")}${block("approach")}${block("result")}
      ${p.link ? `<a class="btn btn--accent lb-link" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(ui("visitLink"))} <span aria-hidden="true">↗</span></a>` : ""}`;
    $$("#lbThumbs button").forEach((b, k) => b.setAttribute("aria-current", String(k === lb.index)));
  }

  lbEl.addEventListener("click", (e) => {
    const act = e.target.closest("[data-lb]")?.dataset.lb;
    if (act === "close") closeLightbox();
    else if (act === "prev") showImage(lb.index - 1);
    else if (act === "next") showImage(lb.index + 1);
    const th = e.target.closest("[data-thumb]");
    if (th) showImage(+th.dataset.thumb);
  });

  // swipe on touch
  let touchX = null;
  $(".lightbox__figure").addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  $(".lightbox__figure").addEventListener("touchend", (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) showImage(lb.index + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  document.addEventListener("keydown", (e) => {
    if (lbEl.hidden) {
      const card = e.target.closest?.(".card");
      if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLightbox(+card.dataset.index); }
      return;
    }
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") showImage(lb.index - 1);
    else if (e.key === "ArrowRight") showImage(lb.index + 1);
    else if (e.key === "Tab") {
      const f = $$("button, a[href]", lbEl).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- interactions ---------- */
  $("#workGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openLightbox(+card.dataset.index);
  });

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    filter = b.dataset.filter;
    $$("#filters .chip").forEach((c) => c.setAttribute("aria-selected", String(c === b)));
    $$("#workGrid .card").forEach((c) => {
      const p = SITE.projects[+c.dataset.index];
      c.classList.toggle("is-hidden", filter !== "all" && p.category !== filter);
      c.classList.add("is-in");
    });
  });

  $$(".lang button").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    store.set("lang", lang);
    renderAll();
  }));

  // nav: scrolled state + mobile menu
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = $(".nav__burger");
  const menu = $("#mobileMenu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

  /* ---------- desktop: custom cursor ---------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const cursor = $(".cursor");
    let mx = 0, my = 0, cx = 0, cy = 0;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      cursor.classList.toggle("is-hover", !!e.target.closest("a, button, .card, [role=button]"));
    }, { passive: true });
    document.addEventListener("mouseleave", () => cursor.classList.add("is-hidden"));
    document.addEventListener("mouseenter", () => cursor.classList.remove("is-hidden"));

    const loop = () => {
      cx += (mx - cx) * 0.35; cy += (my - cy) * 0.35;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------- hero wordmark: fit to container width ---------- */
  const wm = $(".hero__wordmark");
  const fitWordmark = () => {
    wm.style.fontSize = "100px";
    const cs = getComputedStyle(wm.parentElement);
    const avail = wm.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const ratio = avail / wm.offsetWidth;
    wm.style.fontSize = `${Math.floor(100 * ratio * 0.995)}px`;
  };
  window.addEventListener("resize", fitWordmark);
  document.fonts?.ready.then(fitWordmark);

  /* ---------- init ---------- */
  renderAll();
  fitWordmark();
  requestAnimationFrame(() => document.body.classList.add("is-loaded"));
})();
