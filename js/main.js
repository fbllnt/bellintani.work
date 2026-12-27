(() => {
  const S = window.SITE;
  // V3 draft (Dec 22 2026, after fob.wearemotto.com): `<html class="v3">` turns on the showreel home, the bento work
  // view (replaces the list) and the full-screen motion covers. Without the class the site is the current one.
  const V3 = document.documentElement.classList.contains("v3");
  // V3 cover films: the projects that have a film but no coverVideo borrow one of their own films (Felipe, Dec 22 2026:
  // "coloca lá uma imagem ou GIF que tiver, se tiver vídeo"; he will regenerate the cover films later)
  // V3 cover stills (the film's poster) where the case cover is the wordmark the title already says (Carbono: its window-opening motion study)
  // V3 covers with a light film get black type and no veil (Carbono: the cream window study)
  const V3DARK = [];
  // V3 covers carry no text or logo of their own (Felipe, Dec 22 2026: the title is already over them); a film's poster is its own first frame
  const V3IMG = { "CoreHi": "images/v3/4k/corehi-window-core.jpg", "XP Inc.": "images/v3/4k/xp-design-01.jpg", "Gig Posters": "images/v3/4k/dirty-print-detail.jpg", "Explosions in the Sky": "images/v3/4k/eits-cover.jpg", "DMA": "images/v3/4k/dma-pattern.jpg", "Carbono": "images/v3/4k/carbono-clean-02.jpg" };
// 4K pass (Dec 22 2026, FLORA Magnific/Topaz upscales): projects whose own coverVideo gets an upscaled copy on the V3 cover
const V3HD = { "Globo": "images/v3/hd/globo.mp4" };
  const V3COVER = { "Housecall Pro": ["images/v3/hd/hcp.mp4", "images/v3/hd/hcp.jpg"], "Seja ANTI": ["images/v3/anti-cover.mp4", "images/v3/anti-cover.jpg"], "SCRV*": ["images/scriva/asterisk.mp4", "images/v3/scrv-cover.jpg"], "Adidas 60": ["images/v3/hd/adidas.mp4", "images/v3/hd/adidas.jpg"], "DISORD/AIR": ["images/v3/hd/disord.mp4", "images/v3/hd/disord.jpg"] };
  if (!S.soundtrack) document.documentElement.classList.add("no-music");

  const SITE_URL = "https://bellintani.work";
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // One arrow for every previous / next control: a line arrow drawn like the footer's, no circle, nudging its way on
  // hover (Felipe, Oct 29 2026: "sem bolinha, só as setas"). `text` adds a visible label beside it (logo close-up).
  const ARW = { prev: "M21 12H4M10 5l-7 7 7 7", next: "M3 12h17M14 5l7 7-7 7", close: "M5 5l14 14M19 5 5 19" };
  const diagonalArrow = document.querySelector("#mail-big .arrow-up-right").outerHTML;
  const arwSvg = dir => dir === "external" ? diagonalArrow : `<svg class="arw-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${ARW[dir]}"/></svg>`;
  const arw = (dir, cls, label, text) => `<button type="button" class="arw ${dir} ${cls}${text ? " lbl" : ""}"${text ? "" : ` aria-label="${esc(label)}"`}>${
    text && dir !== "prev" ? `<span>${esc(text)}</span>` : ""}${arwSvg(dir)}${text && dir === "prev" ? `<span>${esc(text)}</span>` : ""}</button>`;

  // ---------- Language (EN-US / PT-BR; ES hidden for now) ----------
  // The visitor's saved choice, else English (Felipe, Nov 16 2026: English first; the worker's geo cookie is no longer read).
  // L() picks the current language from
  // { en, pt } values, falling back to English. EN-US and PT-BR only (Felipe, Dec 5 2026: Spanish deleted).
  const store = (k, v) => { try { v === undefined ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const LANGS = { en: "en-US", pt: "pt-BR" };
  // English first, always (Felipe, Nov 16 2026): the country and the browser language no longer pick PT; only the visitor's own EN / PT choice is kept
  let lang = read("lang");
  if (!LANGS[lang]) lang = "en";
  const homeTitle = `Felipe Bellintani — ${lang === "pt" ? "Diretor de Arte Sênior e Designer de Marca" : "Senior Art Director & Brand Designer"}`;
  const L = v => (v && typeof v === "object" && !Array.isArray(v) && ("en" in v || "pt" in v)) ? (v[lang] ?? v.en) : v;
  // Phone-sized copies (tools/make-sizes.py → js/sizes.js): srcset + sizes for an image that has one, "" otherwise.
  // sizes="100vw", never "auto": Chrome gives a sizes=auto image `contain: size` at 300x150 unless its height is set,
  // which squashed every cover (height:auto) to 150 px (Dec 21 2026; same fix as Dec 5, a1f05bd).
  const SRCSET = src => { const k = String(src || "").split("?")[0], w = window.SITE_SIZES && window.SITE_SIZES[k];
    return w ? ` srcset="${esc(k.replace(/(\.[a-z]+)$/i, "-1200w$1"))} 1200w, ${esc(src)} ${w}w" sizes="100vw"` : ""; };
  // Swap an <img> to another file, keeping its srcset in step (a stale srcset would keep showing the old picture)
  const setSrc = (img, src) => { const m = SRCSET(src).match(/srcset="([^"]*)"/);
    if (m) { img.setAttribute("srcset", m[1].replace(/&amp;/g, "&")); img.setAttribute("sizes", "100vw"); } else { img.removeAttribute("srcset"); img.removeAttribute("sizes"); }
    img.src = src; };
  // Small copy for thumbnails (the 1200 px file when there is one)
  const SMALL = src => { const k = String(src || "").split("?")[0]; return window.SITE_SIZES && window.SITE_SIZES[k] ? k.replace(/(\.[a-z]+)$/i, "-1200w$1") : src; };
  // Alt text by file (SITE.alts in content.js); "" when the file has none
  const ALT = src => (S.alts && S.alts[String(src || "").split("?")[0]]) ? L(S.alts[String(src).split("?")[0]]) : "";
  const T = k => S.ui[lang][k] ?? S.ui.en[k] ?? "";
  document.documentElement.lang = LANGS[lang];
  // Meta description: the home's own on the home; a project sets its summary in renderCase, closeCase restores this one
  // (setting it here on a /p/ page wiped the description build-pages.mjs wrote for the project).
  const metaDesc = document.querySelector('meta[name="description"]');
  const clip = (s, n = 155) => s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,;:.—-]+$/, "") + "…";
  const setDesc = s => { if (metaDesc) metaDesc.content = s; };
  const setMeta = (property, content) => {
    let el = document.querySelector(`meta[property="${property}"]`);
    if (!el) { el = document.createElement("meta"); el.setAttribute("property", property); document.head.append(el); }
    el.content = content;
  };
  // Search-result title (same rule as titleOf() in tools/build-pages.mjs): "Globo · Branding, On air — Felipe Bellintani"
  const pageTitle = (p, c) => {
    const t = L(p.title), sc = String(L(p.scope) || "").split("//").map(x => x.trim()).filter(x => x && x.toLowerCase() !== t.toLowerCase())
      .slice(0, 2).map((x, k) => k ? x : x.replace(/^.*·\s*/, "")).join(", ");
    return `${c ? `${L(c.title)} · ` : ""}${t}${sc && !c ? ` · ${sc}` : ""} — Felipe Bellintani`;
  };
  const syncPageMeta = p => {
    const url = SITE_URL + (p ? href(p) : "/");
    document.title = p ? pageTitle(p) : homeTitle;
    setDesc(p ? clip(`${L(p.title)}${p.year ? ` (${p.year})` : ""}. ${L(p.summary) || L(p.scope) || ""}`.trim()) : T("description"));
    document.querySelector('link[rel="canonical"]').href = url;
    setMeta("og:url", url); setMeta("og:type", p ? "article" : "website");
    setMeta("og:title", document.title); setMeta("og:description", metaDesc.content);
    setMeta("og:locale", LANGS[lang].replace("-", "_"));
    setMeta("og:image", `${SITE_URL}/${p?.image || "images/og-2612.jpg"}`);
    setMeta("og:image:alt", p ? L(p.title) : S.name);
    let schema = document.getElementById("project-schema");
    if (!p) schema?.remove();
    else {
      if (!schema) { schema = document.createElement("script"); schema.id = "project-schema"; schema.type = "application/ld+json"; document.head.append(schema); }
      schema.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "CreativeWork", "@id": `${url}#work`, name: L(p.title), url, description: L(p.summary) || L(p.scope), image: `${SITE_URL}/${p.image || "images/og-2612.jpg"}`, author: { "@type": "Person", "@id": `${SITE_URL}/#felipe`, name: "Felipe Bellintani" }, isPartOf: { "@id": `${SITE_URL}/#site` } });
    }
    document.querySelectorAll('meta[property="og:image:width"],meta[property="og:image:height"]').forEach(el => el.remove());
    if (!p) { setMeta("og:image:width", "1200"); setMeta("og:image:height", "630"); }
  };
  if (!/^#p-/.test(location.hash)) setDesc(T("description"));
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = T(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-label]").forEach(el => el.setAttribute("aria-label", T(el.dataset.i18nLabel)));
  // EN / PT pill (after Felipe's "Future / Now" reference, Oct 29 2026): the knob slides to the picked language, then the
  // page reloads in it, keeping the page, the scroll position and skipping the intro.
  const langPill = $("lang");
  let langSwitching = false;
  addEventListener("pageswap", e => { if (e.viewTransition && !langSwitching) e.viewTransition.skipTransition(); });
  langPill.dataset.on = lang;
  langPill.querySelectorAll("[data-lang]").forEach(b => {
    if (b.dataset.lang === lang) b.setAttribute("aria-current", "true");
    b.addEventListener("click", () => {
      if (b.dataset.lang === lang) return;
      store("lang", b.dataset.lang);
      try { sessionStorage.setItem("resume", String(scrollY)); sessionStorage.setItem("resumeFilter", selectedFilter); } catch (e) {}
      langPill.dataset.on = b.dataset.lang;
      langPill.querySelectorAll("[data-lang]").forEach(x => x.toggleAttribute("aria-current", x === b));
      // Smoothness pass (Dec 21 2026): no blank flash. Browsers with cross-document view transitions crossfade the old page
      // into the new one (only for this switch: pageswap below skips every other navigation); the rest reload as before.
      langSwitching = true;
      setTimeout(() => location.replace(location.href), reduced ? 0 : 200);
    });
  });
  let resumeY = null, resumeFilter = null;
  try { resumeY = sessionStorage.getItem("resume"); resumeFilter = sessionStorage.getItem("resumeFilter"); sessionStorage.removeItem("resume"); sessionStorage.removeItem("resumeFilter"); } catch (e) {}

  const q = new URLSearchParams(location.search);
  // v2: after an instant jump (opening or closing a case, sub-cases, hash links) the smooth-scroll glide must not pull the page back
  const lenisSync = () => { try { window.v2Lenis?.scrollTo(scrollY, { immediate: true, force: true }); } catch (e) {} };

  // Projects with `hidden: true` in content.js stay off the site in every view (?full included), files untouched.
  // A draft (`hidden: true, draft: true`) shows only on the hidden preview hosts (*.workers.dev, local), so Felipe can
  // review it before it goes live (CLAUDE.md, new projects stay draft until approved).
  const previewHost = /\.workers\.dev$|^localhost$|^127\./.test(location.hostname);
  S.projects = S.projects.filter(p => !p.hidden || (p.draft && previewHost));
  // A case inside a brand with `hidden: true` stays off the site too (Felipe, Dec 20 2026: FIO "Next — rock" row).
  S.projects.forEach(p => { if (p.cases) p.cases = p.cases.filter(c => !c.hidden || (c.draft && previewHost)); });
  // Agency years (Felipe, Dec 23 2026): pages with `agency: true` sit after the work, off the work list, the Grid and the
  // filters; the home lists them in their own section (#agencies) and ← → step only between agencies.
  S.projects = [...S.projects.filter(p => !p.agency), ...S.projects.filter(p => p.agency)];
  const WORK = S.projects.filter(p => !p.agency), AGENCIES = S.projects.filter(p => p.agency);
  // A finished case waiting for its release date (`comingSoon` on a brand's case; Felipe, Nov 19 2026, Black Friday &
  // the Holidays): the public site shows only its row, locked, tagged "Coming soon". `comingSoon: true` locks it until the
  // line is deleted; a date string ("2026-11-26T00:00:00-03:00") unlocks it by itself at that moment, no deploy needed.
  // The preview hosts and ?soon on the live site open the full case for review; ?locked shows the public row.
  const openSoon = (previewHost || q.has("soon")) && !q.has("locked");
  const stillLocked = c => c.comingSoon === true || (typeof c.comingSoon === "string" && Date.now() < Date.parse(c.comingSoon));
  S.projects.forEach(p => { if (Array.isArray(p.cases)) p.cases = p.cases.map(c => stillLocked(c) && (!openSoon || q.has("locked"))
    ? { soon: c.title, soonTag: { en: "Coming soon", pt: "Em breve" } } : c); });

  // ---------- Missing material kept off the site (Felipe, Oct 27 2026) ----------
  // With `showMissing: false` in content.js, the "Falta" placeholders don't show: "?" meta values, todo boxes and a
  // chapter left with nothing under it. Chapters are renumbered so the count has no gaps. ?missing in the address shows them.
  const trimMissing = p => {
    Object.keys(p).forEach(k => { if (p[k] === "?") delete p[k]; });
    // A brand's cases are trimmed like a project (cases still "under construction", `{ soon }`, always show)
    if (Array.isArray(p.cases)) p.cases.filter(c => !c.soon).forEach(trimMissing);
    if (!Array.isArray(p.gallery)) return;
    const g = p.gallery.filter(it => !it.todo);
    p.gallery = g.filter((it, k) => !(it.chapter && !it.text && (!g[k + 1] || g[k + 1].chapter)));
    let n = 0;
    p.gallery.forEach(it => {
      if (!it.chapter || !/^\d+ · /.test(it.chapter.en || "")) return;
      const num = String(++n).padStart(2, "0");
      it.chapter = Object.fromEntries(Object.entries(it.chapter).map(([l, v]) => [l, v.replace(/^\d+ · /, `${num} · `)]));
    });
  };
  if (S.showMissing === false && !q.has("missing")) S.projects.forEach(trimMissing);
  // v2 devices: a framed piece takes the device's proportions in rows and pairs; the screen keeps the content's own ratio
  (function walk(o) { if (!o || typeof o !== "object") return; if (Array.isArray(o)) return o.forEach(walk);
    if (o.device && !o._car && window.V2Devices?.ratio(o.device)) { o._car = o.ar; o.ar = String(window.V2Devices.ratio(o.device)); }
    if (o.loop && !o.ar && o.loop.ar) o.ar = o.loop.ar;
    for (const k in o) if (k !== "_car") walk(o[k]); })(S.projects);

  // Work order (Felipe, Oct 28 2026): fixed, exactly the order of `projects` in content.js (no shuffle).

  // ---------- Bind copy ----------
  const binds = {
    name: S.name,
    nameYear: `${S.name} — ${S.year}`,
    copyright: `©Copyright 20${S.year}`,
    workCount: `(${WORK.length})`,
    tagline: L(S.tagline),
    email: S.email,
  };
  document.querySelectorAll("[data-bind]").forEach(el => { el.textContent = binds[el.dataset.bind] ?? ""; });
  // One sentence per line on desktop, never splitting "Housecall Pro", all caps here too (Felipe, Dec 24 2026: "sem quebrar a linha", "HOUSECALL PRO em CAPS tb").
  $("subline").innerHTML = L(S.subline).map(t => `<span class="sl-line">${esc(t)}</span>`).join("");
  // Résumé downloads (Felipe, Dec 21 2026): on the home under the intro, in the footer and in the About contact block.
  // `download` saves the PDF under its own name; the files are copies of the CVs in the project's carreira/ folder.
  const dlIcon = `<svg class="dl-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v13M6 11l6 6 6-6M4 21h16"/></svg>`;
  const cvLink = (c, text) => `<a href="${esc(c.file)}" download type="application/pdf" hreflang="${esc(c.lang || "en")}">${esc(text)}${dlIcon}</a>`;
  // Only the CV in the page's language (Felipe, Dec 21 2026: "o CV PT pode aparecer somente na versão em português, para o inglês a mesma coisa")
  const cvMine = (S.cv || []).filter(c => (c.lang || "en").slice(0, 2) === lang).concat((S.cv || []).filter(c => (c.lang || "en") === "en")).slice(0, 1);
  const cvHome = () => `${cvMine.map(c => cvLink(c, T("cvDownload"))).join("")}${S.workPdf ? cvLink(S.workPdf, T("workPdfShort")) : ""}`;
  // V3 home cleanup (Felipe, Dec 23 2026: "a home está ficando meio cheia de coisa"): no download lines under the intro,
  // no fixed Résumé box, no Let's talk corner on the home. The résumé moves to the top menu (beside About); the footer and
  // the About contact block keep both PDFs.
  if ($("cv-home") && !V3) $("cv-home").innerHTML = cvHome();
  // V3: one fixed résumé button in the bottom-left corner, always at hand (Motto keeps "Get the full report" fixed; Felipe,
  // Dec 22 2026: résumé or contact, "o que você achar melhor": the résumé, since recruiters are who this site is for now)
  if (V3) document.querySelectorAll('.stage a[href="#selected"]').forEach(a => a.setAttribute("href", "#work")); // the picks are inside the bento
  if (V3 && cvMine[0]) { const b = document.createElement("a"); b.className = "swap menu-cv"; b.href = cvMine[0].file; b.download = ""; b.type = "application/pdf";
    b.innerHTML = `<span>${esc(T("cvShort"))} ↓</span><span aria-hidden="true">${esc(T("cvShort"))} ↓</span>`;
    document.querySelector('.c-tr a[href="#about"]')?.after(b); }
  // Keyboard guide (Felipe, Dec 23 2026: "no canto inferior direito da home ... instruções das navegações, que você pode
  // sempre ir voltando só apertando o ESC, e aí tem a questão das setas"): a small key legend above Let's talk, on the
  // home's first screen and on every case cover, desktop only (a mouse and a keyboard), steps aside with the corners while reading.
  if (V3 && matchMedia("(hover: hover) and (pointer: fine)").matches) { const k = document.createElement("div"); k.className = "v3-keys mono"; k.setAttribute("aria-hidden", "true");
    k.innerHTML = `<p><kbd>Esc</kbd><span>${esc(T("keyEsc"))}</span></p><p><kbd>←</kbd><kbd>→</kbd><span>${esc(T("keyArrows"))}</span></p>`; document.body.append(k);
    // The guide keeps its own corner, 30px from the bottom (CSS); on case covers too (Felipe, Dec 23 2026: one cover pattern)
  }
  $("mail-big").href = `mailto:${S.email}`;
  const linkedin = S.social.find(item => item.label === "LinkedIn");
  // Footer links (Felipe, Dec 23 2026): no "Copy email" button anywhere (a click on the address opens the mail app), and
  // every link turns over like the top menu (.swap).
  const sw = (href, text, extra = "") => `<a class="swap" href="${esc(href)}"${extra}><span>${text}</span><span aria-hidden="true">${text}</span></a>`;
  const contacts = () => `<div class="contact-actions mono">
    ${sw(`mailto:${S.email}`, esc(S.email))}
    ${linkedin ? sw(linkedin.url, "LinkedIn ↗", ' target="_blank" rel="noopener"') : ""}
    ${cvMine.map(c => sw(c.file, `${esc(T("cvShort"))} ↓`, ` download type="application/pdf"`)).join("")}
  </div>`;
  $("contact-links").innerHTML = contacts();
  // Let's talk as a waterfall of letters (Felipe, Dec 21 2026: "vamos fazer a animação usando cada letra como um bloco";
  // reference: Nahuel Gerth's "Typographic waterfall"). Each letter is one block: as the footer comes up the letters pour
  // down into place, each on its own smooth-noise timing so neighbours flow together, in the site blue with a short blue
  // stream above them while they fall, white once they land. Tied to the scroll both ways, only inside the footer (never
  // over the About). Screen readers get the plain words (.ft-sr); reduced motion shows the word still. The earlier pixel
  // version (the word split into small blocks) is kept for other moments in js/v2/blocks.js.
  (() => {
    const foot = $("contact"), big = $("mail-big"), word = big.firstElementChild, text = word.textContent;
    word.innerHTML = `<span class="ft-sr">${esc(text)}</span><span class="ft-vis" aria-hidden="true">${text.split(/(\s+)/).map(w => /^\s+$/.test(w) ? " " :
      `<span class="ft-w">${[...w].map(ch => `<span class="ft-l">${esc(ch)}</span>`).join("")}</span>`).join("")}</span>`;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...word.querySelectorAll(".ft-l")], arrow = big.querySelector(".arr svg");
    const label = foot.querySelector(":scope > .mono.muted"), links = $("contact-links");
    const hash = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const noise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i) * (1 - u) + hash(i + 1) * u; };
    const ease = t => 1 - (1 - t) ** 3, clamp = t => Math.min(1, Math.max(0, t));
    const blue = getComputedStyle(document.documentElement).getPropertyValue("--blue").trim() || "#1a2bff";
    const [br, bg, bb] = (blue.match(/[0-9a-f]{2}/gi) || ["1a", "2b", "ff"]).map(h => parseInt(h, 16));
    const rgba = a => `rgba(${br},${bg},${bb},${a.toFixed(3)})`;
    // each letter's start: smooth noise along the word plus a little of its own, so it reads as water, not a wave
    const delay = letters.map((_, i) => noise(i * .55) * .38 + hash(i + 7) * .1);
    let fall = 0, raf = 0;
    const measure = () => {
      // the letters drop from the footer's top edge down to the word
      const fr = foot.getBoundingClientRect(), wr = big.getBoundingClientRect();
      fall = Math.max(40, wr.top - fr.top);
    };
    const draw = () => {
      raf = 0;
      const H = innerHeight, r = big.getBoundingClientRect();
      if (!r.height || r.top > H + 40) return;
      if (!fall) measure();
      // 0 as the word's top meets the bottom of the screen; 1 once it climbs to 35% from the top, or at the page end
      const toEnd = document.documentElement.scrollHeight - innerHeight - scrollY;
      const t = clamp((H - r.top) / Math.max(1, H - Math.max(H * .35, r.top - toEnd)));
      foot.classList.toggle("ft-on", t > 0 && t < 1);
      letters.forEach((l, i) => {
        const p = ease(clamp((t - delay[i]) / .48)), left = 1 - p;
        if (left < .004) { if (l.style.transform) l.style.cssText = ""; return; }
        const y = -left * fall * (1 + noise(i * .9 + 3) * .35);
        // the stream: three blue echoes above the letter, long while it falls fast, closing up as it lands
        const s = Math.min(fall * .12, left * fall * .14);
        l.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
        // fades in through the footer's top band, so nothing shows over the © line above (the footer also clips, see CSS)
        l.style.opacity = Math.min(clamp(p * 2.2), clamp((fall + y) / (fall * .3))).toFixed(3);
        l.style.color = left > .03 ? blue : "";
        l.style.textShadow = s > .5 ? `0 ${(-s).toFixed(1)}px 0 ${rgba(.45)},0 ${(-2 * s).toFixed(1)}px 0 ${rgba(.22)},0 ${(-3 * s).toFixed(1)}px 0 ${rgba(.09)}` : "";
      });
      const ea = ease(clamp((t - .7) / .3)), qa = 1 - ea;
      arrow.style.transform = qa > .001 ? `translate(${(-qa * 40).toFixed(1)}%, ${(qa * 40).toFixed(1)}%)` : "";
      arrow.style.opacity = qa > .001 ? ea.toFixed(3) : "";
      const el = ease(clamp(t / .35)), ek = ease(clamp((t - .7) / .3));
      label.style.transform = el < .999 ? `translateY(${((1 - el) * 14).toFixed(1)}px)` : ""; label.style.opacity = el < .999 ? el.toFixed(3) : "";
      links.style.transform = ek < .999 ? `translateY(${((1 - ek) * 14).toFixed(1)}px)` : ""; links.style.opacity = ek < .999 ? ek.toFixed(3) : "";
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const remeasure = () => { fall = 0; queue(); };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", remeasure);
    document.fonts?.ready.then(remeasure);
    queue();
  })();
  const socialLinks = S.social.map(s => `<a class="swap" href="${esc(s.url)}" target="_blank" rel="noopener"><span>${esc(s.label)}</span><span aria-hidden="true">${esc(s.label)}</span></a>`).join("");
  $("social-corner").innerHTML = socialLinks;
  $("services-list").innerHTML = L(S.services).map((s, i) => `<li><span>/ ${esc(s)}</span><span>${String(i + 1).padStart(2, "0")}</span></li>`).join("");

  // `coverFlow`: soft colour fields drift over a gradient cover in constant motion. The still stays underneath
  // (it sets the height and is all that shows with reduced motion). Each field: [x %, y %, size % of width, colour, drift x %, drift y %, seconds].
  function coverFlow(fields) {
    return `<div class="cover-flow" aria-hidden="true">${fields.map(([x, y, s, c, dx, dy, t], n) =>
      `<i style="--cf-x:${x}%;--cf-y:${y}%;--cf-s:${s}%;--cf-c:${c};--cf-dx:${dx}%;--cf-dy:${dy}%;--cf-t:${t}s;--cf-d:-${(t * n / fields.length).toFixed(1)}s"></i>`).join("")}</div>`;
  }

  // Cover cycles: every 5 s each `.cover-cycle` on the page fades to its next still; a click or Enter jumps ahead.
  // Globo On colour bars (Nov 11 2026): a click marks the bar (●) and keeps the panel in that colour; hover previews it.
  document.addEventListener("click", e => { const bar = e.target.closest && e.target.closest(".go-bar"); if (!bar) return;
    const box = bar.closest(".go-cores"); box.style.setProperty("--a", bar.style.getPropertyValue("--a")); box.style.setProperty("--b", bar.style.getPropertyValue("--b"));
    box.querySelectorAll(".go-bar").forEach(b => { b.classList.toggle("on", b === bar); b.setAttribute("aria-pressed", String(b === bar)); }); });
  const cycleStep = el => { const imgs = [...el.querySelectorAll("img")], k = imgs.findIndex((im, n) => n && im.classList.contains("on"));
    imgs.forEach(im => { if (im !== imgs[0]) im.classList.remove("on"); }); const next = (k < 0 ? 0 : k) + 1; if (next < imgs.length) imgs[next].classList.add("on"); el.dataset.t = Date.now(); };
  document.addEventListener("click", e => { const el = e.target.closest && e.target.closest(".cover-cycle"); if (el) cycleStep(el); });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("cover-cycle")) cycleStep(e.target); });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".cover-play"); if (!b || b.querySelector("video")) return;
    const p = S.projects.find(x => x.coverPlay && x.image === b.querySelector("img").getAttribute("src")); if (!p) return;
    const v = document.createElement("video");
    v.className = "cover-play-vid"; v.playsInline = true; v.poster = p.image;
    v.innerHTML = `${p.coverPlay.webm ? `<source src="${p.coverPlay.webm}" type="video/webm">` : ""}<source src="${p.coverPlay.mp4}" type="video/mp4">`;
    b.classList.add("playing"); b.appendChild(v);
    const done = () => { b.classList.remove("playing"); v.remove(); };
    v.addEventListener("ended", done); v.play().catch(done);
  });
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => document.querySelectorAll(".cover-cycle").forEach(el => { const r = el.getBoundingClientRect(); if (!r.height || r.bottom < 0 || r.top > innerHeight) return; if (!el.dataset.t) el.dataset.t = Date.now(); else if (Date.now() - +el.dataset.t > 4800) cycleStep(el); }), 1000);

  // ---------- Project covers ----------
  // Real image if the project has one, otherwise a generated placeholder composition.
  // `lazy` (cases inside a brand page): the film neither autoplays nor preloads while its case is closed; the cover
  // observer starts it once it is on screen (Dec 5 2026: the closed Globo cases were pulling 13 MB of films)
  function cover(i, p, lazy) {
    // `coverVideo`: a silent film loops in place of the still (`image` is its poster, and all that shows with reduced motion)
    // Films list the WebM first (smaller) with the MP4 as fallback; an item whose WebM came out bigger has no `webm` (Oct 29 2026).
    if (p.coverVideo && !matchMedia("(prefers-reduced-motion: reduce)").matches) return `<video class="cover-vid" poster="${esc(p.image)}" ${lazy ? "" : "autoplay "}muted loop playsinline preload="${lazy ? "none" : "metadata"}" aria-hidden="true">
        ${p.coverVideo.webm ? `<source src="${esc(p.coverVideo.webm)}" type="video/webm">` : ""}<source src="${esc(p.coverVideo.mp4)}" type="video/mp4"></video>`;
    // `coverPlay`: the cover stays still, with a small Play tag; a click plays the film once in place, with sound,
    // then the still comes back (Felipe, Nov 13 2026: "capa estática… se o cara clicar na grande aí ela se mexe")
    if (p.coverPlay) return `<button type="button" class="cover-play" aria-label="${esc(T("play"))}"><img src="${esc(p.image)}"${SRCSET(p.image)} alt="${esc(ALT(p.image))}" loading="lazy"><span class="cover-play-tag mono">▶ ${esc(T("play"))}</span></button>`;
    // `coverCycle`: more stills of the same cover in other colours, cross-fading slowly in turn over `image`; a click
    // (or Enter) moves to the next colour at once (Felipe, Nov 11 2026, Globo On).
    if (p.coverCycle) return `<div class="cover-cycle" role="button" tabindex="0" aria-label="${esc(L({ en: "Change color", pt: "Trocar a cor" }))}"><img src="${esc(p.image)}" alt="${esc(ALT(p.image))}" class="on">${p.coverCycle.map(src => `<img src="${esc(src)}" alt="" loading="lazy">`).join("")}</div>`;
    if (p.image) return `<img src="${esc(p.image)}"${SRCSET(p.image)} alt="${esc(ALT(p.image))}" loading="lazy">`;
    const [h, s, l] = p.hue || [0, 0, 50];
    const c1 = `hsl(${h} ${s}% ${l}%)`, c2 = `hsl(${(h + 40) % 360} ${s}% ${Math.min(l + 25, 92)}%)`, ink = l < 30 ? "#f2f2f2" : "#111";
    const looks = [
      `radial-gradient(circle at 30% 40%, ${c2} 0 22%, transparent 22.5%), radial-gradient(circle at 70% 62%, ${ink} 0 14%, transparent 14.5%), ${c1}`,
      `repeating-linear-gradient(90deg, ${ink} 0 6%, transparent 6% 12%), linear-gradient(${c1}, ${c2})`,
      `conic-gradient(from 45deg at 50% 50%, ${c1} 0 25%, ${c2} 0 50%, ${c1} 0 75%, ${ink} 0)`,
      `linear-gradient(transparent 46%, ${ink} 46% 54%, transparent 54%), linear-gradient(90deg, transparent 46%, ${ink} 46% 54%, transparent 54%), ${c1}`,
      `repeating-radial-gradient(circle at 50% 110%, ${c1} 0 8%, ${c2} 8% 16%)`,
      `linear-gradient(135deg, ${c1} 0 50%, ${c2} 50%), ${c1}`,
    ];
    return `<div class="art" style="background:${looks[i % looks.length]}"></div>`;
  }
  const tagFor = p => p.placeholder ? `<span class="placeholder">${esc(T("placeholder"))}</span>` : "";
  // About: each block is a ruled row of the 12-column grid, label and count left, list right
  const A = S.about;
  $("credits-intro").textContent = L(A.intro);
  const cell = (v, u) => { const url = L(u); return url ? `<a class="swap" href="${esc(url)}"${/^https?:/.test(url) ? ` target="_blank" rel="noopener"` : ""}${/\.pdf$/.test(url) ? " download" : ""}><span>${esc(L(v))}</span><span aria-hidden="true">${esc(L(v))}</span></a>` : esc(L(v)); };
  const isRow = r => r && typeof r === "object" && "name" in r;
  const pad = n => String(n).padStart(2, "0");
  $("credits").innerHTML = A.credits.map(b => `<div class="ab"><h3 class="ab-k mono">${esc(L(b.head))}<span class="muted">(${pad(b.rows.length)})</span>${tagFor(b)}</h3><ul class="ab-list${b.flow ? " flow" : ""}">${b.rows.map(r =>
    isRow(r) ? `<li class="ab-row"><b>${cell(r.name, r.url)}</b><span class="mono">${esc(L(r.role))}</span><span class="mono muted">${r.years ? esc(L(r.years)) : ""}</span></li>`
      : `<li class="ab-row solo">${cell(r)}</li>`).join("")}</ul></div>`).join("")
    + `<p class="ab-end mono"><span>©20${esc(S.year)} ${esc(S.name)}</span><span class="ab-clock">São Paulo · <time></time></span><span class="muted">${esc(L(A.end))}</span></p>`;
  // "Replay intro" lives at the end of the About, beside the clock (Felipe, Dec 21 2026: it sat by Services, where it meant nothing)
  { const rp = $("replay"), end = document.querySelector(".ab-end .ab-clock"); if (rp && end) end.after(rp); }
  // Local time in São Paulo, ticking each minute (Felipe, Oct 29 2026, from the minimal-sites research)
  const clockEl = document.querySelector(".ab-clock time");
  const tick = () => {
    const d = new Date();
    clockEl.textContent = d.toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" });
    setTimeout(tick, (60 - d.getSeconds()) * 1000 + 50);
  };
  tick();
  // Slugs come from the English title so links stay the same in both languages
  const caseSlug = p => p.slug || String(p.title.en || p.title).toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  S.projects.forEach(p => { p.slug = caseSlug(p); });
  const currentFragment = () => {
    try { return decodeURIComponent(location.hash.slice(1)); }
    catch { return ""; } // Malformed shared links still open the brand page.
  };
  const href = p => `/p/${p.slug}/`;
  const projectFromLocation = () => {
    const hashSlug = location.hash.match(/^#p-(.+)$/)?.[1];
    const pathSlug = location.pathname.match(/^\/p\/([^/]+)\/?$/)?.[1];
    const slug = hashSlug || pathSlug, k = S.projects.findIndex(p => p.slug === slug);
    if (k > -1 || !slug) return k;
    // A case that used to be its own project (Globo On, Globoplay: Nov 13 2026) opens inside its brand
    const b = S.projects.findIndex(p => Array.isArray(p.cases) && p.cases.some(c => !c.soon && caseSlug(c) === slug));
    if (b > -1) history.replaceState(null, "", href(S.projects[b]) + "#" + slug);
    return b;
  };

  // ---------- Work: index (the List, always the first view on arrival; Felipe, Nov 19 2026) ----------
  const index = $("index");
  index.innerHTML = WORK.map((p, i) => `<li><a href="${href(p)}" data-i="${i}">
    <span class="bar" aria-hidden="true"></span><span class="mono">(${i + 1})</span><span class="t"><span class="ti">${esc(L(p.title))}</span></span><span class="k mono"><span class="k-top">${p.year ? `<span class="k-year">${esc(p.year)}</span>` : ""}${p.aiTag ? `<span class="k-ai" aria-label="${esc(L({ en: "AI-assisted project", pt: "Projeto feito com IA" }))}" title="${esc(L({ en: "AI-assisted project", pt: "Projeto feito com IA" }))}">${esc(T("aiMark"))}</span>` : ""}</span><span class="k-scope">${esc(L(p.scope))}</span>${tagFor(p)}</span><span class="mobile-scope mono">${esc(L(p.scope) || "")}</span></a></li>`).join("");

  // Grid view (Felipe, Nov 16 2026: "bring back the grid option for the home, 16:9 medium size"; removed Oct 28 2026):
  // medium 16:9 cards, 3 per row, cover contained on the panel colour (never cropped), title and year. Every visit opens
  // on the List (Felipe, Nov 19 2026: "always List"); Grid lasts only for that visit. The filters drive both views.
  const grid = $("grid");
  // Card covers (Felipe, Nov 16 2026): the still (cardImage, the cover, or Logofolio's six marks) always shows; every card also
  // has a silent loop (cardVideo, else images/cards/<slug>.mp4/.webm) stacked on top, invisible until the mouse is over it
  const CARDV = "?v=202612222212"; // bump when the card loops or stills are rebuilt (images are cached for a day)
  // the still is the loop's own first frame (images/cards/<slug>.jpg, no logos or text) unless a project sets cardImage
  const cardStill = p => p.cardImage || !(p.logos || p.pieces) ? `<img src="${esc(p.cardImage || `images/cards/${p.slug}.jpg${CARDV}`)}" alt="" loading="lazy" decoding="async">`
    : `<span class="card-word" aria-hidden="true">${esc(L(p.title))}</span>`; // Logofolio (Felipe, Nov 17 2026): its name, set like the section headings; the marks roll on hover
  const cardFilm = p => { if (p.pieces && !p.cardVideo) return ""; // Concepts & KVs: no loop until its pieces arrive
    const v = p.cardVideo || { mp4: `images/cards/${p.slug}.mp4${CARDV}`, webm: `images/cards/${p.slug}.webm${CARDV}` };
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return "";
    return `<video class="card-film" muted loop playsinline preload="none" aria-hidden="true">${v.webm ? `<source src="${esc(v.webm)}" type="video/webm">` : ""}<source src="${esc(v.mp4)}" type="video/mp4"></video>`; };
  grid.innerHTML = WORK.map((p, i) => `<a class="card" href="${href(p)}" data-i="${i}"><div class="ph">${cardStill(p)}${cardFilm(p)}</div>
    <div class="row"><b>${esc(L(p.title))}</b>${p.year ? `<span class="mono muted">${esc(p.year)}</span>` : ""}</div></a>`).join("");
  // Agency bento, no crop (Felipe, Dec 23 2026: "sem cropar images, tente encaixar mexendo apenas nas proporções, bento
  // VERTICAL"): every tile keeps its piece's own ratio; only sizes change. Per group of three, one big piece beside the
  // other two stacked, sides alternating, sized so both columns end level; when that leaves a column too thin or too
  // wide, the group becomes one justified row. A last pair is a justified row, a last single piece sits alone. No row
  // grows past maxH (it narrows and centres). `single`: one piece per row (phones).
  // T = width, g / g2 = gap across / down, cap = caption height under each piece.
  const ratioOf = pc => { const [a, b] = String(pc.ar || "1").split("/").map(Number); return a / (b || a); };
  function bentoPack(T, ratios, g, cap, g2, maxH, single) {
    const rects = []; let y = 0;
    const put = (k, x, top, w) => { const h = w / ratios[k]; rects[k] = { x, y: top, w, h }; return h + cap; };
    const row = ks => { // justified row, capped in height
      const sum = ks.reduce((t, k) => t + ratios[k], 0); let h = (T - g * (ks.length - 1)) / sum;
      if (h > maxH) h = maxH; let x = (T - (h * sum + g * (ks.length - 1))) / 2;
      ks.forEach(k => { const w = h * ratios[k]; put(k, x, y, w); x += w + g; }); y += h + cap + g2;
    };
    if (single) ratios.forEach((r, k) => row([k]));
    else for (let i = 0, grp = 0; i < ratios.length; i += 3, grp++) {
      const set = ratios.map((r, k) => k).slice(i, i + 3);
      if (set.length < 3) { row(set); continue; }
      const [B, s1, s2] = set, rB = ratios[B], r1 = ratios[s1], r2 = ratios[s2];
      const w = ((T - g) / rB - cap - g2) / (1 / rB + 1 / r1 + 1 / r2), WB = T - g - w, hB = WB / rB;
      if (w < T * .26 || w > T * .5 || hB > maxH * 1.15) { row(set); continue; }
      const right = grp % 2, xB = right ? w + g : 0, xS = right ? 0 : WB + g;
      put(B, xB, y, WB); const h1 = put(s1, xS, y, w); put(s2, xS, y + h1 + g2, w);
      y += hB + cap + g2;
    }
    return { rects, height: Math.max(0, y - g2) };
  }
  // Agency years. Main view = columns (Felipe, Dec 24 2026: "um overview legal sem ter que ficar clicando em tudo"): one
  // tall card per agency, every one of its pieces whole in a small mosaic, all agencies side by side; the whole card opens the
  // agency's page (never a single piece). "List" brings back the rows of Dec 23 2026: years, name, role, clients, a strip.
  const agBox = $("agencies-list"), agCols = $("agencies-cols");
  if (agBox) {
    if (!AGENCIES.length) $("agencies").hidden = true;
    const known = v => v && v !== "?" ? esc(v) : "", art = p => (p.pieces || []).filter(pc => pc.src);
    const count = p => art(p).length ? `${pad(art(p).length)} ${esc(L({ en: "pieces", pt: "peças" }))}` : esc(L({ en: "Coming soon", pt: "Em breve" }));
    // A column = one highlight + two justified rows (Felipe, Dec 25 2026: "1 destaque e mais duas linhas ... que se adapte à
    // tela do usuário"). The target height follows the screen (the column fits under its head), the pieces in each row are
    // picked to fill it (columnPicks first, then the others in order) and every column ends on the same line. Pieces stay whole.
    const mosaic = p => art(p).length ? `<span class="ag-mosaic" data-ag="${esc(p.slug)}"></span>`
      : `<span class="ag-soon mono">${esc(L({ en: "Coming soon", pt: "Em breve" }))}</span>`;
    const pool = p => { const all = art(p), picks = (p.columnPicks || [0]).map(i => all[i]).filter(Boolean);
      const first = picks[0] || all[0];
      const rest = [...new Set([...picks.slice(1), ...all])].filter(pc => pc !== first && ratioOf(pc) > .55 && ratioOf(pc) < 2.6);
      // the first eight, plus upright pieces from further down: they give a line its height
      return { first, rest: [...rest.slice(0, 8), ...rest.slice(8).filter(pc => ratioOf(pc) < 1.3).slice(0, 4)] }; };
    // every way to fill one row with 2 to 4 pieces of the pool, justified to the width W
    const rowsFor = (rest, W, g) => { const out = [], min = Math.max(52, W * .2);
      const walk = (from, mask, sum, idx, n) => {
        if (n >= 2) { const h = (W - g * (n - 1)) / sum;
          if (rest.every((pc, k) => !(mask >> k & 1) || ratioOf(pc) * h >= min)) out.push({ mask, h, n, idx }); }
        if (n < 4) for (let k = from; k < rest.length; k++) walk(k + 1, mask | 1 << k, sum + ratioOf(rest[k]), idx + k, n + 1);
      };
      walk(0, 0, 0, 0, 0); return out; };
    // lead: the second pick must open the first line, right under the highlight (Felipe, Dec 27 2026, Euro column)
    const pickRows = (rows, room, g, want, lead) => { let best = null, score = Infinity;
      for (let i = 0; i < rows.length; i++) for (let j = i + 1; j < rows.length; j++) {
        const a = rows[i], b = rows[j]; if (a.mask & b.mask || lead && !((a.mask | b.mask) & 1)) continue;
        const left = room - a.h - b.h;
        const sc = 2 * Math.abs(left) + 30 * (Math.abs(a.n - want) + Math.abs(b.n - want)) + 1.5 * (a.idx + b.idx);
        if (sc < score) score = sc, best = [a, b];
      }
      return best && best.sort((a, b) => lead ? (b.mask & 1) - (a.mask & 1) : b.h - a.h); };
    let laid = "";
    const layColumns = () => {
      const boxes = [...agCols.querySelectorAll(".ag-mosaic")], W = boxes[0]?.clientWidth;
      if (!W) return;
      const key = `${Math.round(W)}x${Math.round(innerHeight / 60)}`;
      if (key === laid) return; laid = key;
      const g = W < 300 ? 6 : 10;
      // the wider the column, the more pieces per line: 3 on a laptop, 4 on a large screen
      const want = W < 420 ? 3 : 4, row = (W - g * (want - 1)) / (want * 1.55);
      // taller screens give the two lines more height, so a column always fits under its head
      const head = boxes[0].getBoundingClientRect().top - agCols.getBoundingClientRect().top;
      const extra = Math.max(0, Math.min(row, (innerHeight - head - W * .65 - 2 * row - 60) / 2));
      const cols = boxes.map(box => { const agency = AGENCIES.find(p => p.slug === box.dataset.ag), { first, rest } = pool(agency), lead = agency.keepSecond;
        const h0 = W / ratioOf(first), rows = rowsFor(rest, W, g);
        return { box, first, rest, h0, rows, lead, best: pickRows(rows, 2 * (row + extra), g, want, lead) }; });
      const total = c => c.h0 + (c.best || []).reduce((t, r) => t + g + r.h, 0);
      const end = Math.max(...cols.map(total)); // the tallest column sets the common bottom line
      cols.forEach(c => {
        if (total(c) < end - 2) c.best = pickRows(c.rows, end - c.h0 - 2 * g, g, want, c.lead) || c.best;
        const list = c.best || [], spare = list.length ? Math.max(0, end - total(c)) / list.length : 0;
        const rects = [{ pc: c.first, x: 0, y: 0, w: W, h: c.h0 }]; let y = c.h0;
        list.forEach(r => { y += g + spare; let x = 0;
          c.rest.forEach((pc, k) => { if (!(r.mask >> k & 1)) return; const w = ratioOf(pc) * r.h; rects.push({ pc, x, y, w, h: r.h }); x += w + g; });
          y += r.h; });
        const height = Math.max(end, y);
        c.box.style.aspectRatio = `${W} / ${height.toFixed(1)}`;
        c.box.innerHTML = rects.map(r => `<img src="${esc(SMALL(r.pc.src))}" alt="${esc([r.pc.brand, L(r.pc.title)].filter(Boolean).join(" · "))}" loading="lazy" decoding="async" style="left:${(r.x / W * 100).toFixed(3)}%;top:${(r.y / height * 100).toFixed(3)}%;width:${(r.w / W * 100).toFixed(3)}%;height:${(r.h / height * 100).toFixed(3)}%">`).join("");
      });
    };
    // Column head: name, a short technical sheet (role, years · city, pieces) and one short paragraph (Felipe, Dec 24 2026)
    agCols.innerHTML = AGENCIES.map(p => `<li><a class="ag-card" href="${href(p)}">
      <span class="ag-name">${esc(L(p.title)).replace("\\", "\\<wbr>").replace(/(\w)-(\w)/g, "$1\u2011$2")}</span>
      <span class="ag-ficha mono">${art(p).length ? `${known(p.year) ? `<span>${known(L(p.role))}</span><span>${known(p.year)} · São Paulo</span>` : ""}<span class="ag-n">${count(p)} ${diagonalArrow}</span>` : ""}</span>
      <span class="ag-text mono">${p.short ? esc(L(p.short)) : ""}</span>
      ${mosaic(p)}
    </a></li>`).join("");
    new ResizeObserver(() => requestAnimationFrame(layColumns)).observe(agCols);
    addEventListener("resize", () => requestAnimationFrame(layColumns));
    document.fonts?.ready.then(() => { laid = ""; layColumns(); });
    agBox.innerHTML = AGENCIES.map(p => `<li><a class="ag-row" href="${href(p)}">
      <span class="ag-years mono">${known(p.year)}</span>
      <span class="ag-name">${esc(L(p.title))}</span>
      <span class="ag-role mono">${known(L(p.role))}</span>
      <span class="ag-clients mono">${known(L(p.client))}</span>
      <span class="ag-strip" aria-hidden="true">${(p.columnPicks ? p.columnPicks.map(i => art(p)[i]).filter(Boolean) : art(p)).slice(0, 3).map(pc => `<img src="${esc(SMALL(pc.src))}" alt="" loading="lazy" decoding="async">`).join("")}</span>
      <span class="ag-count mono">${count(p)} ${diagonalArrow}</span>
    </a></li>`).join("");
    // Columns / List: phones open on the list (Felipe, Dec 24 2026), wider screens on the columns; the choice is not remembered
    const agBtns = [...document.querySelectorAll("#agencies .ag-view-by button")];
    agBtns.forEach(b => b.addEventListener("click", () => {
      agBtns.forEach(o => o.setAttribute("aria-pressed", String(o === b)));
      agCols.hidden = b.dataset.view !== "cols"; agBox.hidden = !agCols.hidden;
    }));
    if (matchMedia("(max-width:760px)").matches) agBtns.find(b => b.dataset.view === "list")?.click();
  }
  // Selected work (the three picks above the list) share the Grid cards' still + hover loop (Felipe, Dec 21 2026)
  const picks = $("picks");
  picks.innerHTML = S.selected.map(pick => {
    const p = S.projects.find(project => project.slug === pick.slug);
    if (!p) return "";
    return `<a class="card" href="${href(p)}"><div class="ph">${cardStill(p)}${cardFilm(p)}</div>
      <strong>${esc(L(p.title))} ${diagonalArrow}</strong><span class="mono">${esc(L(pick))}</span>
    </a>`;
  }).join("");
  // Wide screens magnify the smaller loop frames. Fade back to the original
  // still on exit while preserving the playback position for the next hover.
  const stopCard = card => {
    const video = card?.querySelector("video.card-film");
    if (!video) return;
    video.onplaying = null;
    if (!video.paused) video.pause();
    if (innerWidth >= 1920) card.classList.remove("moving");
  };
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const playCard = card => {
      const video = card?.querySelector("video.card-film");
      if (!video || !video.paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      video.onplaying = () => card.classList.add("moving");
      // V3: the loop's first frame is the still, so once it is loaded it can show at once (no wait, nothing fading in over it)
      if (V3 && video.readyState >= 2) card.classList.add("moving");
      video.play().catch(() => {});
    };
    // V3: load the loops of the cards near the screen ahead of the hover, so the first hover starts at once (Felipe, Dec 22 2026: hovers lagged)
    if (V3) { const pre = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; pre.unobserve(e.target);
      const v = e.target.querySelector("video.card-film"); if (v && v.preload === "none") { v.preload = "auto"; v.load(); } }), { rootMargin: "600px 0px" });
      grid.querySelectorAll(".card").forEach(c => pre.observe(c)); }
    [grid, picks].forEach(box => {
      box.addEventListener("pointerover", e => playCard(e.target.closest(".card")));
      box.addEventListener("pointerout", e => { const c = e.target.closest(".card"); if (!c || c.contains(e.relatedTarget)) return;
        stopCard(c); });
      // keyboard focus only: a script focus (back from a case lands on the card) must not start a loop with no hover
      box.addEventListener("focusin", e => { const c = e.target.closest(".card"); if (c && c.matches(":focus-visible")) playCard(c); });
      box.addEventListener("focusout", e => stopCard(e.target.closest(".card")));
    });
  }
  const works = document.querySelector(".works"), vList = $("view-list"), vGrid = $("view-grid");
  const pauseCards = () => document.querySelectorAll(":is(#grid,#picks) .card").forEach(stopCard);
  document.addEventListener("visibilitychange", () => { if (document.hidden) pauseCards(); });
  const setView = asGrid => {
    if (!asGrid) pauseCards();
    works.classList.toggle("as-grid", asGrid);
    capHover = null;
    capQueue();
    vList.setAttribute("aria-pressed", String(!asGrid)); vGrid.setAttribute("aria-pressed", String(asGrid));
  };
  vList.onclick = () => setView(false); vGrid.onclick = () => setView(true);
  // V3: the bento replaces the list (Felipe, Dec 22 2026: "substitui a lista na home"). Cards are stills; their loop plays
  // on mouse over, as everywhere (Felipe, Dec 22 2026: only the showreel moves by itself)
  if (V3) queueMicrotask(() => setView(true)); // after the whole script has run (setView touches the list caption set up below)
  // V3 draft B: "View list" opens the list as a sheet sliding in from the right, over the bento (Felipe, Dec 22 2026: "voltar com um ver lista")
  if (V3) {
    vList.textContent = L({ en: "View list", pt: "Ver lista" });
    const idx = $("index"), shade = document.createElement("div"), x = document.createElement("button");
    shade.className = "v3-shade"; x.type = "button"; x.className = "v3-list-x mono"; x.textContent = "✕"; x.setAttribute("aria-label", L({ en: "Close list", pt: "Fechar lista" }));
    works.append(shade); idx.before(x);
    const openList = on => { works.classList.toggle("list-panel", on); document.documentElement.classList.toggle("list-lock", on); if (on) idx.scrollTop = 0; };
    vList.onclick = () => openList(true); x.onclick = shade.onclick = () => openList(false);
    document.addEventListener("keydown", e => { if (e.key === "Escape" && works.classList.contains("list-panel")) { e.stopPropagation(); openList(false); } }, true);
    idx.addEventListener("click", e => { if (e.target.closest("a")) openList(false); });
  }

  try { localStorage.removeItem("view"); } catch (e) {} // drop the old remembered choice (until Nov 19 2026)

  // Curated, multi-discipline work filters. AI is based on the explicit *tool
  // convention in content.js, never on a project's year or aesthetic.
  const filterCategories = [
    { id: "all", label: L({ en: "ALL", pt: "TODOS" }) },
    { id: "branding", label: "BRANDING" },
    { id: "campaigns", label: L({ en: "CAMPAIGNS / ADS", pt: "CAMPANHAS / PUBLICIDADE" }) }, // Felipe, Oct 29 2026
    { id: "film", label: L({ en: "FILM & TV", pt: "FILME & TV" }) },
    { id: "digital", label: "DIGITAL / SOCIAL" },
    { id: "ai", label: T("aiMark") },
    { id: "posters", label: L({ en: "POSTERS / MUSIC", pt: "PÔSTERES / MÚSICA" }) },
  ];
  // Each case can appear in multiple disciplines; order always follows S.projects.
  const curatedFilters = {
    "Seja ANTI": ["campaigns", "digital"],
    "Globo": ["branding", "film"],
    "Ramón": ["branding"],
    "FIO": ["film", "posters"],
    "SCRV*": ["branding", "digital"],
    "Housecall Pro": ["branding", "campaigns", "digital"], // was keyed "HCP Top 50 Names" before the Oct 28 rename
    "Adidas 60": ["campaigns", "film"],
    "Cinema Especial": ["film"],
    "XP Investments": ["branding", "campaigns"],
    "XP Inc.": ["branding", "campaigns"],
    "THURA": ["branding"],
    "DMA": ["branding"], // Felipe, Oct 29 2026: DMA is branding only
    "Tela Quente": ["film"],
    "CoreHi": ["branding"],
    "Gig Posters": ["posters"], // Dec 22 2026: Dirty Projectors moved inside it
    "Explosions in the Sky": ["posters"], "DJ Shadow": ["posters"],
    "Globoplay": ["branding", "film", "digital"],
    "Lomography": ["digital"],
    "Logofolio": ["branding"],
    "Concepts & KVs": ["campaigns"], // Dec 5 2026: provisional, ask Felipe which filters it joins
    "DISORD/AIR": ["digital"], "Carbono": ["digital"], // Felipe, Nov 26 2026: both count as social media
    "PopStar": ["branding", "film"],
    "Popstar": ["branding", "film"],
  };
  const categoryFor = p => [
    ...(curatedFilters[L(p.title)] || []),
    ...(Array.isArray(p.tools) && p.tools.some(t => typeof t === "string" && t.startsWith("*")) ? ["ai"] : [])
  ];
  const filterBar = $("work-filters");
  const filterResults = $("work-filter-results");
  const filterButtons = filterCategories.map(({ id, label }) => {
    const count = id === "all" ? WORK.length : WORK.filter(p => categoryFor(p).includes(id)).length;
    return `<button class="work-filter mono" type="button" data-filter="${id}" aria-pressed="${id === "all"}"><span>${esc(label)}</span><sup>${String(count).padStart(2, "0")}</sup></button>`;
  }).join("");
  filterBar.innerHTML = filterButtons;
  let selectedFilter = "all";
  const selectWorkFilter = id => {
    if (!filterCategories.some(f => f.id === id)) id = "all";
    selectedFilter = id;
    try { sessionStorage.setItem("workFilter", id); } catch (e) {}
    let visible = 0;
    [...index.children].forEach((li, i) => {
      const show = id === "all" || categoryFor(S.projects[i]).includes(id);
      li.hidden = !show;
      const card = grid.children[i];
      if (card) {
        card.hidden = !show;
        if (!show) stopCard(card);
      }
      if (show) visible++;
    });
    filterBar.querySelectorAll("button[data-filter]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === id));
    });
    if (V3) { let n = 0; [...grid.children].forEach(c => { if (c.hidden) return; const k = n % 6; c.dataset.b = k === 0 ? "big-l" : k === 3 ? "big-r" : "small"; n++; }); }
    filterResults.textContent = `${String(visible).padStart(2, "0")} / ${String(WORK.length).padStart(2, "0")}`;
    filterResults.setAttribute("aria-label", L({ en: `${visible} of ${WORK.length} projects shown`, pt: `${visible} de ${WORK.length} projetos visíveis` }));
  };
  filterBar.addEventListener("click", e => {
    const btn = e.target.closest("button[data-filter]");
    if (btn) {
      selectWorkFilter(btn.dataset.filter);
      capHover = null;
      capQueue();
    }
  });
  // A language switch reloads the page: the filter picked before it comes back with the scroll position
  let savedWorkFilter = null;
  try { savedWorkFilter = sessionStorage.getItem("workFilter"); } catch (e) {}
  selectWorkFilter(resumeFilter || savedWorkFilter || "all");


  const syncSkipLink = inCase => {
    const skip = $("skip-link");
    if (skip) skip.setAttribute("href", inCase ? location.pathname + "#case" : "/#work");
  };
  // Skip link (first Tab stop): to the work list, or to the project title on a project page, without touching the hash
  $("skip-link")?.addEventListener("click", e => {
    e.preventDefault();
    const to = document.body.classList.contains("in-case") ? $("case").querySelector(".case-title, .cb-brand") : works;
    if (!to) return;
    to.setAttribute("tabindex", "-1"); to.scrollIntoView({ behavior: "instant" }); lenisSync(); to.focus({ preventScroll: true });
  });

  // ---------- Optical left edge ----------
  // Big type starts where its ink starts, not where its side bearing starts, so a huge B or D lines up with the
  // small copy above and below it on the page margin. The bearing is measured once per glyph, in em, so it scales.
  const INK = ".c-tl, .name, .loader .ln:not(.boom), .tag b, .h2, .index .t, .big, .case-title, .chap-h, .ltext, .swap-ba b, .case-stats b, .ab-intro";
  const inkCache = {}, inkCtx = document.createElement("canvas").getContext("2d");
  const inkAlign = (root = document) => root.querySelectorAll(INK).forEach(el => {
    const cs = getComputedStyle(el.querySelector(".word > span, .w > span, .ti") || el);
    let ch = el.textContent.trim()[0];
    if (!ch) return;
    if (cs.textTransform === "uppercase") ch = ch.toUpperCase();
    const key = `${cs.fontWeight} ${cs.fontFamily} ${ch}`;
    if (!(key in inkCache)) { inkCtx.font = `${cs.fontWeight} 100px ${cs.fontFamily}`; inkCache[key] = -inkCtx.measureText(ch).actualBoundingBoxLeft / 100; }
    el.style.marginLeft = inkCache[key] > 0 ? `${(-inkCache[key]).toFixed(3)}em` : "";
  });
  (document.fonts ? Promise.all([document.fonts.load("700 100px Figtree"), document.fonts.load("300 100px Fraunces")]).then(() => document.fonts.ready) : Promise.resolve()).then(() => inkAlign());

  // ---------- Intro ----------
  const stage = $("top"), corners = $("corners");
  // Lines of words cut on one by one in the song's rhythm, then after a short pause loaderBig lands huge below them, one word at a time, and bursts to reveal the site
  let d = 0.2;
  const loaderEl = $("loader");
  loaderEl.innerHTML = L(S.loader).map((line, li) => `<div class="ln">${line.map(w => {
    const html = `<span${w[0] === "*" ? ` class="blue"` : ""} style="--d:${d.toFixed(2)}s">${esc(w.replace(/^\*/, ""))}</span>`;
    d += 0.2; return html; }).join(" ")}</div>`).join("")
    // MY, then HOUSE a beat later, as sung (Felipe, Oct 27 2026): the second word is a <b> inside the one burst span
    + (S.loaderBig ? `<div class="ln boom"><span style="--d:${(d + 0.45).toFixed(2)}s;--d2:${(d + 0.85).toFixed(2)}s">${
      esc(L(S.loaderBig)).replace(/^(\S+)(\s+)(.+)$/, "$1$2<b>$3</b>")}</span></div>` : "");
  // The big line fills the width and bursts from the middle of its first letter's left stem, so the screen goes solid blue
  const fitBig = () => {
    const big = loaderEl.querySelector(".boom span");
    if (!big || !loaderEl.offsetParent) return;
    // Fit by ink, not by the text box: the ink of the line ends with the same white margin on the right as on the left
    big.style.fontSize = "100px";
    const ls = getComputedStyle(loaderEl), txt = big.textContent.toUpperCase(), c0 = document.createElement("canvas").getContext("2d");
    c0.font = `${ls.fontWeight} 100px ${ls.fontFamily}`;
    const f = c0.measureText(txt[0]), l = c0.measureText(txt[txt.length - 1]);
    const inkL = -f.actualBoundingBoxLeft, inkR = l.actualBoundingBoxRight - l.width + 5; // + the trailing -.05em tracking
    const avail = loaderEl.clientWidth - parseFloat(ls.paddingLeft) - parseFloat(ls.paddingRight);
    // The big M's ink lines up with the lyric lines' first letter, and the same margin is left after the E
    const lineInk = 0; // the lyric lines are pulled onto the margin by their ink (inkAlign), so the M's ink starts on the margin too
    const size = Math.min(100 * (avail - 2 * lineInk) / (big.offsetWidth - inkL + inkR), innerHeight * .4);
    big.style.fontSize = size + "px";
    big.style.marginLeft = (lineInk - inkL * size / 100).toFixed(1) + "px";
    // Find the stem: draw the first letter and take the first solid run on its middle row
    const cs = getComputedStyle(big), cv = document.createElement("canvas"), cx = cv.getContext("2d");
    const ch = big.textContent.trim()[0].toUpperCase();
    cx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
    const m = cx.measureText(ch), w = Math.ceil(m.width + size * .2), asc = m.actualBoundingBoxAscent;
    if (!w || !asc) return; // nothing to measure yet (e.g. a window with no width)
    cv.width = w; cv.height = Math.ceil(asc + 4);
    cx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`; cx.textBaseline = "alphabetic"; cx.fillText(ch, 0, asc + 2);
    const row = Math.round(asc / 2 + 2), px = cx.getImageData(0, row, w, 1).data;
    let x0 = -1, x1 = -1;
    for (let x = 0; x < w; x++) { const on = px[x * 4 + 3] > 200; if (on && x0 < 0) x0 = x; if (!on && x0 >= 0) { x1 = x; break; } }
    const r = big.getBoundingClientRect(), range = document.createRange();
    range.setStart(big.firstChild, big.textContent.indexOf(big.textContent.trim()[0])); range.setEnd(range.startContainer, range.startOffset + 1);
    const g = range.getBoundingClientRect();
    // Baseline inside the line box: half-leading plus the font's ascent; the middle row is half the cap height above it
    const lh = parseFloat(cs.lineHeight), base = (lh - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
    const ox = g.left - r.left + (x0 >= 0 ? (x0 + (x1 > 0 ? x1 : x0 + 1)) / 2 : g.width / 2);
    const oy = base - asc / 2;
    big.style.transformOrigin = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;
  };
  // Measure only once Figtree Black is in: fonts.ready can resolve before the hidden intro asks for it
  (document.fonts ? document.fonts.load("700 100px Figtree").then(() => document.fonts.ready) : Promise.resolve()).then(fitBig, fitBig);
  addEventListener("resize", fitBig);

  // Name: every letter takes the same time but starts 80px further down, so they land as a wave
  const nameEl = $("name");
  nameEl.setAttribute("aria-label", S.name);
  const words = S.name.split(" ");
  let n = 0;
  nameEl.innerHTML = words.map((w, wi) => `<span class="word" aria-hidden="true">${
    [...w].map(ch => `<span style="--y:${80 * ++n}px">${esc(ch)}</span>`).join("")
    + (wi === words.length - 1 ? `<span class="reg" style="--y:${80 * ++n}px">®</span>` : "")
  }</span>`).join(`<span class="sp" aria-hidden="true"></span>`);

  // Fit the name to the stage width (or the longest word, if it has to wrap).
  // Skipped while the home is hidden behind a project page (nothing to measure); refitted on the way back.
  const fit = () => {
    if (!nameEl.offsetParent) return;
    nameEl.style.setProperty("--name-size", "100px");
    const kids = [...nameEl.children];
    const total = kids.reduce((s, k) => s + k.offsetWidth, 0), avail = nameEl.clientWidth;
    // Landscape screens (desktops, tablets or phones turned sideways): the name spans 40% of the width; portrait: the full width (Felipe, Dec 23 2026)
    let size = 100 * (V3 && innerWidth > innerHeight ? Math.min(avail, innerWidth * .4) : avail) / total * .98;
    if (size < 64) size = 100 * avail / Math.max(...kids.filter(k => k.classList.contains("word")).map(k => k.offsetWidth)) * .98;
    // Fit wide displays without pushing the introduction into the bottom navigation.
    if (avail > 1856) {
      // Height left for the name = stage minus the space above it (menu row), the rest of the head and the head's bottom offset.
      // Measured from the head's own size, so it doesn't depend on where the head sits (Felipe, Dec 23 2026: the name had shrunk).
      const head = nameEl.parentElement, stageH = head.parentElement.clientHeight;
      const below = stageH - (head.offsetTop + head.offsetHeight), rest = head.offsetHeight - nameEl.offsetHeight;
      const remaining = stageH - below - rest - 120;
      size = Math.min(size, Math.max(64, remaining / .9));
    } else size = Math.min(size, 360);
    nameEl.style.setProperty("--name-size", size + "px");
  };
  (document.fonts ? document.fonts.load("300 100px Fraunces").then(() => document.fonts.ready, () => {}) : Promise.resolve()).then(fit);
  addEventListener("resize", fit);

  const timers = [];
  const clear = () => { timers.forEach(clearTimeout); timers.length = 0; };
  const finish = () => { clear(); stage.classList.remove("play", "quick"); stage.classList.add("done"); corners.classList.add("on"); };
  // Start with the short reveal. Replay keeps the full intro.
  // (Felipe, Oct 30 2026, after ET Studio's first-visit-only loader). "Replay intro" still plays the whole thing.
  const quick = () => {
    clear(); corners.classList.add("on");
    stage.classList.remove("play", "done"); void stage.offsetWidth; stage.classList.add("play", "quick");
    timers.push(setTimeout(finish, 1500));
  };
  const play = () => {
    clear(); corners.classList.remove("on");
    stage.classList.remove("play", "done", "quick"); void stage.offsetWidth; stage.classList.add("play");
    timers.push(setTimeout(() => corners.classList.add("on"), 4550));
    timers.push(setTimeout(finish, 5850));
  };
  $("skip").onclick = finish;

  // Scroll handlers run at most once per frame, after the browser has scrolled (Dec 21 2026 smoothness pass: they used to
  // measure the page on every scroll event, several times per frame on fast wheels and phones)
  const perFrame = fn => { let q = 0; return () => { if (!q) q = requestAnimationFrame(() => { q = 0; fn(); }); }; };
  // Scroll cue: jumps to the work list and hides once the visitor has started scrolling
  const cue = $("cue");
  if (!S.projects.length) { cue.href = "#services"; cue.setAttribute("aria-label", T("services")); }
  cue.addEventListener("click", e => { e.preventDefault(); $(S.projects.length ? "work" : "services").scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); });
  const cueCheck = () => cue.classList.toggle("gone", scrollY > 40);
  addEventListener("scroll", perFrame(cueCheck), { passive: true }); cueCheck();
  $("replay").onclick = () => { scrollTo({ top: 0 }); reduced ? finish() : play(); };

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Brand cases open over the brand page as their own full screen (Felipe, Dec 2 2026: "MUCH BETTER"); was: open in place
  const SUBNAV = "camada";
  document.documentElement.classList.add("subnav-" + SUBNAV);

  // ---------- v2 motion (Nov 16 2026; references: buck.co, santalarch.com, dennypratama.com) ----------
  // Each piece is its own file in js/v2/ and only runs if it loaded; with reduced motion they stay still.
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  // Smooth wheel scroll (vendored Lenis): desktop only, never on touch or with reduced motion. Panels that scroll
  // on their own (music list, film rolls, dialogs) keep their native scroll.
  if (window.Lenis && fine && !reduced) {
    try { window.v2Lenis = new window.Lenis({ autoRaf: true, lerp: .12, smoothWheel: true,
      prevent: node => !!node.closest?.(".music, dialog, [data-lenis-prevent]") }); } catch (e) {}
  }
  // (A preview that followed the pointer over the work list was tried on Nov 16 2026 and removed: Felipe.)
  // (A turning 3D B®, a word-by-word tagline and a full-bleed image flash with glitch treatments were tried on Nov 16 2026
  // and taken out: Felipe kept the v1 home.)
  // Corners step aside while reading (Oct 27 2026 review): scrolling down past the first screen hides the bottom
  // corners (all four since Nov 11 2026), scrolling up or reaching the top brings them back, so they never sit on the work
  let lastY = scrollY;
  const calmCheck = () => {
    const y = scrollY, dy = y - lastY;
    if (Math.abs(dy) < 6) return;
    corners.classList.toggle("calm", dy > 0 && y > innerHeight * .6);
    lastY = y;
  };
  addEventListener("scroll", perFrame(calmCheck), { passive: true });
  // Measure the shared header independently of its slide animation.
  const caseBand = $("case-band");
  const measureHead = () => { const tr = document.querySelector(".corners .c-tr");
    if (tr) document.documentElement.style.setProperty("--cnr-h", `${Math.ceil(tr.offsetTop + tr.offsetHeight + 8)}px`); };
  // White menu over the reel / a cover only while nothing sits behind it: once the page has scrolled, the header comes
  // back on the white band, so it goes black like everywhere else (Felipe, Dec 24 2026).
  const coverHit = { reel: false, hero: false };
  const coverInk = () => { const band = scrollY > 0;
    document.body.classList.toggle("v3-on-reel", coverHit.reel && !band);
    document.body.classList.toggle("v3-on-hero", coverHit.hero && !band); };
  window.__coverHit = (k, v) => { coverHit[k] = v; coverInk(); };
  const bandCheck = () => { coverInk(); if (!caseBand) return; caseBand.classList.toggle("show", scrollY > 0);
    // a stuck bar right under the band already draws the rule, so the band leaves out its own
    const bar = document.querySelector(".rv-jump, .sub.open .sl-bar"), r = bar?.getBoundingClientRect();
    caseBand.classList.toggle("on-bar", !!r && r.height > 0 && r.top < caseBand.offsetHeight + 4); };
  measureHead(); document.fonts?.ready.then(measureHead); addEventListener("resize", measureHead); addEventListener("scroll", perFrame(bandCheck), { passive: true });

  // ---------- Project pages ----------
  // Each job has a /p/<slug>/ URL and renders in place. Legacy #p- links still open it.
  const caseEl = $("case"), wipe = $("wipe");
  // A project owns its timers, observers and window listeners. Release them before
  // replacing its DOM, so revisiting cases never accumulates detached work.
  let caseCleanups = [], caseAbort = new AbortController();
  const ownObserver = observer => { if (observer) caseCleanups.push(() => observer.disconnect()); return observer; };
  const caseListen = (target, event, listener, options = {}) => target.addEventListener(event, listener, { ...options, signal: caseAbort.signal });
  const clearCase = () => {
    caseAbort.abort(); caseAbort = new AbortController();
    caseCleanups.splice(0).forEach(cleanup => cleanup());
    io?.disconnect();
    caseEl.querySelectorAll("video").forEach(v => { v.pause(); v.removeAttribute("src"); v.querySelectorAll("source").forEach(s => s.removeAttribute("src")); v.load(); });
    // The custom cursor may have been moved into an open logo dialog.
    cursorTo(document.body);
    motionFigs = []; scrubEls = []; if (motionIO) { motionIO.disconnect(); motionNear.clear(); }
  };

  // Loose layout: each item sets its own place on a 12-column grid: { col: 1-12, span: 1-12 }.
  // (The old `shift`, `nudge`, `tight`, `speed` and `z` fields no longer do anything: nothing may overlap or drift.)
  // Text lines can sit between images: { text: { en, pt }, col, span }.
  // A chapter opens a part of the story: { chapter: { en, pt } ("01 · Intro"), kicker, head, text, col, span }.
  // A row of same-height items (posters, vertical films): { strip: [{ src | video…, ar }, …], col, span }.
  // Chapter extras: *words* in head show in the accent colour; pills: ["Naming", "*Growth"] lists the scope (* = highlighted).
  // Before → after (a rename): { swap: { before, after } }. A word set large with its dictionary entry: { word: { glyph, lang, head, note } }.
  // A row of pieces (a social carousel): { marquee: [{ src, ar }, …], caption }. It stands still and wraps,
  // so every piece is seen whole (never cropped at the edges).
  // Layout rule (Felipe, Oct 26 2026): content always fills the width, with one gap (--gap) between everything.
  // Consecutive images and films become justified rows: each takes width in proportion to its own ratio, so a row
  // shares one height, runs margin to margin and nothing is cropped. A new row starts at `col: 1`, at `span` 9+ or
  // when the spans pass 12. Every other block runs full width.
  // On phones a row of landscape pieces stacks one per line; a row of portraits stays side by side.
  // A mosaic sets `mwrap: true` on its pieces: on phones its rows wrap two to a line instead of stacking.
  // Grids (Felipe, Oct 27 2026): each project picks one of five ways to fill the same 12 columns, by its content.
  // `grid` on the project sets it; `grid` on a chapter switches it from that chapter on. All keep one --gap and
  // never crop (pieces are contained at their own ratio).
  //   fluxo    justified rows grouped by col/span (the original layout)
  //   destaque hierarchy: one piece alone, then two, then three, then one again; films at most two to a row
  //   trilho   the chapter text sticks in columns 1-4 while its images run in columns 5-12
  //   modulos  equal cells (`cell`, default 4/3), each piece whole and centred on the panel colour; a chapter can set
  //            `cols` (and `cell`) to keep its set together, small, beside the chapter text;
  //            `bare: true` drops the panel so pieces of the cell's own ratio fill it edge to edge
  //   cartaz   the chapter headline runs huge across all 12 columns; pieces keep the fluxo rows
  function looseGallery(p) {
    const ratio = ar => { const [w, h] = String(ar || "16/9").split("/").map(Number); return w / (h || 1); };
    const isMedia = it => ((it.src || it.video || it.tunnel || it.loop) && !it.scrub && !it.spin) || (it.todo && it.span < 12);
    const GRIDS = ["fluxo", "destaque", "trilho", "modulos", "cartaz"];
    const pick = g => GRIDS.includes(g) ? g : null;
    let grid = pick(p.grid) || "fluxo", mod = {};
    const jrow = row => {
      const sum = row.reduce((a, it) => a + ratio(it.ar), 0);
      // `mwrap` (a mosaic): on phones the row wraps two to a line, a third piece takes the whole line
      const wrap = row.length > 1 && row.every(it => it.mwrap);
      // `vh` on a piece caps its row's height at that share of the screen (Felipe, Oct 29 2026: Globo movement diagram smaller)
      const vh = row.find(it => +it.vh);
      return `<div class="jrow${wrap ? " wrap-m" : row.length > 1 && sum > 2.2 ? " stack-m" : ""}" style="--sum:${sum.toFixed(4)};--n:${row.length}${vh ? `;--vh:${+vh.vh}svh` : ""}">${
        row.map(it => it.todo ? block(it, p, `--r:${ratio(it.ar).toFixed(4)}`) : fig(it, p, `--r:${ratio(it.ar).toFixed(4)}`)).join("")}</div>`;
    };
    // A run of consecutive pieces, laid out by the grid in force
    const layRun = (run, g, afterPair) => {
      if (!run.length) return "";
      if (g === "destaque") {
        // After a text + piece pair the cadence starts at two; films go at most two to a row
        const SIZES = [1, 2, 3]; let out = "", k = afterPair ? 1 : 0, row = [];
        const want = () => row.some(x => x.video || x.tunnel) ? Math.min(2, SIZES[k % 3]) : SIZES[k % 3];
        run.forEach(it => {
          row.push(it); if (row.length >= want()) { out += jrow(row); row = []; k++; }
        });
        if (row.length) out += jrow(row);
        return out;
      }
      if (g === "modulos") {
        const films = [], cells = [];
        run.forEach(it => (it.video || it.tunnel ? films : cells).push(it));
        const n = cells.length;
        // Two pieces or fewer are not a series: they stay a justified row
        if (n < 3) return films.map(f => jrow([f])).join("") + (n ? jrow(cells) : "");
        // Columns that leave the fewest empty cells, preferring four
        const cell = mod.cell || p.cell || "4/3";
        const cols = mod.cols ? +mod.cols : n <= 4 ? Math.max(n, 1) : [4, 3].sort((a, b) => ((a - n % a) % a) - ((b - n % b) % b))[0];
        return films.map(f => jrow([f])).join("") + (n ? `<div class="mods${mod.bare ? " bare" : ""}" style="--mc:${cols}">${cells.map(it =>
          it.todo ? block(it, p, `--ar:${esc(cell)}`) : fig({ ...it, ar: cell }, p)).join("")}</div>` : "");
      }
      // fluxo, trilho and cartaz rows: justified, grouped by col/span
      let out = "", row = [], used = 0;
      const flush = () => { if (row.length) out += jrow(row); row = []; used = 0; };
      run.forEach(it => {
        const span = Math.min(12, it.span || 12);
        if (row.length && (it.col === 1 || span >= 9 || used + span > 12)) flush();
        row.push(it); used += span;
        if (span >= 9) flush();
      });
      flush();
      return out;
    };
    // Walk the gallery: blocks and runs of pieces. Text never floats alone above its images (Felipe, Oct 27 2026):
    // a chapter, or a text line, sits in a side column next to the piece it talks about. Trilho keeps the chapter
    // text beside all its pieces; cartaz sets the headline huge above and pairs the rest with the first piece.
    let html = "", run = [], side = null, main = "", pend = null;
    const out = h => { if (side !== null) main += h; else html += h; };
    // `side` on the piece: a second, smaller piece (e.g. a vertical film) sharing the piece's row in cols 6-12,
    // both at one height (widths in proportion to their ratios), so no void opens between them (Felipe, Oct 28 2026)
    const pairWith = (h, sd, wide = false) => { out(`<div class="pair${pend.cz ? " cz" : ""}${pend.solo && pend.solo.startsWith("<section") ? " ch" : ""}${sd ? " has-side" : ""}${wide ? " feature-wide" : ""}"><div class="pair-fig">${
      sd ? `<div class="side-row">${h}${fig(sd, p, `--ar:${esc(sd.ar || "9/16")};--rw:${ratio(sd.ar || "9/16").toFixed(4)}`)}</div>` : h}</div><div class="pair-text">${pend.html}</div></div>`); pend = null; };
    const flushRun = () => {
      let paired = false;
      // Fluxo keeps its rows whole: the text pairs only with a piece that would sit alone in its row anyway
      if (pend && run.length && grid === "fluxo") {
        const a = Math.min(12, run[0].span || 12), b = run[1] ? Math.min(12, run[1].span || 12) : 0;
        if (run.length > 1 && a < 9 && b < 9 && run[1].col !== 1 && a + b <= 12) closePend();
      }
      // A chapter that sets `cols` keeps its whole set of modules together beside the text (small, even cells)
      if (pend && run.length && grid === "modulos" && mod.cols) { pairWith(layRun(run, grid)); run = []; return; }
      if (pend && run.length) { const first = run.shift(); pairWith(first.todo ? block(first, p) : fig(first, p, `--r:${ratio(first.ar).toFixed(4)}${+first.vh ? `;--vh:${+first.vh}svh` : ""}`)); paired = true; }
      out(layRun(run, grid, paired)); run = [];
    };
    const closePend = () => { if (pend) { out(pend.cz ? `<div class="pair cz solo"><div class="pair-text">${pend.html}</div></div>` : pend.solo); pend = null; } };
    const closeSide = () => { if (side !== null) { html += `<div class="trilho"><div class="tr-side">${side}</div><div class="tr-main">${main}</div></div>`; side = null; main = ""; } };
    let chapN = 0, folded = false;
    p.gallery.forEach(it => {
      if (isMedia(it)) { run.push(it); return; }
      flushRun();
      if (it.chapter) {
        closePend(); closeSide();
        // v2 (Nov 16 2026): shorter cases. Chapters after `fold` wait behind one control, in place, nothing removed
        if (+p.fold && ++chapN === +p.fold + 1) { html += `<div class="case-fold" hidden>`; folded = true; }
        grid = pick(it.grid) || grid; mod = { cols: it.cols, cell: it.cell, bare: it.bare };
        const ch = block(it, p);
        if (grid === "trilho") { side = ch.replace('class="chap"', 'class="chap tr"'); return; }
        // Cartaz: the headline runs huge across all 12 columns; label and text sit below it as usual, pieces keep their rows
        if (grid === "cartaz") { html += ch.replace('class="chap"', 'class="chap cz"'); return; }
        if (it.fullWidthIntro) { html += ch; return; }
        pend = { html: ch.replace('class="chap"', 'class="chap tr"'), solo: ch };
        return;
      }
      // A flip, strip or live page can take the pending text beside it
      if (pend && (it.flip || it.roll || it.rooms || it.strip || it.bars || it.embed || it.yt || it.spotify || it.soundcloud || it.cbPalette || it.cbFeed)) { pairWith(block(it, p), it.side, !!it.featureWide); return; }
      closePend();
      // A text line pairs with the piece or flip that follows it
      if (it.text && !side) { pend = { html: `<p class="ltext side">${esc(L(it.text))}</p>`, solo: block(it, p) }; return; }
      // Scroll sequences and 360° viewers need the full width
      if ((it.scrub || it.spin) && side !== null) closeSide();
      out(block(it, p));
    });
    flushRun(); closePend(); closeSide();
    if (folded) { const rest = p.gallery.filter(it => it.chapter).length - +p.fold;
      html += `</div><button type="button" class="case-fold-btn mono" aria-expanded="false"><span>${esc(T("fullCase"))}</span><span class="muted">${esc(T("moreChapters").replace("{n}", rest))}</span><span aria-hidden="true">↓</span></button>`; }
    return `<div class="loose g-${pick(p.grid) || "fluxo"}">${html}</div>`;
  }

  // A full-width block in the loose gallery: chapter, text, rename, word, marquee, flip, strip, embed, placeholder,
  // or a scroll sequence / 360° viewer
  function block(it, p, style = "") {
    const speed = "";
    if (it.chapter) return `<section class="chap" style="${style}">
      <p class="chap-k mono"><span>${esc(L(it.chapter))}</span>${it.kicker ? `<span class="muted">${esc(L(it.kicker))}</span>` : ""}</p>
      <h2 class="chap-h">${esc(L(it.head)).replace(/\*(.+?)\*/g, "<em>$1</em>")}</h2>${it.text ? `<p class="body">${esc(L(it.text))}</p>` : ""}${
        // `pillsAll` (Globo On, Felipe Nov 11 2026): every pill marked in the same accent, a plain list of what the chapter covers (no clicks)
        it.pills ? `<ul class="pills mono${it.pillsAll ? " all" : ""}">${it.pills.map(x => { const t = L(x); return `<li${it.pillsAll || t[0] === "*" ? ` class="on"` : ""}>${esc(t.replace(/^\*/, ""))}</li>`; }).join("")}</ul>` : ""}</section>`;
    // Something the story still needs (an image, a fact, a section): a dashed box saying what is missing
    // `resultLink` (FIO, Felipe Dec 5 2026: "even before opening the case, a button and a thumb: see the result, or the
    // menu below for the full cases"): a still of the film beside a blue button that opens that case of the brand (#slug)
    if (it.resultLink) {
      const r = it.resultLink;
      return `<a class="result-link" href="${esc(href(p))}#${esc(r.case)}" data-go="${esc(r.case)}">
        <span class="result-txt"><span class="chap-k mono">${esc(L(r.kicker))}</span>
          <span class="result-btn mono">${esc(L(r.label))}${arwSvg("next")}</span>
          <span class="result-note mono">${esc(L(r.note))}</span></span>
        <span class="result-thumb"><img src="${esc(r.thumb)}" alt="${esc(L(r.alt || r.label))}" loading="lazy" decoding="async"><span class="result-tag mono">${esc(L(r.tag))}</span></span>
      </a>`;
    }
    if (it.episodeLink) {
      const e = it.episodeLink;
      return `<a class="case-episode-link" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(L(e.title))}">
        <span class="case-episode-meta mono">${esc(L(e.detail))}</span>
        <span class="case-episode-title">${esc(L(e.title))}<span aria-hidden="true"> ${diagonalArrow}</span></span>
      </a>`;
    }
    // Carbono's palette and feed pieces (js/carbono-case.js, Nov 16 2026)
    if (it.cbPalette && window.CarbonoCase) return window.CarbonoCase.palette({ L, esc, data: S.carbono });
    if (it.cbFeed && window.CarbonoCase) return window.CarbonoCase.feed({ L, esc, data: S.carbono });
    if (it.todo) return `<div class="todo${style ? " fig" : ""}" style="${style}${it.ar ? `;--ar:${esc(it.ar)}` : ""}"><p class="mono"><b>${esc(T("missing"))}</b> ${esc(L(it.todo))}</p></div>`;
    // Globo's functional gradients as living, CSS-only specimens (existing historic source artwork remains above).
    // Globo On system, drawn on the page instead of brandbook pages (Felipe, Nov 11 2026: "não use nada cru, tirado
    // direto do brandbook"). `goMarca`: the three logo versions as masks over the brand's own gradients.
    // `goCores`: the palette as bars; hovering or focusing one repaints the big 45° panel at 75 / 25 (CSS :has, no JS).
    if (it.goMarca) return `<section class="go-marca" style="${style}" aria-label="${esc(L({ en: "Logo versions", pt: "Versões do logo" }))}">
      ${[["selo", "01", { en: "Primary — the seal", pt: "Primária — o selo" }],
         ["on", "02", { en: "Primary, complementary — without the outer circle", pt: "Primária complementar — sem o círculo de fora" }],
         ["horizontal", "03", { en: "Secondary — GLOBOON, for narrow spaces and small sizes", pt: "Secundária — GLOBOON, para espaços estreitos e tamanhos pequenos" }]]
        .map(([k, n, cap]) => `<figure class="go-tile go-${k}"><div class="go-face" role="img" aria-label="${esc(L(cap))}"><i style="-webkit-mask-image:url(images/globo-on/marca/${k}.png);mask-image:url(images/globo-on/marca/${k}.png)"></i></div><figcaption class="mono muted">${n} · ${esc(L(cap))}</figcaption></figure>`).join("")}</section>`;
    if (it.goCores) { const C = [["magenta", "#E71D73", "#FFCC00"], ["laranja", "#E94E1B", "#FFCC00"], ["azul", "#32B3CA", "#28235D"], ["amarelo", "#FFCC00", "#E94E1B"], ["areia", "#A48A7B", "#5E4C40"], ["verde", "#95C11F", "#FFCC00"], ["creme", "#F5F0E0", "#A48A7B"]];
      return `<section class="go-cores" style="${style};${C.map(([, a, b], k) => `--a${k}:${a};--b${k}:${b}`).join(";")}" aria-label="${esc(L({ en: "Color palette", pt: "Paleta de cores" }))}">
        <div class="go-panel" aria-hidden="true"><span class="mono">45° · 75 / 25</span><i style="-webkit-mask-image:url(images/globo-on/marca/selo.png);mask-image:url(images/globo-on/marca/selo.png)"></i></div>
        <div class="go-bars mono">${C.map(([n, a, b], k) => `<button type="button" class="go-bar go-c${k}${k ? "" : " on"}" data-k="${a}" style="--a:${a};--b:${b}" aria-pressed="${!k}"><span>${a}</span></button>`).join("")}</div>
        <p class="go-hint mono muted">${esc(L({ en: "Six colors and a cream. Click a color to repaint the panel: 75% main color, 25% second, always at 45°.", pt: "Seis cores e um creme. Clica numa cor pra repintar o painel: 75% da cor principal, 25% da segunda, sempre a 45°." }))}</p></section>`; }
    // `goFrames`: the original on-air styleframes as a mosaic (Felipe, Nov 11 2026: "a nice grid with the original
    // styleframes"). A `big` frame takes 8 columns and two rows beside two small ones (`right` puts it on the right);
    // the rest sit three to a row; `seq` lays a sequence five to a row, in order. All frames are 16:9 and contained, never cropped. Phones: big frames full width, the rest in pairs.
    if (it.goFrames) return `<figure class="go-frames${it.seq ? " seq" : ""}" style="${style}"><div class="go-fr-grid">${it.goFrames.map(f =>
      `<div class="go-fr${f.big ? " big" : ""}${f.right ? " r" : ""}"><img src="${esc(f.src)}" alt="${esc(L(f.alt) || "")}" loading="lazy" decoding="async"></div>`).join("")}</div>${it.caption ? `<figcaption class="mono muted">${esc(L(it.caption))}</figcaption>` : ""}</figure>`;
    if (it.gradientPalette) return `<section class="globo-palette" aria-label="${esc(L({ en: "Globo functional gradients", pt: "Gradientes funcionais da Globo" }))}">
      <div class="globo-palette-head mono"><span>${esc(L({ en: "THREE COLOUR WORLDS", pt: "TRÊS UNIVERSOS DE COR" }))}</span><span>${esc(L({ en: "MOVE THE POINTER OVER THE COLOURS", pt: "PASSA O MOUSE NAS CORES" }))}</span></div>
      <div class="globo-palette-grid">
        ${[
          { name: { en: "News", pt: "Jornalismo" }, cls: "news", number: "01" },
          { name: { en: "Sport", pt: "Esporte" }, cls: "sport", number: "02" },
          { name: { en: "Entertainment", pt: "Entretenimento" }, cls: "entertainment", number: "03" }
        ].map(x => `<div class="globo-palette-card ${x.cls}" tabindex="0" role="img" aria-label="${esc(L(x.name))}: ${esc(L({en:"animated gradient",pt:"degradê animado"}))}">
          <div class="globo-palette-swatch" aria-hidden="true"></div>
          <div class="globo-palette-meta mono"><span>${x.number} / ${esc(L(x.name))}</span><span aria-hidden="true">${diagonalArrow}</span></div>
        </div>`).join("")}
      </div>
    </section>`;
    // A website shown by its print, a click anywhere opens the page itself: { embed: { url, w, h }, poster, caption }.
    // No live page inside the case any more (Felipe, Dec 21 2026: "retire a página embedada, use uma imagem ou link"; the
    // ANTI landing running in place took most of a phone's processor).
    if (it.embed) { const { url, w = 1440, h = 900 } = it.embed;
      return `<figure class="fig embed" style="--ar:${w}/${h};${style}">${it.caption ? `<figcaption class="mono muted">${esc(L(it.caption))}</figcaption>` : ""}<div class="ph">
        ${it.poster ? `<img src="${esc(it.poster)}" alt="" loading="lazy">` : ""}
        <a class="fig-link" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(T("openSite"))}: ${esc(url)}"><span class="fig-open mono">${esc(T("openSite"))} ${diagonalArrow}</span></a></div></figure>`; }
    // A YouTube film playing in place (privacy-enhanced player), credited in the caption: { yt: "<video id>", ar, caption }
    if (it.yt) return `<figure class="fig yt" style="--ar:${esc(it.ar || "16/9")};${style}"><div class="ph"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(it.yt)}?rel=0" title="${esc(L(it.caption) || "YouTube")}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe></div>${it.caption ? `<figcaption class="mono muted">${esc(L(it.caption))}</figcaption>` : ""}</figure>`;
    // A Spotify player in place (an artist's top tracks, an album or a playlist): { spotify: "artist/<id>", h, caption }.
    // Spotify colours the player from the artwork (it can't take a custom colour); the dark theme (theme=0) keeps it
    // neutral on the themed pages (Felipe, Oct 29 2026: the green player clashed with the slate page).
    if (it.spotify) return `<figure class="fig sp" style="--sp-h:${+it.h || 452}px;${style}"><div class="ph"><iframe src="https://open.spotify.com/embed/${esc(it.spotify)}?utm_source=generator&theme=0" title="${esc(L(it.caption) || "Spotify")}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe></div>${it.caption ? `<figcaption class="mono muted">${esc(L(it.caption))}</figcaption>` : ""}</figure>`;
    // A SoundCloud track in place (a live set, a mix): { soundcloud: "<track url>", h, caption }, played in the project accent
    if (it.soundcloud) return `<figure class="fig sp" style="--sp-h:${+it.h || 166}px;${style}"><div class="ph"><iframe src="https://w.soundcloud.com/player/?url=${encodeURIComponent(it.soundcloud)}&color=${encodeURIComponent((p.theme && p.theme.accent) || "#1a2bff")}&auto_play=false&hide_related=true&show_comments=false&show_reposts=false&visual=false" title="${esc(L(it.caption) || "SoundCloud")}" loading="lazy" allow="autoplay"></iframe></div>${it.caption ? `<figcaption class="mono muted">${esc(L(it.caption))}</figcaption>` : ""}</figure>`;
    if (it.swap) return `<div class="swap-ba" style="${style}">${[["before", "old"], ["after", "new"]].map(([k, c]) =>
      `<p><span class="mono muted">${esc(T(k))}</span><b class="${c}">${esc(L(it.swap[k]))}</b></p>`).join("")}</div>`;
    // `word.img`: the big word drawn in the brand's own typeface (an image, since the font can't ship with the site)
    if (it.word) return `<div class="word-def" style="${style}"><p class="word-big${it.word.img ? " word-img" : ""}" style="--n:${[...it.word.glyph].length}"${it.word.lang ? ` lang="${esc(it.word.lang)}"` : ""} aria-hidden="true">${it.word.img ? `<img src="${esc(it.word.img)}" alt="">` : esc(it.word.glyph)}</p>
      <p class="word-entry"><b${it.word.lang ? ` lang="${esc(it.word.lang)}"` : ""}>${esc(L(it.word.head))}</b><span class="mono">${esc(L(it.word.note))}</span></p></div>`;
    if (it.marquee) { const imgs = it.marquee.map(m => { const [w, h] = String(m.ar || "1").split("/").map(Number); return `<img src="${esc(m.src)}"${SRCSET(m.src)} width="${w}" height="${h || 1}" alt="${esc(ALT(m.src))}" loading="lazy">`; }).join("");
      return `<figure class="fig marquee-fig" style="${style}">${it.caption ? `<figcaption class="mono muted">${esc(L(it.caption))}</figcaption>` : ""}
        <div class="marquee" role="img" aria-label="${esc(L(it.caption) || L(p.title))}"><div class="marquee-track">${imgs}</div></div></figure>`; }
    if (it.text) return `<p class="ltext" style="${style}"${speed}>${esc(L(it.text))}</p>`;
    // Flip: one item large with the whole set as thumbnails below; a thumbnail, the large image or the arrow keys turn the page
    // Rooms: a few groups shown one at a time, one large piece at a time, with arrows / swipe and no thumbnail strip:
    // { rooms: [{ name: { en, pt }, items: [{ src, ar, caption }, …] }, …], ar } (ar = the stage, pieces are contained in it)
    if (it.rooms) { const f = it.rooms[0].items[0], n0 = it.rooms[0].items.length;
      return `<div class="rooms" style="${style}">
        <div class="rooms-tabs" role="tablist">${it.rooms.map((r, g) => `<button type="button" role="tab" aria-selected="${!g}" data-g="${g}"><span class="mono">${String(g + 1).padStart(2, "0")}</span>${esc(L(r.name))}</button>`).join("")}</div>
        <figure class="fig rooms-stage" style="--ar:${esc(it.ar || "16/10")}"><div class="ph" tabindex="0"><img src="${esc(f.src)}" alt="${esc(L(f.caption) || "")}" draggable="false"></div></figure>
        <div class="rooms-bar mono"><p class="rooms-cap muted" aria-live="polite">${esc(L(f.caption) || "")}</p>
          <span class="arw-nav">${arw("prev", "rooms-prev", T("prev"))}<span class="arw-count rooms-count">01 / ${String(n0).padStart(2, "0")}</span>${arw("next", "rooms-next", T("nextItem"))}</span></div></div>`; }
    // Roll: one carousel as a sideways film roll (the Lomography roll markup), arrows + drag/swipe, and with `auto: true`
    // it moves by itself one slide at a time while on screen: { roll: [{ src, ar }], name: { en, pt }, caption, auto }
    if (it.roll) return `<section class="film-roll roll-inline"${it.auto ? ' data-auto="1"' : ""} style="${style}" aria-label="${esc(L(it.name) || L(p.title))}">
        <header class="roll-head mono"><h3>${esc(L(it.name) || "")}</h3><span class="roll-count">${pad(it.roll.length)}</span>
          <span class="roll-hint" aria-hidden="true">${arwSvg("prev")}${esc(T("drag"))}${arwSvg("next")}</span>
          <span class="arw-nav roll-arrows">${arw("prev", "roll-prev", T("prev"))}${arw("next", "roll-next", T("nextItem"))}</span></header>
        <div class="roll-track" tabindex="0">${it.roll.map((ph, k) => { const [w, h] = String(ph.ar || "4/5").split("/").map(Number);
          return `<figure class="roll-frame" style="--ar:${(w / h).toFixed(4)}"><img src="${esc(ph.src)}" alt="${esc(L(ph.alt || ph.caption) || `${L(it.name) || L(p.title)} ${k + 1}`)}" loading="lazy" draggable="false"><figcaption class="mono">${pad(k + 1)} / ${pad(it.roll.length)}</figcaption></figure>`; }).join("")}</div>
        <div class="roll-bar" aria-hidden="true"><i></i></div>${it.caption ? `<p class="roll-cap mono muted">${esc(L(it.caption))}</p>` : ""}
      </section>`;
    if (it.flip) { const f = it.flip[0];
      return `<div class="flip${it.flipWide ? " flip-wide" : ""}" style="${style}${it.cols ? `;--n:${+it.cols}` : ""}"${speed}>${fig({ ...f, caption: undefined }, p, `--ar:${esc(f.ar)}`)}
        ${it.flipWide ? `<div class="flip-controls arw-nav mono">${arw("prev", "flip-prev", T("prev"))}<span class="arw-count flip-count">01 / ${String(it.flip.length).padStart(2, "0")}</span>${arw("next", "flip-next", T("nextItem"))}</div>` : `<p class="flip-cap mono muted" aria-live="polite">${esc(L(f.caption) || "")}</p>`}
        <div class="flip-thumbs" role="group">${it.flip.map((t, k) => `<button type="button" aria-pressed="${!k}" data-k="${k}" aria-label="${esc(L(t.caption) || "")}"><img src="${esc(SMALL(t.src))}" alt="" loading="lazy"></button>`).join("")}</div></div>`; }
    // Strip: a row of items sharing one height (each takes width in proportion to its ratio), like posters on a wall
    // `narrow: true` sets the strip in a little from both sides (desktop), for small process rows
    // Bars: a small column chart in the case accent, { bars: [[label, n], …], unit: { en, pt }, note: { en, pt } }
    if (it.bars) { const max = Math.max(...it.bars.map(b => b[1])) || 1;
      return `<figure class="bars"><div class="bars-plot">${it.bars.map(([l, n]) => `<div class="bar" style="--h:${(n / max * 100).toFixed(1)}%"><b class="mono">${n}</b><i></i><span class="mono">${esc(L(l))}</span></div>`).join("")}</div>${it.unit ? `<figcaption class="mono">${esc(L(it.unit))}</figcaption>` : ""}</figure>`; }
    // `patch: true` lays same-size posts out as an even wall (6 across, 3 on a phone) instead of one row
    if (it.strip) return `<div class="strip${it.narrow ? " narrow" : ""}${it.patch ? " patch" : ""}" style="${style}"${speed}>${it.strip.map(s => { const [w, h] = String(s.ar || "1").split("/").map(Number);
      return fig(s, p, `--sar:${(w / (h || 1)).toFixed(4)}`); }).join("")}</div>`;
    return fig(it, p);
  }

  function fig(it, p, style = "", speed = "") {
    // v2 (Nov 16 2026): `loop: { frames, fps, ar }` plays an image sequence as a silent loop (js/v2/loops.js)
    if (it.loop && window.V2Loops) return window.V2Loops.render(it, { esc, L, labelPlay: T("play"), labelPause: T("pause"), title: L(p.title), style });
    // Scroll-played sequence: the frame sticks on screen and steps through the frames as the page scrolls
    if (it.scrub) {
      const n = +it.scrub.count, src = k => esc(it.scrub.frames.replace(/#+/, m => String(k + 1).padStart(m.length, "0")));
      return `<figure class="fig scrub" style="--n:${n};${it.ar ? `--ar:${esc(it.ar)};` : ""}${style}"><div class="scrub-stick">
        ${it.caption ? `<figcaption class="mono muted">${esc(L(it.caption))}</figcaption>` : ""}
        <div class="ph">${Array.from({ length: n }, (_, k) => `<img src="${src(k)}"${SRCSET(src(k))} alt="${esc(L(it.caption) || L(p.title))} — ${k + 1}/${n}"${k ? ` loading="lazy"` : ""}${k ? "" : ` class="on"`}>`).join("")}</div>
        <div class="scrub-ui mono"><span class="scrub-count">01 / ${pad(n)}</span><span class="scrub-bar"><i></i></span><span>${esc(T("scrollToPlay"))}</span></div>
      </div></figure>`;
    }
    if (it.spin) return `<figure class="fig spin" style="${it.ar ? `--ar:${esc(it.ar)};` : ""}${style}"${speed}><div class="ph">
        <canvas width="${it.spin.w || 960}" height="${it.spin.h || 540}" tabindex="0" role="slider" data-frames="${esc(it.spin.frames)}" data-count="${+it.spin.count}"
          aria-label="${esc(L(it.caption) || L(p.title))}" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0" aria-valuetext="0°"></canvas>
        <div class="spin-ui mono"><span>${esc(T("dragToRotate"))}</span><span class="spin-deg">0°</span></div>
      </div>${it.caption ? `<figcaption class="mono muted">${esc(L(it.caption))}</figcaption>` : ""}</figure>`;
    // Type tunnel: a word in outline repeated in depth, drawn live (see setupTunnel). The still sits underneath until it starts.
    if (it.tunnel) return `<figure class="fig full tunnel" style="${it.ar ? `--ar:${esc(it.ar)};` : ""}${style}"><div class="ph">
        ${it.poster ? `<img src="${esc(it.poster)}" alt="" loading="lazy">` : ""}
        <canvas data-tunnel="${esc(it.tunnel.word)}" data-bg="${esc(it.tunnel.bg || "#000")}" role="img" aria-label="${esc(L(it.caption) || L(p.title))}"></canvas>
      </div>${it.caption ? `<figcaption class="mono muted">${esc(L(it.caption))}</figcaption>` : ""}</figure>`;
    return `<figure class="fig ${it.size || "full"}${it.popstarInvert ? " popstar-invert" : ""}${it.corehiInteractive ? " corehi-interactive" : ""}${it.device && window.V2Devices ? " has-device" : ""}" style="${it.ar ? `--ar:${esc(it.ar)};` : ""}${it.mar ? `--mar:${esc(it.mar)};` : ""}${style}"${speed}><div class="ph">${devWrap(it,
      it.video ? `<video${it.poster ? ` data-poster="${esc(it.poster)}"` : ""}${it.offset ? ` data-offset="${+it.offset}"` : ""} muted loop playsinline preload="none" aria-label="${esc(L(it.caption) || L(p.title))}">
          ${it.webm ? `<source src="${esc(it.webm)}" type="video/webm">` : ""}<source src="${esc(it.video)}" type="video/mp4"></video>
        <div class="vctl mono"><button class="playpause" type="button">${esc(T("play"))}</button><button class="sound" type="button" aria-pressed="false">${esc(T("soundOff"))}</button><button class="fsbtn" type="button" aria-label="${esc(T("fullscreen"))} — ${esc(L(it.caption) || L(p.title))}" title="${esc(T("fullscreen"))}">
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M1 6V1h5M10 1h5v5M15 10v5h-5M6 15H1v-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button></div>`
      // `href`: the image is a print of a live page; clicking opens that page in a new tab
      : it.src && it.href ? `<a class="fig-link" href="${esc(it.href)}" target="_blank" rel="noopener"><img src="${esc(it.src)}"${SRCSET(it.src)} alt="${esc(L(it.alt) || ALT(it.src) || L(it.caption) || L(p.title))}" loading="lazy"><span class="fig-open mono">${esc(T("openSite"))} ${diagonalArrow}</span></a>`
      // `msrc` + `mar`: a version drawn for phones (e.g. a wide diagram stacked into one column)
      : it.src && it.msrc ? `<picture><source media="(max-width:760px)" srcset="${esc(it.msrc)}"><img src="${esc(it.src)}" alt="${esc(L(it.alt) || ALT(it.src) || L(it.caption) || L(p.title))}" loading="lazy"></picture>`
      : it.src ? `<img src="${esc(it.src)}"${SRCSET(it.src)} alt="${esc(L(it.alt) || ALT(it.src) || L(it.caption) || L(p.title))}" loading="lazy">` : cover(it.art, p))
    }${it.coverFlow && p.coverFlow && !reduced ? coverFlow(p.coverFlow) : ""}</div>${it.caption ? `<figcaption class="mono muted">${esc(L(it.caption))}</figcaption>` : ""}</figure>`;
  }

  // v2 (Nov 16 2026): `device: "iphone" | "macbook"` draws the screen work inside a CSS device frame (js/v2/devices.js), never cropped
  const devWrap = (it, h) => it.device && window.V2Devices ? window.V2Devices.wrap(h, it.device, { ar: it._car || it.ar }) : h;

  // Logo wall: every mark sits black on white so thirty clients read as one body of work.
  // One-colour files are used as masks, so the same file turns black, white or the brand colour.
  // Hover floods a tile with the brand colour; a click opens the logo full screen, with arrows, swipe and Esc.
  // Optical balance: each file is measured once (the box its ink actually fills, and how dense that ink is).
  // Every mark gets about the same ink box area, larger for light, open marks and smaller for heavy ones, so a
  // wide wordmark, a square badge and a thin script read at a similar weight. Wide marks stop at 80% of the
  // tile, tall ones at 64%, then `size` shrinks them all alike (Felipe: 15% smaller overall). `scale` in
  // content.js is a last correction by eye.
  // Weight correction comes after the width/height cap (Nov 16 2026 audit): before, a wide heavy wordmark (GBR,
  // Thura, Agro) hit the same cap as a light one and lost its correction, so it read too big and too black.
  // Heavy marks shrink down to 70%, light ones grow up to 130%, never past capW / capH of the tile.
  const LOGO = { area: .24, dense: .35, weight: .9, compact: .3, maxW: .8, maxH: .64, capW: .86, capH: .68, lo: .7, hi: 1.3, size: .85 };
  const markWidth = l => {
    const ia = l._ia || l._ar, d = Math.max(.08, l._d || LOGO.dense);
    // Square and round marks (badges, seals, symbols) leave their box's corners empty, so they get a bit more
    const compact = 1 + LOGO.compact * Math.min(ia, 1 / ia);
    let iw = Math.min(Math.sqrt(LOGO.area * compact * ia), LOGO.maxW, LOGO.maxH * ia);
    const wf = Math.min(LOGO.hi, Math.max(LOGO.lo, (LOGO.dense / d) ** (LOGO.weight / 2)));
    iw = Math.min(iw * wf, LOGO.capW, LOGO.capH * ia) * LOGO.size * (l.scale || 1);
    return iw / (l._fx || 1);
  };
  const measureLogo = (l, im) => {
    const k = Math.min(1, 256 / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.max(1, Math.round(im.naturalWidth * k)), h = Math.max(1, Math.round(im.naturalHeight * k));
    l._ar = im.naturalWidth / im.naturalHeight;
    try {
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0, w, h);
      const a = g.getImageData(0, 0, w, h).data;
      let x0 = w, y0 = h, x1 = -1, y1 = -1, sum = 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const v = a[(y * w + x) * 4 + 3];
        if (v > 8) { sum += v; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      }
      if (x1 < 0) return;
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
      l._fx = bw / w; l._ia = bw / bh * (im.naturalWidth / w) / (im.naturalHeight / h); l._d = sum / 255 / (bw * bh);
    } catch (e) { /* unreadable pixels: fall back to the file's own proportions */ }
  };
  const markSize = l => l._ar ? `--mw:${markWidth(l).toFixed(3)};--ar:${l._ar.toFixed(3)};` : "";
  // `on`: an optional second file for the logo on its colour (hover flood and close-up), e.g. a drawing
  // whose lines must read the other way round there. On a tile the two files meet at the flood line.
  const maskOf = (src, cls, label) => `<span class="mark${cls}" ${label ? `role="img" aria-label="${esc(label)}"` : `aria-hidden="true"`} style="%S-webkit-mask-image:url('${esc(src)}');mask-image:url('${esc(src)}')"></span>`;
  const mark = (l, view) => !l.src ? `<span class="mark type" aria-hidden="true">${esc(l.name)}</span>`
    : (view && l.on ? maskOf(l.on, "", l.name)
      : maskOf(view ? l.src : SMALL(l.src), l.on ? " has-on" : "", l.name) + (!view && l.on ? maskOf(SMALL(l.on), " on") : "")).replaceAll("%S", markSize(l));
  // Real logos come in a fresh order on every visit; placeholders stay at the end
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function logoWall(p) {
    const tags = [...new Set(p.logos.map(l => L(l.tag)).filter(Boolean))];
    const filter = tags.length > 1 ? `<div class="seg mono logo-filter" role="group" aria-label="${esc(T("filter"))}">${["", ...tags].map(t =>
      `<button type="button" data-tag="${esc(t)}" aria-pressed="${!t}">${esc(t || T("all"))}</button>`).join("")}</div>` : "";
    const idx = p.logos.map((_, k) => k);
    const features = [
      ["Globoplay", "/p/globo/#globoplay"],
      ["CoreHi", "/p/corehi/"],
      ["Digital Marketing Academy by JBS", "/p/dma/"]
    ].map(([name, url]) => ({ name, url, k: p.logos.findIndex(l => l.name === name && l.src) }))
      .filter(item => item.k >= 0);
    const pinned = features.map(item => item.k);
    const order = pinned.concat(shuffle(idx.filter(k => p.logos[k].src && !pinned.includes(k))), idx.filter(k => !p.logos[k].src));
    const stories = features.map(({name, url}) => `<a href="${url}">${esc(name)} ${diagonalArrow}</a>`).join("");
    return `<nav class="identity-links mono" aria-label="${L({en:"Full identities",pt:"Identidades completas"})}">
      <b>${L({en:"Explore the identities",pt:"Ver as identidades"})}</b>${stories}
    </nav>${filter}<ul class="logos">${order.map((k, n) => { const l = p.logos[k]; return `<li data-tag="${esc(L(l.tag) || "")}" style="--k:${n};--lb:${esc(l.bg || "var(--blue)")};--li:${esc(l.ink || "#fff")}">
      <button type="button" class="logo" data-k="${k}" aria-label="${esc(l.name)}${l.year ? `, ${esc(l.year)}` : ""}">
        <span class="n mono">${pad(n + 1)}</span>${mark(l)}
      </button></li>`; }).join("")}</ul>
      <dialog class="logo-view" aria-label="${esc(L(p.title))}">
        <div class="lv-top mono"><span class="lv-count"></span>${arw("close", "lv-close", "", T("close"))}</div>
        <div class="lv-mark"></div>
        <div class="lv-info"><p class="mono lv-meta"></p><p class="lv-note"></p></div>
        <div class="lv-nav mono">${arw("prev", "lv-prev", "", T("prev"))}<span class="lv-hint">${esc(T(matchMedia("(hover: hover) and (pointer: fine)").matches ? "logoHint" : "logoHintTouch"))}</span>${arw("next", "lv-next", "", T("nextItem"))}</div>
      </dialog>`;
  }
  // Concepts & KVs (Felipe, Dec 5 2026: loose visual pieces made for projects of several brands): the Logofolio wall
  // with whole pictures instead of marks. Each piece: { brand, year, src, ar: "w/h", title / note: { en, pt, es },
  // bg / ink: optional close-up colours (default the page white and ink) }, or { brand, todo: { en, pt, es }, ar } while
  // the image hasn't arrived (a dashed box). Square tiles, the picture whole inside (contain, never cropped), brand and
  // year in the tile corner; a click opens it full screen with the same arrows, swipe and Esc as the logos.
  // Brand filters appear when two or more brands are used. Pieces keep their order in content.js (no shuffle).
  const pieceArt = (pc, view) => pc.src
    ? `<img class="pc-img" src="${esc(pc.src)}"${view ? "" : SRCSET(pc.src)} alt="${esc([pc.brand, L(pc.title)].filter(Boolean).join(" · "))}"${view ? "" : ` loading="lazy" decoding="async"`}${pc.ar ? ` style="aspect-ratio:${esc(pc.ar)}"` : ""}>`
    : `<span class="pc-todo mono" style="--ar:${esc(pc.ar || "1")};--arn:${String(pc.ar || "1").split("/").reduce((x, y) => x / y)}">${esc(T("missing"))} · ${esc(L(pc.todo) || "")}</span>`;
  function conceptWall(p) {
    const brands = [...new Set(p.pieces.map(pc => pc.brand).filter(Boolean))];
    const filter = brands.length > 1 ? `<div class="seg mono logo-filter" role="group" aria-label="${esc(T("filterBrand"))}">${["", ...brands].map(t =>
      `<button type="button" data-tag="${esc(t)}" aria-pressed="${!t}">${esc(t || T("all"))}</button>`).join("")}</div>` : "";
    // Agency pages (Felipe, Dec 23 2026): a vertical bento in the spirit of the home's Selected Work, every piece whole
    // (laid out by `bentoLay()` in setupLogos). Sideways scrolling, a 6-column mosaic and cropped tiles were tried and dropped.
    if (p.agency) return `${filter}<ul class="logos pieces bento">${p.pieces.map((pc, k) => `<li data-tag="${esc(pc.brand || "")}" style="--k:${k}">
      <button type="button" class="piece-tile" data-k="${k}" aria-label="${esc([pc.brand, L(pc.title), pc.year].filter(Boolean).join(", "))}">
        <span class="pc-box">${pieceArt(pc)}</span><span class="pc-cap"><b>${esc(L(pc.title))}</b><span class="mono">${esc(pc.brand || "")}${pc.year ? ` · ${esc(pc.year)}` : ""}</span></span>
      </button></li>`).join("")}</ul>
      <dialog class="logo-view piece-view ag-view" aria-label="${esc(L(p.title))}">
        <div class="lv-top mono"><span class="lv-count"></span>${arw("close", "lv-close", "", T("close"))}</div>
        <div class="lv-mark"></div>
        <div class="lv-info"><p class="mono lv-meta"></p><p class="lv-note"></p></div>
        <div class="lv-nav mono">${arw("prev", "lv-prev", "", T("prev"))}<span class="lv-hint">${esc(T(matchMedia("(hover: hover) and (pointer: fine)").matches ? "agHint" : "agHintTouch"))}</span>${arw("next", "lv-next", "", T("nextItem"))}</div>
      </dialog>`;
    return `${filter}<ul class="logos pieces">${p.pieces.map((pc, k) => `<li data-tag="${esc(pc.brand || "")}" style="--k:${k}">
      <button type="button" class="piece-tile" data-k="${k}" aria-label="${esc([pc.brand, L(pc.title), pc.year].filter(Boolean).join(", "))}">
        <span class="n mono">${pad(k + 1)}</span><span class="pc-box">${pieceArt(pc)}</span><span class="pc-by mono">${esc(pc.brand || "")}${pc.year ? ` <span>${esc(pc.year)}</span>` : ""}</span>
      </button></li>`).join("")}</ul>
      <dialog class="logo-view piece-view" aria-label="${esc(L(p.title))}">
        <div class="lv-top mono"><span class="lv-count"></span>${arw("close", "lv-close", "", T("close"))}</div>
        <div class="lv-mark"></div>
        <div class="lv-info"><p class="mono lv-meta"></p><p class="lv-note"></p></div>
        <div class="lv-nav mono">${arw("prev", "lv-prev", "", T("prev"))}<span class="lv-hint">${esc(T(matchMedia("(hover: hover) and (pointer: fine)").matches ? "pieceHint" : "pieceHintTouch"))}</span>${arw("next", "lv-next", "", T("nextItem"))}</div>
      </dialog>`;
  }
  function setupLogos(p) {
    const wall = caseEl.querySelector(".logos");
    if (!wall) return;
    const isPieces = !!p.pieces && wall.classList.contains("pieces"), TILE = isPieces ? ".piece-tile" : ".logo", ART = isPieces ? ".pc-box > *" : ".mark";
    const all = isPieces ? p.pieces : p.logos;
    const items = [...wall.children], dlg = caseEl.querySelector(".logo-view");
    const shown = () => items.filter(li => !li.hidden).map(li => +li.querySelector(TILE).dataset.k);
    let cur = 0;
    // Measure each file once, then size its mark
    if (!isPieces) p.logos.forEach((l, k) => {
      if (!l.src) return;
      const apply = () => { if (!wall.isConnected) return; wall.querySelectorAll(`.logo[data-k="${k}"] .mark`).forEach(m => { m.style.setProperty("--mw", markWidth(l).toFixed(3)); m.style.setProperty("--ar", l._ar.toFixed(3)); }); };
      if (l._ar) return apply();
      const im = new Image();
      im.onload = () => { measureLogo(l, im); apply(); };
      im.src = SMALL(l.src); // the tile-sized copy: same proportions, far less to decode
    });
    const show = k => {
      cur = k;
      const l = all[k], list = shown();
      dlg.style.setProperty("--lb", l.bg || (isPieces ? "var(--bg)" : "var(--blue)")); dlg.style.setProperty("--li", l.ink || (isPieces ? "var(--fg)" : "#fff"));
      // Agency pages: a wide piece with resolution to spare (1800px+) bleeds to the screen edges, whole (Felipe, Dec 23 2026)
      const [aw, ah] = String(l.ar || "1").split("/").map(Number);
      // Every piece opens as big as the screen allows (Felipe, Dec 23 2026: "mostrar a peça diretamente no maior tamanho possível"): contained, never cut.
      dlg.classList.toggle("bleed", wall.classList.contains("bento"));
      dlg.querySelector(".lv-mark").innerHTML = isPieces ? pieceArt(l, true) : l.color ? `<img src="${esc(l.color)}" alt="${esc(l.name)}">` : mark(l, true);
      dlg.querySelector(".lv-count").textContent = `${pad(list.indexOf(k) + 1)} / ${pad(list.length)}`;
      dlg.querySelector(".lv-meta").textContent = (isPieces ? [l.brand, l.year] : [l.year, L(l.tag)]).filter(Boolean).join(" — ");
      dlg.querySelector(".lv-note").textContent = isPieces ? [L(l.title), L(l.note)].filter(Boolean).join(". ") : L(l.note) || "";
      if (dlg.open) cursorTo(dlg);
      // The pieces either side are fetched now, so stepping shows them at once
      if (isPieces) { const list = shown(), i = list.indexOf(k);
        [list[(i + 1) % list.length], list[(i - 1 + list.length) % list.length]].forEach(n => { const src = all[n]?.src; if (src) { const im = new Image(); im.src = src; } }); }
    };
    // The view grows out of the clicked tile and the logo flies from its tile to the middle; closing reverses it
    const tileOf = k => wall.querySelector(`${TILE}[data-k="${k}"]`);
    const clip = r => `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px)`;
    const fly = out => {
      const tile = tileOf(cur), m0 = tile.querySelector(ART).getBoundingClientRect();
      const mEl = dlg.querySelector(".lv-mark > *"), m1 = mEl.getBoundingClientRect();
      const there = `translate(${m0.left + m0.width / 2 - m1.left - m1.width / 2}px, ${m0.top + m0.height / 2 - m1.top - m1.height / 2}px) scale(${Math.min(m0.width / m1.width, m0.height / m1.height)})`;
      const o = { duration: out ? 420 : 620, easing: "cubic-bezier(.11,.82,.39,.92)", fill: "both" };
      const fade = [{ opacity: 0 }, { opacity: 1 }];
      const anims = [
        dlg.animate(out ? [{ clipPath: "inset(0px)" }, { clipPath: clip(tile.getBoundingClientRect()) }] : [{ clipPath: clip(tile.getBoundingClientRect()) }, { clipPath: "inset(0px)" }], o),
        mEl.animate(out ? [{ transform: "none" }, { transform: there }] : [{ transform: there }, { transform: "none" }], o),
        ...[...dlg.querySelectorAll(".lv-top, .lv-info, .lv-nav")].map(el => el.animate(out ? fade.slice().reverse() : fade, { ...o, duration: out ? 160 : 400, delay: out ? 0 : 260 })),
      ];
      return Promise.all(anims.map(a => a.finished)).then(() => anims);
    };
    const open = k => {
      show(k);
      dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
      cursorTo(dlg);
      if (!reduced) fly(false).then(anims => anims.forEach(a => a.cancel()));
    };
    let closing = false;
    const shut = () => {
      if (closing) return;
      if (reduced) { dlg.close(); return; }
      closing = true;
      tileOf(cur).scrollIntoView({ block: "nearest", behavior: "instant" });
      fly(true).then(anims => { dlg.close(); anims.forEach(a => a.cancel()); closing = false; });
    };
    // Stepping slides the next logo in from the side it comes from
    const step = d => {
      const list = shown(); show(list[(list.indexOf(cur) + d + list.length) % list.length]);
      if (!reduced) dlg.querySelector(".lv-mark > *").animate([{ transform: `translateX(${d * 60}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.11,.82,.39,.92)" });
    };
    // Agency bento: laid out by bentoPack(), re-laid on resize and filter
    if (wall.classList.contains("bento")) {
      const bentoLay = () => {
        const T = wall.clientWidth; if (!T) return;
        const g = parseFloat(getComputedStyle(wall).columnGap) || 12, on = items.filter(li => !li.hidden);
        const { rects, height } = bentoPack(T, on.map(li => ratioOf(all[+li.querySelector(TILE).dataset.k])), g, 40, g * 2, innerHeight * .85, T < 560);
        on.forEach((li, k) => { const r = rects[k]; Object.assign(li.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px` }); li.querySelector(".pc-box").style.height = `${r.h}px`; });
        wall.style.height = `${height}px`;
      };
      bentoLay(); new ResizeObserver(perFrame(bentoLay)).observe(wall);
      caseEl.querySelectorAll(".logo-filter button").forEach(b => b.addEventListener("click", () => requestAnimationFrame(bentoLay)));
    }
    wall.addEventListener("click", e => {
      const b = e.target.closest(TILE);
      if (b) open(+b.dataset.k);
    });
    dlg.querySelector(".lv-close").addEventListener("click", shut);
    dlg.addEventListener("cancel", e => { e.preventDefault(); shut(); });
    dlg.querySelector(".lv-prev").addEventListener("click", () => step(-1));
    dlg.querySelector(".lv-next").addEventListener("click", () => step(1));
    dlg.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });
    // Back on the wall, focus returns to the tile of the last logo seen
    dlg.addEventListener("close", () => { cursorTo(document.body); tileOf(cur).focus({ preventScroll: true }); });
    let x0 = null, swiped = false;
    dlg.addEventListener("pointerdown", e => { swiped = false; if (e.pointerType !== "mouse") x0 = e.clientX; });
    dlg.addEventListener("pointerup", e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) { swiped = true; step(e.clientX < x0 ? 1 : -1); } x0 = null; });
    // A second click on the big logo (anywhere in the middle band) sends it back to its tile; a swipe doesn't count
    // Agency pages (Felipe, Dec 23 2026: "foco na facilidade de navegação"): the piece fills the screen, so a click on it
    // steps instead of closing: left third = previous, the rest = next (the cursor shows the arrow). ✕ and Esc close.
    const agv = dlg.classList.contains("ag-view");
    dlg.querySelector(".lv-mark").addEventListener("click", e => { if (swiped) return;
      if (!agv) return shut();
      step(e.clientX < innerWidth / 3 ? -1 : 1); });
    caseEl.querySelectorAll(".logo-filter button").forEach(b => b.addEventListener("click", () => {
      caseEl.querySelectorAll(".logo-filter button").forEach(o => o.setAttribute("aria-pressed", String(o === b)));
      items.forEach(li => { li.hidden = !!b.dataset.tag && li.dataset.tag !== b.dataset.tag; });
    }));
  }

  // Photo library (Lomography): one film roll per camera. Each roll is a horizontal strip of same-height frames,
  // two or three in view, moved with the arrows, a mouse drag or a swipe. Photos are never opened full screen.
  // Each photo: { src, ar: "w/h", camera, caption: { en, pt } }. Rolls follow the order cameras first appear in p.photos.
  function lomoGallery(p) {
    const cams = [...new Set(p.photos.map(ph => ph.camera || ""))];
    return `<div class="rolls">${cams.map(c => { const list = p.photos.filter(ph => (ph.camera || "") === c);
      return `<section class="film-roll" aria-label="${esc(c || L(p.title))}">
        <header class="roll-head mono"><h3>${esc(c || L(p.title))}</h3><span class="roll-count">${pad(list.length)}</span>
          <span class="roll-hint" aria-hidden="true">${arwSvg("prev")}${esc(T("drag"))}${arwSvg("next")}</span>
          <span class="arw-nav roll-arrows">${arw("prev", "roll-prev", T("prev"))}${arw("next", "roll-next", T("nextItem"))}</span></header>
        <div class="roll-track" tabindex="0">${list.map((ph, k) => { const [w, h] = String(ph.ar || "3/2").split("/").map(Number);
          return `<figure class="roll-frame" style="--ar:${(w / h).toFixed(4)}"><img src="${esc(ph.src)}" alt="${esc(L(ph.caption) || `${L(p.title)}, ${c}`)}" loading="lazy" draggable="false"><figcaption class="mono">${pad(k + 1)}</figcaption></figure>`; }).join("")}</div>
        <div class="roll-bar" aria-hidden="true"><i></i></div>
      </section>`; }).join("")}</div>`;
  }
  function setupFlips(p) {
    let i = 0;
    p.gallery.forEach(it => { if (!it.flip) return;
      const box = caseEl.querySelectorAll(".flip")[i++], img = box.querySelector(".fig .ph > img"),
        cap = box.querySelector(".flip-cap"), count = box.querySelector(".flip-count"), btns = [...box.querySelectorAll(".flip-thumbs button")];
      let cur = 0, animating = false, visible = false, hover = false, userUntil = 0, lastChange = performance.now();
      let suppressClickUntil = 0;
      const go = (k, manual = false) => {
        k = (k + it.flip.length) % it.flip.length;
        if (manual) userUntil = performance.now() + 9000;
        if (k === cur || animating) return;
        const d = k > cur ? 1 : -1, item = it.flip[k]; cur = k;
        lastChange = performance.now();
        const set = () => {
          setSrc(img, item.src); img.alt = L(item.alt || item.caption) || L(p.title);
          if (cap) cap.textContent = L(item.caption) || "";
          if (count) count.textContent = `${String(k + 1).padStart(2, "0")} / ${String(it.flip.length).padStart(2, "0")}`;
        };
        btns.forEach((b, j) => b.setAttribute("aria-pressed", String(j === k)));
        if (reduced) { set(); return; }
        animating = true;
        // Gentle lateral slide with no flash between images.
        img.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-d * 5}%)` }],
          { duration: 230, easing: "ease-in", fill: "forwards" }).finished.then(() => {
            if (!box.isConnected) return;
            set();
            return img.animate([{ opacity: 0, transform: `translateX(${d * 5}%)` }, { opacity: 1, transform: "none" }],
              { duration: 420, easing: "cubic-bezier(.11,.82,.39,.92)", fill: "forwards" }).finished;
          }).catch(() => {}).finally(() => { animating = false; });
      };
      btns.forEach((b, j) => b.addEventListener("click", () => go(j, true)));
      box.querySelector(".flip-prev")?.addEventListener("click", () => go(cur - 1, true));
      box.querySelector(".flip-next")?.addEventListener("click", () => go(cur + 1, true));
      const main = box.querySelector(".fig .ph");
      main.setAttribute("tabindex", "0");
      main.setAttribute("role", "button");
      main.setAttribute("aria-label", L({ en: "Next gallery image", pt: "Próxima imagem da galeria" }));
      main.addEventListener("click", () => { if (performance.now() >= suppressClickUntil) go(cur + 1, true); });
      // Small, inertial two-axis movement for the PopStar identity slides only.
      // CSS variables keep the artwork intact and return it to center on leave.
      if (it.flipWide && !reduced && matchMedia("(hover: hover) and (pointer: fine)").matches) {
        main.addEventListener("pointermove", e => {
          const r = main.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - .5;
          const y = (e.clientY - r.top) / r.height - .5;
          main.style.setProperty("--px", (x * 6).toFixed(2) + "px");
          main.style.setProperty("--py", (y * 6).toFixed(2) + "px");
        }, { passive: true });
        main.addEventListener("pointerleave", () => {
          main.style.setProperty("--px", "0px");
          main.style.setProperty("--py", "0px");
        });
      }

      box.addEventListener("keydown", e => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1, true); }
        if ((e.key === "Enter" || e.key === " ") && e.target === main) { e.preventDefault(); go(cur + 1, true); }
      });
      let swipeX = null, swipeY = 0;
      main.addEventListener("touchstart", e => { if (e.touches.length === 1) { swipeX = e.touches[0].clientX; swipeY = e.touches[0].clientY; } }, { passive: true });
      main.addEventListener("touchend", e => {
        if (swipeX === null || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - swipeX, dy = e.changedTouches[0].clientY - swipeY; swipeX = null;
        if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy)) { suppressClickUntil = performance.now() + 500; go(cur + (dx < 0 ? 1 : -1), true); }
      }, { passive: true });
      main.addEventListener("touchcancel", () => { swipeX = null; });
      box.addEventListener("pointerenter", () => { hover = true; });
      box.addEventListener("pointerleave", () => { hover = false; });
      const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
        visible = entries.some(e => e.isIntersecting && e.intersectionRatio >= .25);
      }, { threshold: [.25] }) : null;
      if (io) io.observe(box); else visible = true;
      ownObserver(io);
      // Every thumbnail gallery advances, but only while actually visible.
      // Hover/focus/manual navigation pauses it; reduced-motion preferences are honored.
      if (!reduced && it.flip.length > 1) {
        const timer = setInterval(() => {
          if (!box.isConnected) { clearInterval(timer); io?.disconnect(); return; }
          const now = performance.now();
          if (!visible || hover || document.hidden || box.contains(document.activeElement) ||
              now < userUntil || animating || now - lastChange < 5200) return;
          go(cur + 1);
        }, 900);
        caseCleanups.push(() => clearInterval(timer));
      }
    });
  }
  // coverFlow (cover, and gallery items with `coverFlow: true`): the colour fields lean towards the pointer, each at its own depth (CSS eases the move).
  function setupCoverFlow() {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    caseEl.querySelectorAll(".cover-flow").forEach(flow => {
    const stage = flow.parentElement;
    stage.addEventListener("pointermove", e => {
      const r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      flow.style.setProperty("--cf-mx", (((e.clientX - r.left) / r.width - .5) * 2).toFixed(3));
      flow.style.setProperty("--cf-my", (((e.clientY - r.top) / r.height - .5) * 2).toFixed(3));
    }, { passive: true });
    stage.addEventListener("pointerleave", () => {
      flow.style.setProperty("--cf-mx", 0);
      flow.style.setProperty("--cf-my", 0);
    });
    });
  }

  // Globo gradients: the pointer gently pulls the colours, without visual overlays.
  function setupGloboWaves(p) {
    if (L(p.title) !== "Globo" || reduced) return;
    caseEl.querySelectorAll(".globo-palette-swatch").forEach(stage => {
      let raf = 0, targetX = 0, targetY = 0, x = 0, y = 0;
      const image = stage.querySelector(":scope > img");
      const animate = () => {
        raf = 0;
        if (!stage.isConnected) return;
        x += (targetX - x) * .085;
        y += (targetY - y) * .085;
        stage.style.setProperty("--globo-pos-x", (x * .12).toFixed(2) + "%");
        stage.style.setProperty("--globo-pos-y", (y * .12).toFixed(2) + "%");
        if (Math.abs(targetX-x)>.15 || Math.abs(targetY-y)>.15) raf=requestAnimationFrame(animate);
      };
      const schedule = () => { if (!raf) raf=requestAnimationFrame(animate); };
      stage.addEventListener("pointermove", e => {
        const r=stage.getBoundingClientRect();
        targetX=((e.clientX-r.left)/r.width-.5)*42;
        targetY=((e.clientY-r.top)/r.height-.5)*34;
        schedule();
      }, {passive:true});
      stage.addEventListener("pointerleave", () => {targetX=0;targetY=0;schedule();});
      if (image) image.draggable=false;
    });
  }

  // Highlights follow the image they describe; neutral controls keep the page ink.
  // Sampling is local, small and runs only after an image has loaded.
  function setupControlColors() {
    const luminance = rgb => rgb.map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }).reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
    const paint = (control, image) => {
      const apply = () => {
        if (!control.isConnected || !image.naturalWidth) return;
        try {
          const canvas = document.createElement("canvas"); canvas.width = canvas.height = 32;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          ctx.drawImage(image, 0, 0, 32, 32);
          const pixels = ctx.getImageData(0, 0, 32, 32).data, bins = new Map();
          for (let i = 0; i < pixels.length; i += 4) {
            const rgb = [pixels[i], pixels[i + 1], pixels[i + 2]], hi = Math.max(...rgb), lo = Math.min(...rgb);
            if (pixels[i + 3] < 200 || hi - lo < 35 || hi < 65 || lo > 220) continue;
            const key = rgb.map(v => Math.floor(v / 32)).join(",");
            const bin = bins.get(key) || { sum: [0, 0, 0], count: 0, score: 0 };
            bin.count++; bin.score += (hi - lo) / 255;
            rgb.forEach((v, j) => bin.sum[j] += v); bins.set(key, bin);
          }
          const winner = [...bins.values()].sort((a, b) => b.score - a.score)[0];
          if (!winner) return; // Monochrome pieces retain the project's palette.
          const rgb = winner.sum.map(v => Math.round(v / winner.count));
          const colour = `rgb(${rgb.join(" ")})`;
          if (!control.matches(".pills li")) { control.style.setProperty("--control-accent", colour); return; }
          // Outline pills: the sampled colour draws the line and the text only when it reads on the page (4.5:1);
          // otherwise the pill keeps the project accent, so line and text never disagree
          const bg = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g)?.slice(0, 3).map(Number);
          if (bg?.length !== 3) return;
          const [hi, lo] = [luminance(rgb), luminance(bg)].sort((a, b) => b - a);
          if ((hi + .05) / (lo + .05) < 4.5) return;
          control.style.setProperty("--control-line", colour);
          control.style.setProperty("--control-text", colour);
        } catch { /* External or unreadable media keeps the project colour. */ }
      };
      image.addEventListener("load", apply, { signal: caseAbort.signal });
      if (image.complete) apply();
    };
    const images = [...caseEl.querySelectorAll(".case-gallery img")];
    caseEl.querySelectorAll(".pills:not(.all)").forEach(pills => {
      const image = images.find(img => pills.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_FOLLOWING);
      if (image) pills.querySelectorAll("li.on").forEach(control => paint(control, image));
    });
    caseEl.querySelectorAll(".rooms").forEach(box => {
      const image = box.querySelector(".rooms-stage img");
      if (image) paint(box, image);
    });
  }

  function setupRooms(p) {
    let i = 0;
    p.gallery.forEach(it => { if (!it.rooms) return;
      const box = caseEl.querySelectorAll(".rooms")[i++], ph = box.querySelector(".rooms-stage .ph"), img = ph.querySelector("img"),
        cap = box.querySelector(".rooms-cap"), count = box.querySelector(".rooms-count"), tabs =[...box.querySelectorAll(".rooms-tabs button")];
      let g = 0, cur = 0, transition = 0, suppressClickUntil = 0;
      const pad2 = n => String(n).padStart(2, "0");
      const show = (ng, k, d) => {
        const list = it.rooms[ng].items; k = (k + list.length) % list.length;
        if (ng === g && k === cur) return;
        g = ng; cur = k; const t = list[k];
        const version = ++transition;
        tabs.forEach((b, j) => b.setAttribute("aria-selected", String(j === g)));
        count.textContent = `${pad2(k + 1)} / ${pad2(list.length)}`;
        const set = () => { img.src = t.src; img.alt = L(t.caption) || ""; cap.textContent = L(t.caption) || ""; };
        if (reduced) { set(); return; }
        img.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-d * 6}%)` }], { duration: 200, easing: "ease-in" }).finished.then(() => {
          if (!box.isConnected || version !== transition) return;
          set(); img.animate([{ opacity: 0, transform: `translateX(${d * 6}%)` }, { opacity: 1, transform: "none" }], { duration: 460, easing: "cubic-bezier(.11,.82,.39,.92)" });
        }).catch(() => {});
      };
      const step = d => show(g, cur + d, d);
      tabs.forEach((b, j) => b.addEventListener("click", () => show(j, 0, j > g ? 1 : -1)));
      box.querySelector(".rooms-prev").addEventListener("click", () => step(-1));
      box.querySelector(".rooms-next").addEventListener("click", () => step(1));
      ph.addEventListener("click", e => { if (performance.now() >= suppressClickUntil) step(e.offsetX < ph.clientWidth / 3 ? -1 : 1); });
      box.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } });
      // Swipe on touch screens
      let x0 = null, y0 = 0;
      ph.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      ph.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { suppressClickUntil = performance.now() + 500; step(dx < 0 ? 1 : -1); } }, { passive: true });
      ph.addEventListener("touchcancel", () => { x0 = null; });
      // A slow, opt-in-by-case slideshow. Only advances while the gallery is on screen;
      // user hover/focus or a hidden browser tab pauses it. Manual controls still work.
      if (it.roomsAuto && !reduced) {
        let inView = false, pausedByPointer = false;
        const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
          inView = entries.some(entry => entry.isIntersecting);
        }, { threshold: .22 }) : null;
        if (io) io.observe(box); else inView = true;
        ownObserver(io);
        box.addEventListener("pointerenter", () => { pausedByPointer = true; });
        box.addEventListener("pointerleave", () => { pausedByPointer = false; });
        const timer = setInterval(() => {
          if (!box.isConnected) { clearInterval(timer); if (io) io.disconnect(); return; }
          if (!inView || pausedByPointer || box.contains(document.activeElement) || document.hidden) return;
          const atEnd = cur + 1 >= it.rooms[g].items.length;
          show(atEnd ? (g + 1) % it.rooms.length : g, atEnd ? 0 : cur + 1, 1);
        }, 6000);
        caseCleanups.push(() => clearInterval(timer));
      }
    });
  }
  function setupLomo() {
    caseEl.querySelectorAll(".film-roll").forEach(roll => {
      const track = roll.querySelector(".roll-track"), prev = roll.querySelector(".roll-prev"), next = roll.querySelector(".roll-next");
      const frames = [...track.children];
      const bar = roll.querySelector(".roll-bar i");
      // Arrow states, and the bar under the roll: its thumb shows how much of the roll is in view and where
      const ends = () => { const max = track.scrollWidth - track.clientWidth - 2;
        prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max; roll.classList.toggle("fits", max <= 0);
        const f = track.clientWidth / track.scrollWidth;
        bar.style.width = `${f * 100}%`; bar.style.translate = `${track.scrollLeft / track.clientWidth * 100}% 0`; };
      // Arrows move one frame at a time: to the next frame whose left edge lies past the current position
      const go = d => {
        const x = track.scrollLeft, lefts = frames.map(f => f.offsetLeft);
        const to = d > 0 ? lefts.find(l => l > x + 4) : [...lefts].reverse().find(l => l < x - 4);
        track.scrollTo({ left: to ?? (d > 0 ? track.scrollWidth : 0), behavior: reduced ? "auto" : "smooth" });
      };
      prev.addEventListener("click", () => go(-1));
      next.addEventListener("click", () => go(1));
      track.addEventListener("scroll", ends, { passive: true });
      caseListen(window, "resize", ends);
      frames.forEach(f => f.querySelector("img").addEventListener("load", ends));
      ends();
      // Mouse drag pulls the roll sideways (touch already scrolls natively)
      let x0 = null, s0 = 0, moved = false;
      track.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button) return;
        x0 = e.clientX; s0 = track.scrollLeft; moved = false; track.classList.add("dragging"); track.setPointerCapture(e.pointerId); });
      track.addEventListener("pointermove", e => { if (x0 === null) return;
        const dx = e.clientX - x0; if (Math.abs(dx) > 3) moved = true; track.scrollLeft = s0 - dx; });
      const drop = () => { if (x0 === null) return; x0 = null; track.classList.remove("dragging");
        // Settle on the nearest frame once the drag ends
        const x = track.scrollLeft, lefts = frames.map(f => f.offsetLeft);
        track.scrollTo({ left: lefts.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a, 0), behavior: reduced ? "auto" : "smooth" }); };
      track.addEventListener("pointerup", drop);
      track.addEventListener("pointercancel", drop);
      track.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
      // `data-auto`: one slide at a time every few seconds while on screen, back to the first after the last;
      // a hover, a drag, an arrow or keyboard focus pauses it for a while
      if (roll.dataset.auto && !reduced && "IntersectionObserver" in window) {
        let seen = false, hold = false, until = 0;
        const pause = () => { until = performance.now() + 8000; };
        [prev, next].forEach(b => b.addEventListener("click", pause));
        track.addEventListener("pointerdown", pause);
        track.addEventListener("touchstart", pause, { passive: true });
        roll.addEventListener("pointerenter", () => { hold = true; });
        roll.addEventListener("pointerleave", () => { hold = false; });
        const vio = new IntersectionObserver(([en]) => { seen = en.isIntersecting; }, { threshold: .5 });
        vio.observe(track); ownObserver(vio);
        const timer = setInterval(() => {
          if (!roll.isConnected) { clearInterval(timer); return; }
          if (!seen || hold || document.hidden || roll.contains(document.activeElement) || performance.now() < until || roll.classList.contains("fits")) return;
          if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 4) track.scrollTo({ left: 0, behavior: "smooth" }); else go(1);
        }, 3200);
        caseCleanups.push(() => clearInterval(timer));
      }
      // The first time a roll comes into view it slides a little to the side and back, so it reads as something that moves
      if (!reduced && "IntersectionObserver" in window) {
        const io = new IntersectionObserver(([en]) => {
          if (!en.isIntersecting || roll.classList.contains("fits") || track.scrollLeft > 2) return;
          io.disconnect();
          frames.forEach(f => f.animate([{ translate: "0" }, { translate: "-72px 0", offset: .45 }, { translate: "0" }], { duration: 1400, delay: 350, easing: "cubic-bezier(.45,0,.2,1)" }));
        }, { threshold: .6 });
        io.observe(track);
        ownObserver(io);
      }
    });
  }

  // DISORD/AIR: an explorable editorial feed. Original artwork is contained in every view.
  function disorderGallery(p) {
    const d = S.disorder, t = key => esc(L(d.copy[key]));
    const cards = d.posts.map((post, i) => `<button type="button" class="dis-post" data-post="${i}" data-kind="${post.kind}" aria-label="${esc(L(d.copy.open))}: ${esc(post.title)}"><img src="${post.src}" alt="${esc(post.title)}" loading="lazy" width="800" height="800"><span>${esc(post.title)}<small>${esc(post.by)}</small></span></button>`).join('');
    return `<section class="dis-experience" aria-label="DISORD/AIR">
      <div class="dis-brand"><div class="dis-logo-loop" role="img" aria-label="DISORD/AIR — ${t('symbol')}"><img src="images/disorder/symbol-cream.png" width="600" height="600" alt="" aria-hidden="true"></div><button class="dis-logo-motion mono" type="button" aria-pressed="false" hidden>${t('pauseLoop')}</button></div>
      <div class="dis-lead"><div class="dis-intro"><p class="mono">01 / ${t('feed')}</p><h2>${t('headline')}</h2><p class="body">${t('intro')}</p><div class="dis-story-invite"><p>${t('storyInvite')}</p><span>${t('storyHelp')}</span><button type="button" data-story>${t('storyCta')}${arwSvg("next")}</button></div><p class="dis-return mono">${t('returnNote')}</p><a class="dis-jump mono" href="#dis-archive">${t('explore')} ↓</a><span class="dis-index mono">@DISORDAIR / MUSIC & CULTURE</span></div>
      <div class="dis-hand"><img class="dis-hand-image" src="images/disorder/hand-phone-transparent.png" width="1086" height="1448" alt="${t('mockup')}"><div class="dis-screen"><div class="dis-status">9:41 <span>● ▰</span></div><div class="dis-island" aria-hidden="true"></div><div class="dis-phone-title">disordair</div><div class="dis-profile"><img src="images/disorder/symbol-cream.png" alt="DISORD/AIR"><div><b>DISORD/AIR</b><p>${t('bio')}</p></div></div><p class="dis-phone-hint">${t('tap')}</p><div class="dis-phone-grid">${d.posts.map((post,i)=>`<button type="button" data-post="${i}" aria-label="${t('open')}: ${esc(post.title)}"><img src="${post.src}" alt="${esc(post.title)}" loading="lazy"></button>`).join('')}</div><button type="button" class="dis-phone-story" data-story aria-label="${t('storyCta')}: Daft Punk"><small>${t('story')}</small><img src="images/disorder/daft-punk/01.jpg" width="1080" height="1350" alt="Uma crítica de merd*. — Daft Punk"><span>${t('storyCta')}${arwSvg("next")}</span></button><div class="dis-phone-bottom" aria-hidden="true">⌂　⌕　⊞　♡</div></div></div></div>
      <section class="dis-deck" tabindex="-1" aria-label="${t('story')}"><div class="dis-deck-copy"><p class="mono">${t('sideB')}</p><h2>${t('readStory')}</h2><p class="body">${t('deckIntro')}</p><label class="dis-mix-label mono"><input class="dis-mix" type="checkbox" checked> ${t('mix')}</label><p class="dis-deck-title"></p><div class="dis-deck-controls"><button class="dis-deck-prev" type="button" aria-label="${t('prev')}">←</button><span class="dis-deck-count mono" aria-live="polite"></span><button class="dis-deck-next" type="button" aria-label="${t('next')}">→</button></div><div class="dis-pages" role="group" aria-label="${t('page')}">${d.story.map((slide,i)=>`<button type="button" class="dis-page" data-page="${i}" aria-current="${i===0}" aria-label="${t('page')} ${i+1}: ${esc(slide.title)}">${String(i+1).padStart(2,'0')}</button>`).join('')}</div><p class="mono dis-swipe-hint">${t('swipe')}</p></div><div class="dis-deck-art"><div class="dis-frame-stack"><img src="${d.story[0].src}" width="1080" height="1350" alt="${esc(d.story[0].title)}"></div><p class="dis-art-source mono" hidden></p><button type="button" class="dis-full-art mono">${t('fullArt')} ${diagonalArrow}</button></div></section>
      <section class="dis-archive" id="dis-archive"><div class="dis-section-head"><p class="mono">03 / ${t('archive')}</p><span class="mono">${t('curated')}</span></div><div class="dis-filters" role="group" aria-label="${t('filter')}"><button type="button" data-filter="all" aria-pressed="true">${t('all')}</button><button type="button" data-filter="discovery" aria-pressed="false">${t('discoveries')}</button><button type="button" data-filter="brasil" aria-pressed="false">Brasil</button><button type="button" data-story>${t('story')} ${diagonalArrow}</button></div><div class="dis-grid">${cards}</div><p class="dis-count mono" aria-live="polite">6 / 6</p></section>
      <section class="dis-voice"><p class="mono">04 / ${t('voice')}</p><blockquote>${t('quote')}</blockquote><p class="mono">DISORD/AIR — ${t('source')}</p></section>
      <dialog class="dis-dialog" aria-label="${t('viewer')}"><div class="dis-dialog-head"><span class="mono">DISORD/AIR</span><button type="button" class="dis-close" aria-label="${t('close')}">×</button></div><div class="dis-dialog-content"></div><div class="dis-dialog-nav"><button type="button" class="dis-prev" aria-label="${t('prev')}">←</button><span class="mono dis-position" aria-live="polite"></span><button type="button" class="dis-next" aria-label="${t('next')}">→</button></div></dialog>
    </section>`;
  }
  function setupDisorder() {
    const el=caseEl.querySelector('.dis-experience');if(!el)return;
    const d=S.disorder,dialog=el.querySelector('dialog'),content=el.querySelector('.dis-dialog-content'),tr=key=>L(d.copy[key]);
    let selected=0,story=false,opener,deckIndex=0,animations=[],ghost=null;
    const deck=el.querySelector('.dis-deck'),stack=el.querySelector('.dis-frame-stack'),art=stack.querySelector('img');
    const paintDeck=(index,animate=true)=>{
      const next=Math.max(0,Math.min(d.story.length-1,index));if(next===deckIndex&&animate)return;
      animations.forEach(a=>a.cancel());animations=[];ghost?.remove();ghost=null;
      if(animate&&!reduced&&el.querySelector('.dis-mix').checked){
        ghost=art.cloneNode();ghost.removeAttribute('id');ghost.alt='';ghost.setAttribute('aria-hidden','true');stack.prepend(ghost);
        animations.push(ghost.animate([{opacity:1,filter:'blur(0)'},{opacity:0,filter:'blur(4px)'}],{duration:480,fill:'forwards'}));
        const outgoing=ghost;animations[0].finished.then(()=>outgoing.remove()).catch(()=>{});
        animations.push(art.animate([{opacity:0,filter:'blur(4px)',transform:'translateX(12px)'},{opacity:1,filter:'blur(0)',transform:'translateX(0)'}],{duration:480,fill:'none'}));
      }
      deckIndex=next;const slide=d.story[next];deck.classList.toggle('is-clipping',!!slide.clipping);const sourceLabel=el.querySelector('.dis-art-source');sourceLabel.hidden=!slide.source;sourceLabel.textContent=slide.source?L(slide.source):'';art.src=slide.src;art.alt=slide.text;art.dataset.page=String(next+1);
      el.querySelector('.dis-deck-title').textContent=slide.title;
      el.querySelector('.dis-deck-count').textContent=`${String(next+1).padStart(2,'0')} / ${String(d.story.length).padStart(2,'0')}`;
      el.querySelectorAll('.dis-page').forEach((b,i)=>{b.setAttribute('aria-current',String(i===next));});
      el.querySelector('.dis-deck-prev').disabled=next===0;el.querySelector('.dis-deck-next').disabled=next===d.story.length-1;
    };
    const paint=()=>{
      const post=d.posts[selected],slide=d.story[selected];dialog.classList.toggle('dis-dialog-story',story);dialog.classList.toggle('dis-dialog-clipping',!!(story&&slide.clipping));
      content.innerHTML=story?`<img class="dis-original-page" src="${slide.src}" alt="${esc(slide.title)}">${slide.source?`<p class="dis-art-source mono">${esc(L(slide.source))}</p>`:""}<details class="dis-transcript" lang="pt-BR"><summary>${esc(tr('readText'))}</summary><p>${esc(slide.text)}</p></details>`:`<img src="${post.src}" alt="${esc(post.title)}"><div class="dis-record"><h2>${esc(post.title)}</h2><p>${esc(post.by)}</p><a class="mono" href="https://open.spotify.com/search/${encodeURIComponent(post.title+' '+post.by)}" target="_blank" rel="noopener noreferrer">${esc(tr('listen'))} ${diagonalArrow}</a></div>`;
      const total=story?d.story.length:d.posts.length;
      el.querySelector('.dis-position').textContent=`${String(selected+1).padStart(2,'0')} / ${String(total).padStart(2,'0')}`;
      el.querySelector('.dis-prev').disabled=selected===0;el.querySelector('.dis-next').disabled=selected===total-1;
    };
    const open=(button,isStory)=>{opener=button;story=isStory;selected=isStory?deckIndex:+button.dataset.post;paint();dialog.showModal();};
    el.querySelectorAll('[data-post]').forEach(b=>caseListen(b,'click',()=>open(b,false)));
    // The actual cover leaves the handset and lands in the original-artwork reader.
    let handoff=null;
    const revealStory=()=>{
      handoff?.cancel();paintDeck(0,false);
      const source=el.querySelector('.dis-phone-story img'),from=source.getBoundingClientRect();
      const canFly=!reduced&&from.bottom>0&&from.top<innerHeight;
      deck.scrollIntoView({behavior:'instant',block:'start'});deck.focus({preventScroll:true});
      if(!canFly)return;
      const to=art.getBoundingClientRect(),flying=source.cloneNode();
      flying.alt='';flying.setAttribute('aria-hidden','true');flying.className='dis-flying-cover';document.body.append(flying);
      Object.assign(flying.style,{left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px'});
      art.style.visibility='hidden';
      const flight=flying.animate([{left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px',opacity:1},{left:to.left+'px',top:to.top+'px',width:to.width+'px',height:to.height+'px',opacity:1}],{duration:720,easing:'cubic-bezier(.22,.7,.2,1)',fill:'forwards'});
      handoff=flight;flight.finished.catch(()=>{}).finally(()=>{flying.remove();if(handoff===flight)art.style.visibility='';});
    };
    el.querySelectorAll('[data-story]').forEach(b=>caseListen(b,'click',revealStory));
    // Move the hand, handset and HTML screen as one unit; no scaling or cropping.
    const hand=el.querySelector('.dis-hand'),lead=el.querySelector('.dis-lead');let pointerFrame=0,pointer={x:0,y:0};
    if(!reduced&&matchMedia('(hover:hover) and (pointer:fine)').matches){
      caseListen(lead,'pointermove',e=>{if(e.pointerType!=='mouse')return;pointer={x:e.clientX,y:e.clientY};if(pointerFrame)return;pointerFrame=requestAnimationFrame(()=>{pointerFrame=0;const r=lead.getBoundingClientRect(),x=Math.max(-1,Math.min(1,(pointer.x-r.left)/r.width*2-1)),y=Math.max(-1,Math.min(1,(pointer.y-r.top)/r.height*2-1));hand.style.setProperty('--hand-x',x*10+'px');hand.style.setProperty('--hand-y',y*8+'px');hand.style.setProperty('--hand-rx',-y*1.5+'deg');hand.style.setProperty('--hand-ry',x*2.5+'deg');});});
      caseListen(lead,'pointerleave',()=>{cancelAnimationFrame(pointerFrame);pointerFrame=0;['--hand-x','--hand-y','--hand-rx','--hand-ry'].forEach(v=>hand.style.removeProperty(v));});
    }
    caseCleanups.push(()=>{cancelAnimationFrame(pointerFrame);handoff?.cancel();});
    caseListen(el.querySelector('.dis-full-art'),'click',e=>open(e.currentTarget,true));
    const step=n=>{selected=Math.max(0,Math.min((story?d.story.length:d.posts.length)-1,selected+n));paint();};
    caseListen(el.querySelector('.dis-prev'),'click',()=>step(-1));caseListen(el.querySelector('.dis-next'),'click',()=>step(1));
    caseListen(el.querySelector('.dis-close'),'click',()=>dialog.close());caseListen(dialog,'close',()=>opener?.focus({preventScroll:true}));
    caseListen(dialog,'click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    caseListen(dialog,'keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();step(e.key==='ArrowRight'?1:-1);}});
    caseListen(el.querySelector('.dis-deck-prev'),'click',()=>paintDeck(deckIndex-1));caseListen(el.querySelector('.dis-deck-next'),'click',()=>paintDeck(deckIndex+1));
    el.querySelectorAll('.dis-page').forEach(b=>caseListen(b,'click',()=>paintDeck(+b.dataset.page)));
    caseListen(deck,'keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();paintDeck(deckIndex+(e.key==='ArrowRight'?1:-1));}});
    const swipe=(target,callback)=>{let x=0,y=0;caseListen(target,'touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY;},{passive:true});caseListen(target,'touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)callback(dx<0?1:-1);},{passive:true});};
    swipe(stack,n=>paintDeck(deckIndex+n));swipe(content,step);
    el.querySelectorAll('[data-filter]').forEach(button=>caseListen(button,'click',()=>{el.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;el.querySelectorAll('.dis-grid .dis-post').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.kind!==button.dataset.filter;if(!card.hidden)count++;});el.querySelector('.dis-count').textContent=`${count} / ${d.posts.length}`;}));
    const motion=el.querySelector('.dis-logo-motion'),logoHost=el.querySelector('.dis-logo-loop');
    let logo3d=null;
    caseListen(motion,'click',()=>{const paused=motion.getAttribute('aria-pressed')==='true';motion.setAttribute('aria-pressed',String(!paused));logo3d?.setPaused(!paused);motion.textContent=tr(paused?'pauseLoop':'playLoop');});
    if(!reduced){
      const logoSignal=caseAbort.signal;
      // Loads at once when the case opens (Felipe, Nov 16 2026: the movement can start sooner)
      const loader={disconnect(){},observe(){}};(()=>{
        import('./disorder-logo-3d.js?v=20261116disorder08').then(({createLogo})=>{
          if(logoSignal.aborted)return;
          logo3d=createLogo(logoHost,{signal:logoSignal,onFailure:()=>{motion.hidden=true;}});
          if(logo3d)motion.hidden=false;
        }).catch(()=>{motion.hidden=true;});
      })();
      loader.observe(logoHost);
    }
    caseCleanups.push(()=>logo3d?.dispose());
    paintDeck(0,false);caseCleanups.push(()=>{animations.forEach(a=>a.cancel());if(dialog.open)dialog.close();});
  }

  function gallery(i, p) {
    if (p.layout === "ramon") return window.RamonCase.render({ L, esc, arwSvg, data: S.ramon });
    if (p.layout === "disorder") return disorderGallery(p);
    if (p.layout === "lomo" && p.photos) return lomoGallery(p);
    if (p.layout === "logos" && p.logos) return logoWall(p);
    if (p.layout === "concepts" && p.pieces) return conceptWall(p);
    if (p.layout === "loose" && p.gallery && p.gallery.length) return looseGallery(p);
    // Real images: p.gallery = [{ src, size: "full" | "half" | "third" | "quarter", ar: "16/9", caption }].
    // Consecutive halves, thirds or quarters sit side by side in one row.
    const PER_ROW = { half: 2, third: 3, quarter: 4 };
    if (Array.isArray(p.gallery) && !p.gallery.length) return ""; // real project still waiting for material
    const items = p.gallery && p.gallery.length ? p.gallery
      : ["full", "half", "half", "full", "half", "half"].map((size, k) => ({ size, art: i + k + 1 }));
    const cell = it => fig(it, p);
    let html = "", row = [], rowSize = null;
    const flush = () => { if (row.length) html += `<div class="row-${rowSize}" style="--n:${PER_ROW[rowSize]}">${row.join("")}</div>`; row = []; rowSize = null; };
    items.forEach(it => {
      const per = PER_ROW[it.size];
      if (!per) { flush(); html += cell(it); return; }
      if (rowSize !== it.size) flush();
      rowSize = it.size; row.push(cell(it));
      if (row.length === per) flush();
    });
    flush();
    return html;
  }

  // A project can bring its own colours: theme: { bg, fg, mute, line, panel, accent, accentText, title }. White page otherwise.
  // `cursor` colours the cursor ball and its trail (Globo On: the site blue, Felipe Nov 11 2026).
  // `title` colours only the big project name (Dirty Projectors: the poster's cyan, Felipe Oct 28 2026).
  const THEME_VARS = { bg: "--bg", fg: "--fg", mute: "--mute", line: "--line", panel: "--panel", accent: "--blue", title: "--title", cursor: "--cur" };
  function applyTheme(t) {
    const root = document.documentElement;
    Object.entries(THEME_VARS).forEach(([k, v]) => t && t[k] ? root.style.setProperty(v, t[k]) : root.style.removeProperty(v));
    // AI tools always stand out: a black or white accent falls back to the site blue (Felipe, Oct 26 2026)
    const plain = t && /^#(fff(fff)?|000(000)?)$/i.test(t.accent || "");
    plain ? root.style.setProperty("--ai", "#1a2bff") : root.style.removeProperty("--ai");
    // …but blue on black is 2.8:1: focus rings and small accent text there take the page ink (--ai-ink in style.css)
    const dark = plain && /^#(000(000)?|1[0-9a-f]{5})$/i.test(t.bg || "");
    dark ? root.style.setProperty("--ai-ink", t.fg || "#fff") : root.style.removeProperty("--ai-ink");
    // accentText: a stronger tone of the accent used only for text, where the accent itself is under 4.5:1 on the page
    // (Felipe, Nov 1 2026: Explosions, Dirty Projectors, CoreHi); fills, bars and the cursor keep the accent
    t && t.accentText ? root.style.setProperty("--ai-t", t.accentText) : root.style.removeProperty("--ai-t");
    root.classList.toggle("themed", !!t);
  }

  // The project sheet: facts pinned left (meta), summary and numbers right. Also used by each case inside a brand (`cases`).
  function sheetHTML(p) {
    // Type only shows when there is no Scope: the two said the same thing twice (Oct 27 2026 review)
    const meta = [[T("client"), L(p.client)], [T("year"), p.year], [T("scope"), L(p.scope)], [T("role"), L(p.role)], [T("type"), !p.scope && p.type && S.types ? L(S.types[p.type]) : ""], [T("before"), L(p.before)], [T("sector"), L(p.sector)], [T("deliverables"), L(p.deliverables)], [T("tools"), Array.isArray(p.tools) ? p.tools : L(p.tools)]].filter(([, v]) => v);
    return `
      <section class="case-sheet">
        <dl class="case-meta mono">${meta.map(([k, v]) => `<div${String(v).length > 40 ? ` class="wide"` : ""}><dt>${k}</dt><dd>${v === "?" ? `<span class="todo-chip mono">${esc(T("missing"))}</span>`
        : Array.isArray(v) ? v.map(t => t[0] === "*" ? `<span class="ai-tool">${esc(t.slice(1))}<sup>${esc(T("aiMark"))}</sup></span>` : esc(t)).join(", ") : esc(v)}</dd></div>`).join("")}${
        (p.credits || []).map(c => `<div><dt>${esc(L(c.role))}</dt><dd>${c.url ? `<a class="swap" href="${esc(c.url)}" target="_blank" rel="noopener"><span>${esc(c.name)} ${diagonalArrow}</span><span aria-hidden="true">${esc(c.name)} ${diagonalArrow}</span></a>` : esc(c.name)}</dd></div>`).join("")}${
        p.link ? `<div class="live"><dt>${esc(T("live"))}</dt><dd><a class="swap" href="${esc(p.link.url)}" target="_blank" rel="noopener"><span>${esc(p.link.label)} ${diagonalArrow}</span><span aria-hidden="true">${esc(p.link.label)} ${diagonalArrow}</span></a></dd></div>` : ""}</dl>
        ${meta.length + (p.credits || []).length + (p.link ? 1 : 0) > 4 ? `<button class="meta-more mono" type="button" aria-expanded="false"><span>${esc(T("fullSheet"))}</span><span>${esc(T("lessSheet"))}</span></button>` : ""}
        <div class="case-sheet-main">
          <p class="body case-summary">${p.summary === "?" ? `<span class="todo-chip mono">${esc(T("missing"))}</span>` : esc(L(p.summary) || (p.cases ? "" : T("placeholderText")))}${tagFor(p)}</p>
          ${p.stats ? `<ul class="case-stats">${p.stats.map(([n, label]) => `<li><b>${esc(L(n))}</b><span class="mono">${esc(L(label))}</span></li>`).join("")}</ul>` : ""}
        </div>
      </section>
`;
  }

  // ---------- A brand with several cases inside (Housecall Pro, Felipe Nov 13 2026) ----------
  // `cases: [...]` on a project: the page opens on the brand (what Felipe did for it), then a numbered list of its
  // cases. A row opens its case in place (sheet, cover, gallery); the open row sticks to the top while you read, with
  // ← → to the brand's other cases and ✕ to close back to the list. Each case has its own address: /p/<brand>/#<case>.
  function subCases(i, p) {
    const real = p.cases.filter(c => !c.soon).length;
    return `<section class="subs" aria-label="${esc(T("brandCases"))}">
      <p class="subs-k mono"><span>${esc(L(p.title))}</span><span class="subs-sl" aria-hidden="true">/</span><span>${esc(T("brandCases"))}</span><span class="muted">(${pad(p.cases.length)})</span></p>
      <ol class="sub-list">${p.cases.map((c, k) => {
        if (c.soon) return `<li class="sub soon"><div class="sub-row"><span class="mono">(${pad(k + 1)})</span><span class="sub-t">${esc(L(c.soon))}</span><span class="sub-soon mono">${esc(c.soonTag ? L(c.soonTag) : T("soon"))}</span></div></li>`;
        const sp = Object.assign({}, c, { theme: c.theme || p.theme }), slug = caseSlug(c);
        // A case can wear its own material's colours (Felipe, Nov 13 2026: "seguir o padrão de identidade visual do
        // material dentro do case"): `theme` on the case paints only that case while it is open (.sub.own in style.css)
        const own = c.theme ? ` own" style="${Object.entries(THEME_VARS).filter(([k]) => c.theme[k] && k !== "cursor").map(([k, v]) => `${v.replace("--", "--c-")}:${esc(c.theme[k])}`).concat(c.theme.accentText ? [`--c-ai-t:${esc(c.theme.accentText)}`] : []).join(";")}` : "";
        return `<li class="sub${own}" data-slug="${esc(slug)}">
          <div class="sub-row">
            <button type="button" class="sub-open" aria-expanded="false" aria-controls="sub-${esc(slug)}">
              <span class="mono">(${pad(k + 1)})</span><span class="sub-t"><span class="sub-crumb mono"><span>${esc(L(p.title))}</span><span aria-hidden="true">/</span><span>${esc(T("caseOf").replace("{n}", pad(k + 1)).replace("{t}", pad(p.cases.length)))}</span></span><span class="ti">${esc(L(c.title))}</span></span>
              <span class="sub-k mono"><span>${esc(L(c.scope) || (c.type && S.types ? L(S.types[c.type]) : ""))}</span>${c.year ? `<span class="muted">${esc(c.year)}</span>` : ""}</span>
              <span class="sub-x" aria-hidden="true"></span>
            </button>
            ${real > 1 ? `<span class="sub-step mono">${arw("prev", "sub-prev", "", T("prev"))}<span class="sub-count">${pad(k + 1)} / ${pad(p.cases.length)}</span>${arw("next", "sub-next", "", T("nextItem"))}</span>` : ""}
            <button type="button" class="sub-shut" aria-label="${esc(T("closeCase"))} · ${esc(L(c.title))}"><span class="sub-x" aria-hidden="true"></span></button>
            ${real > 1 ? `<span class="sub-track mono">${p.cases.map((o, j) => o.soon
              ? `<span class="sub-seg soon"><span class="sub-seg-t">${pad(j + 1)} ${esc(L(o.soon))}</span></span>`
              : `<button type="button" class="sub-seg${j === k ? " on" : ""}" data-go="${esc(caseSlug(o))}"${j === k ? ` aria-current="true"` : ""}><span class="sub-seg-t">${pad(j + 1)} ${esc(L(o.title))}</span></button>`).join("")}</span>` : ""}
          </div>
          <div class="sub-body" id="sub-${esc(slug)}" hidden>
            ${layerTop(p, c, k)}
            ${c.image ? `<figure class="fig full cover-fig"${c.heroAr ? ` style="--ar:${esc(c.heroAr)}"` : ""}><div class="ph">${cover(i, sp, true)}${sp.coverFlow && !reduced ? coverFlow(sp.coverFlow) : ""}</div></figure>` : ""}
            ${sheetHTML(sp)}
            <div class="case-gallery">${gallery(i, sp)}</div>
            ${outro(c)}
            <p class="sub-end"><button type="button" class="sub-close mono">${esc(T("closeCase"))} · ${esc(L(c.title))} <span aria-hidden="true">✕</span></button></p>
            ${layerEnd(p, c)}
          </div>
        </li>`; }).join("")}
      </ol>
    </section>`;
  }
  // Layer mode (camada): the open case gets one bar (← brand · every case by name · ✕), its own big title, and at its
  // end the previous / next case in the site's usual end-of-project pair, then the way back to the brand.
  function layerTop(p, c, k) {
    const n = p.cases.length;
    return `<div class="sl-bar mono">
        <button type="button" class="sl-back" data-go="">${arwSvg("prev")}<span>${esc(L(p.title))}</span></button>
        <span class="sl-tabs">${p.cases.map((o, j) => o.soon
          ? `<span class="sl-tab soon">${pad(j + 1)} ${esc(L(o.soon))}</span>`
          : `<button type="button" class="sl-tab${o === c ? " on" : ""}" data-go="${esc(caseSlug(o))}"${o === c ? ` aria-current="true"` : ""}>${pad(j + 1)} ${esc(L(o.title))}</button>`).join("")}</span>
        <span class="sl-count">${pad(k + 1)} / ${pad(n)}</span>
        <button type="button" class="sl-x" data-go="" aria-label="${esc(T("closeCase"))}"><span class="sub-x" aria-hidden="true"></span></button>
      </div>
      <header class="sl-head">
        <p class="sl-k mono"><span>${esc(L(p.title))}</span><span class="muted">·</span><span>${esc(T("caseOf").replace("{n}", pad(k + 1)).replace("{t}", pad(n)))}</span></p>
        <h2 class="sl-title">${esc(L(c.title))}</h2>
      </header>`;
  }
  // Closing lines (Felipe, Dec 21 2026): result (role · what shipped · a number) and, where marked, what the AI did
  const outro = p => (p.result || p.aiNote) ? `<dl class="case-outro mono">${p.result ? `<div><dt>${esc(T("resultLabel"))}</dt><dd>${esc(L(p.result))}</dd></div>` : ""}${p.aiNote ? `<div class="ai"><dt>${esc(T("aiLabel"))}</dt><dd>${esc(L(p.aiNote))}</dd></div>` : ""}</dl>` : "";
  const projectFooter = () => `<div class="project-footer">
    <a class="mono" href="#work">${arwSvg("prev")} ${esc(T("allProjects"))}</a>
    ${contacts()}
  </div>`;
  function layerEnd(p, c) {
    const real = p.cases.filter(o => !o.soon); if (real.length < 2) return projectFooter();
    const k = real.indexOf(c), prev = real[(k - 1 + real.length) % real.length], next = real[(k + 1) % real.length];
    const num = o => pad(p.cases.indexOf(o) + 1);
    return `<nav class="case-neighbors sl-end" aria-label="${esc(L(p.title))}">
        <button type="button" class="case-neighbor previous" data-go="${esc(caseSlug(prev))}">
          <span class="cn-k mono muted">${arwSvg("prev")}${esc(T("prev"))} · ${num(prev)}</span>
          <span class="case-neighbor-title">${esc(L(prev.title))}</span>
        </button>
        <button type="button" class="case-neighbor next" data-go="${esc(caseSlug(next))}">
          <span class="cn-k mono muted">${esc(T("nextItem"))} · ${num(next)}${arwSvg("next")}</span>
          <span class="case-neighbor-title">${esc(L(next.title))}</span>
        </button>
      </nav>
      <p class="sl-home"><button type="button" class="sl-back mono" data-go="">${arwSvg("prev")}<span>${esc(T("backToBrand").replace("{b}", L(p.title)))}</span></button></p>${projectFooter()}`;
  }
  let syncSub = () => {};
  function setupSubs(p) {
    const box = caseEl.querySelector(".subs"); if (!box) return;
    const items = [...box.querySelectorAll(".sub[data-slug]")];
    const { signal } = caseAbort;
    caseCleanups.push(() => {
      document.body.classList.remove("sub-layer");
      syncSub = () => {};
    });
    const show = (li, on) => {
      li.classList.toggle("open", on);
      li.querySelector(".sub-open").setAttribute("aria-expanded", String(on));
      li.querySelector(".sub-body").hidden = !on;
    };
    const top = el => scrollTo({ top: el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0), behavior: "instant" }) || lenisSync();
    // Open the case named in the address (or none), and bring it (or the list) into view
    syncSub = (move = true) => {
      const slug = currentFragment();
      const li = items.find(x => x.dataset.slug === slug) || null, was = items.find(x => x.classList.contains("open")) || null;
      if (li === was) return;
      const layer = SUBNAV === "camada";
      document.body.classList.toggle("sub-layer", layer && !!li);
      items.forEach(x => show(x, x === li));
      // Galleries laid out while hidden measure again now they have a size
      dispatchEvent(new Event("resize"));
      // The tab title names the open case
      const c = li && p.cases.find(x => !x.soon && caseSlug(x) === li.dataset.slug);
      document.title = pageTitle(p, c);
      // A case with its own colours (Globo On's cream) takes the page over while it is open
      applyTheme((c && c.theme) || p.theme);
      if (li) { // (after the re-layout settles: rows above can change height on the resize)
        // a bar too narrow for every case name shows the open one (tablets)
        const tabs = li.querySelector(".sl-tabs"), on = tabs?.querySelector(".sl-tab.on");
        const centreTab = () => { if (on && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft += on.getBoundingClientRect().left - tabs.getBoundingClientRect().left - (tabs.clientWidth - on.offsetWidth) / 2; };
        const land = () => { if (signal.aborted || !li.classList.contains("open")) return; if (move) { scrollTo({ top: layer ? 0 : li.getBoundingClientRect().top + scrollY + 2, behavior: "instant" }); lenisSync(); } stuck(); centreTab(); };
        requestAnimationFrame(() => { inkAlign?.(); land(); setTimeout(land, 120); });
        // layer: the row is hidden under the case, so the reader lands on the case's own title
        const ft = layer && li.querySelector(".sl-title"); if (ft) ft.tabIndex = -1;
        (ft || li.querySelector(".sub-open")).focus({ preventScroll: true }); }
      else if (was && move) { requestAnimationFrame(() => { if (signal.aborted || items.some(x => x.classList.contains("open"))) return; top(was); if (layer) { scrollBy(0, -Math.round(innerHeight * .3)); lenisSync(); } }); was.querySelector(".sub-open").focus({ preventScroll: true });
        // back on the brand page, the case just left flashes in its colour, as projects do on the work list
        if (layer) { const t = was.querySelector(".sub-t .ti"); t.classList.remove("sl-here"); void t.offsetWidth; t.classList.add("sl-here"); } }
      if (!li) stuck();
    };
    // The open row sticks just under the top corner links while they show (scrolling up), at the very top otherwise
    measureHead();
    // Once the open row reaches the top it turns into a full-width bar (`.stuck`); back in place it is a list row again
    const stuck = () => { const li = items.find(x => x.classList.contains("open"));
      items.forEach(x => { if (x !== li) x.classList.remove("stuck"); });
      if (!li) return; li.classList.toggle("stuck", li.getBoundingClientRect().top < li.querySelector(".sub-row").getBoundingClientRect().top - 1); };
    caseListen(window, "scroll", perFrame(stuck), { passive: true }); caseListen(window, "resize", stuck);
    // Esc closes the open case (unless a full-screen view or dialog has it)
    caseListen(document, "keydown", e => { if (e.key !== "Escape" || fsEl() || document.querySelector("dialog[open]") || !items.some(x => x.classList.contains("open"))) return; e.preventDefault(); go(""); });
    let wiping = false;
    const go = slug => {
      const swap = () => { history.pushState(null, "", href(p) + (slug ? "#" + slug : "")); syncSub(); syncMusic(); };
      if (SUBNAV !== "camada" || reduced || wiping) return swap();
      // camada: a sheet in the colour of where you are going rises over the page, the page changes under it, the sheet leaves upward
      const c = slug && p.cases.find(x => !x.soon && caseSlug(x) === slug), th = (c && c.theme) || p.theme;
      const w = document.createElement("div"); w.className = "sl-wipe"; w.style.background = (th && th.bg) || "#fff";
      document.body.appendChild(w); wiping = true;
      w.animate([{ transform: "translateY(100%)" }, { transform: "none" }], { duration: 350, easing: "cubic-bezier(.87,0,.13,1)", fill: "forwards" }).onfinish = () => {
        if (signal.aborted) { w.remove(); return; }
        swap();
        setTimeout(() => w.animate([{ transform: "none" }, { transform: "translateY(-100%)" }], { duration: 350, easing: "cubic-bezier(.87,0,.13,1)", fill: "forwards" }).onfinish = () => { w.remove(); wiping = false; }, 140);
      };
    };
    items.forEach((li, k) => {
      li.querySelector(".sub-open").addEventListener("click", () => go(li.classList.contains("open") ? "" : li.dataset.slug));
      li.querySelector(".sub-close").addEventListener("click", () => go(""));
      li.querySelector(".sub-shut").addEventListener("click", () => go(""));
      const step = d => go(items[(k + d + items.length) % items.length].dataset.slug);
      li.querySelector(".sub-prev")?.addEventListener("click", () => step(-1));
      li.querySelector(".sub-next")?.addEventListener("click", () => step(1));
      // The segment track under the open bar: one segment per case of the brand, the open one filled
      li.querySelectorAll(".sub-seg[data-go]").forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
      li.querySelectorAll(".sub-body [data-go]").forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
    });
    // FIO's "watch the result" button above the case list opens that case in place (Dec 5 2026)
    document.querySelectorAll("#case .result-link[data-go]").forEach(a => a.addEventListener("click", e => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      go(a.dataset.go);
    }));
    syncSub();
  }

  // A project's accent for the back-to-list flash; a white or black accent falls back to the site blue, as everywhere
  const accentOf = p => { const a = (p.theme && p.theme.accent) || ""; return !a || /^#(fff(fff)?|000(000)?)$/i.test(a) ? "#1a2bff" : a; };
  function renderCase(i) {
    clearCase();
    const p = S.projects[i], grp = p.agency ? AGENCIES : WORK, gi = grp.indexOf(p), gn = grp.length;
    const next = grp[(gi + 1) % gn], prev = grp[(gi - 1 + gn) % gn];
    applyTheme(p.theme);
    caseEl.classList.toggle("ramon-case", p.layout === "ramon");
    let n = 0;
    const title = L(p.title).split(" ").map(w => `<span class="w">${[...w].map(ch => `<span style="--y:${60 * ++n}px">${esc(ch)}</span>`).join("")}</span>`).join(`<span class="sp"></span>`);
    const titleHTML = `<h1 class="case-title" tabindex="-1" style="--longest:${Math.max(...L(p.title).split(" ").map(w => [...w].length))}" aria-label="${esc(L(p.title))}"><span class="letters" aria-hidden="true">${title}</span></h1>
      ${p.tags ? `<ul class="case-tags mono">${L(p.tags).map(t => `<li>#${esc(t)}</li>`).join("")}</ul>` : ""}`;
    // V3: the cover fills the first screen (cropped to fill, Felipe's OK Dec 22 2026: only this motion cover is cropped;
    // every piece stays whole in the gallery), title and tags over it, and the page slides up over the still cover
    const v3C = V3 && !p.coverVideo && V3COVER[L(p.title)], v3Film = v3C ? { mp4: v3C[0] } : null;
    // An agency page with its own photo (`image`) opens on a cover too (Felipe, Dec 27 2026)
    const v3Hero = V3 && (p.agency || !["logos", "concepts"].includes(p.layout)) && (p.image || p.coverVideo);
    caseEl.classList.toggle("v3-case", !!v3Hero);
    // Cover right under the title, sheet below it (Felipe, Dec 21 2026, Revisão 2: the first screen shows the work)
    caseEl.innerHTML = `
      ${v3Hero ? `<header class="v3-hero${V3DARK.includes(L(p.title)) ? " ink-dark" : ""}"${p.heroPos ? ` style="--hero-pos:${esc(p.heroPos)}"` : ""}><figure class="fig full cover-fig v3-cover"><div class="ph">${cover(i, { ...p, image: (v3C && v3C[1]) || V3IMG[L(p.title)] || p.image, coverPlay: null, ...(v3Film ? { coverVideo: v3Film } : V3HD[L(p.title)] ? { coverVideo: { mp4: V3HD[L(p.title)] } } : {}) })}</div></figure>
        <div class="v3-hero-txt">${titleHTML}</div><a class="cue v3-cue" href="#" aria-label="${esc(L({ en: "Scroll down", pt: "Rolar para baixo" }))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v17M5 13l7 7 7-7"/></svg></a></header>` : titleHTML}
      ${v3Hero || ["logos", "concepts", "disorder"].includes(p.layout) ? "" : `<figure class="fig full cover-fig${p.hero === "bleed" ? " bleed" : ""}"${p.heroAr ? ` style="--ar:${esc(p.heroAr)}"` : ""}><div class="ph">${cover(i, p)}${p.coverFlow && !reduced ? coverFlow(p.coverFlow) : ""}</div></figure>`}
      ${sheetHTML(p)}
      <div class="case-gallery">${gallery(i, p)}</div>
      ${outro(p)}
      ${p.cases ? subCases(i, p) : ""}
      <nav class="case-neighbors" aria-label="${esc(T("projectNav"))}">
        <a class="case-neighbor previous" href="${href(prev)}">
          <span class="cn-k mono muted">${arwSvg("prev")}${esc(T("prev"))} · ${String((gi - 1 + gn) % gn + 1).padStart(2,"0")}</span>
          <span class="case-neighbor-title">${esc(L(prev.title))}</span>
        </a>
        <a class="case-neighbor next" href="${href(next)}">
          <span class="cn-k mono muted">${esc(T("nextItem"))} · ${String((gi + 1) % gn + 1).padStart(2,"0")}${arwSvg("next")}</span>
          <span class="case-neighbor-title">${esc(L(next.title))}</span>
        </a>
      </nav>
      ${projectFooter()}`;
    syncPageMeta(p);
    observe();
    window.__coverHit("hero", false);
    caseEl.querySelectorAll(".v3-hero").forEach(h => ownObserver(new IntersectionObserver(([e]) =>
      window.__coverHit("hero", e.isIntersecting), { rootMargin: "0px 0px -92% 0px" })).observe(h));
    // The cover's small arrow scrolls to what follows the cover
    caseEl.querySelectorAll(".v3-cue").forEach(a => a.addEventListener("click", e => { e.preventDefault();
      const h = a.closest(".v3-hero"); scrollTo({ top: scrollY + h.getBoundingClientRect().bottom, behavior: reduced ? "auto" : "smooth" }); }));
    setupVideos();
    caseEl.querySelectorAll("video.cover-vid").forEach(v => {
      const ph = v.closest(".ph") || v.parentElement; if (!ph || ph.querySelector(".cover-ctl")) return;
      let userPaused = false;
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "cover-ctl mono"; btn.textContent = T("pause");
      const sync = () => { btn.textContent = v.paused ? T("play") : T("pause"); btn.setAttribute("aria-pressed", String(v.paused)); };
      caseListen(btn, "click", e => { e.stopPropagation(); userPaused = !v.paused; userPaused ? v.pause() : v.play().catch(() => {}); });
      caseListen(v, "play", sync); caseListen(v, "pause", sync);
      ph.appendChild(btn); sync();
      const seen = ownObserver(new IntersectionObserver(([en]) => { if (!en.isIntersecting) v.pause(); else if (!userPaused) v.play().catch(() => {}); }, { threshold: .15 }));
      seen.observe(v);
    });
    if (window.V2Loops) { const lp = window.V2Loops.setup(caseEl, { reduced, signal: caseAbort.signal, labelPlay: T("play"), labelPause: T("pause") }); if (lp) caseCleanups.push(() => lp.destroy()); }
    // Word specimens (DMA "pixel", SCRV, Globo On): the big word and its entry split the block's own columns in whole
    // columns, so the entry starts on a column line whatever the block's width (was 4fr / 8fr, off the grid in 7-column blocks)
    const wordCol = d => {
      if (!d.getBoundingClientRect().width) return; // hidden (a closed sub-case): measured when it appears
      const gap = parseFloat(getComputedStyle(d).columnGap) || 16, cs = getComputedStyle(caseEl);
      const inner = caseEl.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), col = (inner - 11 * gap) / 12;
      const n = Math.max(1, Math.min(12, Math.round((d.getBoundingClientRect().width + gap) / (col + gap))));
      d.style.setProperty("--wc", n); d.style.setProperty("--ws", Math.max(1, Math.round(n / 3)));
    };
    // measured on render and whenever a block changes size (window resize, a sub-case or fold opening)
    const wordRO = ownObserver(new ResizeObserver(entries => {
      for (const { target } of entries) {
        wordCol(target);
        fitWord(target.querySelector(".word-big"));
      }
    }));
    caseEl.querySelectorAll(".word-def").forEach(d => { wordCol(d); wordRO.observe(d); });
    caseEl.querySelectorAll(".case-fold-btn").forEach(b => caseListen(b, "click", () => {
      const rest = b.previousElementSibling; if (!rest || !rest.classList.contains("case-fold")) return;
      rest.hidden = false; b.setAttribute("aria-expanded", "true"); b.remove();
      rest.querySelector("h2, .chap-h")?.setAttribute("tabindex", "-1"); rest.querySelector("h2, .chap-h")?.focus({ preventScroll: true });
      window.dispatchEvent(new Event("resize"));
    }));
    setupControlColors();
    caseEl.querySelectorAll("canvas[data-frames]").forEach(setupSpin);
    caseEl.querySelectorAll("canvas[data-tunnel]").forEach(setupTunnel);
    setupLogos(p);
    setupDisorder();

    if (window.CarbonoCase && caseEl.querySelector("[data-cb-block]")) caseCleanups.push(window.CarbonoCase.setup({ root: caseEl, data: S.carbono, L, reduced }));
    if (p.layout === "ramon") caseCleanups.push(window.RamonCase.setup({ root: caseEl, data: S.ramon, L, reduced }));
    setupScrub();
    setupLomo();
    // Flips and rooms are matched to the page in document order: the brand's own gallery first, then each case's
    const all = { gallery: [...(p.gallery || []), ...(p.cases || []).flatMap(c => c.gallery || [])] };
    if (all.gallery.length) { setupFlips(all); setupRooms(all); }
    if (p.cases) setupSubs(p);

    // Selected hero images respond to pointer movement with restrained depth.
    // Exclude artwork with existing interactions, motion, and CoreHi's approved behavior.
    if(!reduced && matchMedia("(hover:hover) and (pointer:fine)").matches){
      caseEl.querySelectorAll(".case-gallery .fig:not(.corehi-interactive):not(.popstar-invert):not(.cinema-finale)").forEach(figure=>{
        if(figure.closest(".flip, .rooms, .scrub, .mods, .jrow.stack-m"))return;
        const stage=figure.querySelector(".ph"), img=stage?.querySelector(":scope > img");
        if(!img || stage.querySelector("video, canvas, .vctl, .cover-flow"))return;
        // The whole piece moves (never the image inside its frame, which would crop it), at most 3px so it never reaches a neighbour.
        figure.classList.add("case-depth");
        figure.addEventListener("pointermove",e=>{
          const r=figure.getBoundingClientRect();
          stage.style.setProperty("--depth-x",(((e.clientX-r.left)/r.width-.5)*6).toFixed(2)+"px");
          stage.style.setProperty("--depth-y",(((e.clientY-r.top)/r.height-.5)*5).toFixed(2)+"px");
        },{passive:true});
        figure.addEventListener("pointerleave",()=>{
          stage.style.setProperty("--depth-x","0px");
          stage.style.setProperty("--depth-y","0px");
        });
      });
    }

    // CoreHi identity specimen: follow the pointer gently and toggle the original
    // light/dark artwork with a single click, no new assets or dependencies.
    caseEl.querySelectorAll(".corehi-interactive").forEach(figure => {
      const stage = figure.querySelector(".ph"), image = stage?.querySelector("img");
      if (!stage || !image) return;
      const light = "images/corehi/icon-light.jpg", dark = "images/corehi/icon-dark.jpg";
      let alternate = false;
      stage.setAttribute("role", "button");
      stage.setAttribute("tabindex", "0");
      stage.setAttribute("aria-label", L({ en: "Toggle CoreHi symbol light and dark", pt: "Trocar o símbolo CoreHi entre claro e escuro" }));
      stage.setAttribute("aria-pressed", "false");
      const hint = document.createElement("span");
      hint.className = "corehi-hint mono"; hint.setAttribute("aria-hidden", "true");
      hint.textContent = L({ en: "MOVE TO EXPLORE · CLICK TO SWITCH", pt: "MEXE PRA EXPLORAR · CLICA PRA TROCAR" });
      stage.appendChild(hint);
      const toggle = () => {
        alternate = !alternate;
        setSrc(image, alternate ? dark : light);
        stage.setAttribute("aria-pressed", String(alternate));
      };
      stage.addEventListener("click", toggle);
      stage.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
      });
      if (!reduced && matchMedia("(hover: hover) and (pointer: fine)").matches) {
        stage.addEventListener("pointermove", e => {
          const r = figure.getBoundingClientRect();
          stage.style.setProperty("--core-x", (((e.clientX-r.left)/r.width - .5)*6).toFixed(2)+"px");
          stage.style.setProperty("--core-y", (((e.clientY-r.top)/r.height - .5)*5).toFixed(2)+"px");
        }, {passive:true});
        stage.addEventListener("pointerleave", () => {
          stage.style.setProperty("--core-x","0px");
          stage.style.setProperty("--core-y","0px");
        });
      }
    });

    setupMotion(p);
    setupGloboWaves(p);
    setupCoverFlow();
    inkAlign(caseEl);
    fitWords();
  }

  // A big dictionary word stays on one line (Felipe, Oct 27 2026): the CSS size is the most it may take; if the
  // word (Didot on a Mac is wider than the fallback) runs past its column, the size shrinks until it fits.
  const fitWord = el => {
    if (!el?.clientWidth) return;
    el.style.fontSize = "";
    if (el.scrollWidth > el.clientWidth) el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * el.clientWidth / el.scrollWidth * .96 + "px";
  };
  const fitWords = () => caseEl.querySelectorAll(".word-big").forEach(fitWord);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fitWords);
  addEventListener("resize", fitWords);

  // Type tunnel (SCRV kinetic type, outline): the word in white outline, repeated in depth around one vanishing point,
  // flies slowly towards the viewer in an endless loop. Parallax: the pointer (or, on touch, the scroll) moves the
  // camera, so near layers slide much more than far ones. Scrolling also pushes the flight forward a little.
  // Only runs while on screen; reduced motion gets one still frame.
  function setupTunnel(cv) {
    const word = cv.dataset.tunnel, bg = cv.dataset.bg, ctx = cv.getContext("2d");
    const N = 14, MIN = .12, MAX = 6, LOOP = 1.6; // layers, smallest/largest scale, seconds per layer
    let W = 0, H = 0, dpr = 1, raf = 0, visible = false, t = 0, last = 0, push = 0, lastY = scrollY;
    let cx = 0, cy = 0, tx = 0, ty = 0, hover = false;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = cv.width = Math.round(cv.clientWidth * dpr); H = cv.height = Math.round(cv.clientHeight * dpr);
    };
    const draw = () => {
      if (!W) size();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      const F = H * .34;
      ctx.font = `700 ${F}px Figtree, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.lineJoin = "round"; ctx.strokeStyle = "#fff";
      // far to near
      const ph = (t / LOOP) % 1;
      for (let i = 0; i < N; i++) {
        const f = (i + ph) / N, s = MIN * (MAX / MIN) ** f;
        // fade in from the depth, fade out as it passes the viewer
        const a = Math.min(1, f / .12) * Math.min(1, (1 - f) / .2);
        if (a <= 0) continue;
        ctx.globalAlpha = a;
        ctx.filter = s > 2.2 ? `blur(${Math.min(4, (s - 2.2) * 1.4) * dpr}px)` : "none";
        ctx.setTransform(s, 0, 0, s, W / 2 - cx * W * .09 * s, H / 2 - cy * H * .09 * s);
        ctx.lineWidth = Math.max(dpr, F * .012 * s) / s;
        ctx.strokeText(word, 0, F * .04);
      }
      ctx.globalAlpha = 1; ctx.filter = "none";
    };
    const tick = now => {
      raf = 0;
      if (!cv.isConnected || !visible) return;
      const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      t += dt + push; push *= .9;
      if (!hover) { // on its own: a slow drift, plus the scroll position on touch screens
        const r = cv.getBoundingClientRect(), k = (r.top + r.height / 2) / innerHeight - .5;
        tx = Math.sin(now / 2600) * .35; ty = k * .9 + Math.cos(now / 3100) * .15;
      }
      cx += (tx - cx) * .06; cy += (ty - cy) * .06;
      draw();
      raf = requestAnimationFrame(tick);
    };
    const run = () => { if (!raf && !reduced) { last = 0; raf = requestAnimationFrame(tick); } };
    const start = () => { size(); draw(); cv.classList.add("on"); };
    (document.fonts ? document.fonts.load("700 100px Figtree").catch(() => {}) : Promise.resolve()).then(() => {
      if (!cv.isConnected) return;
      start();
      if ("IntersectionObserver" in window) ownObserver(new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; if (visible) run(); }), { rootMargin: "100px 0px" })).observe(cv);
      else { visible = true; run(); }
    });
    if (window.ResizeObserver) ownObserver(new ResizeObserver(() => { if (cv.clientWidth && Math.round(cv.clientWidth * dpr) !== W) { size(); draw(); } })).observe(cv);
    caseCleanups.push(() => cancelAnimationFrame(raf));
    cv.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const r = cv.getBoundingClientRect(); hover = true;
      tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2;
    });
    cv.addEventListener("pointerleave", () => { hover = false; });
    caseListen(window, "scroll", () => { if (visible) push = Math.min(.15, push + Math.abs(scrollY - lastY) / 4000); lastY = scrollY; }, { passive: true });
  }

  // 360° viewer: frames drawn on a canvas. Drag (mouse or touch) or arrow keys to turn; a flick keeps it spinning
  // and slows down. It turns slowly on its own until someone touches it, and only runs while on screen.
  function setupSpin(cv) {
    const count = +cv.dataset.count, pattern = cv.dataset.frames, ctx = cv.getContext("2d");
    const deg = cv.parentElement.querySelector(".spin-deg");
    const imgs = new Array(count);
    let pos = 0, vel = 0, touched = false, visible = false, raf = 0, last = -1;
    const src = i => pattern.replace("###", String(i + 1).padStart(3, "0"));
    const frame = () => ((Math.round(pos) % count) + count) % count;
    // Keep a small look-ahead around the current angle. Dragging changes priority.
    let pending = 0;
    const load = () => {
      if (!visible || !cv.isConnected) return;
      const radius = reduced ? 0 : Math.min(8, count - 1);
      for (let d = 0; d <= radius * 2 && pending < 4; d++) {
        const i = (frame() + (d % 2 ? (d + 1) / 2 : -d / 2) + count) % count;
        if (imgs[i]) continue;
        const im = imgs[i] = new Image();
        pending++;
        im.decoding = "async";
        im.onload = im.onerror = () => {
          pending--;
          if (!visible || !cv.isConnected) return;
          if (i === frame() || last < 0) { last = -1; draw(); }
          load();
        };
        im.src = src(i);
      }
    };
    const draw = () => {
      const i = frame();
      if (i === last) return;
      load();
      // nearest loaded frame while the rest arrive
      let k = i;
      for (let d = 0; d < count; d++) { const a = imgs[(i + d) % count], b = imgs[(i - d + count) % count];
        if (a && a.complete && a.naturalWidth) { k = (i + d) % count; break; } if (b && b.complete && b.naturalWidth) { k = (i - d + count) % count; break; } }
      const im = imgs[k];
      if (!im || !im.complete || !im.naturalWidth) return;
      ctx.drawImage(im, 0, 0, cv.width, cv.height);
      last = k === i ? i : -1;
      const a = Math.round(i * 360 / count);
      deg.textContent = a + "°"; cv.setAttribute("aria-valuenow", a); cv.setAttribute("aria-valuetext", a + "°");
    };
    const tick = () => {
      raf = 0;
      if (!cv.isConnected || !visible) return;
      if (!down) {
        if (Math.abs(vel) > .01) { pos += vel; vel *= .94; }
        else if (!touched && !reduced) pos += .22;
      }
      draw();
      if (!down && (Math.abs(vel) > .01 || (!touched && !reduced))) raf = requestAnimationFrame(tick);
    };
    const run = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const observer = "IntersectionObserver" in window ? ownObserver(new IntersectionObserver(es => es.forEach(e => {
      visible = e.isIntersecting;
      if (visible) { load(); run(); }
    }), { rootMargin: "300px 0px" })) : null;
    if (observer) observer.observe(cv); else { visible = true; load(); run(); }
    caseCleanups.push(() => cancelAnimationFrame(raf));

    let down = false, sx = 0, sp = 0, lx = 0, lt = 0;
    const perPx = () => count / cv.clientWidth; // one full turn per width dragged
    cv.addEventListener("pointerdown", e => {
      down = true; touched = true; vel = 0; sx = lx = e.clientX; sp = pos; lt = performance.now();
      cv.setPointerCapture(e.pointerId); cv.classList.add("grabbing"); run();
    });
    cv.addEventListener("pointermove", e => {
      if (!down) return;
      const now = performance.now();
      pos = sp - (e.clientX - sx) * perPx();
      vel = -(e.clientX - lx) * perPx() / Math.max(1, (now - lt) / 16.7);
      lx = e.clientX; lt = now; draw();
    });
    const up = () => { down = false; cv.classList.remove("grabbing"); run(); };
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    cv.addEventListener("keydown", e => {
      const step = { ArrowRight: 2, ArrowLeft: -2, ArrowUp: 2, ArrowDown: -2, PageUp: count / 8, PageDown: -count / 8 }[e.key];
      if (e.key === "Home") { pos = 0; } else if (step === undefined) return; else pos += step;
      e.preventDefault(); touched = true; vel = 0; draw();
    });
  }


  // Content motion: as a frame comes up from the bottom of the screen it rises a little and fades in, tied to the
  // scroll (it reverses going back up). Calm version since Dec 21 2026; the Nov 16 2026 one tilted back in 3D.
  // Images stay whole inside their frames (never scaled up or shifted). Set `motion: false` on a project to turn it off.
  // Only pieces near the screen are measured each frame (an IntersectionObserver keeps that list), so a long case with
  // 170 pieces costs the same per frame as a short one (Dec 21 2026 smoothness pass)
  let motionFigs = [], motionRaf = 0;
  const MOTION_CUSTOM = ".rv-camera, .rv-lockup, .rv-triptych, .rv-phone-figure, .rv-mockup, .dis-frame-stack, .dis-post";
  const motionNear = new Set();
  const motionIO = "IntersectionObserver" in window ? new IntersectionObserver(es => {
    es.forEach(en => { if (en.isIntersecting) motionNear.add(en.target); else { motionNear.delete(en.target); const ph = en.target.classList.contains("fig") ? en.target.querySelector(".ph") : en.target; if (ph) ph.style.willChange = ""; } });
    queueMotion();
  }, { rootMargin: "60px 0px" }) : null;
  const motion = () => {
    motionRaf = 0;
    const H = innerHeight, list = motionIO ? [...motionNear] : motionFigs, rs = list.map(f => f.getBoundingClientRect());
    // all reads first (above), then all writes, so the layout is measured once per frame
    list.forEach((f, i) => {
      const r = rs[i], ph = f.classList.contains("fig") ? f.querySelector(".ph") : f;
      if (!ph) return;
      // Calm entrance (Felipe, Dec 21 2026: "muito suave ... focar só no conteúdo"): 0 while the frame's top sits at the
      // bottom edge, 1 once it has climbed 20% of the screen, so a piece is still and sharp before the eye reaches it.
      // A short rise and a fade only: no tilt, turn or scale (the Nov 16 2026 version tilted 24° over 60% of the screen).
      const t = Math.min(1, Math.max(0, (H - r.top) / (H * .2))), e = 1 - (1 - t) ** 3, k = 1 - e;
      ph.style.willChange = k > .001 ? "transform,opacity" : "";
      ph.style.transform = k > .001 ? `translate3d(0,${(k * 24).toFixed(1)}px,0)` : "";
      ph.style.opacity = k > .001 ? (.6 + .4 * e).toFixed(3) : "";
    });
  };
  const queueMotion = () => { if (motionFigs.length && !motionRaf) motionRaf = requestAnimationFrame(motion); };
  addEventListener("scroll", queueMotion, { passive: true });
  addEventListener("resize", queueMotion);
  function setupMotion(p) {
    const on = !reduced && p.motion !== false;
    caseEl.classList.toggle("motion", on);
    // Ramón and DISORD/AIR build their own blocks: their pieces rise the same way (Felipe, Dec 5 2026: "sim"). Pieces that
    // already move with the pointer (DISORD/AIR's hand and 3D logo) and the boards behind "See the boards" stay as they are.
    motionFigs = on ? [...caseEl.querySelectorAll(`.case-gallery .fig, ${MOTION_CUSTOM}`)] : [];
    if (motionIO) { motionIO.disconnect(); motionNear.clear(); motionFigs.forEach(f => motionIO.observe(f)); }
    queueMotion();
  }


  // Scroll-played sequences: progress through the tall figure picks the frame
  let scrubEls = [], scrubRaf = 0;
  const scrub = () => {
    scrubRaf = 0;
    scrubEls.forEach(f => {
      const r = f.getBoundingClientRect(), stick = f.firstElementChild, imgs = f.querySelectorAll(".ph img");
      // 0 when the frame starts sticking, 1 when it lets go
      const prog = Math.min(1, Math.max(0, (parseFloat(getComputedStyle(stick).top) - r.top) / Math.max(1, r.height - stick.offsetHeight)));
      const k = Math.min(imgs.length - 1, Math.floor(prog * imgs.length));
      if (+f.dataset.k === k) { f.style.setProperty("--p", prog); return; }
      f.dataset.k = k;
      imgs.forEach((im, j) => im.classList.toggle("on", j === k));
      f.querySelector(".scrub-count").textContent = `${pad(k + 1)} / ${pad(imgs.length)}`;
      f.style.setProperty("--p", prog);
    });
  };
  const queueScrub = () => { if (scrubEls.length && !scrubRaf) scrubRaf = requestAnimationFrame(scrub); };
  addEventListener("scroll", queueScrub, { passive: true });
  addEventListener("resize", queueScrub);
  function setupScrub() { scrubEls = [...caseEl.querySelectorAll(".scrub")]; queueScrub(); }

  // Images settle from a slight zoom as they scroll into view (always visible, never hidden)
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -10% 0px" }) : null;
  // Lines (Nov 11 2026): each existing editorial border draws itself once, left to right, when it comes into view,
  // then the element gets its real border back, so every line ends up as the same crisp 1px rule.
  // Both edges' variables are always set on each element: custom properties inherit, and a row inside a ruled
  // list used to pick up the list's black top line on top of its own (the mixed greys and stubs Felipe saw).
  const ruleSelector = ".sub-list, .sub, .ab, .ab-row, .ab-end, .chap:not(.tr), .pair.ch, .trilho, .case-sheet, .case-meta, .case-stats, .roll-head, .word-entry, .swap-ba, .globo-palette, .case-neighbor, .case-episode-link, .rooms-tabs, .index, .index a, .services, .services li";
  let homeRules = [], caseRules = [], rulesRaf = 0;
  const RULE_MS = 950;
  // Reads every element's borders first, then writes, so the page's style is worked out once instead of once per line
  // (Dec 21 2026 smoothness pass; it was ~160 ms on a slow phone)
  const collectRules = root => {
    if (reduced) return [];
    const els = [...root.querySelectorAll(ruleSelector)].filter(el => !el.dataset.ruled);
    const reads = els.map(el => {
      const cs = getComputedStyle(el);
      return ["top", "bottom"].map(edge => {
        const width = cs.getPropertyValue(`border-${edge}-width`), color = cs.getPropertyValue(`border-${edge}-color`);
        const on = parseFloat(width) > 0 && cs.getPropertyValue(`border-${edge}-style`) !== "none" && color !== "transparent" && !color.endsWith(", 0)");
        return { edge, width, color, on };
      });
    });
    return els.flatMap((el, i) => {
      const edges = reads[i].filter(r => r.on).map(r => r.edge);
      if (!edges.length) return [];
      reads[i].forEach(({ edge, width, color, on }) => {
        el.style.setProperty(`--rule-${edge}-color`, on ? color : "transparent");
        el.style.setProperty(`--rule-${edge}-width`, on ? width : "0px");
        el.style.setProperty(`--rule-${edge}-progress`, "0%");
      });
      el.dataset.ruled = "1";
      el.classList.add("scroll-rule", ...edges.map(edge => `scroll-rule-${edge}`));
      return [{ el, edges, drawn: new Set() }];
    });
  };
  const settleRule = rule => {
    rule.done = true;
    setTimeout(() => {
      rule.el.classList.remove("scroll-rule", "scroll-rule-top", "scroll-rule-bottom");
      ["top", "bottom"].forEach(e => ["color", "width", "progress"].forEach(k => rule.el.style.removeProperty(`--rule-${e}-${k}`)));
    }, RULE_MS);
  };
  const updateRules = () => {
    rulesRaf = 0;
    const inCase = document.body.classList.contains("in-case");
    const rules = (inCase ? caseRules : homeRules).filter(r => !r.done);
    const line = innerHeight * .92;
    const measurements = rules.map(rule => ({ rule, rect: rule.el.getBoundingClientRect() }));
    measurements.forEach(({ rule, rect }) => {
      if (!rect.width && !rect.height) return;
      rule.edges.forEach(edge => {
        if (rule.drawn.has(edge)) return;
        const y = edge === "top" ? rect.top : rect.bottom;
        // Draw once the line is in the lower part of the screen, or already scrolled past
        if (y < line) { rule.drawn.add(edge); rule.el.style.setProperty(`--rule-${edge}-progress`, "100%"); }
      });
      if (rule.drawn.size === rule.edges.length) settleRule(rule);
    });
  };
  const queueRules = () => { if (!reduced && !rulesRaf) rulesRaf = requestAnimationFrame(updateRules); };
  addEventListener("scroll", queueRules, { passive: true });
  addEventListener("resize", queueRules);
  addEventListener("load", queueRules);
  document.addEventListener("load", queueRules, true);
  document.fonts?.ready.then(queueRules);
  const observe = () => {
    io?.disconnect();
    caseEl.querySelectorAll(".fig, .logos, .ltext, .chap, .case-sheet").forEach(f => io ? io.observe(f) : f.classList.add("in"));
    caseRules = collectRules(caseEl);
    queueRules();
  };

  // Films play muted while on screen and pause when they leave. Every film has Play/Pause and Sound;
  // sound is one film at a time. Pausing by hand keeps it paused until the visitor plays it again.
  // Live embeds: scale the desktop-size frame to the width of its box
  function setupVideos() {
    // Posters can download even with preload=none. Keep closed chapters idle.
    const revealPoster = v => { v.poster = v.dataset.poster; delete v.dataset.poster; };
    const posters = caseEl.querySelectorAll("video[data-poster]");
    if (posters.length && "IntersectionObserver" in window) {
      const near = ownObserver(new IntersectionObserver(entries => {
        for (const e of entries) if (e.isIntersecting) {
          near.unobserve(e.target);
          revealPoster(e.target);
        }
      }, { rootMargin: "600px 0px" }));
      posters.forEach(v => near.observe(v));
    } else posters.forEach(revealPoster);
    const vids = [...caseEl.querySelectorAll("video:not(.cover-vid)")];
    if (!vids.length) return;
    const setSound = (v, on) => {
      v.muted = !on;
      const b = v.parentElement.querySelector(".sound");
      b.textContent = T(on ? "soundOn" : "soundOff"); b.setAttribute("aria-pressed", String(on));
    };
    const vio = "IntersectionObserver" in window && !reduced ? new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting && e.intersectionRatio >= .4) { if (!v.dataset.held) v.play().catch(() => {}); } else if (fsEl() !== v) v.pause();
    }), { threshold: .4 }) : null;
    ownObserver(vio);
    vids.forEach(v => {
      const pp = v.parentElement.querySelector(".playpause");
      const sync = () => { pp.textContent = T(v.paused ? "play" : "pause"); pp.setAttribute("aria-label", `${T(v.paused ? "play" : "pause")} — ${v.getAttribute("aria-label")}`); };
      v.addEventListener("play", sync); v.addEventListener("pause", sync); sync();
      const toggle = () => {
        if (v.paused) { delete v.dataset.held; v.play().catch(() => {}); }
        else { v.dataset.held = "1"; v.pause(); }
      };
      v.addEventListener("click", toggle);
      pp.addEventListener("click", toggle);
      v.parentElement.querySelector(".sound").addEventListener("click", () => {
        const turnOn = v.muted;
        vids.forEach(o => setSound(o, false));
        if (turnOn) { setSound(v, true); delete v.dataset.held; v.play().catch(() => {}); }
      });
      // Full screen: plays with sound and the browser's own controls; back on the page it returns to how it was
      v.parentElement.querySelector(".fsbtn").addEventListener("click", () => {
        v.dataset.fsSound = v.muted ? "" : "1";
        vids.forEach(o => { if (o !== v) setSound(o, false); });
        setSound(v, true); delete v.dataset.held; v.play().catch(() => {});
        if (v.requestFullscreen) v.requestFullscreen().catch(() => {});
        else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
        else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); // iPhone
      });
      const leave = () => { v.controls = false; if (!v.dataset.fsSound) setSound(v, false); };
      v.addEventListener("webkitendfullscreen", leave);
      v.addEventListener("fullscreenchange", () => { if (fsEl() === v) v.controls = true; else leave(); });
      v.addEventListener("webkitfullscreenchange", () => { if (fsEl() === v) v.controls = true; else leave(); });
      // `offset`: start this loop that many seconds in, so films side by side never run in step
      if (v.dataset.offset) {
        const seek = () => { if (v.dataset.offsetDone || !(v.duration > 0)) return; v.dataset.offsetDone = "1"; v.currentTime = +v.dataset.offset % v.duration; };
        v.addEventListener("loadedmetadata", seek); v.addEventListener("playing", seek); seek();
      }
      if (vio) vio.observe(v);
    });
  }
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;

  // Blue cut between pages, same language as the intro
  let cutTimers = [];
  const cancelCut = () => {
    cutTimers.forEach(clearTimeout);
    cutTimers = [];
    wipe.classList.remove("on");
  };
  const cutTo = fn => {
    if (reduced) { fn(); return; }
    wipe.classList.add("on");
    cutTimers.push(setTimeout(fn, 160), setTimeout(() => wipe.classList.remove("on"), 340));
  };

  let openIdx = -1;
  const openCase = (i, animate = true) => {
    pauseCards();
    const go = () => {
      openIdx = i;
      renderCase(i);
      document.body.classList.add("in-case");
      syncSkipLink(true);
      scrollTo({ top: 0, behavior: "instant" }); lenisSync();
      caseEl.querySelector(".case-title, .cb-brand").focus({ preventScroll: true });
    };
    if (grown) { grown = false; go(); return; }
    animate ? cutTo(go) : go();
  };
  const closeCase = target => cutTo(() => {
    clearCase();
    document.body.classList.remove("in-case");
    syncSkipLink(false);
    fit();
    caseEl.innerHTML = ""; syncPageMeta(null);
    applyTheme(null);
    // Back to the list (browser back or Work): land on the row of the project just left, its title flashing in that
    // project's colour (Felipe, Oct 30 2026); any other target (#about…) goes where it says
    const row = (!target || target === "work") && openIdx >= 0 ? index.querySelector(`a[data-i="${openIdx}"]`) : null;
    const i0 = openIdx;
    openIdx = -1;
    if (row && row.offsetParent) {
      row.scrollIntoView({ behavior: "instant", block: "center" }); lenisSync();
      row.focus({ preventScroll: true });
      if (!reduced) {
        row.style.setProperty("--flash", accentOf(S.projects[+row.dataset.i]));
        row.classList.remove("back-here"); void row.offsetWidth; row.classList.add("back-here");
        setTimeout(() => row.classList.remove("back-here"), 1800);
      }
      return;
    }
    // Grid view: land on the card of the project just left
    const card = (!target || target === "work") && i0 >= 0 ? grid.querySelector(`.card[data-i="${i0}"]`) : null;
    if (card && card.offsetParent) { card.scrollIntoView({ behavior: "instant", block: "center" }); lenisSync(); card.focus({ preventScroll: true }); return; }
    // An agency page: land on its column (or row) in the agency section
    const agRow = (!target || target === "work") && i0 >= 0 && S.projects[i0].agency ? [...document.querySelectorAll(`#agencies a[href="${href(S.projects[i0])}"]`)].find(a => a.offsetParent) : null;
    if (agRow) { agRow.scrollIntoView({ behavior: "instant", block: "center" }); lenisSync(); agRow.focus({ preventScroll: true }); return; }
    ($(target) || $("work")).scrollIntoView({ behavior: "instant" }); lenisSync();
  });
  const route = () => {
    cancelCut();
    const i = projectFromLocation();
    // Same brand page, another of its cases (or back to its list): no page change
    if (i >= 0 && i === openIdx && document.body.classList.contains("in-case") && S.projects[i].cases) {
      syncSub();
      syncMusic();
      return;
    }
    if (i >= 0) openCase(i);
    else if (document.body.classList.contains("in-case")) closeCase(location.hash.slice(1));
    else { const target = $(location.hash.slice(1)); target?.scrollIntoView({ behavior: "instant" }); lenisSync(); }
    capQueue(); syncMusic();
  };
  const navigate = url => { history.pushState(null, "", url); route(); };
  // Phones show the first four facts of a project sheet; "+ Full sheet" opens the rest (Felipe, Dec 21 2026: more room)
  document.addEventListener("click", e => { const b = e.target.closest(".meta-more"); if (!b) return;
    const dl = b.previousElementSibling, on = !dl.classList.contains("all"); dl.classList.toggle("all", on); b.setAttribute("aria-expanded", String(on)); });
  // Everything that opens over the site closes with a ✕ at the top right and with Esc (Felipe, Dec 5 2026). On a project
  // page the ✕ (.c-x) and Esc go back to the work list, landing on the project's row; a dialog, the full-screen film,
  // the music panel or an open brand case close first, one per key press.
  const closeX = $("case-x");
  if (closeX) closeX.addEventListener("click", e => { e.preventDefault(); navigate("/#work"); });
  addEventListener("keydown", e => {
    if (e.key !== "Escape" || e.defaultPrevented || !document.body.classList.contains("in-case")) return;
    if (fsEl() || document.querySelector("dialog[open]") || !music.hidden || document.body.classList.contains("sub-layer")) return;
    e.preventDefault(); navigate("/#work");
  });
  // ← → on the keyboard step to the previous / next project (inside a brand page: the previous / next case), one more way
  // to move through the work (Felipe, Dec 21 2026: "cada um tem seu jeito de navegar"). Rolls, viewers and dialogs that
  // use the arrows themselves keep them (they stop the key first); typing in a field never moves.
  addEventListener("keydown", e => {
    if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (!document.body.classList.contains("in-case") || fsEl() || document.querySelector("dialog[open]")) return;
    if (e.target.closest && e.target.closest("input,textarea,select,[contenteditable],[role=slider],video,.roll,.rooms,.spin")) return;
    const side = e.key === "ArrowLeft" ? "previous" : "next";
    const btn = document.body.classList.contains("sub-layer")
      ? document.querySelector(`.sub.open .case-neighbors.sl-end .${side}`)
      : document.querySelector(`#case .case-neighbors:not(.sl-end) .${side}`);
    if (btn) { e.preventDefault(); btn.click(); }
  });
  addEventListener("popstate", route);
  addEventListener("hashchange", route);
  // Real project URLs work without JavaScript and share the project's own preview.
  // Unmodified clicks stay in the document so the soundtrack keeps playing.
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute("download")) return;
    const url = new URL(a.href);
    if (url.origin !== location.origin) return;
    const project = S.projects.some(p => url.pathname === href(p));
    const home = ["#top", "#selected", "#work", "#agencies", "#about", "#contact"].includes(url.hash);
    if (!project && !home) return;
    e.preventDefault(); navigate(project ? url.pathname + url.hash : "/" + url.hash);
  });

  // ---------- Work list motion (chosen by Felipe, Oct 2026) ----------
  // Cascade (titles rise from behind a mask, one after another), hover (title slides, number and tags follow;
  // the blue bar itself appears flat, with no animation), open (the row's bar grows to fill the screen while
  // turning into the project's background colour). Reduced motion turns them all off.
  const fxOn = !reduced;
  if (fxOn) works.classList.add("fx-cascade", "fx-hover", "fx-open");

  // 1. Cascade: runs once the list comes into view
  const rows = [...index.children];
  rows.forEach((li, i) => li.style.setProperty("--i", i));
  if ("IntersectionObserver" in window && fxOn) {
    const cio = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { index.classList.add("in"); cio.disconnect(); } }, { threshold: .12 });
    cio.observe(index);
  } else index.classList.add("in");
  // Running caption under the work list (Felipe, Nov 1 2026, from the minimal-sites research): while the list is on screen a
  // thin mono line at the foot shows where the visitor is: "(03) / 16 · Title" and type · year. It follows the hovered row,
  // else the row nearest the middle of the screen (phones), and takes the place of the bottom corners while it shows.
  const cap = document.createElement("div");
  cap.className = "list-cap mono"; cap.setAttribute("aria-hidden", "true");
  cap.innerHTML = `<span class="lc-l"></span><span class="lc-r"></span>`;
  document.body.append(cap);
  let capHover = null, capRaf = 0, capI = -1;
  const capSet = a => {
    const i = +a.dataset.i; if (i === capI) return; capI = i;
    const p = S.projects[i];
    cap.firstChild.textContent = `(${String(i + 1).padStart(2, "0")}) / ${WORK.length} · ${L(p.title)}`;
    cap.lastChild.textContent = [S.types && p.type && S.types[p.type] ? L(S.types[p.type]) : "", p.year || ""].filter(Boolean).join(" · ");
  };
  const capCheck = () => {
    capRaf = 0;
    const r = index.getBoundingClientRect(), mid = innerHeight / 2;
    const on = !works.classList.contains("as-grid") && !document.body.classList.contains("in-case") && r.top < innerHeight * .7 && r.bottom > innerHeight * .4;
    cap.classList.toggle("on", on); document.body.classList.toggle("cap-on", on);
    if (!on) return;
    if (capHover) return capSet(capHover);
    let best = null, d = 1e9;
    index.querySelectorAll("li:not([hidden]) a").forEach(a => { const b = a.getBoundingClientRect(), dd = Math.abs(b.top + b.height / 2 - mid); if (dd < d) { d = dd; best = a; } });
    if (best) capSet(best);
    else {
      cap.classList.remove("on");
      document.body.classList.remove("cap-on");
    }
  };
  const capQueue = () => { if (!capRaf) capRaf = requestAnimationFrame(capCheck); };
  addEventListener("scroll", capQueue, { passive: true }); addEventListener("resize", capQueue);
  index.addEventListener("pointerover", e => { const a = e.target.closest("a"); if (a && e.pointerType === "mouse") { capHover = a; capQueue(); } });
  index.addEventListener("pointerleave", () => { capHover = null; capQueue(); });
  index.addEventListener("focusin", e => { const a = e.target.closest("a"); if (a) { capHover = a; capQueue(); } });
  index.addEventListener("focusout", () => { capHover = null; capQueue(); });
  addEventListener("hashchange", () => setTimeout(capQueue, 50));
  capQueue();

  homeRules = collectRules(document.querySelector("main"));
  queueRules();

  // 3. Open: a blue panel grows from the clicked row to the whole screen, turning into the project's
  // background colour as it grows; the page renders underneath and the panel fades away
  let grown = false, growing = false;
  const grow = (from, i) => {
    if (growing) return;
    growing = true;
    const p = S.projects[i], r = from.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    const veil = document.createElement("div");
    veil.className = "veil";
    document.body.append(veil);
    const ease = "cubic-bezier(.7,0,.2,1)";
    const clip = `inset(${Math.max(0, r.top)}px ${Math.max(0, W - r.right)}px ${Math.max(0, H - r.bottom)}px ${Math.max(0, r.left)}px)`;
    const bg = (p.theme && p.theme.bg) || "#fff";
    const a = veil.animate([{ clipPath: clip, background: getComputedStyle(veil).backgroundColor }, { clipPath: "inset(0px 0px 0px 0px)", background: bg }], { duration: 450, easing: ease, fill: "forwards" });
    a.finished
      .then(() => {
        grown = true;
        navigate(href(p));
        return veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, delay: 40, easing: "ease-out", fill: "forwards" }).finished;
      })
      .catch(() => {})
      .finally(() => { veil.remove(); growing = false; grown = false; });
  };
  // 3b. Grid open (Felipe, Nov 16 2026, after Motto): the clicked card's picture lifts out of the grid and grows to fill
  // the screen on an expo curve; the case renders underneath and the picture fades away. Mid-hover it carries the loop's
  // current frame, so the motion never jumps back to the still. Logofolio's mosaic (no picture) grows its panel instead.
  const growCard = (card, i) => {
    if (growing) return;
    const ph = card.querySelector(".ph"), v = ph.querySelector("video.card-film"), still = ph.querySelector(":scope > img");
    if (!still) { grow(ph, i); return; }
    growing = true;
    const p = S.projects[i], r = ph.getBoundingClientRect();
    const layer = document.createElement("div");
    layer.className = "card-grow";
    layer.style.background = (p.theme && p.theme.bg) || "#fff";
    let media;
    if (card.classList.contains("moving") && v && v.readyState >= 2 && v.videoWidth) {
      media = document.createElement("canvas");
      media.width = v.videoWidth; media.height = v.videoHeight;
      try { media.getContext("2d").drawImage(v, 0, 0); } catch { media = null; }
    }
    if (!media) { media = new Image(); media.src = still.currentSrc || still.src; media.alt = ""; }
    layer.append(media);
    document.body.append(layer);
    const box = (x, y, w, h) => ({ left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
    const a = layer.animate([box(r.left, r.top, r.width, r.height), box(0, 0, innerWidth, innerHeight)],
      { duration: 600, easing: "cubic-bezier(.87,0,.13,1)", fill: "forwards" });
    a.finished
      .then(() => {
        grown = true;
        navigate(href(p));
        return layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, delay: 40, easing: "ease-out", fill: "forwards" }).finished;
      })
      .catch(() => {})
      .finally(() => { layer.remove(); growing = false; grown = false; });
  };
  const zoomColumn = (card, i) => {
    if (growing) return;
    growing = true;
    const p = S.projects[i], r = card.getBoundingClientRect(), top = Math.max(r.top, 0);
    const layer = document.createElement("div"), copy = card.cloneNode(true);
    layer.className = "ag-zoom";
    copy.querySelectorAll("img").forEach(img => img.loading = "eager");
    Object.assign(copy.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px",
      transformOrigin: `0 ${top - r.top}px` });
    layer.append(copy);
    document.body.append(layer);
    layer.animate([{ backgroundColor: "rgba(255,255,255,0)" }, { backgroundColor: "#fff" }], { duration: 350, easing: "ease-out", fill: "forwards" });
    copy.animate([{ transform: "none" }, { transform: `translate(${-r.left}px, ${-top}px) scale(${innerWidth / r.width})` }],
      { duration: 700, easing: "cubic-bezier(.87,0,.13,1)", fill: "forwards" }).finished
      .then(() => {
        grown = true;
        navigate(href(p));
        return layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 40, easing: "ease-out", fill: "forwards" }).finished;
      })
      .catch(() => {})
      .finally(() => { layer.remove(); growing = false; grown = false; });
  };
  $("agencies-cols")?.addEventListener("click", e => {
    if (!fxOn || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    const card = e.target.closest(".ag-card");
    if (!card) return;
    const i = S.projects.findIndex(p => card.getAttribute("href") === href(p));
    if (i < 0) return;
    e.preventDefault();
    zoomColumn(card, i);
  });
  works.addEventListener("click", e => {
    if (!fxOn || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    const a = e.target.closest(".index a"), card = !a && e.target.closest(".grid .card");
    const link = a || card;
    if (!link) return;
    const i = S.projects.findIndex(p => link.getAttribute("href") === href(p));
    if (i < 0) return;
    e.preventDefault();
    a ? grow(a, i) : growCard(card, i);
  });


  // ---------- Cursor: a blue ball that drags a thick, flat trail ----------
  // A chain of points, each easing toward the one ahead, drawn as one solid band as wide as the ball.
  // It stretches behind fast moves and pulls back into the ball when the mouse stops.
  // Mouse and trackpad only; touch screens and reduced motion keep the normal pointer.
  // One size everywhere, 11px with a trail as wide (Felipe, Oct 29 2026: the 18px ball covered words, and shrinking to a
  // dot over text felt jumpy, so it stays in between and never changes on hover). On blue (the close-up, the part of a logo tile the flood has covered, or the open part of a
  // home row's bar) it turns white. The trail is always drawn in the ball's own colour, read from the ball,
  // so it also follows a project's accent colour.
  const ball = document.createElement("div"), trail = document.createElement("canvas"), tag = document.createElement("span");
  const icoSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icoSvg.setAttribute("class", "ball-ico"); icoSvg.setAttribute("viewBox", "0 0 20 20"); icoSvg.setAttribute("aria-hidden", "true");
  const cursorOn = matchMedia("(hover: hover) and (pointer: fine)").matches && !reduced;
  let onBlue = false;
  // The dot and its trail live in one layer, so any blend (Ramón's inverted cursor) treats them as one shape: they are
  // ALWAYS the same colour (Felipe, Nov 16 2026), never a hollow dot where the two overlap
  const cursorLayer = document.createElement("span"); cursorLayer.className = "cursor-layer"; cursorLayer.setAttribute("aria-hidden", "true");
  // `light`: the host's own background is dark (the blue logo close-up), so the ball turns white there. The Concepts & KVs
  // view is white by default: a white ball there vanished (Felipe, Dec 5 2026), so a dialog is read for its real colour.
  const darkBg = el => { const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g); if (!m || (m[3] !== undefined && +m[3] < .5)) return false;
    const [r, g, b] = m.map(Number); return .2126 * r + .7152 * g + .0722 * b < 140; };
  const cursorTo = (host, light = host !== document.body && darkBg(host)) => { if (cursorOn) { cursorLayer.append(trail, ball, icoSvg); host.append(cursorLayer, tag); onBlue = light; } };
  if (cursorOn) {
    ball.className = "ball"; trail.className = "trail"; tag.className = "ball-tag mono";
    ball.setAttribute("aria-hidden", "true"); trail.setAttribute("aria-hidden", "true"); tag.setAttribute("aria-hidden", "true");
    tag.textContent = T("viewProject");
    // Action icons (Felipe, Dec 22 2026): over something clickable that does more than open a page, the ball turns into a
    // small line symbol for what the click does. ◐ switches the look (Ramón's logo, CoreHi light/dark, colour swatches),
    // outward arrows open bigger / full screen, inward arrows shrink back, play/pause on films, → / ← step to the next
    // still, ↗ leaves the site, ↔ drag, a speaker turns the film's sound on / off (Felipe: "adicione um de LIGAR SOM"). The trail folds away while a symbol shows. First match wins.
    const ICO = {
      invert: '<circle cx="10" cy="10" r="7"/><path d="M9.75 3a7 7 0 0 0 0 14z" class="fill"/>',
      expand: '<path d="M12 3h5v5M17 3l-6 6M8 17H3v-5M3 17l6-6"/>',
      shrink: '<path d="M16 9h-5V4M11 9l6-6M4 11h5v5M9 11l-6 6"/>',
      play: '<path d="M6 4l10 6-10 6z"/>',
      pause: '<path d="M7 4v12M13 4v12"/>',
      next: '<path d="M3 10h14M12 5l5 5-5 5"/>',
      prev: '<path d="M17 10H3M8 5l-5 5 5 5"/>',
      external: '<path d="M5 15 15 5M7 5h8v8"/>',
      drag: '<path d="M2 10h16M6 6l-4 4 4 4M14 6l4 4-4 4"/>',
      soundOn: '<path d="M3 8h3l4-4v12l-4-4H3z"/><path d="M13 7a4 4 0 0 1 0 6M15 5a7 7 0 0 1 0 10"/>',
      soundOff: '<path d="M3 8h3l4-4v12l-4-4H3z"/><path d="M13 8l4 4M17 8l-4 4"/>'
    };
    // Pixel-sharp (Felipe, Dec 22 2026: "pixel perfect, sharp, no shadow"): drawn 1:1 on a 20px grid with whole-number
    // coordinates, its own element placed on whole pixels (never inside the ball, whose centre sits on a half pixel), no
    // scale or filter. The 0.25px nudge puts every 1.5px line edge on a device pixel on 2x screens.
    const placeIco = () => { icoSvg.style.translate = `${Math.round(ptr.x)}px ${Math.round(ptr.y)}px`; };
    const iconFor = (t, x) => {
      if (!t.closest) return "";
      if (t.closest("[data-rv-invert], .corehi-interactive .ph, .go-bar, [data-cb-colour]")) return "invert";
      const snd = t.closest(".vctl .sound"); if (snd) return snd.getAttribute("aria-pressed") === "true" ? "soundOff" : "soundOn";
      const pp = t.closest(".vctl .playpause"); if (pp) { const pv = pp.closest(".fig")?.querySelector("video"); return pv && !pv.paused ? "pause" : "play"; }
      if (t.closest(".vctl .fsbtn")) return "expand";
      if (t.closest(".ag-view .lv-mark")) return x < innerWidth / 3 ? "prev" : "next";
      if (t.closest(".lv-mark")) return "shrink";
      if (t.closest(".logo, .piece-tile, [data-rv-photo], [data-rv-board]")) return "expand";
      // Case cover films keep the plain ball and trail, no play/pause (Felipe, Dec 23 2026)
      const v = t.closest(".fig video"); if (v && !v.closest(".v3-hero")) return v.paused ? "play" : "pause";
      if (t.closest(".cover-play:not(.playing)")) return "play";
      const room = t.closest(".rooms-stage .ph"); if (room) { const r = room.getBoundingClientRect(); return x - r.left < r.width / 3 ? "prev" : "next"; }
      if (t.closest(".flip .fig .ph, .cover-cycle")) return "next";
      if (t.closest(".fig-link")) return "external";
      if (t.closest(".spin canvas, .roll-track")) return "drag";
      return "";
    };
    let icoNow = "";
    // Over a film button the symbol would sit on the button's own lettering: a crisp knockout in the button's colour
    // (no blur) clears the letters right under it, and the symbol takes the button's lettering colour
    let icoBtn = null;
    const knock = t => { const b = t.closest && t.closest(".vctl button"); if (b === icoBtn) return; icoBtn = b;
      cursorLayer.classList.toggle("on-btn", !!b); if (b) { const cs = getComputedStyle(b); icoSvg.style.setProperty("--ko", cs.backgroundColor); icoSvg.style.setProperty("--kc", cs.color); } };
    const setIcon = name => { if (name === icoNow) return; icoNow = name; if (name) icoSvg.innerHTML = `<g class="ko">${ICO[name]}</g>${ICO[name]}`;
      ball.classList.toggle("ico", !!name); cursorLayer.classList.toggle("ico", !!name); };
    document.documentElement.classList.add("has-ball");
    cursorTo(document.body);
    const ctx = trail.getContext("2d"), N = 40, EASE = .72, W = 11;
    const ptr = { x: -100, y: -100 }, chain = Array.from({ length: N }, () => ({ x: -100, y: -100 }));
    let raf = 0, dpr = 1, tiles = [], hover = null;
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); trail.width = innerWidth * dpr; trail.height = innerHeight * dpr; };
    size(); addEventListener("resize", size);
    // The flooded part of a logo tile, from its --f (0 bare to 1 full, mid-transition too); null when bare
    const flood = tile => {
      const f = Math.min(1, parseFloat(getComputedStyle(tile).getPropertyValue("--f")) || 0);
      if (f <= 0 || !tile.isConnected) return null;
      const r = tile.getBoundingClientRect();
      return { x: r.left, y: r.bottom - r.height * f, w: r.width, h: r.height * f, done: f === 1 };
    };
    // The black About (Felipe, Oct 29 2026) + contact (Oct 29 2026 audit) at the end of the home; null while a project is open
    const aboutEl = $("about"), contactEl = $("contact"), bandEl = $("case-band");
    const dark = () => {
      if (!aboutEl.offsetParent) return null;
      const t = aboutEl.getBoundingClientRect().top;
      return { x: 0, y: t, w: innerWidth, h: contactEl.getBoundingClientRect().bottom - t, done: true };
    };
    const draw = () => {
      let moving = false;
      chain.forEach((p, i) => {
        const t = i ? chain[i - 1] : ptr;
        p.x += (t.x - p.x) * EASE; p.y += (t.y - p.y) * EASE;
        if (Math.abs(t.x - p.x) + Math.abs(t.y - p.y) > .3) moving = true;
      });
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.lineCap = ctx.lineJoin = "round"; ctx.lineWidth = W;
      const floods = tiles.map(flood), hf = floods[tiles.indexOf(hover)];
      tiles = tiles.filter((t, i) => t === hover || floods[i]);
      const zones = onBlue ? [{ x: 0, y: 0, w: innerWidth, h: innerHeight, done: true }] : [...floods.filter(Boolean), dark()].filter(Boolean);
      // Over the light header band that slides down while reading the black About, the ball turns back to black
      // (Felipe, Dec 23 2026: "quando ela vai para cima do menu, ela continua branca. Ela precisa ficar preta")
      const cb = bandEl && bandEl.getBoundingClientRect(), onBand = cb && cb.bottom > 0 && ptr.y <= cb.bottom && !darkBg(bandEl);
      ball.classList.toggle("white", !onBand && zones.some(z => ptr.x >= z.x && ptr.x <= z.x + z.w && ptr.y >= z.y && ptr.y <= z.y + z.h));
      ctx.strokeStyle = tag.style.background = icoSvg.style.color = getComputedStyle(ball).color;
      ctx.beginPath(); ctx.moveTo(ptr.x, ptr.y);
      chain.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.stroke();
      // Keep drawing while a flood is still moving, even when the mouse is still
      const settling = !onBlue && (zones.some(z => !z.done) || !!hover && !(hf && hf.done));
      raf = moving || settling ? requestAnimationFrame(draw) : 0;
    };
    addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      if (!ball.classList.contains("on")) chain.forEach(p => { p.x = e.clientX; p.y = e.clientY; });
      ptr.x = e.clientX; ptr.y = e.clientY;
      ball.style.translate = tag.style.translate = `${ptr.x}px ${ptr.y}px`; placeIco();
      ball.classList.add("on");
      hover = onBlue ? null : e.target.closest(".logo");
      // Over a film roll or a 360° viewer the ball keeps its 11px and the chip beside it reads "← Drag →" (Felipe, Nov 1 2026:
      // the 92px drag circle goes, same pattern as "View"); on a 360° viewer the ball and chip take the project's accent
      const spin = !onBlue && !!e.target.closest(".spin canvas");
      const drag = spin || !onBlue && !!e.target.closest(".roll-track");
      ball.classList.toggle("drag", drag);
      ball.classList.toggle("accent", spin);
      // Over a row of the work list a small "view" label rides beside the ball; the ball itself keeps its size (Felipe, Oct 29 2026)
      // Over a brand's case row the chip reads "View" to open it, "Close" once it is open
      const sub = !onBlue && e.target.closest(".sub-open"), subOpen = sub && sub.closest(".sub.open");
      const label = drag ? T("drag") : subOpen ? T("close") : T("viewProject");
      setIcon(iconFor(e.target, e.clientX)); knock(e.target);
      if (tag.textContent !== label) tag.textContent = label;
      tag.classList.toggle("on", drag || !!sub || !onBlue && !!e.target.closest(".index a, .piece-tile"));
      if (hover && tiles[0] !== hover) tiles = [hover, ...tiles.filter(t => t !== hover)];
      if (!raf) raf = requestAnimationFrame(draw);
    }, { passive: true });
    // Scrolling under a still mouse can carry the ball onto the black About, so recheck its colour
    addEventListener("scroll", () => { if (ball.classList.contains("on") && !raf) raf = requestAnimationFrame(draw); }, { passive: true });
    document.addEventListener("pointerleave", () => { ball.classList.remove("on"); tag.classList.remove("on"); ctx.clearRect(0, 0, innerWidth, innerHeight); });
    addEventListener("click", e => { if (ball.classList.contains("on")) requestAnimationFrame(() => setIcon(iconFor(e.target, e.clientX))); }, true);
    addEventListener("pointerdown", () => ball.classList.add("press"));
    addEventListener("pointerup", () => ball.classList.remove("press"));
  }

  // ---------- Suggested music (Felipe, Oct 27 2026) ----------
  // "Soundtrack" in the corner menu drops down a small Spotify player with the song suggested for the page in view
  // (the project's `track`, or homeTrack on the home). Spotify loads only once it is opened. It keeps playing while
  // browsing, even closed: on another project it offers that project's song instead of cutting the one playing.
  const musicBtn = $("music-btn"), music = $("music"), musicFrame = $("music-frame"), musicSwap = $("music-swap");
  let loaded = null, spotifyAPI = null, spotifyController = null, spotifyReady = false, playRequested = false;
  // The track in the player (`mountedId`) can differ from the one picked (`loaded`) while Spotify is still loading;
  // `mounts` numbers each player so a late callback from an older one is ignored.
  let mountedId = null, mounts = 0;
  // On a brand page the open case's own song comes first (Cinema Especial, PopStar, Tela Quente), then the brand's
  const openCaseOf = p => { const s = currentFragment(); return s && (p.cases || []).find(c => !c.soon && caseSlug(c) === s) || null; };
  const suggested = () => { const i = projectFromLocation(); if (i < 0) return S.homeTrack;
    const p = S.projects[i], c = openCaseOf(p); return (c && c.track) || p.track || S.homeTrack; };
  const songOf = t => `${t.name} — ${t.by}`;
  const playNote = $("music-play-note");
  const setPlayNote = (message = "") => { if (playNote) playNote.textContent = message; };
  const uriOf = t => `spotify:track:${t.id}`;
  const mountSpotify = () => {
    if (!spotifyAPI || !loaded) return;
    const mount = ++mounts;
    spotifyReady = false;
    spotifyController = null;
    mountedId = loaded.id;
    musicFrame.innerHTML = '<div class="spotify-embed-mount"></div>';
    spotifyAPI.createController(musicFrame.firstElementChild, { uri: uriOf(loaded), width: "100%", height: 80 }, controller => {
      if (mount !== mounts) return;
      spotifyController = controller;
      controller.addListener("ready", () => {
        if (mount !== mounts) return;
        spotifyReady = true;
        // A track picked while the player was loading: load it before playing
        if (loaded.id !== mountedId) { controller.loadEntity(uriOf(loaded)); mountedId = loaded.id; }
        if (playRequested) {
          playRequested = false;
          controller.play();
          setPlayNote(L({ en: "If audio does not start, your browser may require Play inside Spotify.", pt: "Se o som não começar, talvez o navegador peça o play no próprio Spotify." }));
        }
      });
      controller.addListener("playback_started", () => { if (mount === mounts) setPlayNote(""); });
    });
  };
  // Spotify's official iFrame API enables click-to-play, subject to browser playback policies.
  window.onSpotifyIframeApiReady = api => { spotifyAPI = api; mountSpotify(); };
  const ensureSpotifyAPI = () => {
    if (spotifyAPI || document.getElementById("spotify-iframe-api")) return;
    const script = document.createElement("script");
    script.id = "spotify-iframe-api";
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    document.body.appendChild(script);
  };
  const loadSong = (t, play = false) => {
    if (!t) return;
    loaded = t;
    // Preserve the playback request until the Spotify controller is ready.
    // Only the official player can determine whether a browser permits autoplay.
    playRequested = play;
    if (spotifyController && spotifyReady) {
      if (mountedId !== t.id) { spotifyController.loadEntity(uriOf(t)); mountedId = t.id; }
      if (play) {
        spotifyController.play();
        playRequested = false;
        setPlayNote(L({ en: "If audio does not start, press Play in Spotify (browser restriction).", pt: "Se o som não começar, dá play no Spotify (coisa do navegador)." }));
      }
    } else if (spotifyAPI) {
      // Do not create a temporary iframe and then replace it with a second one.
      // That reset previously prevented the track click from starting smoothly.
      if (!mounts) mountSpotify();
    } else {
      ensureSpotifyAPI();
      setPlayNote(L({ en: "Loading Spotify player…", pt: "Carregando o player do Spotify…" }));
    }
  };
  const syncMusic = () => {
    const t = suggested(), i = projectFromLocation();
    const c = i >= 0 && openCaseOf(S.projects[i]);
    $("music-title").textContent = T("nowSuggested") + (i >= 0 ? ` · ${L((c && c.track ? c : S.projects[i]).title)}` : "");
    const other = !!(loaded && t && loaded.id !== t.id);
    musicSwap.hidden = !other;
    if (other) musicSwap.textContent = `▶ ${T("musicSwap")}: ${songOf(t)}`;
  };
  // `focus`: opening moves the keyboard to the close button, closing (× or Esc) returns it to ♪; a click outside leaves it be
  const openMusic = (on, focus) => {
    if (on && !S.soundtrack) return;
    if (on && !loaded && suggested()) loadSong(suggested());
    music.hidden = !on; musicBtn.setAttribute("aria-expanded", String(on));
    const invite = $("work-music-invite");
    if (invite) invite.setAttribute("aria-expanded", String(on));
    syncMusic();
    if (focus) (on ? $("music-close") : musicBtn).focus({ preventScroll: true });
  };
  // Just the word, no ♪ (Felipe, Oct 29 2026: "Soundtrack" / "Trilha"), also on phones
  const note = `<span>${esc(T("music"))}</span>`;
  musicBtn.innerHTML = note + note.replace("<span>", '<span aria-hidden="true">');
  musicBtn.onclick = () => { openMusic(music.hidden, true); if (!music.hidden) renderSoundtrack(); };
  $("music-close").onclick = () => openMusic(false, true);
  musicSwap.onclick = () => { loadSong(suggested(), true); syncMusic(); renderSoundtrack(); };
  addEventListener("hashchange", syncMusic);
  addEventListener("keydown", e => { if (e.key === "Escape" && !music.hidden && !e.defaultPrevented) { e.preventDefault(); openMusic(false, true); } });
  // isConnected: picking a track re-renders the list, so its click target is gone by now and must not count as outside
  document.addEventListener("click", e => { if (!music.hidden && e.target.isConnected && !music.contains(e.target) && !musicBtn.contains(e.target) && !e.target.closest("#work-music-invite")) openMusic(false); });

  // Curated listening queue from the existing project soundtrack. Choosing a track is explicit:
  // Spotify embeds control playback and may require the listener to press Play / sign in.
  // cases inside a brand keep their songs (Globo, Nov 26 2026)
  const soundtrack = [{ project: { en: "Home", pt: "Início" }, track: S.homeTrack }, ...S.projects.flatMap(p => [p, ...(p.cases || []).filter(c => !c.soon)]).filter(p => p.track).map(p => ({ project: p.title, track: p.track }))];
  const listEl = $("music-tracklist");
  $("music-list-count").textContent = String(soundtrack.length).padStart(2, "0") + " " + L({ en: "TRACKS", pt: "FAIXAS" });
  $("music-list-label").textContent = L({ en: "PORTFOLIO SOUNDTRACK", pt: "TRILHA DO PORTFÓLIO" });
  const renderSoundtrack = () => {
    listEl.innerHTML = soundtrack.map(({ project, track }, i) => `<button class="music-track${loaded && loaded.id === track.id ? " active" : ""}" type="button" data-track="${i}" aria-pressed="${String(!!loaded && loaded.id === track.id)}">
      <span class="music-track-index mono">${String(i + 1).padStart(2, "0")}</span>
      <span class="music-track-info"><b>${esc(track.name)}</b><small>${esc(track.by)} · ${esc(L(project))}</small></span>
      <span class="music-track-play" aria-hidden="true">${loaded && loaded.id === track.id ? "♫" : diagonalArrow}</span>
    </button>`).join("");
  };
  listEl.addEventListener("click", e => {
    const row = e.target.closest("button[data-track]");
    if (!row) return;
    const item = soundtrack[Number(row.dataset.track)];
    if (!item) return;
    loadSong(item.track, true);
    syncMusic();
    renderSoundtrack();
  });
  // Keep the queue highlight aligned when the visitor returns to an open panel.
  listEl.setAttribute("role", "group");
  const workInvite = $("work-music-invite");
  if (workInvite) {
    workInvite.innerHTML = esc(L({ en: "EXPLORE THE WORK WITH MY CURATED SOUNDTRACK", pt: "VÊ OS PROJETOS OUVINDO A TRILHA QUE EU ESCOLHI" })) + " " + diagonalArrow;
    workInvite.addEventListener("click", () => { openMusic(music.hidden, true); if (!music.hidden) renderSoundtrack(); });
  }
  // Spotify's API (~256 KB) loads only on the way to the music: first hover, focus or touch of ♪ or the invite
  [musicBtn, workInvite].forEach(el => el && ["pointerenter", "focus", "touchstart"].forEach(ev => el.addEventListener(ev, ensureSpotifyAPI, { once: true, passive: true })));
  const musicInvite = $("music-invite");
  if (musicInvite) musicInvite.textContent = L({ en: "A SOUNDTRACK FOR EVERY PROJECT. PICK A SONG AND EXPLORE.", pt: "CADA PROJETO TEM A SUA TRILHA. ESCOLHE UMA MÚSICA E VAI FUNDO." });

  const first = projectFromLocation();
  // Old shared #p- links remain valid, with one canonical address in history.
  if (first >= 0 && location.hash.startsWith("#p-")) history.replaceState(null, "", href(S.projects[first]));
  if (first < 0) syncPageMeta(null);
  if (first >= 0) { finish(); openCase(first, false); }
  else if (V3 || reduced || resumeY !== null) finish(); // V3: the showreel is the opening, no intro
  else quick();
  // V3 showreel: plays only while the home's first screen is in view
  // When the film can't play (reduced motion, iPhone Low Power Mode blocking autoplay), the home's first screen turns
  // white with black type instead of a still dark frame (Felipe, Dec 22 2026: "texto em preto e o fundo branco")
  { const reel = $("v3-reel"), noReel = on => document.documentElement.classList.toggle("v3-noreel", on);
    if (reel) { if (!V3 || reduced) { reel.remove(); V3 && noReel(true); }
    else { reel.addEventListener("playing", () => noReel(false));
      // no timer: a slow phone connection used to fall to the white screen before the film arrived; only a refused play() does
      // The film plays on every screen again, phones held upright included (Felipe, Dec 24 2026: "trazer o reel de volta para o mobile")
      // Upright screens get their own copy, framed shot by shot (tools/reel-portrait.py); turning the phone picks the right one
      const upright = matchMedia("(orientation: portrait)"), wide = reel.getAttribute("poster");
      const frame = () => { reel.poster = upright.matches ? wide.replace(".jpg", "-p.jpg") : wide; };
      frame();
      let seen = false;
      const run = () => { if (seen && !document.body.classList.contains("in-case")) { if (reel.preload === "none") { reel.preload = "auto"; reel.load(); }
          reel.play().catch(err => { if (err && err.name === "NotAllowedError") noReel(true); }); } else reel.pause(); };
      upright.addEventListener("change", () => { frame(); if (reel.preload !== "none") reel.load(); run(); });
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }, { threshold: .05 }).observe(reel); } } }
  // V3: the top menu stays solid white while the showreel is under it (Felipe, Dec 22 2026: no inverting with every shot)
  { const st = $("top"); if (V3 && st) new IntersectionObserver(([e]) => window.__coverHit("reel", e.isIntersecting), { rootMargin: "0px 0px -92% 0px" }).observe(st); }
  if (resumeY !== null) {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    // back at once (no top-then-jump after a language switch), and again once images have loaded, in case the page grew
    const back = () => { scrollTo({ top: +resumeY, behavior: "instant" }); lenisSync(); };
    back(); requestAnimationFrame(back);
    if (document.readyState !== "complete") addEventListener("load", () => requestAnimationFrame(back), { once: true });
  }
  // ---------- Brand names that keep their own case (Felipe, Dec 21 2026: "ao invés de HOUSECALL PRO o correto é Housecall Pro") ----------
  // Many small labels are uppercase by CSS; these names are wrapped in .keep-case (text-transform: none) wherever they appear.
  const KEEP_CASE = /Housecall Pro/g;
  const keepCase = (root) => {
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const hits = [];
    let n;
    while ((n = tw.nextNode())) {
      if (!n.nodeValue || n.nodeValue.indexOf("Housecall Pro") < 0) continue;
      const par = n.parentElement;
      if (!par || par.closest(".keep-case, script, style, title, textarea")) continue;
      hits.push(n);
    }
    hits.forEach((t) => {
      let node = t;
      KEEP_CASE.lastIndex = 0;
      let m;
      while (node && (m = KEEP_CASE.exec(node.nodeValue))) {
        const hit = node.splitText(m.index);
        node = hit.splitText(m[0].length);
        const span = document.createElement("span");
        span.className = "keep-case";
        hit.parentNode.insertBefore(span, hit);
        span.appendChild(hit);
        KEEP_CASE.lastIndex = 0;
      }
    });
  };
  keepCase(document.body);
  new MutationObserver((list) => {
    for (const r of list) {
      if (r.type === "characterData") { if (r.target.parentNode) keepCase(r.target.parentNode); }
      else r.addedNodes.forEach((a) => { if (a.nodeType === 1) keepCase(a); else if (a.nodeType === 3 && a.parentNode) keepCase(a.parentNode); });
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

})();
