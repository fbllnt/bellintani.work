// Blocks: split a word, an image or any drawing into many small square parts, and pour them into place.
// Kept for later (Felipe, Dec 21 2026: "guarde esse código de dividir algo em várias partes menores para outros
// momentos"). It first ran the footer's LET'S TALK as a pixel waterfall (commit 6af2e0f), after Nahuel Gerth's
// "Typographic waterfall"; the footer now pours whole letters instead (main.js). Not loaded by index.html: add
// <script src="js/v2/blocks.js?v=…"> before main.js when a page needs it, and keep it still with reduced motion.
//
// Use:
//   const B = window.BWBlocks;
//   const grid = B.fromText(letterEls, box)          // or B.fromImage(img, w, h, cell)
//   each frame: B.pour(ctx, grid, t, { fall, blue }) // t 0 → 1 (e.g. scroll progress); fall = px the blocks drop
(() => {
  const clamp = t => Math.min(1, Math.max(0, t));
  const ease = t => 1 - (1 - t) ** 3;
  // smooth 1D value noise with a fixed seed: neighbours move together, like water
  const hash = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const noise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i) * (1 - u) + hash(i + 1) * u; };

  // Lay a grid of `cell` px over a drawn canvas and keep every cell with ink (alpha) as a block.
  const sample = (off, cell, min = 380) => {
    const w = off.width, h = off.height, px = off.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, w, h).data;
    const at = (x, y) => px[(Math.min(h - 1, y | 0) * w + Math.min(w - 1, x | 0)) * 4 + 3];
    const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell), cells = [];
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
      const x = c * cell, y = r * cell;
      if (at(x + cell * .5, y + cell * .5) + at(x + cell * .25, y + cell * .25) + at(x + cell * .75, y + cell * .75) > min)
        cells.push({ c, r, x, y, k: 1 - r / rows });
    }
    return { cells, cols, rows, cell, w, h };
  };

  // A line of type: each letter element (inline-block spans) is redrawn off screen at its laid-out place.
  // box = the element holding the letters; cell defaults to font size / 24 (at least 3 px).
  const fromText = (letters, box, cell) => {
    const wr = box.getBoundingClientRect(), cs = getComputedStyle(letters[0]), fs = parseFloat(cs.fontSize);
    const off = document.createElement("canvas"), o = off.getContext("2d", { willReadFrequently: true });
    off.width = Math.ceil(wr.width); off.height = Math.ceil(wr.height);
    o.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`; o.fillStyle = "#fff"; o.textBaseline = "alphabetic";
    const m = o.measureText("H"), asc = m.fontBoundingBoxAscent ?? fs * .95, desc = m.fontBoundingBoxDescent ?? fs * .25;
    letters.forEach(l => {
      const r = l.getBoundingClientRect(), ch = l.textContent;
      o.fillText(cs.textTransform === "uppercase" ? ch.toUpperCase() : ch, r.left - wr.left, r.top - wr.top + (r.height - asc - desc) / 2 + asc);
    });
    return sample(off, cell || Math.max(3, Math.round(fs / 24)));
  };

  // A picture (img, video frame or canvas) scaled to w × h; transparent or dark areas can be skipped with `min`.
  const fromImage = (src, w, h, cell = 8, min = 380) => {
    const off = document.createElement("canvas"); off.width = w; off.height = h;
    off.getContext("2d").drawImage(src, 0, 0, w, h);
    return sample(off, cell, min);
  };

  // Draw one frame of the pour on a canvas sized grid.w × (grid.h + fall), word at the bottom.
  // Columns start on smooth noise; upper blocks come from higher, so each stream stretches and closes as it lands.
  const pour = (ctx, grid, t, { fall = 200, blue = "#1a2bff", ink = "#fff", spread = .45, span = .42 } = {}) => {
    const { cells, cols, cell } = grid, prog = [];
    for (let c = 0; c < cols; c++) prog[c] = ease(clamp((t - noise(c * .09) * spread) / span));
    const g = cell - (cell > 5 ? 1 : 0), land = [], drop = [];
    for (const q of cells) {
      const left = 1 - prog[q.c];
      if (left < .015) { land.push(q.x, q.y + fall); continue; }
      const y = q.y + fall - left * fall * (1.1 + q.k * .7 + noise(q.c * .5 + q.r * .13) * .25);
      if (y >= -cell) drop.push(q.x, y);
    }
    ctx.fillStyle = blue; for (let i = 0; i < drop.length; i += 2) ctx.fillRect(drop[i], drop[i + 1], g, g);
    ctx.fillStyle = ink; for (let i = 0; i < land.length; i += 2) ctx.fillRect(land[i], land[i + 1], cell, cell);
  };

  window.BWBlocks = { clamp, ease, hash, noise, sample, fromText, fromImage, pour };
})();
