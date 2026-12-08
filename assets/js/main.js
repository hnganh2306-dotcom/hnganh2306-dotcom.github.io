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

  /* ---------- work: workplaces → content groups → items ---------- */
  const pad2 = (n) => String(n).padStart(2, "0");
  const fmt = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  const typeLabel = (id) => t((SITE.contentTypes.find((c) => c.id === id) || {}).label);
  const fmtDate = (d) => (d ? d.split("-").reverse().join(".") : "");
  const LIST_PREVIEW = 5;
  const expanded = new Set();

  const groupItems = (g) =>
    g.kind === "articles" ? (ARTICLES[g.source] || []).filter((a) => a.g === g.id)
    : g.kind === "posts" ? g.images
    : g.channels;
  // social groups stay visible (they hold the growth placeholder); other groups hide when empty
  const groupVisible = (g) => (g.kind === "social" || groupItems(g).length > 0) && (filter === "all" || g.type === filter);
  const visibleGroups = (w) => w.groups.filter(groupVisible);
  const countOf = (gs) => gs.reduce((n, g) => n + (g.kind === "social" ? 0 : groupItems(g).length), 0);

  // visual: an image path, or "mosaic" = the lead featured thumbnail of each article group
  function visualHTML(w) {
    if (!w.visual) return "";
    if (w.visual !== "mosaic") return `<figure class="co__visual"><img src="${esc(w.visual)}" alt="${esc(w.name)}" loading="lazy"></figure>`;
    const thumbs = w.groups.filter((g) => g.kind === "articles")
      .map((g) => groupItems(g).find((a) => a.f === 1 && a.i)).filter(Boolean).slice(0, 4);
    return `<figure class="co__visual co__visual--mosaic">${thumbs.map((a) => `<img src="${esc(a.i)}" alt="" loading="lazy">`).join("")}</figure>`;
  }

  const metricsHTML = (ms, cls) => ms?.length
    ? `<div class="${cls}">${ms.map((m) => `<div class="metric"><b>${esc(m.value)}</b><span>${esc(t(m.label))}</span></div>`).join("")}</div>` : "";
  const extLink = (url, label, cls = "pill") =>
    `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} <span aria-hidden="true">↗</span></a>`;

  function renderFilters() {
    const all = SITE.works.flatMap((w) => w.groups.filter((g) => g.kind === "social" || groupItems(g).length));
    const n = (id) => countOf(id === "all" ? all : all.filter((g) => g.type === id));
    const chips = [{ id: "all", label: SITE.ui.allTypes }, ...SITE.contentTypes].filter((c) => n(c.id) > 0);
    $("#filters").innerHTML = chips.map((c) =>
      `<button class="chip" type="button" data-filter="${c.id}" aria-pressed="${c.id === filter}">${esc(t(c.label))}<sup>${n(c.id)}</sup></button>`).join("");
  }

  function renderWorkIndex() {
    $("#workIndex").innerHTML = SITE.works.map((w, i) => {
      const gs = visibleGroups(w);
      return `
      <li class="wi${gs.length ? "" : " is-dim"}">
        <a href="#co-${w.id}">
          <span class="wi__num mono">(${pad2(i + 1)})</span>
          <span class="wi__name">${esc(w.name)}</span>
          <span class="wi__role">${esc(w.roles[0])}</span>
          <span class="wi__period mono">${esc(t(w.period))}</span>
          <span class="wi__count mono">${esc(fmt(ui("indexCount"), { g: gs.length, n: countOf(gs) }))}</span>
          <span class="wi__arrow" aria-hidden="true">↘</span>
        </a>
      </li>`;
    }).join("");
  }

  function renderArticlesGroup(g, items) {
    const feat = items.filter((a) => a.f).sort((a, b) => a.f - b.f);
    const rest = items.filter((a) => !a.f);
    const open = expanded.has(g.id);
    const shown = open ? rest : rest.slice(0, LIST_PREVIEW);
    const featHTML = feat.length ? `
      <ul class="feat">${feat.map((a) => `
        <li class="feat__item">
          <a href="${esc(a.u)}" target="_blank" rel="noopener">
            <span class="feat__media">${a.i ? `<img src="${esc(a.i)}" alt="" loading="lazy">` : ""}</span>
            <span class="feat__meta mono"><span>${esc(a.s)}</span><span>${fmtDate(a.d)}</span></span>
            <span class="feat__title">${esc(a.t)}</span>
            <span class="feat__cta mono">${esc(ui("readArticle"))} <span class="feat__arrow" aria-hidden="true">↗</span></span>
          </a>
        </li>`).join("")}
      </ul>` : "";
    const listHTML = rest.length ? `
      <ol class="rows">${shown.map((a) => `
        <li><a href="${esc(a.u)}" target="_blank" rel="noopener">
          <span class="rows__date mono">${fmtDate(a.d)}</span>
          <span class="rows__sec mono">${esc(a.s)}</span>
          <span class="rows__title">${esc(a.t)}</span>
          <span class="rows__go mono">${esc(ui("readArticle"))} ↗</span>
        </a></li>`).join("")}
      </ol>
      ${rest.length > LIST_PREVIEW ? `<button class="rows__more mono" type="button" data-expand="${g.id}" aria-expanded="${open}">${esc(open ? ui("collapse") : fmt(ui("seeAll"), { n: items.length }))} <span aria-hidden="true">${open ? "↑" : "↓"}</span></button>` : ""}` : "";
    return featHTML + listHTML;
  }

  function renderPostsGroup(w, g) {
    return `
      <ul class="posts">${g.images.map((im, k) => `
        <li><button type="button" class="posts__item" data-posts="${w.id}:${g.id}:${k}" aria-label="${esc(im.caption)}">
          <img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy">
          <span class="posts__cap mono">${esc(im.caption)}</span>
        </button></li>`).join("")}
      </ul>
      ${g.link ? `<div class="grp__links">${extLink(g.link, ui("visitLink"))}</div>` : ""}`;
  }

  function renderSocialGroup(g) {
    const growth = g.growth?.length
      ? `<div class="growth__items">${g.growth.map((x) => `<div class="metric"><b>${esc(x.value)}</b><span>${esc(t(x.label))}</span>${x.note ? `<small>${esc(t(x.note))}</small>` : ""}</div>`).join("")}</div>`
      : `<p class="growth__pending">${esc(ui("growthPending"))}</p>`;
    return `
      <div class="channels">${g.channels.map((c) => `
        <div class="channel">
          <p class="channel__brand">${esc(c.brand)}</p>
          <p class="channel__note mono">${esc(t(c.note))}</p>
          ${metricsHTML(c.metrics, "channel__metrics")}
          <div class="grp__links">${c.links.map((l) => extLink(l.url, l.label)).join("")}</div>
        </div>`).join("")}
      </div>
      <div class="growth${g.growth?.length ? "" : " is-empty"}">
        <p class="mono growth__title">${esc(ui("growthTitle"))}</p>
        ${growth}
      </div>`;
  }

  function renderGroup(w, g) {
    const items = groupItems(g);
    const unit = g.kind === "articles" ? ui("articles") : g.kind === "posts" ? ui("images") : "";
    const body = g.kind === "articles" ? renderArticlesGroup(g, items)
      : g.kind === "posts" ? renderPostsGroup(w, g)
      : renderSocialGroup(g);
    return `
      <section class="grp" id="grp-${g.id}" data-type="${g.type}">
        <header class="grp__head">
          <div>
            <span class="grp__type mono">${esc(typeLabel(g.type))}</span>
            <h4 class="grp__title">${esc(t(g.title))}</h4>
            ${g.desc ? `<p class="grp__desc">${esc(t(g.desc))}</p>` : ""}
          </div>
          ${unit ? `<span class="grp__count mono">${items.length} ${esc(unit)}</span>` : ""}
        </header>
        ${body}
      </section>`;
  }

  function renderWork() {
    renderFilters();
    renderWorkIndex();
    let shownItems = 0, shownWorks = 0;
    $("#works").innerHTML = SITE.works.map((w, i) => {
      const gs = visibleGroups(w);
      if (!gs.length) return "";
      shownWorks++; shownItems += countOf(gs);
      return `
      <article class="co" id="co-${w.id}">
        <header class="co__head">
          <div class="co__intro">
            <p class="mono co__kicker">(${pad2(i + 1)}) · ${esc(t(w.period))}</p>
            <h3 class="co__name">${esc(w.name)}</h3>
            <p class="mono co__org">${esc(w.org)}</p>
            <ul class="co__roles">${w.roles.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
            <p class="co__summary">${esc(t(w.summary))}</p>
            ${metricsHTML(w.metrics, "co__metrics")}
            ${w.link ? `<div class="grp__links">${extLink(w.link, ui("visitSite"))}</div>` : ""}
          </div>
          ${visualHTML(w)}
        </header>
        ${gs.length > 1 ? `<nav class="co__nav" aria-label="${esc(w.name)}">${gs.map((g) =>
          `<a href="#grp-${g.id}"><span class="mono">${esc(typeLabel(g.type))}</span>${esc(t(g.title).split(" — ")[0])}</a>`).join("")}</nav>` : ""}
        <div class="co__groups">${gs.map((g) => renderGroup(w, g)).join("")}</div>
      </article>`;
    }).join("");
    $("#filterSummary").textContent = filter === "all" ? "" : fmt(ui("filterSummary"), { n: shownItems, c: shownWorks });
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
    renderWork();
    renderTimeline();
    renderCaps();
    renderSocials();
    renumber();
    observeReveal();
    if (lb.open) renderLightboxInfo();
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
  // lightbox shows one image group (lb.work / lb.group = ids)
  const lb = { open: false, work: null, group: null, index: 0, lastFocus: null };
  const lbEl = $("#lightbox");
  const lbData = () => {
    const w = SITE.works.find((x) => x.id === lb.work);
    return { w, g: w.groups.find((x) => x.id === lb.group) };
  };

  function openLightbox(workId, groupId, index = 0) {
    Object.assign(lb, { open: true, work: workId, group: groupId, index, lastFocus: document.activeElement });
    lbEl.hidden = false;
    document.body.style.overflow = "hidden";
    renderLightboxInfo();
    showImage(index);
    $(".lb-close", lbEl).focus();
  }
  function closeLightbox() {
    lbEl.hidden = true; lb.open = false;
    document.body.style.overflow = "";
    lb.lastFocus?.focus();
  }
  function showImage(i) {
    const { g } = lbData();
    const n = g.images.length;
    lb.index = (i + n) % n;
    const im = g.images[lb.index];
    const img = $("#lbImg");
    img.src = im.src;
    img.alt = `${im.caption} — ${lb.index + 1}/${n}`;
    img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    $("#lbCount").textContent = `${pad2(lb.index + 1)} / ${pad2(n)}`;
    $("#lbCaption") && ($("#lbCaption").textContent = im.caption);
    $$("#lbThumbs button").forEach((b, k) => b.setAttribute("aria-current", String(k === lb.index)));
    $(".lightbox__nav", lbEl).style.visibility = n > 1 ? "" : "hidden";
  }
  function renderLightboxInfo() {
    const { w, g } = lbData();
    $("#lbThumbs").innerHTML = g.images.length > 1
      ? g.images.map((im, k) => `<button type="button" data-thumb="${k}" aria-label="${k + 1}"><img src="${esc(im.src)}" alt=""></button>`).join("")
      : "";
    $("#lbInfo").innerHTML = `
      <p class="mono lb-brand">${esc(w.name)} · ${esc(t(w.period))} · ${esc(typeLabel(g.type))}</p>
      <h2 class="lb-title" id="lbTitle">${esc(t(g.title))}</h2>
      <p class="lb-role">${esc(w.roles.join(" · "))}</p>
      <p class="mono lb-caption" id="lbCaption"></p>
      ${g.desc ? `<div class="lb-block"><p>${esc(t(g.desc))}</p></div>` : ""}
      ${metricsHTML(w.metrics, "lb-metrics")}
      ${g.link ? `<a class="btn btn--accent lb-link" href="${esc(g.link)}" target="_blank" rel="noopener">${esc(ui("visitLink"))} <span aria-hidden="true">↗</span></a>` : ""}`;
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
    if (lbEl.hidden) return;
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
  $("#works").addEventListener("click", (e) => {
    const post = e.target.closest("[data-posts]");
    if (post) {
      const [w, g, k] = post.dataset.posts.split(":");
      openLightbox(w, g, +k);
      return;
    }
    const more = e.target.closest("[data-expand]");
    if (more) {
      const id = more.dataset.expand;
      if (expanded.has(id)) expanded.delete(id); else expanded.add(id);
      renderWork();
      const grp = document.getElementById(`grp-${id}`);
      // when collapsing a long list, bring the group header back into view
      if (!expanded.has(id) && grp.getBoundingClientRect().top < 0) grp.scrollIntoView({ block: "start" });
      $(`[data-expand="${id}"]`)?.focus({ preventScroll: true });
    }
  });

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b || b.dataset.filter === filter) return;
    filter = b.dataset.filter;
    renderWork();
    // keep the filter bar in place: jump to the top of the results
    const top = $("#workBar").getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight) $("#workIndex").scrollIntoView({ block: "start" });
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
