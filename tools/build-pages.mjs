// Builds one page per project at /p/<slug>/ and the sitemap, from index.html and js/content.js.
// Runs in the deploy (GitHub Actions) right before `wrangler deploy`; the output is not committed (.gitignore).
// Local preview: `node tools/build-pages.mjs`, then serve the folder.
//
// Each page is the normal site (same body and scripts) with its own title, description, canonical address and
// link preview (the project cover). The shared `<base href="/">` keeps relative assets
// working after in-page navigation; the pathname opens the matching project on load.
import fs from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const SITE_URL = "https://bellintani.work";
const root = fileURLToPath(new URL("..", import.meta.url));
const read = f => fs.readFileSync(root + f, "utf8");

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(read("js/content.js"), ctx);
const S = ctx.window.SITE;

// Same slug rule as main.js
const slugOf = p => p.slug || String(p.title.en || p.title).toLowerCase().normalize("NFD")
  .replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const en = v => (v && typeof v === "object" ? v.en : v) || "";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Search results show about 155 characters: cut at a word and add an ellipsis
const clip = (s, n = 155) => s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,;:.—-]+$/, "") + "…";

// Search-result title for a project (same rule as pageTitle() in main.js): "Globo · Branding, On air — Felipe Bellintani"
const scopeShort = sc => String(sc || "").split("//").map(x => x.trim()).filter(Boolean).slice(0, 2)
  .map((x, k) => k ? x : x.replace(/^.*·\s*/, "")).join(", ");
const titleOf = p => { const t = en(p.title), sc = scopeShort(en(p.scope).split("//").filter(x => x.trim().toLowerCase() !== t.toLowerCase()).join("//"));
  return `${t}${sc ? ` · ${sc}` : ""} — Felipe Bellintani`; };
const plain = s => String(s || "").replace(/\*/g, "").replace(/\s+/g, " ").trim();
const h = s => esc(plain(s));
const alt = src => en(S.alts && S.alts[String(src || "").split("?")[0]]);
const slugOfCase = slugOf;
const live = c => !c.hidden && !c.soon && !(c.comingSoon === true || (typeof c.comingSoon === "string" && Date.now() < Date.parse(c.comingSoon)));

// Text a crawler without JavaScript can read (Felipe, Dec 24 2026: "faça tb um trabalho de SEO completo"): the page's
// heading, story, facts, chapters and links to every project, written into the HTML. The site's script removes it at
// once (the inline script right after it), so visitors and Google's rendered page see only the normal site.
const nav = cur => `<nav><h2>Selected work</h2><ul>${projects.filter(q => !q.agency).map(q =>
  `<li><a href="/p/${slugOf(q)}/"${q === cur ? ' aria-current="page"' : ""}>${h(en(q.title))}</a>${q.scope ? ` · ${h(en(q.scope).replace(/\s*\/\/\s*/g, ", "))}` : ""}</li>`).join("")}</ul></nav>`;
const chapters = items => (items || []).filter(it => it && (it.chapter || it.head || it.text)).map(it =>
  `<section>${it.chapter ? `<h3>${h(en(it.chapter))}${it.kicker ? ` · ${h(en(it.kicker))}` : ""}</h3>` : ""}${it.head ? `<p><strong>${h(en(it.head))}</strong></p>` : ""}${it.text ? `<p>${h(en(it.text))}</p>` : ""}</section>`).join("");
const facts = p => [["Client", p.client], ["Year", p.year], ["Role", p.role], ["Scope", p.scope], ["Sector", p.sector], ["Deliverables", p.deliverables]]
  .filter(([, v]) => en(v) && en(v) !== "?").map(([k, v]) => `<dt>${k}</dt><dd>${h(en(v).replace(/\s*\/\/\s*/g, ", "))}</dd>`).join("");
const ssr = inner => `<!--ssr--><div id="ssr">${inner}<footer><p><a href="/">Felipe Bellintani — ${h(en(S.tagline))}</a> · <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>${(S.social || []).map(x => ` · <a href="${esc(x.url)}" rel="me">${esc(x.label)}</a>`).join("")}</p></footer></div><script>document.getElementById("ssr").remove()</script><!--/ssr-->`;
const projectSsr = p => ssr(`<article><h1>${h(en(p.title))}</h1>${p.scope ? `<p>${h(en(p.scope).replace(/\s*\/\/\s*/g, ", "))}</p>` : ""}${p.image ? `<img src="/${esc(p.image)}" alt="${h(alt(p.image) || en(p.title))}">` : ""}${en(p.summary) && en(p.summary) !== "?" ? `<p>${h(en(p.summary))}</p>` : ""}<dl>${facts(p)}</dl>${chapters(p.gallery)}${(p.cases || []).filter(live).map((c, k) =>
  `<section id="${esc(slugOfCase(c))}"><h2>${String(k + 1).padStart(2, "0")} · ${h(en(c.title))}</h2>${c.scope ? `<p>${h(en(c.scope).replace(/\s*\/\/\s*/g, ", "))}</p>` : ""}${en(c.summary) ? `<p>${h(en(c.summary))}</p>` : ""}<dl>${facts(c)}</dl>${chapters(c.gallery)}</section>`).join("")}</article>${nav(p)}`);
const homeSsr = () => ssr(`<header><h1>Felipe Bellintani — ${h(en(S.tagline))}</h1>${(en(S.subline) ? [].concat(en(S.subline)) : []).map(x => `<p>${h(x)}</p>`).join("")}</header>${nav()}<section><h2>About</h2><p>${h(en(S.about && S.about.intro))}</p></section>`);
const putSsr = (html, block) => /<!--ssr-->[\s\S]*?<!--\/ssr-->/.test(html)
  ? html.replace(/<!--ssr-->[\s\S]*?<!--\/ssr-->/, () => block)
  : html.replace(/<body>\n/, () => `<body>\n${block}\n`);

let index = read("index.html");
const swap = (html, re, to) => {
  if (!re.test(html)) throw new Error(`index.html: ${re} not found`);
  return html.replace(re, to);
};

const projects = S.projects.filter(p => !p.hidden);
fs.rmSync(root + "p", { recursive: true, force: true });
// The home's own readable block lives in index.html itself, between <!--ssr--> markers (rewritten on every build)
index = putSsr(index, homeSsr());
fs.writeFileSync(root + "index.html", index);

for (const p of projects) {
  const slug = slugOf(p), url = `${SITE_URL}/p/${slug}/`;
  const title = titleOf(p);
  // "?" marks text still to come (showMissing): fall back to the scope
  const summary = (p.summary !== "?" && en(p.summary)) || en(p.scope);
  const desc = clip(plain(`${en(p.title)}${p.client && en(p.client) !== en(p.title) ? ` for ${en(p.client)}` : ""}${p.year ? ` (${p.year})` : ""}. ${summary}`));
  const image = `${SITE_URL}/${p.image || "images/og-2612.jpg"}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: en(p.title),
    url,
    description: summary,
    image,
    ...(p.client ? { sourceOrganization: { "@type": "Organization", name: en(p.client) } } : {}),
    ...(p.tags ? { keywords: (p.tags.en || p.tags).join(", ") } : {}),
    author: { "@type": "Person", "@id": `${SITE_URL}/#felipe`, name: "Felipe Bellintani", url: `${SITE_URL}/` },
    isPartOf: { "@id": `${SITE_URL}/#site` },
    inLanguage: ["en-US", "pt-BR"],
    ...(p.year && /^\d{4}/.test(String(p.year)) ? { dateCreated: String(p.year).slice(0, 4) } : {}),
    ...(p.scope ? { genre: en(p.scope).replace(/\s*\/\/\s*/g, ", ") } : {}),
    ...(p.cases ? { hasPart: p.cases.filter(live).map(c => ({ "@type": "CreativeWork", name: en(c.title), url: `${url}#${slugOfCase(c)}`, ...(en(c.summary) ? { description: plain(en(c.summary)) } : {}) })) } : {}),
  };
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Felipe Bellintani", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: en(p.title), item: url }] };

  let html = index;
  // The home's ProfilePage is about "/" only: project pages keep Person + WebSite and describe themselves below
  html = swap(html, /,\n \{"@type":"ProfilePage"[^\n]*/, "");
  // The root base URL would send a bare #case back to the homepage.
  html = swap(html, /id="skip-link" href="#work"/, `id="skip-link" href="/p/${slug}/#case"`);
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = swap(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`);
  html = swap(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  html = swap(html, /<meta property="og:type" content="[^"]*">/, `<meta property="og:type" content="article">`);
  html = swap(html, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  html = swap(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`);
  html = swap(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`);
  // The cover replaces the site card; its size differs, so the fixed 1200×630 is dropped
  html = swap(html, /<meta property="og:image" content="[^"]*">\n<meta property="og:image:width" content="\d+">\n<meta property="og:image:height" content="\d+">/,
    `<meta property="og:image" content="${image}">\n<meta property="og:image:alt" content="${esc(en(p.title))}">`);
  html = swap(html, /<\/script>\n(<link rel="stylesheet" href="fonts\/)/, `</script>\n<script id="project-schema" type="application/ld+json">${JSON.stringify(ld)}</script>\n<script type="application/ld+json">${JSON.stringify(crumbs)}</script>\n$1`);
  html = putSsr(html, projectSsr(p));
  fs.mkdirSync(`${root}p/${slug}`, { recursive: true });
  fs.writeFileSync(`${root}p/${slug}/index.html`, html);
}

// A case that lives inside a brand (`cases`) keeps its own old address as a redirect to /p/<brand>/#<case>
for (const p of projects) for (const c of (p.cases || []).filter(c => !c.hidden && !c.soon && !(c.comingSoon === true || (typeof c.comingSoon === "string" && Date.now() < Date.parse(c.comingSoon))))) { // locked cases get their address on release
  const cs = slugOf(c), to = `/p/${slugOf(p)}/#${cs}`;
  if (projects.some(q => slugOf(q) === cs)) continue;
  fs.mkdirSync(`${root}p/${cs}`, { recursive: true });
  fs.writeFileSync(`${root}p/${cs}/index.html`, `<!doctype html><meta charset="utf-8"><title>${esc(en(c.title))} — Bellintani</title><meta name="robots" content="noindex, follow"><link rel="canonical" href="${SITE_URL}/p/${slugOf(p)}/"><meta http-equiv="refresh" content="0;url=${to}"><script>location.replace(${JSON.stringify(to)})</script><a href="${to}">${esc(en(c.title))}</a>\n`);
}

// Sitemap with each page's pictures (cover, case covers, first gallery stills), so they can show in image search
const today = new Date().toISOString().slice(0, 10);
const pics = p => [p.image, ...(p.cases || []).filter(live).map(c => c.image), ...(p.gallery || []).map(it => it && it.src)]
  .filter(x => x && /\.(jpe?g|png|webp)$/i.test(x)).filter((x, k, a) => a.indexOf(x) === k).slice(0, 12);
const entry = (loc, imgs) => `  <url><loc>${loc}</loc><lastmod>${today}</lastmod>${imgs.map(i => `<image:image><image:loc>${SITE_URL}/${esc(i)}</image:loc></image:image>`).join("")}</url>`;
const urls = [entry(`${SITE_URL}/`, ["images/og-2612.jpg"]), ...projects.map(p => entry(`${SITE_URL}/p/${slugOf(p)}/`, pics(p)))];
fs.writeFileSync(root + "sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`);

console.log(`Built ${projects.length} project pages in p/ and sitemap.xml (${urls.length} URLs).`);
