## Atualização aprovada em 4 de novembro de 2026

Felipe pediu remover as disciplinas dos cases. Foram removidas também do Sobre para evitar repetição. Manter serviços na homepage, filtros de trabalhos, hashtags, ficha técnica, introdução, números e materiais. Não restaurar `.case-disc` nem os antigos arrays `disciplines`; esta decisão substitui as referências anteriores abaixo. A navegação agora usa `/p/<slug>/` com History API e aceita os antigos links `#p-`. Executar `node tools/check-site.mjs` antes de publicar.

## V3 is the live site (Felipe, Dec 22 2026: "a gente vai com essa V3 agora, ela é a definitiva")

`<html class="v3">` + css/v3/v3.css + the `V3` consts in main.js (reference: fob.wearemotto.com). The home opens on a
full-screen showreel (images/v3/showreel-N.* plus a 960px phone copy showreel-N-m.* picked by `<source media>`, ~1-1.5s shots, rename on every rebuild; a white first screen shows only when play() is refused, e.g. iPhone Low Power Mode), the bento replaces the work list
(stills, loop only on mouse over, loops preloaded near the screen), every case opens on a full-screen cover with the title
over it (crop allowed ONLY on this cover), fixed Résumé button bottom left. Covers and showreel shots carry NO text or logo
of their own (centred symbols like Globo, SCRV*, DISORD/AIR are fine); a cover film's poster is its own first frame.
Cover picks: `V3IMG` (stills) and `V3COVER` (film + poster) in main.js. Felipe will regenerate cover films later.
The previous live site (v1) is kept on branch `rascunho/v1-backup` (preview v1-backup-bellintani-work...). V4 draft unused.

## Agency years + cover pattern (Felipe, Dec 23 2026: "aprovado", LIVE)

- Dec 24 2026 (Felipe: "coloca tudo no ar ... qualquer coisa a gente esconde"): Agency years LIVE again with 5 agencies; the 5th is Unilever (U-Studio), slug unilever-u-studio, 10 Rexona pieces from his Drive (Rexona by Anitta, carnival 2020; #MovimentaEmCasa), originals in advertising/pecas/ustudio/. Its years and role are still "?" (hidden by showMissing) until Felipe gives them. Never mention OLIVER. To hide again: `hidden: true, draft: true` on each agency.

- Home section "Agency years / Anos de agência" (#agencies, below Selected work): one row per agency (Wunderman, AgênciaClick Isobar, Euro RSCG 4D, Lew'Lara\TBWA), each a page `agency: true` with a VERTICAL bento that never crops (bentoLay() sizes tiles by the piece ratio) and a full-screen viewer that opens at max size (left third = previous, rest = next, Esc/✕). Euro RSCG 4D is the "laboratório" for layout tests. age.isobar work counts as AgênciaClick Isobar. Originals in project files advertising/pecas/<agency>/.
- Cover pattern (home + every project): title block bottom left 96px from the bottom; small down arrow bottom centre 10px (`.v3-cue`, click scrolls past the cover); key guide (Esc, ← →) bottom right 30px (white, black on light covers); logo and menu on one line 16px from the top.
- Home first screen: showreel on every screen, white text (Felipe, Dec 24 2026: "trazer o reel de volta para o mobile", text sizes unchanged; replaces the white page on portrait phones). Upright screens play `showreel-N-p.*`, framed shot by shot by `tools/reel-portrait.py`: rebuild it with every reel. BELLINTANI® = 40% of the width on landscape, full width on portrait; name→title gap = title→text gap.
- Résumé lives in the top menu (no fixed box, no Let's talk corner, no "Copy email"); scrolling up brings back only the top bar.

## Gig Posters (Felipe, Dec 22 2026: "O Dirty Projectors vai virar um sub-item ... de um novo projeto que vai chamar Gig Posters")

A brand page with cases (same system as Globo / Housecall Pro), in Dirty Projectors' old place in the work order (after XP Inc.).
Cases: 01 Dirty Projectors (moved in whole; /p/dirty-projectors/ redirects to /p/gig-posters/#dirty-projectors), 02 Two Door
Cinema Club (Circo Voador, Rio, 28.03.17, Queremos! night; ONE poster for the double bill with Jimmy Eat World, so Jimmy Eat World
is inside that case, not a case of its own). Same day (Felipe: "o Explosions in the Sky pode entrar também ... e o DJ Shadow pode voltar e entrar também"):
03 Explosions in the Sky and 04 DJ Shadow (no longer hidden) moved inside too; their /p/<slug>/ addresses redirect. Two Door material: Google Drive "TWO DOOR CINEMA CLUB" (FINAL vector PDF rendered at
300 dpi, type-only .ai, FOTOS: Louder show photos, WhatsApp prints, @queremos screenshots). The old type-only route
(`two_door_fb.pdf`) stays OFF the page (Felipe: keep only the new one, the melting hand). Role = Graphic Designer / Illustrator,
show photos credited "photo: Louder" (Felipe, Dec 22 2026). COVER / HIGHLIGHT RULE (Felipe: "sempre que um post tiver que ser
escolhido para capa ou destaque, usa o Dirty Projectors"): the brand cover, V3 cover and bento still are Dirty Projectors
(`images/v3/4k/dirty-print-detail.jpg`); the bento loop (Felipe picked option C, Dec 22 2026: "use só fotos dos shows + público") = short crossfaded clips from the show films (DP Cine Joia first, Two Door, Jimmy Eat World, Queremos! TV crowd, DJ Shadow), no posters or text. Approved ("Aprovado") and LIVE Dec 22 2026.

## FIO (Felipe, Dec 5 2026; live; 7th in the work order, after CoreHi, since Dec 22 2026)

Felipe's own engine: a song + a script + drawings become a film drawn by one line of ink (code in his estudio-fio
project, not in this repo). On the site it is a brand page with cases, in the work list right after XP Inc. (was first Dec 5 2026; Felipe Dec 8 2026 put Globo first and FIO after XP):
the FIO page = header, intro, the technical part (engine, song-to-film pipeline, model test); then one case per song
("blocks for each music", not a menu): 01 Wait — M83 (both full films, style frames, v1 vs v2), 02 the next one, a
high-energy rock song (Pearl Jam or Nirvana): HIDDEN since Dec 20 2026 (Felipe: "esconder do portfolio"; `hidden: true` on the case, which main.js and build-pages now honour for cases). Role is Felipe's words:
Ideation / Concepting / Vibe Coding / Art Direction / Design. Copy says these are first tryouts, more videos and music
to come. Cover = the Seedream drawing of the eyes under the crown of thorns (shot 34), animated with Kling v4 in
FLORA (she looks at the viewer), slowed 0.6x and played as a boomerang. FLORA videos are expensive: never start one
without Felipe asking. Approved ("aprovado") and live Dec 5 2026. The brand page opens with a `resultLink` (blue button + thumb) that opens the Wait case in place.

## Password (Felipe, Dec 2 2026: "add password to my website and make all content private")

OPEN SINCE Dec 24 2026 (Felipe: "pode retirar a senha", "pode aparecer no google tb", "pode aparecer em qualquer lugar ... aliás, DEVE"):
`const LOCKED = false` in worker/index.js serves the whole site publicly: no password screen, no noindex header, the static
robots.txt (Allow all + sitemap), real link previews. The secret SITE_PASSWORD stays set so /__visitas and /__lembrar keep
their check; /2027_ and /2027_?ref= links still redirect into the site and log the code. *.workers.dev previews get noindex.
Hidden/draft projects stay out (main.js, build-pages, sitemap). To lock again: `LOCKED = true` + push, or the Worker variable
`SITE_LOCKED=1` in the Cloudflare dashboard (no push). The text below describes the locked mode.

The whole site sits behind a password checked in the Worker (worker/index.js + worker/gate.js, `run_worker_first: true`):
pages, images, films, /p/ links, sitemap all answer with the password screen until the visitor enters it once (cookie
`bw_pass`, 30 days). Only favicon.svg, apple-touch-icon.png and robots.txt (Disallow all) stay open. The password is the
Worker secret `SITE_PASSWORD` (Cloudflare dashboard > Workers > bellintani-work > Settings > Variables and Secrets);
To set or change it: Actions > "Set site password" > Run workflow (.github/workflows/set-password.yml), or the dashboard.
never write it in the repo, memory or chat. Changing it signs everyone out; deleting it opens the site again.
Felipe's own browser (Dec 5 2026): opening bellintani.work/__lembrar once (signing in if asked) sets `bw_pass` +
`bw_keep` for 400 days, renewed on every page, so that browser is never asked again. Others keep the 30 days.
Open door (Felipe, Dec 20 2026): bellintani.work/2027_ lets anyone in without the password (sets the normal 30-day
`bw_pass` and redirects to the site; /2027_/p/<slug>/ lands on that project). bellintani.work itself still asks for
the password. `DOOR` in worker/index.js; tested in tools/check-worker.mjs.

## SEO (Felipe, Dec 24 2026: "faça tb um trabalho de SEO completo no site")

- tools/build-pages.mjs writes, for the home (into index.html between `<!--ssr-->` markers, committed) and every /p/ page,
  a block a crawler without JavaScript can read (heading, story, facts, chapters, cases, links to every project); an inline
  script removes it at once, so visitors never see it. Rebuild after content changes (`node tools/build-pages.mjs`).
- Titles: home "Felipe Bellintani — Senior Art Director & Brand Designer"; projects "Title · first two scope parts — Felipe
  Bellintani" (`titleOf` in build-pages = `pageTitle` in main.js; keep both the same). Descriptions in content.js `description`.
- JSON-LD: Person + WebSite + ProfilePage on the home; CreativeWork (+ cases as hasPart) + BreadcrumbList per project.
- sitemap.xml with lastmod and each page's images; robots.txt allows all, blocks /__. Link preview card images/og-2612.jpg.
- Old case addresses (/p/<case>/) are noindex redirect stubs whose canonical is the brand page.

## Visits (Felipe, Dec 20 2026: "sim" to visit analytics; match visits to the jobs he applies to)

The Worker logs every page it serves to the D1 database `bellintani-visitas` (id 1114310d-69b7-4790-8a97-390cc0a79fad,
binding `VISITS`; worker/visits.js wraps worker/index.js): password screen, wrong password, login, /2027_ door, pages,
404s and in-page moves between projects (a small script the Worker adds to each page posts to `/__v`). Per row: time,
path, `ref` link code, referring host, country/region/city, network organisation (`cf.asOrganization`), device,
browser, OS, language, a daily visitor hash (IP + browser + day, never the IP). Not logged: Felipe's remembered browser
(`bw_keep`), *.workers.dev previews, bots, files. Job links: `bellintani.work/2027_?ref=<company>-<role>` (lowercase,
a-z 0-9 . _ -); the code is kept 30 days in the cookie `bw_ref`, so every later page carries it. Report:
bellintani.work/__visitas in Felipe's remembered browser only. Counters start Dec 21 2026 00:00 São Paulo (`COUNT_FROM` in worker/visits.js; Felipe: "vamos zerar os contadores, vale à partir de hoje"); older rows stay in D1 but neither the report nor the career hub reads them. Claude can query it with the Cloudflare MCP
(`d1_database_query`). Since Dec 25 2026 (Felipe: people clearly separate from robots, with detail) the report
shows people and robots apart (robot = hosting network in `HOSTING`, wp-/.env/.git probes, or only the password screen;
Claude's Anthropic checks are neither; robots get no beacon; `?ref=` links are never filtered). Same split when reading D1
by hand and in the Hub. Cloudflare Web Analytics is the second view: its beacon is added by the Worker (`BEACON` in
worker/visits.js, same skip rules, so Felipe's own browser is never counted); the dashboard setting for the site must stay
on "Enable with JS Snippet installation" (automatic injection would count him again and drop EU visitors).

## Résumé downloads (Felipe, Dec 21 2026: "um link para baixar o meu currículo nas versões disponíveis e mantenha eles sempre atualizados")

The home (a quiet line under the intro), the footer contact row and the About "Contact" block link the PDFs in `cv/`:
`Felipe_Bellintani_Resume_EN.pdf`, `Felipe_Bellintani_Curriculo_PT.pdf` and `Felipe_Bellintani_Selected_Work.pdf` (home only).
They are byte-for-byte copies of the files in the project files folder `carreira/` (the career hub uses the same ones).
Names never change, so the links never change. WHENEVER a CV in `carreira/` is updated: `sh tools/sync-cv.sh`, commit,
push to main (no preview needed), then download each PDF from the live site through /2027_ and compare its sha256 with
`carreira/`. Each page language shows only its own CV (Felipe, Dec 21 2026: "o CV PT pode aparecer somente na versão em português, para o inglês a mesma coisa"): EN pages link Resume_EN, PT pages Curriculo_PT. A CV fix always lands in `carreira/` first (keep the old file in `carreira/_versoes-antigas/`); the script refuses to overwrite a newer site copy with an older `carreira/` file. Data in `cv` / `workPdf` of content.js. Tailored per-job CVs (e.g. Resume_Clara) and the superseded
Senior_Brand_Visual_Designer_Resume stay off the site. The PDFs sit behind the password like everything else (/2027_ opens them).

## Result and AI lines (Felipe, Dec 21 2026)

A case (or sub-case) may end with `result: { en, pt }` (role · what shipped · a number) and `aiNote: { en, pt }` (what the
AI did), rendered by `outro()` in main.js as `.case-outro` after the gallery. Only cases with a real number get a result
line; the rest have none on purpose (Felipe: "o visual/design é o mais relevante"). AI tools (`*`) only where he used AI:
SCRV, DMA and Logofolio used none (Dec 21 2026), so they are out of the AI filter. Ramón has *Claude Code + *Flora.AI since Dec 22 2026 (Felipe; the application mockups and the board upscale), so it is in the AI filter. CoreHi has *Flora.AI since Dec 22 2026 (Felipe: yes, he used FLORA there; the mockup scenes), so it is in the AI filter. Never list Meta as a client.
AI pill on the work list (Felipe, Dec 22 2026: "traga de volta a tag/pílula de uso de AI na home"): the blue outlined "AI"/"IA" pill (`.index .k-ai`) beside the year shows only on projects with `aiTag: true` in content.js: Seja ANTI, Housecall Pro, CoreHi, FIO, Adidas 60 (his list). It was removed Dec 20 2026.

## UX pass (Felipe, Dec 21 2026: "aplique o sistema do ESC, melhore menu, vamos remover soundtrack completamente ... aproveite melhor o espaço e respiros, elimine redundância ... é sempre bom ter mais de uma opção")

- Soundtrack is OFF: `soundtrack: false` in content.js puts `.no-music` on <html> (menu item, work-list invite and panel
  hidden; songs stay in the data). Don't bring it back unless he asks. The music notes below describe it when on.
- Every project page has a ✕ top right (`#case-x`) and Esc goes back to the work list on that row (draft rascunho/fechar of
  Dec 5 2026, merged here). ← → keys step to the previous / next project, or to the previous / next case inside a brand page.
- Phones/touch: menu and corner links carry invisible ~44px touch areas (the hover swap stays still on touch); film buttons too.
- Phones: Selected work = one swipeable row (next card peeks); count + List / Grid share one line; the project sheet shows
  4 facts and "+ Full sheet" (`.meta-more`) opens the rest. "Replay intro" sits on the About end line beside the clock.

## About lines (Felipe, Dec 22 2026)

The About (black) has a rule above every block and above the end line, all in a soft grey `#444` instead of white ("deixe com um tom de cinza para que fiquem mais suaves"), the opening rule above Experience included. Replaces the PR 46 "About keeps only its opening rule".

## Smoothness pass (Felipe, Dec 21 2026: "muito suave ... focar só no conteúdo"; Revisão 2, "Pode fazer todas as melhorias sugeridas")

- Gallery entrance is calm: a 24px rise + fade that ends once the piece has climbed 20% of the screen (no tilt, turn or
  scale; this replaces the Nov 16 2026 3D tilt). Only pieces near the screen are measured (IntersectionObserver).
- Case pages open with title, hashtags, then the COVER, then the fact sheet (sub-cases too).
- Timing: `--spring` no longer overshoots; chrome uses 150/200/300ms (`--t-hover/--t-small/--t-big`). Sub-case wipe 350ms,
  list panel 450ms, Grid card grow 600ms. Don't animate width/height/margin/padding for small UI.
- No live embeds: the ANTI landing shows its print and a click opens the site (Felipe, Dec 21 2026: "retire a página embedada,
  use uma imagem ou link"). Running in place it took ~95% of a phone's processor.
- EN/PT switch: crossfade (cross-document view transition, only for that switch) and the scroll comes back at once.
- Scroll handlers run once per frame (`perFrame`); `collectRules` reads all borders before writing.

## Title (Felipe, Dec 24 2026: Senior Art Director & Brand Designer, "esse vira meu título/role")

One title everywhere: site (home, About, page title, previews), CVs, Selected Work, LinkedIn. PT = "Diretor de Arte Sênior e
Designer de Marca". Replaces "Senior Brand & Visual Designer". Past job titles (e.g. Senior Visual Designer at Housecall Pro) stay as they were.

**Job titles are ALWAYS in English** (Felipe, Dec 27 2026: "REGRA: Cargos sempre em inglês"): site (EN and PT pages), CVs in both
languages, LinkedIn. This replaces the PT title above: the PT page also says "Senior Art Director & Brand Designer".
In content.js a job `role` has the same text in `en` and `pt`. Degrees and language levels are not job titles.
Same day (Felipe): the tool is written "Flora.AI" everywhere visible; the agency is "AgênciaClick" (no "Isobar");
Ramón carries the "AI" pill (`aiTag`).

## About text, agency names and tools (Felipe, Dec 24 2026, "aprovado")

- The About opens with the work and closes with the personal side (dad, music, photography, ADHD); same story as LinkedIn and the CVs.
- Agency name is "Wunderman Thompson" everywhere (site, CVs, LinkedIn), never "Wunderman (now VML)".
- Every general tools list carries Figma and Claude Code beside Adobe CC and FLORA. Project fact sheets keep only the tools really used there.

Dec 24 2026 night (Felipe): phones (≤760px) open Agency years on the List, columns are the other option; column picks favour
clean pictures with little text; U-Studio = Head of Art, 2019 — 2020 (São Paulo; stays off the CV).

## Agency years as columns (Felipe, Dec 24 2026: "coloca tudo no ar"; LIVE, section visible)

Main view = one column per agency, side by side: name, short sheet (role, years · city, pieces), one short paragraph
(`short` in content.js) and every piece whole in a mosaic. Click = the column zooms to the whole screen, then the agency
page. "List" shows the rows. No header/footer bits inside the columns. Each column is closed by a rule
above and below on one line (Felipe, Dec 24 2026). Dec 25 2026 (Felipe: "1 destaque e mais duas linhas ... que se adapte à
tela", "APROVADÍSSIMO"): a column = the first `columnPicks` piece across + two justified lines of 2-4 pieces chosen by
`layColumns` in main.js (picks first, then the others), sized from the column width and screen height; all columns end on one
line; nothing cropped. The agency page shows every piece ("quando entrar aí pode ter de monte").

# Bellintani portfolio — working rules

Static site (HTML/CSS/JS, no build). `main` on GitHub (fbllnt/bellintani.work) is deployed automatically by
a Cloudflare Worker named `bellintani-work` serving static assets (free plan; moved from Netlify on Oct 26 2026
after Netlify paused the site for deploy credits) to https://bellintani.work about a minute after each push.
Config: `wrangler.jsonc` (assets = repo root; its build step runs `tools/build-pages.mjs`, which writes the
/p/<slug>/ project pages and sitemap.xml), `.assetsignore` (files never served) and `_headers` (images cached
for a day: replacing an image under the same name can take that long to reach returning visitors, so rename it instead). Deploy command `npx wrangler deploy`.
Deploys run from GitHub Actions (`.github/workflows/deploy.yml`, secret `CLOUDFLARE_API_TOKEN`) because Cloudflare's own
Workers Builds started skipping builds on Oct 26 2026. Check a deploy with `gh run list --workflow deploy.yml`.
Limits: 25 MB per file, 20,000 files, free builds a month are limited. Still batch pushes.

## Publishing workflow (agreed with Felipe)

- Small, explicit fixes (a text, a number, a typo Felipe asked for) go live without asking: once finished and tested
  in the browser (desktop and phone widths), commit and push to `main`. Don't push half-done work. Anything visual or
  new goes through the preview below first.
- After pushing, confirm the live site serves the new version and update the prototype artifact.
- Preview before going live (Felipe, Oct 24 2026; workflow since Oct 29 2026): new projects and visual changes are built
  on a `rascunho/<name>` branch and shown on a hidden preview made with
  `npx wrangler versions upload --preview-alias <name>` → `https://<name>-bellintani-work.fbellintani.workers.dev`
  (pushing a `rascunho/<name>` branch runs `.github/workflows/preview.yml`, which does this upload from GitHub Actions)
  (never the production deploy). Publish only when Felipe says "aprovado": `git checkout main && git merge --ff-only`,
  push, delete the branch, then check `gh run watch` and curl the live `?v=` stamp. Small explicit text/data fixes
  may go straight live once tested.
- Before each push that changes CSS or JS, bump the `?v=` stamp on the three asset links in `index.html`
  (e.g. `v=$(date +%Y%m%d%H%M)`) so browsers fetch the new files instead of a cached copy. `_headers` caches
  `/css/*` and `/js/*` for a year as immutable, so a missed bump means visitors keep the old file.

## New projects: draft until approved (Felipe, Oct 29 2026)

- A new project goes in with `hidden: true` and stays off the live site while it is being built. Felipe reviews it on a
  hidden preview link in the browser (a `wrangler versions upload` preview of the draft, never the production deploy) and
  it goes live (remove `hidden`) only when he says it is ready. Don't push an unfinished project live.
- Logos and lettering that arrive with a colour block from the source file: always remove that background (transparent
  PNG) so the page's own background shows through.

## Pending ideas (Felipe)

- Oct 29 2026: a text on how he works with AI and the tools he uses (likely near the AI filter or the "Vibe Coding & AI
  Workflows" service). He is still thinking it through: don't write it unprompted, and the copy/tools must come from him.
  REMOVED from the site Dec 20 2026 (Felipe: "remover esta parte do site"); do not bring it back unless he asks. Was: DONE, approved and LIVE Nov 26 2026 as "AI in my workflow" in the About (`workflow` block in content.js, `renderWorkflow`
  in main.js, `.ab-workflow*` / `.ab-kit*` in style.css): title and the 2x2 stages always visible, the lit stage in the
  site blue following the pointer (it replaced a lime first card), FLORA named as his node-based canvas, and only a small
  "Full toolkit" row opens (6 areas, 24 models, main picks bright, "also" models muted). The copy and the model list are
  Felipe's: he chose to keep every model, including ones not found in his reachable FLORA history (Ideogram 3.0, Meshy 6,
  SAM 3D, MMAudio v2, Mirelo SFX 1.5), so don't remove or swap any without asking.
- Nov 1 2026 answers (Felipe): keep "Work" in the top menu (don't remove it). Service 04 = "Video, Content & TV" (Felipe, Nov 1 15:45Z; was "Video & TV") in all three
  languages. HCP Top 50 Names cites only Flora.AI and Claude Code as AI tools (Nano Banana Pro, Topaz, Seedance taken out
  of the text; the step-strip images still show those names baked in, asked him). Globo has a ficha técnica: Type design =
  Plau, Sinalização = Estúdio Sílvia Girão. Drag cursor on rolls / 360°: the 92px circle goes, the 11px ball shows
  "← Drag →" in the `.ball-tag` chip; `theme.accentText` = a stronger accent tone for text
  only (Explosions #ff5c94, Dirty Projectors #c8102e, CoreHi #d01436). Approved and LIVE Nov 1 2026.
- Waiting on Felipe (review pages sent Nov 1 2026): image alt texts (96 suggestions, PT/EN, https://claude.ai/artifact/Ybs93J9e4GiaXaoij2LWsc;
  then add an optional `alt: { en, pt, es }` per image), research ideas GRID button / fixed list caption / drawn rules /
  Ikeda-style poster data (demos at https://claude.ai/artifact/GeTAyFHSdo44frEKWHhT24). Felipe chose (Nov 1 2026): NO GRID
  button, NO Ikeda poster data; YES running caption under the work list (`.list-cap`, replaces the bottom corners while the
  list is on screen) and YES drawn rules on the project sheet and chapters (`.fx-lines`); approved and LIVE Nov 1 2026.
  Still open: whether the ♪ leaves the work-list invite line; ← → keys between projects, cover-to-project transition.
  Research: `../pesquisa-sites-minimalistas-2026-10-29.md`; audit: `notas/auditoria-bellintani-2026-10-29.md` in the project files.

## Navigation and interaction (Felipe, Oct 29-30 2026)

- Cursor rule (Felipe, Nov 16 2026): the dot and its trail are ALWAYS the same colour. They share one layer (`.cursor-layer`), so any blend
  treats them as one shape. In Ramón's case only, that layer inverts (white on black, black on white) so the cursor never disappears;
  everywhere else it keeps its own colour.
- Cursor: the trailing ball is one fixed size, 11px (no dot/big switch, no change on hover; Felipe found the switch
  strange). Over a work-list row a small "View" / "Ver" chip (`.ball-tag`, `ui.viewProject`) rides next to it, filled
  with the ball colour. Over rolls and the 360° viewer the ball stays 11px and the chip reads "← Drag →" (Nov 1 2026).
- Work list hover: the title gets a strike-through line in the project's accent colour (`.index .ti`).
- Arrows: plain SVG arrows with no circle around them, everywhere (`arw()` / `arwSvg()` at the top of main.js).
- Project header: title and hashtags only (no "All work", no prev/number/next up there).
- Project sheet (`.case-sheet`): the facts (meta) pinned in cols 1-4 while the summary and numbers sit on the right
  (the discipline list was removed Nov 4 2026, see the note at the top).
- Project end: the original `case-neighbors` (← previous · next →, two titles side by side). A big "next project"
  page-turn card with the cover was tried Oct 30 2026 and rejected ("Não gostei"): don't bring it back.
- Closing a project returns to its row in the work list (centred), and the title flashes in the project's accent
  (`back-here`, #1a2bff for black/white projects).
- Intro: the full intro on the first visit and on "Rever intro"; a quick ~1.5s version (`.play.quick`) when the visitor
  came back within 7 days (`localStorage.introSeen`). No intro when returning from a project or with reduced motion.

## Launch (Felipe, Oct 28 2026)

- The site is public with all projects: the old "Projects hidden on the public site" block was removed from main.js
  (the unused `.no-work` rule in style.css can bring it back). `hidden: true` in content.js still hides a single project.
- Icon: Figtree Black "B" centred with a small ® (favicon.svg, apple-touch-icon.png, images/icon-512.png; avatars in the
  project files folder avatar-b/).

## Brand pages with cases inside (sub-cases; Felipe, Nov 13-15 2026)

- A project with `cases: [...]` (Housecall Pro; Globo = Rebranding, Globo On, Cinema Especial, PopStar, Globoplay, Tela Quente) opens on the brand
  (cover, intro `summary`, fact sheet), then the list "BRAND / CASES (0N)".
- Dec 2 2026 (Felipe: the old in-place bar was confusing; "MUCH BETTER" for this): a row opens its case OVER the brand page
  (`body.sub-layer`): a sheet in the case colour rises, the case takes the whole page, the brand page waits underneath.
  One sticky bar only: "← BRAND", every case by name (open one underlined in the case accent), ✕ at the right; phones
  "← BRAND · 03 / 06 · ✕". Then the crumb "BRAND · CASE 03 OF 06", the big case title, sheet, cover, gallery; at the end
  previous / next case in the `case-neighbors` style and "Back to BRAND". Closing lands on that row, which flashes in the
  accent. Esc closes. (`layerTop` / `layerEnd` in main.js, `.sl-*` in style.css.) The old in-place bar, crumb, ← n/N →
  and segment track (Nov 14-15 2026) are no longer used. This is the rule for every job with sub-cases.
- Sticky bars, one rule for all (Felipe, Dec 4 2026: "vamos arrumar todas as barras, seguindo o mesmo raciocínio"; base =
  the Globo / Housecall Pro case bar): edge to edge in the page colour, 11px mono caps, 56px tall, current item in the page
  ink with a 2px accent underline (site blue when black/white), others muted, one 1px rule in the page ink under it. While
  reading (header hidden) it sits at the very top; when the header comes back it glides under it (0.5s) and page colour
  fills everything above, so nothing shows behind the header. Ramón's chapter index (`.rv-jump`) follows it. Case pages
  without a bar get the same band behind the returning header past the first screen (`.case-band`, rule under it).
- Top menu (Nov 15 2026): Início/Home, Trabalhos/Work, Sobre/About, Trilha/Soundtrack, EN/PT. Home goes to the top of the home.

## Content

- Home tagline (Felipe, Dec 20 2026: "remover meu nome completo daqui"): title only, no "Felipe Bellintani ·" in front.

- Lines (Felipe approved Nov 11 2026): every separator is `var(--rule-w) solid var(--fg)` (1px, the section's own ink); the light
  `--line` grey is only for control outlines (filters, pills, player, logo tiles). Lines draw once on entering view, then stay.
- Corner links (Oct 27 2026 review; all four on every screen since Nov 11 2026): scrolling down past the first screen hides the corners;
  scrolling up brings them back, so they never sit on the work. Project meta shows Type only when a project has no Scope.
  Chapters are numbered from 01 in every project, Desafio and Identidade aplicada included.

- Music (Felipe, Oct 27 2026): "Soundtrack" / "Trilha" (no ♪ since Oct 29 2026) in the top-right corner opens a small Spotify embed (loaded only when opened)
  with the song suggested for the page: each project's `track: { id, name, by }`, `homeTrack` on the home. It keeps
  playing across pages; on another project it offers that project's song. Inside a brand page the open case's own song
  comes first (Cinema Especial, PopStar, Tela Quente), else the brand's (Dec 5 2026). On phones the panel opens under the menu row. The intro jingle was tried and removed (Felipe, Oct 27 2026: it did not work); no sound in the intro.
- All copy and projects live in `js/content.js`, in two languages as `{ en, pt }` (EN-US / PT-BR). New text needs both;
  a missing `pt` falls back to English. Spanish was deleted from the whole site (Felipe, Dec 5 2026: "DELETE SPANISH",
  "we just need PT-BR and EN-US"): never write `es` text again.
- Language on arrival (Felipe, Nov 16 2026: "mostre o site sempre em inglês primeiro"): English for everyone; only the
  visitor's own EN / PT choice (saved) changes it. The country cookie (worker/index.js) and browser language no longer pick PT.
  (Was: saved choice, else the visitor's country (worker/index.js sets a `geo` cookie on page requests:)
  Brazil → PT, anywhere else → EN), else the browser language. Switcher: an EN / PT pill with a sliding knob (Felipe's
  "Future / Now" reference, Oct 29 2026). No Spanish (deleted Dec 5 2026).
- Work order (Felipe, Oct 28 2026): FIXED, exactly the order of `projects` in content.js (no shuffle). As of Oct 28 2026:
  Seja ANTI, Globo, SCRV*, HOUSECALL PRO, XP Inc., Cinema Especial, PopStar, (THURA hidden), Tela Quente, CoreHi,
  Adidas 60, DJ Shadow (added Oct 29 2026), DISORD/AIR, Dirty Projectors, Globo On (draft, Nov 11 2026), DMA, Explosions in the Sky (added Oct 29 2026), (Lomography hidden), Globoplay (moved Nov 11 2026), Logofolio last of the cases (Concepts & KVs follows it since Dec 5 2026).
  Nov 16 2026: Ramón Vasconcelos and Carbono went live after Explosions in the Sky, before Logofolio (Felipe: "Publish both"). Nov 20 2026 (Felipe): Ramón Vasconcelos and DMA moved up, after XP Inc. and before Cinema Especial: Seja ANTI, Globo, SCRV*, HOUSECALL PRO, XP Inc., Ramón Vasconcelos, DMA, Cinema Especial, PopStar, Tela Quente, CoreHi, Adidas 60, DJ Shadow, DISORD/AIR, Dirty Projectors, Explosions in the Sky, Carbono, Logofolio. Nov 22 2026 (Felipe): Ramón Vasconcelos renamed just "Ramón" on the work list (slug stays ramon-vasconcelos), moved to 2nd; Globo 5th and XP Inc. 6th (same day, Felipe): Seja ANTI, Ramón, SCRV*, HOUSECALL PRO, Globo, XP Inc., DMA, Cinema Especial, PopStar, Tela Quente, CoreHi, Adidas 60, DJ Shadow, DISORD/AIR, Dirty Projectors, Explosions in the Sky, Carbono, Logofolio. Nov 26 2026 (Felipe): Cinema Especial, PopStar and Tela Quente moved inside Globo as cases; order: Rebranding, Globo On, Cinema Especial, PopStar, Globoplay, Tela Quente; their old /p/<slug>/ addresses redirect to /p/globo/#<slug>, and case songs stay in the Soundtrack list. DISORD/AIR and Carbono are also in the DIGITAL / SOCIAL filter. Dec 5 2026 (Felipe): new area "Concepts & KVs" right after Logofolio (last), `layout: "concepts"` + `pieces` (loose KVs/concepts by brand: square tiles, picture whole, brand filter, full-screen view; conceptWall in main.js); first pieces = 3 Lux Botanicals KVs; filter provisional (Campaigns). Dec 8 2026 (Felipe: "Put Globo first", FIO "later, in XP" = right after XP Inc.): Globo, Seja ANTI, Ramón, SCRV*, HOUSECALL PRO, XP Inc., FIO, DMA, CoreHi, Adidas 60, DJ Shadow, DISORD/AIR, Dirty Projectors, Explosions in the Sky, Carbono, Logofolio, Concepts & KVs (hidden). Dec 22 2026 (Felipe: CoreHi 9th → 6th, XP 6th → 9th, Dirty Projectors 13th → 10th): Globo, Seja ANTI, Ramón, SCRV*, HOUSECALL PRO, CoreHi, FIO, DMA, XP Inc., Dirty Projectors, Adidas 60, DJ Shadow, DISORD/AIR, Explosions in the Sky, Carbono, Logofolio, Concepts & KVs (hidden). Same day (Felipe: "temporariamente esconder DJ Shadow, Disorder, e Adidas"): Adidas 60, DJ Shadow and DISORD/AIR got `hidden: true` (kept in place, nothing deleted), so the live list is Globo, Seja ANTI, Ramón, SCRV*, HOUSECALL PRO, CoreHi, FIO, DMA, XP Inc., Dirty Projectors, Explosions in the Sky, Carbono, Logofolio. Later that day (Felipe: "DMA vai para a 11", then "trazer adidas e disordair de volta antes de explosions in the sky e carbono para depois de FIO"): DMA after Explosions in the Sky; Adidas 60 and DISORD/AIR visible again right before Explosions; Carbono right after FIO; DJ Shadow stays hidden. Live list Dec 22 2026: Globo, Seja ANTI, Ramón, SCRV*, HOUSECALL PRO, CoreHi, FIO, Carbono, XP Inc., Dirty Projectors, Adidas 60, DISORD/AIR, Explosions in the Sky, DMA, Logofolio (DJ Shadow, THURA, Lomography, Concepts & KVs hidden). Later Dec 22 2026 (Felipe approved Gig Posters): Globo, Seja ANTI, Ramón, SCRV*, HOUSECALL PRO, CoreHi, FIO, Carbono, XP Inc., Gig Posters (cases Dirty Projectors, Two Door Cinema Club, Explosions in the Sky, DJ Shadow), Adidas 60, DISORD/AIR, DMA, Logofolio (THURA, Lomography, Concepts & KVs hidden). content.js is the source of truth; update this list when the order changes. The home has the Index list plus a Grid view again (Felipe, Nov 16 2026: medium 16:9 cards, 3 per row, List / Grid switch in the filter row; it was removed Oct 28 2026). Every visit opens on the List (Felipe, Nov 19 2026: "always List"): the choice is NOT remembered, Grid lasts only for that visit. Ask Felipe where a new project goes.
- `spotify: "artist/<id>"` (or album/playlist) in a gallery puts a Spotify player in place (`h`, default 452px); used for
  the Explosions in the Sky top tracks.
- Projects can use `layout: "loose"` (free placement: `col`, `span`, `shift`, `speed`, `{ text }` lines),
  `hero: "bleed"`, videos (`video` MP4 + `webm` + `poster`) and a 360° viewer (`spin`).
- Compress media before adding: videos to 720p H.264 MP4 plus a VP9 WebM; images max 2000 px wide JPEG.
- Phone-sized copies (Dec 5 2026, Felipe: "faça todas as melhorias maiores"): after adding or replacing images run
  `python3 tools/make-sizes.py`. It writes `<name>-1200w.<ext>` next to every image wider than 1400 px and lists it in
  `js/sizes.js`; main.js (`SRCSET`, `setSrc`, `SMALL`) and js/v2/loops.js then serve the copy to phones by srcset.
  Same proportion, nothing cropped. Swap an <img> to another file with `setSrc()`, never `img.src =` alone.
- Covers of the cases inside a brand page don't autoplay or preload while the case is closed (`cover(i, p, true)`).
- Lomography (`layout: "lomo"`, Felipe Oct 27 2026): one horizontal film roll per camera (Fisheye, Super Sampler, LC-A),
  two or three photos in view, arrows + drag/swipe, no full-screen view. Camera = the `camera` field of each photo.
  Drag cues: "← Arraste →" in each roll head, a position bar under it, a one-time slide on entering view, and the
  cursor ball grows into a labelled drag handle over a roll. Cover = Super Sampler losangeles-01.
- Logofolio sizing (Nov 16 2026): `markWidth()` in main.js balances each mark by its measured ink box and density; the weight
  correction applies after the size cap (heavy marks down to 70%, light up to 130%, never past capW/capH), so wide heavy
  wordmarks like GBR no longer read too big. Use `scale` only as a last correction by eye.
- Logofolio quality pass (Nov 22 2026, Felipe: "upscale the low res and rework/correct based on what was uploaded"): 31 marks
  replaced by `*-hd` files about 2600 px wide (never trace small files again; the old auto-traced SVGs had lumpy, cracked edges).
  Cut from the original files on the PERSONAL drive where they exist (CoreHi, GBR, Top Fifty, Dirty Projectors, Join, Ink,
  Las Movidas, Space Lab, Hora Um, DMA brandbook p.6 turned into the solid monogram); the ō redrawn as exact circles and bar
  (SVG); the rest rebuilt from the site files with a smooth high-res upscale, keeping the uploaded design (Swift keeps its filled 4).
  Supawvisor (fine engraving) left as it was.
- Logos project (`layout: "logos"`): every logo file must be pure black #000000 on a transparent background
  (PNG or SVG, trimmed). Check each upload and correct off-blacks such as #231F20 before adding it.
- Typefaces: Fraunces (OFL, self-hosted in fonts/, light 300/350 with optical size, sentence case, accent words italic) for titles, headlines, numbers and the work list since Dec 21 2026 (Felipe chose it over Instrument Serif, kept on branch rascunho/tipo-a); the home name BELLINTANI® too (Felipe, Dec 21 2026; pinned at opsz 144 so the fit-to-width measure stays linear); the footer Let's talk too (Felipe, Dec 21 2026: "ajuste a fonte do let's talk para a mesma dos títulos"; sentence case, sized up to keep filling the width); Figtree stays on the intro, menu, corners and filters; JetBrains Mono for small copy / body. The `--serif` block is at the end of style.css. White page, black type, blue accents.
  More blue (Felipe, Dec 5 2026): the site blue marks clickable things at rest too: case-row +, previous/next labels
  and arrows, the soundtrack invite, blue strike on list hover (end of style.css). Corners stay white/difference.
- Colour rule (Felipe, Oct 29 2026): highlights and hovers use the project's own contrast colour (theme `accent`).
  When a project has no colour of its own (no theme, or a black/white accent such as Cinema Especial and Adidas 60),
  use the site blue #1a2bff (`var(--ai,var(--blue))`).
- About below Services on black, white text (Felipe, Oct 29 2026: "texto branco sobre fundo preto"), inverted via the
  section's tokens in style.css. Links there hover as white on a blue band, since blue type on black is 2.7:1. The black
  footer (Let's talk) and the rule-draw entrance come from the Oct 29 2026 audit (approved and live). The About end line
  shows a live São Paulo clock (`.ab-clock`).

## Case system (Felipe, Nov 16 2026: "we can vary but we need a system, consistency")

Every case uses the standard frame; custom pieces live inside it, never instead of it. Carbono was moved onto it on
Nov 16 2026 (standard header, cover, chapters, loops, device frame; only its palette and feed are custom blocks,
`{ cbPalette: true }` / `{ cbFeed: true }`, js/carbono-case.js + css/v2/carbono.css). Ramón keeps its own layout for
now but uses the same values:
- Opening: case title, tags, fact sheet, cover (a film when the project is motion: `coverVideo`).
- Chapter label = `.chap-k`: JetBrains Mono 300, 10px, uppercase, "01 · Name" (middle dot, never a slash).
- Chapter headline = `.chap-h` (Figtree Black, uppercase); one oversized poster moment at most (`grid: "cartaz"`).
- Body = `.body`: JetBrains Mono 400, clamp(15px, 1.25vw, 18px) / 1.6.
- Captions = `.fig figcaption`: JetBrains Mono 300, 13px, uppercase, `--mute`, 6px under the piece.
- Text lines (`{ text }`) are display sub-headlines of 4-8 words, not paragraphs.
- Between chapters: the standard gap and the 1px rule.

## Motion reference: typographic waterfall (Felipe, Dec 21 2026)

Felipe's reference for type motion on the site ("algo mais notável, mas elegante", "serve como referência para outros
movimentos do tipo no site"): Nahuel Gerth's "Typographic waterfall" (instagram.com/p/DJ1Se1yMGME, p5.js): text drawn off
screen, a grid sampled by brightness, each cell with ink becomes a block, blocks move by time-based noise and pour in.
First use: the footer's LET'S TALK (Dec 21 2026): blocks pour down column by column (smooth noise timing), site blue while
falling, white once landed, then the real letters take over; tied to the scroll, only inside the footer (never over the
About), still with reduced motion. Code: the "typographic waterfall" block after the contact links in main.js, `.ft-*` in
style.css. The Dec 20 letter-by-letter rise it replaced was judged not notable enough. Reuse this language for other big type moves.
Dec 21 2026, later (Felipe: "vamos fazer a animação usando cada letra como um bloco"): the footer now pours whole letters,
each letter one block on smooth-noise timing, blue with a short blue stream (text-shadow echoes) while falling, white once
landed, clipped to the footer. The splitting code ("dividir algo em várias partes menores", Felipe asked to keep it for
other moments) lives in js/v2/blocks.js (`window.BWBlocks`: fromText, fromImage, sample, pour, noise); not loaded by
index.html until a page needs it.
The same letter pour on the work list titles was tried the same day (branch rascunho/lista-cascata, preview only) and
rejected (Felipe: "não publicar a lista, não gostei"): keep the list's own entrance; don't bring it back unless he asks.

## v2 motion and media tools (Nov 16 2026; references buck.co, santalarch.com, dennypratama.com)

v1 is saved as tag `v1-2026-11-16` (preview branch `rascunho/v1-arquivo`). Each tool is its own file in js/v2/ and
css/v2/ and stays still with reduced motion.
- `loop: { frames: [...], fps, ar }` + `caption`: an image sequence plays as a silent loop (motion studies, storyboards,
  vignette frames). Use it instead of a flip or a row of frames. Don't put a loop right next to the film its frames
  came from. Dec 5 2026 (Felipe: "resolva como preferir"): the remaining loops stay, since none repeats its film any more
  (Cinema Especial's B&W base and colour version are process steps the final film doesn't show; Globoplay's is the logo
  build, the only piece of its chapter; Tela Quente has none).
- `device: "iphone" | "macbook"` on a gallery image or film: CSS device frame, content contained (never cropped). Only
  for real screen work (stories, feeds, Reels, sites, apps). `ar` stays the content's ratio; main.js swaps in the device
  ratio for the layout.
- Rising motion (`motion()` in main.js): every gallery piece rises tilted back and flattens as it enters, tied to the scroll.
  Ramón and DISORD/AIR pieces do the same since Dec 5 2026 (`MOTION_CUSTOM`); DISORD/AIR's hand and 3D logo and Ramón's boards don't.
- No fold (Felipe, Dec 24 2026: "pode deixar o projeto inteiro aberto ... importante que o cara veja volume e quantidade e
  qualidade"): every case shows all its chapters; the "See the full case" button is gone. The `fold` code was removed in the
Dec 27 2026 cleanup; don't bring it back unless he asks. Globo On: Styleframes moved up before the 3D signature (Dec 24 2026).
- `preview: { video, webm, poster }` (optional) on a project: the loop shown beside the pointer on the work list;
  without it the list uses `coverVideo`, then the first gallery film, then the cover and first two stills.
- Home: smooth wheel scroll on desktop (vendored Lenis 1.1.20). A turning 3D B® on the first screen and a word-by-word
  tagline reveal were tried on Nov 16 2026 and removed: Felipe kept the v1 home ("não gosto dessa home assim"; the rest
  of v2 approved). A full-bleed flash of every project behind white type (with chaos, mosh, dither and ASCII treatments) was
  also tried that day and set aside for now ("we were better off without it", "not for now"); the full version with all
  treatments is in commit 6f8d169 on rascunho/v2 (js/v2/flash.js, css/v2/flash.css, images/flash/) if he wants it back. Don't bring these back unless he asks.

## Images: never crop (Felipe, Oct 24 2026)

- One exception, by Felipe (Nov 16 2026): the home Grid view cards fill their 16:9 mask (object-fit: cover, ratio kept, no
  leftover bands); the full image stays uncropped inside the case. Logofolio's card (six marks) is unaffected.
- Card motion (Felipe, Nov 16 2026): every Grid card has a silent loop in images/cards/<slug>.mp4/.webm (640x360, or the
  project's own `cardVideo`) that stays hidden on the still and plays only on mouse over (and keyboard focus); it ends on
  leave by pausing where it is (Nov 17 2026: no snap back to the cover; the next hover carries on), loads only when
  hovered, and never shows on touch or with reduced motion. Film loops crossfade their last 0.4s into the start (no
  seam); photo loops are hard cuts at 4 frames per photo (about 8 a second, like Ramón). Loops avoid logos and text and keep a
  clean, sexy look (texture, light, close details); the exception is where the mark itself is the motion (SCRV's asterisk,
  DISORD/AIR's symbol, Logofolio's marks). Source windows used are in the commit that added them.
  The card's still is that loop's first frame at 1280x720 (images/cards/<slug>.jpg), so covers follow the same rule.
  Picks by Felipe (Nov 17 2026), which override the no-logos rule for these cards: Seja Anti = the four skeletons, then
  only the B&W film scenes at 1.6x; XP = the five natacao compositions as a fast loop; Globo = the nave-mae cover film
  whole; HCP = the "everything" stop-motion, still on its finished frame, replaying the build; Carbono = the sofa cutout
  centred on #39452D (images/carbono/card-green.jpg) before its cuts; Logofolio = its name in the .h2 type on the panel
  (no image), the marks roll on hover.
- Grid open (Nov 16 2026, after Motto): clicking a Grid card grows its picture (or the hovered loop's current frame)
  from the card to the full screen, 900ms cubic-bezier(.87,0,.13,1), then the case renders under it and it fades
  (growCard in main.js; Logofolio uses the list's panel grow). Back from a case lands on that card. Loops play on mouse
  over and keyboard focus only, never on a script focus, never with reduced motion.


- Never cut any part of an image, anywhere on the site (galleries, home cards, sequences, photo tiles,
  thumbnails, full screen; desktop and phone). Use `object-fit: contain`, never `cover`, and no zoom-in
  (`scale` > 1) or parallax shift of an image inside its frame.
- Pointer effects (Felipe, Oct 28 2026: "manter sem cortar"): move the whole piece (`.ph`, frame and image together),
  never the image inside it, and at most 3px so it never reaches a neighbour (`case-depth`, CoreHi). Living gradients
  are drawn as a `coverFlow` colour layer over the still, never by zooming the image (Globo cover; a gallery item can reuse it with `coverFlow: true`).
- Gallery images get breathing room: they sit inside their frame with the `--breathe` margin of white page around them (no grey frames: Felipe said "sem cinza").
- No image may cover part of another: gallery items don't drift on scroll, and loose galleries are justified rows
  (`shift`/`nudge`/`tight`/`speed` are ignored), so nothing can overlap (the old `unstack()` safety net was removed Nov 14 2026).
- Exception: the cover at the top of each project page runs edge to edge (full width, no side margin), with its
  height following the image's own proportion, so it is not cut either.

## Project page template (agreed with Felipe, Oct 24 2026)

Project pages follow the THURA case (SCRV.ag format, reference artifact https://claude.ai/artifact/KSPS6ZoiADyGuixJDJoSt6):
`tags` (hashtags), meta with `before` (if a rebrand) / `sector` / `deliverables` / `tools` (Ferramentas & IA: a list in use order, AI tools prefixed with `*` and marked "IA", always in a contrast colour: the project accent, or the site blue when the project has no colour or a black/white accent; Adobe is just "Adobe CC", never the individual apps — Felipe, Oct 26 2026), edge-to-edge cover, then numbered
chapters (`01 · Intro`, `Desafio`, `Naming`, `Posicionamento`, `Estratégia`, `Identidade aplicada`), each a `chapter`
item with kicker, big headline (`*words*` in the accent colour), short text, optional `pills`, followed by captioned
images that prove the text. Extra blocks: `swap` (before → after names), `word` (big word + dictionary entry),
`strip` (same-height row, e.g. posts), `marquee` (social carousel, shown as a still grid so every piece is whole), `rooms` (a few named groups, one large piece at a time with arrows/swipe and no thumbnail strip; used for Globo signage). A project may set `theme`
({ bg, fg, mute, line, panel, accent }) to use its brand colours instead of the white page, when it makes sense.
Never invent facts for the text: ask Felipe.

Each project sets `type` (see `types` in content.js) and follows that kind's chapter pattern:
- branding: 01 Intro · Desafio · Naming/Símbolo · Sistema (cor, tipo) · Posicionamento/Estratégia · Identidade aplicada
- campaign (campanha/publicidade): 01 Ideia · Ativação/Key visual · Peças (rua, digital, social) · Filmes (no Resultados chapter: Felipe removed it Oct 26 2026)
- motion (filme/TV): 01 Ideia · Filme · Frames · Processo
Spacing: images inside a section sit close together (`--rg` = `--cg`); chapters open with a big gap and a 1px rule (thinned from 2px, Felipe Oct 29 2026),
so sections read as clearly separate blocks.

## Grid and gaps (Felipe, Oct 26 2026)

- Content always fills the width between the page margins (`--side`: 16px on a phone up to 32px on a wide screen, same
  left and right; Oct 27 2026 review), unlike the cover, which touches the edges.
- One 12-column grid with `--gap` for everything (Oct 27 2026 review): chapter label = columns 1-4, chapter headline/text/
  pills, case "about" text and `.ltext` sub-headings = columns 5-12; pieces beside text and lone flips / rooms =
  columns 6-12, column 5 left as air (Felipe, Oct 29 2026: "mais respiro"); meta = 6 per row, stats = 6, services = 3,
  cards = 4; narrow strips = the middle 10 columns. Don't use free fractions (1fr 2fr, 84%, auto-fit minmax) for layout.
- Optical left edge: `inkAlign()` in main.js pulls big type (name, intro lines, titles, headlines) left by its first
  glyph's side bearing, so its ink sits on the margin. Add new display-type selectors to its `INK` list.
- Slide-type images with empty white borders get the border trimmed (content untouched) so pairs don't show white voids.
- One gap for everything, `--gap` (8px on a phone up to 16px on a wide screen): between pieces in a row, between rows,
  grid columns, strips, marquees. No `--breathe` inset inside gallery frames.
- Loose galleries are justified rows: consecutive images/films share one height and fill the width (width in
  proportion to each ratio), so nothing is cropped and gaps are equal. `col: 1`, `span` 9+ or spans passing 12 start a
  new row; `shift`, `nudge`, `tight`, `speed` no longer do anything. A row taller than 115% of the screen narrows and centres.
  On phones, rows of landscape pieces stack; portrait pairs stay side by side. Captions sit 6px below each piece.
- Video buttons (play, sound, full screen) sit inside the film as one tag hanging from the top edge, `--tag-x` in from the left.
- Grids per project (Felipe, Oct 27 2026): `grid` on a project picks one of five ways to fill the 12 columns, and
  `grid` on a chapter switches from there on. fluxo = justified rows by col/span (the original); destaque = one
  piece, then two, then three (films max two per row); trilho = chapter text sticky in cols 1-4, its pieces in 6-12;
  modulos = equal cells (`cell`, default 4/3), piece contained on the panel colour, 3+ pieces only; cartaz = huge
  chapter headline across the columns, first piece in 1-5 beside the text (7-12). Picker artifact with Felipe's choices:
  https://claude.ai/artifact/U5iuV1W89pBKLttprKtTy7 (db collection `escolhas`).
- Text beside images (Felipe, Oct 27 2026): a chapter or a text line never floats alone above its images; it sits in
  cols 1-4 next to the first piece, flip, strip or live page that follows (cols 6-12, column 5 is air since
  Oct 29 2026). `vh` on that piece caps its height at that share of the screen. Phones stack text first.

Missing material (Felipe, Oct 24 2026): when a project lacks something its pattern calls for (an image, a fact, a
section), put a visible placeholder instead of skipping it: a gallery item `{ todo: { en, pt }, ar?, col, span }`
(dashed box "Falta …") or `"?"` as a meta value (year, role…). Felipe finds and sends the material. If something
in a project doesn't fit, flag it to him so you decide together; never remove it silently.
For launch (Felipe, Oct 27 2026) `showMissing: false` in content.js keeps the placeholders off the site: "?" meta values,
todo boxes and a chapter left empty are dropped and chapters renumber themselves. Add `?missing` to the address to see
them; set `showMissing: true` to bring them back for everyone. Keep adding placeholders as before.

## Nothing from outside (Felipe, Dec 21 2026: "baixe ... para garantir que não sumam", "mantenha um repositório de tudo")

Every image, film and font the site shows lives in this repo. Figtree and JetBrains Mono are self-hosted in `fonts/`
(fonts.css + woff2 from Google Fonts, OFL; `/fonts/` stays open past the password so the gate uses them). Don't add
Google Fonts or images by external URL again. Spotify players stay as embeds (can't be copied). The archive of every
outside source (fonts, YouTube films, links) is in the project files `arquivo-externo/` with a LEIA-ME list.

## Domain

Registrar: Namecheap. Hosting: Cloudflare Worker `bellintani-work` (custom domains bellintani.work and www.bellintani.work).
Old Netlify DNS was A `@` → 75.2.60.5, CNAME `www` → fbllnt.netlify.app.
Keep the iCloud mail records (MX, TXT, `sig1._domainkey`) exactly as they are wherever DNS lives.

## Home title swap (Felipe, Dec 27 2026: "aprovado", LIVE)

The title under BELLINTANI® holds 4s and changes to the next one (`tagline`, then `roleSwap` in content.js) and back.
"Head of Art & Creative Director" stays in English on the PT page (Felipe: "head de arte" is not said). Every letter
moves on its own, in a new random order each time, never as a left-to-right wave; old letters slant, flatten and fall,
new ones drop in (reference pinterest.com/pin/1135470124814956427). js/v2/role-swap.js + css/v2/role-swap.css.
Still with reduced motion. The fixed title elsewhere (page title, previews, CVs, LinkedIn) does not change.

## Unilever photos (Felipe, Dec 27 2026)

An agency page with `image` opens on a full-screen cover (`heroPos` keeps the face in upright crops). U-Studio: cover, column
highlight and first piece = the on-set photo (`…-bastidor.jpg`), column picks two set photos, the old site banner is off the
page and the column (file kept). The same on-set photo is a shot of the home showreel.

Euro RSCG 4D column (Felipe, Dec 27 2026): highlight = the sunny Belvita page, the Tropa de Elite 2 key visual second
(`keepSecond: true` makes the second pick open the first line).

Showreel rhythm (Felipe, Dec 27 2026): every shot 1.5 s (alternating 38/37 frames at 25 fps), still images get the same
very subtle push-in (1 → 1.02 over the shot, anchored on the portrait centre), video shots cut from the site's own source
films. Stills and videos alternate (never two stills in a row, loop included) and the stills alternate zoom in / zoom out,
half each. Felipe OKd publishing this change without a preview (Dec 27 2026).
Dec 31 2026 (Felipe: "add to my site showreel", OK to publish): shot 5 is 1.48 s of his animatic A (football player, B&W), from
source second 2.0, central zoom ~1.19x so the corner texts stay out. Current: showreel-27, 27 shots, 40.5 s.
