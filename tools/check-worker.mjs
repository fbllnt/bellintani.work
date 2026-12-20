// Local routing checks only. No Cloudflare credentials or network required.
import assert from "node:assert/strict";
import worker from "../worker/index.js";

const ASSETS = {
  fetch(request) {
    const path = new URL(request.url).pathname;
    return new Response(path, {
      status: path === "/" || path === "/p/globo/" ? 200 : 404,
      headers: { "Content-Type": "text/html", "Cache-Control": "public, max-age=60" }
    });
  }
};
const base = "https://bellintani.work";
const request = (path, options) => new Request(new URL(path, base), options);
const locked = { ASSETS, SITE_PASSWORD: "local-test" };
const page = "/p/globo/";
assert.equal((await worker.fetch(request(page), { ASSETS })).status, 200);
assert.equal((await worker.fetch(request("/p/missing/"), { ASSETS })).status, 404);
const draft = await worker.fetch(request("https://draft.example.workers.dev/p/draft/"), { ASSETS });
assert.equal(await draft.text(), "/");
const gate = await worker.fetch(request(page), locked);
assert.equal(gate.status, 401);
assert.equal(gate.headers.get("cache-control"), "no-store");
const login = await worker.fetch(request("/__entrar", {
  method: "POST",
  body: new URLSearchParams({ password: locked.SITE_PASSWORD, next: page })
}), locked);
assert.equal(login.status, 303);
assert.equal(login.headers.get("location"), page);
const cookie = login.headers.get("set-cookie").split(";")[0];
const response = await worker.fetch(request(page, { headers: { cookie } }), locked);
assert.equal(response.status, 200);
assert.match(response.headers.get("cache-control"), /private/);
assert.match(response.headers.get("x-robots-tag"), /noindex/);
console.log("PASS: public, missing, draft and gated routes, login, redirect and private cache.");
