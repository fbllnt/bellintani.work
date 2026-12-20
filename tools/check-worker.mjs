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
// Open door /2027_: signs in without the password and lands on the site
const door = await worker.fetch(request("/2027_"), locked);
assert.equal(door.status, 303);
assert.equal(door.headers.get("location"), "/");
assert.equal(door.headers.get("set-cookie").split(";")[0], cookie);
const doorDeep = await worker.fetch(request("/2027_/p/globo/"), locked);
assert.equal(doorDeep.headers.get("location"), page);
const doorEvil = await worker.fetch(request("/2027_//evil.example"), locked);
assert.equal(doorEvil.headers.get("location"), "/");
assert.equal((await worker.fetch(request("/2027"), locked)).status, 401);
assert.equal((await worker.fetch(request("/"), locked)).status, 401);
console.log("PASS: public, missing, draft and gated routes, login, redirect, private cache and the /2027_ door.");
