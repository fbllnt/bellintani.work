// Password screen shown before anything on the site (Felipe, Dec 2 2026: "add password to my website and make all
// content private"). Self-contained: inline styles, the B® drawn inline, only the Google Fonts the site already uses.
// English first; PT when the visitor already chose PT on the site (localStorage "lang", same key as main.js).
const B = '<svg viewBox="4 2 28 28" aria-hidden="true"><path fill="currentColor" d="M7.05 27.84V4.16H15.58Q18.05 4.16 19.94 4.9Q21.84 5.65 22.92 7.2Q24 8.76 24 11.16Q24 12.25 23.39 13.29Q22.78 14.34 21.7 15.22Q23.26 16.07 24.1 17.44Q24.95 18.81 24.95 20.8Q24.95 23.07 23.9 24.64Q22.85 26.22 21.01 27.03Q19.16 27.84 16.76 27.84ZM13.14 22.33H16.02Q17.13 22.33 17.79 21.72Q18.45 21.11 18.45 20.16Q18.45 19.21 17.79 18.66Q17.13 18.1 16.02 18.1H13.14ZM13.14 13.12H15.14Q16.22 13.12 16.9 12.58Q17.57 12.04 17.57 11.06Q17.57 10.08 16.9 9.54Q16.22 9 15.14 9H13.14ZM27.67 8.12Q27.23 8.12 26.85 7.96Q26.47 7.79 26.18 7.5Q25.89 7.21 25.72 6.83Q25.56 6.45 25.56 6.01Q25.56 5.57 25.72 5.18Q25.89 4.8 26.18 4.51Q26.47 4.22 26.85 4.06Q27.23 3.89 27.67 3.89Q28.11 3.89 28.49 4.06Q28.88 4.22 29.17 4.51Q29.46 4.8 29.62 5.18Q29.79 5.57 29.79 6.01Q29.79 6.45 29.62 6.83Q29.46 7.21 29.17 7.5Q28.88 7.79 28.49 7.96Q28.11 8.12 27.67 8.12ZM27.67 7.55Q28.13 7.55 28.48 7.36Q28.83 7.17 29.02 6.82Q29.21 6.47 29.21 6.01Q29.21 5.54 29.02 5.19Q28.83 4.85 28.48 4.65Q28.13 4.46 27.67 4.46Q27.21 4.46 26.86 4.65Q26.52 4.85 26.33 5.19Q26.14 5.54 26.14 6.01Q26.14 6.47 26.33 6.82Q26.52 7.17 26.86 7.36Q27.21 7.55 27.67 7.55ZM26.86 7.02V4.85L27.76 4.85Q28.13 4.85 28.36 5.05Q28.6 5.26 28.6 5.59Q28.6 5.8 28.49 5.97Q28.39 6.14 28.21 6.23L28.68 7.02H28.03L27.63 6.33H27.43V7.02ZM27.43 5.81H27.73Q27.84 5.81 27.92 5.75Q27.99 5.69 27.99 5.59Q27.99 5.49 27.92 5.43Q27.84 5.37 27.73 5.37H27.43Z"/></svg>';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function gatePage({ next = "/", wrong = false } = {}) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>Bellintani</title>
<meta property="og:title" content="Bellintani">
<meta property="og:site_name" content="Bellintani">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@900&family=JetBrains+Mono:wght@300;400&display=swap">
<style>
:root{--bg:#fff;--fg:#0a0a0a;--mute:#6e6e6e;--line:#e2e2e2;--blue:#1a2bff;--side:clamp(16px,2.2vw,32px);
  --sans:Figtree,system-ui,sans-serif;--mono:"JetBrains Mono",ui-monospace,monospace}
*{box-sizing:border-box}
html,body{height:100%}
body{margin:0;background:var(--bg);color:var(--fg);font-family:var(--mono);-webkit-font-smoothing:antialiased;
  display:grid;grid-template-rows:auto 1fr auto;min-height:100svh;padding:calc(20px + env(safe-area-inset-top,0px)) var(--side) calc(20px + env(safe-area-inset-bottom,0px))}
::selection{background:var(--fg);color:var(--bg)}
.k{font:300 10px/1.4 var(--mono);text-transform:uppercase;letter-spacing:.04em;display:flex;justify-content:space-between;gap:16px}
.k span:last-child{color:var(--mute)}
main{align-self:center;width:100%;max-width:560px}
.mark{display:flex;align-items:flex-start;line-height:0;margin-bottom:clamp(28px,5vw,48px)}
.mark svg{width:clamp(72px,11vw,120px);height:auto}
h1{margin:0 0 clamp(20px,3vw,32px);font:900 clamp(34px,6vw,72px)/.92 var(--sans);letter-spacing:-.045em;text-transform:uppercase}
p{margin:0 0 28px;font:400 clamp(15px,1.25vw,18px)/1.6 var(--mono);max-width:42ch}
form{display:flex;border-bottom:1px solid var(--fg)}
input{flex:1;min-width:0;border:0;background:none;color:var(--fg);font:400 18px/1 var(--mono);padding:14px 0;outline:none;letter-spacing:.06em}
input::placeholder{color:var(--mute);letter-spacing:0}
button{border:0;background:none;color:var(--fg);font:400 12px/1 var(--mono);text-transform:uppercase;letter-spacing:.06em;padding:14px 0 14px 16px;cursor:pointer;display:flex;align-items:center;gap:10px}
button svg{width:18px;height:10px;transition:translate .25s}
button:hover,button:focus-visible{color:var(--blue)}
button:hover svg,button:focus-visible svg{translate:4px 0}
form:focus-within{border-color:var(--blue)}
:focus-visible{outline:2px solid var(--blue);outline-offset:3px}
input:focus-visible{outline:none}
.err{margin-top:12px;font:300 13px/1.4 var(--mono);text-transform:uppercase;color:var(--blue);min-height:1.4em}
.shake{animation:sh .4s}
@keyframes sh{20%,60%{translate:-6px 0}40%,80%{translate:6px 0}}
@media (prefers-reduced-motion:reduce){.shake{animation:none}button svg{transition:none}}
</style>
</head>
<body>
<div class="k"><span>Bellintani</span><span data-t="private">Private</span></div>
<main>
  <div class="mark">${B}</div>
  <h1 data-t="title">This portfolio is private</h1>
  <p data-t="lead">Enter the password you received to see the work.</p>
  <form method="post" action="/__entrar"${wrong ? ' class="shake"' : ""}>
    <input type="hidden" name="next" value="${esc(next)}">
    <label for="pw" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)" data-t="label">Password</label>
    <input id="pw" name="password" type="password" autocomplete="current-password" required autofocus placeholder="Password" data-p="label">
    <button type="submit"><span data-t="go">Enter</span><svg viewBox="0 0 18 10" aria-hidden="true"><path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></button>
  </form>
  <div class="err" role="alert">${wrong ? '<span data-t="wrong">Wrong password. Try again.</span>' : ""}</div>
</main>
<div class="k"><span>bellintani.work</span><span>©${new Date().getUTCFullYear()}</span></div>
<script>
(function(){
  var f=document.querySelector('input[name=next]');
  if(f&&location.hash&&f.value.indexOf('#')<0)f.value+=location.hash;
  var l;try{l=localStorage.getItem('lang')}catch(e){}
  if(l!=='pt')return;
  document.documentElement.lang='pt-BR';
  var T={private:'Privado',title:'Este portfólio é privado',lead:'Digite a senha que você recebeu para ver os trabalhos.',label:'Senha',go:'Entrar',wrong:'Senha errada. Tente de novo.'};
  document.querySelectorAll('[data-t]').forEach(function(e){if(T[e.dataset.t])e.textContent=T[e.dataset.t]});
  document.querySelectorAll('[data-p]').forEach(function(e){e.placeholder=T[e.dataset.p]});
})();
</script>
</body>
</html>`;
}
