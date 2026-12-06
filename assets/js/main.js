/* ==========================================================================
   Baran Davutoğlu — site behaviour
   Content comes from data.js (window.SITE). No libraries.
   ========================================================================== */
(() => {
  "use strict";

  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shotParams = new URLSearchParams(location.search);
  const isShot = shotParams.has("shot");
  if (isShot) document.documentElement.classList.add("shot");

  /* ---------- language ---------- */
  let lang = localStorage.getItem("bd-lang") || "en";
  if (!S.i18n[lang]) lang = "en";
  const t = (k) => S.i18n[lang][k] ?? S.i18n.en[k] ?? k;
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.en : v);
  const T = (v) => { const s = L(v); return /TBC/.test(String(s)) ? `<span class="tbc">${esc(s)}</span>` : esc(s); };

  /* typewriter: wrap every character so CSS can fade them in one by one */
  function splitTyped() {
    let i = 0;
    $$(".tw").forEach((p) => {
      // each word stays whole (so "Berlin-based" never splits at the hyphen)
      const words = p.textContent.split(" ").map((w) => `<span class="w">${[...w].map((c) => `<span class="c" style="--i:${i++}">${esc(c)}</span>`).join("")}</span>`);
      p.innerHTML = `<span class="hlw">${words.join(" ")}</span>`;
    });
    return i;
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    const n = splitTyped();
    return n;
  }

  /* ---------- media ---------- */
  function placeholder(p) {
    const d = document.createElement("div");
    d.className = "ph";
    const [c0, c1, c2] = p.tone || ["#eee", "#ccc", "#ddd"];
    d.style.cssText = `--c0:${c0};--c1:${c1};--c2:${c2}`;
    d.innerHTML = `<span class="ph__s">${esc(L(S.series[p.series]))}</span><span class="ph__t">${esc(p.title)}</span>`;
    return d;
  }
  function mediaFor(p) {
    const v = p.video || {};
    if (v.preview) {
      const el = document.createElement("video");
      Object.assign(el, { src: v.preview, muted: true, loop: true, playsInline: true, preload: "none" });
      el.setAttribute("muted", ""); el.setAttribute("playsinline", "");
      if (v.poster) el.poster = v.poster;
      return el;
    }
    if (v.poster) { const img = new Image(); img.src = v.poster; img.alt = ""; img.loading = "lazy"; img.decoding = "async"; return img; }
    return placeholder(p);
  }

  /* ---------- work ---------- */
  const work = S.work.map((p, i) => ({ ...p, no: String(i + 1).padStart(2, "0") }));
  let filter = "all";
  const visibleWork = () => work.filter((p) => filter === "all" || p.series === filter);

  function renderFilters() {
    const count = (s) => work.filter((p) => s === "all" || p.series === s).length;
    if (!$(".filters")) return;  // filters removed: Work shows everything
    $(".filters").innerHTML = ["all", ...Object.keys(S.series)].map((k) =>
      `<button type="button" data-filter="${k}" aria-pressed="${k === filter}">${esc(k === "all" ? t("work.all") : L(S.series[k]))}<sup>${count(k)}</sup></button>`
    ).join("");
  }

  function renderWorks() {
    if ($(".work__n")) $(".work__n").textContent = work.length;
    $("#works").innerHTML = work.map((p) => `
      <article class="wk" id="w-${p.id}" data-id="${p.id}" data-series="${p.series}">
        <h3 class="wk__title"><i>${p.no}</i>${esc(p.title)}</h3>
        <button type="button" class="wk__media" aria-label="${esc(t("work.view"))}: ${esc(p.title)}"><span class="wk__view">${esc(t("work.view"))} →</span></button>
        <div class="wk__cap">
          <p class="wk__meta">${esc(L(p.type))} · <span>${esc(p.role)}</span></p>
          <p class="wk__text">${esc(L(p.text))}</p>
          ${p.facts ? `<p class="wk__facts">${p.facts.map(([k, v]) => `<span>${esc(k)}: <b>${T(v)}</b></span>`).join("")}</p>` : ""}
        </div>
      </article>`).join("");
    $$(".wk").forEach((a) => {
      const p = work.find((w) => w.id === a.dataset.id);
      const box = $(".wk__media", a);
      box.prepend(mediaFor(p));
      // vertical (9:16) films sit inside a soft, blurred copy of their own poster
      if (p.video?.vertical && p.video.poster) { box.classList.add("is-vertical"); box.style.setProperty("--poster", `url("${new URL(p.video.poster, location.href).href}")`); }
    });
    $("#side-works").innerHTML = work.map((p, i) =>
      `<li data-series="${p.series}" style="--d:${i + 3}"><a href="#w-${p.id}" data-id="${p.id}"><b>•</b>${esc(p.title)}</a></li>`).join("");
    applyFilter(false);
  }

  function applyFilter(animate = true) {
    $$(".wk").forEach((a) => {
      const show = filter === "all" || a.dataset.series === filter;
      a.classList.toggle("is-hidden", !show);
      if (show && animate && !reduce) { a.classList.remove("is-in"); void a.offsetWidth; requestAnimationFrame(() => a.classList.add("is-in")); }
    });
    $$("#side-works li").forEach((li) => li.classList.toggle("is-hidden", filter !== "all" && li.dataset.series !== filter));
    $$(".filters button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.filter === filter));
  }

  // previews play only while on screen (saves battery and data)
  const vio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target.querySelector("video"); if (!v) return;
    e.isIntersecting ? v.play().catch(() => {}) : v.pause();
  }), { threshold: 0.25 });

  /* ---------- project view ---------- */
  const pv = $("#pv");
  let pvIndex = -1, lastFocus = null;
  // KOF videos open in the same project view, as their own list
  const kofItems = (S.kof.videos || []).map((v, i) => ({
    ...v, no: String(i + 1).padStart(2, "0"), role: "Founder / Creative Director", label: "KOF Project",
    facts: [["Producer", "KOF Project — Baran Davutoğlu"], ["Agency", "The Others Agency"], ...(v.who !== "KOF Project" ? [["Partner", v.who]] : [])],
    video: { poster: `media/${v.id}/poster.jpg`, preview: `media/${v.id}/preview.mp4`, src: `media/${v.id}/full.mp4`, vertical: true }
  }));
  let pvListName = "work";
  const pvList = () => (pvListName === "kof" ? kofItems : visibleWork());
  const listOf = (id) => (kofItems.some((k) => k.id === id) ? "kof" : "work");

  function renderPV() {
    const list = pvList(), p = list[pvIndex];
    const v = p.video || {};
    const media = $(".pv__media", pv);
    media.replaceChildren();
    media.classList.toggle("is-vertical", !!v.vertical);
    if (v.vimeo) {
      media.innerHTML = `<iframe src="https://player.vimeo.com/video/${encodeURIComponent(v.vimeo)}?autoplay=1&dnt=1&title=0&byline=0&portrait=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(p.title)}"></iframe>`;
    } else if (v.src) {
      const el = document.createElement("video");
      Object.assign(el, { src: v.src, controls: true, playsInline: true, autoplay: true, preload: "auto" });
      if (v.poster) el.poster = v.poster;
      media.append(el);
    } else {
      media.append(placeholder(p));
      media.insertAdjacentHTML("beforeend", `<span class="pv__pending">${esc(t("p.pending"))}</span>`);
    }
    $(".pv__count", pv).textContent = `${p.no} / ${String(list.length).padStart(2, "0")} — ${p.label || L(S.series[p.series])}`;
    $(".pv__title", pv).textContent = p.title;
    $(".pv__type", pv).textContent = `${L(p.type)} · ${p.role}`;
    $(".pv__text", pv).textContent = L(p.text);
    $(".pv__facts", pv).innerHTML = [[t("p.role"), p.role], ...(p.facts || [])].map(([k, val]) => `<dt>${esc(k)}</dt><dd>${T(val)}</dd>`).join("");
    const link = $(".pv__link", pv);
    link.parentElement.hidden = !p.link || !!(v.src || v.vimeo);
    if (p.link) link.href = p.link;
    pv.classList.remove("is-ready");
    requestAnimationFrame(() => requestAnimationFrame(() => pv.classList.add("is-ready")));
    $(".pv__scroll", pv).scrollTop = 0;
    history.replaceState({ pv: p.id }, "", `#work/${p.id}`);
  }

  /* Opening a project adds a history entry, so the browser's Back button
     (and the phone's back swipe) closes it and returns to the page. */
  let pvPushed = false;
  function openPV(id, { push = true } = {}) {
    pvListName = listOf(id);
    pvIndex = Math.max(0, pvList().findIndex((p) => p.id === id));
    if (pv.hidden) lastFocus = document.activeElement;
    if (push) { history.pushState({ pv: id }, "", `#work/${id}`); pvPushed = true; }
    pv.hidden = false;
    document.documentElement.classList.add("no-scroll");
    renderPV();
    requestAnimationFrame(() => pv.classList.add("is-open"));
    $(".js-pv-close", pv).focus({ preventScroll: true });
  }
  function hidePV(updateUrl) {
    if (pv.hidden) return;
    pv.classList.remove("is-open", "is-ready");
    document.documentElement.classList.remove("no-scroll");
    $$("video", pv).forEach((v) => v.pause());
    if (updateUrl) { const id = pvList()[pvIndex]?.id; history.replaceState(null, "", pvListName === "kof" ? "#kof" : id ? `#w-${id}` : "#work"); }
    setTimeout(() => { if (!pv.classList.contains("is-open")) { pv.hidden = true; $(".pv__media", pv).replaceChildren(); } }, reduce ? 0 : 600);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  // Close / Esc: step back through history if we added an entry, otherwise just close
  function closePV() {
    if (pv.hidden) return;
    if (pvPushed) { pvPushed = false; history.back(); } else hidePV(true);
  }
  addEventListener("popstate", (e) => {
    const id = e.state && e.state.pv;
    if (id && (work.some((p) => p.id === id) || kofItems.some((k) => k.id === id))) { openPV(id, { push: false }); pvPushed = true; }
    else { pvPushed = false; hidePV(false); }
  });
  const stepPV = (d) => { const n = pvList().length; pvIndex = (pvIndex + d + n) % n; renderPV(); };

  /* ---------- KOF ---------- */
  function renderKOF() {
    const k = S.kof;
    $(".js-kof-years").innerHTML = T(k.years);
    $(".js-kof-yt").href = k.youtube; $(".js-kof-ig").href = k.instagram;
    $("#stats").innerHTML = k.stats.map((s) => `
      <li data-reveal>
        <span class="stat__v">${s.prefix || ""}<span data-count="${s.value}">${s.value}</span>${s.suffix || ""}</span>
        <span class="stat__l">${esc(L(s.label))}</span>
      </li>`).join("");
    $("#hl").innerHTML = k.highlights.map((h, i) => `
      <li data-reveal>
        <span class="hl__no">${String(i + 1).padStart(2, "0")}</span>
        <span class="hl__what">${esc(L(h.what))}</span>
        <span class="hl__who">${esc(L(h.who) || "")}</span>
        <span class="hl__txt">${esc(h[lang] || h.en)}</span>
      </li>`).join("");
    $("#kof-videos").innerHTML = kofItems.map((k) => `
      <li data-reveal>
        <button type="button" class="kofv__media" data-kof="${k.id}" aria-label="${esc(t("work.view"))}: ${esc(k.title)}"><span class="wk__view">${esc(t("work.view"))} →</span></button>
        <p class="kofv__t">${esc(k.title)}</p>
        <p class="kofv__s">${esc(L(k.type))} · ${esc(k.who)}</p>
      </li>`).join("");
    $$(".kofv__media").forEach((b) => { b.prepend(mediaFor(kofItems.find((k) => k.id === b.dataset.kof))); vio.observe(b); });
    $("#brands").innerHTML = k.brands.map((b) => `<span>${esc(b)}</span>`).join(" ");
  }
  function countUp(el) {
    const end = +el.dataset.count;
    if (reduce || isShot) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1800;
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(end * (k === 1 ? 1 : 1 - Math.pow(2, -10 * k)));
      if (k < 1) requestAnimationFrame(tick);
    };
    el.textContent = "0"; requestAnimationFrame(tick);
  }

  /* ---------- NOW ---------- */
  const berlinDay = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  function renderNow() {
    const n = S.now, date = new Date(n.date);
    $(".now__ep").textContent = n.episode;
    $(".js-now-date").textContent = new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", { timeZone: "Europe/Berlin", weekday: "short", day: "numeric", month: "long", year: "numeric" }).format(date) + (n.time ? `, ${n.time}` : "");
    const go = $(".js-now-link"); if (go && n.link && n.link !== "#") go.href = n.link;
    $(".js-now-venue").innerHTML = T(n.venue);
    $(".js-now-ex").innerHTML = n.exhibition.map((a) => `<li>${esc(a)}</li>`).join("");
    $(".js-now-dj").innerHTML = n.djs.map((a) => `<li>${esc(a)}</li>`).join("");
    const [a, b] = [berlinDay(new Date()), berlinDay(date)].map((s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); });
    const diff = Math.round((b - a) / 864e5);
    const st = $(".js-now-status");
    st.classList.toggle("is-past", diff < 0);
    st.textContent = diff < 0 ? t("now.past") : diff === 0 ? t("now.today") : diff === 1 ? t("now.tomorrow") : t("now.in").replace("{n}", diff);
  }

  /* ---------- INFO / CV / CONTACT ---------- */
  function renderRest() {
    $("#services").innerHTML = S.services[lang].map((s) => `<li>${esc(s)}</li>`).join("");
    $("#cv-exp").innerHTML = S.cv.experience.map((e) => `
      <li><span class="y">${T(e.years)}</span><div class="x">
        <b>${esc(L(e.title))}</b><span class="r">${esc(L(e.role))} — ${T(e.place)}</span>${e.en ? `<p>${esc(e[lang] || e.en)}</p>` : ""}
        ${e.points ? `<ul class="pts">${(e.points[lang] || e.points.en).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${e.projects ? `<p class="prj"><span>${lang === "de" ? "Auswahl" : "Selected"}:</span> ${e.projects.map((x, i, all) => `<span class="nb">${esc(x)}${i < all.length - 1 ? " ·" : ""}</span>`).join(" ")}</p>` : ""}
      </div></li>`).join("");
    $("#cv-awards").innerHTML = S.cv.awards[lang].map((s) => `<li>${esc(s)}</li>`).join("");
    $("#cv-skills").innerHTML = S.services[lang].map((s) => `<li>${esc(s)}</li>`).join("");
    // each brand stays on one line; the dot travels with the name before it
    $("#cv-clients").innerHTML = S.kof.brands.map((b, i, all) => `<span class="nb">${esc(b)}${i < all.length - 1 ? " ·" : ""}</span>`).join(" ");
    $(".js-cv-tools").innerHTML = (S.cv.tools || []).map((x) => `<li>${esc(x)}</li>`).join("");
    $(".js-cv-lang").innerHTML = (S.cv.languages[lang] || S.cv.languages.en).map((x) => `<li>${esc(x)}</li>`).join("");
    const mu = S.cv.music;
    $(".js-cv-music").innerHTML = `<b class="mu">${esc(mu.title)}</b><br>${esc(L(mu.role))}`;

    const p = S.person;
    $$(".js-email").forEach((a) => { a.href = `mailto:${p.email}`; a.textContent = p.email; });
    $$(".js-email-link").forEach((a) => (a.href = `mailto:${p.email}`));
    $$(".js-link").forEach((a) => {
      const l = p.links.find((x) => x.label === a.dataset.link);
      if (l) { a.href = l.href; a.classList.toggle("tbc", !!l.tbc); if (l.href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; } }
    });
    $("#links").innerHTML = p.links.map((l) => `<li><a class="arrow${l.tbc ? " tbc" : ""}" href="${esc(l.href)}"${l.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}><i>→</i>${esc(l.label)}</a></li>`).join("");
  }

  function fitEmail() {
    const a = $("[data-fit-email]"); if (!a) return;
    a.style.display = "inline-block"; a.style.fontSize = "100px";
    const w = a.parentElement.clientWidth / a.scrollWidth;
    a.style.fontSize = Math.min(64, Math.floor(100 * w * 0.98)) + "px";
    a.style.display = "";
  }

  function renderAll() {
    renderFilters(); renderWorks(); renderKOF(); renderNow(); renderRest();
    $$(".wk").forEach((a) => vio.observe(a));
    requestAnimationFrame(fitEmail);
  }

  /* ---------- reveals ---------- */
  let io;
  function revealNew() {
    $$("[data-reveal], [data-clip], [data-rise], .wk, [data-count]")
      .filter((el) => !el.classList.contains("is-in") && !el.dataset.watch)
      .forEach((el) => { el.dataset.watch = 1; io.observe(el); });
  }
  function initReveal() {
    io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      if (e.target.dataset.count) countUp(e.target);
      io.unobserve(e.target);
    }), { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    revealNew();
  }

  /* ---------- sidebar: active state + mobile menu ---------- */
  function initSide() {
    const side = $("#side"), btn = $(".side__menu");
    $$(".side__body > *").forEach((el, i) => el.style.setProperty("--d", i));
    requestAnimationFrame(() => side.classList.add("is-in"));

    const setMenu = (open) => {
      side.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open);
      $("span", btn).textContent = open ? t("nav.close") : t("nav.menu");
      document.documentElement.classList.toggle("no-scroll", open);
    };
    btn.addEventListener("click", () => setMenu(!side.classList.contains("is-open")));
    side.addEventListener("click", (e) => { if (e.target.closest(".side__body a[href^='#']")) setMenu(false); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && side.classList.contains("is-open")) setMenu(false); });

    // highlight the section and the project currently on screen
    const navs = $$(".nv");
    const sio = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = e.target.id === "top" ? "" : e.target.id;
      navs.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id));
      if (id !== "work") $$("#side-works a.is-active").forEach((a) => a.classList.remove("is-active"));
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main > section, main > footer").forEach((s) => sio.observe(s));

    const wio = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting || !$('.nv[href="#work"]').classList.contains("is-active")) return;
      $$("#side-works a").forEach((a) => a.classList.toggle("is-active", a.dataset.id === e.target.dataset.id));
    }), { rootMargin: "-40% 0px -55% 0px" });
    $$(".wk").forEach((w) => wio.observe(w));
  }

  /* ---------- legal ---------- */
  const LEGAL = {
    imprint: { h: "Impressum", body: `
      <h3>Angaben gemäß § 5 DDG</h3><p>Baran Davutoğlu<br>Boddinstraße 20<br>12053 Berlin<br>Deutschland</p>
      <h3>Kontakt</h3><p>E-Mail: <span class="js-email-txt"></span><br>Telefon: +49 176 145 837 43</p>
      <h3>Verantwortlich für den Inhalt</h3><p>Baran Davutoğlu, Anschrift wie oben.</p>` },
    privacy: { h: "Datenschutz", body: `
      <h3>Verantwortlicher</h3><p>Baran Davutoğlu, Boddinstraße 20, 12053 Berlin, Deutschland. E-Mail: <span class="js-email-txt"></span></p>
      <h3>Allgemein</h3><p>Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Dienste. Die gewählte Sprache wird nur lokal in deinem Browser gespeichert (localStorage) und nicht übertragen.</p>
      <h3>Hosting</h3><p>Diese Website wird über GitHub Pages bereitgestellt, einen Dienst der GitHub, Inc. (San Francisco, USA). Beim Aufruf der Website verarbeitet GitHub technisch notwendige Server-Logs (IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser), um die Website sicher auszuliefern. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Dabei können Daten in die USA übermittelt werden; Grundlage dafür sind das EU-US Data Privacy Framework bzw. die EU-Standardvertragsklauseln (Art. 45, 46 DSGVO).</p>
      <h3>Schriften</h3><p>Alle Schriften werden direkt von diesem Server geladen; es besteht keine Verbindung zu Google Fonts oder anderen Anbietern.</p>
      <h3>Videos</h3><p>Alle Videos werden direkt von diesem Server geladen; es werden keine externen Videoplattformen eingebunden.</p>
      <h3>Externe Links</h3><p>Links zu Instagram, YouTube und Luma öffnen die jeweiligen Seiten erst nach deinem Klick. Für die Datenverarbeitung dort gelten die Datenschutzerklärungen dieser Anbieter.</p>
      <h3>Kontakt per E-Mail oder Telefon</h3><p>Deine Angaben werden nur zur Bearbeitung deiner Anfrage genutzt und danach gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen. Rechtsgrundlage: Art. 6 Abs. 1 lit. b bzw. f DSGVO.</p>
      <h3>Deine Rechte</h3><p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der Berliner Beauftragten für Datenschutz und Informationsfreiheit.</p>` }
  };
  function initLegal() {
    const dlg = $("#legal");
    $$("[data-legal]").forEach((b) => b.addEventListener("click", () => {
      const d = LEGAL[b.dataset.legal];
      $("#legal-h").textContent = d.h;
      $(".legal__body", dlg).innerHTML = d.body;
      $$(".js-email-txt", dlg).forEach((e) => (e.textContent = S.person.email));
      dlg.showModal();
    }));
    $(".js-legal-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  /* ---------- intro typing ---------- */
  function playIntro(nChars) {
    const intro = $(".intro");
    if (isShot) { intro.classList.add("is-in", "is-typed"); return; }
    intro.classList.remove("is-in", "is-typed");
    void intro.offsetWidth;
    intro.classList.add("is-in");
    const ms = reduce || isShot ? 0 : 300 + nChars * 16 + 200;
    setTimeout(() => intro.classList.add("is-typed"), ms);
  }

  /* ---------- crossfader: drifts A → centre → B on its own, can be played; sets the roles' weights ---------- */
  function initFader() {
    const f = $(".xfader"), roles = $(".intro__roles"), track = $(".xfader__track");
    if (!f) return;
    const KW = 32;
    let p = 0, from = 0, target = 0, t0 = 0, dur = 0, phase = "hold", holdUntil = performance.now() + 2200, resumeAt = 0, i = 1, drag = false, visible = true;
    const set = (v) => {
      p = Math.max(-1, Math.min(1, v));
      f.style.setProperty("--x", (p * (track.clientWidth - KW) / 2).toFixed(2) + "px");
      // centre: both 580; full A: Creative Producer 800 / Project Manager 360; full B the other way round
      roles.style.setProperty("--wa", Math.round(580 - 220 * p));
      roles.style.setProperty("--wb", Math.round(580 + 220 * p));
      f.setAttribute("aria-valuenow", Math.round(p * 100));
      f.setAttribute("aria-valuetext", p < -0.15 ? "A: Creative Producer" : p > 0.15 ? "B: Project Manager" : "centre");
    };
    set(0);
    addEventListener("resize", () => set(p));
    // [where to go, how long to rest there (ms)]
    const seq = [[0, 1800], [-1, 1700], [0, 1600], [1, 1200], [0.4, 220], [0.8, 600], [0, 1800], [-0.55, 900], [0, 1400]];
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const loop = (now) => {
      if (!drag && visible && now > resumeAt) {
        if (phase === "move") {
          const k = Math.min(1, (now - t0) / dur);
          set(from + (target - from) * ease(k));
          if (k >= 1) { phase = "hold"; holdUntil = now + seq[i][1]; i = (i + 1) % seq.length; }
        } else if (now >= holdUntil) {
          from = p; target = seq[i][0]; t0 = now; dur = 200 + Math.abs(target - from) * 650; phase = "move";
        }
      }
      requestAnimationFrame(loop);
    };
    if (!reduce && !isShot) {
      new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe($(".intro"));
      requestAnimationFrame(loop);
    }
    // played by hand: the auto-drift waits 5 s after the last touch, then returns to centre
    const pause = () => { resumeAt = performance.now() + 5000; phase = "hold"; holdUntil = resumeAt; i = 0; };
    const fromPointer = (e) => { const r = track.getBoundingClientRect(); set(((e.clientX - r.left - KW / 2) / (r.width - KW)) * 2 - 1); };
    f.addEventListener("pointerdown", (e) => { if (e.button !== 0) return; drag = true; f.setPointerCapture(e.pointerId); f.classList.add("is-drag"); fromPointer(e); });
    f.addEventListener("pointermove", (e) => { if (drag) fromPointer(e); });
    const up = () => { if (!drag) return; drag = false; f.classList.remove("is-drag"); pause(); };
    f.addEventListener("pointerup", up); f.addEventListener("pointercancel", up);
    f.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: -0.1, ArrowDown: -0.1, ArrowRight: 0.1, ArrowUp: 0.1 }[e.key];
      if (d) set(p + d); else if (e.key === "Home") set(-1); else if (e.key === "End") set(1); else return;
      e.preventDefault(); pause();
    });
  }

  /* ---------- showreel: a full-screen player, closes with ✕, Esc or browser back ---------- */
  function initReel() {
    const box = $("#reel"), vid = $(".reel__video", box), open = $(".js-reel");
    if (!box || !open) return;
    let pushed = false;
    const show = (push = true) => {
      if (!vid.src) vid.src = "media/showreel/full.mp4";
      box.hidden = false; document.documentElement.classList.add("no-scroll");
      requestAnimationFrame(() => box.classList.add("is-open"));
      if (push) { history.pushState({ reel: 1 }, "", "#showreel"); pushed = true; }
      vid.currentTime = 0; vid.play().catch(() => {});
      $(".js-reel-close", box).focus({ preventScroll: true });
    };
    const hide = () => {
      if (box.hidden) return;
      vid.pause(); box.classList.remove("is-open"); document.documentElement.classList.remove("no-scroll");
      setTimeout(() => { if (!box.classList.contains("is-open")) box.hidden = true; }, reduce ? 0 : 400);
      open.focus({ preventScroll: true });
    };
    const close = () => { if (pushed) { pushed = false; history.back(); } else { hide(); history.replaceState(null, "", "#work"); } };
    open.addEventListener("click", () => show());
    $(".js-reel-close", box).addEventListener("click", close);
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) close(); });
    addEventListener("popstate", () => { if (location.hash !== "#showreel") { pushed = false; hide(); } });
    if (location.hash === "#showreel") { history.replaceState(null, "", "#work"); setTimeout(() => show(), 300); }
  }

  /* ---------- vinyl: drifts slowly around the intro; tap it for a track ---------- */
  function initVinyl() {
    const v = $("#vinyl"), intro = $(".intro");
    if (!v || !S.vinyl) return;
    const disc = $(".vinyl__disc", v), card = $(".vinyl__card", v);
    const tracks = S.vinyl.tracks;
    let bag = [], cur = null;
    const pick = () => { if (!bag.length) bag = tracks.map((_, i) => i).sort(() => Math.random() - .5).filter((i) => i !== cur); cur = bag.pop(); return tracks[cur]; };

    let x = 0, y = 0, vx = 0, vy = 0, W = 0, H = 0, S0 = 62, paused = false, visible = true, last = 0;
    const bounds = () => { W = intro.clientWidth; H = intro.clientHeight; S0 = disc.offsetWidth; };
    const place = () => {
      v.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      v.classList.toggle("is-left", x > W / 2);
      v.classList.toggle("is-up", y > H * .62);
    };
    bounds();
    const pad = 16, top0 = innerWidth <= 900 ? 70 : pad;   // stay clear of the phone top bar

    // things the record must not cross: the headline lines, the fader, the arrow and the cats
    let obs = [];
    const M = 14;                                            // breathing room around each obstacle
    const measure = () => {
      const ir = intro.getBoundingClientRect();
      obs = $$(".intro__text > p, .intro__roles > *, .intro__down, .cats", intro)
        .filter((el) => el.offsetParent !== null)
        .map((el) => {
          const t = el.querySelector(".hlw") || el, r = t.getBoundingClientRect();
          return { l: r.left - ir.left - M, t: r.top - ir.top - M, r: r.right - ir.left + M, b: r.bottom - ir.top + M };
        });
    };
    // the record plus its little "tap for a track" line
    const hits = (px, py) => {
      const l = px - 14, t = py, r = px + S0 + 14, b = py + S0 + 22;
      return obs.some((o) => l < o.r && r > o.l && t < o.b && b > o.t);
    };
    const freeSpot = () => {
      const spots = [];
      for (let gy = top0; gy < H - S0 - 30; gy += 24) for (let gx = pad; gx < W - S0 - pad; gx += 24) if (!hits(gx, gy)) spots.push([gx, gy]);
      const lower = spots.filter(([, gy]) => gy > H * .5);  // prefer the lower half, away from the name
      const pool = lower.length ? lower : spots;
      return pool.length ? pool[Math.floor(Math.random() * pool.length)] : [W * .72, H * .7];
    };
    measure();
    [x, y] = freeSpot();
    const a = Math.random() * Math.PI * 2, sp = innerWidth <= 900 ? 14 : 20;  // px per second: slow
    vx = Math.cos(a) * sp; vy = Math.sin(a) * sp;
    place();
    if (document.fonts) document.fonts.ready.then(() => { measure(); if (hits(x, y)) { [x, y] = freeSpot(); place(); } });
    setTimeout(measure, 2500);                               // after the typing reveal

    const step = (now) => {
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      if (!paused && visible) {
        const stuck = hits(x, y);                            // e.g. after the cats reeled it in: just drift out
        let nx = x + vx * dt, ny = y + vy * dt;
        if (!stuck && hits(nx, y)) { vx = -vx; nx = x; }
        if (!stuck && hits(nx, ny)) { vy = -vy; ny = y; }
        x = nx; y = ny;
        const maxX = W - S0 - pad, maxY = H - S0 - 30;
        if (x < pad) { x = pad; vx = Math.abs(vx); } else if (x > maxX) { x = maxX; vx = -Math.abs(vx); }
        if (y < top0) { y = top0; vy = Math.abs(vy); } else if (y > maxY) { y = maxY; vy = -Math.abs(vy); }
        place();
      }
      requestAnimationFrame(step);
    };
    if (!reduce && !isShot) {
      new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(intro);
      requestAnimationFrame((t0) => { last = t0; requestAnimationFrame(step); });
      v.addEventListener("pointerenter", () => (paused = true));
      v.addEventListener("pointerleave", () => { if (card.hidden) paused = false; });
    }
    addEventListener("resize", () => { bounds(); measure(); x = Math.min(x, W - S0 - pad); y = Math.min(y, H - S0 - 30); if (hits(x, y)) [x, y] = freeSpot(); place(); });

    const show = () => {
      const tr = pick();
      $(".vinyl__t", card).textContent = tr.t;
      $(".vinyl__a", card).textContent = tr.a;
      $(".vinyl__go", card).href = tr.url || "https://www.youtube.com/results?search_query=" + encodeURIComponent(tr.q || tr.a + " " + tr.t);
      card.hidden = false; card.style.animation = "none"; void card.offsetWidth; card.style.animation = "";
      // keep the card on screen on narrow phones
      card.style.marginLeft = "0px";
      const cr = card.getBoundingClientRect(), ir = intro.getBoundingClientRect(), m = 10;
      if (cr.right > ir.right - m) card.style.marginLeft = `${ir.right - m - cr.right}px`;
      else if (cr.left < ir.left + m) card.style.marginLeft = `${ir.left + m - cr.left}px`;
      disc.setAttribute("aria-expanded", "true");
      v.classList.add("was-used", "is-cue", "is-open"); setTimeout(() => v.classList.remove("is-cue"), 900);
      paused = true;
    };
    const hide = () => { card.hidden = true; v.classList.remove("is-open"); disc.setAttribute("aria-expanded", "false"); paused = false; };
    disc.addEventListener("click", show);

    // the cats go fishing: tap them, they cast a line, hook the record, reel it in a little, and it plays you a track
    const cats = $(".cats");
    if (cats) {
      const NS = "http://www.w3.org/2000/svg";
      let busy = false;
      const ease = { out: (t) => 1 - Math.pow(1 - t, 3), io: (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) };
      const fish = () => {
        if (busy) return;
        if (reduce) { show(); return; }
        busy = true; paused = true;
        if (!card.hidden) hide();
        const ir = intro.getBoundingClientRect(), cr = cats.getBoundingClientRect(), r = S0 / 2;
        const sx = cr.left - ir.left + cr.width * .3, sy = cr.bottom - ir.top - 14;      // the front cat's paw
        const svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "vinyl-arrow"); svg.setAttribute("aria-hidden", "true");
        const line = document.createElementNS(NS, "path"); line.setAttribute("class", "fish-line");
        const hook = document.createElementNS(NS, "g"); hook.setAttribute("class", "fish-hook");
        hook.innerHTML = '<circle cx="0" cy="0" r="2.2"/><path d="M0 2 V12 a5 5 0 1 1 -9 3 l2.5 -2.2"/>';
        svg.append(line, hook); intro.append(svg);
        cats.classList.remove("is-shoot"); void cats.offsetWidth; cats.classList.add("is-shoot");
        const target = () => ({ x: x + r, y: y + r * .45 });              // hook lands on the upper half of the record
        const draw = (tx, ty, sag, swing) => {
          const mx = (sx + tx) / 2, my = (sy + ty) / 2 + sag;
          line.setAttribute("d", `M${sx},${sy} Q${mx},${my} ${tx},${ty}`);
          hook.setAttribute("transform", `translate(${tx},${ty}) rotate(${swing})`);
        };
        const T0 = target(), cx = (sx + T0.x) / 2, cy = Math.min(sy, T0.y) - 140;   // the cast arcs up and over
        const t0 = performance.now(), CAST = 750, BITE = 260, REEL = 950, LET = 450;
        const startX = x, startY = y, pull = .32;
        const frame = (now) => {
          const e = now - t0;
          if (e < CAST) {                                  // 1. cast: the hook flies in an arc
            const k = ease.out(e / CAST), u = 1 - k;
            const T = target();
            const hx = u * u * sx + 2 * u * k * cx + k * k * T.x, hy = u * u * sy + 2 * u * k * cy + k * k * T.y;
            draw(hx, hy, 40 * (1 - k) + 18, Math.sin(e / 70) * 25 * (1 - k));
          } else if (e < CAST + BITE) {                    // 2. bite: the record jolts, the line goes taut
            if (!v.classList.contains("is-hit")) v.classList.add("is-hit");
            const k = (e - CAST) / BITE, T = target();
            draw(T.x, T.y, 18 * (1 - k), Math.sin(e / 40) * 8 * (1 - k));
          } else if (e < CAST + BITE + REEL) {             // 3. reel: the cats pull the record a little closer
            const k = ease.io((e - CAST - BITE) / REEL);
            const ex = startX + (sx - r - startX) * pull, ey = startY + (sy - r - startY) * pull;
            x = Math.max(16, Math.min(W - S0 - 16, startX + (ex - startX) * k));
            y = Math.max(16, Math.min(H - S0 - 30, startY + (ey - startY) * k));
            place();
            const T = target(); draw(T.x, T.y, 0, 0);
          } else if (e < CAST + BITE + REEL + LET) {       // 4. let go: the hook lifts away, the line fades
            const k = ease.out((e - CAST - BITE - REEL) / LET), T = target();
            draw(T.x + (sx - T.x) * k * .25, T.y - 40 * k, 10 * k, -20 * k);
            svg.style.opacity = String(1 - k);
          } else {
            svg.remove(); v.classList.remove("is-hit"); busy = false;
            show();                                         // the catch: a track
            return;
          }
          requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      };
      cats.addEventListener("click", fish);
      cats.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fish(); } });
    }
    $(".vinyl__next", card).addEventListener("click", show);
    document.addEventListener("click", (e) => { if (!card.hidden && !v.contains(e.target)) hide(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !card.hidden) { hide(); disc.focus(); } });
  }

  /* ---------- events ---------- */
  function initEvents() {
    $$("[data-lang]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang; localStorage.setItem("bd-lang", lang);
      const n = applyI18n(); renderAll(); revealNew();
      $$(".wk").forEach((a) => a.classList.add("is-in"));
      $(".intro").classList.add("is-in", "is-typed");
      void n;
    }));
    $(".filters")?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]"); if (!b) return;
      filter = b.dataset.filter; applyFilter(true);
    });
    $("#works").addEventListener("click", (e) => { const m = e.target.closest(".wk__media"); if (m) openPV(m.closest(".wk").dataset.id); });
    $("#kof-videos").addEventListener("click", (e) => { const b = e.target.closest(".kofv__media"); if (b) openPV(b.dataset.kof); });
    $(".js-pv-close").addEventListener("click", closePV);
    $(".js-pv-back").addEventListener("click", closePV);
    // any other way the address leaves #work/<id> (hash links, swipe-back) also closes the video
    addEventListener("hashchange", () => { if (!/^#work\//.test(location.hash)) { pvPushed = false; hidePV(false); } });
    $(".js-pv-prev").addEventListener("click", () => stepPV(-1));
    $(".js-pv-next").addEventListener("click", () => stepPV(1));
    addEventListener("keydown", (e) => {
      if (pv.hidden) return;
      if (e.key === "Escape") closePV();
      if (e.key === "ArrowRight") stepPV(1);
      if (e.key === "ArrowLeft") stepPV(-1);
      if (e.key === "Tab") {
        const f = $$("button, a[href], iframe, video[controls]", pv).filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    let sx = null;
    const pm = $(".pv__media", pv);
    pm.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
    pm.addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 60) stepPV(dx < 0 ? 1 : -1); });

    $(".js-copy").addEventListener("click", async (e) => {
      const s = $("span", e.currentTarget);
      try { await navigator.clipboard.writeText(S.person.email); } catch { /* ignore */ }
      s.textContent = t("contact.copied"); setTimeout(() => (s.textContent = t("contact.copy")), 1600);
    });

    const clock = $(".js-clock");
    const fmt = new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const tick = () => (clock.textContent = fmt.format(new Date()));
    tick(); setInterval(tick, 1000);

    let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(fitEmail, 120); });
    if (document.fonts) document.fonts.ready.then(fitEmail);
  }

  /* ---------- boot ---------- */
  const nChars = applyI18n();
  renderAll();
  initReveal();
  initSide();
  initLegal();
  initEvents();
  initVinyl();
  initFader();
  initReel();
  const start = () => playIntro(nChars);
  (document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]) : Promise.resolve()).then(() => requestAnimationFrame(start));

  const m = location.hash.match(/^#work\/(.+)$/);
  // shared link straight to a project: open it without adding a history step
  if (m && (work.some((p) => p.id === m[1]) || kofItems.some((k) => k.id === m[1]))) setTimeout(() => { history.replaceState(null, "", "#work"); openPV(m[1]); }, 400);  // so Back closes it instead of leaving the site

  /* ---------- screenshot mode: ?shot&to=<section>&open=<id>&menu=1 ---------- */
  if (isShot) addEventListener("load", () => setTimeout(() => {
    $$("[data-reveal], [data-clip], [data-rise], .wk, .intro").forEach((e) => e.classList.add("is-in"));
    $(".intro").classList.add("is-typed");
    $$("[data-count]").forEach((e) => (e.textContent = e.dataset.count));
    const to = shotParams.get("to");
    if (to && $("#" + to)) $$("main > section, main > footer").forEach((s) => { if (s.id !== to) s.style.display = "none"; });
    fitEmail();
    if (shotParams.get("open")) openPV(shotParams.get("open"));
    if (shotParams.get("menu")) $(".side__menu").click();
  }, 300));
})();
