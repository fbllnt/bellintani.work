// Runs before every request (run_worker_first: true in wrangler.jsonc).
// 1. Password gate (Felipe, Dec 2 2026): when the Worker secret SITE_PASSWORD is set, nothing on the site (pages,
//    images, films, /p/ links, sitemap) is served until the visitor enters it once; a cookie keeps them in for 30 days.
//    The password is never in the repo: set it with `npx wrangler secret put SITE_PASSWORD` (or the Cloudflare
//    dashboard, Workers > bellintani-work > Settings > Variables and Secrets). Delete the secret to open the site again.
//    Changing the password signs everyone out (the cookie is a hash of it).
// 2. Tags the visitor's country in a cookie on HTML pages (kept for main.js; language no longer depends on it).
import { gatePage } from "./gate.js";
import { track, report } from "./visits.js";

// OPEN SITE (Felipe, Dec 24 2026: "pode retirar a senha", "pode aparecer em qualquer lugar ... aliás, DEVE"):
// false = everyone sees the site without a password, search engines may index it and link previews show the real
// card. The SITE_PASSWORD secret stays set, so the private pages (/__visitas, /__lembrar) keep their check and
// the /2027_?ref= links keep working. To lock the whole site again: set LOCKED = true and push to main (or add the
// Worker variable SITE_LOCKED = 1 in the Cloudflare dashboard, no push needed).
const LOCKED = false;

const COOKIE = "bw_pass";
const LOGIN = "/__entrar";
// Felipe's own browser (Dec 5 2026: "only for me, in this Chrome, it doesn't ask"): opening /__lembrar once, signed in,
// keeps that one browser in for good. Its cookies last 400 days (Chrome's longest) and renew on every page it opens,
// so it never sees the password screen again. Other browsers and other visitors keep the normal 30 days.
const REMEMBER = "/__lembrar";
const KEEP = "bw_keep";
const FOREVER = 34560000; // 400 days, in seconds
const keepCookies = expected => [
  `${COOKIE}=${expected}; Path=/; Max-Age=${FOREVER}; HttpOnly; Secure; SameSite=Lax`,
  `${KEEP}=1; Path=/; Max-Age=${FOREVER}; HttpOnly; Secure; SameSite=Lax`
];
// Only what the password screen itself needs; everything else stays behind the password.
// Open door (Felipe, Dec 20 2026: "deixe a senha para quem acessar bellintani.work, e deixe aberto para quem acessar
// bellintani.work/2027_"): opening /2027_ signs the visitor in (the same 30-day cookie the password gives) and sends
// them on to the site, so the whole site works without typing anything. /2027_/p/<slug>/ lands on that project.
// Anyone holding this link gets in; change DOOR here (and push) to close it.
const DOOR = "/2027_";
const OPEN = new Set(["/favicon.svg", "/apple-touch-icon.png", "/robots.txt"]);

async function token(password) {
  const data = new TextEncoder().encode("bellintani.work|" + password);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function same(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function cookie(request, name) {
  const m = (request.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
  return m ? m[1] : "";
}

// Only same-site paths after login, never another host.
function safeNext(value) {
  const v = String(value || "/");
  return v.startsWith("/") && !v.startsWith("//") && !v.startsWith("/\\") ? v : "/";
}

const PRIVATE = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "same-origin"
};

function gate(next, wrong) {
  return new Response(gatePage({ next, wrong }), {
    status: 401,
    headers: { "Content-Type": "text/html; charset=utf-8", ...PRIVATE }
  });
}

async function serve(request, env) {
  let res = await env.ASSETS.fetch(request);
  // Draft cases have no public HTML page yet. Reloading their in-app URL on
  // a preview host must still load the client router and its draft content.
  const url = new URL(request.url);
  if (res.status === 404 && /\.workers\.dev$/.test(url.hostname) &&
      /^\/p\/[^/.]+\/?$/.test(url.pathname) && ["GET", "HEAD"].includes(request.method)) {
    res = await env.ASSETS.fetch(new Request(new URL("/", url), request));
  }
  const country = request.cf && request.cf.country;
  if (!country || !(res.headers.get("content-type") || "").includes("text/html")) return res;
  const out = new Response(res.body, res);
  out.headers.append("Set-Cookie", `geo=${country}; Path=/; Max-Age=86400; SameSite=Lax; Secure`);
  return out;
}

// Open site (LOCKED = false): everything is public and indexable; only Felipe's own pages still ask who he is.
async function open(request, env, url, expected) {
  const signed = same(cookie(request, COOKIE), expected);
  if (url.pathname === LOGIN && request.method === "POST") {
    const form = await request.formData().catch(() => null);
    const next = safeNext(form && form.get("next"));
    if (!same(await token(String((form && form.get("password")) || "")), expected)) {
      await new Promise(r => setTimeout(r, 800));
      return gate(next, true);
    }
    return new Response(null, { status: 303, headers: { Location: next,
      "Set-Cookie": `${COOKIE}=${expected}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`, ...PRIVATE } });
  }
  // Links already sent in applications (/2027_?ref=company-job) keep landing on the site; visits.js logs the code
  if (url.pathname === DOOR || url.pathname.startsWith(DOOR + "/")) {
    const rest = safeNext(url.pathname.slice(DOOR.length) || "/");
    return new Response(null, { status: 303, headers: { Location: rest + url.search, "Cache-Control": "no-store" } });
  }
  if (url.pathname === "/__visitas" || url.pathname === REMEMBER) {
    if (!signed) return gate(url.pathname, false);
    if (url.pathname === REMEMBER) {
      const out = new Response(null, { status: 303, headers: { Location: "/", ...PRIVATE } });
      keepCookies(expected).forEach(c => out.headers.append("Set-Cookie", c));
      return out;
    }
    if (cookie(request, KEEP) === "1" && env.VISITS) return report(env, url);
    return serve(request, env); // not Felipe's remembered browser: no such page

  }
  const res = await serve(request, env);
  const out = new Response(res.body, res);
  // Draft previews (*.workers.dev) never go into search results
  if (/\.workers\.dev$/.test(url.hostname)) out.headers.set("X-Robots-Tag", "noindex, nofollow");
  if (signed && cookie(request, KEEP) === "1" && (out.headers.get("content-type") || "").includes("text/html")) {
    keepCookies(expected).forEach(c => out.headers.append("Set-Cookie", c));
  }
  return out;
}

// The site itself (password gate + files); the default export below wraps it with the visit log.
async function handle(request, env) {
  {
    const password = env.SITE_PASSWORD;
    if (!password) return serve(request, env); // no secret set: the site is open, as before
    const url = new URL(request.url);
    if (!LOCKED && env.SITE_LOCKED !== "1") return open(request, env, url, await token(password));

    if (url.pathname === "/robots.txt") {
      return new Response("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain", ...PRIVATE } });
    }
    // The site's own fonts (free, Open Font License) stay open so the password screen can use them.
    if (OPEN.has(url.pathname) || url.pathname.startsWith("/fonts/")) return env.ASSETS.fetch(request);

    const expected = await token(password);

    if (url.pathname === LOGIN && request.method === "POST") {
      const form = await request.formData().catch(() => null);
      const next = safeNext(form && form.get("next"));
      const given = String((form && form.get("password")) || "");
      if (!same(await token(given), expected)) {
        await new Promise(r => setTimeout(r, 800)); // slows down guessing
        return gate(next, true);
      }
      return new Response(null, {
        status: 303,
        headers: {
          Location: next,
          "Set-Cookie": `${COOKIE}=${expected}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`,
          ...PRIVATE
        }
      });
    }

    if (url.pathname === DOOR || url.pathname.startsWith(DOOR + "/")) {
      const rest = safeNext(url.pathname.slice(DOOR.length) || "/");
      const out = new Response(null, { status: 303, headers: { Location: rest + url.search, ...PRIVATE } });
      if (!same(cookie(request, COOKIE), expected)) {
        out.headers.append("Set-Cookie", `${COOKIE}=${expected}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`);
      }
      return out;
    }

    if (!same(cookie(request, COOKIE), expected)) {
      return gate(safeNext(url.pathname + url.search), false);
    }

    // Visit report (worker/visits.js): only in Felipe's remembered browser
    if (url.pathname === "/__visitas" && cookie(request, KEEP) === "1" && env.VISITS) {
      return report(env, url);
    }

    // Signed in and asking to be remembered: this browser stays in for good
    if (url.pathname === REMEMBER) {
      const out = new Response(null, { status: 303, headers: { Location: "/", ...PRIVATE } });
      keepCookies(expected).forEach(c => out.headers.append("Set-Cookie", c));
      return out;
    }

    const res = await serve(request, env);
    // Signed-in copies stay in the visitor's own browser, never in a shared cache.
    const out = new Response(res.body, res);
    const cc = out.headers.get("Cache-Control");
    out.headers.set("Cache-Control", cc ? cc.replace(/\bpublic\b/, "private") : "private, no-cache");
    out.headers.set("X-Robots-Tag", "noindex, nofollow");
    // A remembered browser renews its 400 days on every page it opens
    if (cookie(request, KEEP) === "1" && (out.headers.get("content-type") || "").includes("text/html")) {
      keepCookies(expected).forEach(c => out.headers.append("Set-Cookie", c));
    }
    return out;
  }
}

// 3. Visit log around everything (worker/visits.js): pages, password screen, logins, in-page moves, ?ref= link codes.
export default {
  fetch(request, env, ctx) {
    return track(request, env, ctx, handle);
  }
};
