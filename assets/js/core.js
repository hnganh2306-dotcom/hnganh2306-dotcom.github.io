/* Shared by every page: helpers, i18n, theme, nav, reveal, count-up, cursor. */
const Core = (() => {
  "use strict";

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad2 = (n) => String(n).padStart(2, "0");
  const fmt = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k]);

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  /* ---------- language ---------- */
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = urlLang || store.get("lang") || (navigator.language || "vi").slice(0, 2);
  if (!["vi", "en"].includes(lang)) lang = "en";
  const t = (v) => (v && typeof v === "object" ? v[lang] ?? v.en ?? "" : v ?? "");
  const ui = (k) => t(SITE.ui[k]);

  /* ---------- data helpers ---------- */
  const typeLabel = (id) => t((SITE.contentTypes.find((c) => c.id === id) || {}).label);
  const groupItems = (g) =>
    g.kind === "articles" ? (ARTICLES[g.source] || []).filter((a) => a.g === g.id)
    : g.kind === "posts" ? g.images
    : g.channels;
  // social groups always show (they hold the growth placeholder); other groups hide when empty
  const groupHasContent = (g) => g.kind === "social" || groupItems(g).length > 0;
  const countOf = (gs) => gs.reduce((n, g) => n + (g.kind === "social" ? 0 : groupItems(g).length), 0);
  const workUrl = (w, g) => `work.html?w=${w}${g ? `&g=${g}` : ""}`;

  // workplace visual: an image path, or "mosaic" = lead featured thumbnail of each article group
  function visualHTML(w, cls = "visual") {
    if (!w.visual) return "";
    if (w.visual !== "mosaic") return `<figure class="${cls}"><img src="${esc(w.visual)}" alt="${esc(w.name)}" loading="lazy"></figure>`;
    const thumbs = w.groups.filter((g) => g.kind === "articles")
      .map((g) => groupItems(g).find((a) => a.f === 1 && a.i)).filter(Boolean).slice(0, 4);
    return `<figure class="${cls} ${cls}--mosaic">${thumbs.map((a) => `<img src="${esc(a.i)}" alt="" loading="lazy">`).join("")}</figure>`;
  }
  const metricsHTML = (ms, cls = "metrics") => ms?.length
    ? `<div class="${cls}">${ms.map((m) => `<div class="metric"><b>${counter(m.value)}</b><span>${esc(t(m.label))}</span></div>`).join("")}</div>` : "";

  /* ---------- theme: device default, user override saved ---------- */
  const media = window.matchMedia("(prefers-color-scheme: light)");
  const themeNow = () => document.documentElement.dataset.theme;
  function applyTheme(mode) {
    document.documentElement.dataset.theme = mode;
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = mode === "light" ? "#f5f1ea" : "#0b0b0a";
    $$("[data-theme-toggle]").forEach((b) => b.setAttribute("aria-pressed", String(mode === "light")));
  }
  applyTheme(store.get("theme") || (media.matches ? "light" : "dark"));
  media.addEventListener?.("change", (e) => { if (!store.get("theme")) applyTheme(e.matches ? "light" : "dark"); });

  /* ---------- static bindings ---------- */
  function bindStatic() {
    const p = SITE.profile;
    const values = {
      name: p.name, nameShort: p.nameShort, displayName: p.displayName, nickname: p.nickname,
      year: new Date().getFullYear(), location: t(p.location), availability: t(p.availability),
      role: t(p.role), intro: t(SITE.hero.intro), email: p.email, phone: p.phone || "",
      bio: t(SITE.about.bio), bio2: t(SITE.about.bio2),
    };
    $$("[data-bind]").forEach((el) => { el.textContent = values[el.dataset.bind] ?? ""; });
    $$("[data-bind-html]").forEach((el) => { el.innerHTML = t(SITE.hero[el.dataset.bindHtml]); });
    $$("[data-bind-href]").forEach((el) => {
      const k = el.dataset.bindHref;
      if (k === "mailto") el.href = `mailto:${p.email}`;
      else if (k === "tel") { el.href = `tel:${(p.phone || "").replace(/[^\d+]/g, "")}`; el.hidden = !p.phone; }
      else el.href = p[k];
    });
    $$("[data-bind-src]").forEach((el) => { el.src = p[el.dataset.bindSrc]; el.alt = `${p.name} - ${t(p.role)}`; });
    $$("[data-i18n]").forEach((el) => { el.textContent = ui(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = ui(el.dataset.i18nHtml); });
    $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", ui(el.dataset.i18nAria)); });
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.documentElement.lang = lang;
  }

  /* ---------- reveal on scroll ---------- */
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        if (e.target.dataset.count != null && !e.target.classList.contains("is-counted")) countUp(e.target);
        io.unobserve(e.target);
      }), { rootMargin: "0px 0px -8% 0px" })
    : null;
  function observe() {
    $$(".reveal:not(.is-in), [data-count]:not(.is-counted)").forEach((el) => {
      if (!io) { el.classList.add("is-in"); if (el.dataset.count != null) countUp(el); }
      else io.observe(el);
    });
  }

  /* ---------- count-up: "18.4M+", "3,002", "+21.1%", "12.8K" ---------- */
  function countUp(el) {
    el.classList.add("is-counted");
    const final = el.dataset.count;
    const m = final.match(/^([^\d]*)([\d.,]+)(.*)$/);
    if (!m || reduced) { el.textContent = final; return; }
    const [, pre, num, post] = m;
    const sep = num.includes(",") && !num.includes(".") ? "," : "";
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = (num.split(".")[1] || "").length;
    const dur = 1600, start = performance.now();
    const ease = (x) => 1 - Math.pow(2, -10 * x);
    const show = (v) => {
      let s = v.toFixed(decimals);
      if (sep) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
      el.textContent = pre + s + post;
    };
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      show(target * ease(p));
      if (p < 1) requestAnimationFrame(step); else el.textContent = final;
    };
    requestAnimationFrame(step);
  }
  const counter = (value) => `<span data-count="${esc(value)}">${esc(value)}</span>`;

  /* ---------- page wiring ---------- */
  let render = () => {};
  function init(renderPage) {
    render = () => { bindStatic(); renderPage(); observe(); };
    render();

    $$(".lang button").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang; store.set("lang", lang);
      // numbers already counted stay at their final value after a re-render
      render(); $$("[data-count]").forEach((el) => { el.classList.add("is-counted"); el.textContent = el.dataset.count; });
    }));

    $$("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => {
      const next = themeNow() === "light" ? "dark" : "light";
      store.set("theme", next); applyTheme(next);
    }));
    applyTheme(themeNow());

    const nav = $("#nav");
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const burger = $(".nav__burger"), menu = $("#mobileMenu");
    const setMenu = (open) => { burger.setAttribute("aria-expanded", String(open)); menu.hidden = !open; document.body.style.overflow = open ? "hidden" : ""; };
    burger.addEventListener("click", () => setMenu(menu.hidden));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const cursor = $(".cursor");
      let mx = 0, my = 0, cx = 0, cy = 0;
      window.addEventListener("mousemove", (e) => {
        mx = e.clientX; my = e.clientY;
        cursor.classList.toggle("is-hover", !!e.target.closest("a, button, [role=button], input"));
      }, { passive: true });
      document.addEventListener("mouseleave", () => cursor.classList.add("is-hidden"));
      document.addEventListener("mouseenter", () => cursor.classList.remove("is-hidden"));
      const loop = () => { cx += (mx - cx) * 0.35; cy += (my - cy) * 0.35; cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`; requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }

    requestAnimationFrame(() => document.body.classList.add("is-loaded"));
  }

  return {
    $, $$, esc, pad2, fmt, t, ui, store, typeLabel, groupItems, groupHasContent, countOf, workUrl, visualHTML, metricsHTML,
    counter, observe, init, get lang() { return lang; }, rerender: () => render(),
  };
})();
