// Visit log (Felipe, Dec 20 2026: see who visits the portfolio, where they came from, and match visits to the jobs he
// applies to). Every page the site serves (the password screen included) is written to the D1 database
// "bellintani-visitas" (binding VISITS in wrangler.jsonc), together with the in-page moves between projects.
// What is kept per view: time, page, the link code (?ref=company-job, kept 30 days in the first-party cookie bw_ref),
// the referring site (host only), country/region/city and the network's organisation name as Cloudflare sees them,
// device, browser, OS, language, and a visitor id that is a hash of IP + browser + day (changes every day, never the IP).
// Not logged: Felipe's own remembered browser (bw_keep), preview links (*.workers.dev), bots, files (images, CSS, JS).
// Report: /__visitas, only in the remembered browser. Queries for Claude: see CLAUDE.md "Visits".

const REF_COOKIE = "bw_ref";
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|quora|whatsapp|telegram|discord|skype|vkshare|pinterest|bitly|curl|wget|python|httpclient|headless|lighthouse|monitor|uptime|scan/i;

const cookieOf = (request, name) => {
  const m = (request.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : "";
};
const cleanRef = v => {
  const s = String(v || "").trim().toLowerCase().slice(0, 80);
  return /^[a-z0-9][a-z0-9._-]*$/.test(s) ? s : "";
};

function device(ua) {
  if (/ipad|tablet|kindle|silk|(android(?!.*mobile))/i.test(ua)) return "tablet";
  if (/mobi|iphone|ipod|android/i.test(ua)) return "phone";
  return "desktop";
}
function browser(ua) {
  if (/edg\//i.test(ua)) return "Edge";
  if (/opr\/|opera/i.test(ua)) return "Opera";
  if (/samsungbrowser/i.test(ua)) return "Samsung";
  if (/linkedinapp/i.test(ua)) return "LinkedIn app";
  if (/instagram/i.test(ua)) return "Instagram app";
  if (/fban|fbav/i.test(ua)) return "Facebook app";
  if (/firefox|fxios/i.test(ua)) return "Firefox";
  if (/chrome|crios/i.test(ua)) return "Chrome";
  if (/safari/i.test(ua)) return "Safari";
  return "other";
}
function os(ua) {
  if (/iphone|ipad|ipod/i.test(ua)) return "iOS";
  if (/android/i.test(ua)) return "Android";
  if (/mac os x|macintosh/i.test(ua)) return "macOS";
  if (/windows/i.test(ua)) return "Windows";
  if (/cros/i.test(ua)) return "ChromeOS";
  if (/linux/i.test(ua)) return "Linux";
  return "other";
}

async function visitorId(request, ua) {
  const ip = request.headers.get("cf-connecting-ip") || "";
  const day = new Date().toISOString().slice(0, 10);
  const data = new TextEncoder().encode(`bw-visit|${day}|${ip}|${ua}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash).slice(0, 6)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function referrerHost(request, url) {
  const r = request.headers.get("referer") || "";
  try {
    const h = new URL(r).hostname.replace(/^www\./, "");
    return h && h !== url.hostname.replace(/^www\./, "") ? h : "";
  } catch (e) { return ""; }
}

// Robots that browse with an ordinary browser name (Felipe, Dec 25 2026: the site opened to everyone and data centres,
// scanners and proxy farms showed up as visitors). Recognised by the network they come from: cloud and hosting
// companies, where no visitor's home, office or phone is. Akamai and Cloudflare stay out of the
// list (iPhone Private Relay goes out through them). Rows are still logged; the report counts robots apart from people
// (Felipe, Dec 25 2026: robots may be counted, "mas quer detalhamento e tem que ficar claro o número de pessoas
// separado do de robôs"). Claude's own checks (Anthropic) are neither.
const HOSTING = ["Google LLC", "Microsoft", "Amazon", "DigitalOcean", "Oracle", "Tencent", "Aliyun", "Alibaba",
  "Vultr", "Contabo", "OVH", "Hetzner", "netcup", "Linode", "TECHOFF", "TechTies", "TC DATACENTER", "Datacamp",
  "HostRoyale", "COLLYER QUAY", "ACEVILLE", "DedicatedNodes", "Cherry Servers", "ServicesRDP", "Solid Core Hosting",
  "Virtual Systems", "truview", "OCULUS NETWORKS", "B2 Net Solutions", "Interworks", "Wookra", "All Tech Cloud"];
export const hosted = org => ["Anthropic", ...HOSTING].some(h => String(org || "").toLowerCase().includes(h.toLowerCase()));
// The same as SQL conditions. A robot: a hosting network, no browser language or an unknown browser and system, a visitor probing for pages the site never had, or one that
// only ever hit the password screen or missing files.
const ROBOT = `(${HOSTING.map(h => `IFNULL(org,'') LIKE '%${h}%'`).join(" OR ")} OR visitor IN (SELECT visitor FROM visits WHERE kind='not-found' AND (path LIKE '%wp-%' OR path LIKE '%.env%' OR path LIKE '%.git%' OR path LIKE '%.php%')) OR visitor NOT IN (SELECT visitor FROM visits WHERE kind IN ('page','nav','door','login')) OR IFNULL(lang,'')='' OR (IFNULL(browser,'')='other' AND IFNULL(os,'')='other'))`;
const NOT_CLAUDE = `IFNULL(org,'') NOT LIKE '%Anthropic%' AND IFNULL(ref,'') NOT LIKE 'teste-%'`;
const PEOPLE = `${NOT_CLAUDE} AND NOT ${ROBOT}`;
const ROBOTS = `${NOT_CLAUDE} AND ${ROBOT}`;

// Whether this request should be counted at all
export function counts(request, url) {
  const ua = request.headers.get("user-agent") || "";
  if (!ua || BOT.test(ua)) return false;
  if (/\.workers\.dev$/.test(url.hostname)) return false; // preview links: Felipe reviewing drafts
  if (cookieOf(request, "bw_keep") === "1") return false;  // Felipe's own browser
  return true;
}

async function write(env, request, url, kind, path, ref) {
  const ua = request.headers.get("user-agent") || "";
  const cf = request.cf || {};
  const lang = (request.headers.get("accept-language") || "").split(",")[0].slice(0, 12);
  await env.VISITS.prepare(
    "INSERT INTO visits (kind, path, ref, referrer, country, region, city, org, device, browser, os, lang, visitor, host) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)"
  ).bind(
    kind, String(path).slice(0, 300), ref || null, referrerHost(request, url) || null,
    cf.country || null, cf.region || null, cf.city || null, cf.asOrganization || null,
    device(ua), browser(ua), os(ua), lang || null, await visitorId(request, ua), url.hostname
  ).run();
}

// Small script added to every page: counts moves between projects inside the page (History API, /p/<slug>/, #p-)
const SCRIPT = `<script>(function(){var l=location.pathname+location.hash;function s(){var p=location.pathname+location.hash;if(p===l)return;l=p;try{navigator.sendBeacon('/__v',JSON.stringify({p:p}))}catch(e){}}var h=history.pushState;history.pushState=function(){var r=h.apply(this,arguments);setTimeout(s,0);return r};addEventListener('popstate',s);addEventListener('hashchange',s)})();</script>`;

// Cloudflare Web Analytics (dashboard > Web analytics > bellintani.work, set to "Enable with JS Snippet installation"):
// the Worker adds the beacon itself so it can leave Felipe's own browser out (Felipe, Dec 20 2026: "remova minhas
// próprias visitas da contagem"). The token is public by design (it is in every page that loads the beacon).
const BEACON = `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"fb019e05857e46c7b887f316a3b5a686","spa":true}'></script>`;

// Wraps the whole Worker: logs pages, records in-page moves, keeps the link code, adds the script to pages.
export async function track(request, env, ctx, handle) {
  const url = new URL(request.url);

  // In-page move reported by the script
  if (url.pathname === "/__v" && request.method === "POST") {
    if (env.VISITS && counts(request, url)) {
      const body = await request.json().catch(() => ({}));
      const p = typeof body.p === "string" && body.p.startsWith("/") ? body.p : "";
      if (p) ctx.waitUntil(write(env, request, url, "nav", p, cleanRef(cookieOf(request, REF_COOKIE))).catch(() => {}));
    }
    return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
  }

  const res = await handle(request, env);
  const type = res.headers.get("content-type") || "";
  const isPage = request.method === "GET" && type.includes("text/html") && (res.status === 200 || res.status === 401 || res.status === 404);
  const fromUrl = cleanRef(url.searchParams.get("ref"));
  const isLogin = url.pathname === "/__entrar" && request.method === "POST";
  // The open door /2027_ (a redirect into the site): logged here, since the referring site is lost after the redirect
  const isDoor = request.method === "GET" && res.status === 303 && /^\/2027_(\/|$)/.test(url.pathname);

  if (env.VISITS && counts(request, url) && (isPage || isLogin || isDoor)) {
    const ref = fromUrl || cleanRef(cookieOf(request, REF_COOKIE));
    const kind = isDoor ? "door" : isLogin ? (res.status === 303 ? "login" : "wrong-password")
      : res.status === 401 ? "password-screen" : res.status === 404 ? "not-found" : "page";
    ctx.waitUntil(write(env, request, url, kind, url.pathname + (url.search ? url.search : ""), ref).catch(() => {}));
  }

  if (!isPage && !fromUrl) return res;
  const out = new Response(res.body, res);
  if (fromUrl) out.headers.append("Set-Cookie", `${REF_COOKIE}=${fromUrl}; Path=/; Max-Age=2592000; Secure; SameSite=Lax`);
  if (!isPage) return out;
  const counted = counts(request, url);
  // No Web Analytics beacon for a robot's network, so Cloudflare's own numbers stay closer to people
  const add = (env.VISITS && counted ? SCRIPT : "") + (counted && !hosted(request.cf && request.cf.asOrganization) ? BEACON : "");
  if (!add) return out;
  return new HTMLRewriter().on("head", { element(e) { e.append(add, { html: true }); } }).transform(out);
}

// /__visitas: report for Felipe's remembered browser
// Counters start on Dec 21 2026, 00:00 in São Paulo (Felipe, Dec 21 2026: "vamos zerar os contadores, vale à partir de hoje").
// Older rows stay in D1 but the report never reads them.
const COUNT_FROM = "2026-12-21T03:00:00Z";
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export async function report(env, url) {
  const days = Math.min(365, Math.max(1, parseInt(url.searchParams.get("d") || "30", 10) || 30));
  const since = [new Date(Date.now() - days * 864e5).toISOString().slice(0, 19) + "Z", COUNT_FROM].sort().pop();
  const q = (sql, ...a) => env.VISITS.prepare(sql).bind(since, ...a).all().then(r => r.results || []);
  const group = col => q(`SELECT COALESCE(${col},'—') AS k, COUNT(*) AS views, COUNT(DISTINCT visitor) AS people FROM visits WHERE ts >= ? AND ${PEOPLE} AND kind IN ('page','nav','password-screen','door') GROUP BY 1 ORDER BY people DESC, views DESC LIMIT 25`);
  const who = `SELECT visitor, MIN(ts) AS first, MAX(ts) AS last, COALESCE(MAX('código ' || ref), MAX(referrer), CASE WHEN SUM(kind='door') > 0 THEN 'link /2027_' END, 'direto (sem origem)') AS src, MAX(country) AS country, MAX(region) AS region, MAX(city) AS city, MAX(org) AS org, MAX(device) AS device, MAX(browser) AS browser, MAX(os) AS os, SUM(kind IN ('page','nav')) AS views, GROUP_CONCAT(DISTINCT CASE WHEN kind IN ('page','nav') THEN path END) AS pages FROM visits WHERE ts >= ? AND ${PEOPLE} GROUP BY visitor`;
  const [bots, botNets, botPaths, botGeo, daily, tot, refs, orgs, sources, geo, people, devices, pages, recent] = await Promise.all([
    q(`SELECT COUNT(DISTINCT visitor) AS people, COUNT(*) AS hits FROM visits WHERE ts >= ? AND ${ROBOTS}`),
    q(`SELECT COALESCE(org,'—') AS k, COUNT(DISTINCT visitor) AS people, COUNT(*) AS hits, GROUP_CONCAT(DISTINCT COALESCE(country,'')) AS countries FROM visits WHERE ts >= ? AND ${ROBOTS} GROUP BY 1 ORDER BY people DESC, hits DESC LIMIT 25`),
    q(`SELECT path AS k, COUNT(*) AS hits, COUNT(DISTINCT visitor) AS people FROM visits WHERE ts >= ? AND ${ROBOTS} GROUP BY 1 ORDER BY hits DESC LIMIT 25`),
    q(`SELECT country, COUNT(DISTINCT visitor) AS people, COUNT(*) AS hits, GROUP_CONCAT(DISTINCT city) AS cities FROM visits WHERE ts >= ? AND ${ROBOTS} GROUP BY 1 ORDER BY people DESC, hits DESC LIMIT 30`),
    q(`SELECT substr(datetime(ts,'-3 hours'),1,10) AS d, COUNT(DISTINCT CASE WHEN NOT ${ROBOT} THEN visitor END) AS people, SUM(CASE WHEN NOT ${ROBOT} THEN 1 ELSE 0 END) AS views, COUNT(DISTINCT CASE WHEN ${ROBOT} THEN visitor END) AS robots, SUM(CASE WHEN ${ROBOT} THEN 1 ELSE 0 END) AS hits FROM visits WHERE ts >= ? AND ${NOT_CLAUDE} GROUP BY 1 ORDER BY 1 DESC`),
    q(`SELECT COUNT(DISTINCT visitor) AS people, SUM(kind IN ('page','nav')) AS views, SUM(kind='password-screen') AS screens, SUM(kind='login') AS logins, SUM(kind='door') AS doors FROM visits WHERE ts >= ? AND ${PEOPLE}`),
    q(`SELECT ref AS k, COUNT(DISTINCT visitor) AS people, COUNT(*) AS views, MIN(ts) AS first, MAX(ts) AS last, GROUP_CONCAT(DISTINCT COALESCE(org,'')) AS orgs, GROUP_CONCAT(DISTINCT COALESCE(city,'')) AS cities FROM visits WHERE ts >= ? AND ref IS NOT NULL AND ${NOT_CLAUDE} GROUP BY ref ORDER BY last DESC`),
    group("org"),
    q(`SELECT src AS k, COUNT(*) AS people, SUM(views) AS views FROM (${who}) GROUP BY 1 ORDER BY people DESC, views DESC LIMIT 40`),
    q(`SELECT country, region, city, COUNT(*) AS people, SUM(views) AS views FROM (${who}) GROUP BY 1, 2, 3 ORDER BY people DESC, views DESC LIMIT 60`),
    q(`SELECT * FROM (${who}) ORDER BY last DESC LIMIT 100`),
    group("device"),
    q(`SELECT path AS k, COUNT(*) AS views, COUNT(DISTINCT visitor) AS people FROM visits WHERE ts >= ? AND ${PEOPLE} AND kind IN ('page','nav') GROUP BY 1 ORDER BY views DESC LIMIT 30`),
    q(`SELECT ts, kind, path, ref, referrer, country, region, city, org, device, browser, visitor FROM visits WHERE ts >= ? AND ${PEOPLE} ORDER BY ts DESC LIMIT 200`)
  ]);
  const t = tot[0] || {};
  const table = (title, rows, cols) => `<h2>${title}</h2>${rows.length ? `<table><tr>${cols.map(c => `<th>${c[1]}</th>`).join("")}</tr>${rows.map(r => `<tr>${cols.map(c => `<td>${esc(c[2] ? c[2](r[c[0]]) : r[c[0]])}</td>`).join("")}</tr>`).join("")}</table>` : `<p class="m">Nothing yet.</p>`}`;
  const sp = v => (v || "").split(",").filter(Boolean).join(", ");
  const time = v => new Date(v).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  const names = new Intl.DisplayNames(["pt-BR"], { type: "region" });
  const land = v => { try { return v && /^[A-Z]{2}$/.test(v) ? names.of(v) : v || "—"; } catch { return v; } };
  const or = v => v || "—";
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Visitas · Bellintani</title>
<style>body{margin:0;padding:24px clamp(16px,2.2vw,32px);font:400 13px/1.5 "JetBrains Mono",ui-monospace,monospace;color:#0a0a0a}h1{font:900 40px/1 Figtree,system-ui,sans-serif;text-transform:uppercase;letter-spacing:-.04em;margin:0 0 8px}h2{font:300 11px/1 "JetBrains Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.04em;margin:36px 0 8px;padding-top:12px;border-top:1px solid #0a0a0a}table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:5px 12px 5px 0;border-bottom:1px solid #e2e2e2;vertical-align:top}th{font-weight:300;color:#6e6e6e;text-transform:uppercase;font-size:10px}.m{color:#6e6e6e}.n{display:flex;gap:32px;flex-wrap:wrap;margin:20px 0}.n b{display:block;font:900 36px/1 Figtree,system-ui,sans-serif}a{color:#1a2bff}</style></head><body>
<h1>Visitas</h1><p class="m">Últimos ${days} dias (contagem desde 21/12/2026) · <a href="?d=7">7</a> · <a href="?d=30">30</a> · <a href="?d=90">90</a> · <a href="?d=365">365</a> · horário de São Paulo · seu navegador não entra na conta</p>
<h2>Pessoas</h2>
<div class="n"><div><b>${t.people || 0}</b>pessoas (por dia)</div><div><b>${t.views || 0}</b>páginas vistas</div><div><b>${t.doors || 0}</b>entradas por /2027_</div><div><b>${t.logins || 0}</b>entradas com senha</div></div>
<h2>Robôs (contados à parte)</h2>
<div class="n m"><div><b>${(bots[0] || {}).people || 0}</b>robôs (por dia)</div><div><b>${(bots[0] || {}).hits || 0}</b>acessos de robôs</div></div>
<p class="m">Robô: vem de um data center, não se apresenta como um navegador de verdade, procura páginas que o site não tem ou só bateu na antiga tela de senha.</p>
${table("De onde vieram (origem do link)", sources, [["k", "origem"], ["people", "pessoas"], ["views", "páginas"]])}
${table("Onde estão", geo, [["country", "país", land], ["region", "estado / região", or], ["city", "cidade", or], ["people", "pessoas"], ["views", "páginas"]])}
${table("Quem entrou", people, [["last", "quando", time], ["src", "origem"], ["country", "país", land], ["region", "estado", or], ["city", "cidade", or], ["org", "rede"], ["device", "disp."], ["os", "sistema"], ["browser", "navegador"], ["views", "páginas"], ["pages", "o que viu", sp]])}
${table("Dia a dia", daily, [["d", "dia", v => v.slice(8) + "/" + v.slice(5, 7)], ["people", "pessoas"], ["views", "acessos de pessoas"], ["robots", "robôs"], ["hits", "acessos de robôs"]])}
${table("Links de candidatura (?ref=)", refs, [["k", "código"], ["people", "pessoas"], ["views", "views"], ["first", "primeira", time], ["last", "última", time], ["orgs", "rede", sp], ["cities", "cidade", sp]])}
${table("Rede / empresa", orgs, [["k", "organização da rede"], ["people", "pessoas"], ["views", "views"]])}
${table("Dispositivos", devices, [["k", "tipo"], ["people", "pessoas"], ["views", "views"]])}
${table("Páginas", pages, [["k", "página"], ["views", "views"], ["people", "pessoas"]])}
<h2>Detalhe dos robôs</h2>
${table("Robôs: de onde", botGeo, [["country", "país", land], ["cities", "cidades", sp], ["people", "robôs"], ["hits", "acessos"]])}
${table("Robôs: de que rede", botNets, [["k", "rede"], ["people", "robôs"], ["hits", "acessos"], ["countries", "países", sp]])}
${table("Robôs: o que pediram", botPaths, [["k", "endereço"], ["hits", "acessos"], ["people", "robôs"]])}
${table("Últimas 200 de pessoas", recent, [["ts", "quando", time], ["kind", "tipo"], ["path", "página"], ["ref", "código"], ["referrer", "origem"], ["country", "país", land], ["region", "estado", or], ["city", "cidade", or], ["org", "rede"], ["device", "disp."], ["browser", "navegador"], ["visitor", "visitante"]])}
</body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
}
