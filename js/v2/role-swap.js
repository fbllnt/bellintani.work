// Home title swap (Felipe, Dec 27 2026): the title under BELLINTANI® holds still, its letters fall away as another
// title drops in, holds, and changes back. Titles = S.tagline, then S.roleSwap (content.js). Timing and movement are the two
// blocks below, so a new motion reference only changes them. Nothing runs with reduced motion.
(() => {
  const HOLD = 4000;                // ms standing still between two changes
  const STEP = 24, LAG = 200;       // ms between letters; ms the new title waits for the old one to start leaving
  // Movement after Felipe's reference (pinterest.com/pin/1135470124814956427, MoMA "Fall Reveal" type): letter by letter,
  // left to right, everything falls. The old letter slants and flattens onto a line under the text; the new one drops
  // from above, slanted the other way, and stands up.
  const OUT = { origin: "50% 82%", time: 460, easing: "cubic-bezier(.6,0,.85,.45)",
    frames: [{ transform: "translateY(0) skewX(0deg) scaleY(1)" }, { transform: "translateY(.32em) skewX(36deg) scaleY(0)" }] };
  const IN = { origin: "50% 18%", time: 620, easing: "cubic-bezier(.16,1,.3,1)",
    frames: [{ transform: "translateY(-.4em) skewX(-40deg) scaleY(0)" }, { transform: "translateY(0) skewX(0deg) scaleY(1)" }] };

  const S = window.SITE || {}, b = document.querySelector('.tag b[data-bind="tagline"]');
  if (!b || !S.roleSwap?.length || matchMedia("(prefers-reduced-motion: reduce)").matches || !b.animate) return;
  const L = v => typeof v === "string" ? v : v[document.documentElement.lang.slice(0, 2)] || v.en;

  // Every title sits in the same cell (only one visible), so the block is as tall as the longest and nothing jumps.
  const layers = [S.tagline, ...S.roleSwap].map((v, k) => {
    const el = document.createElement("span");
    el.className = "rs-text"; el.textContent = L(v);
    if (k) { el.classList.add("rs-off"); el.setAttribute("aria-hidden", "true"); }
    return el;
  });
  const fx = document.createElement("span");
  fx.className = "rs-fx"; fx.setAttribute("aria-hidden", "true");
  b.textContent = ""; b.classList.add("rs"); b.append(...layers, fx);

  // Letters are copied from where the browser set them in the real text, so kerning and line breaks never shift.
  const letters = layer => {
    const node = layer.firstChild, box = b.getBoundingClientRect(), range = document.createRange(), list = [];
    [...node.data].reduce((at, ch) => {
      range.setStart(node, at); range.setEnd(node, at + ch.length);
      const r = range.getBoundingClientRect();
      if (ch.trim()) {
        const s = document.createElement("span");
        s.textContent = ch;
        s.style.cssText = `left:${r.left - box.left}px;top:${r.top - box.top}px;line-height:${r.height}px`;
        list.push(s);
      }
      return at + ch.length;
    }, 0);
    return list;
  };

  let now = 0, timer = 0, running = [], seen = false;
  const settle = () => {
    running.forEach(a => a.cancel()); running = []; fx.textContent = "";
    layers.forEach((el, k) => { el.classList.toggle("rs-off", k !== now); el.toggleAttribute("aria-hidden", k !== now); el.classList.remove("rs-moving"); });
  };
  const swap = () => {
    const next = (now + 1) % layers.length, from = letters(layers[now]), to = letters(layers[next]);
    fx.append(...from, ...to);
    layers[now].classList.add("rs-moving"); // the real text steps aside while its letter copies move
    const move = (list, m, delay) => list.map((s, i) => { s.style.transformOrigin = m.origin;
      return s.animate(m.frames, { duration: m.time, delay: delay + i * STEP, easing: m.easing, fill: "both" }); });
    running = [...move(from, OUT, 0), ...move(to, IN, LAG)];
    Promise.all(running.map(a => a.finished)).then(() => { now = next; settle(); plan(); }).catch(() => {});
  };
  const plan = () => { clearTimeout(timer); timer = 0; if (seen && !document.hidden) timer = setTimeout(swap, HOLD); };
  const stop = () => { clearTimeout(timer); timer = 0; settle(); };

  // Only while the title is on screen and the tab is in front.
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen ? (timer || running.length || plan()) : stop(); }).observe(b);
  document.addEventListener("visibilitychange", () => { stop(); plan(); });
  addEventListener("resize", () => { if (running.length) { stop(); plan(); } });
})();
