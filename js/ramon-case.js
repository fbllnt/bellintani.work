/* Ramón's original identity and credited photographs; isolated from other cases. */
(() => {
  const pad = n => String(n + 1).padStart(2, '0');
  const context = ({ L, esc, arwSvg, data }) => ({ L, esc, arwSvg, d: data, c: key => esc(L(data.copy[key])).replaceAll('*', ''), br: key => esc(L(data.copy[key])).replaceAll('\n', '<br>').replace(/\*([^*]+)\*/g, '<em>$1</em>') });
  // Scenes in rows: a wide scene alone, the others paired until their spans fill 12 columns.
  // Each piece grows by its own ratio, so every piece in a row has the same height (tops and bottoms meet).
  const sceneRows = (scenes, start, esc, L) => {
    const rows = []; let row = [], sum = 0;
    scenes.forEach((sc, i) => {
      const it = { sc, n: start + i };
      if (sc.wide) { if (row.length) rows.push(row); rows.push([it]); row = []; sum = 0; return; }
      row.push(it); sum += +sc.span || 6;
      if (sum >= 12) { rows.push(row); row = []; sum = 0; }
    });
    if (row.length) rows.push(row);
    const ratio = ar => { const [w, h] = String(ar || '3/2').split('/').map(Number); return h ? w / h : 1.5; };
    return rows.map(r => `<div class="rv-scene-row">${r.map(({ sc, n }) => `<figure class="rv-mockup rv-scene" style="--rv-ar:${ratio(sc.ar).toFixed(4)}"><img src="${esc(sc.src)}" alt="${esc(L(sc.cap))}" loading="lazy" style="aspect-ratio:${esc(sc.ar || '3/2')}"><figcaption class="mono">${pad(n)} · ${esc(L(sc.cap))}</figcaption></figure>`).join('')}</div>`).join('');
  };
  function sequence(x) {
    const {d,c,esc,L,arwSvg}=x;
    return `<figure class="rv-sequence rv-triptych" data-rv-sequence><div class="rv-reel-photos">${[0,3,6].map((n,i)=>`<button type="button" class="rv-open-photo" data-rv-slot="${i}" data-rv-photo="${n}" aria-label="${c('viewPhoto')} ${pad(n)}"><img src="${esc(d.photos[n].src)}" alt="${esc(L(d.photos[n].alt))}" loading="lazy"><span class="rv-photo-number mono" aria-hidden="true">${pad(n)}</span></button>`).join('')}</div><figcaption class="rv-sequence-bar mono"><span>${c('openHint')}</span><button type="button" data-rv-play aria-pressed="false">${c('pause')}</button><span class="rv-frame-nav"><button type="button" data-rv-prev aria-label="${c('prev')}">${arwSvg('prev')}</button><button type="button" data-rv-next aria-label="${c('next')}">${arwSvg('next')}</button></span></figcaption></figure>`;
  }
  function render(args) {
    const x = context(args), { d, c, br, esc, L, arwSvg } = x;
    const sections = ['idea', 'system', 'photography', 'applications', 'originals'];
    const image = (src, alt, cls = '') => `<img class="${cls}" src="${esc(src)}" alt="${alt}" loading="lazy">`;
    return `<div class="rv-case"><nav class="rv-jump mono" aria-label="${c('nav')}"><div class="rv-tabs">${sections.map((s, i) => `<button type="button" data-rv-jump="${s}"${i === 0 ? ' aria-current="location"' : ''}><span>${pad(i)}</span>${c(s === 'originals' ? 'boardsLabel' : s)}</button>`).join('')}</div></nav>
    <section class="rv-section rv-idea" id="rv-idea" data-rv-section="idea"><div class="rv-section-heading"><p class="mono">01 · ${c('idea')}</p><h2 class="chap-h">${br('ideaHead')}</h2></div><div class="rv-eq">${d.assets.equation.map((q, i) => `${i ? `<span class="rv-eq-op" aria-hidden="true">${i === 1 ? '+' : '='}</span>` : ''}<figure style="--h:${(q.h / 516).toFixed(3)}"><div>${image(q.src, esc(L(q.cap)))}</div><figcaption class="mono">${esc(L(q.cap))}</figcaption></figure>`).join('')}</div><div class="rv-idea-copy"><p>${c('ideaText')}</p><ol class="rv-equation mono"><li>${c('accent')}</li><li>${c('lens')}</li></ol></div><button type="button" class="rv-camera" data-rv-invert aria-pressed="false" aria-label="${c('invert')}">${image(d.assets.symbol, c('symbol'))}<span class="rv-camera-cue mono">${c('invert')} ↔</span></button></section>
    <section class="rv-section" id="rv-system" data-rv-section="system"><div class="rv-section-heading"><p class="mono">02 · ${c('system')}</p><h2 class="chap-h">${br('systemHead')}</h2></div><p class="rv-section-note">${c('systemText')}</p><div class="rv-lockups"><figure class="rv-lockup rv-lockup-wide">${image(d.assets.wordmark, c('wordmark'), 'rv-white-source')}<figcaption class="mono">01 · ${c('wordmark')}</figcaption></figure><figure class="rv-lockup rv-lockup-dark">${image(d.assets.symbol, c('symbol'))}<figcaption class="mono">02 · ${c('symbol')}</figcaption></figure><figure class="rv-lockup rv-lockup-signature">${image(d.assets.signature, c('signature'), 'rv-white-source')}<figcaption class="mono">03 · ${c('signature')}</figcaption></figure>${[['line', 'lockup-line'], ['markName', 'lockup-mark-name'], ['vertical', 'lockup-vertical'], ['plate', 'lockup-plate']].map(([k, f], i) => `<figure class="rv-lockup rv-lockup-half${i > 1 ? ' rv-lockup-tall' : ''}">${image(`images/ramon/${f}.png`, c(k))}<figcaption class="mono">${pad(i + 3)} · ${c(k)}</figcaption></figure>`).join('')}<figure class="rv-lockup-photo">${image(d.assets.overPhoto, c('overPhoto'))}<figcaption class="mono">${pad(7)} · ${c('overPhoto')}</figcaption></figure></div></section>
    <section class="rv-section rv-colour" id="rv-photography" data-rv-section="photography"><div class="rv-section-heading"><p class="mono">03 · ${c('photography')}</p><h2 class="chap-h">${br('photoHead')}</h2></div><p class="rv-section-note">${c('photoText')}</p><div class="rv-reel-lead">${sequence(x)}</div><div class="rv-photo-layout"><figure class="rv-phone-figure"><div class="rv-phone"><div class="rv-phone-speaker" aria-hidden="true"></div><div class="rv-phone-head">${image(d.assets.wordmark, 'Ramón', 'rv-white-source')}<span aria-hidden="true">☰</span></div><div class="rv-phone-grid">${d.photos.map((ph, i) => `<button type="button" data-rv-photo="${i}" aria-label="${c('viewPhoto')} ${pad(i)}">${image(ph.src, esc(L(ph.alt)))}</button>`).join('')}</div><p class="rv-phone-foot mono">TORONTO / PHOTOGRAPHY</p></div><figcaption class="mono">${c('phone')}</figcaption></figure><div class="rv-colour-sequence"><p class="mono rv-sequence-label">${c('sequence')} · ${pad(d.photos.length - 1)}</p><p class="rv-photo-invite">${c('photoInvite')}</p><div class="rv-photo-links mono"><a href="https://ramonvasconcelos.com/" target="_blank" rel="noopener">${c('visit')} ${arwSvg('external')}</a></div></div></div><p class="rv-credit mono">${c('photoCredit')}</p></section>
    <section class="rv-section rv-applications" id="rv-applications" data-rv-section="applications"><div class="rv-section-heading"><p class="mono">04 · ${c('applications')}</p><h2 class="chap-h">${br('appHead')}</h2></div><p class="rv-section-note">${c('appText')}</p><div class="rv-mockups">${d.assets.mockups.map((src, i) => `<figure class="rv-mockup${i === 0 ? ' rv-mockup-lead' : ''}">${image(src, c('paper'))}<figcaption class="mono">${pad(i)} · ${c('paper')}</figcaption></figure>`).join('')}${sceneRows(d.assets.scenes || [], d.assets.mockups.length, esc, L)}</div><p class="mono rv-credit">${c('mockupNote')}</p></section>
    <section class="rv-section rv-originals" id="rv-originals" data-rv-section="originals" aria-labelledby="rv-originals-title"><div class="rv-section-heading"><p class="mono">05 · ${c('boardsLabel')}</p><h2 class="chap-h" id="rv-originals-title">${br('originals')}</h2></div><details class="rv-boards"><summary class="mono"><span>${c('openBoards')}</span><span class="muted">${d.boards.length}</span><span aria-hidden="true">↓</span></summary><p class="mono muted rv-boards-hint">${d.boards.length} ${c('boardsHint')}</p><div class="rv-board-grid">${d.boards.map((b,i)=>`<button type="button" data-rv-board="${i}" aria-label="${c('originals')} ${pad(i)}">${image(b.src,c('originals')+' '+pad(i))}<span class="mono">${pad(i)}</span></button>`).join('')}</div><p class="mono rv-credit">${c('originalNote')}</p></details></section>
    <dialog class="rv-view" aria-label="${c('photography')}"><div class="rv-view-top mono"><span data-rv-count></span><div class="rv-view-actions"><a data-rv-site href="https://ramonvasconcelos.com/" target="_blank" rel="noopener">${c('visitShort')} ${arwSvg('external')}</a><button type="button" data-rv-close>${c('close')} ${arwSvg('close')}</button></div></div><div class="rv-view-stage"><img alt=""></div><div class="rv-view-bottom mono"><button type="button" data-rv-back>${arwSvg('prev')}${c('prev')}</button><span data-rv-caption></span><button type="button" data-rv-forward>${c('next')}${arwSvg('next')}</button></div></dialog></div>`;
  }
  function setup({ root, data, L, reduced }) {
    const ac = new AbortController(), signal = ac.signal, c = k => String(L(data.copy[k])).replaceAll('*', '');
    const timers = [], observers = [], dlg = root.querySelector('.rv-view');
    const all = sel => [...root.querySelectorAll(sel)];
    let group = data.photos, current = 0;
    const show = () => { const ph = group[current], im = dlg.querySelector('img');im.src = ph.src;im.alt = L(ph.alt) || c('originals');dlg.querySelector('[data-rv-count]').textContent = `${pad(current)} / ${pad(group.length - 1)}`;dlg.querySelector('[data-rv-caption]').textContent = group === data.photos ? c('photoCredit') : `${c('originals')} · ${pad(current)}`;dlg.querySelector('[data-rv-site]').hidden=group!==data.photos;dlg.setAttribute('aria-label',c(group===data.photos?'photography':'originals')); };
    const step = dir => {current = (current + dir + group.length) % group.length;show();};
    const open = (items, index) => { group = items;current = index;show();dlg.showModal(); };
    all('[data-rv-photo]').forEach(b => b.addEventListener('click', () => open(data.photos, +b.dataset.rvPhoto), { signal }));
    all('[data-rv-board]').forEach(b => b.addEventListener('click', () => open(data.boards, +b.dataset.rvBoard), { signal }));
    dlg.querySelector('[data-rv-close]').addEventListener('click', () => dlg.close(), { signal });
    dlg.querySelector('[data-rv-back]').addEventListener('click', () => step(-1), { signal });
    dlg.querySelector('[data-rv-forward]').addEventListener('click', () => step(1), { signal });
    dlg.addEventListener('keydown', e => {if(e.key === 'ArrowRight' || e.key === 'ArrowLeft'){e.preventDefault();step(e.key === 'ArrowRight' ? 1 : -1);}}, { signal });
    let startX = 0;dlg.addEventListener('touchstart', e => {startX = e.changedTouches[0].clientX;}, {passive:true, signal});
    dlg.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - startX;if(Math.abs(dx)>45)step(dx<0?1:-1);}, {passive:true, signal});
    // The page-colour band above the chapter bar only belongs while the bar is stuck at the top; in place it would paint over the title and fact sheet
    const jump = root.querySelector('.rv-jump'), rv = root.querySelector('.rv-case');
    if (jump && rv) { const stick = () => jump.classList.toggle('stuck', jump.getBoundingClientRect().top - rv.getBoundingClientRect().top > 1); stick(); addEventListener('scroll', stick, { passive: true, signal }); addEventListener('resize', stick, { signal }); }
    all('[data-rv-jump]').forEach(b => b.addEventListener('click', () => root.querySelector(`#rv-${b.dataset.rvJump}`).scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'}), {signal}));
    if(window.IntersectionObserver){const io = new IntersectionObserver(es => {for(const e of es)if(e.isIntersecting)all('[data-rv-jump]').forEach(b => { if (b.dataset.rvJump === e.target.dataset.rvSection) { b.setAttribute('aria-current', 'location'); const t = b.parentElement; if (t.scrollWidth > t.clientWidth) t.scrollTo({ left: b.offsetLeft - (t.clientWidth - b.offsetWidth) / 2, behavior: reduced ? 'instant' : 'smooth' }); } else b.removeAttribute('aria-current'); });}, {rootMargin:'-15% 0px -60% 0px'});all('[data-rv-section]').forEach(s=>io.observe(s));observers.push(io);}
    all('[data-rv-invert]').forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));},{signal}));
    data.photos.forEach(ph => {const im = new Image();im.src = ph.src;});
    all('[data-rv-sequence]').forEach(box => {
      let indices=[0,3,6], paused=reduced, visible=false, hovered=false, focused=false, slot=0, next=1;
      const strip=box.querySelector('.rv-reel-photos'),buttons=[...strip.querySelectorAll('[data-rv-slot]')],play=box.querySelector('[data-rv-play]');
      const paint=i=>{const n=indices[i],ph=data.photos[n],button=buttons[i],im=button.querySelector('img');im.src=ph.src;im.alt=L(ph.alt);button.dataset.rvPhoto=n;button.setAttribute('aria-label',`${c('viewPhoto')} ${pad(n)}`);button.querySelector('.rv-photo-number').textContent=pad(n);};
      const sync=()=>{play.textContent=c(paused?'play':'pause');play.setAttribute('aria-pressed',String(paused));};
      const step=dir=>{indices=indices.map(n=>(n+dir+data.photos.length)%data.photos.length);buttons.forEach((_,i)=>paint(i));next=(indices[0]+1)%data.photos.length;sync();};
      play.addEventListener('click',()=>{paused=!paused;sync();},{signal});
      
      box.querySelector('[data-rv-prev]').addEventListener('click',()=>step(-1),{signal});box.querySelector('[data-rv-next]').addEventListener('click',()=>step(1),{signal});
      strip.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')hovered=true;},{signal});strip.addEventListener('pointerleave',()=>{hovered=false;},{signal});
      strip.addEventListener('focusin',()=>{focused=true;},{signal});strip.addEventListener('focusout',()=>{focused=strip.contains(document.activeElement);},{signal});
      strip.addEventListener('pointerdown',()=>{hovered=true;},{signal});strip.addEventListener('pointerup',e=>{if(e.pointerType==='touch')hovered=false;},{signal});strip.addEventListener('pointercancel',()=>{hovered=false;},{signal});
      if(window.IntersectionObserver){const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;},{threshold:.15});io.observe(box);observers.push(io);}else visible=true;
      timers.push(setInterval(()=>{if(!visible||paused||document.hidden||dlg.open)return; /* always playing (Felipe, Nov 16 2026): hover and focus no longer pause it */while(indices.includes(next))next=(next+1)%data.photos.length;indices[slot]=next;paint(slot);next=(next+1)%data.photos.length;slot=(slot+1)%buttons.length;},750));sync();
    });
    return () => {ac.abort();timers.forEach(clearInterval);observers.forEach(o=>o.disconnect());if(dlg.open)dlg.close();};
  }
  window.RamonCase = { render, setup };
})();
