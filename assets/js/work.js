/* Detail page. work.html?w=<work id>[&g=<group id>]  or  work.html?type=<content type>[&g=<group id>] */
(() => {
  "use strict";
  const { $, $$, esc, pad2, fmt, t, ui, typeLabel, groupItems, groupHasContent, countOf, workUrl, visualHTML, metricsHTML, brandHTML } = Core;

  const PAGE = 12;
  const params = new URLSearchParams(location.search);
  const typeId = SITE.contentTypes.some((c) => c.id === params.get("type")) ? params.get("type") : null;
  const work = typeId ? null : SITE.works.find((w) => w.id === params.get("w")) || SITE.works[0];

  // tabs: { w: work, g: group }
  const tabs = typeId
    ? SITE.works.flatMap((w) => w.groups.filter((g) => g.type === typeId && groupHasContent(g)).map((g) => ({ w, g })))
    : work.groups.filter(groupHasContent).map((g) => ({ w: work, g }));
  let active = Math.max(0, tabs.findIndex((x) => x.g.id === params.get("g")));
  const state = { query: "", shown: PAGE };

  const fmtDate = (d) => (d ? d.split("-").reverse().join(".") : "");
  const extLink = (url, label) => `<a class="pill" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} <span aria-hidden="true">↗</span></a>`;

  /* ---------- header ---------- */
  function renderHead() {
    if (typeId) {
      const ws = new Set(tabs.map((x) => x.w.id));
      $("#pageHead").innerHTML = `
        <div class="phead__text">
          <a class="label back" href="index.html#work">← ${esc(ui("allWork"))}</a>
          <p class="label phead__kicker">${esc(ui("browseByType"))}</p>
          <h1 class="phead__name">${esc(typeLabel(typeId))}</h1>
          <p class="phead__summary">${esc(fmt(ui("typeIntro"), { c: ws.size, n: countOf(tabs.map((x) => x.g)) }))}</p>
          <div class="phead__types">${SITE.contentTypes.map((c) =>
            `<a class="tchip${c.id === typeId ? " is-active" : ""}" href="work.html?type=${c.id}">${esc(t(c.label))}</a>`).join("")}</div>
        </div>`;
      document.title = `${typeLabel(typeId)} - ${SITE.profile.name}`;
      return;
    }
    const w = work;
    $("#pageHead").innerHTML = `
      <div class="phead__text">
        <a class="label back" href="index.html#work">← ${esc(ui("allWork"))}</a>
        <p class="label phead__kicker">(${pad2(SITE.works.indexOf(w) + 1)}) · ${esc(t(w.period))}</p>
        <div class="phead__brands">${(w.brands || []).map((id) => brandHTML(id)).join("")}</div>
        <h1 class="phead__name">${esc(w.name)}</h1>
        <p class="phead__org">${esc(t(w.org))}</p>
        <p class="phead__summary">${esc(t(w.summary))}</p>
        ${metricsHTML(w.metrics, "metrics phead__metrics")}
        ${w.link ? `<div class="links">${extLink(w.link, ui("visitSite"))}</div>` : ""}
      </div>
      <div class="phead__side">
        ${visualHTML(w, "visual phead__visual")}
        <div class="phead__roles">${w.roles.map((r) => `
          <div class="prole">
            <p class="prole__title">${esc(r.title)}</p>
            <ul>${r.points.map((p) => `<li>${esc(t(p))}</li>`).join("")}</ul>
          </div>`).join("")}
        </div>
      </div>`;
    document.title = `${w.name} - ${SITE.profile.name}`;
  }

  /* ---------- tabs ---------- */
  function renderTabs() {
    $("#tabs").innerHTML = tabs.map(({ w, g }, i) => {
      const n = g.kind === "social" ? "" : groupItems(g).length;
      return `
      <button class="tab" type="button" role="tab" id="tab-${g.id}" aria-controls="panel" aria-selected="${i === active}" data-tab="${i}">
        <span class="tab__type label">${esc(typeId ? w.name : typeLabel(g.type))}</span>
        <span class="tab__title">${esc(t(g.title))}${n ? `<sup>${n}</sup>` : ""}</span>
      </button>`;
    }).join("");
  }

  /* ---------- panel ---------- */
  function articlesBody(g) {
    const items = groupItems(g);
    const q = state.query.trim().toLowerCase();
    const feat = q ? [] : items.filter((a) => a.f).sort((a, b) => a.f - b.f);
    const pool = q ? items.filter((a) => (a.t + " " + a.s).toLowerCase().includes(q)) : items.filter((a) => !a.f);
    const list = pool.slice(0, state.shown);
    return `
      ${items.length > 6 ? `
      <label class="search">
        <span class="sr-only">${esc(ui("searchPlaceholder"))}</span>
        <input type="search" id="search" value="${esc(state.query)}" placeholder="${esc(ui("searchPlaceholder"))}" autocomplete="off">
      </label>` : ""}
      ${feat.length ? `
      <ul class="feat">${feat.map((a) => `
        <li class="feat__item reveal">
          <a href="${esc(a.u)}" target="_blank" rel="noopener">
            <span class="feat__media">${a.i ? `<img src="${esc(a.i)}" alt="" loading="lazy">` : ""}</span>
            <span class="feat__meta label"><span>${esc(a.s)}</span><span>${fmtDate(a.d)}</span></span>
            <span class="feat__title">${esc(a.t)}</span>
            <span class="feat__cta label">${esc(ui("readArticle"))} <span class="feat__arrow" aria-hidden="true">↗</span></span>
          </a>
        </li>`).join("")}
      </ul>` : ""}
      ${list.length ? `
      <ol class="rows" id="rows">${list.map((a) => `
        <li><a href="${esc(a.u)}" target="_blank" rel="noopener">
          <span class="rows__date label">${fmtDate(a.d)}</span>
          <span class="rows__sec label">${esc(a.s)}</span>
          <span class="rows__title">${esc(a.t)}</span>
          <span class="rows__go label">${esc(ui("readArticle"))} ↗</span>
        </a></li>`).join("")}
      </ol>` : q ? `<p class="empty">${esc(ui("noResults"))}</p>` : ""}
      ${pool.length > list.length ? `<button class="more label" type="button" data-more>${esc(fmt(ui("showMore"), { n: Math.min(PAGE, pool.length - list.length) }))} <span aria-hidden="true">↓</span></button>` : ""}`;
  }

  function postsBody(w, g) {
    return `
      <ul class="posts${g.images.length < 5 ? " posts--wide" : ""}">${g.images.map((im, k) => `
        <li class="reveal"><button type="button" class="posts__item" data-post="${k}" aria-label="${esc(im.caption)}">
          <img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy">
          <span class="posts__cap label">${esc(im.caption)}</span>
        </button></li>`).join("")}
      </ul>
      ${g.link ? `<div class="links">${extLink(g.link, ui("visitLink"))}</div>` : ""}`;
  }

  function socialBody(g) {
    const growth = g.growth?.length
      ? `<div class="growth__items">${g.growth.map((x) => `<div class="metric"><b><span data-count="${esc(x.value)}">${esc(x.value)}</span></b><span>${esc(t(x.label))}</span></div>`).join("")}</div>`
      : `<p class="growth__pending">${esc(ui("growthPending"))}</p>`;
    return `
      <div class="channels">${g.channels.map((c) => `
        <div class="channel reveal">
          <p class="channel__brand">${esc(c.brand)}</p>
          <p class="channel__note label">${esc(t(c.note))}</p>
          ${metricsHTML(c.metrics, "metrics channel__metrics")}
          <div class="links">${c.links.map((l) => extLink(l.url, l.label)).join("")}</div>
        </div>`).join("")}
      </div>
      <div class="growth${g.growth?.length ? "" : " is-empty"}">
        <p class="label growth__title">${esc(ui("growthTitle"))}</p>
        ${growth}
      </div>`;
  }

  function renderPanel() {
    const { w, g } = tabs[active];
    const items = groupItems(g);
    const unit = g.kind === "articles" ? ui("articles") : g.kind === "posts" ? ui("images") : "";
    $("#panel").setAttribute("aria-labelledby", `tab-${g.id}`);
    $("#panel").innerHTML = `
      <header class="panel__head">
        <div>
          <p class="label panel__kicker"><span class="tag">${esc(typeLabel(g.type))}</span>${typeId ? `<a href="${workUrl(w.id, g.id)}">${esc(w.name)} ↗</a>` : ""}</p>
          <h2 class="panel__title">${esc(t(g.title))}${g.sub ? ` <em>${esc(t(g.sub))}</em>` : ""}</h2>
          ${g.desc ? `<p class="panel__desc">${esc(t(g.desc))}</p>` : ""}
        </div>
        ${unit ? `<span class="label panel__count">${items.length} ${esc(unit)}</span>` : ""}
      </header>
      <div class="panel__body">${g.kind === "articles" ? articlesBody(g) : g.kind === "posts" ? postsBody(w, g) : socialBody(g)}</div>`;
  }

  /* ---------- prev / next workplace ---------- */
  function renderPager() {
    if (typeId) { $("#pager").innerHTML = ""; return; }
    const i = SITE.works.indexOf(work), n = SITE.works.length;
    const card = (w, label, cls) => `
      <a class="pager__item ${cls}" href="${workUrl(w.id)}">
        <span class="label">${esc(label)}</span>
        <span class="pager__name">${esc(w.name)}</span>
        <span class="label pager__period">${esc(t(w.period))}</span>
      </a>`;
    $("#pager").innerHTML = card(SITE.works[(i - 1 + n) % n], `← ${ui("prevWork")}`, "pager__item--prev")
      + card(SITE.works[(i + 1) % n], `${ui("nextWork")} →`, "pager__item--next");
  }

  function select(i, { focus = false } = {}) {
    active = i; state.query = ""; state.shown = PAGE;
    renderTabs(); renderPanel(); Core.observe();
    const p = new URLSearchParams(location.search);
    p.set("g", tabs[i].g.id);
    history.replaceState(null, "", `?${p}`);
    if (focus) $(`#tab-${tabs[i].g.id}`).focus();
    const top = $("#tabs").getBoundingClientRect().top;
    if (top < 0) $("#tabsBar").scrollIntoView({ block: "start" });
  }

  Core.init(() => { renderHead(); renderTabs(); renderPanel(); renderPager(); });

  /* ---------- interactions ---------- */
  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tab]");
    if (b) select(+b.dataset.tab);
  });
  $("#tabs").addEventListener("keydown", (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) { e.preventDefault(); select((active + d + tabs.length) % tabs.length, { focus: true }); }
  });

  $("#panel").addEventListener("input", (e) => {
    if (e.target.id !== "search") return;
    state.query = e.target.value; state.shown = PAGE;
    const pos = e.target.selectionStart;
    renderPanel(); Core.observe();
    const s = $("#search"); s.focus(); s.setSelectionRange(pos, pos);
  });
  $("#panel").addEventListener("click", (e) => {
    if (e.target.closest("[data-more]")) {
      state.shown += PAGE;
      const y = window.scrollY;
      renderPanel(); Core.observe(); window.scrollTo(0, y);
      return;
    }
    const post = e.target.closest("[data-post]");
    if (post) openLightbox(+post.dataset.post);
  });

  /* ---------- lightbox (image groups) ---------- */
  const lbEl = $("#lightbox");
  const lb = { index: 0, lastFocus: null };
  const lbGroup = () => tabs[active];

  function openLightbox(index) {
    lb.lastFocus = document.activeElement;
    lbEl.hidden = false;
    document.body.style.overflow = "hidden";
    const { w, g } = lbGroup();
    $("#lbThumbs").innerHTML = g.images.length > 1
      ? g.images.map((im, k) => `<button type="button" data-thumb="${k}" aria-label="${k + 1}"><img src="${esc(im.src)}" alt=""></button>`).join("") : "";
    $("#lbInfo").innerHTML = `
      <p class="label lb-brand">${esc(w.name)} · ${esc(t(w.period))}</p>
      <h2 class="lb-title" id="lbTitle">${esc(t(g.title))}</h2>
      <p class="label lb-caption" id="lbCaption"></p>
      ${g.desc ? `<p class="lb-desc">${esc(t(g.desc))}</p>` : ""}
      ${g.link ? `<a class="btn btn--accent lb-link" href="${esc(g.link)}" target="_blank" rel="noopener">${esc(ui("visitLink"))} <span aria-hidden="true">↗</span></a>` : ""}`;
    show(index);
    $(".lb-close", lbEl).focus();
  }
  function closeLightbox() { lbEl.hidden = true; document.body.style.overflow = ""; lb.lastFocus?.focus(); }
  function show(i) {
    const { g } = lbGroup();
    const n = g.images.length;
    lb.index = (i + n) % n;
    const im = g.images[lb.index];
    const img = $("#lbImg");
    img.src = im.src; img.alt = `${im.caption} - ${lb.index + 1}/${n}`;
    img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    $("#lbCount").textContent = `${pad2(lb.index + 1)} / ${pad2(n)}`;
    $("#lbCaption").textContent = im.caption;
    $$("#lbThumbs button").forEach((b, k) => b.setAttribute("aria-current", String(k === lb.index)));
    $(".lightbox__nav", lbEl).style.visibility = n > 1 ? "" : "hidden";
  }
  lbEl.addEventListener("click", (e) => {
    const act = e.target.closest("[data-lb]")?.dataset.lb;
    if (act === "close") closeLightbox();
    else if (act === "prev") show(lb.index - 1);
    else if (act === "next") show(lb.index + 1);
    const th = e.target.closest("[data-thumb]");
    if (th) show(+th.dataset.thumb);
  });
  let touchX = null;
  $(".lightbox__figure").addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  $(".lightbox__figure").addEventListener("touchend", (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) show(lb.index + (dx < 0 ? 1 : -1));
    touchX = null;
  });
  document.addEventListener("keydown", (e) => {
    if (lbEl.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") show(lb.index - 1);
    else if (e.key === "ArrowRight") show(lb.index + 1);
    else if (e.key === "Tab") {
      const f = $$("button, a[href]", lbEl).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
