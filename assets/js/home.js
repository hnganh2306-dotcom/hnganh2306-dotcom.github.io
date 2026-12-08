/* Home page: hero contacts, highlights, about, tools, experience & work cards, capabilities. */
(() => {
  "use strict";
  const { $, $$, esc, pad2, t, ui, typeLabel, groupItems, groupHasContent, countOf, workUrl, visualHTML, metricsHTML } = Core;

  const marquee = (items) => { const once = items.map((s) => `<span>${esc(s)}</span>`).join(""); return once + once; };

  function renderContacts() {
    const p = SITE.profile;
    const tel = (p.phone || "").replace(/[^\d+]/g, "");
    $("#contactCards").innerHTML = `
      <div class="ccard">
        <span class="ccard__label mono">${esc(ui("email"))}</span>
        <a class="ccard__value" href="mailto:${esc(p.email)}">${esc(p.email)}</a>
        <button class="ccard__act mono" type="button" data-copy="${esc(p.email)}">${esc(ui("copy"))}</button>
      </div>
      ${p.phone ? `
      <div class="ccard">
        <span class="ccard__label mono">${esc(ui("phone"))}</span>
        <a class="ccard__value" href="tel:${esc(tel)}">${esc(p.phone)}</a>
        <a class="ccard__act mono" href="tel:${esc(tel)}">${esc(ui("call"))}</a>
      </div>` : ""}
      <div class="ccard">
        <span class="ccard__label mono">${esc(ui("basedIn"))}</span>
        <span class="ccard__value">${esc(t(p.location))}</span>
      </div>`;
  }

  function renderHighlights() {
    $("#highlights").innerHTML = SITE.highlights.map((h, i) => `
      <a class="hl hl--${h.size || "md"} reveal" href="${esc(h.href)}" style="--d:${i * 60}ms">
        <span class="hl__value"><span data-count="${esc(h.value)}">${esc(h.value)}</span></span>
        <span class="hl__label">${esc(t(h.label))}</span>
        <span class="hl__go" aria-hidden="true">↗</span>
      </a>`).join("");
  }

  function renderDetails() {
    const body = (c) => c.type === "list"
      ? `<ul class="detail__list">${c.items.map((e) => `<li><b>${esc(t(e.title))}</b><span>${esc(t(e.meta))}</span></li>`).join("")}</ul>`
      : `<ul class="detail__bullets">${c.items.map((s) => `<li>${esc(t(s))}</li>`).join("")}</ul>`;
    $("#details").innerHTML = SITE.details.map((c) => `
      <div class="detail reveal"><h4>${esc(t(c.title))}</h4>${body(c)}</div>`).join("");
  }

  function renderTools() {
    $("#tools").innerHTML = SITE.tools.map((grp) => `
      <div class="tgroup reveal">
        <p class="mono tgroup__label">${esc(t(grp.label))}</p>
        <ul class="tgroup__items">${grp.items.map((x) => `
          <li class="tool" style="${x.color ? `--brand:${x.color}` : ""}">
            ${x.icon
              // mask set inline so the url resolves against the page, not the stylesheet
              ? `<span class="tool__icon" aria-hidden="true"><i style="-webkit-mask-image:url(assets/img/tools/${x.icon}.svg);mask-image:url(assets/img/tools/${x.icon}.svg)"></i></span>`
              : `<span class="tool__badge" aria-hidden="true">${esc(x.badge || x.name[0])}</span>`}
            <span class="tool__name">${esc(x.name)}</span>
          </li>`).join("")}
        </ul>
      </div>`).join("");
  }

  function renderWork() {
    $("#works").innerHTML = SITE.works.map((w, i) => {
      const gs = w.groups.filter(groupHasContent);
      const points = w.roles.map((r) => r.points[0]).slice(0, 3);
      return `
      <article class="wcard reveal">
        <a class="wcard__visual" href="${workUrl(w.id)}" tabindex="-1" aria-hidden="true">${visualHTML(w)}</a>
        <div class="wcard__body">
          <p class="mono wcard__kicker"><span>(${pad2(i + 1)})</span><span>${esc(t(w.period))}</span></p>
          <h3 class="wcard__name"><a href="${workUrl(w.id)}">${esc(w.name)}</a></h3>
          <p class="mono wcard__org">${esc(w.org)}</p>
          <ul class="roles">${w.roles.map((r) => `<li>${esc(r.title)}</li>`).join("")}</ul>
          <ul class="wcard__points">${points.map((p) => `<li>${esc(t(p))}</li>`).join("")}</ul>
          ${metricsHTML(w.metrics, "metrics wcard__metrics")}
          <div class="wcard__groups">
            <span class="mono wcard__groups-label">${esc(ui("groupsLabel"))}</span>
            ${gs.map((g) => `<a class="gchip" href="${workUrl(w.id, g.id)}">${esc(t(g.title))}${g.kind === "social" ? "" : `<sup>${groupItems(g).length}</sup>`}</a>`).join("")}
          </div>
          <a class="btn btn--accent wcard__cta" href="${workUrl(w.id)}">${esc(ui("viewDetail"))} <span aria-hidden="true">→</span></a>
        </div>
      </article>`;
    }).join("");

    // content-type shortcuts: aggregated pages across workplaces
    const all = SITE.works.flatMap((w) => w.groups.filter(groupHasContent));
    $("#typeLinks").innerHTML = SITE.contentTypes.map((c) => {
      const gs = all.filter((g) => g.type === c.id);
      return gs.length ? `<a class="tchip" href="work.html?type=${c.id}">${esc(t(c.label))}<sup>${countOf(gs) || gs.length}</sup> <span aria-hidden="true">↗</span></a>` : "";
    }).join("");
  }

  function renderCaps() {
    $("#caps").innerHTML = SITE.capabilities.map((c, i) => `
      <div class="cap reveal">
        <span class="cap__num mono">(${pad2(i + 1)})</span>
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

  function renumber() {
    $$("main > section .sec-num").forEach((el, i) => { el.textContent = pad2(i + 1); });
    [".nav__links a", ".mobile-menu a"].forEach((sel) => $$(sel).forEach((a, i) => { $(".num, em", a).textContent = pad2(i + 1); }));
  }

  Core.init(() => {
    $("#skillsMarquee").innerHTML = marquee(SITE.skills);
    $("#clientsMarquee").innerHTML = marquee(SITE.clients);
    renderContacts();
    renderHighlights();
    renderDetails();
    renderTools();
    renderWork();
    renderCaps();
    renderSocials();
    renumber();
  });

  // copy email with feedback
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { location.href = `mailto:${b.dataset.copy}`; return; }
    b.textContent = ui("copied"); b.classList.add("is-done");
    setTimeout(() => { b.textContent = ui("copy"); b.classList.remove("is-done"); }, 1600);
  });
})();
