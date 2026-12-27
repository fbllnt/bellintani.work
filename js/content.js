// All site copy and projects live here. Edit this file to update the site.
// Text in two languages is written as { en: "…", pt: "…" }. Plain strings are the same in both.
window.SITE = {
  name: "Bellintani",
  year: "27",
  email: "felipe@bellintani.work",
  social: [
    { label: "Instagram", url: "https://www.instagram.com/bllnt_/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/fbellintani/" },
  ],
  // Résumé downloads (Felipe, Dec 21 2026: "um link para baixar o meu currículo nas versões disponíveis").
  // The files in cv/ are byte-for-byte copies of /mnt/project-files/carreira/ (same names): when a CV changes there,
  // copy it here with the same name and publish (see CLAUDE.md "Résumé downloads"). Fixed names = the links never change.
  cv: [
    { file: "cv/Felipe_Bellintani_Resume_EN.pdf", short: "EN", label: { en: "English", pt: "Inglês" }, lang: "en" },
    { file: "cv/Felipe_Bellintani_Curriculo_PT.pdf", short: "PT", label: { en: "Portuguese", pt: "Português" }, lang: "pt-BR" },
  ],
  workPdf: { file: "cv/Felipe_Bellintani_Selected_Work.pdf", label: { en: "Selected work", pt: "Trabalhos selecionados" } },
  tagline: {
    en: "Senior Art Director & Brand Designer", // Felipe, Dec 24 2026: one title everywhere
    pt: "Diretor de Arte Sênior e Designer de Marca",
  },
  // The home title rolls into these and back (js/v2/role-swap.js; Felipe, Dec 27 2026). Add, remove or edit freely.
  roleSwap: [
    "Head of Art & Creative Director", // in English on the PT page too (Felipe, Dec 27 2026)
  ],
  subline: {
    en: ["20+ years of experience in branding, design and campaigns for screens, print and motion.", "Previously Senior Lead Designer at Globo and Senior Visual Designer at Housecall Pro."],
    pt: ["Mais de 20 anos de experiência em branding, design e campanhas para telas, impressos e motion.", "Fui Senior Lead Designer na Globo e Senior Visual Designer na Housecall Pro."],
  },
  selected: [
    { slug: "globo", en: "Brand leadership & broadcast design", pt: "Liderança de marca e design para TV" },
    { slug: "ramon-vasconcelos", en: "Visual identity & art direction", pt: "Identidade visual e direção de arte" },
    { slug: "housecall-pro", en: "Brand & campaigns for SaaS", pt: "Marca e campanhas para SaaS" },
  ],
  // Intro loader: lines of words, left-aligned; each word cuts on in turn (a word starting with * shows in blue).
  // loaderBig ends on one huge line that then bursts toward the viewer and reveals the site (Felipe, Oct 27 2026).
  // English only, in both languages (Felipe).
  loader: [["Daft", "Punk", "is", "playing"], ["at", "my", "house,"]],
  loaderBig: "My house",
  // Suggested music (Felipe, Oct 27 2026): a small Spotify player behind "Soundtrack" in the top-right corner (was "♪ Music" until Oct 29 2026).
  // Each project sets track: { id (Spotify track id, from open.spotify.com/track/<id>), name, by }; the home plays homeTrack.
  // false: "Falta" placeholders ("?" meta, todo boxes, empty chapters) stay off the site; true brings them back
  showMissing: false,
  // Soundtrack (Spotify player, menu item, work-list invite): OFF since Dec 21 2026 (Felipe: "vamos remover soundtrack
  // completamente, esconda e não usaremos mais por hora"). Songs stay in the data; set true to bring it all back.
  soundtrack: false,
  homeTrack: { id: "73mlvsfJM2qwlDUJxeaatI", name: "Daft Punk Is Playing at My House", by: "LCD Soundsystem" },
  // Services follow the tagline/subline and the kinds of work shown (Oct 27 2026 review)
  services: {
    en: ["Branding & identity", "Campaigns & advertising", "Art direction", "Video, Content & TV", "Digital & social", "Vibe coding & AI workflows"],
    pt: ["Branding & identidade", "Campanhas & publicidade", "Direção de arte", "Video, Content & TV", "Digital & social", "Vibe coding & workflows com IA"],
  },

  // About, run as film end credits (content from LinkedIn).
  // Each block: { head, rows }. A row is { role, name, years, url } (name, role, years on one ruled line) or a single
  // value; `flow: true` runs single values as one line of text. `placeholder: true` marks unfinished blocks.
  about: {
    intro: {
      en: "I’m a senior art director, brand designer and Adobe Insider. I’ve helped rebrand Globo, Brazil’s largest broadcaster, led the rebranding of nine JBS companies and directed AI-assisted production for a US software company. For 20+ years I’ve built brand identities and campaigns across Latin America, Europe and North America.\n\nI direct AI the way I direct any production: I set the idea and the look, choose what is good enough and finish by hand. I also build my own engines and Photoshop and Illustrator scripts that speed up production and cut design time across multiple assets.\n\nI’m also a dad, a music obsessive and an amateur photographer, with a hyperfocused ADHD brain.",
      pt: "Sou diretor de arte sênior, designer de marca e Adobe Insider. Participei do rebranding da Globo, liderei o de nove empresas da JBS e dirigi produção com apoio de IA para uma empresa de software dos EUA. Há mais de 20 anos crio identidades de marca e campanhas na América Latina, na Europa e na América do Norte.\n\nDirijo a IA como dirijo qualquer produção: defino a ideia e o visual, escolho o que está bom e finalizo à mão. Também crio meus próprios motores e scripts para Photoshop e Illustrator, que aceleram a produção e reduzem o tempo de design quando há muitas peças.\n\nTambém sou pai, viciado em música e fotógrafo amador, com um cérebro hiperfocado (valeu, TDAH).",
    },
    credits: [
      { head: { en: "Experience", pt: "Experiência" }, rows: [
        { role: "Senior Visual Designer", name: "Housecall Pro", years: { en: "Apr 2026 — Dec 2026", pt: "abr 2026 — dez 2026" } },
        { role: "Branding, Art Direction & Graphic Design", name: "Haute Rift", years: "2018 — 2025" },
        { role: "Senior Brand Designer", name: "JBS", years: "2021 — 2023" },
        { role: { en: "Senior Art Director · Freelance", pt: "Senior Art Director · Freelance" }, name: "VML", years: "2020 — 2022" },
        { role: "Senior Lead Designer", name: "Globo", years: "2014 — 2018" },
        { role: "Senior Art Director", name: "Lew'Lara\\TBWA", years: "2012 — 2014" },
        { role: "Head of Art", name: { en: "Euro RSCG 4D (now BETC Havas)", pt: "Euro RSCG 4D (hoje BETC Havas)" }, years: "2011 — 2012" },
        { role: "Interactive Art Director", name: "AgênciaClick Isobar", years: "2009 — 2010" },
        { role: "Interactive Art Director", name: "Wunderman Thompson", years: "2007 — 2009" },
      ] },
      { head: { en: "Clients", pt: "Clientes" }, flow: true, rows: [
        "Adidas", "PepsiCo", "Unilever", "General Mills", "Globo", "Pernod Ricard", "Diageo", "Absolut", "Gatorade", "Nissan",
        "Land Rover", "Nokia", "Natura", "TAM", "Colgate", "Telefônica", "Getty Images", "Philips", "Bradesco", "FIAT", "TIM",
        "Reckitt Benckiser", "Hershey's", "Telecine", "Kraft Foods", "Nutella", "KLM", "Nova Schin", "Pizza Hut", "Chivas",
        "MSC Cruzeiros", "Sanofi", "Valor Econômico", "Paris Filmes",
        "Banco do Brasil", "Nubank", "XP Inc.", "Velo / Vuse", "Qiddiya", "JBS", "Seara", "Friboi",
        "Housecall Pro", "The Home Depot", "ANTI Creative Finance", "SCRV.ag",
      ] },
      // Tools (from the CV, Nov 22 2026)
      { head: { en: "Tools", pt: "Ferramentas" }, flow: true, rows: [
        "Adobe CC", "Figma", "FLORA", "Claude Code", "Higgsfield", "ChatGPT (Codex)", "ExtendScript", "ElevenLabs", "Midjourney", "Gemini", "GitHub", "Cloudflare",
      ] },
      { head: { en: "Education", pt: "Formação" }, rows: [
        { role: { en: "MBA, Data-Driven Marketing and AI", pt: "MBA, Marketing Orientado a Dados e IA" }, name: "USP / Esalq", years: "2026 — 2027" },
        { role: { en: "Master's, Branding", pt: "Mestrado, Branding" }, name: "ESPM", years: "2022 — 2024" },
        { role: { en: "UX/UI Design", pt: "UX/UI Design" }, name: "EBAC", years: "2020 — 2022" },
        { role: { en: "Master's, Design and Applied Arts", pt: "Mestrado, Design e Artes Aplicadas" }, name: "IDEP Barcelona", years: "2005 — 2006" },
        { role: { en: "Bachelor's, Advertising and Marketing", pt: "Bacharelado, Propaganda e Marketing" }, name: "FAAP", years: "1998 — 2002" },
      ] },
      { head: { en: "Languages", pt: "Idiomas" }, rows: [
        { role: { en: "Native or bilingual", pt: "Nativo ou bilíngue" }, name: { en: "Portuguese", pt: "Português" } },
        { role: { en: "Fluent / Full professional proficiency", pt: "Fluente / Proficiência profissional plena" }, name: { en: "English", pt: "Inglês" } },
        { role: { en: "Fluent / Full professional proficiency", pt: "Fluente / Proficiência profissional plena" }, name: { en: "Spanish", pt: "Espanhol" } },
      ] },
      { head: { en: "Contact", pt: "Contato" }, rows: [
        { role: "Email", name: "felipe@bellintani.work", url: "mailto:felipe@bellintani.work" },
        { role: "Instagram", name: "@bllnt_", url: "https://www.instagram.com/bllnt_/" },
        { role: "LinkedIn", name: "in/fbellintani", url: "https://www.linkedin.com/in/fbellintani/" },
        { role: "PDF", name: { en: "Résumé", pt: "Currículo" }, url: { en: "cv/Felipe_Bellintani_Resume_EN.pdf", pt: "cv/Felipe_Bellintani_Curriculo_PT.pdf" } },
      ] },
    ],
    end: { en: "No pixels were harmed in the making of this portfolio.", pt: "Nenhum pixel foi ferido durante a produção deste portfólio." },
  },

  // Interface labels
  ui: {
    en: {
      homeNav: "Home", work: "Work", backHome: "← Home", services: "Services", letsTalk: "Let's talk",
      skip: "Skip intro →", replay: "↻ Replay intro", index: "Index", grid: "Grid", view: "View",
      gotProject: "( Got a project? )", next: "( Next project )", about: "( About )",
      client: "Client", year: "Year", scope: "Scope", role: "Role", type: "Type", before: "Before", after: "After", sector: "Sector", deliverables: "Deliverables", tools: "Tools & AI", openSite: "Open the site", aiMark: "AI", live: "Live",
      dragToRotate: "⟷ Drag to rotate", play: "Play", pause: "Pause", soundOn: "Sound on", soundOff: "Sound off", fullscreen: "Full screen", all: "All", filter: "Filter by sector", close: "Close", prev: "Previous", nextItem: "Next", brandCases: "Cases", caseOf: "Case {n} of {t}", backToBrand: "Back to {b}", closeCase: "Close", fullSheet: "+ Full sheet", lessSheet: "− Less", soon: "Under construction", scrollToPlay: "Scroll to play ↓", aboutNav: "About", scrollDown: "Scroll down to see the work", camera: "Camera", film: "Film", drag: "Drag", aboutTitle: "About",
      logoHint: "Click the logo to close · ← → to browse", logoHintTouch: "Tap the logo to close · Swipe to browse",
      pieceHint: "Click the image to close · ← → to browse", agHint: "Click the sides or use ← → to browse · Esc to close", agHintTouch: "Swipe or tap the sides to browse · ✕ to close", pieceHintTouch: "Tap the image to close · Swipe to browse", filterBrand: "Filter by brand",
      placeholder: "Placeholder", missing: "Missing",
      placeholderText: "Placeholder text. Replace with the project story: the brief, the idea, and what was made.",
      music: "Soundtrack", musicLabel: "Soundtrack: suggested music", nowSuggested: "Suggested soundtrack", musicSwap: "Play this project's song",
      fullCase: "See the full case", viewLabel: "View", viewList: "List", viewColumns: "Columns", viewGrid: "Grid", moreChapters: "{n} more chapters", turning: "Turning B®", langLabel: "Language", viewProject: "View", resultLabel: "Result", aiLabel: "AI", skipToContent: "Skip to content", projectNav: "Project navigation", filterArea: "Filter projects by discipline", filterGroup: "Project categories", soundtrack: "Portfolio soundtrack",
      agenciesTitle: "Agency years", agenciesLead: "2007 — 2020 · the advertising years, agency by agency", selectedTitle: "Selected work", explore: "Explore selected work", allProjects: "All projects",
      cvDownload: "Download résumé · PDF", cvShort: "Résumé", keyEsc: "Back, from anywhere", keyArrows: "Previous / next project", workPdfShort: "Selected work · PDF",
      description: "20+ years of experience in branding, design and campaigns for screens, print and motion. Previously Senior Lead Designer at Globo and Senior Visual Designer at Housecall Pro.",
    },
    pt: {
      homeNav: "Início", work: "Trabalhos", backHome: "← Início", services: "Serviços", letsTalk: "Vamos conversar",
      skip: "Pular intro →", replay: "↻ Rever intro", index: "Lista", grid: "Grade", view: "Ver",
      gotProject: "( Tem um projeto? )", next: "( Próximo projeto )", about: "( Sobre )",
      client: "Cliente", year: "Ano", scope: "Escopo", role: "Função", type: "Tipo", before: "Antes", after: "Depois", sector: "Setor", deliverables: "Entregas", tools: "Ferramentas & IA", openSite: "Abrir o site", aiMark: "IA", live: "No ar",
      dragToRotate: "⟷ Arrasta pra girar", play: "Play", pause: "Pausar", soundOn: "Com som", soundOff: "Sem som", fullscreen: "Tela cheia", all: "Todos", filter: "Filtrar por setor", close: "Fechar", prev: "Anterior", nextItem: "Próximo", brandCases: "Cases", caseOf: "Case {n} de {t}", backToBrand: "Voltar para {b}", closeCase: "Fechar", fullSheet: "+ Ficha completa", lessSheet: "− Menos", soon: "Em construção", scrollToPlay: "Desce pra assistir ↓", aboutNav: "Sobre", scrollDown: "Desce pra ver os trabalhos", camera: "Câmera", film: "Filme", drag: "Arrasta", aboutTitle: "Sobre",
      logoHint: "Clica no logo pra fechar · ← → pra navegar", logoHintTouch: "Toca no logo pra fechar · Arrasta pro lado pra navegar",
      pieceHint: "Clica na imagem pra fechar · ← → pra navegar", agHint: "Clica nos lados ou usa ← → pra navegar · Esc fecha", agHintTouch: "Arrasta ou toca nos lados pra navegar · ✕ fecha", pieceHintTouch: "Toca na imagem pra fechar · Arrasta pro lado pra navegar", filterBrand: "Filtrar por marca",
      placeholder: "Provisório", missing: "Falta",
      placeholderText: "Texto provisório. Aqui entra a história do projeto: o briefing, a ideia e o que saiu dele.",
      music: "Trilha", musicLabel: "Trilha: música sugerida", nowSuggested: "Trilha sugerida", musicSwap: "Tocar a música deste projeto",
      fullCase: "Ver o case completo", viewLabel: "Visualização", viewList: "Lista", viewColumns: "Colunas", viewGrid: "Grade", moreChapters: "mais {n} capítulos", turning: "Girando o B®", langLabel: "Idioma", viewProject: "Ver", resultLabel: "Resultado", aiLabel: "IA", skipToContent: "Pular para o conteúdo", projectNav: "Navegação entre projetos", filterArea: "Filtrar projetos por disciplina", filterGroup: "Categorias de projeto", soundtrack: "Trilha do portfólio",
      agenciesTitle: "Anos de agência", agenciesLead: "2007 — 2020 · a fase da publicidade, agência por agência", selectedTitle: "Destaques", explore: "Ver projetos selecionados", allProjects: "Todos os projetos",
      cvDownload: "Baixar currículo · PDF", cvShort: "Currículo", keyEsc: "Volta, de qualquer lugar", keyArrows: "Projeto anterior / próximo", workPdfShort: "Trabalhos selecionados · PDF",
      description: "Mais de 20 anos de experiência em branding, design e campanhas para telas, impressos e motion. Fui Senior Lead Designer na Globo e Senior Visual Designer na Housecall Pro.",
    },
  },

  // Kinds of work. Each project sets `type` and tells its story in that kind's chapter pattern:
  //   branding: 01 Intro · Desafio · Naming/Símbolo · Sistema (cor, tipo) · Posicionamento/Estratégia · Identidade aplicada
  //   campaign: 01 Ideia · Ativação/Key visual · Peças (rua, digital, social) · Filmes · 360°/extras
  //   motion:   01 Ideia · Filme · Frames · Processo
  types: {
    branding: { en: "Branding", pt: "Branding" },
    campaign: { en: "Campaign · Advertising", pt: "Campanha · Publicidade" },
    motion: { en: "Motion · Film", pt: "Motion · Filme" },
    poster: { en: "Poster · Lettering", pt: "Pôster · Lettering" },
  },

  // Projects. `placeholder: true` marks example entries until real work replaces them.
  // Add `image: "images/file.jpg"` to use a real cover instead of the generated one.
  // Project page fields (all optional):
  //   client, role, summary: { en, pt }, stats: [["4", { en, pt }]],
  //   gallery: [{ src: "images/x.jpg", size: "full" }, { video: "x.mp4", webm: "x.webm", poster: "x.jpg", size: "half" }, …]
  //   Consecutive "half", "third" or "quarter" items sit side by side. `caption` can be { en, pt }.
  //   layout: "loose" places each item freely: { col, span, shift, speed } and allows { text } lines.
  //   hero: "bleed" runs the cover edge to edge.
  projects: [
    {
      title: "Globo",
      track: { id: "4NexI5goFxDd1zXcLF2x6x", name: "Do Leme ao Pontal", by: "Tim Maia" },
      // A brand case (Felipe, Nov 13 2026, same navigation as Housecall Pro): Globo opens on the brand, then its three
      // cases in this order: Globo, Globo On, Globoplay. Old links /p/globo-on/ and /p/globoplay/ land on their case here.
      type: "branding",
      client: "Globo",
      year: "2014 — 2018",
      role: { en: "Senior Lead Designer", pt: "Senior Lead Designer" }, // Felipe, Dec 27 2026
      scope: { en: "Branding // On air // Streaming", pt: "Branding // On air // Streaming" },
      sector: { en: "TV broadcaster", pt: "Emissora de TV" },
      tags: { en: ["Branding", "OnAir", "Motion", "Streaming"], pt: ["Branding", "OnAir", "Motion", "Streaming"] },
      tools: ["Adobe CC"],
      // Cover (Felipe, Nov 15 2026): the 3D mark film, large, above the cases; the gradient still went to the Rebranding case
      image: "images/globo/nave-mae-poster.jpg",
      coverVideo: { mp4: "images/globo/nave-mae.mp4", webm: "images/globo/nave-mae.webm" },
      hero: "bleed",
      heroAr: "16/9",
      // Intro of the brand page (Felipe, Nov 15 2026: suggestion based on his LinkedIn, Lead Designer 2014-2018)
      summary: {
        en: "From 2014 to 2018 I led visual identity projects at Globo, from the brand itself to entertainment, news and sports products and events, in Brazil and abroad. The six projects cover Globo’s rebrand, Globo On, Cinema Especial, PopStar, Globoplay and Tela Quente.",
        pt: "De 2014 a 2018, liderei projetos de identidade visual na Globo, da própria marca a produtos e eventos de entretenimento, jornalismo e esporte, no Brasil e em outros países. Os seis projetos incluem o rebranding da Globo, Globo On, Cinema Especial, PopStar, Globoplay e Tela Quente.",
      },
      layout: "loose", grid: "fluxo",
      gallery: [],
      cases: [
        {
          // The 2016 graphic system (was the "Globo" project until Nov 13 2026; just "Rebranding" inside the brand, Felipe Nov 15 2026)
          slug: "rebranding",
          title: { en: "Rebranding", pt: "Rebranding" },
          // Each case keeps its own cover (Felipe, Nov 15 2026): the living gradient that was the Globo page's cover
          image: "images/globo/cover.jpg",
          heroAr: "2500/1562",
          coverFlow: [
            [6, 40, 75, "#e68ba4", 16, 12, 13],
            [4, 104, 70, "#bf338f", 14, -10, 16],
            [30, 52, 58, "#ece0d2", 22, -14, 11],
            [52, 44, 52, "#6dd8cf", -18, 16, 12],
            [68, 6, 62, "#36a6bd", -14, 14, 14],
            [102, 32, 72, "#26569c", -12, 10, 13],
            [100, 106, 72, "#2d3377", -14, -8, 17],
            [56, 104, 52, "#8178a4", 16, -12, 15],
          ],
          type: "branding",
          client: "Globo",
          // Ficha técnica (Felipe, Nov 1 2026: credit Plau and Estúdio Sílvia Girão here, never in highlighted text)
          credits: [
            { role: "Type design", name: "Plau" },
            { role: { en: "Signage", pt: "Sinalização" }, name: "Estúdio Sílvia Girão" },
          ],
          year: "2014 — 2018",
          role: { en: "Senior Lead Designer / Head of Art", pt: "Senior Lead Designer / Head of Art" }, // Head of Art on the rebrand (Felipe, Dec 27 2026)
          scope: { en: "Branding // Rebrand // Motion", pt: "Branding // Rebranding // Motion" },
          sector: { en: "TV broadcaster", pt: "Emissora de TV" },
          deliverables: { en: "Design system, colors and gradients, type family, show identities, openings and vignettes", pt: "Sistema de design, cores e degradês, família tipográfica, identidades de programas, aberturas e vinhetas" },
          tags: { en: ["Branding", "Rebrand", "Motion"], pt: ["Branding", "Rebranding", "Motion"] },
          tools: ["Adobe CC"],
          summary: {
            en: "Globo's rebrand, Brazil's largest broadcaster: the new design system, brand volume rules, colors and gradients, the new type family and the materials behind the new brandbook. Around it, on-air studies, show identities, openings and vignettes.",
            pt: "O rebranding da Globo, a maior emissora do Brasil: o novo sistema de design, as regras de volume da marca, cores e degradês, a nova família tipográfica e o material que alimentou o novo brandbook. Em volta dele, estudos on air, identidades de programas, aberturas e vinhetas.",
          },
          layout: "loose", grid: "trilho",
          gallery: [
            { chapter: { en: "01 · Intro", pt: "01 · Intro" }, kicker: { en: "2014 — 2018", pt: "2014 — 2018" },
              head: { en: "Four years at Brazil's largest *broadcaster.*", pt: "Quatro anos na maior *emissora* do Brasil." } },
            { video: "images/globo/nave-mae.mp4", webm: "images/globo/nave-mae.webm", poster: "images/globo/nave-mae-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "The 3D mark, always in motion", pt: "A marca 3D, sempre em movimento" } },
            { chapter: { en: "02 · Challenge", pt: "02 · Desafio" }, kicker: { en: "Graphic system", pt: "Linguagem gráfica" },
              head: { en: "Circle and gradient, *always moving.*", pt: "Círculo e degradê, *sempre em movimento.*" },
              text: { en: "Join Globo's circle and gradient into a metaphor for endless motion: a flexible device, on film or in print, that speaks for the brand with or without a show on screen.", pt: "Juntar o círculo e o degradê da Globo numa metáfora de movimento sem fim: um recurso flexível, no filme ou no impresso, que fala pela marca com ou sem programa na tela." },
              pills: [{ en: "One screen → many", pt: "Uma tela → várias" }, { en: "Monologue → conversation", pt: "Monólogo → conversa" }, { en: "Solidity → lightness", pt: "Solidez → leveza" }, { en: "Linear → non-linear", pt: "Linear → não linear" }, { en: "Certainty → beta", pt: "Certeza → beta" }, { en: "*Me → us", pt: "*Eu → nós" }] },
            // The cover already shows the living gradient, so the movement diagram sits beside the Challenge text
            // (Felipe, Oct 29 2026: the repeated gradient here was redundant; degrade.jpg is kept in images/). `vh: 56` keeps it
            // well below the screen height (Felipe, Oct 29 2026: "dar uma boa diminuída").
            { src: "images/globo/movimento-diagrama.png", ar: "1854/1577", vh: 56, col: 1, span: 12, caption: { en: "Movement and its meanings", pt: "O movimento e seus significados" } },
            { grid: "trilho", chapter: { en: "04 · System", pt: "04 · Sistema" }, kicker: { en: "Logo · graphics · color", pt: "Logo · grafismos · cores" },
              head: { en: "A new design system for the *network.*", pt: "Um novo sistema de design para a *emissora.*" },
              text: { en: "The logo's circle and rainbow take on new roles. The 3D logo stays institutional; the flat version takes the palette's colors. Gradients name the three pillars: news, sport and entertainment.", pt: "O círculo e o arco-íris do logo ganham novos papéis. O logo 3D fica com o institucional; o vetor assume as cores da paleta. Os degradês dão nome aos três pilares: jornalismo, esporte e entretenimento." },
              pills: [{ en: "3D logo", pt: "Logo 3D" }, { en: "Flat logo", pt: "Logo vetor" }, { en: "Circle pattern", pt: "Pattern de círculos" }, { en: "8 colors", pt: "8 cores" }, { en: "*Gradients", pt: "*Degradês" }] },
            { src: "images/globo/logo-3d-vetor.jpg", ar: "1397/646", col: 1, span: 6, caption: { en: "Logo — 3D and flat versions", pt: "Logo — versões 3D e vetor" } },
            { src: "images/globo/grafismos.jpg", ar: "1962/1088", col: 7, span: 6, caption: { en: "Free circle pattern, white and solid color", pt: "Pattern livre de círculos, branco e cor sólida" } },
            // One large editorial infographic on the right; decorative gradient removed from this row.
            { src: "images/globo/gradientes-funcionais.jpg", ar: "1743/904", col: 1, span: 12, caption: { en: "Functional gradients — news, sport, entertainment", pt: "Degradês funcionais — jornalismo, esporte, entretenimento" } },
            { gradientPalette: true },
            { chapter: { en: "06 · Type", pt: "06 · Tipografia" }, kicker: { en: "Globoface → Globotipo", pt: "Globoface → Globotipo" },
              head: { en: "From Globoface to *Globotipo.*", pt: "Da Globoface à *Globotipo.*" },
              text: { en: "Globotipo was born on Globoplay, replacing a mix of Swiss, Avant Garde and Futura. The idea was mine: a more modern Futura with rounded corners. It was drawn with the Globo team, especially Mariana Sá, Sérgio Valente and Cristiano Calvé. The June 2016 manual sets three classes, Text, Condensed and Rounded, each in five weights.", pt: "A Globotipo nasceu no Globoplay, no lugar de uma mistura de Swiss, Avant Garde e Futura. A ideia foi minha: uma Futura mais moderna, com cantos arredondados. O desenho saiu junto com o time da Globo, principalmente Mariana Sá, Sérgio Valente e Cristiano Calvé. O manual de junho de 2016 define três classes, Texto, Condensada e Arredondada, cada uma com cinco pesos." },
              pills: [{ en: "Text", pt: "Texto" }, { en: "Condensed", pt: "Condensada" }, { en: "*Rounded", pt: "*Arredondada" }, { en: "5 weights + italics", pt: "5 pesos + itálicos" }, { en: "Concept: Felipe Bellintani", pt: "Conceito: Felipe Bellintani" }] },
            { video: "images/globo/globotipo.mp4", webm: "images/globo/globotipo.webm", poster: "images/globo/globotipo-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Globotipo — the making-of", pt: "Globotipo — o making of" } },
            { src: "images/globo/globotipo-familia.jpg", ar: "1901/1028", col: 1, span: 12, caption: { en: "Three classes, five weights, roman and italic: 30 fonts", pt: "Três classes, cinco pesos, romanos e itálicos: 30 fontes" } },
            { src: "images/globo/globotipo-caracteres.jpg", ar: "1573/1031", col: 1, span: 6, caption: { en: "Globotipo Rounded, for titles", pt: "Globotipo Arredondada, para títulos" } },
            { src: "images/globo/globotipo-uso.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "Rounded and Condensed over the brand gradient", pt: "Arredondada e Condensada sobre o degradê da marca" } },
            { text: { en: "Rounding, figures and accents — 29.01.2016", pt: "Arredondamento, numerais e acentos — 29.01.2016" }, col: 1, span: 12 },
            { loop: { frames: ["images/globo/tipo/f2-09.jpg", "images/globo/tipo/f2-03.jpg", "images/globo/tipo/f2-04.jpg", "images/globo/tipo/f2-05.jpg", "images/globo/tipo/f2-07.jpg", "images/globo/tipo/f2-08.jpg", "images/globo/tipo/f2-10.jpg", "images/globo/tipo/f2-11.jpg", "images/globo/tipo/f2-12.jpg", "images/globo/tipo/f2-13.jpg", "images/globo/tipo/f2-14.jpg"], fps: 2, ar: "16/9" }, caption: { en: "Globoface revisions", pt: "Revisões da Globoface" }, col: 1, span: 12 }, // was a flip (Nov 16 2026)
            { grid: "fluxo", fullWidthIntro: true, chapter: { en: "07 · On air", pt: "07 · No ar" }, kicker: { en: "Promos · vignettes", pt: "Chamadas · vinhetas" },
              head: { en: "Entertainment, journalism and *sport.*", pt: "Entretenimento, jornalismo e *esporte.*" },
              text: { en: "The system on screen. \"A seguir\" (up next) reveals the show through a circle and closes on the 3D mark. \"Hoje na Globo\" (tonight) gives each show its own gradient: news, drama and sport.", pt: "O sistema na tela. O \"A seguir\" revela o programa num círculo e fecha na marca 3D. O \"Hoje na Globo\" dá a cada programa seu próprio degradê: jornalismo, novela e esporte." } },
            { video: "images/globo/a-seguir-na-globo.mp4", webm: "images/globo/a-seguir-na-globo.webm", poster: "images/globo/a-seguir-na-globo-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "A seguir na Globo — coming up next", pt: "A seguir na Globo" } },
            { video: "images/globo/hoje-na-globo.mp4", webm: "images/globo/hoje-na-globo.webm", poster: "images/globo/hoje-na-globo-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Hoje na Globo — tonight's line-up in 30 seconds", pt: "Hoje na Globo — a programação da noite em 30 segundos" } },
            // "Hoje na Globo" promo, circles version (nova_v1), sent by Felipe Oct 27 2026
            { src: "images/globo/a-seguir-04.jpg", ar: "16/9", col: 4, span: 3 },
            { src: "images/globo/a-seguir-10.jpg", ar: "16/9", col: 7, span: 3 },
            { src: "images/globo/a-seguir-16.jpg", ar: "16/9", col: 10, span: 3 },
            { src: "images/globo/a-seguir-18.jpg", ar: "16/9", col: 1, span: 3 },
            { src: "images/globo/a-seguir-20.jpg", ar: "16/9", col: 4, span: 3 },
            { src: "images/globo/a-seguir-22.jpg", ar: "16/9", col: 7, span: 3 },
            { src: "images/globo/a-seguir-23.jpg", ar: "16/9", col: 10, span: 3, caption: { en: "Hoje na Globo — one gradient per show, closing in circles", pt: "Hoje na Globo — um degradê por programa, fechando em círculos" } },
            // "Hoje na Globo" on-air promos (chamadas), sent by Felipe Oct 27 2026
            { src: "images/globo/chamada-hoje-na-globo.jpg", ar: "16/9", col: 1, span: 6 },
            { src: "images/globo/chamada-pilulas.jpg", ar: "16/9", col: 7, span: 6 },
            { src: "images/globo/chamada-grade.jpg", ar: "16/9", col: 1, span: 6 },
            { src: "images/globo/chamada-jornal-nacional.jpg", ar: "16/9", col: 1, span: 6 },
            { src: "images/globo/chamada-velho-chico.jpg", ar: "16/9", col: 7, span: 6 },
            { src: "images/globo/chamada-brasileirao.jpg", ar: "16/9", col: 1, span: 6 },
            { src: "images/globo/chamada-logo.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "Tonight on Globo — news, drama, sport and the network signature", pt: "Hoje na Globo — jornalismo, novela, esporte e a assinatura da emissora" } },
            { grid: "trilho", chapter: { en: "08 · On-air studies", pt: "08 · Estudos on air" }, kicker: { en: "4 routes", pt: "4 caminhos" },
              head: { en: "One promo, *four routes.*", pt: "Uma chamada, *quatro caminhos.*" },
              text: { en: "One promo, drawn four ways: the gradient over the image (the films above), vertical color bands, sliding panels and a typographic route. Click or use the arrows to flip through each album.", pt: "A mesma chamada, desenhada de quatro jeitos: o degradê sobre a imagem (os filmes lá em cima), faixas verticais de cor, painéis deslizantes e um caminho tipográfico. Clica ou usa as setas pra folhear cada álbum." },
              pills: [{ en: "*1 · Gradient", pt: "*1 · Degradê" }, { en: "2 · Bands", pt: "2 · Faixas" }, { en: "3 · Panels", pt: "3 · Painéis" }, { en: "4 · Type", pt: "4 · Tipográfico" }] },
            { text: { en: "Route 1 — Gradient", pt: "Caminho 1 — Degradê" }, col: 1, span: 12 },
            { flip: [
              { src: "images/globo/estudos/p01.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 01/12", pt: "Caminho 1 · Degradê — 01/12" } },
              { src: "images/globo/estudos/p04.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 02/12", pt: "Caminho 1 · Degradê — 02/12" } },
              { src: "images/globo/estudos/p07.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 03/12", pt: "Caminho 1 · Degradê — 03/12" } },
              { src: "images/globo/estudos/p08.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 04/12", pt: "Caminho 1 · Degradê — 04/12" } },
              { src: "images/globo/estudos/p09.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 05/12", pt: "Caminho 1 · Degradê — 05/12" } },
              { src: "images/globo/estudos/p12.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 06/12", pt: "Caminho 1 · Degradê — 06/12" } },
              { src: "images/globo/estudos/p16.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 07/12", pt: "Caminho 1 · Degradê — 07/12" } },
              { src: "images/globo/estudos/p20.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 08/12", pt: "Caminho 1 · Degradê — 08/12" } },
              { src: "images/globo/estudos/p28.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 09/12", pt: "Caminho 1 · Degradê — 09/12" } },
              { src: "images/globo/estudos/p34.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 10/12", pt: "Caminho 1 · Degradê — 10/12" } },
              { src: "images/globo/estudos/p35.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 11/12", pt: "Caminho 1 · Degradê — 11/12" } },
              { src: "images/globo/estudos/p36.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 12/12", pt: "Caminho 1 · Degradê — 12/12" } }
            ], cols: 6, col: 1, span: 12 },
            { text: { en: "Route 2 — Bands", pt: "Caminho 2 — Faixas" }, col: 1, span: 12 },
            { flip: [
              { src: "images/globo/estudos/p39.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 01/12", pt: "Caminho 2 · Faixas — 01/12" } },
              { src: "images/globo/estudos/p40.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 02/12", pt: "Caminho 2 · Faixas — 02/12" } },
              { src: "images/globo/estudos/p42.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 03/12", pt: "Caminho 2 · Faixas — 03/12" } },
              { src: "images/globo/estudos/p43.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 04/12", pt: "Caminho 2 · Faixas — 04/12" } },
              { src: "images/globo/estudos/p45.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 05/12", pt: "Caminho 2 · Faixas — 05/12" } },
              { src: "images/globo/estudos/p46.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 06/12", pt: "Caminho 2 · Faixas — 06/12" } },
              { src: "images/globo/estudos/p48.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 07/12", pt: "Caminho 2 · Faixas — 07/12" } },
              { src: "images/globo/estudos/p50.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 08/12", pt: "Caminho 2 · Faixas — 08/12" } },
              { src: "images/globo/estudos/p52.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 09/12", pt: "Caminho 2 · Faixas — 09/12" } },
              { src: "images/globo/estudos/p56.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 10/12", pt: "Caminho 2 · Faixas — 10/12" } },
              { src: "images/globo/estudos/p60.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 11/12", pt: "Caminho 2 · Faixas — 11/12" } },
              { src: "images/globo/estudos/p62.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 12/12", pt: "Caminho 2 · Faixas — 12/12" } }
            ], cols: 6, col: 1, span: 12 },
            { text: { en: "Route 3 — Panels", pt: "Caminho 3 — Painéis" }, col: 1, span: 12 },
            { flip: [
              { src: "images/globo/estudos/p63.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 01/12", pt: "Caminho 3 · Painéis — 01/12" } },
              { src: "images/globo/estudos/p64.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 02/12", pt: "Caminho 3 · Painéis — 02/12" } },
              { src: "images/globo/estudos/p65.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 03/12", pt: "Caminho 3 · Painéis — 03/12" } },
              { src: "images/globo/estudos/p66.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 04/12", pt: "Caminho 3 · Painéis — 04/12" } },
              { src: "images/globo/estudos/p67.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 05/12", pt: "Caminho 3 · Painéis — 05/12" } },
              { src: "images/globo/estudos/p68.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 06/12", pt: "Caminho 3 · Painéis — 06/12" } },
              { src: "images/globo/estudos/p69.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 07/12", pt: "Caminho 3 · Painéis — 07/12" } },
              { src: "images/globo/estudos/p70.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 08/12", pt: "Caminho 3 · Painéis — 08/12" } },
              { src: "images/globo/estudos/p71.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 09/12", pt: "Caminho 3 · Painéis — 09/12" } },
              { src: "images/globo/estudos/p72.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 10/12", pt: "Caminho 3 · Painéis — 10/12" } },
              { src: "images/globo/estudos/p73.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 11/12", pt: "Caminho 3 · Painéis — 11/12" } },
              { src: "images/globo/estudos/p74.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 12/12", pt: "Caminho 3 · Painéis — 12/12" } }
            ], cols: 6, col: 1, span: 12 },
            { text: { en: "Route 4 — Type", pt: "Caminho 4 — Tipográfico" }, col: 1, span: 12 },
            { flip: [
              { src: "images/globo/estudos/p75.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 01/06", pt: "Caminho 4 · Tipográfico — 01/06" } },
              { src: "images/globo/estudos/p76.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 02/06", pt: "Caminho 4 · Tipográfico — 02/06" } },
              { src: "images/globo/estudos/p77.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 03/06", pt: "Caminho 4 · Tipográfico — 03/06" } },
              { src: "images/globo/estudos/p78.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 04/06", pt: "Caminho 4 · Tipográfico — 04/06" } },
              { src: "images/globo/estudos/p79.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 05/06", pt: "Caminho 4 · Tipográfico — 05/06" } },
              { src: "images/globo/estudos/p80.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 06/06", pt: "Caminho 4 · Tipográfico — 06/06" } }
            ], cols: 6, col: 1, span: 12 },
            { chapter: { en: "09 · Signage", pt: "09 · Sinalização" }, kicker: { en: "Globo team", pt: "Equipe Globo" },
              head: { en: "The brand *inside the building.*", pt: "A marca *dentro do prédio.*" },
              text: { en: "The system leaves the screen for the building: signs shaped like the on-air pills, gradients, rounded pictograms and walls of circles. Two projects, the second from June 2016. Here, the twelve key pieces in four groups.", pt: "O sistema sai da tela e vai pro prédio: placas no formato das pílulas do on air, degradês, pictogramas arredondados e paredes de círculos. Foram dois projetos, o segundo de junho de 2016. Aqui estão as doze peças principais, em quatro grupos." },
              pills: [{ en: "Directional", pt: "Orientação" }, { en: "Doors", pt: "Portas" }, { en: "Pictograms", pt: "Pictogramas" }, { en: "Walls", pt: "Paredes" }, { en: "*Globo team", pt: "*Equipe Globo" }] },
            // Signage (Felipe, Oct 28 2026): the 12 most relevant of 35 in four groups, one at a time; the rest stay in images/globo/sinal/
            { roomsAuto: true, rooms: [
              { name: { en: "Doors and rooms", pt: "Portas e salas" }, items: [{ src: "images/globo/sinal/b07.jpg", ar: "1932/1347", caption: { en: "Proposal 1 · door sign", pt: "Proposta 1 · placa de porta" } }, { src: "images/globo/sinal/b13.jpg", ar: "1932/1347", caption: { en: "Meeting room: free", pt: "Sala de reunião: livre" } }, { src: "images/globo/sinal/a11.jpg", ar: "16/9", caption: { en: "Restroom signs", pt: "Placas de banheiro" } }] },
              { name: { en: "Pictograms", pt: "Pictogramas" }, items: [{ src: "images/globo/sinal/a12.jpg", ar: "16/9", caption: { en: "Pictograms", pt: "Pictogramas" } }, { src: "images/globo/sinal/b18.jpg", ar: "1932/1347", caption: { en: "Pictograms", pt: "Pictogramas" } }, { src: "images/globo/sinal/a29.jpg", ar: "16/9", caption: { en: "Warning signs", pt: "Placas de advertência" } }] },
              { name: { en: "Wayfinding", pt: "Orientação" }, items: [{ src: "images/globo/sinal/a08.jpg", ar: "16/9", caption: { en: "Directional sign", pt: "Placa de orientação" } }, { src: "images/globo/sinal/a19.jpg", ar: "16/9", caption: { en: "Flag sign", pt: "Placa bandeira" } }, { src: "images/globo/sinal/b43.jpg", ar: "1932/1347", caption: { en: "Stairs", pt: "Escadas" } }] },
              { name: { en: "Spaces", pt: "Ambientes" }, items: [{ src: "images/globo/sinal/b26.jpg", ar: "1932/1347", caption: { en: "Reception", pt: "Recepção" } }, { src: "images/globo/sinal/b30.jpg", ar: "1932/1347", caption: { en: "Lift hall and corridor", pt: "Hall de elevadores e corredor" } }, { src: "images/globo/sinal/b39.jpg", ar: "1932/1347", caption: { en: "Interactive panel", pt: "Painel interativo" } }] }
            ], ar: "16/10", col: 1, span: 12 },
          ],
        },
        {
          // Globo On, 2015/2016 (own project Nov 11-13 2026); its cream theme takes over while it is open
          slug: "globo-on",
          title: "Globo On",
          // Published Nov 13 2026 (Felipe: "pode subir").
          type: "branding",
          client: "Globo",
          year: "2016",
          role: { en: "Head of Art / Illustrator / 3D / Motion Director / Style Frame Designer", pt: "Head of Art / Ilustrador / 3D / Diretor de motion / Style frame designer" }, // Felipe, Dec 5 2026
          track: { id: "0BTub3Vk43uINbTv3tXNt7", name: "Mona Ki Ngi Xica", by: "Bonga" }, // Felipe, Dec 5 2026
          scope: { en: "Refresh // Branding // Visual and verbal identity // Full graphic package, on and offline", pt: "Refresh // Branding // Identidade visual e verbal // Pacote gráfico completo, on e offline" },
          sector: { en: "International TV channel · Angola and Mozambique", pt: "Canal de TV internacional · Angola e Moçambique" },
          deliverables: { en: "Logo and versions, color and gradients, typography, verbal identity, 3D signature, on-air package, brand book", pt: "Logo e versões, cores e degradês, tipografia, identidade verbal, assinatura 3D, pacote on air, brandbook" },
          tags: { en: ["Branding", "Refresh", "OnAir", "VerbalIdentity"], pt: ["Branding", "Refresh", "OnAir", "IdentidadeVerbal"] },
          tools: ["Adobe CC"],
          image: "images/globo-on/cover-bege.jpg",
          // Felipe, Nov 11 2026: the cover starts in the sand tone and slowly runs through the colours (no green); a click changes it.
          coverCycle: ["images/globo-on/onair/logo-02.jpg", "images/globo-on/onair/logo-03.jpg", "images/globo-on/cover-roxo.jpg", "images/globo-on/onair/logo-04.jpg"],
          hero: "bleed",
          heroAr: "1920/1080",
          theme: { bg: "#faf7ee", fg: "#1e1b18", mute: "#716a5e", line: "#e2dbc8", panel: "#f0eadb", accent: "#e71d73", accentText: "#c4145f", cursor: "#1a2bff" },
          summary: {
            en: "A 2016 refresh of Globo On, Globo's channel for Angola and Mozambique: a new mark, a palette with no favorite color, a voice built on one word, ON, and the on-air package that carries it all.",
            pt: "O refresh de 2016 do Globo On, o canal da Globo para Angola e Moçambique: marca nova, uma paleta sem cor preferida, uma voz construída sobre uma palavra, ON, e o pacote on air que leva tudo isso para a tela.",
          },
          layout: "loose", grid: "trilho",
          gallery: [
            { chapter: { en: "01 · Intro", pt: "01 · Intro" }, kicker: { en: "Angola · Mozambique · 2016", pt: "Angola · Moçambique · 2016" },
              head: { en: "Stay *ON.*", pt: "Fique *ON.*" },
              text: { en: "Globo On is Globo's channel for Angola and Mozambique, launched in 2015. In 2016, on its first birthday, it got a refresh made with the Globo Internacional team: a new mark, new colors, a new voice and a new on-air package. It all starts with a 60-second film.", pt: "O Globo On é o canal da Globo para Angola e Moçambique, lançado em 2015. Em 2016, no primeiro aniversário, ganhou um refresh feito com a equipe da Globo Internacional: marca nova, cores novas, uma voz nova e um pacote on air novo. Tudo começa num filme de 60 segundos." } },
            { video: "images/globo-on/filme-720.mp4", webm: "images/globo-on/filme-720.webm", poster: "images/globo-on/filme-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Institutional film — 60s", pt: "Filme institucional — 60s" } },
            { chapter: { en: "02 · Challenge", pt: "02 · Desafio" }, kicker: { en: "2015 → 2016", pt: "2015 → 2016" },
              // Story from Felipe, Nov 11 2026: created from scratch in 2015, refresh at one year old, like Brazil's Viva but
              // nothing there was a rerun; free on open TV to bring in Globo Internacional subscribers.
              head: { en: "Soap operas *never seen before.*", pt: "Novela *nunca vista.*" },
              text: { en: "Globo On was created from scratch in 2015. It works a bit like Viva, Globo's classics channel in Brazil, with one difference: in Angola and Mozambique these soap operas had never aired, so nothing on it was a rerun. The channel goes free on open TV and opens the door to Globo Internacional, the global reference for Portuguese-language television, for whoever wants to subscribe. One year later it was time for a refresh: the same channel, a brighter screen.", pt: "O Globo On foi criado do zero em 2015. Funciona um pouco como o nosso Viva, com uma diferença: em Angola e Moçambique essas novelas nunca tinham passado, então nada ali era reprise. O canal entra de graça na TV aberta e abre a porta da Globo Internacional, referência mundial de TV em língua portuguesa, para quem quiser assinar. Um ano depois chegou a hora do refresh: o mesmo canal, uma tela mais viva." } },
            // The 2015 GLOBOON wordmark (rebuilt Nov 20 2026 from the 2015 logo pack; the inline copy had been cut in half)
            { src: "images/globo-on/marca-2015.svg", ar: "750/266", col: 1, span: 12 },
            { chapter: { en: "03 · Symbol", pt: "03 · Símbolo" }, kicker: { en: "Studies · seal · 3 versions", pt: "Estudos · selo · 3 versões" },
              // Felipe, Nov 11 2026: the O is not a ring; it stands for the planet, the globe of the parent brand.
              head: { en: "The *O* is the globe.", pt: "O *O* é o globo." },
              text: { en: "In the March 2016 studies, the O of ON grows into a planet, a nod to the globe of the parent brand, and GLOBO shrinks to sit on top of the N. Three versions come out of it: the seal, inside a larger circle; GLOBOON, horizontal, for narrow spaces and small sizes; and ON on its own. The negative version comes first.", pt: "Nos estudos de março de 2016, o O de ON cresce e vira um planeta, uma referência ao globo da marca-mãe, e o GLOBO diminui até sentar em cima do N. Daí saem três versões: o selo, dentro de um círculo maior; o GLOBOON, horizontal, para espaços estreitos e tamanhos pequenos; e o ON sozinho. O negativo vem primeiro." },
              pillsAll: true, pills: [{ en: "Seal", pt: "Selo" }, "GLOBOON", "ON"] },
            { goMarca: true, col: 1, span: 12 },
            { src: "images/globo-on/estudos/estudo-02-c.jpg", ar: "2000/1414", col: 1, span: 6, caption: { en: "Studies, March 2016 — weights of GLOBO against ON", pt: "Estudos, março de 2016 — pesos de GLOBO contra o ON" } },
            { src: "images/globo-on/estudos/estudo-04-c.jpg", ar: "2000/1414", col: 7, span: 6, caption: { en: "Studies, April 2016 — horizontal and vertical", pt: "Estudos, abril de 2016 — horizontal e vertical" } },
            { chapter: { en: "04 · Color", pt: "04 · Cor" }, kicker: { en: "Plurality and diversity", pt: "Pluralidade e diversidade" },
              head: { en: "A brand with *no favorite color.*", pt: "Uma marca *sem cor preferida.*" },
              text: { en: "Like its parent brand, Globo On is always moving: six colors and a cream, mixed in gradients at 45°, always 75% of one and 25% of the other. The logo and text in negative are always cream, never white. On air, the gradient turns into diagonal bands.", pt: "Como a marca-mãe, o Globo On está sempre em movimento: seis cores e um creme, misturados em degradês a 45°, sempre 75% de uma e 25% de outra. Logo e textos em negativo são sempre creme, nunca branco. No ar, o degradê vira faixas diagonais." },
              pillsAll: true, pills: ["#E71D73", "#E94E1B", "#32B3CA", "#FFCC00", "#A48A7B", "#F5F0E0"] },
            { goCores: true, col: 1, span: 12 },
            { chapter: { en: "05 · Type", pt: "05 · Tipografia" }, kicker: "Brandon Grotesque · Futura",
              head: { en: "Clarity and *legibility.*", pt: "Clareza e *legibilidade.*" },
              text: { en: "Brandon Grotesque is the main typeface, in six weights, set in upper and lower case: titles are never all caps. Futura comes in as the secondary family, for support text.", pt: "A Brandon Grotesque é a fonte principal, em seis pesos, sempre em caixa alta e baixa: título nunca vai só em caixa alta. A Futura entra como família secundária, nos textos de apoio." } },
            { src: "images/globo-on/tipo-glifos-2.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Brandon Grotesque — the main typeface", pt: "Brandon Grotesque — a fonte principal" } },
            { src: "images/globo-on/tipo-pesos-2.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Six weights, one line", pt: "Seis pesos, uma frase" } },
            { chapter: { en: "06 · Verbal identity", pt: "06 · Identidade verbal" }, kicker: { en: "Fique ON", pt: "Fique ON" },
              head: { en: "Being *ON* connects us.", pt: "Ficar *ON* nos conecta." },
              text: { en: "ON is switched on, connected, on air. The FIQUE ON (\"stay on\") signature leads a family of lines for the vignettes: being ON brings us closer, shortens distances, connects us. Sometimes ON hides inside the words, in sONhos (dreams) and cONecta (connects).", pt: "ON é ligado, conectado, no ar. A assinatura FIQUE ON puxa uma família de frases para as vinhetas: Ficar ON aproxima, diminui distâncias, nos conecta. Às vezes o ON se esconde dentro das palavras, em sONhos e cONecta." },
              pills: ["*FIQUE ON", "Ficar ON aproxima", "É ficando ON que ficamos juntos", "sONhos · cONecta"] },
            { word: { glyph: "ON", img: "images/globo-on/on-brandon.png", lang: "en", head: "ON · on", note: { en: "English · switched on, connected, on air", pt: "inglês · ligado, conectado, no ar" } }, col: 1, span: 12 },
            { video: "images/globo-on/vinhetas/vinheta-2.mp4", webm: "images/globo-on/vinhetas/vinheta-2.webm", poster: "images/globo-on/vinhetas/vinheta-2-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 12, caption: { en: "Vignette — Ficar ON é se ligar em tudo que emociona", pt: "Vinheta — Ficar ON é se ligar em tudo que emociona" } },
            { video: "images/globo-on/vinhetas/vinheta-4.mp4", webm: "images/globo-on/vinhetas/vinheta-4.webm", poster: "images/globo-on/vinhetas/vinheta-4-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 12, caption: { en: "Vignette — Ligue a energia da emoção, dos sonhos, da imaginação", pt: "Vinheta — Ligue a energia da emoção, dos sonhos, da imaginação" } },
            { video: "images/globo-on/vinhetas/vinheta-3.mp4", webm: "images/globo-on/vinhetas/vinheta-3.webm", poster: "images/globo-on/vinhetas/vinheta-3-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 4 },
            { video: "images/globo-on/vinhetas/vinheta-6.mp4", webm: "images/globo-on/vinhetas/vinheta-6.webm", poster: "images/globo-on/vinhetas/vinheta-6-poster.jpg", ar: "16/9", offset: 1.5, col: 5, span: 4 },
            { video: "images/globo-on/vinhetas/vinheta-7.mp4", webm: "images/globo-on/vinhetas/vinheta-7.webm", poster: "images/globo-on/vinhetas/vinheta-7-poster.jpg", ar: "16/9", offset: 3, col: 9, span: 4, caption: { en: "É ficando ON que ficamos juntos · Ficar ON aproxima · nos cONecta com os sONhos", pt: "É ficando ON que ficamos juntos · Ficar ON aproxima · nos cONecta com os sONhos" } },
            { grid: "fluxo", fullWidthIntro: true, chapter: { en: "07 · Styleframes", pt: "07 · Styleframes" }, kicker: { en: "The originals, 2016", pt: "Os originais, 2016" },
              head: { en: "The screen, *frame by frame.*", pt: "A tela, *quadro a quadro.*" },
              text: { en: "The original styleframes, before they moved: the week line-up, Watch now, Today and Tomorrow, each show in its own color, with Luanda and Maputo times side by side.", pt: "Os styleframes originais, antes de ganharem movimento: a grade da semana, o Assista agora, o Hoje e o Amanhã, cada programa na sua cor, com os horários de Luanda e Maputo lado a lado." } },
            { loop: { frames: ["images/globo-on/styleframes/semana-seq-a.jpg", "images/globo-on/styleframes/semana-seq-b.jpg", "images/globo-on/styleframes/semana-seq-c.jpg", "images/globo-on/styleframes/semana-seq-d.jpg", "images/globo-on/styleframes/semana-seq-e.jpg", "images/globo-on/styleframes/semana-seq-f.jpg", "images/globo-on/styleframes/semana-seq-g.jpg", "images/globo-on/styleframes/semana-seq-h.jpg", "images/globo-on/styleframes/semana-seq-i.jpg", "images/globo-on/styleframes/semana-seq-j.jpg"], fps: 3, ar: "16/9" }, caption: { en: "Series of the week — the promo frame by frame, Monday to Friday", pt: "Séries da semana — a chamada quadro a quadro, de segunda a sexta" }, col: 1, span: 12 }, // was a frame mosaic (Nov 16 2026)
            { goFrames: [
                { src: "images/globo-on/styleframes/semana-1.jpg", big: true },
                { src: "images/globo-on/styleframes/assista-rosa.jpg" },
                { src: "images/globo-on/styleframes/dia-rosa.jpg" },
                { src: "images/globo-on/styleframes/hoje-rosa.jpg" },
                { src: "images/globo-on/styleframes/assistindo-rosa.jpg" },
                { src: "images/globo-on/styleframes/selo-magenta.jpg" },
                { src: "images/globo-on/styleframes/semana-2.jpg", big: true, right: true },
                { src: "images/globo-on/styleframes/selo-roxo.jpg" },
                { src: "images/globo-on/styleframes/assista-laranja.jpg" },
                { src: "images/globo-on/styleframes/assista-areia.jpg" },
                { src: "images/globo-on/styleframes/assista-azul.jpg" },
                { src: "images/globo-on/styleframes/hoje-azul.jpg" },
                { src: "images/globo-on/styleframes/semana-3.jpg", big: true },
                { src: "images/globo-on/styleframes/amanha.jpg" },
                { src: "images/globo-on/styleframes/fique-on-areia.jpg" }
              ], col: 1, span: 12, caption: { en: "Original styleframes — Globo On on air, 2016", pt: "Styleframes originais — on air do Globo On, 2016" } },
            { chapter: { en: "08 · 3D signature", pt: "08 · Assinatura 3D" }, kicker: { en: "End of every vignette", pt: "Fim de cada vinheta" },
              head: { en: "The mark in *three dimensions.*", pt: "A marca em *três dimensões.*" },
              text: { en: "To close vignettes and promos, the seal gets volume: extruded in cream, over the gradient. FIQUE ON became an object too, in white letters.", pt: "Para fechar vinhetas e chamadas, o selo ganha volume: extrudado em creme, sobre o degradê. O FIQUE ON também virou objeto, em letras brancas." } },
            { src: "images/globo-on/onair/fique-on-03.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "FIQUE ON, the signature in 3D", pt: "FIQUE ON, a assinatura em 3D" } },
            { src: "images/globo-on/onair/fique-on-05.jpg", ar: "16/9", col: 1, span: 4 },
            { src: "images/globo-on/onair/fique-on-04.jpg", ar: "16/9", col: 5, span: 4 },
            { src: "images/globo-on/onair/fique-on-06.jpg", ar: "16/9", col: 9, span: 4, caption: { en: "One card per color", pt: "Uma cartela por cor" } },
            { src: "images/globo-on/fique-on-3d-1.jpg", ar: "16/9", col: 1, span: 6 },
            { src: "images/globo-on/fique-on-3d-2.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "White on white — the object before the color", pt: "Branco sobre branco — o objeto antes da cor" } },
            { grid: "fluxo", fullWidthIntro: true, chapter: { en: "09 · On air", pt: "09 · No ar" }, kicker: { en: "On air 2016", pt: "On air 2016" },
              head: { en: "From *You're watching* to *Today.*", pt: "Do *Você está assistindo* ao *Hoje.*" },
              text: { en: "The system on screen: schedule cards with the photo cut by an arc, Luanda and Maputo times side by side, and a FIQUE ON card closing each vignette.", pt: "O sistema na tela: os cards de programação com a foto recortada por um arco, os horários de Luanda e Maputo lado a lado e uma cartela FIQUE ON fechando cada vinheta." } },
            { video: "images/globo-on/onair/assistindo-rosa.mp4", webm: "images/globo-on/onair/assistindo-rosa.webm", poster: "images/globo-on/onair/assistindo-rosa-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 12, caption: { en: "You're watching", pt: "Você está assistindo" } },
            { video: "images/globo-on/onair/assistindo-azul-escuro.mp4", webm: "images/globo-on/onair/assistindo-azul-escuro.webm", poster: "images/globo-on/onair/assistindo-azul-escuro-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 3 },
            { video: "images/globo-on/onair/assistindo-laranja.mp4", webm: "images/globo-on/onair/assistindo-laranja.webm", poster: "images/globo-on/onair/assistindo-laranja-poster.jpg", ar: "16/9", offset: 1, col: 4, span: 3 },
            { video: "images/globo-on/onair/assistindo-azul.mp4", webm: "images/globo-on/onair/assistindo-azul.webm", poster: "images/globo-on/onair/assistindo-azul-poster.jpg", ar: "16/9", offset: 2, col: 7, span: 3 },
            { video: "images/globo-on/onair/assistindo-bege.mp4", webm: "images/globo-on/onair/assistindo-bege.webm", poster: "images/globo-on/onair/assistindo-bege-poster.jpg", ar: "16/9", offset: 3, col: 10, span: 3, caption: { en: "You're watching — the same card in other colors", pt: "Você está assistindo — o mesmo card em outras cores" } },
            { video: "images/globo-on/onair/dia-azul-escuro.mp4", webm: "images/globo-on/onair/dia-azul-escuro.webm", poster: "images/globo-on/onair/dia-azul-escuro-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 12, caption: { en: "Show of the day — the photo inside the circle, Luanda and Maputo times, and the seal closing it", pt: "Programa do dia — a foto dentro do círculo, os horários de Luanda e Maputo e o selo fechando" } },
            { video: "images/globo-on/onair/dia-rosa.mp4", webm: "images/globo-on/onair/dia-rosa.webm", poster: "images/globo-on/onair/dia-rosa-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 3 },
            { video: "images/globo-on/onair/dia-laranja.mp4", webm: "images/globo-on/onair/dia-laranja.webm", poster: "images/globo-on/onair/dia-laranja-poster.jpg", ar: "16/9", offset: 1, col: 4, span: 3 },
            { video: "images/globo-on/onair/dia-azul.mp4", webm: "images/globo-on/onair/dia-azul.webm", poster: "images/globo-on/onair/dia-azul-poster.jpg", ar: "16/9", offset: 2, col: 7, span: 3 },
            { video: "images/globo-on/onair/dia-bege.mp4", webm: "images/globo-on/onair/dia-bege.webm", poster: "images/globo-on/onair/dia-bege-poster.jpg", ar: "16/9", offset: 3, col: 10, span: 3 },
            { video: "images/globo-on/onair/hoje-rosa.mp4", webm: "images/globo-on/onair/hoje-rosa.webm", poster: "images/globo-on/onair/hoje-rosa-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 12, caption: { en: "Today — the show of the night inside the circle, Luanda and Maputo times below", pt: "Hoje — o programa da noite dentro do círculo, horários de Luanda e Maputo embaixo" } },
            { video: "images/globo-on/onair/hoje-azul-escuro.mp4", webm: "images/globo-on/onair/hoje-azul-escuro.webm", poster: "images/globo-on/onair/hoje-azul-escuro-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 3 },
            { video: "images/globo-on/onair/hoje-laranja.mp4", webm: "images/globo-on/onair/hoje-laranja.webm", poster: "images/globo-on/onair/hoje-laranja-poster.jpg", ar: "16/9", offset: 1, col: 4, span: 3 },
            { video: "images/globo-on/onair/hoje-azul.mp4", webm: "images/globo-on/onair/hoje-azul.webm", poster: "images/globo-on/onair/hoje-azul-poster.jpg", ar: "16/9", offset: 2, col: 7, span: 3 },
            { video: "images/globo-on/onair/hoje-bege.mp4", webm: "images/globo-on/onair/hoje-bege.webm", poster: "images/globo-on/onair/hoje-bege-poster.jpg", ar: "16/9", offset: 3, col: 10, span: 3, caption: { en: "Today — the same card in other colors", pt: "Hoje — o mesmo card em outras cores" } },
          ],
        },
      // Globo cases moved in from the work list (Felipe, Nov 26 2026)
    {
      slug: "cinema-especial", // was its own project until Nov 26 2026 (Felipe: moved inside Globo); /p/cinema-especial/ redirects here
      title: "Cinema Especial",
      track: { id: "2WWG2WjVJuJRVmgAxzbkad", name: "Cinema Paradiso", by: "Ennio Morricone" },
      type: "motion",
      client: "TV Globo",
      year: "2016",
      role: { en: "Lead Designer / Illustrator", pt: "Lead Designer / Ilustrador" },
      scope: { en: "TV opening // Style frames // Motion", pt: "Abertura de TV // Style frames // Motion" },
      sector: { en: "TV · Entertainment", pt: "TV · Entretenimento" },
      deliverables: { en: "Opening (black & white base and color version), style frames, logo and logo animation", pt: "Abertura (base P&B e versão colorida), style frames, logo e animação do logo" },
      tags: { en: ["TVOpening", "StyleFrames", "Motion"], pt: ["AberturaDeTV", "StyleFrames", "Motion"] },
      theme: { bg: "#000000", fg: "#ffffff", mute: "#8e8e8e", line: "#2a2a2a", panel: "#111111", accent: "#ffffff" },
      tools: ["Adobe CC"],
      image: "images/cinema-especial/cover.jpg",
      coverVideo: { mp4: "images/cinema-especial/opening.mp4", webm: "images/cinema-especial/opening.webm" }, // v2: film-first cover (Nov 16 2026)
      summary: {
        en: "Opening for Cinema Especial, Globo's movie slot. Ink spreads over old film stock, the featured film's hero surfaces from the stains, and the title lands before the Globo mark closes. Style frames shown with The Amazing Spider-Man as the featured film.",
        pt: "Abertura do Cinema Especial, a faixa de filmes da Globo. A tinta se espalha sobre película antiga, o herói do filme da noite surge das manchas e o título entra antes da marca da Globo fechar. Style frames com O Espetacular Homem-Aranha como filme da noite.",
      },
      layout: "loose", grid: "fluxo",
      // Order (Felipe, Oct 27 2026): logo, logo in motion, black & white opening, colour version frame by frame,
      // the full opening, and the Spider-Man style frames last and small. Grids mixed per chapter.
      gallery: [
        { chapter: { en: "01 · Logo", pt: "01 · Logo" }, kicker: { en: "Final logo", pt: "Logo final" },
          head: { en: "The title, *on its own.*", pt: "O título, *sozinho.*" },
          text: { en: "The final logo: CINEMA in heavy caps with the N cut through, ESPECIAL spaced out underneath.", pt: "O logo final: CINEMA em caixa-alta pesada, com o N cortado, e ESPECIAL espaçado embaixo." } },
        { src: "images/cinema-especial/logo-final-dark.jpg", ar: "16/9", col: 1, span: 12 },
        { chapter: { en: "02 · Logo in motion", pt: "02 · Logo em movimento" }, kicker: { en: "3s animation", pt: "Animação de 3s" }, grid: "fluxo",
          head: { en: "Ink sweeps, *the title settles.*", pt: "A tinta varre, *o título pousa.*" },
          text: { en: "In the 3-second animation, the ink sweeps across the screen until the title settles.", pt: "Na animação de 3 segundos, a tinta varre a tela até o título pousar." } },
        { video: "images/cinema-especial/logo-anim.mp4", webm: "images/cinema-especial/logo-anim.webm", poster: "images/cinema-especial/logo-anim-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Logo animation — 3s", pt: "Animação do logo — 3s" } },
        { chapter: { en: "03 · Black & white opening", pt: "03 · Abertura P&B" }, grid: "fluxo", kicker: { en: "Ink · film stock · title", pt: "Tinta · película · título" },
          head: { en: "One base, *any film.*", pt: "Uma base, *qualquer filme.*" },
          text: { en: "The opening was built first in black and white, with no film inside: paper, ink stains, scratched film stock and the title. That base carries the whole sequence, from Globo Apresenta to the Cinema Especial logo.", pt: "A abertura nasceu em preto e branco, sem filme nenhum dentro: papel, manchas de tinta, película riscada e o título. Essa base segura a sequência inteira, do Globo Apresenta ao logo do Cinema Especial." } },
        { loop: { frames: ["images/cinema-especial/base-01.jpg", "images/cinema-especial/base-02.jpg", "images/cinema-especial/base-03.jpg", "images/cinema-especial/base-04.jpg", "images/cinema-especial/base-05.jpg", "images/cinema-especial/base-06.jpg", "images/cinema-especial/base-07.jpg"], fps: 3, ar: "16/9" }, caption: { en: "Black & white base", pt: "Base P&B" }, col: 1, span: 12 }, // v2: was a flip of these frames (Nov 16 2026)
        { chapter: { en: "04 · Color version", pt: "04 · Versão colorida" }, kicker: { en: "The film of the night", pt: "O filme da noite" },
          head: { en: "The same base, now *on fire.*", pt: "A mesma base, agora *pegando fogo.*" },
          text: { en: "Over the same base, the paper turns warm, the ink burns in reds and browns, and the stars of the night's film surface from the stains while CINEMA and ESPECIAL slide in.", pt: "Na mesma base, o papel esquenta, a tinta queima em vermelhos e marrons e os astros do filme da noite surgem das manchas enquanto CINEMA e ESPECIAL deslizam pra dentro." } },
        { loop: { frames: ["images/cinema-especial/color-01.jpg", "images/cinema-especial/color-02.jpg", "images/cinema-especial/color-03.jpg", "images/cinema-especial/color-04.jpg", "images/cinema-especial/color-05.jpg", "images/cinema-especial/color-06.jpg", "images/cinema-especial/color-07.jpg"], fps: 3, ar: "16/9" }, caption: { en: "Color version", pt: "Versão colorida" }, col: 1, span: 12 }, // v2: was a flip of these frames (Nov 16 2026)
        { fullWidthIntro: true, chapter: { en: "05 · Opening", pt: "05 · Abertura" }, kicker: { en: "Globo's movie slot", pt: "A faixa de filmes da Globo" }, grid: "fluxo",
          head: { en: "Ink, old film and the *hero of the night.*", pt: "Tinta, película antiga e o *herói da noite.*" },
          text: { en: "Ink spreads over old film stock, the featured film's hero surfaces from the stains, and the title lands before the Globo mark closes.", pt: "A tinta se espalha sobre película antiga, o herói do filme da noite surge das manchas e o título entra antes da marca da Globo fechar." } },
        { size: "cinema-finale", video: "images/cinema-especial/opening.mp4", webm: "images/cinema-especial/opening.webm", poster: "images/cinema-especial/opening-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Opening — 7s preview", pt: "Abertura — prévia de 7s" } },
      ],
    },
    // Gig poster for Cine Joia (Felipe, Oct 27 2026); material from Drive "07. OUTROS/CINE JOIA & POSTERS/JOIA#04 - DIRTY PROJECTORS"
    {
      slug: "popstar", // was its own project until Nov 26 2026 (Felipe: moved inside Globo); /p/popstar/ redirects here
      title: "PopStar",
      track: { id: "5I0WMWBGRuHiAwNa6yjm9r", name: "Lucky Star", by: "Madonna" },
      type: "motion",
      client: "TV Globo",
      year: "2017",
      role: { en: "Art Direction · Opening Design", pt: "Direção de Arte · Abertura" },
      scope: { en: "TV opening // Visual identity // Entertainment", pt: "Abertura de TV // Identidade visual // Entretenimento" },
      sector: { en: "Television · Music · Entertainment", pt: "Televisão · Música · Entretenimento" },
      deliverables: { en: "Opening title sequence, logo development and visual studies", pt: "Abertura, desenvolvimento de marca e estudos visuais" },
      tags: { en: ["TVOpening", "TitleSequence", "VisualIdentity"], pt: ["AberturaDeTV", "Vinheta", "IdentidadeVisual"] },
      theme: { bg: "#070316", fg: "#ffffff", mute: "#a29bb9", line: "#39304d", panel: "#120b28", accent: "#e900d2" },
      tools: ["Adobe CC"],
      image: "images/popstar/neon.jpg",
      coverVideo: { mp4: "images/popstar/opening-v2.mp4", webm: "images/popstar/opening.webm" }, // v2: film-first cover (Nov 16 2026)
      hero: "bleed",
      heroAr: "16/9",
      summary: {
        en: "A stage built for familiar faces in unfamiliar roles. In Globo's 2017 musical reality PopStar, 14 TV personalities took the spotlight as singers. I worked on the show's opening: a star-shaped identity moving from a stripped-back graphic symbol into a colorful, glowing entertainment spectacle.",
        pt: "Um palco pra rostos conhecidos em papéis inesperados. No PopStar, reality musical da Globo de 2017, 14 personalidades da TV encararam o microfone como cantores. Trabalhei na abertura do programa: uma identidade em torno da estrela, que sai de um símbolo gráfico enxuto e vira um espetáculo de luz e cor.",
      },
      layout: "loose", grid: "fluxo",
      gallery: [
        { chapter: { en: "01 · Opening", pt: "01 · Abertura" }, kicker: { en: "TV Globo · 2017", pt: "TV Globo · 2017" },
          head: { en: "From familiar faces to *pop stars.*", pt: "De rostos conhecidos a *astros pop.*" },
          text: { en: "The opening connects the show's central idea with the energy of a live music performance: 14 familiar faces step out of their usual roles and into the spotlight.", pt: "A abertura leva a ideia do programa pra energia de um show ao vivo: 14 rostos conhecidos saem dos papéis de sempre e vão pro centro do palco." } },
        { fullWidthIntro: true, chapter: { en: "02 · Visual identity", pt: "02 · Identidade visual" }, kicker: { en: "Symbol · Wordmark", pt: "Símbolo · Logotipo" },
          head: { en: "The star starts *with a line.*", pt: "A estrela começa *com uma linha.*" },
          text: { en: "Simple strokes outline the star and staff-like graphic, setting up the foundation for the PopStar wordmark and the full on-screen identity.", pt: "Traços simples desenham a estrela sobre uma estrutura que lembra uma pauta musical. É a base do logotipo PopStar e de toda a identidade na tela." } },
        { flipWide: true, flip: [
          { src: "images/popstar/symbol-tight.jpg", popstarInvert: true, ar: "16/9", caption: { en: "Symbol study", pt: "Estudo do símbolo" } },
          { src: "images/popstar/logo-tight.jpg", popstarInvert: true, ar: "16/9", caption: { en: "Wordmark construction", pt: "Construção do logotipo" } }
        ], col: 1, span: 12 },
        { video: "images/popstar/opening-v2.mp4", webm: "images/popstar/opening.webm", poster: "images/popstar/neon.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Original PopStar opening · TV Globo · 2017", pt: "Abertura original do PopStar · TV Globo · 2017" } },
        { chapter: { en: "03 · Showtime", pt: "03 · Hora do show" }, kicker: { en: "The on-screen expression", pt: "A identidade na tela" },
          head: { en: "From black lines to *neon lights.*", pt: "Do traço preto às *luzes de neon.*" },
          text: { en: "The restrained graphic foundation transforms into a bright stage-world of glowing lines, saturated color and showtime spectacle.", pt: "A base gráfica contida vira um universo de palco: linhas luminosas, cores saturadas e clima de grande show." } },
        { src: "images/popstar/neon.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "PopStar — final on-screen identity", pt: "PopStar — identidade final na tela" } },
        { chapter: { en: "04 · On air", pt: "04 · No ar" }, kicker: { en: "Sunday afternoons · Globo", pt: "Domingo à tarde · Globo" },
          head: { en: "Familiar faces. *Unexpected voices.*", pt: "Rostos conhecidos. *Vozes inesperadas.*" },
          text: { en: "Hosted by Fernanda Lima, the first season brought together André Frateschi, Claudio Lins, Eduardo Sterblitch, Fabiana Karla, Lucio Mauro Filho, Mariana Rios, Sabrina Parlatore and other TV personalities. André Frateschi won the 2017 final.", pt: "Apresentada por Fernanda Lima, a primeira temporada reuniu André Frateschi, Claudio Lins, Eduardo Sterblitch, Fabiana Karla, Lucio Mauro Filho, Mariana Rios, Sabrina Parlatore e outras personalidades da TV. André Frateschi venceu a final de 2017." } },
        { src: "images/popstar/cast.jpg", ar: "2048/1365", col: 1, span: 12, caption: { en: "Cast and host · PopStar, 2017", pt: "Elenco e apresentadora · PopStar, 2017" } },
        { episodeLink: { url: "https://globoplay.globo.com/popstar/t/sDWCkghbGS/", title: { en: "Watch the grand final", pt: "Assistir à grande final" }, detail: { en: "Episode 10 · 10 Sep 2017 · Globoplay", pt: "Episódio 10 · 10 set 2017 · Globoplay" } } },
      ],
    },
        {
          // Globoplay, 2015 (own project until Nov 13 2026)
          slug: "globoplay",
          title: "Globoplay",
          type: "branding",
          client: "Globo",
          credits: [
            { role: { en: "Animation", pt: "Animação" }, name: "Bild" },
            { role: "Type design", name: "Plau" },
            { role: { en: "Globo team", pt: "Time Globo" }, name: "Mariana Sá, Sérgio Valente, Cristiano Calvé" },
          ],
          year: "2015",
          role: { en: "Lead Designer / Illustrator", pt: "Lead Designer / Ilustrador" },
          scope: { en: "Visual identity // Vignette // Motion", pt: "Identidade visual // Vinheta // Motion" },
          sector: { en: "Streaming · TV", pt: "Streaming · TV" },
          deliverables: { en: "Logo and symbol, vignette, sign-off of the launch film", pt: "Logo e símbolo, vinheta, assinatura do filme de lançamento" },
          tags: { en: ["Branding", "Streaming", "Motion"], pt: ["Branding", "Streaming", "Motion"] },
          tools: ["Adobe CC"],
          image: "images/globoplay/vinheta-poster.jpg",
          coverVideo: { mp4: "images/globoplay/vinheta.mp4" },
          summary: {
            en: "Visual identity for Globoplay, Globo's streaming platform, and direction of its vignette. This is where Globotipo, Globo's own typeface, was born.",
            pt: "Identidade visual do Globoplay, o streaming da Globo, e direção da vinheta. Foi nesse projeto que nasceu a Globotipo, a fonte própria da casa.",
          },
          layout: "loose", grid: "destaque",
          gallery: [
            { chapter: { en: "02 · Type", pt: "02 · Tipografia" }, kicker: { en: "Where Globotipo was born", pt: "Onde nasceu a Globotipo" },
              head: { en: "A more modern *Futura.*", pt: "Uma Futura *mais moderna.*" },
              text: { en: "Globo still mixed Swiss, Avant Garde and Futura. Globoplay is when we decided on our own typeface: my idea was a more modern Futura with rounded corners.", pt: "A Globo ainda misturava Swiss, Avant Garde e Futura. Foi no Globoplay que a gente decidiu ter uma fonte própria: minha ideia era uma Futura mais moderna, com cantos arredondados." },
              pills: ["Swiss", "Avant Garde", "Futura", "*Globotipo"] },
            { src: "images/globoplay/logo-05.jpg", ar: "1920/480", col: 1, span: 12, caption: { en: "The logo, already with the rounded letters", pt: "O logo, já com as letras arredondadas" } },
            { src: "images/globo/globotipo-familia.jpg", ar: "1901/1028", col: 1, span: 12, caption: { en: "Globotipo, the family that grew out of it", pt: "Globotipo, a família que saiu daqui" } },
            { chapter: { en: "03 · Brand", pt: "03 · Marca" }, kicker: { en: "Logo and symbol", pt: "Logo e símbolo" },
              head: { en: "Globo's circle *hits play.*", pt: "O círculo da Globo *aperta o play.*" },
              text: { en: "The symbol joins the Globo circle to a play button. In the vignette, strokes and color build the full name, which then folds into the symbol.", pt: "O símbolo junta o círculo da Globo com o botão de play. Na vinheta, traços e cor vão montando o nome inteiro, que depois se fecha no símbolo." } },
            { loop: { frames: ["images/globoplay/logo-01.jpg", "images/globoplay/logo-02.jpg", "images/globoplay/logo-03.jpg", "images/globoplay/logo-04.jpg", "images/globoplay/logo-05.jpg", "images/globoplay/logo-06.jpg"], fps: 4, ar: "1920/480" }, caption: { en: "Vignette", pt: "Vinheta" }, col: 1, span: 12 }, // v2: was a flip of these frames (Nov 16 2026)
            { chapter: { en: "04 · Launch", pt: "04 · Lançamento" }, kicker: { en: "Launch film", pt: "Filme de lançamento" },
              head: { en: "Globo's faces, *in the palm of your hand.*", pt: "Os rostos da Globo *na palma da mão.*" },
              text: { en: "In the launch film the network's faces jump onto phones, tablets and laptops, and the Globoplay sign-off closes it.", pt: "No filme de lançamento, os rostos da casa pulam pro celular, pro tablet e pro notebook, e a assinatura do Globoplay fecha o filme." } },
            { video: "images/globoplay/filme.mp4", webm: "images/globoplay/filme.webm", poster: "images/globoplay/filme-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Launch film — 30s", pt: "Filme de lançamento — 30s" } },
          ],
        },
    {
      slug: "tela-quente", // was its own project until Nov 26 2026 (Felipe: moved inside Globo); /p/tela-quente/ redirects here
      title: "Tela Quente",
      track: { id: "6ZFbXIJkuI1dVNWvzJzown", name: "Time", by: "Hans Zimmer" },
      type: "motion",
      client: "TV Globo",
      year: "2016",
      role: { en: "Lead Designer / Concept / Illustrator", pt: "Lead Designer / Conceito / Ilustrador" },
      scope: { en: "TV opening // Logo // 3D // Motion", pt: "Abertura de TV // Logo // 3D // Motion" },
      sector: { en: "TV · Entertainment", pt: "TV · Entretenimento" },
      deliverables: { en: "Opening, redesigned 3D logo, one opening per film, animatic and studies", pt: "Abertura, logo redesenhado em 3D, uma abertura para cada filme, animático e estudos" },
      tags: { en: ["TVOpening", "3D", "Motion"], pt: ["AberturaDeTV", "3D", "Motion"] },
      tools: ["Adobe CC"],
      image: "images/tela-quente/render-branco.jpg",
      coverVideo: { mp4: "images/tela-quente/abertura.mp4", webm: "images/tela-quente/abertura.webm" }, // v2: film-first cover (Nov 16 2026)
      summary: {
        en: "New opening for Tela Quente, one of Brazil's most classic movie slots, on Globo. The red and silver look gives way to Globo's white and 3D, and the colored screens of the original logo come back as a rainbow.",
        pt: "Nova abertura da Tela Quente, uma das sessões de cinema mais clássicas do Brasil, na Globo. Sai o visual vermelho e prateado, entram o branco e o 3D da Globo, e as telas coloridas do logo original voltam em arco-íris.",
      },
      layout: "loose", grid: "trilho",
      gallery: [
        { chapter: { en: "01 · Challenge", pt: "01 · Desafio" }, kicker: { en: "Where it started", pt: "Onde tudo começou" },
          head: { en: "Bring back the *colored screens.*", pt: "Trazer de volta as *telas coloridas.*" },
          text: { en: "The Tela Quente opening was all red and silver. I wanted to bring back the classic version, with colored screens, and take it to Globo's new look: lots of white and 3D.", pt: "A abertura da Tela Quente era toda vermelha e prateada. Eu quis trazer de volta a versão clássica, com as telas coloridas, e levar isso pro visual novo da Globo: muito branco e 3D." } },
        { src: "images/tela-quente/logo-1999.jpg", ar: "820/593", col: 1, span: 5, caption: { en: "The classic logo, 1999 — historical reference", pt: "O logo clássico, 1999 — referência histórica" } },
        { video: "images/tela-quente/abertura-anterior.mp4", webm: "images/tela-quente/abertura-anterior.webm", poster: "images/tela-quente/abertura-anterior-poster.jpg", ar: "16/9", col: 6, span: 7, caption: { en: "The previous opening, red and silver — reference", pt: "A abertura anterior, vermelha e prateada — referência" } },
        { chapter: { en: "02 · Concept", pt: "02 · Conceito" }, kicker: { en: "White, 3D and color", pt: "Branco, 3D e cor" },
          head: { en: "All white, and the screens *in rainbow.*", pt: "Tudo branco, e as telas *em arco-íris.*" },
          text: { en: "The letters became white 3D blocks and the screens of the E got their color back, in a parallel with the LGBT rainbow flag, a conversation also happening at the time.", pt: "As letras viraram blocos brancos em 3D e as telas do E ganharam cor de novo, num paralelo com a bandeira LGBTQIA+ do arco-íris, uma conversa que também estava rolando na época." },
          pills: [{ en: "White", pt: "Branco" }, "3D", { en: "*Colored screens", pt: "*Telas coloridas" }, { en: "Rainbow", pt: "Arco-íris" }] },
        { src: "images/tela-quente/cover.jpg", ar: "2000/1124", col: 1, span: 12, caption: { en: "The new logo, white 3D with the rainbow screens", pt: "O novo logo, 3D branco com as telas em arco-íris" } },
        { chapter: { en: "03 · Opening", pt: "03 · Abertura" }, kicker: { en: "The final opening", pt: "A abertura final" },
          head: { en: "Glass, light and the logo *floating in the studio.*", pt: "Vidro, luz e o logo *flutuando no estúdio.*" },
          text: { en: "In the final opening, glass shards swirl through a concrete studio, form a crystal car that shatters into light, and the logo settles, floating in the middle of the room.", pt: "Na abertura final, cacos de vidro giram por um estúdio de concreto, formam um carro de cristal que se desfaz em luz, e o logo pousa, flutuando no meio da sala." } },
        { video: "images/tela-quente/abertura.mp4", webm: "images/tela-quente/abertura.webm", poster: "images/tela-quente/abertura-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Opening — 7s", pt: "Abertura — 7s" } },
        { chapter: { en: "04 · One opening per film", pt: "04 · Uma abertura para cada filme" }, kicker: { en: "The film of the night", pt: "O filme da noite" },
          head: { en: "The studio stays, *the film comes in.*", pt: "O estúdio fica, *o filme entra.*" },
          text: { en: "As in Cinema Especial, the idea was for the opening to always link to the film. The studio and the logo stay, and the night's film takes over the room: the wave floods it, Maleficent walks in, the tornado passes through.", pt: "Como no Cinema Especial, a ideia era a abertura conversar sempre com o filme. O estúdio e o logo ficam, e o filme da noite toma conta da sala: a onda invade, a Malévola entra, o tornado passa." } },
        { src: "images/tela-quente/filme-a-onda.jpg", ar: "16/9", col: 1, span: 4, caption: { en: "The Wave", pt: "A Onda" } },
        { src: "images/tela-quente/filme-malevola.jpg", ar: "16/9", col: 5, span: 4, caption: { en: "Maleficent", pt: "Malévola" } },
        { src: "images/tela-quente/filme-no-olho-do-tornado.jpg", ar: "16/9", col: 9, span: 4, caption: { en: "Into the Storm", pt: "No Olho do Tornado" } },
        { chapter: { en: "05 · Process", pt: "05 · Processo" }, kicker: { en: "Animatic · studies", pt: "Animático · estudos" },
          head: { en: "Before the final, *other paths.*", pt: "Antes da versão final, *outros caminhos.*" },
          text: { en: "The first animatic set the logo in an all-white world: a popcorn bucket opens onto it, surrounded by films turned into white objects. Another study dropped colored glass pieces into the logo.", pt: "O primeiro animático colocava o logo num mundo todo branco: um balde de pipoca se abre e revela o logo, cercado de filmes transformados em objetos brancos. Outro estudo jogava peças de vidro coloridas sobre o logo." } },
        { video: "images/tela-quente/animatico.mp4", webm: "images/tela-quente/animatico.webm", poster: "images/tela-quente/animatico-poster.jpg", ar: "16/9", col: 1, span: 6, caption: { en: "First animatic — 6s", pt: "Primeiro animático — 6s" } },
        { video: "images/tela-quente/estudo-vidro.mp4", webm: "images/tela-quente/estudo-vidro.webm", poster: "images/tela-quente/estudo-vidro-poster.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "Study, colored glass — 8s", pt: "Estudo, vidro colorido — 8s" } },
        { src: "images/tela-quente/render-branco-icones.jpg", ar: "1920/1078", col: 1, span: 12, caption: { en: "The white world of the animatic, films turned into objects", pt: "O mundo branco do animático, com filmes virando objetos" } },
        { chapter: { en: "06 · Behind the scenes", pt: "06 · Bastidores" }, kicker: { en: "Many people, many ideas", pt: "Muita gente, muitas ideias" },
          head: { en: "One opening, *many ideas.*", pt: "Uma abertura, *muitas ideias.*" },
          text: { en: "At a broadcaster, many people take part in an opening. It went through many versions, and you learn to embrace ideas along the way. It is never one creation alone, and always a pleasure.", pt: "Numa emissora, muita gente participa de uma abertura. Essa passou por muitas versões, e a gente aprende a abraçar as ideias que aparecem no caminho. Nunca é criação de uma pessoa só, e é sempre um prazer." } },
      ],
    },
      ],
    },
    // Curated work order (Oct 28 2026): brand and campaign work first, alternating disciplines; Logofolio last. Navigation follows this list.
    {
      title: "Seja ANTI",
      aiTag: true, // blue AI pill on the work list (Felipe, Dec 22 2026)
      // Felipe, Dec 21 2026 ("aprovado"): one closing line for the result and, where marked, what the AI did
      aiNote: { en: "Concept explored in Midjourney; the main material and every hero made in FLORA with Claude Code, and the whole rollout built in Claude Code", pt: "Conceito explorado no Midjourney; o material principal e todos os heroes feitos no FLORA com Claude Code, e todo o desdobramento em Claude Code" },
      result: { en: "Lead Designer & Art Director · activation, films, posters, social and landing page · 23 posters, 117 social statics, 4 films", pt: "Lead Designer e Diretor de Arte · ativação, filmes, pôsteres, social e landing page · 23 pôsteres, 117 posts estáticos, 4 filmes" },
      track: { id: "59WN2psjkt1tyaxjspN8fp", name: "Killing In The Name", by: "Rage Against The Machine" },
      type: "campaign",
      client: "ANTI Creative Finance",
      // Credits (ficha técnica): shown in the meta after Tools; url makes the name a link
      credits: [
        { role: { en: "Agency", pt: "Agência" }, name: "Fair Creativity Shop", url: "https://fair.com.ag/" },
        { role: "COO", name: "Mauricio Prado" },
        { role: "CCO / Copywriter", name: "Juliano Ribas" },
        { role: { en: "Production", pt: "Produção" }, name: "CASAAS", url: "https://casaas.com.br/" },
      ],
      year: "2026",
      role: { en: "Lead Designer / Art Director / AI Creator / UX/UI", pt: "Lead Designer / Diretor de Arte / AI Creator / UX/UI" },
      scope: { en: "Campaign // Activation // Digital", pt: "Campanha // Ativação // Digital" },
      sector: { en: "Finance for creatives", pt: "Finanças para criativos" },
      deliverables: { en: "Activation, films, posters, social content and landing page", pt: "Ativação, filmes, pôsteres, conteúdo de redes sociais e landing page" },
      tags: { en: ["Campaign", "Activation", "OOH", "Digital"], pt: ["Campanha", "Ativação", "OOH", "Digital"] },
      // Black page, white type, ANTI lime accent
      theme: { bg: "#000000", fg: "#ffffff", mute: "#8e8e8e", line: "#2a2a2a", panel: "#111111", accent: "#d7f205" },
      // Tools in use order; a leading * marks an AI tool
      tools: ["Adobe CC", "*Flora.AI", "*Claude Code", "*Midjourney"],
      image: "images/anti/skeletons.jpg",
      link: { label: "naoespere.sejaanti.com.br", url: "https://naoespere.sejaanti.com.br" },
      summary: {
        en: "“Não espere uma vida para receber.” Don't wait a lifetime to get paid. At the Clube de Criação de São Paulo festival, four benches were taken by skeletons still waiting for their money: the Influencer, the Producer, the Creator and the Creative. The idea then ran through films, street posters, social and a landing page.",
        pt: "“Não espere uma vida para receber.” No festival do Clube de Criação de São Paulo, quatro esqueletos tomaram quatro bancos, ainda à espera do pagamento: o Influencer, o Produtor, o Creator e o Criativo. Depois, a ideia ganhou filmes, lambe-lambes, redes sociais e uma landing page.",
      },
      stats: [
        ["4", { en: "Benches", pt: "Bancos" }],
        ["4", { en: "Films", pt: "Filmes" }],
        ["23", { en: "Posters", pt: "Pôsteres" }],
        ["117", { en: "Social statics", pt: "Posts estáticos" }],
        ["30", { en: "Animations", pt: "Animações" }],
        ["1", { en: "Landing page", pt: "Landing page" }],
      ],
      // Loose layout: benches float as a staggered collage, the campaign line sits big between them and the films
      layout: "loose", grid: "fluxo",
      gallery: [
        { chapter: { en: "01 · Idea", pt: "01 · Ideia" }, kicker: { en: "Receba antes, seja ANTI", pt: "Receba antes, seja ANTI" },
          head: { en: "Don't wait a *lifetime* to get paid.", pt: "Não espere uma *vida* para receber." },
          text: { en: "The campaign line, taken literally: people who waited so long for their money that only the skeleton is left. The Influencer, the Producer, the Creator and the Creative.", pt: "A frase da campanha, levada ao pé da letra: gente que esperou tanto pelo pagamento que só sobrou o esqueleto. O Influencer, o Produtor, o Creator e o Criativo." } },
        { chapter: { en: "02 · Activation", pt: "02 · Ativação" }, kicker: { en: "Clube de Criação de São Paulo", pt: "Clube de Criação de São Paulo" },
          head: { en: "Four benches, four skeletons, *still waiting.*", pt: "Quatro bancos, quatro esqueletos, *ainda esperando.*" },
          text: { en: "At the Clube de Criação de São Paulo festival, four benches were taken by skeletons still waiting for their money.", pt: "No festival do Clube de Criação de São Paulo, quatro esqueletos tomaram quatro bancos, ainda à espera do pagamento." } },
        { flip: [
            { src: "images/anti/bench-influencer.jpg", ar: "9/5", caption: { en: "Bench 01 — Influencer", pt: "Banco 01 — Influencer" } },
            { src: "images/anti/bench-produtor.jpg", ar: "9/5", caption: { en: "Bench 02 — Producer", pt: "Banco 02 — Produtor" } },
            { src: "images/anti/bench-creator.jpg", ar: "9/5", caption: { en: "Bench 03 — Creator", pt: "Banco 03 — Creator" } },
            { src: "images/anti/bench-criativo.jpg", ar: "9/5", caption: { en: "Bench 04 — Creative", pt: "Banco 04 — Criativo" } },
          ], col: 1, span: 12 },
        { chapter: { en: "03 · Street", pt: "03 · Rua" }, kicker: { en: "Lambe-lambes · São Paulo", pt: "Lambe-lambes · São Paulo" },
          head: { en: "From the festival to the *street.*", pt: "Do festival para a *rua.*" } },
        // Free my freela poster removed for now (Felipe, Oct 26 2026); file kept. Backstage film (film-ccsp) moved to
        // 04 Digital, beside the headline (Felipe, Oct 27 2026)
        { src: "images/anti/poster-skeleton.jpg", ar: "1411/2000", col: 1, span: 6 },
        { src: "images/anti/poster-anti.jpg", ar: "1411/2000", col: 7, span: 6 },
        { src: "images/anti/street-posters.jpg", ar: "2000/1121", col: 1, span: 12, caption: { en: "Lambe-lambe posters on the street, São Paulo", pt: "Lambe-lambes nas ruas de São Paulo" } },
        { src: "images/anti/street-wall-night.jpg", ar: "2000/1121", col: 1, span: 12 },
        // Yellow poster wall (street-wall-yellow.jpg) removed by Felipe, Oct 26 2026; file kept
        { chapter: { en: "04 · Digital", pt: "04 · Digital" }, kicker: { en: "naoespere.sejaanti.com.br", pt: "naoespere.sejaanti.com.br" },
          head: { en: "A landing page that counts the *wait.*", pt: "Uma landing page que conta a *espera.*" } },
        { embed: { url: "https://naoespere.sejaanti.com.br", src: "embeds/anti/index.html", w: 1440, h: 900 }, poster: "images/anti/site-espere.jpg", col: 1, span: 12, featureWide: true,
          side: { video: "images/anti/film-ccsp.mp4", poster: "images/anti/film-ccsp-poster.jpg", ar: "9/16", caption: { en: "Backstage — ANTI at the CCSP festival", pt: "Bastidores — ANTI no festival do CCSP" } },
          caption: { en: "Landing page, live — click to open the site", pt: "Landing page no ar — clica pra abrir o site" } },
        { chapter: { en: "05 · Films", pt: "05 · Filmes" }, kicker: { en: "4 films", pt: "4 filmes" },
          head: { en: "The same wait, *in motion.*", pt: "A mesma espera, *em movimento.*" } },
        // 2×2, yellow and red on the diagonal; each film starts at a different point so the four never look in sync
        { video: "images/anti/film-freela.mp4", webm: "images/anti/film-freela.webm", poster: "images/anti/film-freela-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 6, caption: { en: "Film 001 — Free my freela", pt: "Filme 001 — Free my freela" } },
        { video: "images/anti/film-umavida.mp4", webm: "images/anti/film-umavida.webm", poster: "images/anti/film-umavida-poster.jpg", ar: "16/9", offset: 2.5, col: 7, span: 6, caption: { en: "Film 003 — Uma vida", pt: "Filme 003 — Uma vida" } },
        { video: "images/anti/film-payday.mp4", webm: "images/anti/film-payday.webm", poster: "images/anti/film-payday-poster.jpg", ar: "16/9", offset: 5, col: 1, span: 6, caption: { en: "Film 004 — Payday", pt: "Filme 004 — Payday" } },
        { video: "images/anti/film-jab.mp4", webm: "images/anti/film-jab.webm", poster: "images/anti/film-jab-poster.jpg", ar: "16/9", offset: 7.5, col: 7, span: 6, caption: { en: "Film 002 — Jab", pt: "Filme 002 — Jab" } },
        { spin: { frames: "images/anti/spin/###.jpg", count: 120 }, ar: "16/9", col: 1, span: 12, caption: { en: "The waiting skeleton, in 360°", pt: "O esqueleto à espera, em 360°" } },
      ],
    },
    // Ramón: year and concept supplied by Felipe. Live since Nov 16 2026 (Felipe: "Publish both"); credits still pending.
    {
      "title": "Ramón",
      "slug": "ramon-vasconcelos",
      "type": "branding",
      "client": "Ramón Vasconcelos",
      "year": "2018",
      "track": { "id": "1IqF5PUDUnaykHLs0RWbDO", "name": "Time Moves Slow", "by": "BADBADNOTGOOD" }, // Felipe, Dec 5 2026
      "role": { "en": "Brand Designer / Graphic Designer / Art Director", "pt": "Brand designer / Designer gráfico / Diretor de arte" },
      "scope": {
        "en": "Visual identity",
        "pt": "Identidade visual"
      },
      "sector": {
        "en": "Photography · Toronto",
        "pt": "Fotografia · Toronto"
      },
      "tags": {
        "en": [
          "Branding",
          "Photography",
          "Identity"
        ],
        "pt": [
          "Branding",
          "Fotografia",
          "Identidade"
        ]
      },
      "tools": [
        "Adobe CC",
        "*Claude Code",
        "*Flora.AI"
      ], // Felipe, Dec 22 2026: Claude Code + Flora.AI (the application mockups and the 2x board upscale)
      "image": "images/ramon/cover-bubble-hd.jpg", // Felipe, Dec 21 2026: the bubble-gum portrait is the cover (the B&W fence photo was tried first); rebuilt from photo-01 and upscaled 2x with EDSR to 2500 px
      "layout": "ramon",
      "gallery": [],
      "summary": {
        "en": "A visual identity for Toronto-based photographer Ramón Vasconcelos. I used the accent in his name as the element above the camera, joining the shutter click to the lens. A black-and-white signature leaves the color to his photographs.",
        "pt": "Uma identidade visual para Ramón Vasconcelos, fotógrafo que vive em Toronto. Transformei o acento do nome no elemento sobre a câmera, unindo o clique à lente. Uma assinatura em preto e branco deixa a cor por conta das fotografias."
      },
      "link": {
        "label": "ramonvasconcelos.com",
        "url": "https://ramonvasconcelos.com/"
      },
      "theme": {
        "bg": "#ffffff",
        "fg": "#000000",
        "mute": "#595959",
        "line": "#dddddd",
        "panel": "#ffffff",
        "accent": "#000000"
      }
    },
    {
      title: "SCRV*",
      track: { id: "0LrwgdLsFaWh9VXIjBRe8t", name: "Changes", by: "David Bowie" },
      type: "branding",
      client: "SCRV.ag",
      year: "2025",
      role: { en: "Brand Strategist / Brand Consultant / Lead Designer / Art Director / Motion Designer", pt: "Brand Strategist / Consultor de marca / Lead Designer / Diretor de Arte / Motion Designer" },
      scope: { en: "Rebranding // Positioning // Brand content", pt: "Rebranding // Posicionamento // Conteúdo de marca" },
      sector: { en: "Branding and brand content agency", pt: "Agência de branding e conteúdo de marca" },
      deliverables: { en: "Symbol, logo, color, type, kinetic type, posters, social and deck", pt: "Símbolo, logotipo, cores, tipografia, tipografia cinética, lambe-lambes, redes e deck" },
      tags: { en: ["Rebranding", "Positioning", "BrandContent"], pt: ["Rebranding", "Posicionamento", "ConteúdoDeMarca"] },
      // SCRV's own code: Deep Black page, Hey Grey type, Red Fuse accent
      theme: { bg: "#000000", fg: "#c2cec9", mute: "#7f8a86", line: "#2a2e2c", panel: "#111111", accent: "#f61009" },
      tools: ["Adobe CC", "*Flora.AI", "*Claude Code"],
      // Felipe, Dec 27 2026: AI for production and scale only
      aiNote: { en: "AI for production and scale only: 3D agents, replication and the like.", pt: "IA só na produção e na escala: agentes de 3D, replicação e afins." },
      image: "images/scriva/cover.jpg",
      summary: {
        en: "Rebranding for SCRV.ag, an agency that only posts when it makes sense. Think (+), create (×), position (✱): three verbs, three marks that together make the asterisk. Red Fuse, Deep Black and Hey Grey, in Mango Grotesque and Space Mono.",
        pt: "Rebranding da SCRV.ag, agência que só posta quando faz sentido. Pensar (+), criar (×), posicionar (✱): três verbos, três sinais que, juntos, formam o asterisco. Red Fuse, Deep Black e Hey Grey, em Mango Grotesque e Space Mono.",
      },
      // Story: the symbol, the system, type in motion, the street, then the agency's own voice
      layout: "loose", grid: "cartaz",
      gallery: [
        { chapter: { en: "01 · Challenge", pt: "01 · Desafio" }, kicker: { en: "The brief", pt: "O briefing" },
          head: { en: "Break the *status quo.*", pt: "Quebrar o *status quo.*" },
          text: { en: "The Venezuelan founder took the name from escriba, Spanish for scribe. His way of working is almost revolutionary, and the agency needed a face to match: modern, disruptive, even aggressive, to break the status quo of brand agencies.", pt: "O fundador é venezuelano e tirou o nome de escriba, quem escreve. O jeito dele de trabalhar é quase revolucionário, e a agência precisava de uma cara à altura: moderna, disruptiva, até agressiva, pra quebrar o status quo das agências de branding." } },
        { chapter: { en: "02 · Symbol", pt: "02 · Símbolo" }, kicker: { en: "Think + · Create × · Position ✱", pt: "Pensar + · Criar × · Posicionar ✱" },
          head: { en: "Three verbs, *three marks.*", pt: "Três verbos, *três sinais.*" },
          text: { en: "An agency that only posts when it makes sense. Think (+), create (×), position (✱): three verbs became three marks, and together they make the asterisk.", pt: "Uma agência que só posta quando faz sentido. Pensar (+), criar (×), posicionar (✱): três verbos viraram três sinais, e juntos formam o asterisco." } },
        { video: "images/scriva/asterisk.mp4", webm: "images/scriva/asterisk.webm", poster: "images/scriva/asterisk-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "The asterisk, in 3D", pt: "O asterisco, em 3D" } },
        { word: { glyph: "ἀστερίσκος", lang: "grc", head: "ἀστερίσκος · asteriskos", note: { en: "Greek · little star", pt: "grego · estrelinha" } }, col: 1, span: 12 },
        { chapter: { en: "03 · System", pt: "03 · Sistema" }, kicker: { en: "Red Fuse · Deep Black · Hey Grey", pt: "Red Fuse · Deep Black · Hey Grey" },
          head: { en: "Mango Grotesque and *Space Mono.*", pt: "Mango Grotesque e *Space Mono.*" } },
        // Colour + type open the chapter; the symbols and seal pair was removed (Felipe, Oct 27 2026), files kept in images/scriva/.
        { src: "images/scriva/color.jpg", ar: "16/9", col: 1, span: 6, caption: { en: "Color code", pt: "Cores" } },
        { src: "images/scriva/type.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "Type: Mango Grotesque and Space Mono", pt: "Tipografia: Mango Grotesque e Space Mono" } },
        { src: "images/scriva/logo-red.jpg", ar: "16/9", col: 1, span: 6, caption: { en: "Wordmark", pt: "Logotipo" } },
        { src: "images/scriva/logo-versions.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "Versions", pt: "Versões" } },
        { src: "images/scriva/billboard-logo.jpg", ar: "3/2", col: 1, span: 12 },
        { chapter: { en: "04 · Motion", pt: "04 · Motion" }, kicker: { en: "Kinetic type", pt: "Tipografia cinética" },
          head: { en: "Type that *moves.*", pt: "Tipografia que se *mexe.*" } },
        { video: "images/scriva/kinetic.mp4", poster: "images/scriva/kinetic-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Kinetic type", pt: "Tipografia cinética" } },
        { tunnel: { word: "SCRV", bg: "#222" }, poster: "images/scriva/kinetic-outline.jpg", ar: "2000/833", col: 3, span: 10, caption: { en: "Kinetic type, outline", pt: "Tipografia cinética, contorno" } },
        { chapter: { en: "05 · Applied identity", pt: "05 · Identidade aplicada" }, kicker: { en: "Street · Merch · Social", pt: "Rua · Brindes · Redes" },
          head: { en: "If you don't take a position, *you get positioned.*", pt: "Quem não se posiciona é *posicionado.*" } },
        { src: "images/scriva/posters.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Lambe-lambe posters", pt: "Lambe-lambes" } },
        { src: "images/scriva/flag.jpg", ar: "3/2", col: 1, span: 6 },
        { src: "images/scriva/bag.jpg", ar: "3/2", col: 7, span: 6 },
        { src: "images/scriva/instagram-profile.jpg", ar: "1103/2000", col: 1, span: 5, caption: { en: "Social: the grid as one image", pt: "Redes: o grid como uma imagem só" } },
        { src: "images/scriva/process.jpg", ar: "1920/1018", col: 6, span: 7 },
      ],
    },
    {
      title: "Housecall Pro",
      aiTag: true, // blue AI pill on the work list (Felipe, Dec 22 2026)
      track: { id: "4w3tQBXhn5345eUXDGBWZG", name: "9 to 5", by: "Dolly Parton" },
      type: "campaign",
      client: "Housecall Pro",
      year: "2026",
      role: "Senior Visual Designer",
      scope: { en: "Brand identity // Social // AI production", pt: "Identidade de marca // Social // Produção com IA" },
      sector: { en: "Software for home-service businesses", pt: "Software para empresas de serviços residenciais" },
      tags: { en: ["Campaign", "BrandIdentity", "Social", "AI"], pt: ["Campanha", "IdentidadeDeMarca", "Social", "IA"] },
      // Night-navy page from the campaign blue, cream type, the countdown orange as accent
      theme: { bg: "#0b1a33", fg: "#f3efe6", mute: "#9aa6b8", line: "#22345a", panel: "#10223f", accent: "#f7a823" },
      // Tools in use order; a leading * marks an AI tool
      tools: ["Adobe CC", "Figma", "*Flora.AI", "*Claude Code"], // Figma: Felipe, Dec 24 2026
      // A brand case (Felipe, Nov 13 2026): the page is about what Felipe did for Housecall Pro; its campaigns open
      // inside it from the list of `cases`. Cover = the brand line "Everything to run and grow your business".
      // The orange cover stays still; a click on it plays the stop motion (Felipe, Nov 13 2026). The film also sits small in chapter 01.
      image: "images/top50/everything-still.jpg",
      coverPlay: { mp4: "images/top50/everything-stopmotion.mp4", webm: "images/top50/everything-stopmotion.webm" },
      hero: "bleed",
      heroAr: "2000/1116",
      summary: { // Felipe, Dec 5 2026: from housecallpro.com/about (founded 2013, 45,000+ businesses) + reported $1.1B valuation (2022)
        en: "As Senior Visual Designer at Housecall Pro through December 2026, I designed brand and social campaigns and used AI in production. I led paid creative for the Pro Business Hub pilot with The Home Depot, taking three concepts through four rounds to 30 ads in 10 formats in 17 days.",
        pt: "Atuei como Senior Visual Designer na Housecall Pro até dezembro de 2026. Criei campanhas de marca e conteúdo para redes sociais com apoio de IA na produção. Liderei a criação de mídia paga para o piloto do Pro Business Hub com a Home Depot. Em 17 dias, três conceitos passaram por quatro rodadas até chegarmos a 30 peças em 10 formatos." },
      layout: "loose", grid: "fluxo",
      gallery: [
        { chapter: { en: "01 · The brand", pt: "01 · A marca" }, kicker: { en: "Lettering · stop motion", pt: "Lettering · stop motion" },
          head: { en: "Everything to run and *grow your business.*", pt: "Everything to run and *grow your business.*" } },
        { video: "images/top50/everything-stopmotion.mp4", webm: "images/top50/everything-stopmotion.webm", poster: "images/top50/everything-stopmotion-poster.jpg", ar: "16/9", col: 6, span: 7, caption: { en: "Stop motion — the line, letter by letter", pt: "Stop motion — a frase, letra por letra" } },
      ],
      cases: [
        {
          // Black Friday & More (renamed from "Black Friday & the Holidays", Felipe Nov 19 2026): the 2026 end-of-year promo (Felipe, Nov 19 2026). Built while it is still running, so
          // Everything here comes from the approved set (shared Final folder, approved Nov 13 2026) and the project's own rounds.
          slug: "holidays",
          // Felipe, Dec 21 2026 ("aprovado"): one closing line for the result and, where marked, what the AI did
          result: { en: "Layout system and production · 65 approved files across four moments", pt: "Sistema de layout e produção · 65 arquivos aprovados em quatro momentos" },
          aiNote: { en: "Rollout and variations of the pieces made with FLORA and Claude Code", pt: "Desdobramento e variações das peças feitos com FLORA e Claude Code" },
          title: "Black Friday & More",
          type: "campaign",
          year: "2026",
          // The set's own look: Carbon page, Satin Finish type, Golden Hour accent
          theme: { bg: "#13181A", fg: "#F0F4F7", mute: "#9AA4AA", line: "#2B3336", panel: "#1B2124", accent: "#FF9B24" },
          scope: { en: "Paid social // Email // Organic // Lifecycle", pt: "Mídia paga // E-mail // Orgânico // CRM" },
          role: { en: "Designer: layout system and production of the holiday set", pt: "Designer: sistema de layout e produção do pacote de fim de ano" },
          deliverables: { en: "65 approved files: paid Meta in 9:16, 4:5 and 1.91:1, email heroes, organic posts and lifecycle banners", pt: "65 arquivos aprovados: Meta pago em 9:16, 4:5 e 1.91:1, heroes de e-mail, posts orgânicos e banners de CRM" },
          tools: ["Adobe CC", "*Flora.AI", "*Claude Code"],
          summary: {
            en: "Housecall Pro's end-of-year promo ran across four moments: Black Friday, Cyber Monday, Small Business Saturday and New Year's. I designed the holiday set: one offer, 50% off your first three months, carried by one system that changes its mood with each holiday.",
            pt: "A promoção de fim de ano da Housecall Pro passou por quatro momentos: Black Friday, Cyber Monday, Small Business Saturday e Ano Novo. Eu desenhei o pacote de fim de ano: uma oferta só, 50% off nos três primeiros meses, levada por um sistema que muda de clima a cada data.",
          },
          stats: [
            ["65", { en: "Approved files across four moments", pt: "Arquivos aprovados em quatro momentos" }],
            ["16", { en: "Lifecycle email banners", pt: "Banners de e-mail de CRM" }],
            ["4", { en: "Layout families in one system", pt: "Famílias de layout num sistema só" }],
            ["9", { en: "Ads in the A/B test", pt: "Peças no teste A/B" }],
          ],
          image: "images/hcp-holidays/cover.jpg",
          heroAr: "2000/634",
          layout: "loose", grid: "fluxo",
          gallery: [
            { chapter: { en: "01 · Brief", pt: "01 · Briefing" }, kicker: { en: "One offer · four moments", pt: "Uma oferta · quatro momentos" },
              head: { en: "One offer, *four holidays.*", pt: "Uma oferta, *quatro datas.*" },
              text: { en: "One line for every plan: 50% off your first three months, with 30 days of free onboarding coaching added after Cyber Monday. The creative had to carry it from November 16 to January 8, across paid social, email, organic posts and lifecycle email.",
                pt: "Uma linha só, igual pra todos os planos: 50% off nos três primeiros meses, com 30 dias de onboarding grátis depois da Cyber Monday. A criação tinha que segurar isso de 16 de novembro a 8 de janeiro, em mídia paga, e-mail, posts orgânicos e CRM." },
              pills: [
                { en: "Black Friday · 11/16 to 11/28", pt: "Black Friday · 16/11 a 28/11" },
                { en: "Small Business Saturday · 11/28", pt: "Small Business Saturday · 28/11" },
                { en: "Cyber Monday · 11/28 to 11/30", pt: "Cyber Monday · 28/11 a 30/11" },
                { en: "New Year's · from 12/1", pt: "Ano Novo · a partir de 1/12" },
              ] },
            { chapter: { en: "02 · System", pt: "02 · Sistema" }, kicker: { en: "Door · Photo in the middle · Photo on top · Logo on top", pt: "Porta · Foto no meio · Foto em cima · Logo em cima" },
              head: { en: "Built like a *job-site sign.*", pt: "Feito como uma *placa de obra.*" },
              text: { en: "Pros don't run their business in a gift shop, so no confetti and no gift boxes. Worn paper, stamped type, tape and a plain black bar that reads like a label on a toolbox. The offer sits in that bar so it reads first, even in a fast scroll; one button and one code stack the same way in every size.",
                pt: "Os Pros não tocam o negócio numa loja de presentes, então nada de confete nem caixa de presente. Papel gasto, tipo carimbado, fita e uma barra preta que parece etiqueta de caixa de ferramentas. A oferta mora nessa barra pra ser lida primeiro, mesmo rolando rápido; um botão e um código empilhados do mesmo jeito em todo formato." },
              pills: ["Headline Gothic ATF", "Manrope", "Golden Hour #FF9B24", "Carbon #13181A", "Blue #0065C1", "Denim #003A6D"] },
            { src: "images/hcp-holidays/bf-paid-v1-door-deep-45.jpg", ar: "1200/1500", col: 1, span: 3, caption: { en: "Door", pt: "Porta" } },
            { src: "images/hcp-holidays/cm-paid-v3-logo-in-date-45.jpg", ar: "1200/1500", col: 4, span: 3, caption: { en: "Photo in the middle", pt: "Foto no meio" } },
            { src: "images/hcp-holidays/bf-paid-v4-logo-in-date-45.jpg", ar: "1200/1500", col: 7, span: 3, caption: { en: "Photo on top", pt: "Foto em cima" } },
            { src: "images/hcp-holidays/cm-paid-v6-logo-top-45.jpg", ar: "1200/1500", col: 10, span: 3, caption: { en: "Logo on top", pt: "Logo em cima" } },

            { chapter: { en: "03 · Black Friday", pt: "03 · Black Friday" }, kicker: { en: "11/16 to 11/28 · 20 files", pt: "16/11 a 28/11 · 20 arquivos" },
              head: { en: "Golden Hour owns the *opening weekend.*", pt: "O Golden Hour domina o *primeiro fim de semana.*" },
              text: { en: "Five designs, each in 9:16, 4:5 and 1.91:1: the door in a deep and a light tone, the A/B test door, photo in the middle and photo on top, plus a lifecycle banner for each. Live in paid social on November 16.",
                pt: "Cinco layouts, cada um em 9:16, 4:5 e 1.91:1: a porta em tom escuro e claro, a porta do teste A/B, foto no meio e foto em cima, mais um banner de CRM pra cada. No ar na mídia paga em 16 de novembro." } },
            { src: "images/hcp-holidays/board-bf.jpg", ar: "2000/1333", col: 1, span: 12, caption: { en: "Black Friday board: every approved file", pt: "Board da Black Friday: todos os arquivos aprovados" } },
            { strip: ["v1-door-deep", "v1-door-light", "v3-logo-in-date", "v4-logo-in-date"].map(v => ({ src: `images/hcp-holidays/bf-paid-${v}-916.jpg`, ar: "1200/2133" })), col: 1, span: 12, caption: { en: "9:16 Stories and Reels", pt: "9:16 Stories e Reels" } },

            { chapter: { en: "04 · Cyber Monday", pt: "04 · Cyber Monday" }, kicker: { en: "11/28 to 11/30 · 16 files", pt: "28/11 a 30/11 · 16 arquivos" },
              head: { en: "Same layouts, *a new chapter.*", pt: "Os mesmos layouts, *um novo capítulo.*" },
              text: { en: "The switch to blue tells you the weekend turned, without asking anyone to relearn the ad. Door, A/B test door, photo in the middle and logo on top.",
                pt: "A virada pro azul avisa que o fim de semana mudou, sem ninguém precisar reaprender o anúncio. Porta, porta do teste A/B, foto no meio e logo em cima." } },
            { src: "images/hcp-holidays/board-cm.jpg", ar: "2000/1333", col: 1, span: 12, caption: { en: "Cyber Monday board", pt: "Board da Cyber Monday" } },
            { src: "images/hcp-holidays/cm-paid-v1-door-deep-191.jpg", ar: "2000/1046", col: 1, span: 6, caption: { en: "Door · 1.91:1 link ad", pt: "Porta · link ad 1.91:1" } },
            { src: "images/hcp-holidays/cm-paid-v6-logo-top-191.jpg", ar: "2000/1046", col: 7, span: 6, caption: { en: "Logo on top · 1.91:1 link ad", pt: "Logo em cima · link ad 1.91:1" } },

            { chapter: { en: "05 · Small Business Saturday", pt: "05 · Small Business Saturday" }, kicker: { en: "11/28 · paid, email, organic, lifecycle", pt: "28/11 · pago, e-mail, orgânico, CRM" },
              head: { en: "Black for the day *between the two.*", pt: "Preto pro dia *entre as duas.*" },
              text: { en: "Added mid-flight, on the team's request. Carbon keeps it apart from Black Friday's orange inside the same weekend: the door on Carbon and a gray photo version, each in five formats, plus three lifecycle banners.",
                pt: "Entrou com a campanha andando, a pedido do time. O Carbon separa do laranja da Black Friday no mesmo fim de semana: a porta no Carbon e uma versão com foto em cinza, cada uma em cinco formatos, mais três banners de CRM." } },
            { src: "images/hcp-holidays/board-sbs.jpg", ar: "2000/1333", col: 1, span: 12, caption: { en: "Small Business Saturday board", pt: "Board do Small Business Saturday" } },
            { src: "images/hcp-holidays/sbs-organic-v2-door-carbon-11.jpg", ar: "1/1", col: 1, span: 6, caption: { en: "Organic feed · 1:1", pt: "Feed orgânico · 1:1" } },
            { src: "images/hcp-holidays/sbs-organic-v3-photo-gray-11.jpg", ar: "1/1", col: 7, span: 6, caption: { en: "Organic feed · photo version", pt: "Feed orgânico · versão com foto" } },

            { chapter: { en: "06 · New Year's", pt: "06 · Ano Novo" }, kicker: { en: "Countdown from 12/1 · 16 files", pt: "Contagem a partir de 1/12 · 16 arquivos" },
              head: { en: "A Denim close to *the season.*", pt: "Um fechamento em Denim *pra temporada.*" },
              text: { en: "Deeper than Cyber Monday's blue, with Golden Hour offer bars, and the copy picks up the sweetener: plus 30 days of free onboarding coaching.",
                pt: "Mais fundo que o azul da Cyber Monday, com as barras de oferta em Golden Hour, e o texto ganha o bônus: mais 30 dias de onboarding grátis." } },
            { src: "images/hcp-holidays/board-ny.jpg", ar: "2000/1333", col: 1, span: 12, caption: { en: "New Year's board", pt: "Board de Ano Novo" } },
            { strip: ["v1-door-blue", "v4-logo-in-date", "v5-logo-top"].map(v => ({ src: `images/hcp-holidays/ny-paid-${v}-45.jpg`, ar: "1200/1500" })), col: 1, span: 12, caption: { en: "4:5 Feed", pt: "4:5 Feed" } },

            { chapter: { en: "07 · A/B test", pt: "07 · Teste A/B" }, kicker: { en: "Same design · new message", pt: "Mesmo layout · outra mensagem" },
              head: { en: "Lead with the holiday, *or the product?*", pt: "Abrir com a data *ou com o produto?*" },
              text: { en: "The paid team asked for a version a stranger to the brand would understand in one look. B keeps the door, the sizes, the code and the button, and leads with the deal and a line on what Housecall Pro is. Nine ads, on the door design of each holiday.",
                pt: "O time de mídia pediu uma versão que alguém que não conhece a marca entendesse de primeira. A B mantém a porta, os formatos, o código e o botão, e abre com a oferta e uma linha sobre o que é a Housecall Pro. Nove peças, na porta de cada data." } },
            { src: "images/hcp-holidays/bf-paid-v1-door-deep-45.jpg", ar: "1200/1500", col: 1, span: 6, caption: { en: "A · leads with the holiday", pt: "A · abre com a data" } },
            { src: "images/hcp-holidays/bf-paid-v1-door-deep-b-45.jpg", ar: "1200/1500", col: 7, span: 6, caption: { en: "B · leads with the product", pt: "B · abre com o produto" } },

            { chapter: { en: "08 · Lifecycle", pt: "08 · CRM" }, kicker: { en: "1.91:1 email banners", pt: "Banners de e-mail 1.91:1" },
              head: { en: "The same art, *cleaned for the inbox.*", pt: "A mesma arte, *limpa pra caixa de entrada.*" },
              text: { en: "Email templates already carry the logo and the terms, so the lifecycle banners drop both: 16 banners, one for each design.",
                pt: "Os templates de e-mail já têm o logo e os termos, então os banners de CRM tiram os dois: 16 banners, um pra cada layout." } },
            { src: "images/hcp-holidays/bf-lcm-v1-door-deep-191.jpg", ar: "2000/1046", col: 1, span: 6, caption: { en: "Black Friday", pt: "Black Friday" } },
            { src: "images/hcp-holidays/cm-lcm-v1-door-deep-191.jpg", ar: "2000/1046", col: 7, span: 6, caption: { en: "Cyber Monday", pt: "Cyber Monday" } },
            { src: "images/hcp-holidays/sbs-lcm-v1-door-deep-191.jpg", ar: "2000/1046", col: 1, span: 6, caption: { en: "Small Business Saturday", pt: "Small Business Saturday" } },
            { src: "images/hcp-holidays/ny-lcm-v1-door-blue-191.jpg", ar: "2000/1046", col: 7, span: 6, caption: { en: "New Year's", pt: "Ano Novo" } },
          ],
        },
        {
          // The Home Depot × Housecall Pro: paid launch creative for the Pro Business Hub app (Felipe's Behance panels, Nov 13 2026).
          // It wears the material's own look: the panels' warm grey page, near-black ink and Home Depot orange.
          slug: "the-home-depot-pilot",
          // Felipe, Dec 21 2026 ("aprovado"): one closing line for the result and, where marked, what the AI did
          result: { en: "Lead designer on the paid creative · 30 ad units in 10 formats, 17 days from first concept to sign-off", pt: "Designer líder da mídia paga · 30 peças em 10 formatos, 17 dias do primeiro conceito à aprovação" },
          title: "The Home Depot (Pilot)",
          type: "campaign",
          year: "2026",
          theme: { bg: "#edebe7", fg: "#1c1d1f", mute: "#5f5f5f", line: "#c9c5be", panel: "#e2dfd9", accent: "#f96302" },
          scope: { en: "Paid launch creative // Meta // Yahoo", pt: "Criação da campanha de lançamento // Meta // Yahoo" },
          role: { en: "Lead designer on the paid creative: concept, imagery, layout system, production", pt: "Designer líder da mídia paga: conceito, imagem, sistema de layout, produção" },
          deliverables: { en: "30 ad units in 10 formats and 3 concepts: Meta feed and stories, Yahoo billboard, display and mobile", pt: "30 peças em 10 formatos e 3 conceitos: feed e stories na Meta, billboard no Yahoo, display e mobile" },
          summary: {
            en: "Housecall Pro and The Home Depot launched Pro Business Hub, a free co-branded business app for Pro Xtra members. I designed the paid ad inventory that introduced it: four creative rounds in seventeen days, from first concept to a 30-unit set across Meta and Yahoo. Live on September 1.",
            pt: "A Housecall Pro e a The Home Depot lançaram o Pro Business Hub, um app de gestão gratuito e co-branded para os membros do Pro Xtra. Eu desenhei a mídia paga que apresentou o app: quatro rodadas de criação em dezessete dias, do primeiro conceito a um conjunto de 30 peças na Meta e no Yahoo. No ar em 1º de setembro.",
          },
          stats: [
            ["17", { en: "Days from first concept to sign-off", pt: "Dias do primeiro conceito à aprovação" }],
            ["4", { en: "Creative rounds", pt: "Rodadas de criação" }],
            ["30", { en: "Ad units in 10 formats", pt: "Peças em 10 formatos" }],
            ["~900", { en: "Pros enrolled in the pilot", pt: "Pros inscritos no piloto" }],
          ],
          image: "images/hcp-thd/billboard-1.jpg",
          heroAr: "1960/504",
          layout: "loose", grid: "fluxo",
          gallery: [
            { chapter: { en: "01 · Brief", pt: "01 · Briefing" }, kicker: { en: "Two brands · one app", pt: "Duas marcas · um app" },
              head: { en: "Two brands, one app, *one month* to launch.", pt: "Duas marcas, um app, *um mês* pro lançamento." },
              text: { en: "Pro Business Hub puts Housecall Pro's estimates, scheduling and invoicing inside a free app for Home Depot Pros, with Home Depot prices built into every estimate. The pilot opened in three stores on September 1 and the ads had to be ready first. They had to sell a new product, read unmistakably as The Home Depot and still say “powered by Housecall Pro”, through two creative teams and two sets of brand rules.",
                pt: "O Pro Business Hub coloca orçamento, agenda e faturamento da Housecall Pro dentro de um app gratuito para os Pros da Home Depot, com os preços da Home Depot em cada orçamento. O piloto abriu em três lojas em 1º de setembro e as peças tinham que estar prontas antes. Elas precisavam vender um produto novo, ser Home Depot sem dúvida nenhuma e ainda dizer “powered by Housecall Pro”, passando por dois times de criação e dois manuais de marca." },
              pills: [
                { en: "The partner's orange leads", pt: "O laranja do parceiro na frente" },
                { en: "Bright, clean imagery", pt: "Imagem clara e limpa" },
                { en: "AI only where the rules allow", pt: "IA só onde as regras deixam" },
                { en: "The product as the hero", pt: "O produto como herói" },
                { en: "Claims cleared by legal", pt: "Claims aprovados pelo jurídico" },
              ] },
            { chapter: { en: "02 · Process", pt: "02 · Processo" }, kicker: { en: "Aug 5 to Aug 21, 2026", pt: "De 5 a 21 de agosto de 2026" },
              head: { en: "Four rounds, *one direction.*", pt: "Quatro rodadas, *uma direção.*" },
              text: { en: "Each round answered the feedback from the one before. The fastest way to agreement was to put finished-looking options on the table, early and often.", pt: "Cada rodada respondia ao feedback da anterior. O caminho mais rápido até o acordo foi pôr na mesa opções com cara de peça pronta, cedo e sempre." } },
            { text: { en: "Round 1 · Aug 5 — Eight concepts overnight. Partner feedback: too AI.", pt: "Rodada 1 · 5 ago — Oito conceitos de um dia pro outro. O parceiro achou “IA demais”." }, col: 1, span: 12 },
            { src: "images/hcp-thd/r1-1.jpg", ar: "550/550", col: 1, span: 4, caption: { en: "Prices in the estimate", pt: "Preços no orçamento" } },
            { src: "images/hcp-thd/r1-2.jpg", ar: "548/550", col: 5, span: 4, caption: { en: "Get paid before the truck", pt: "Receba antes de voltar pra caminhonete" } },
            { src: "images/hcp-thd/r1-3.jpg", ar: "550/550", col: 9, span: 4, caption: { en: "Invoice tonight", pt: "Fature hoje à noite" } },
            { text: { en: "Round 2 · Aug 11 — Back to real light: photography, warmer grading, less Housecall blue.", pt: "Rodada 2 · 11 ago — De volta à luz de verdade: fotografia, cor mais quente, menos azul Housecall." }, col: 1, span: 12 },
            { src: "images/hcp-thd/r2-1.jpg", ar: "550/550", col: 1, span: 4, caption: { en: "A · Phone in hand", pt: "A · Celular na mão" } },
            { src: "images/hcp-thd/r2-2.jpg", ar: "548/550", col: 5, span: 4, caption: { en: "B · Floating UI", pt: "B · Interface flutuante" } },
            { src: "images/hcp-thd/r2-3.jpg", ar: "550/550", col: 9, span: 4, caption: { en: "C · Pro focused", pt: "C · Foco no Pro" } },
            { text: { en: "Round 3 · Aug 12–14 — The charcoal panel: the photo on top, the message below. The move that unlocked the system.", pt: "Rodada 3 · 12–14 ago — O painel grafite: a foto em cima, a mensagem embaixo. A virada que destravou o sistema." }, col: 1, span: 12 },
            { src: "images/hcp-thd/r3-1.jpg", ar: "838/838", col: 1, span: 6, caption: { en: "Product close-up", pt: "Close no produto" } },
            { src: "images/hcp-thd/r3-2.jpg", ar: "838/838", col: 7, span: 6, caption: { en: "Job progress card", pt: "Card de andamento da obra" } },
            { text: { en: "Round 4 · Aug 17 — Headlines that clear legal, cut to three concepts.", pt: "Rodada 4 · 17 ago — Títulos que passam no jurídico, cortados para três conceitos." }, col: 1, span: 12 },
            { src: "images/hcp-thd/r4-1.jpg", ar: "550/550", col: 1, span: 4, caption: { en: "Launch news", pt: "Notícia de lançamento" } },
            { src: "images/hcp-thd/r4-2.jpg", ar: "548/550", col: 5, span: 4, caption: { en: "Introducing", pt: "Apresentando" } },
            { src: "images/hcp-thd/r4-3.jpg", ar: "550/550", col: 9, span: 4, caption: { en: "Time saved", pt: "Tempo ganho" } },
            { chapter: { en: "03 · The product", pt: "03 · O produto" }, kicker: { en: "Real UI only · readable at 300 × 50", pt: "Só interface real · legível em 300 × 50" },
              head: { en: "The product, *on every screen.*", pt: "O produto, *em cada tela.*" },
              text: { en: "Every phone shows real Pro Business Hub screens: estimates, purchase orders, job schedules. Composited by hand to match angle, light and reflections, in a placement workflow built to repeat across every format.", pt: "Todo celular mostra telas reais do Pro Business Hub: orçamentos, pedidos de compra, agenda de obras. Montadas à mão para casar ângulo, luz e reflexos, num fluxo de aplicação feito pra se repetir em todos os formatos." } },
            { src: "images/hcp-thd/craft-1.jpg", ar: "1274/1418", col: 1, span: 5 },
            { src: "images/hcp-thd/craft-2.jpg", ar: "1106/690", col: 6, span: 7 },
            { src: "images/hcp-thd/craft-3.jpg", ar: "1106/692", col: 1, span: 12 },
            { chapter: { en: "04 · The system", pt: "04 · O sistema" }, kicker: { en: "Meta · Yahoo · display · mobile", pt: "Meta · Yahoo · display · mobile" },
              head: { en: "Three concepts, *ten formats.*", pt: "Três conceitos, *dez formatos.*" },
              text: { en: "Win More Jobs, Limited-Time Free Offer, Invoice and Get Paid. One rule carries them all: the photo above, the charcoal panel below, the lockup bottom right.", pt: "Win More Jobs, Limited-Time Free Offer, Invoice and Get Paid. Uma regra leva todos: a foto em cima, o painel grafite embaixo, a assinatura no canto inferior direito." } },
            { device: "iphone", src: "images/hcp-thd/story-1.jpg", ar: "508/904", col: 1, span: 4, caption: { en: "Meta stories 1080 × 1920", pt: "Stories Meta 1080 × 1920" } },
            { device: "iphone", src: "images/hcp-thd/story-2.jpg", ar: "504/904", col: 5, span: 4 },
            { device: "iphone", src: "images/hcp-thd/story-3.jpg", ar: "508/904", col: 9, span: 4 },
            { src: "images/hcp-thd/feed-1.jpg", ar: "784/784", col: 1, span: 4, caption: { en: "Meta feed 1080 × 1080", pt: "Feed Meta 1080 × 1080" } },
            { src: "images/hcp-thd/feed-2.jpg", ar: "784/784", col: 5, span: 4 },
            { src: "images/hcp-thd/feed-3.jpg", ar: "784/784", col: 9, span: 4 },
            { src: "images/hcp-thd/billboard-2.jpg", ar: "1960/504", col: 1, span: 12, caption: { en: "Yahoo billboard 970 × 250", pt: "Billboard Yahoo 970 × 250" } },
            { src: "images/hcp-thd/billboard-3.jpg", ar: "1960/504", col: 1, span: 12 },
            { src: "images/hcp-thd/display-1.jpg", ar: "420/840", col: 1, span: 3, caption: { en: "Display 300 × 600", pt: "Display 300 × 600" } },
            { src: "images/hcp-thd/display-2.jpg", ar: "420/840", col: 4, span: 3 },
            { src: "images/hcp-thd/display-3.jpg", ar: "256/840", col: 7, span: 2, caption: { en: "160 × 600", pt: "160 × 600" } },
            { src: "images/hcp-thd/display-4.jpg", ar: "256/840", col: 9, span: 1 },
            { src: "images/hcp-thd/display-5.jpg", ar: "520/432", col: 10, span: 3, caption: { en: "300 × 250", pt: "300 × 250" } },
            { src: "images/hcp-thd/leader-1.jpg", ar: "1520/188", col: 1, span: 12, caption: { en: "Leaderboard 728 × 90", pt: "Leaderboard 728 × 90" } },
            { src: "images/hcp-thd/leader-2.jpg", ar: "1520/188", col: 1, span: 12 },
          ],
        },
        {
          // Full name "Top 50 Unforgettable Home Service Brand Names"; under the Housecall Pro umbrella it is "Top 50 Brands" (Felipe, Nov 13 2026)
          slug: "top-50",
          // Felipe, Dec 21 2026 ("aprovado"): one closing line for the result and, where marked, what the AI did
          result: { en: "Campaign logo, AI van and films, social and kit · 1,340 names submitted, 460+ in the first 6 hours", pt: "Logo da campanha, van e filmes com IA, social e kit · 1.340 nomes inscritos, mais de 460 nas primeiras 6 horas" },
          aiNote: { en: "Logo, vans and films made with AI in FLORA", pt: "Logo, vans e filmes feitos com IA no FLORA" },
          title: "Top 50 Brands",
          type: "campaign",
          year: "2026",
          scope: { en: "Brand identity // Social // AI production", pt: "Identidade de marca // Social // Produção com IA" },
          role: { en: "Campaign logo, key visual, AI van and films, social system, winners carousels and kit", pt: "Logo da campanha, key visual, van e filmes com IA, sistema de social, carrosséis dos vencedores e kit" },
          deliverables: { en: "Campaign logo, type system, van renders, films, social, email and finalist kit", pt: "Logo da campanha, sistema tipográfico, vans, filmes, social, e-mail e kit dos finalistas" },
          tools: ["Adobe CC", "*Flora.AI", "*Claude Code"],
          summary: {
            en: "Housecall Pro let the public vote for America's 50 most unforgettable home-service business names. The campaign needed a trade-shop badge, loud on a van and clean on a phone. Almost all of it was made with AI in Flora: logo, vans and films.",
            pt: "A Housecall Pro abriu uma votação pública pra eleger os 50 nomes de empresas de serviços residenciais mais inesquecíveis dos EUA. A campanha pedia um selo com cara de oficina, que gritasse numa van e ficasse limpo no celular. Quase tudo saiu de IA, no Flora: logo, vans e filmes.",
          },
          stats: [
            [{ en: "1,340", pt: "1.340" }, { en: "Names submitted", pt: "Nomes inscritos" }],
            ["460+", { en: "In the first 6 hours", pt: "Nas primeiras 6 horas" }],
            ["50", { en: "Unforgettable names", pt: "Nomes inesquecíveis" }],
            ["4", { en: "Press outlets", pt: "Veículos de imprensa" }],
          ],
          // Lettering only, its blue texture taken out so it sits on the page (Felipe, Nov 13 2026)
          image: "images/top50/cover-lettering.png",
          heroAr: "2000/1047",
          layout: "loose", grid: "fluxo",
          gallery: [
            { chapter: { en: "01 · Idea", pt: "01 · Ideia" }, kicker: { en: "Crowdsourced naming · public vote", pt: "Nomes enviados pelo público · voto popular" },
              head: { en: "Your company name belongs on *this list.*", pt: "O nome da sua empresa tem que estar *nessa lista.*" },
              text: { en: "Pros submitted their business names on a landing page and the public voted for the 50 most unforgettable. 1,340 names came in, more than 460 in the first six hours.", pt: "Os profissionais inscreveram o nome das suas empresas numa landing page, e o público votou nos 50 mais inesquecíveis. Chegaram 1.340 nomes, mais de 460 nas primeiras seis horas." } },
            { chapter: { en: "02 · Key visual", pt: "02 · Key visual" }, kicker: { en: "The logo, born in Flora", pt: "Um logo que nasceu no Flora" },
              head: { en: "A trade-shop badge, *re-lettered by AI.*", pt: "Um selo de oficina, *com lettering refeito por IA.*" },
              text: { en: "Twenty-odd directions on one Flora canvas. The winner started as a vintage badge, re-lettered with AI, then redrawn by hand as vector with a crossed hammer and wrench.", pt: "Umas vinte direções num canvas só do Flora. A vencedora começou como um selo vintage, ganhou lettering novo com IA e depois foi redesenhada à mão em vetor, com martelo e chave cruzados." },
              pills: ["*Flora.AI", "Adobe CC"] },
            { src: "images/top50/explorations.jpg", ar: "1/1", col: 1, span: 6, caption: { en: "Twenty-odd directions, side by side", pt: "Umas vinte direções, lado a lado" } },
            { src: "images/top50/flora.jpg", ar: "1600/1477", col: 7, span: 6, caption: { en: "The Flora canvas", pt: "O canvas no Flora" } },
            { src: "images/top50/lockups.png", ar: "2000/831", col: 1, span: 12, caption: { en: "Main and stacked lockups", pt: "Assinaturas principal e empilhada" } },
            // Process steps as one narrower strip, with breathing room on both sides
            { strip: [1, 2, 3, 4, 5].map(k => ({ src: `images/top50/logo-step-${k}.jpg`, ar: "960/735" })), narrow: true, col: 1, span: 12 },
            { src: "images/top50/type-gin.png", ar: "16/9", col: 1, span: 6, caption: { en: "Gin, for headlines and the countdown", pt: "Gin, para títulos e a contagem regressiva" } },
            { src: "images/top50/type-citrus.png", ar: "16/9", col: 7, span: 6, caption: { en: "Citrus Gothic, the everyday voice", pt: "Citrus Gothic, a voz do dia a dia" } },
            { chapter: { en: "03 · The van", pt: "03 · A van" }, kicker: { en: "Photo → Flora.AI → film", pt: "Foto → Flora.AI → filme" },
              head: { en: "No van was wrapped in the *making of this campaign.*", pt: "Nenhuma van foi envelopada durante *a produção desta campanha.*" },
              text: { en: "A real white van became the plate: repainted in Housecall navy, wrapped with the crest and tagline, then put in motion, all in Flora.", pt: "Uma van branca de verdade virou a base: ganhou o azul Housecall, foi envelopada com o brasão e a assinatura e depois entrou em movimento, tudo no Flora." } },
            // Process steps as one narrower strip, with breathing room on both sides
            { strip: [1, 2, 3, 4, 5, 6].map(k => ({ src: `images/top50/van-step-${k}.jpg`, ar: "960/735" })), narrow: true, col: 1, span: 12 },
            { flip: [
                { src: "images/top50/van-plate-back.jpg", ar: "2000/1116", caption: { en: "Plate — rear doors", pt: "Base — portas traseiras" } },
                { src: "images/top50/van-logo-back.jpg", ar: "2000/1116", caption: { en: "Logo applied — rear doors", pt: "Logo aplicado — portas traseiras" } },
                { src: "images/top50/van-plate-hood.jpg", ar: "2000/1116", caption: { en: "Plate — hood", pt: "Base — capô" } },
                { src: "images/top50/van-logo-hood.jpg", ar: "2000/1116", caption: { en: "Logo applied — hood", pt: "Logo aplicado — capô" } },
              ], col: 1, span: 12 },
            { src: "images/top50/van-hero.jpg", ar: "2000/1121", col: 1, span: 12, caption: { en: "The full wrap: crest, trades and “Trusted. Reliable. Unforgettable.”", pt: "O envelopamento completo: brasão, ofícios e “Trusted. Reliable. Unforgettable.”" } },
            { chapter: { en: "04 · Social", pt: "04 · Social" }, kicker: { en: "Launch · FAQ · countdown · voting", pt: "Lançamento · FAQ · contagem · votação" },
              head: { en: "From launch to the *last vote.*", pt: "Do lançamento ao *último voto.*" },
              text: { en: "One system for every step: a rules FAQ, a countdown, the voting launch, a finalist kit and an email for the 50 who made it.", pt: "Um sistema só pra todas as etapas: FAQ das regras, contagem regressiva, abertura da votação, kit dos finalistas e um e-mail pros 50 que chegaram lá." } },
            { marquee: [1, 2, 3, 4, 5, 6, 7].map(k => ({ src: `images/top50/carousel-0${k}.jpg`, ar: "1200/1500" })),
              col: 1, span: 12, caption: { en: "FAQ carousel: everything you need to know", pt: "Carrossel de FAQ: tudo o que você precisa saber" } },
            { src: "images/top50/countdown-ig.jpg", ar: "1200/1500", col: 1, span: 4, caption: { en: "Countdown, Instagram", pt: "Contagem regressiva, Instagram" } },
            { src: "images/top50/countdown-fb.jpg", ar: "2000/1045", col: 5, span: 8, caption: { en: "Countdown, Facebook and LinkedIn", pt: "Contagem regressiva, Facebook e LinkedIn" } },
            { src: "images/top50/voting-open.jpg", ar: "2000/1045", col: 1, span: 12, caption: { en: "Voting has opened", pt: "A votação está aberta" } },
            { src: "images/top50/vote-for.jpg", ar: "2000/1045", col: 1, span: 6, caption: { en: "Finalist kit: “We've been selected — vote for…”", pt: "Kit dos finalistas: “Fomos selecionados — vote em…”" } },
            { src: "images/top50/email-made-it.jpg", ar: "2000/666", col: 7, span: 6, caption: { en: "Email header for the 50 finalists", pt: "Header de e-mail para os 50 finalistas" } },
            { chapter: { en: "05 · The 50 winners", pt: "05 · Os 50 vencedores" }, kicker: { en: "1080 × 1350 · six carousels", pt: "1080 × 1350 · seis carrosséis" },
              head: { en: "Every name got *a slide of its own.*", pt: "Cada nome ganhou *um slide só seu.*" },
              text: { en: "Motherflushers Plumbing, Honey Go Fix It, Sprinklers and Stinkers: the names were the content. Six carousels gave each of the 50 winners its moment, and a kit of templates let the Pros show it off themselves.", pt: "Motherflushers Plumbing, Honey Go Fix It, Sprinklers and Stinkers: os nomes eram o conteúdo. Seis carrosséis deram a cada um dos 50 vencedores o seu momento, e um kit de templates deixou os próprios Pros mostrarem a conquista." } },
            { strip: [12, 13, 31, 32, 48].map(k => ({ src: `images/top50/win-${k}.jpg`, ar: "1080/1350" })), col: 1, span: 12, caption: { en: "Winners #12, #13, #31, #32 and #48", pt: "Vencedores #12, #13, #31, #32 e #48" } },
            { chapter: { en: "06 · Films", pt: "06 · Filmes" }, kicker: "Flora.AI",
              head: { en: "The van, *in motion.*", pt: "A van, *em movimento.*" },
              text: { en: "The shot list was written as one cinematic prompt and cut in four; stills from the shoot were resized for Stories.", pt: "A decupagem virou um prompt cinematográfico só, cortado em quatro; os stills da produção foram adaptados pra Stories." } },
            { video: "images/top50/film-van.mp4", webm: "images/top50/film-van.webm", poster: "images/top50/film-van-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Film — the van in motion", pt: "Filme — a van em movimento" } },
            { src: "images/top50/van-scene.jpg", ar: "1080/1920", col: 1, span: 4 },
            { src: "images/top50/van-worker.jpg", ar: "1080/1920", col: 5, span: 4 },
            { src: "images/top50/van-branding.jpg", ar: "1080/1920", col: 9, span: 4 },
          ],
        },
        {
          // Organic social, Apr 2026 on (Felipe's case pages, Nov 13 2026). It is the Housecall Pro brand itself
          // (Denim + Golden Hour), so it keeps the brand page's colours.
          slug: "social-media",
          hidden: true, // Felipe, Dec 22 2026: "O social media pode retirar" (kept in the data, off the site)
          // Felipe, Dec 21 2026 ("aprovado"): one closing line for the result and, where marked, what the AI did
          result: { en: "Owner of organic social design · 61 deliverables in July, up from 9 in April", pt: "Responsável pelo design de social orgânico · 61 entregas em julho, contra 9 em abril" },
          aiNote: { en: "A Claude skill and a Photoshop script turn one calendar row into a five-slide carousel; a designer reviews every one", pt: "Uma skill do Claude e um script de Photoshop transformam uma linha do calendário num carrossel de cinco slides; um designer revisa cada um" },
          title: "Social Media",
          type: "campaign",
          year: "2026",
          scope: { en: "Organic social // Template system // Automation", pt: "Social orgânico // Sistema de templates // Automação" },
          role: { en: "Owner of organic social design: carousels, statics, events, seasonal and customer stories", pt: "Responsável pelo design do social orgânico: carrosséis, posts estáticos, eventos, datas sazonais e histórias de clientes" },
          deliverables: { en: "Feed design for Facebook, Instagram and LinkedIn, the master template and the production tooling", pt: "Design do feed no Facebook, Instagram e LinkedIn, o template mestre e as ferramentas de produção" },
          tools: ["Adobe CC", "ExtendScript", "*Claude Code", "Google Sheets", "Monday.com"],
          summary: {
            en: "I took over Housecall Pro's organic social design in April 2026, standardized it into one template system, and then automated the most time-heavy format: a weekly customer story carousel now goes from a calendar row to an editable five-slide Photoshop file in minutes.",
            pt: "Assumi o design do social orgânico da Housecall Pro em abril de 2026, padronizei tudo num sistema de templates só e depois automatizei o formato que mais tomava tempo: o carrossel semanal de história de cliente agora sai de uma linha do calendário para um arquivo de Photoshop editável, com cinco slides, em minutos.",
          },
          stats: [
            [{ en: "2 wks", pt: "2 sem." }, { en: "From my first day to the first set live", pt: "Do primeiro dia ao primeiro post no ar" }],
            ["61", { en: "Deliverables in July, up from 9 in April", pt: "Entregas em julho, contra 9 em abril" }],
            ["23 / 23", { en: "October posts delivered (8 carousels, 14 videos, 1 other)", pt: "Posts de outubro entregues (8 carrosséis, 14 vídeos, 1 outro)" }],
            ["1 → 5", { en: "One calendar row, a five-slide carousel", pt: "Uma linha do calendário, um carrossel de cinco slides" }],
          ],
          image: "images/hcp-social/faq-grid.jpg",
          heroAr: "1992/1652",
          layout: "loose", grid: "fluxo",
          gallery: [
            // Simplified Dec 2 2026 (Felipe: "simplificar"): three chapters, no repeated strips, no Winter Summit / Halloween
            // (he dropped both Nov 15 2026), the bar chart folded into the numbers above.
            { chapter: { en: "01 · Brief", pt: "01 · Briefing" }, kicker: { en: "Facebook · Instagram · LinkedIn", pt: "Facebook · Instagram · LinkedIn" },
              head: { en: "Own the feed, *then make it faster.*", pt: "Assumir o feed e *depois acelerar.*" },
              text: { en: "When I joined, every post started from a blank file. The job grew from designing posts to owning how they get made.", pt: "Quando entrei, cada post começava de um arquivo em branco. O trabalho cresceu de desenhar posts para cuidar de como eles são feitos." } },
            { roll: [12, 13, 31, 32, 48].map(k => ({ src: `images/top50/win-${k}.jpg`, ar: "1080/1350" })), auto: true,
              name: { en: "Top 50 Unforgettable Brand Names · winners", pt: "Top 50 Unforgettable Brand Names · vencedores" },
              caption: { en: "Five slides, each winner with its own logo", pt: "Cinco slides, cada vencedor com o próprio logo" } },
            { chapter: { en: "02 · Automation", pt: "02 · Automação" }, kicker: { en: "October 2026", pt: "Outubro de 2026" },
              head: { en: "One calendar row, *five slides.*", pt: "Uma linha do calendário, *cinco slides.*" },
              text: { en: "A Photoshop fill script and a Claude skill read the calendar row, write the slides, place real photos and save the file. A designer reviews and ships every one.", pt: "Um script de Photoshop e uma skill do Claude leem a linha do calendário, escrevem os slides, colocam fotos reais e salvam o arquivo. Um designer revisa e publica cada um." } },
            { src: "images/hcp-social/story-cranford.jpg", ar: "2000/500", col: 1, span: 12 },
            { src: "images/hcp-social/story-marer.jpg", ar: "2000/500", col: 1, span: 12 },
            { src: "images/hcp-social/story-guedes.jpg", ar: "2000/500", col: 1, span: 12 },
            { src: "images/hcp-social/story-hirthe.jpg", ar: "2000/500", col: 1, span: 12, caption: { en: "Customer stories · October. Four Pros, four weeks, the same five-slide template", pt: "Histórias de cliente · outubro. Quatro Pros, quatro semanas, o mesmo template de cinco slides" } },
            { chapter: { en: "03 · The feed", pt: "03 · O feed" }, kicker: { en: "April to October 2026", pt: "Abril a outubro de 2026" },
              head: { en: "One system, *every kind of post.*", pt: "Um sistema, *todo tipo de post.*" },
              text: { en: "Customer stories, events, trade days and feature explainers, all on the same grid.", pt: "Histórias de clientes, eventos, datas dos ofícios e explicações de funcionalidades, tudo no mesmo grid." } },
            { src: "images/hcp-social/hvac.jpg", ar: "1026/1400", col: 1, span: 4, caption: { en: "Trade explainer · April", pt: "Explicação de ofício · abril" } },
            { src: "images/hcp-social/spring-summit.jpg", ar: "1080/1350", col: 5, span: 4, caption: { en: "Event lineup · June", pt: "Line-up de evento · junho" } },
            { src: "images/hcp-social/tradesmen.jpg", ar: "1080/1350", col: 9, span: 4, caption: { en: "Trade celebration · September", pt: "Homenagem aos ofícios · setembro" } },
            { src: "images/hcp-social/fire-week.jpg", ar: "2400/500", col: 1, span: 12, caption: { en: "Fire Prevention Week · October. Six slides", pt: "Fire Prevention Week · outubro. Seis slides" } },
            { patch: true, col: 1, span: 12, strip: [
              { src: "images/hcp-social/mural/05-bootcamp-recap.jpg", ar: "1080/1350" },
              { src: "images/hcp-social/mural/06-estimates.jpg", ar: "1080/1350" },
              { src: "images/hcp-social/mural/07-scheduling.jpg", ar: "1080/1350" },
              { src: "images/hcp-social/mural/08-summit-learn.jpg", ar: "1080/1350" },
              { src: "images/hcp-social/mural/09-giveaway.jpg", ar: "1080/1350" },
              { src: "images/hcp-social/mural/10-route.jpg", ar: "1080/1350" },
              { src: "images/hcp-social/mural/11-job-app.jpg", ar: "1080/1350" },
              { src: "images/hcp-social/mural/12-memorial-day.jpg", ar: "1080/1350" },
              { src: "images/hcp-social/mural/13-heat-day.jpg", ar: "1080/1350" },
              { src: "images/hcp-social/mural/15-reviews.jpg", ar: "1080/1350" },
              { src: "images/hcp-social/mural/18-fathers-day.jpg", ar: "1080/1350" },
              { src: "images/hcp-social/mural/19-trades-thursday.jpg", ar: "1080/1350" },
            ], caption: { en: "12 feed posts · May to August 2026", pt: "12 posts de feed · maio a agosto de 2026" } },
          ],
        },
      ],
    },
    {
      title: "CoreHi",
      aiTag: true, // blue AI pill on the work list (Felipe, Dec 22 2026)
      // Felipe, Dec 21 2026 ("aprovado"): one closing line for the result and, where marked, what the AI did
      result: { en: "Research, strategy and design · 3 lockups, 2 typefaces, 8 colors", pt: "Pesquisa, estratégia e design · 3 assinaturas, 2 tipografias, 8 cores" },
      track: { id: "5BXBi5pLeJhblMVH2ltjpl", name: "Computer Love", by: "Kraftwerk" },
      type: "branding",
      client: "CoreHuman Intelligence",
      year: "2025",
      role: { en: "Brand Strategist / Brand Consultant / Researcher / Head of Design", pt: "Brand Strategist / Consultor de marca / Pesquisador / Head de Design" },
      scope: { en: "Brand identity // Logo // Brandbook", pt: "Identidade de marca // Logo // Brandbook" },
      sector: { en: "Artificial intelligence", pt: "Inteligência artificial" },
      deliverables: { en: "Name lockups, icon, palette, typography and brandbook", pt: "Assinaturas, ícone, paleta, tipografia e brandbook" },
      tags: { en: ["BrandIdentity", "Logo", "Brandbook"], pt: ["IdentidadeDeMarca", "Logo", "Brandbook"] },
      // White page; the core red is the only accent
      theme: { accent: "#ea1e2a", accentText: "#d01436" },
      tools: ["Adobe CC", "*Flora.AI"],
      image: "images/corehi/tote.jpg",
      hero: "bleed",
      heroAr: "16/9",
      summary: {
        en: "CoreHuman Intelligence: human creativity at the core of artificial intelligence. The O of Core became the icon: a red blood cell, the cell that carries oxygen and keeps us alive, with people at its center. Shortened, the name says hello: Core.Hi.",
        pt: "CoreHuman Intelligence: a criatividade humana no centro da inteligência artificial. O O de Core virou o ícone: uma hemácia, a célula que leva o oxigênio e mantém a gente vivo, com as pessoas no centro. Abreviado, o nome dá oi: Core.Hi.",
      },
      stats: [
        ["3", { en: "Lockups", pt: "Assinaturas" }],
        ["2", { en: "Typefaces", pt: "Fontes" }],
        ["8", { en: "Colors", pt: "Cores" }],
      ],
      // Editorial CoreHi case: four clear acts, from idea to identity in the world.
      layout: "loose", grid: "fluxo",
      gallery: [
        { fullWidthIntro: true, chapter: { en: "01 · The idea", pt: "01 · A ideia" },
          kicker: { en: "Human creativity × artificial intelligence", pt: "Criatividade humana × inteligência artificial" },
          head: { en: "The human at the *core.*", pt: "O humano no *centro.*" },
          text: { en: "What if an AI company put people, not technology, at the center of its identity? I led the research, strategy and design to turn that proposition into a brand. The O became a red blood cell: a disc thinner in the middle than at the edge, which is why it is not a perfect circle. With no nucleus, it gives all its room to hemoglobin, which carries oxygen to every part of the body. The core of the human is in these cells, so the symbol stands for life itself, with people at the center. And the Hi keeps it light: it says hello.", pt: "E se uma empresa de IA colocasse as pessoas, e não a tecnologia, no centro da sua identidade? Liderei a pesquisa, a estratégia e o design pra transformar essa proposta em marca. O O virou uma hemácia, a célula vermelha do sangue: um disco mais fino no meio do que na borda, por isso não é um círculo perfeito. Sem núcleo, ela dá todo o seu espaço à hemoglobina, que leva oxigênio pro corpo inteiro. O centro do ser humano está nessas células, então o símbolo representa a própria vida, com as pessoas no centro. E o Hi deixa tudo leve: ele dá oi." } },
        { src: "images/corehi/icon-light.jpg", corehiInteractive: true, ar: "16/9", col: 1, span: 12,
          caption: { en: "A simple shape. A human idea.", pt: "Uma forma simples. Uma ideia humana." } },

        { fullWidthIntro: true, chapter: { en: "02 · The name", pt: "02 · O nome" },
          kicker: { en: "CoreHuman Intelligence → Core.Hi", pt: "CoreHuman Intelligence → Core.Hi" },
          head: { en: "A complex idea. A simple *hello.*", pt: "Uma ideia complexa. Um simples *oi.*" },
          text: { en: "CoreHuman Intelligence is the full promise. Core.Hi makes it memorable: a shorter, friendlier name that even reads like a greeting. One visual system holds both.", pt: "CoreHuman Intelligence é a promessa completa. Core.Hi é o que fica na cabeça: um nome mais curto e simpático, que soa até como um cumprimento. Um único sistema visual segura os dois." } },
        { scrub: { frames: "images/corehi/name-##.jpg", count: 4 }, ar: "16/9", col: 1, span: 12,
          caption: { en: "From the full name to a hello. Scroll to explore.", pt: "Do nome completo a um oi. Rola pra explorar." } },
        { src: "images/corehi/core-hi-red.jpg", ar: "16/9", col: 1, span: 12,
          caption: { en: "The compact signature", pt: "A assinatura compacta" } },

        { fullWidthIntro: true, chapter: { en: "03 · The system", pt: "03 · O sistema" },
          kicker: { en: "Color · typography · expression", pt: "Cor · tipografia · expressão" },
          head: { en: "Quiet by default. Color at the *core.*", pt: "Contido por fora. Cor no *núcleo.*" },
          text: { en: "A restrained gray foundation makes room for energy where it matters. The palette gives the core a voice, while Nexa and Bodoni Moda balance system and personality.", pt: "Uma base contida, em cinzas, abre espaço pra energia onde ela faz diferença. A paleta dá voz ao núcleo, e Nexa e Bodoni Moda equilibram sistema e personalidade." } },
        { src: "images/corehi/palette-8.jpg", ar: "2500/496", col: 1, span: 12,
          caption: { en: "The palette: restraint meets energy", pt: "A paleta: contenção e energia" } },
        { flip: [
          { src: "images/corehi/colour-red.jpg", ar: "16/9", caption: { en: "Core red", pt: "Vermelho do núcleo" } },
          { src: "images/corehi/colour-cyan.jpg", ar: "16/9", caption: { en: "Core cyan", pt: "Ciano do núcleo" } },
          { src: "images/corehi/colour-yellow.jpg", ar: "16/9", caption: { en: "Core yellow", pt: "Amarelo do núcleo" } }
        ], col: 1, span: 12 },
        { src: "images/corehi/type-pair.jpg", ar: "2000/1124", col: 1, span: 12,
          caption: { en: "Nexa for clarity. Bodoni Moda for character.", pt: "Nexa para clareza. Bodoni Moda para personalidade." } },

        { fullWidthIntro: true, chapter: { en: "04 · In the world", pt: "04 · No mundo" },
          kicker: { en: "Manifesto · environmental graphics", pt: "Manifesto · comunicação ambiental" },
          head: { en: "A system designed to *speak.*", pt: "Um sistema feito pra *falar.*" },
          text: { en: "The identity extends beyond a logo. Its core shape becomes a graphic gesture, framing messages and bringing the human idea into physical spaces.", pt: "A identidade vai além do logo. A forma do núcleo vira um gesto gráfico, que emoldura mensagens e leva a ideia humana pros espaços físicos." } },
        { src: "images/corehi/manifesto.jpg", ar: "16/9", col: 1, span: 12,
          caption: { en: "An idea that scales into communication", pt: "Uma ideia que cresce na comunicação" } },
        { src: "images/corehi/window-manifesto.jpg", ar: "16/9", col: 1, span: 6 },
        { src: "images/corehi/window-core.jpg", ar: "16/9", col: 7, span: 6,
          caption: { en: "The identity in the environment", pt: "A identidade no ambiente" } },

        { chapter: { en: "05 · Applied identity", pt: "05 · Identidade aplicada" },
          kicker: { en: "Stationery · spaces · merch · social", pt: "Papelaria · espaços · brindes · redes" },
          head: { en: "Gray on the outside. Red at the *core.*", pt: "Cinza por fora. Vermelho no *núcleo.*" },
          text: { en: "The full name signs the institutional pieces; Core.Hi speaks on social and everywhere else. The logo stays gray, or white over strong color, and color only ever goes to the core.", pt: "O nome completo assina as peças institucionais; o Core.Hi fala nas redes e no resto. O logo fica em cinza, ou branco sobre cor forte, e a cor só vai pro núcleo." } },
        { src: "images/corehi/mockup-stationery-1logo.jpg", ar: "2000/1342", col: 1, span: 12,
          caption: { en: "Letterhead, envelope and card", pt: "Papel timbrado, envelope e cartão" } },
        { src: "images/corehi/mockup-cards.jpg", ar: "2000/1342", col: 1, span: 12,
          caption: { en: "Business cards, the core blind-embossed", pt: "Cartões de visita, com o núcleo em relevo seco" } },
        { src: "images/corehi/mockup-phone.jpg", ar: "1600/1986", col: 1, span: 5,
          caption: { en: "Or just, Core.hi!", pt: "Ou só, Core.hi!" } },
        { src: "images/corehi/feed-grid.jpg", ar: "2000/2000", col: 6, span: 7,
          caption: { en: "A feed in red and grays", pt: "Um feed em vermelho e cinzas" } },
        { src: "images/corehi/app-reception-wall.jpg", ar: "2000/1116", col: 1, span: 12,
          caption: { en: "Reception wall", pt: "Parede da recepção" } },
        { src: "images/corehi/app-laptop-site.jpg", ar: "2000/1116", col: 1, span: 6,
          caption: { en: "Website", pt: "Site" } },
        { src: "images/corehi/app-notebook.jpg", ar: "2000/1342", col: 7, span: 6,
          caption: { en: "Notebook", pt: "Caderno" } },
        { src: "images/corehi/app-badge.jpg", ar: "1600/1986", col: 1, span: 4,
          caption: { en: "Badge", pt: "Crachá" } },
        { src: "images/corehi/app-hoodie.jpg", ar: "1600/1986", col: 5, span: 4,
          caption: { en: "Hoodie", pt: "Moletom" } },
        { src: "images/corehi/app-mug.jpg", ar: "2000/2000", col: 9, span: 4,
          caption: { en: "Mug", pt: "Caneca" } },
        { src: "images/corehi/app-stickers.jpg", ar: "2000/2000", col: 1, span: 6,
          caption: { en: "Stickers", pt: "Adesivos" } },
        { src: "images/corehi/app-feed-phone.jpg", ar: "1600/1986", col: 7, span: 6,
          caption: { en: "The feed in hand", pt: "O feed na mão" } },
        { src: "images/corehi/app-stage.jpg", ar: "2000/1116", col: 1, span: 12,
          caption: { en: "On stage", pt: "No palco" } },
      ],
    },
    {
      // FIO (Felipe, Dec 5 2026): his own engine that turns drawings + a script + a song into a film drawn by one line.
      // Approved and live Dec 5 2026. Brand page = the engine (intro + how it works); each song is a case below it.
      title: "FIO",
      aiTag: true, // blue AI pill on the work list (Felipe, Dec 22 2026)
      track: { id: "01Q3OyB05mLgH01fpdAMPP", name: "Wait", by: "M83" },
      type: "motion",
      client: { en: "Personal project", pt: "Projeto pessoal" },
      year: "2026",
      role: { en: "Ideation / Concepting / Vibe Coding / Art Direction / Design", pt: "Ideação / Conceito / Vibe Coding / Direção de arte / Design" },
      scope: { en: "Experiment · Music films // Generative drawing // Code", pt: "Experimento · Filmes musicais // Desenho generativo // Código" },
      sector: { en: "Music · Experimental animation", pt: "Música · Animação experimental" },
      deliverables: { en: "Animation engine, vectorizer, drawings, films in 16:9 and 9:16", pt: "Motor de animação, vetorizador, desenhos, filmes em 16:9 e 9:16" },
      tags: { en: ["MusicVideo", "Animation", "VibeCoding", "AI"], pt: ["Videoclipe", "Animação", "VibeCoding", "IA"] },
      // Tools in use order; a leading * marks an AI tool
      tools: ["*Claude Code", "*Flora.AI", "Python", "JavaScript", "ffmpeg", "Adobe CC"],
      // Cover (Felipe, Dec 5 2026): the Seedream drawing of the eyes under the crown of thorns (shot 34 of "Wait")
      // Felipe (Dec 5 2026): "a little parallax and motion, maybe she moves her eyes and looks at the viewer".
      // Kling v4 image-to-video in FLORA from the drawing, slowed to 0.6x with
      // interpolated frames and played forward then back (boomerang, 26.5s) so it loops softly. Poster = its first frame.
      image: "images/fio/fio-cover-film.jpg",
      coverVideo: { mp4: "images/fio/fio-cover.mp4", webm: "images/fio/fio-cover.webm" },
      hero: "bleed",
      heroAr: "16/9",
      summary: {
        en: "FIO (Portuguese term for thread/wire/strand) is an engine that turns a song, a script and a set of drawings into a film drawn by a single line of ink. The thread wanders onto a white page, draws a scene, lets it breathe on the beat, then pulls loose and travels to the next. These are the first tryouts: each song is a new experiment, and more films are on the way.",
        pt: "FIO é um motor que transforma uma música, um roteiro e um conjunto de desenhos num filme desenhado por uma única linha de tinta. O fio entra na página branca, desenha a cena, deixa ela respirar no tempo da música, depois se solta e viaja até a próxima. Estes são os primeiros testes: cada música é um experimento novo, e vêm mais filmes por aí.",
      },
      stats: [
        ["6", { en: "Stations, song to film", pt: "Etapas, da música ao filme" }],
        ["3", { en: "Depth planes per drawing", pt: "Planos de profundidade por desenho" }],
        ["21s", { en: "To trace one drawing", pt: "Para traçar um desenho" }],
        ["2", { en: "Formats from one script", pt: "Formatos de um só roteiro" }],
      ],
      layout: "loose", grid: "fluxo",
      gallery: [
        { resultLink: { case: "wait", thumb: "images/fio/wait-v2-70.jpg",
            kicker: { en: "The result", pt: "O resultado" },
            label: { en: "Watch Wait — M83", pt: "Assista Wait — M83" },
            note: { en: "Or pick a song in the list below to open each full case.", pt: "Ou escolha uma música na lista abaixo para abrir cada case completo." },
            tag: { en: "Film · 5:55", pt: "Filme · 5:55" },
            alt: { en: "Still from Wait: a girl whose hair turns into a galaxy, in black ink", pt: "Frame de Wait: uma menina cujo cabelo vira galáxia, em tinta preta" } } },
        { chapter: { en: "01 · The engine", pt: "01 · O motor" }, kicker: { en: "JavaScript · Canvas · Chromium", pt: "JavaScript · Canvas · Chromium" },
          head: { en: "Not drawn frame by frame. *Performed by a line.*", pt: "Não é desenhado quadro a quadro. *É tocado por uma linha.*" },
          text: { en: "A JavaScript engine reads the script and the music and performs the film on a canvas: the pen draws, holds and travels, cuts land on the beat, and the camera follows, drifts, rolls and pulls back. In the second version the pen uncovers the full drawing as it passes, split into three depth planes that move in parallax.", pt: "Um motor em JavaScript lê o roteiro e a música e toca o filme num canvas: a caneta desenha, segura e viaja, os cortes caem na batida e a câmera segue, deriva, gira e se afasta. Na segunda versão a caneta revela o desenho completo por onde passa, dividido em três planos de profundidade que se movem em paralaxe." },
          pills: ["*Claude Code", "JavaScript", "Canvas 2D", "Playwright"] },
        { src: "images/fio/reveal-sheet.jpg", ar: "1280/1080", col: 6, span: 7, caption: { en: "Caught mid-reveal: the pen uncovers the drawing as it passes", pt: "No meio da revelação: a caneta descobre o desenho por onde passa" } },
        { chapter: { en: "02 · Song to film", pt: "02 · Da música ao filme" }, kicker: { en: "Listen · Cut · Draw · Trace · Perform · Render", pt: "Ouvir · Decupar · Desenhar · Traçar · Tocar · Renderizar" },
          head: { en: "A new song is a new script, *not a new production.*", pt: "Uma música nova é um roteiro novo, *não uma produção nova.*" },
          text: { en: "librosa reads tempo, beats and energy. ffmpeg scene detection rebuilds the shot list. FLORA draws each shot. A Python vectorizer turns every drawing into a pen path, with pen lifts, stroke weight and a depth map. The engine performs it in headless Chromium, four pages at a time, and ffmpeg writes a 1080p master that is finished in Adobe CC.", pt: "O librosa lê andamento, batidas e energia. A detecção de cenas do ffmpeg remonta a decupagem. O FLORA desenha cada plano. Um vetorizador em Python transforma cada desenho num caminho de caneta, com levantadas, peso de traço e mapa de profundidade. O motor toca tudo num Chromium headless, quatro páginas por vez, e o ffmpeg grava um master em 1080p finalizado no Adobe CC." },
          pills: ["Python", "librosa", "scikit-image", "ffmpeg", "*Flora.AI", "Adobe CC"] },
        { src: "images/fio/drawings-51.jpg", ar: "1800/1586", col: 6, span: 7, caption: { en: "51 drawings, one per shot, in film order", pt: "51 desenhos, um por plano, na ordem do filme" } },
        { chapter: { en: "03 · Choosing the hand", pt: "03 · Escolhendo a mão" }, kicker: { en: "Same prompt, four models", pt: "Mesmo prompt, quatro modelos" },
          head: { en: "Every model draws *with its own hand.*", pt: "Cada modelo desenha *com a sua mão.*" },
          text: { en: "The same two storyboard prompts went to each model in FLORA. Seedream 5.5 won: fine hatching, a full 16:9 frame and the line that survives tracing best, at $0.024 an image. FLUX 3 ($0.053) came close and is a pick for the next films; GPT Image 2.6 ($0.078) was rich but pricier; Nano Banana Pro ($0.18) looked like a comic. Nano Banana drew the first line tests.", pt: "Os mesmos dois prompts do storyboard foram pra cada modelo no FLORA. O Seedream 5.5 ganhou: hachura fina, quadro 16:9 cheio e a linha que melhor sobrevive ao traçado, a US$ 0,024 por imagem. O FLUX 3 (US$ 0,053) chegou perto e é aposta pros próximos filmes; o GPT Image 2.6 (US$ 0,078) veio rico, mas mais caro; o Nano Banana Pro (US$ 0,18) ficou com cara de quadrinho. O Nano Banana desenhou os primeiros testes de linha." },
          pills: ["*Seedream 5.5", "*FLUX 3", "*GPT Image 2.6", "*Nano Banana"] },
        { src: "images/fio/model-test.jpg", ar: "1800/536", col: 1, span: 12, caption: { en: "Seedream 5.5 · GPT Image 2.6 · FLUX 3 · Nano Banana Pro", pt: "Seedream 5.5 · GPT Image 2.6 · FLUX 3 · Nano Banana Pro" } },
      ],
      cases: [
        {
          slug: "wait",
          // Felipe, Dec 21 2026 ("aprovado"): one closing line for the result and, where marked, what the AI did
          result: { en: "Ideation, vibe coding and art direction · 51 drawings, a 5:55 film, under $4 in drawings", pt: "Ideação, vibe coding e direção de arte · 51 desenhos, um filme de 5:55, menos de US$ 4 em desenhos" },
          aiNote: { en: "Every drawing made in FLORA with Seedream 5.5; the engine that draws the film written with Claude Code", pt: "Todos os desenhos feitos no FLORA com Seedream 5.5; o motor que desenha o filme foi escrito com Claude Code" },
          title: { en: "Wait — M83", pt: "Wait — M83" },
          track: { id: "01Q3OyB05mLgH01fpdAMPP", name: "Wait", by: "M83" },
          type: "motion",
          year: "2026",
          scope: { en: "Music film // 16:9 // Black and white", pt: "Filme musical // 16:9 // Preto e branco" },
          role: { en: "Ideation / Concepting / Vibe Coding / Art Direction / Design", pt: "Ideação / Conceito / Vibe Coding / Direção de arte / Design" },
          deliverables: { en: "Two films (5:55), 51 drawings, a 9:16 cut", pt: "Dois filmes (5:55), 51 desenhos, um corte 9:16" },
          tools: ["*Claude Code", "*Flora.AI", "*Seedream 5.5", "Python", "JavaScript", "ffmpeg", "Adobe CC"],
          summary: {
            en: "The first FIO film: a study of M83's “Wait” and its music video. All 51 shots kept in order and at their real cut times, redrawn in black ink on white, and performed by the thread in sync with the song. Two versions: the continuous line, then the reveal with depth.",
            pt: "O primeiro filme do FIO: um estudo de “Wait”, do M83, e do seu clipe. Os 51 planos na ordem e nos tempos de corte reais, redesenhados em tinta preta sobre branco e tocados pelo fio em sincronia com a música. Duas versões: a linha contínua e depois a revelação com profundidade.",
          },
          stats: [
            ["51", { en: "Shots drawn", pt: "Planos desenhados" }],
            ["5:55", { en: "In sync with the song", pt: "Em sincronia com a música" }],
            ["152", { en: "BPM, cuts on the beat", pt: "BPM, cortes na batida" }],
            [{ en: "<$4", pt: "<US$ 4" }, { en: "In drawings, both versions", pt: "Em desenhos, nas duas versões" }],
          ],
          image: "images/fio/wait-v2-70.jpg",
          coverVideo: { mp4: "images/fio/wait-cover.mp4", webm: "images/fio/wait-cover.webm" },
          heroAr: "16/9",
          layout: "loose", grid: "fluxo",
          gallery: [
            { chapter: { en: "01 · Idea", pt: "01 · Ideia" }, kicker: { en: "A study of the music video", pt: "Um estudo do clipe" },
              head: { en: "Deserts, jungles, ruins, space: *one line of ink.*", pt: "Desertos, selvas, ruínas, espaço: *uma linha de tinta.*" },
              text: { en: "The shot list came from the clip itself: dense contact sheets and scene detection gave 51 shots and their real cut times. Each was redrawn in black and white, and every cut snaps to a beat of the song.", pt: "A decupagem saiu do próprio clipe: folhas de contato densas e detecção de cenas deram 51 planos e seus tempos de corte reais. Cada um foi redesenhado em preto e branco, e todo corte cai numa batida da música." } },
            { src: "images/fio/shot-order.jpg", ar: "1680/1225", col: 6, span: 7, caption: { en: "Checking the shot order against the clip", pt: "Conferindo a ordem dos planos com o clipe" } },
            { chapter: { en: "02 · Films", pt: "02 · Filmes" }, kicker: { en: "Two versions · 5:55 each", pt: "Duas versões · 5:55 cada" },
              head: { en: "First the line. *Then the drawing, in depth.*", pt: "Primeiro a linha. *Depois o desenho, em profundidade.*" },
              text: { en: "Version 2 lets the pen uncover the full drawing, with bigger frames, three planes in parallax, faster travel and longer holds, and the line free to lift. Version 1 is the pure continuous thread, the one where the rhythm was found.", pt: "Na versão 2 a caneta revela o desenho completo, com quadros maiores, três planos em paralaxe, viagens mais rápidas, pausas mais longas e a linha livre pra levantar. A versão 1 é o fio contínuo puro, onde o ritmo foi encontrado." } },
            // Full 5:55 films as H.264 MP4 only (a VP9 copy under the 25 MB limit took too long to encode); every browser plays it
            { video: "images/fio/wait-v2.mp4", poster: "images/fio/wait-v2-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Version 2 — reveal and depth", pt: "Versão 2 — revelação e profundidade" } },
            { video: "images/fio/wait-v1.mp4", poster: "images/fio/wait-v1-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Version 1 — the continuous thread", pt: "Versão 1 — o fio contínuo" } },
            { spotify: "track/01Q3OyB05mLgH01fpdAMPP", h: 152, col: 1, span: 12, caption: { en: "The song: Wait, M83", pt: "A música: Wait, M83" } },
            { chapter: { en: "03 · Frames", pt: "03 · Frames" }, kicker: { en: "Style frames · version 2", pt: "Style frames · versão 2" },
              head: { en: "Fine hatching, *full frame.*", pt: "Hachura fina, *quadro cheio.*" } },
            ...[["70", "1"], ["240", "7"], ["140", "1"], ["30", "7"], ["98", "1"], ["305", "7"], ["325", "1"], ["215", "7"], ["50", "1"], ["262", "7"]].map(([t, c]) => ({ src: `images/fio/wait-v2-${t}.jpg`, ar: "16/9", col: +c, span: 6 })),
            { src: "images/fio/wait-9x16.jpg", ar: "720/1280", col: 1, span: 4, caption: { en: "The same engine in 9:16", pt: "O mesmo motor em 9:16" } },
            { chapter: { en: "04 · Process", pt: "04 · Processo" }, kicker: { en: "Version 1 → version 2", pt: "Versão 1 → versão 2" },
              head: { en: "Same moment, *two hands.*", pt: "Mesmo momento, *duas mãos.*" },
              text: { en: "The line got lighter and the drawings richer. Pen lifts ended the over-thick strokes, a reveal brought back the hatching, and a depth map split each drawing into far, middle and near planes, with corrected alpha so they stack back to the original.", pt: "A linha ficou mais leve e os desenhos mais ricos. As levantadas de caneta acabaram com o traço grosso demais, a revelação trouxe a hachura de volta e um mapa de profundidade dividiu cada desenho em planos de fundo, meio e frente, com alfa corrigido pra somarem de volta ao original." } },
            ...["50", "120", "190", "305"].flatMap(t => [
              { src: `images/fio/wait-v1-${t}.jpg`, ar: "16/9", col: 1, span: 6, caption: { en: "Version 1", pt: "Versão 1" } },
              { src: `images/fio/wait-v2-${t}.jpg`, ar: "16/9", col: 7, span: 6, caption: { en: "Version 2", pt: "Versão 2" } },
            ]),
          ],
        },
        {
          // Next film (Felipe, Dec 5 2026): a high-energy rock song, Pearl Jam or Nirvana. Locked row until it is made.
          slug: "next-rock",
          hidden: true, // Felipe, Dec 20 2026: "esconder do portfolio"
          title: { en: "Next — rock", pt: "Próximo — rock" },
          comingSoon: true,
          type: "motion",
          year: "2026",
          summary: {
            en: "The next FIO film goes the other way from “Wait”: a rock song with a lot of energy, likely Pearl Jam or Nirvana. Faster cuts on the snare, the zoom pulse let loose, a rougher line and heavier ink.",
            pt: "O próximo filme do FIO vai na direção oposta de “Wait”: um rock com muita energia, provavelmente Pearl Jam ou Nirvana. Cortes mais rápidos na caixa, o pulso de zoom solto, uma linha mais crua e tinta mais pesada.",
          },
          layout: "loose", grid: "fluxo",
          gallery: [],
        },
      ],
    },
    {
      "title": "Carbono",
      "slug": "carbono",
      "type": "branding",
      "client": "Carbono",
      "year": "2025",
      "track": { "id": "2ctvdKmETyOzPb2GiJJT53", "name": "Breathe (In the Air)", "by": "Pink Floyd" }, // Felipe, Dec 5 2026
      "tools": ["Adobe CC"], // Felipe, Dec 5 2026: no AI
      "role": { "en": "Creative Concept / Visual Designer / Brand Strategist / Social Content Creator", "pt": "Conceito criativo / Designer visual / Brand strategist / Criador de conteúdo social" },
      "scope": {
        "en": "Rebrand // Social // Promotion",
        "pt": "Rebrand // Social // Promoção"
      },
      "sector": {
        "en": "Furniture & design",
        "pt": "Mobiliário & design"
      },
      "deliverables": {
        "en": "Visual system, social layouts and promotional identity",
        "pt": "Sistema visual, layouts para social e identidade promocional"
      },
      "tags": {
        "en": [
          "Branding",
          "Rebrand",
          "Social",
          "Promo"
        ],
        "pt": [
          "Branding",
          "Rebrand",
          "Social",
          "Promoção"
        ]
      },
      "image": "images/carbono/clean-01.jpg",
      "hero": "bleed",
      "heroAr": "16/9",
      "hue": [
        24,
        80,
        45
      ],
      "theme": {
        "bg": "#eeecdf",
        "fg": "#000000",
        "mute": "#59574d",
        "line": "#ccc9bc",
        "panel": "#eeecdf",
        "accent": "#d96415",
        "accentText": "#9b4407"
      },
      "summary": {
        "en": "A new breath for Carbono’s social and promotional communication. “Reoxigenar” connects the cut-corner Carbono Box, earthy colors, product photography and typography that opens up, repeats and breaks apart. The system extends to feeds, carousels and the “Quebra Tudo” promotion.",
        "pt": "Um novo respiro para a comunicação da Carbono em social e promoção. “Reoxigenar” conecta o Carbono Box, as cores terrosas, a fotografia de produto e uma tipografia que se abre, se repete e se desmonta. O sistema se desdobra em feeds, carrosséis e na promoção “Quebra Tudo”."
      },
      "layout": "loose",
      "grid": "fluxo",
      "gallery": [ // v2 (Nov 16 2026): Carbono on the site's standard case system; all 29 original boards in the flow
        {"chapter":{"en":"01 · Reoxigenar","pt":"01 · Reoxigenar"},"head":{"en":"Rescue. Revitalize. *Give new meaning.*","pt":"Resgatar. Revitalizar. *Ressignificar.*"},"text":{"en":"“Reoxigenar” is the starting point: bring Carbono’s own character back into its communication. The window opens. Typography echoes. There is room for what comes next.","pt":"“Reoxigenar” é o ponto de partida: trazer a cara da Carbono de volta à comunicação. A janela se abre. A tipografia se repete. Tem espaço para o que vem a seguir."}},
        {"src":"images/carbono/clean-03.jpg","ar":"2000/1125","caption":{"en":"Reoxigenar · typographic rhythm","pt":"Reoxigenar · ritmo tipográfico"},"col":1,"span":12},
        {"src":"images/carbono/clean-04.jpg","ar":"2000/1125","caption":{"en":"The concept: renewal and new energy","pt":"O conceito: renovação e novo ânimo"},"col":1,"span":6},
        {"src":"images/carbono/clean-05.jpg","ar":"2000/1125","caption":{"en":"Shall we open the window?","pt":"Vamos abrir a janela?"},"span":6},
        {"src":"images/carbono/clean-02.jpg","ar":"2000/1125","caption":{"en":"Carbono Box · negative mark","pt":"Carbono Box · marca negativa"},"col":1,"span":12},
        {"chapter":{"en":"02 · The system","pt":"02 · O sistema"},"head":{"en":"One corner. *A whole system.*","pt":"Um canto. *Um sistema inteiro.*"},"text":{"en":"The cut corner of the Carbono Box becomes a frame, a color field and an invitation. Earthy colors connect the graphics to the furniture. Try the palette.","pt":"O canto cortado do Carbono Box vira moldura, campo de cor e convite. Os tons terrosos aproximam o grafismo do mobiliário. Experimenta a paleta."}},
        {"cbPalette":true},
        {"loop":{"frames":["images/carbono/clean-06.jpg","images/carbono/clean-07.jpg","images/carbono/clean-08.jpg"],"fps":1.5,"ar":"2000/1125"},"caption":{"en":"Motion study · the first window opens","pt":"Estudo de movimento · a primeira janela se abre"},"col":1,"span":12},
        {"src":"images/carbono/clean-09.jpg","ar":"2000/1125","caption":{"en":"The frame meets typography","pt":"A moldura encontra a tipografia"},"col":1,"span":12},
        {"src":"images/carbono/clean-10.jpg","ar":"2000/1125","caption":{"en":"Color studies","pt":"Estudos de cor"},"col":1,"span":4},
        {"src":"images/carbono/clean-11.jpg","ar":"2000/1125","caption":{"en":"Earthy color palette","pt":"Paleta de tons terrosos"},"span":4},
        {"src":"images/carbono/clean-12.jpg","ar":"2000/1125","caption":{"en":"A palette drawn from the product","pt":"Uma paleta que vem do produto"},"span":4},
        {"chapter":{"en":"03 · Social","pt":"03 · Social"},"head":{"en":"A grid with *room to breathe.*","pt":"Um grid com *espaço para respirar.*"},"text":{"en":"Products, people and typography share the same language. Change the view to compare the original feed and the two visual directions.","pt":"Produtos, pessoas e tipografia passam a falar a mesma língua. Alterna a visualização para comparar o feed original e os dois caminhos visuais."}},
        {"cbFeed":true},
        {"src":"images/carbono/clean-14-new.jpg","ar":"2000/1125","caption":{"en":"Instagram · communication direction","pt":"Instagram · direção da comunicação"},"col":1,"span":12},
        {"src":"images/carbono/clean-15.jpg","ar":"2000/1125","caption":{"en":"Feed 01 · before and after","pt":"Feed 01 · antes e depois"},"col":1,"span":6},
        {"src":"images/carbono/clean-21.jpg","ar":"2000/1125","caption":{"en":"Feed 02 · before and after","pt":"Feed 02 · antes e depois"},"span":6},
        {"src":"images/carbono/clean-16.jpg","ar":"2000/1125","caption":{"en":"Feed 01 · paired posts","pt":"Feed 01 · posts casados"},"col":1,"span":6},
        {"src":"images/carbono/clean-22.jpg","ar":"2000/1125","caption":{"en":"Feed 02 · grid and paired posts","pt":"Feed 02 · grid e posts casados"},"span":6},
        {"text":{"en":"One image. More than one post.","pt":"Uma imagem. Mais de um post."},"col":1,"span":12},
        {"src":"images/carbono/clean-23.jpg","ar":"2000/1125","caption":{"en":"Product and invitation across three posts. The furniture continues from one tile to the next. Graphic elements make the connection; the product keeps the leading role.","pt":"Produto e convite em três posts. O móvel continua de um quadro para o outro. Os elementos gráficos fazem a conexão; o produto segue como protagonista."},"col":1,"span":12},
        {"chapter":{"en":"04 · Beyond the frame","pt":"04 · Além da moldura."},"head":{"en":"Beyond *the frame.*","pt":"Além da *moldura.*"},"text":{"en":"The plus sign opens into corners. A new space appears. The carousel takes the product beyond the phone.","pt":"O sinal de mais se abre em cantos. Um novo espaço aparece. O carrossel leva o produto para além do celular."},"grid":"cartaz"},
        {"loop":{"frames":["images/carbono/clean-18.jpg","images/carbono/clean-19.jpg"],"fps":1,"ar":"2000/1125"},"caption":{"en":"Plus sign · transition study","pt":"Sinal de mais · estudo de transição"},"col":1,"span":12},
        {"src":"images/carbono/carousel-clean.jpg","ar":"2000/1125","caption":{"en":"Carousel · original artwork","pt":"Carrossel · arte original"},"col":1,"span":12},
        {"chapter":{"en":"05 · Quebra Tudo","pt":"05 · Quebra Tudo"},"head":{"en":"Break the type. *Keep the identity.*","pt":"Desmontar a tipografia. *Manter a identidade.*"},"text":{"en":"“Quebra Tudo” turns the promotional line into a graphic identity. Letters, rules and the asterisk break apart and come together in posts, tags and the original reel.","pt":"“Quebra Tudo” transforma a chamada promocional em identidade gráfica. Letras, fios e asterisco se desmontam e se reorganizam em posts, tags e no reel original."},"grid":"fluxo"},
        {"src":"images/carbono/clean-24.jpg","ar":"2000/1125","caption":{"en":"Quebra Tudo · campaign line","pt":"Quebra Tudo · chamada da campanha"},"col":1,"span":12},
        {"device":"iphone","video":"images/carbono/qt-reel.mp4","webm":"images/carbono/qt-reel.webm","poster":"images/carbono/qt-reel-poster.jpg","ar":"720/1280","caption":{"en":"Original promotional reel","pt":"Reel promocional original"},"col":1,"span":4},
        {"src":"images/carbono/clean-25.jpg","ar":"2000/1125","caption":{"en":"Promotional identity · main composition","pt":"Identidade promocional · composição principal"},"span":8},
        {"loop":{"frames":["images/carbono/clean-26.jpg","images/carbono/clean-27.jpg","images/carbono/clean-28.jpg"],"fps":1.5,"ar":"2000/1125"},"caption":{"en":"Type in motion · composition studies","pt":"Tipografia em movimento · estudos de composição"},"col":1,"span":12},
        {"src":"images/carbono/clean-29.jpg","ar":"2000/1125","caption":{"en":"Logo variations and promotional tags","pt":"Variações de marca e tags promocionais"},"col":1,"span":12},
        {"src":"images/carbono/clean-17.jpg","ar":"2000/1125","caption":{"en":"Quebra Tudo · paired posts","pt":"Quebra Tudo · posts casados"},"col":1,"span":6},
        {"src":"images/carbono/clean-30.jpg","ar":"2000/1125","caption":{"en":"Post sequence · typographic states","pt":"Sequência de posts · estados da tipografia"},"span":6},
        {"src":"images/carbono/clean-31.jpg","ar":"2000/1125","caption":{"en":"Quebra Tudo · reel storyboard","pt":"Quebra Tudo · storyboard do reel"},"col":1,"span":12},
      ]
    },
    // Logofolio, then Concepts & KVs (Felipe, Dec 5 2026: the new area goes right after the Logofolio).
    {
      title: "THURA",
      hidden: true, // Felipe, Oct 28 2026: off the site, everything kept (remove this line to bring it back)
      track: { id: "6aBUnkXuCEQQHAlTokv9or", name: "This Must Be the Place", by: "Talking Heads" },
      type: "branding",
      client: "THURA Negócios Imobiliários",
      year: "2025",
      role: { en: "Brand Strategist / Identity Designer / Brand Consultant", pt: "Brand Strategist / Designer de identidade / Consultor de marca" },
      scope: { en: "Naming // Rebrand // Brand strategy", pt: "Naming // Rebranding // Estratégia de marca" },
      before: "DIGIMOB Invest",
      sector: { en: "Real estate", pt: "Mercado imobiliário" },
      deliverables: { en: "Naming, positioning, identity, communication and consulting", pt: "Naming, posicionamento, identidade, comunicação e consultoria" },
      tags: { en: ["Naming", "BrandStrategy", "Rebranding", "Founder-LedGrowth"], pt: ["Naming", "BrandStrategy", "Rebranding", "Founder-LedGrowth"] },
      // The page wears THURA's own colours: night green, cream type, mint accent
      theme: { bg: "#0c3829", fg: "#f3e6c4", mute: "#a3b5a5", line: "#2c5b48", panel: "#114634", accent: "#09d189" },
      tools: ["Adobe CC", "*Midjourney", "*Flora.AI"],
      image: "images/thura/cover.jpg",
      hero: "bleed",
      heroAr: "2400/1350",
      summary: {
        en: "A new name, a new positioning and a brand the size of the business. DIGIMOB Invest became THURA, a project done at SCRV.ag.",
        pt: "Nome novo, posicionamento novo e uma marca do tamanho do negócio. A DIGIMOB Invest virou THURA, num projeto feito na SCRV.ag.",
      },
      layout: "loose", grid: "trilho",
      gallery: [
        { chapter: { en: "01 · Intro", pt: "01 · Intro" }, kicker: { en: "Sell · Live · Invest", pt: "Vender · Morar · Investir" },
          head: { en: "Some doors change *everything.*", pt: "Tem porta que muda *tudo.*" },
          text: { en: "Some want to sell, some look for a home, some see an investment in a property. Three views, one market, and a brand that had to make room for all of them.", pt: "Tem gente que quer vender, gente que procura um lar e gente que vê num imóvel um investimento. Três olhares, um mercado só, e uma marca que precisava abrir espaço pra todos eles." } },
        { strip: [
          { src: "images/thura/campanha-02.jpg", ar: "1120/1400", caption: { en: "For those who want to sell", pt: "Para quem quer vender" } },
          { src: "images/thura/card-lar.jpg", ar: "1120/1400", caption: { en: "For those looking for a home", pt: "Para quem procura um lar" } },
          { src: "images/thura/card-investe.jpg", ar: "1120/1400", caption: { en: "For those who invest", pt: "Para quem investe" } },
        ], col: 1, span: 12 },
        { chapter: { en: "02 · Challenge", pt: "02 · Desafio" }, kicker: "DIGIMOB → THURA",
          head: { en: "The business was bigger than the category.", pt: "O negócio era maior que a categoria." },
          text: { en: "DIGIMOB was seen as a real estate agency, but the business went beyond buying and selling. The challenge was to break that perception and build a brand the real size of the business, with personality and room to grow.", pt: "A DIGIMOB era vista como imobiliária, mas o negócio ia além de compra e venda. O desafio era quebrar essa percepção e construir uma marca do tamanho real do negócio, com personalidade e espaço pra crescer." } },
        { swap: { before: "DIGIMOB", after: "THURA" }, col: 1, span: 12 },
        { strip: [
          { src: "images/thura/campanha-01.jpg", ar: "1120/1400", caption: { en: "Launch · DIGIMOB Invest is now THURA", pt: "Lançamento · DIGIMOB Invest agora é THURA" } },
          { src: "images/thura/campanha-04.jpg", ar: "1120/1400", caption: { en: "The natural evolution of a successful project", pt: "A evolução natural de um projeto de sucesso" } },
        ], col: 3, span: 8 },
        { chapter: { en: "03 · Naming", pt: "03 · Naming" }, kicker: { en: "θύρα · ancient Greek", pt: "θύρα · grego antigo" },
          head: { en: "Door. Entrance. *Passage.*", pt: "Porta. Entrada. *Passagem.*" },
          text: { en: "THURA comes from the ancient Greek θύρα, door or entrance. More than a name, a territory: access, transition and possibility, where what exists meets what can begin.", pt: "THURA vem do grego antigo θύρα: porta, entrada. Mais que um nome, é um território de acesso, transição e possibilidade, onde o que existe encontra o que pode começar." } },
        { word: { glyph: "θύρα", lang: "grc", head: "θύρα · thýra", note: { en: "fem. noun · door, entrance", pt: "subst. fem. · porta, entrada" } }, col: 1, span: 12 },
        { src: "images/thura/grafismo.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Symbol and graphics · the half-open door becomes a system", pt: "Símbolo e grafismo · a porta entreaberta vira sistema" } },
        { chapter: { en: "04 · Positioning", pt: "04 · Posicionamento" }, kicker: { en: "Data + strategy + people", pt: "Dados + estratégia + pessoas" },
          head: { en: "The market is made of opportunities. *Data helps find them.*", pt: "O mercado é feito de oportunidades. *Os dados ajudam a achar.*" },
          text: { en: "Business intelligence, technology and closeness to people. THURA works from data and strategy and finds opportunities for those who sell, buy or invest.", pt: "Inteligência de negócio, tecnologia e proximidade com as pessoas. A THURA parte de dados e estratégia e encontra oportunidades para quem vende, compra ou investe." } },
        { src: "images/thura/campanha-03.jpg", ar: "1120/1400", col: 7, span: 5, caption: { en: "Technology, data and strategy", pt: "Tecnologia, dados e estratégia" } },
        { src: "images/thura/assinatura.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Sign-off · Sell. Buy. Invest.", pt: "Assinatura · Vender. Comprar. Investir." } },
        { src: "images/thura/grafismo-edificios.jpg", ar: "2000/1125", col: 1, span: 12 },
        { chapter: { en: "05 · Strategy", pt: "05 · Estratégia" }, kicker: "Founder-Led Growth",
          head: { en: "From the brand to the *founders.*", pt: "Da marca aos *fundadores.*" },
          text: { en: "Beyond naming, positioning and communication, consulting sessions with the founders shaped a Founder-Led Growth approach, with their voices at the heart of growth.", pt: "Além de naming, posicionamento e comunicação, as consultorias com os fundadores deram forma a uma abordagem de Founder-Led Growth, com a voz deles no centro do crescimento." },
          pills: [{ en: "Naming", pt: "Naming" }, { en: "Positioning", pt: "Posicionamento" }, "Rebranding", { en: "Communication", pt: "Comunicação" }, "*Founder-Led Growth"] },
        { src: "images/thura/linkedin-fundador.jpg", ar: "1400/700", col: 1, span: 12, caption: { en: "The founders' own LinkedIn", pt: "O LinkedIn dos próprios fundadores" } },
        { chapter: { en: "06 · Applied identity", pt: "06 · Identidade aplicada" }, kicker: { en: "Stationery · Gifts · Social", pt: "Papelaria · Brindes · Social" },
          head: { en: "An open door at every touchpoint.", pt: "Uma porta aberta em cada ponto de contato." } },
        { src: "images/thura/papelaria-laranja.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Stationery", pt: "Papelaria" } },
        { src: "images/thura/kit.jpg", ar: "1400/1089", col: 1, span: 6, caption: { en: "Deal Closed kit", pt: "Kit Negócio Fechado" } },
        { src: "images/thura/carta.jpg", ar: "1400/934", col: 7, span: 6, caption: { en: "Letter to the seller", pt: "Carta ao vendedor" } },
        { src: "images/thura/caneca.jpg", ar: "1400/831", col: 1, span: 6, caption: { en: "Mug", pt: "Caneca" } },
        { src: "images/thura/ecobag.jpg", ar: "1400/1050", col: 7, span: 6, caption: { en: "Tote bag", pt: "Ecobag" } },
        { marquee: ["campanha-01", "campanha-02", "campanha-03", "campanha-04", "carrossel-05"].map(f => ({ src: `images/thura/${f}.jpg`, ar: "1120/1400" })),
          col: 1, span: 12, caption: { en: "Social · launch carousel", pt: "Social · carrossel de lançamento" } },
        { src: "images/thura/social-laranja.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Social · listings campaign for owners", pt: "Social · campanha de captação" } },
      ],
    },
    {
      title: "XP Inc.",
      track: { id: "5W3cjX2J3tjhG8zb6u0qHn", name: "Harder, Better, Faster, Stronger", by: "Daft Punk" },
      type: "campaign",
      client: "XP Inc.",
      year: "2021",
      role: { en: "Art Director", pt: "Diretor de Arte" },
      scope: { en: "Sponsorship identity // Campaign", pt: "Identidade de patrocínio // Campanha" },
      sector: { en: "Investments · Sport", pt: "Investimentos · Esporte" },
      deliverables: { en: "Sponsorship sign-off, key visuals and athlete stories", pt: "Assinatura de patrocínio, key visuals e histórias de atletas" },
      tags: { en: ["SponsorshipIdentity", "Campaign", "Sport"], pt: ["IdentidadeDePatrocínio", "Campanha", "Esporte"] },
      // Black page, white type, XP yellow accent
      theme: { bg: "#000000", fg: "#ffffff", mute: "#8e8e8e", line: "#2a2a2a", panel: "#111111", accent: "#fec142" },
      tools: ["Adobe CC"],
      image: "images/xp/stadium.jpg",
      hero: "bleed",
      heroAr: "16/9",
      summary: {
        en: "XP doesn't sponsor Brazilian sport, it invests in it. One crossed-out word becomes the sign-off: “Investidora oficial do esporte brasileiro”.",
        pt: "A XP não patrocina o esporte brasileiro: investe nele. Uma palavra riscada vira a assinatura: “Investidora oficial do esporte brasileiro”.",
      },
      layout: "loose", grid: "fluxo",
      gallery: [
        { chapter: { en: "01 · Idea", pt: "01 · Ideia" }, kicker: { en: "Sponsor → Investor", pt: "Patrocinadora → Investidora" },
          head: { en: "XP doesn't sponsor. *It invests.*", pt: "A XP não patrocina. *Investe.*" },
          text: { en: "An investment company shouldn't sound like any other sponsor. The crossed-out word becomes a statement that works for the Brazilian Olympic Committee and for sport as a whole.", pt: "Uma empresa de investimentos não podia soar como qualquer patrocinador. A palavra riscada vira um posicionamento que serve pro Comitê Olímpico Brasileiro e pro esporte como um todo." } },
        { swap: { before: { en: "Patrocinadora", pt: "Patrocinadora" }, after: { en: "Investidora", pt: "Investidora" } }, col: 1, span: 12 },
        { chapter: { en: "02 · Key visuals", pt: "02 · Key visuals" }, kicker: { en: "Black, white and gold", pt: "Preto, branco e dourado" },
          head: { en: "The athlete at the center, the *investment* around them.", pt: "O atleta no centro, o *investimento* em volta." },
          text: { en: "Black and white portraits of the athletes, lit by a spray of gold, with the crossed-out sign-off always at hand.", pt: "Retratos dos atletas em preto e branco, iluminados por uma explosão dourada, com a assinatura riscada sempre por perto." } },
        { src: "images/xp/design-01.jpg", ar: "16/9", col: 1, span: 12 },
        { src: "images/xp/design-02.jpg", ar: "16/9", col: 1, span: 12 },
        { src: "images/xp/design-03.jpg", ar: "16/9", col: 1, span: 12 },
        { fullWidthIntro: true, chapter: { en: "03 · Chegada / Largada", pt: "03 · Chegada / Largada" }, kicker: { en: "Sport · Campaign extension", pt: "Esporte · Desdobramento de campanha" },
          head: { en: "Every finish is *another start.*", pt: "Toda chegada é *uma nova largada.*" },
          text: { en: "A graphic system built around the idea that an athlete's finish line is also a new starting line, from typographic experiments to the swimming and judo campaign executions.", pt: "Um sistema gráfico construído em cima da ideia de que a linha de chegada de um atleta também é uma nova largada, dos estudos tipográficos às peças de natação e judô." } },
        { src: "images/xp/largada-empurra.gif", ar: "2560/1439", col: 1, span: 12, caption: { en: "Largada — hero typography", pt: "Largada — tipografia principal" } },
        { src: "images/xp/chegada-largada-03-hd.jpg", ar: "1719/966", col: 1, span: 6, caption: { en: "Swimming — Chegada / Largada", pt: "Natação — Chegada / Largada" } },
        { src: "images/xp/chegada-largada-04-hd.jpg", ar: "1719/966", col: 7, span: 6, caption: { en: "Judo — Ponto de partida / Ponto final", pt: "Judô — Ponto de partida / Ponto final" } },
        { chapter: { en: "04 · Volleyball", pt: "04 · Vôlei" }, grid: "fluxo", kicker: { en: "Athlete stories", pt: "Histórias de atletas" },
          head: { en: "Turning a volleyball player into the voice of the LGBTQIA+ community in sport: *XP invests.*", pt: "Transformar um jogador de vôlei na voz da comunidade LGBTQIA+ no esporte: *a XP investe.*" } },
        { loop: { frames: ["images/xp/volei-01.jpg", "images/xp/volei-02.jpg", "images/xp/volei-03.jpg", "images/xp/volei-04.jpg"], fps: 1.5, ar: "16/9" }, caption: { en: "Story frames", pt: "Quadros da história" }, col: 1, span: 12 }, // was four frames in pairs (Nov 16 2026)
        { chapter: { en: "05 · Swimming", pt: "05 · Natação" }, kicker: { en: "Athlete stories", pt: "Histórias de atletas" },
          head: { en: "Turning a Brazilian into the first swimmer in history to win an Olympic medal at 32: *XP invests.*", pt: "Transformar um brasileiro no 1º nadador da história a ganhar medalha olímpica aos 32 anos: *a XP investe.*" } },
        { scrub: { frames: "images/xp/natacao-##.jpg", count: 5 }, ar: "16/9", col: 1, span: 12, caption: { en: "Story frames, played by scroll", pt: "Quadros da história, rodando no scroll" } },
      ],
    },
    {
      // Gig Posters (Felipe, Dec 22 2026: "O Dirty Projectors vai virar um sub-item ... de um novo projeto que vai chamar Gig Posters";
      // Two Door Cinema Club joins it; then "o Explosions in the Sky pode entrar também ... e o DJ Shadow pode voltar e entrar também").
      // A brand page with cases, like Globo and Housecall Pro. Takes Dirty Projectors' place in the order.
      title: "Gig Posters",
      track: { id: "0uX0CZRfsZlFPihkuIMMFp", name: "Gun Has No Trigger", by: "Dirty Projectors" },
      type: "poster",
      client: "Cine Joia · Sesc Belenzinho · Queremos!",
      year: "2012 / 2017",
      role: { en: "Graphic Designer / Illustrator", pt: "Designer gráfico / Ilustrador" },
      scope: { en: "Gig posters // Lettering // Illustration", pt: "Pôsteres de show // Lettering // Ilustração" },
      sector: { en: "Concerts, São Paulo and Rio de Janeiro", pt: "Shows, São Paulo e Rio de Janeiro" },
      tags: { en: ["GigPoster", "Lettering", "Music"], pt: ["PôsterDeShow", "Lettering", "Música"] },
      tools: ["Adobe CC"],
      // Cover and highlight = Dirty Projectors (Felipe, Dec 22 2026: "sempre que um post tiver que ser escolhido para capa ou destaque, usa o Dirty Projectors")
      image: "images/v3/4k/dirty-print-detail.jpg",
      hero: "bleed",
      heroAr: "3840/1782",
      summary: {
        en: "Four posters for one-night shows in São Paulo and Rio de Janeiro, 2012 to 2017: hand-drawn lettering, illustration and screen print, made for the night and handed out at the door. Three of the bands signed theirs.",
        pt: "Quatro pôsteres para shows de uma noite em São Paulo e no Rio de Janeiro, de 2012 a 2017: lettering, ilustração e serigrafia feitos à mão pra noite e distribuídos na porta. Três das bandas autografaram os seus.",
      },
      layout: "loose", grid: "fluxo",
      gallery: [
        { chapter: { en: "01 · Four nights", pt: "01 · Quatro noites" }, kicker: { en: "São Paulo 2012–2013 · Rio de Janeiro 2017", pt: "São Paulo 2012–2013 · Rio de Janeiro 2017" },
          head: { en: "One night, *one poster.*", pt: "Uma noite, *um pôster.*" } },
        { src: "images/dirty-projectors/poster.jpg", ar: "1337/1964", col: 1, span: 6, caption: { en: "Dirty Projectors · Cine Joia, São Paulo", pt: "Dirty Projectors · Cine Joia, São Paulo" } },
        { src: "images/two-door/poster.jpg", ar: "2000/2756", col: 7, span: 6, caption: { en: "Two Door Cinema Club + Jimmy Eat World · Circo Voador, Rio", pt: "Two Door Cinema Club + Jimmy Eat World · Circo Voador, Rio" } },
        { src: "images/explosions-in-the-sky/poster-hanging.jpg", ar: "1856/2304", col: 1, span: 6, caption: { en: "Explosions in the Sky · Sesc Belenzinho, São Paulo", pt: "Explosions in the Sky · Sesc Belenzinho, São Paulo" } },
        { src: "images/dj-shadow/poster-bw.jpg", ar: "1428/2000", col: 7, span: 6, caption: { en: "DJ Shadow · Cine Joia, São Paulo", pt: "DJ Shadow · Cine Joia, São Paulo" } },
      ],
      cases: [
        {
          slug: "dirty-projectors", // was its own project until Dec 22 2026 (Felipe: moved inside Gig Posters); /p/dirty-projectors/ redirects here
          title: "Dirty Projectors",
          track: { id: "0uX0CZRfsZlFPihkuIMMFp", name: "Gun Has No Trigger", by: "Dirty Projectors" },
          type: "poster",
          client: "Cine Joia",
          year: "2012",
          role: { en: "Graphic Designer / Illustrator", pt: "Designer gráfico / Ilustrador" },
          scope: { en: "Gig poster // Lettering", pt: "Pôster de show // Lettering" },
          sector: { en: "Concert venue, São Paulo", pt: "Casa de shows, São Paulo" },
          deliverables: { en: "Poster, lettering, versions and social posts", pt: "Pôster, lettering, versões e posts pras redes" },
          tags: { en: ["GigPoster", "Lettering", "Music"], pt: ["PôsterDeShow", "Lettering", "Música"] },
          // The poster's own colours: cream paper, navy ink, red and cyan faces; the title in the poster's cyan (Felipe, Oct 28 2026)
          theme: { bg: "#f6f5ec", fg: "#00002e", mute: "#6d6d7e", line: "#dedbcc", panel: "#ecead9", accent: "#ec163c", accentText: "#ec163c", title: "#02adef" },
          tools: ["Adobe CC"],
          // Cover: the signed poster framed on Felipe's wall (Felipe, Oct 28 2026); the old lettering cover is kept as cover.jpg
          image: "images/dirty-projectors/cover-signed.jpg",
          hero: "bleed",
          heroAr: "2500/1359",
          summary: {
            en: "Poster for Dirty Projectors at Cine Joia, São Paulo, 30.11.12. Two faces, one cyan and one red, and the band's name in angular, cut-out letters. The band signed it.",
            pt: "Pôster do show do Dirty Projectors no Cine Joia, São Paulo, 30.11.12. Dois rostos, um azul e outro vermelho, e o nome da banda em letras angulosas, recortadas. A banda autografou.",
          },
          // Grids mixed by chapter (Felipe, Oct 28 2026): trilho for the poster and the night, modulos for the lettering set, destaque for the prints
          layout: "loose", grid: "trilho",
          gallery: [
            { chapter: { en: "01 · The poster", pt: "01 · O pôster" }, kicker: { en: "Cine Joia presents · 30.11.12", pt: "Cine Joia apresenta · 30.11.12" },
              head: { en: "Two faces, *one show.*", pt: "Dois rostos, *um show.*" },
              text: { en: "A cyan face and a red face meet in the middle, eyes wide, a tear running. Flat colors on cream paper, and the band's name stacked in the corner.", pt: "Um rosto azul e um vermelho se encontram no meio, de olhos arregalados e uma lágrima escorrendo. Cores chapadas no papel creme e o nome da banda empilhado no canto." } },
            // The art and the printed poster side by side, one row filling the column (no empty side)
            { src: "images/dirty-projectors/poster.jpg", ar: "1337/1964", col: 1, span: 6 },
            { src: "images/dirty-projectors/poster-room-hd.jpg", ar: "1800/2230", col: 7, span: 6, caption: { en: "Printed", pt: "Impresso" } },
            { chapter: { en: "02 · Lettering", pt: "02 · Lettering" }, kicker: "DIRTY / PROJE / CTORS", grid: "modulos", cols: 3, cell: "3/5", bare: true,
              head: { en: "Letters with *sharp edges.*", pt: "Letras de *corte seco.*" },
              text: { en: "The name broken into three lines and drawn in angular, uneven letters, in red and cyan.", pt: "O nome quebrado em três linhas e desenhado com letras angulosas e irregulares, em vermelho e azul." } },
            // Second row of studies (red/cyan Cinejoia, navy, navy 3D) removed (Felipe, Oct 28 2026); files kept in images/dirty-projectors/
            { src: "images/dirty-projectors/type-02.jpg", ar: "879/1392" },
            { src: "images/dirty-projectors/type-01.jpg", ar: "879/1392" },
            { src: "images/dirty-projectors/tshirt-01.jpg", ar: "843/1520" },
            { chapter: { en: "03 · Print", pt: "03 · Impressão" }, kicker: { en: "On paper", pt: "No papel" }, grid: "destaque",
              head: { en: "Off the press, *in a pile.*", pt: "Na mão, *aos montes.*" } },
            { src: "images/dirty-projectors/print-01.jpg", ar: "2000/1494" },
            { src: "images/dirty-projectors/print-02.jpg", ar: "2000/1494" },
            { src: "images/dirty-projectors/print-detail.jpg", ar: "1280/594" },
            // Mockups (Oct 29 2026): Flora scenes with the real artwork composited on top
            { chapter: { en: "04 · On the street", pt: "04 · Na rua" }, grid: "fluxo", fullWidthIntro: true,
              head: { en: "Two faces *on every wall.*", pt: "Dois rostos *em cada muro.*" },
              text: { en: "The poster taken out to the street: wheat-pasted in a row downtown and as stickers on a street box.", pt: "O pôster indo pra rua: em lambe-lambe, lado a lado no centro, e em adesivo numa caixa de luz." } },
            { src: "images/dirty-projectors/mockup-wall.jpg", ar: "2000/1341", col: 1, span: 12, caption: { en: "Wheat-pasted", pt: "Lambe-lambe" } },
            { chapter: { en: "05 · The show", pt: "05 · O show" }, kicker: { en: "Cine Joia · Friday, 30.11.12", pt: "Cine Joia · sexta, 30.11.12" }, grid: "trilho",
              head: { en: "The night *itself.*", pt: "A noite *em si.*" },
              text: { en: "Dirty Projectors at Cine Joia, São Paulo, with Holger opening. About an hour, encore included, mostly Swing Lo Magellan. The band loved the poster and took a stack of copies back home.", pt: "Dirty Projectors no Cine Joia, em São Paulo, com abertura do Holger. Coisa de uma hora, contando o bis, quase tudo do Swing Lo Magellan. A banda adorou o pôster e levou uma pilha de cópias pra casa." } },
            { video: "images/ao-vivo/Ekh2BRJwLc.mp4", webm: "images/ao-vivo/Ekh2BRJwLc.webm", poster: "images/ao-vivo/Ekh2BRJwLc.jpg", ar: "16/9", caption: { en: "“About to Die”, live at Cine Joia · video: sapiamaia / YouTube", pt: "“About to Die”, ao vivo no Cine Joia · vídeo: sapiamaia / YouTube" } },
            { src: "images/dirty-projectors/show-01-hd.jpg", ar: "1600/819", caption: { en: "Photo: Fabrício Vianna / Popload, via Monkeybuzz", pt: "Foto: Fabrício Vianna / Popload, via Monkeybuzz" } },
            { todo: { en: "More photos of the show", pt: "Mais fotos do show" }, ar: "3/2", col: 1, span: 6 },
          ],
        },
        {
          // Felipe, Dec 22 2026: second case of Gig Posters. Source: his Google Drive "TWO DOOR CINEMA CLUB" (FINAL, _divulgacao:portifa, FOTOS, 200117)
          slug: "two-door-cinema-club",
          title: "Two Door Cinema Club",
          type: "poster",
          client: "Queremos!",
          year: "2017",
          role: { en: "Graphic Designer / Illustrator", pt: "Designer gráfico / Ilustrador" }, // Felipe confirmed Dec 22 2026
          scope: { en: "Gig poster // Lettering // Illustration", pt: "Pôster de show // Lettering // Ilustração" },
          sector: { en: "Concerts, Rio de Janeiro", pt: "Shows, Rio de Janeiro" },
          deliverables: { en: "Poster and lettering", pt: "Pôster e lettering" },
          tags: { en: ["GigPoster", "Lettering", "Illustration"], pt: ["PôsterDeShow", "Lettering", "Ilustração"] },
          // The poster's own colours: palm navy page, skin cream type, the lettering pink as accent, the sun yellow on the title
          theme: { bg: "#00263e", fg: "#f3dbb3", mute: "#93a9b3", line: "#16425c", panel: "#04314d", accent: "#da1259", accentText: "#ff5c8f", title: "#ffc700" },
          tools: ["Adobe CC"],
          image: "images/two-door/print-stack-hd.jpg",
          heroAr: "2500/1875",
          summary: {
            en: "Poster for Two Door Cinema Club and Jimmy Eat World at Circo Voador, Rio de Janeiro, 28.03.17, a Queremos! night brought by 3,051 fan requests. A face hides behind its own hands under a yellow sun while the band names drip over it, pink above and orange below. Copies were handed out on the night and the band signed a few.",
            pt: "Pôster do show do Two Door Cinema Club e do Jimmy Eat World no Circo Voador, Rio de Janeiro, 28.03.17, uma noite do Queremos! que atendeu 3.051 pedidos de fãs. Um rosto se esconde atrás das próprias mãos sob um sol amarelo enquanto os nomes das bandas escorrem por cima, rosa no alto e laranja embaixo. As cópias foram distribuídas na noite e a banda autografou algumas.",
          },
          layout: "loose", grid: "trilho",
          gallery: [
            { chapter: { en: "01 · The poster", pt: "01 · O pôster" }, kicker: { en: "Circo Voador · 28.03.17", pt: "Circo Voador · 28.03.17" },
              head: { en: "Eyes shut, *names dripping.*", pt: "Olhos tapados, *nomes escorrendo.*" },
              text: { en: "Two bands on one bill, one face. The hands cover the eyes, the open mouth stays, and the lettering melts down the fingers.", pt: "Duas bandas na mesma noite, um rosto só. As mãos tapam os olhos, a boca aberta fica, e o lettering derrete pelos dedos." } },
            { src: "images/two-door/poster.jpg", ar: "2000/2756", col: 1, span: 6 },
            { src: "images/two-door/print-table-hd.jpg", ar: "1500/2000", col: 7, span: 6, caption: { en: "Printed", pt: "Impresso" } },
            { chapter: { en: "02 · Lettering", pt: "02 · Lettering" }, kicker: "TWO DOOR / CINEMA CLUB", grid: "fluxo",
              head: { en: "Letters that *melt.*", pt: "Letras que *derretem.*" },
              text: { en: "The band name drawn as thick, glossy letters with drips running off every edge, set against the sun on their own before going on the poster.", pt: "O nome da banda desenhado em letras grossas e brilhantes, com gotas escorrendo de cada borda, testado sozinho contra o sol antes de ir pro pôster." } },
            { src: "images/two-door/lettering.jpg", ar: "2000/2756", col: 1, span: 4 },
            { src: "images/two-door/detail-lettering.jpg", ar: "2000/1333", span: 8, caption: { en: "Detail", pt: "Detalhe" } },
            { chapter: { en: "03 · Up close", pt: "03 · De perto" }, kicker: { en: "Hands · drips · lips", pt: "Mãos · gotas · boca" }, grid: "fluxo", fullWidthIntro: true,
              head: { en: "Pink running *through the fingers.*", pt: "O rosa escorrendo *entre os dedos.*" } },
            { src: "images/two-door/detail-face.jpg", ar: "2000/1333", col: 1, span: 12 },
            { chapter: { en: "04 · The night", pt: "04 · A noite" }, kicker: { en: "Circo Voador · Tuesday, 28.03.17", pt: "Circo Voador · terça, 28.03.17" }, grid: "fluxo", fullWidthIntro: true,
              head: { en: "Handed out at the door, *signed backstage.*", pt: "Distribuído na porta, *autografado no camarim.*" },
              text: { en: "Stacks of the poster at the venue, fans taking theirs home, the band holding signed copies before the show, and the show itself.", pt: "Pilhas do pôster na casa, fãs levando o seu pra casa, a banda segurando as cópias autografadas antes do show e o próprio show." } },
            { src: "images/two-door/signed-hd.jpg", ar: "1600/1600", caption: { en: "Signed by the band · via @queremos", pt: "Autografado pela banda · via @queremos" } },
            { src: "images/two-door/fans-hd.jpg", ar: "1500/2000" },
            { src: "images/two-door/show-tdcc.jpg", ar: "2000/1335", col: 1, caption: { en: "Two Door Cinema Club · photo: Louder", pt: "Two Door Cinema Club · foto: Louder" } },
            { src: "images/two-door/show-jew.jpg", ar: "2000/1335", caption: { en: "Jimmy Eat World · photo: Louder", pt: "Jimmy Eat World · foto: Louder" } },
            // Show films (Felipe, Dec 22 2026: "fotos do show, gravação, enfim, vídeos"), downloaded on his Mac; 30 s cuts except the Queremos! TV film
            { video: "images/ao-vivo/HW8fqw2skyo.mp4", webm: "images/ao-vivo/HW8fqw2skyo.webm", poster: "images/ao-vivo/HW8fqw2skyo.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "The night at Circo Voador · video: Queremos! TV / YouTube", pt: "A noite no Circo Voador · vídeo: Queremos! TV / YouTube" } },
            { video: "images/ao-vivo/dZeFHhZHCh4.mp4", webm: "images/ao-vivo/dZeFHhZHCh4.webm", poster: "images/ao-vivo/dZeFHhZHCh4.jpg", ar: "16/9", col: 1, span: 4, caption: { en: "“Lavender”, live · video: maya flint / YouTube", pt: "“Lavender”, ao vivo · vídeo: maya flint / YouTube" } },
            { video: "images/ao-vivo/r1xYm77EoWc.mp4", webm: "images/ao-vivo/r1xYm77EoWc.webm", poster: "images/ao-vivo/r1xYm77EoWc.jpg", ar: "16/9", span: 4, caption: { en: "“Undercover Martyn”, live · video: Vicente Barbosa / YouTube", pt: "“Undercover Martyn”, ao vivo · vídeo: Vicente Barbosa / YouTube" } },
            { video: "images/ao-vivo/NH1WVlyONKw.mp4", webm: "images/ao-vivo/NH1WVlyONKw.webm", poster: "images/ao-vivo/NH1WVlyONKw.jpg", ar: "16/9", span: 4, caption: { en: "Jimmy Eat World, “23”, live · video: Bruno Santiago / YouTube", pt: "Jimmy Eat World, “23”, ao vivo · vídeo: Bruno Santiago / YouTube" } },
          ],
        },
        {
          slug: "explosions-in-the-sky", // was its own project until Dec 22 2026 (Felipe: moved inside Gig Posters); /p/explosions-in-the-sky/ redirects here
          title: "Explosions in the Sky",
          // Approved by Felipe on the preview and published (Oct 29 2026)
          track: { id: "3HBcQ5GenzAlBhCIgDGL3x", name: "Your Hand in Mine", by: "Explosions in the Sky" },
          type: "poster",
          client: "Sesc Belenzinho",
          year: "2013",
          role: { en: "Graphic Designer / Illustrator", pt: "Designer gráfico / Ilustrador" },
          scope: { en: "Gig poster // Illustration // Screen print", pt: "Pôster de show // Ilustração // Serigrafia" },
          sector: { en: "Cultural center, São Paulo", pt: "Centro cultural, São Paulo" },
          deliverables: { en: "Poster, skyline illustration, signed limited screen print", pt: "Pôster, ilustração da cidade, serigrafia limitada e assinada" },
          tags: { en: ["GigPoster", "Illustration", "ScreenPrint", "Music"], pt: ["PôsterDeShow", "Ilustração", "Serigrafia", "Música"] },
          // The poster's own colours: dark slate ink, white, the pink of the windows (Felipe, Oct 29 2026)
          theme: { bg: "#26353a", fg: "#f1f1f3", mute: "#93a1a6", line: "#3c4c52", panel: "#2e3e44", accent: "#e01563", accentText: "#ff6699" },
          tools: ["Adobe CC"],
          // Cover: Felipe's night sky with the band's logo, slate matched to the page (#253231 -> #273639 ~ #26353a), a little shorter
          image: "images/explosions-in-the-sky/cover-night.jpg",
          hero: "bleed",
          heroAr: "2500/1250",
          summary: {
            en: "Poster for Explosions in the Sky at Sesc Belenzinho, São Paulo, 22 and 23 May 2013. A city of lit windows with the band's logo across it. A small screen-printed run, signed by me and by the band.",
            pt: "Pôster do show do Explosions in the Sky no Sesc Belenzinho, São Paulo, 22 e 23 de maio de 2013. Uma cidade de janelas acesas com o logo da banda atravessando. Uma tiragem pequena em serigrafia, assinada por mim e pela banda.",
          },
          layout: "loose", grid: "trilho",
          gallery: [
            // The poster right under the cover, large and centred (Felipe: a poster loses its weight small at the side).
            // Mockup: the real artwork composited on a Flora scene, so every text is the original.
            { fullWidthIntro: true, grid: "fluxo", chapter: { en: "01 · The poster", pt: "01 · O pôster" }, kicker: { en: "Sesc Belenzinho · 22–23.05.13", pt: "Sesc Belenzinho · 22–23.05.13" },
              head: { en: "A city that *lights up.*", pt: "Uma cidade que *se acende.*" },
              text: { en: "Buildings drawn as lit windows in pink and white, the band's logo across the skyline, and the lights running down like rain.", pt: "Prédios desenhados como janelas acesas, em rosa e branco, o logo da banda cruzando a cidade e as luzes escorrendo feito chuva." } },
            { src: "images/explosions-in-the-sky/poster-hanging.jpg", ar: "1856/2304", col: 1, span: 12, caption: { en: "The poster", pt: "O pôster" } },
            { grid: "trilho", chapter: { en: "02 · The invitation", pt: "02 · O convite" }, kicker: { en: "One of my favorite bands", pt: "Uma das minhas bandas favoritas" },
              head: { en: "A small show, *a deep sound.*", pt: "Um show pequeno, *um som profundo.*" },
              text: { en: "A small show at Sesc Belenzinho. A friend was producing it and invited me to make the poster. Music, and anything made for it, is one of the things I love most: drawing this one and then watching the band live was deeply moving.", pt: "Um show pequeno no Sesc Belenzinho. Uma amiga estava produzindo e me chamou pra fazer o pôster. Música, e tudo que se faz pra ela, é uma das coisas que eu mais amo: desenhar esse pôster e depois ver a banda ao vivo foi muito emocionante." } },
            // The band's own handwritten logo (not Felipe's lettering: Oct 29 2026), as a transparent PNG over the page's slate
            { src: "images/explosions-in-the-sky/band-logo.png", ar: "2000/346", col: 1, span: 12 },
            // The three print photos as one row of equal height (Felipe, Oct 29 2026: "destaque" left a big void beside the text)
            { fullWidthIntro: true, chapter: { en: "03 · Screen print", pt: "03 · Serigrafia" }, kicker: { en: "Limited and signed", pt: "Limitada e assinada" }, grid: "fluxo",
              head: { en: "A rare, *signed run.*", pt: "Uma tiragem *rara e assinada.*" },
              text: { en: "Screen printed in a small limited series, signed by me and by the band. Very few copies were made.", pt: "Serigrafia numa série pequena e limitada, assinada por mim e pela banda. Saíram pouquíssimas cópias." } },
            { src: "images/explosions-in-the-sky/print-01.jpg", ar: "2000/1500", col: 1, span: 4 },
            { src: "images/explosions-in-the-sky/print-03.jpg", ar: "1500/2000", col: 5, span: 4 },
            { src: "images/explosions-in-the-sky/print-02.jpg", ar: "2000/1500", col: 9, span: 4 },
            { chapter: { en: "04 · Out in the city", pt: "04 · Na cidade" }, grid: "destaque",
              head: { en: "The city *on the street.*", pt: "A cidade *na rua.*" },
              text: { en: "The skyline taken off the paper: pasted on a São Paulo wall, on a tote bag and on a t-shirt.", pt: "A cidade saindo do papel: colada num muro de São Paulo, numa ecobag e numa camiseta." } },
            { src: "images/explosions-in-the-sky/mockup-wall-paste.jpg", ar: "2000/1342", caption: { en: "Wheat-pasted", pt: "Lambe-lambe" } },
            { src: "images/explosions-in-the-sky/mockup-tote-canvas.jpg", ar: "1856/2304", caption: { en: "Tote bag", pt: "Ecobag" } },
            { src: "images/explosions-in-the-sky/mockup-tshirt.jpg", ar: "1856/2304", caption: { en: "T-shirt", pt: "Camiseta" } },
            // The second night, photographed by edi fortini (Flickr efortini, all rights reserved; Felipe knows her and
            // is asking her personally, Oct 29 2026). Her signature stays on the photos; credit and link below the carousel.
            { grid: "trilho", chapter: { en: "05 · The night", pt: "05 · A noite" }, kicker: { en: "Thursday, 23.05.13", pt: "Quinta, 23.05.13" },
              head: { en: "Two nights, *sold out.*", pt: "Duas noites, *esgotadas.*" },
              text: { en: "Explosions in the Sky played Sesc Belenzinho on 22 and 23 May 2013, both nights sold out. The photos and the film are from the second night.", pt: "O Explosions in the Sky tocou no Sesc Belenzinho nos dias 22 e 23 de maio de 2013, com as duas noites esgotadas. As fotos e o vídeo são da segunda noite." } },
            { roomsAuto: true, rooms: [
              { name: { en: "Live at Sesc Belenzinho", pt: "Ao vivo no Sesc Belenzinho" }, items: [
                { src: "images/explosions-in-the-sky/show/show-01.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
                { src: "images/explosions-in-the-sky/show/show-02-hd.jpg", ar: "1600/2347", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
                { src: "images/explosions-in-the-sky/show/show-03.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
                { src: "images/explosions-in-the-sky/show/show-04.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
                { src: "images/explosions-in-the-sky/show/show-05.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
                { src: "images/explosions-in-the-sky/show/show-06.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
                { src: "images/explosions-in-the-sky/show/show-07.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
                { src: "images/explosions-in-the-sky/show/show-08.jpg", ar: "1600/1193", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
                { src: "images/explosions-in-the-sky/show/show-09.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
                { src: "images/explosions-in-the-sky/show/show-10-hd.jpg", ar: "1600/2414", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
                { src: "images/explosions-in-the-sky/show/show-11.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
                { src: "images/explosions-in-the-sky/show/show-12.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } }
              ] },
            ], ar: "3/2", col: 1, span: 12 },
            // The same night on film: "First Breath After Coma", 23.05.2013 (YouTube, Hominis Canidae)
            { video: "images/ao-vivo/GNbmcK3z4J8.mp4", webm: "images/ao-vivo/GNbmcK3z4J8.webm", poster: "images/ao-vivo/GNbmcK3z4J8.jpg", ar: "4/3", caption: { en: "“First Breath After Coma”, live at Sesc Belenzinho, 23.05.13 · video: Hominis Canidae / YouTube", pt: "“First Breath After Coma”, ao vivo no Sesc Belenzinho, 23.05.13 · vídeo: Hominis Canidae / YouTube" } },
            { episodeLink: { url: "https://www.flickr.com/photos/efortini/", title: { en: "More by edi fortini", pt: "Mais fotos de edi fortini" }, detail: { en: "Photos: edi fortini · Flickr", pt: "Fotos: edi fortini · Flickr" } } },
            { chapter: { en: "06 · Listen", pt: "06 · Pra ouvir" }, kicker: { en: "Instrumental · post-rock", pt: "Instrumental · post-rock" }, grid: "trilho",
              head: { en: "If you don't know them, *you should.*", pt: "Quem não conhece *devia conhecer.*" },
              text: { en: "Instrumental, long songs, post-rock, the real thing. Start with “Your Hand in Mine” and “First Breath After Coma”.", pt: "Instrumental, músicas longas, post-rock de verdade. Pra começar: “Your Hand in Mine” e “First Breath After Coma”." } },
            { spotify: "artist/1uQWmt1OhuHGRKmZ2ZcL6p", h: 452, caption: { en: "Explosions in the Sky on Spotify", pt: "Explosions in the Sky no Spotify" } },
            // The night itself: the Rolling Stone Brasil review (its photo is Rodrigo Lacal's, so it is linked, not copied) and the setlist
            { episodeLink: { url: "https://rollingstone.com.br/noticia/explosions-sky-propoe-viagens-sonoras-e-instrumentais-em-sao-paulo/", title: { en: "Read the review of the night", pt: "Ler a crítica da noite" }, detail: { en: "Rolling Stone Brasil · 23 May 2013 · photo: Rodrigo Lacal", pt: "Rolling Stone Brasil · 23 de maio de 2013 · foto: Rodrigo Lacal" } } },
            { episodeLink: { url: "https://screamyell.com.br/site/2013/05/31/explosions-in-the-sky-em-sp-e-no-rio/", title: { en: "Another review of the night", pt: "Outra crítica da noite" }, detail: { en: "Scream & Yell · 31 May 2013 · Leonardo Vinhas", pt: "Scream & Yell · 31 de maio de 2013 · Leonardo Vinhas" } } },
            { episodeLink: { url: "https://www.setlist.fm/setlist/explosions-in-the-sky/2013/sesc-belenzinho-sao-paulo-brazil-73d84299.html", title: { en: "See what they played", pt: "Ver o que eles tocaram" }, detail: { en: "Setlist · Sesc Belenzinho, 22 May 2013", pt: "Setlist · Sesc Belenzinho, 22 de maio de 2013" } } },
          ],
        },
        {
          slug: "dj-shadow", // was its own project until Dec 22 2026 (Felipe: back from hidden, moved inside Gig Posters); /p/dj-shadow/ redirects here
          title: "DJ Shadow",
          // Approved by Felipe on the preview and published (Oct 29 2026). The hands poster was rejected at the time
          // (Felipe): only the silhouette line is shown, the black & white one first.
          track: { id: "1a9maLxqpx3cxjY1lTj62B", name: "Midnight In A Perfect World", by: "DJ Shadow" },
          type: "poster",
          client: "Cine Joia",
          year: "2012",
          role: { en: "Graphic Designer", pt: "Designer gráfico" },
          scope: { en: "Gig poster // Black & white", pt: "Pôster de show // Preto e branco" },
          sector: { en: "Concert venue, São Paulo", pt: "Casa de shows, São Paulo" },
          deliverables: { en: "Poster and digital pieces", pt: "Pôster e peças digitais" },
          tags: { en: ["GigPoster", "Halftone", "Music"], pt: ["PôsterDeShow", "Retícula", "Música"] },
          // Felipe (Oct 29 2026): cream page, main type in black. The favourite version is black and white, so highlights
          // follow the colour rule for black/white projects and use the site blue.
          theme: { bg: "#f0efe8", fg: "#111111", mute: "#6c6b66", line: "#dcdbd2", panel: "#e6e5dd", accent: "#1a2bff" },
          tools: ["Adobe CC"],
          // Black-and-white applications, revised November 4, 2026.
          image: "images/dj-shadow/mockup-wall-muted-v3.jpg",
          hero: "bleed",
          heroAr: "3/2",
          summary: {
            en: "Poster for DJ Shadow at Cine Joia, São Paulo, 19.10.12, the night of the Chocolate party's 10th anniversary. A figure pressed against frosted glass, in halftone, with the name cut across a circle. In black and white.",
            pt: "Pôster do DJ Shadow no Cine Joia, São Paulo, 19.10.12, na noite dos 10 anos da festa Chocolate. Uma figura colada num vidro fosco, em retícula, com o nome cortado num círculo. Em preto e branco.",
          },
          layout: "loose", grid: "trilho",
          gallery: [
            // The black & white version, Felipe's favourite, large and centred right under the cover
            { fullWidthIntro: true, grid: "fluxo", chapter: { en: "01 · The poster", pt: "01 · O pôster" }, kicker: { en: "Cine Joia presents · 19.10.12", pt: "Cine Joia apresenta · 19.10.12" },
              head: { en: "A shadow *behind the glass.*", pt: "Uma sombra *atrás do vidro.*" },
              text: { en: "A figure pressed against frosted glass, one hand raised, drawn only with halftone dots. The name is cut along the diagonal of a circle.", pt: "Uma figura colada num vidro fosco, com uma mão levantada, desenhada só com pontos de retícula. O nome é cortado na diagonal de um círculo." } },
            { src: "images/dj-shadow/poster-bw.jpg", ar: "1428/2000", col: 1, span: 12 },
            { chapter: { en: "02 · Negative", pt: "02 · Negativo" }, kicker: { en: "Black · white", pt: "Preto · branco" }, grid: "fluxo", fullWidthIntro: true,
              head: { en: "The same shadow, *in reverse.*", pt: "A mesma sombra, *ao contrário.*" },
              text: { en: "The inverted version brings the figure forward in white against a black ground.", pt: "Na versão invertida, a figura aparece em branco sobre o fundo preto." } },
            { src: "images/dj-shadow/version-black.jpg", ar: "999/1400", col: 1, span: 12 },
            { chapter: { en: "03 · Up close", pt: "03 · De perto" }, kicker: { en: "Halftone · type", pt: "Retícula · tipografia" }, grid: "fluxo", fullWidthIntro: true,
              head: { en: "The dot *does the blur.*", pt: "O ponto *faz o desfoque.*" },
              text: { en: "Close up, the shadow is only halftone dots getting bigger and smaller. The name breaks along the diagonal that splits the circle.", pt: "De perto, a sombra é só ponto de retícula aumentando e diminuindo. O nome quebra na diagonal que corta o círculo." } },
            { src: "images/dj-shadow/detail-x-hd.jpg", ar: "2200/1461", col: 1, span: 4 },
            { src: "images/dj-shadow/detail-x2-hd.jpg", ar: "2200/1461", col: 5, span: 4 },
            { src: "images/dj-shadow/detail-z-hd.jpg", ar: "2200/1461", col: 9, span: 4 },
            // Proposed applications (Felipe, Nov 15 2026: no "mockup" label in site text).
            { chapter: { en: "04 · Applications", pt: "04 · Aplicações" }, kicker: { en: "T-shirt · vinyl", pt: "Camiseta · vinil" }, grid: "fluxo", fullWidthIntro: true,
              head: { en: "Beyond *the poster.*", pt: "Além *do pôster.*" },
              text: { en: "Two proposed applications of the black-and-white artwork: a concert T-shirt and a vinyl sleeve.", pt: "Duas propostas de aplicação da arte em preto e branco: camiseta de show e capa de vinil." } },
            { src: "images/dj-shadow/mockup-shirt-bw-v2.jpg", ar: "3/2", col: 1, span: 6, caption: { en: "T-shirt · concept", pt: "Camiseta · conceitual" } },
            { src: "images/dj-shadow/mockup-vinyl-bw-v2.jpg", ar: "3/2", col: 7, span: 6, caption: { en: "Vinyl · concept", pt: "Vinil · conceitual" } },
            { chapter: { en: "05 · Stickers", pt: "05 · Adesivos" }, kicker: { en: "Wear", pt: "Desgaste" }, grid: "fluxo", fullWidthIntro: true,
              head: { en: "Just *the circle.*", pt: "Só *o círculo.*" },
              text: { en: "The circle as a black-and-white sticker on a worn club bathroom door. Layers of paper, torn edges and traces of glue.", pt: "O círculo em adesivos preto e branco na porta gasta de um banheiro de casa noturna. Camadas de papel, bordas rasgadas e marcas de cola." } },
            { src: "images/dj-shadow/mockup-sticker-torn-v2.jpg", ar: "1/1", col: 1, span: 5, caption: { en: "Torn sticker", pt: "Adesivo rasgado" } },
            { src: "images/dj-shadow/mockup-stickers-bathroom-v2.jpg", ar: "3/2", col: 6, span: 7, caption: { en: "Club bathroom · concept", pt: "Banheiro de casa noturna · conceitual" } },
            // The night: facts from Cine Joia's own film (YouTube description) and Popload's announcement (Aug 2012; its
            // picture is a different flyer, so it is not shown). Photos: Serjão Carvalho on Flickr, all rights reserved,
            // credited and linked; Felipe to ask him (Oct 29 2026).
            { grid: "trilho", chapter: { en: "06 · The night", pt: "06 · A noite" }, kicker: { en: "Friday, 19.10.12", pt: "Sexta, 19.10.12" },
              head: { en: "Chocolate *turns ten.*", pt: "A Chocolate *faz dez anos.*" },
              text: { en: "The first night of the 10th anniversary of Chocolate, one of São Paulo's main hip hop parties. Its founders, Guigo Lima and Kadu Mattar, brought DJ Shadow to Cine Joia, with Dubstrong, Nuts and Tamenpi on the decks the same night, the eve of Planeta Terra.", pt: "A primeira noite do aniversário de 10 anos da Chocolate, uma das festas de hip hop mais importantes de São Paulo. Os criadores, Guigo Lima e Kadu Mattar, trouxeram o DJ Shadow pro Cine Joia, e na mesma noite ainda tinha Dubstrong, Nuts e Tamenpi nas pick-ups, na véspera do Planeta Terra." } },
            { roomsAuto: true, rooms: [
              { name: { en: "DJ Shadow at Cine Joia", pt: "DJ Shadow no Cine Joia" }, items: [
                { src: "images/dj-shadow/show/show-04.jpg", ar: "1024/591", caption: { en: "Cine Joia, 19.10.12 · photo: Serjão Carvalho", pt: "Cine Joia, 19.10.12 · foto: Serjão Carvalho" } },
                { src: "images/dj-shadow/show/show-03.jpg", ar: "1024/679", caption: { en: "Cine Joia, 19.10.12 · photo: Serjão Carvalho", pt: "Cine Joia, 19.10.12 · foto: Serjão Carvalho" } },
                { src: "images/dj-shadow/show/show-05.jpg", ar: "1024/726", caption: { en: "Cine Joia, 19.10.12 · photo: Serjão Carvalho", pt: "Cine Joia, 19.10.12 · foto: Serjão Carvalho" } },
                { src: "images/dj-shadow/show/show-02.jpg", ar: "1024/607", caption: { en: "Cine Joia, 19.10.12 · photo: Serjão Carvalho", pt: "Cine Joia, 19.10.12 · foto: Serjão Carvalho" } },
                { src: "images/dj-shadow/show/show-01.jpg", ar: "1024/639", caption: { en: "Cine Joia, 19.10.12 · photo: Serjão Carvalho", pt: "Cine Joia, 19.10.12 · foto: Serjão Carvalho" } }
              ] },
            ], ar: "3/2", col: 1, span: 12 },
            { video: "images/ao-vivo/YYq4k9wMJfs.mp4", webm: "images/ao-vivo/YYq4k9wMJfs.webm", poster: "images/ao-vivo/YYq4k9wMJfs.jpg", ar: "16/9", caption: { en: "“Chocolate 10 anos @ Cine Joia – DJ Shadow” · video: Cine Joia / YouTube (camera Henrique EDMX Montanari, edit Abner Palma)", pt: "“Chocolate 10 anos @ Cine Joia – DJ Shadow” · vídeo: Cine Joia / YouTube (câmera Henrique EDMX Montanari, montagem Abner Palma)" } },
            { video: "images/ao-vivo/j-TbaO_Bxik.mp4", webm: "images/ao-vivo/j-TbaO_Bxik.webm", poster: "images/ao-vivo/j-TbaO_Bxik.jpg", ar: "16/9", caption: { en: "The night, by the party · video: GuigoChocolate / YouTube", pt: "A noite, pelo olhar da festa · vídeo: GuigoChocolate / YouTube" } },
            { video: "images/ao-vivo/JTAPlO8-QeQ.mp4", webm: "images/ao-vivo/JTAPlO8-QeQ.webm", poster: "images/ao-vivo/JTAPlO8-QeQ.jpg", ar: "16/9", caption: { en: "“Organ Donor”, from the crowd · video: MarcosB79 / YouTube", pt: "“Organ Donor”, da pista · vídeo: MarcosB79 / YouTube" } },
            { episodeLink: { url: "https://www.flickr.com/photos/serjaocarvalho/albums/72157631839299293", title: { en: "More photos by Serjão Carvalho", pt: "Mais fotos de Serjão Carvalho" }, detail: { en: "Photos: Serjão Carvalho · Flickr", pt: "Fotos: Serjão Carvalho · Flickr" } } },
            { episodeLink: { url: "https://www.popload.com.br/dj-shadow-tem-show-confirmado-no-cine-joia-em-sp", title: { en: "Read the announcement", pt: "Ler o anúncio" }, detail: { en: "Popload · August 2012", pt: "Popload · agosto de 2012" } } },
            // Dec 3 2026: chapter 07 "Dubstrong live" hidden: the SoundCloud set was deleted (404), so the player came up empty.
            // To bring it back with a new link from Felipe, uncomment it and renumber "Listen" to 08.
            // // Dubstrong's own recording of his set that night (SoundCloud), which Felipe loves
            // { chapter: { en: "07 · Dubstrong live", pt: "07 · Dubstrong ao vivo" }, kicker: { en: "Same night · SoundCloud", pt: "Na mesma noite · SoundCloud" }, grid: "trilho",
            //   head: { en: "Before *the Shadow.*", pt: "Antes *do Shadow.*" },
            //   text: { en: "DJ Dubstrong recorded his set that night at Cine Joia, and put it online.", pt: "O DJ Dubstrong gravou o set daquela noite no Cine Joia e soltou na internet." } },
            // { soundcloud: "https://soundcloud.com/dubstrong/djdubstrong-live-chocolate10anos", h: 166, caption: { en: "DJ Dubstrong live @ Cine Joia, Chocolate 10 anos · SoundCloud", pt: "DJ Dubstrong ao vivo no Cine Joia, Chocolate 10 anos · SoundCloud" } },
            { chapter: { en: "07 · Listen", pt: "07 · Pra ouvir" }, kicker: { en: "Sample-based", pt: "Tudo sampleado" }, grid: "trilho",
              head: { en: "Built from *other records.*", pt: "Feito de *outros discos.*" },
              text: { en: "DJ Shadow builds his music from samples. Start with Endtroducing..... (1996) and “Midnight in a Perfect World”.", pt: "O DJ Shadow monta as músicas dele com samples. Pra começar: Endtroducing..... (1996) e “Midnight in a Perfect World”." } },
            { spotify: "artist/5CE2IfdYZEQGIDsfiRm8SI", h: 452, caption: { en: "DJ Shadow on Spotify", pt: "DJ Shadow no Spotify" } },
          ],
        },
      ],
    },
    {
      title: "Lomography",
      hidden: true, // Felipe, Oct 27 2026: kept here but off the site (remove this line to bring it back)
      track: { id: "3f0U5NaD1bCk8nmKpn2ZJY", name: "Kodachrome", by: "Paul Simon" },
      scope: { en: "Analogue photography", pt: "Fotografia analógica" },
      image: "images/lomography/supersampler-losangeles-01.jpg",
      summary: {
        en: "Film photography shot on three Lomography cameras: the LC-A, the Fisheye and the Super Sampler. Flares, double exposures and whatever the street gives.",
        pt: "Fotografia em filme feita com três câmeras Lomography: a LC-A, a Fisheye e a Super Sampler. Flares, dupla exposição e o que a rua der.",
      },
      // Film rolls: one horizontal strip per camera, in the order the cameras first appear below. Two or three photos show at a time;
      // arrows, drag and swipe move along the roll. No full-screen view. Each photo: { src, ar: "w/h", camera, caption }.
      layout: "lomo",
      photos: [
        { src: "images/lomography/fisheye-cet.jpg", ar: "2000/1326", camera: "Fisheye" },
        { src: "images/lomography/fisheye-mx.jpg", ar: "2000/1326", camera: "Fisheye" },
        { src: "images/lomography/fisheye-sassasushi.jpg", ar: "2000/1326", camera: "Fisheye" },
        { src: "images/lomography/fisheye-bronx.jpg", ar: "2000/1326", camera: "Fisheye" },
        { src: "images/lomography/fisheye-rochavera.jpg", ar: "2000/1326", camera: "Fisheye" },
        { src: "images/lomography/fisheye-retrovisor.jpg", ar: "2000/1326", camera: "Fisheye" },
        { src: "images/lomography/fisheye-poste.jpg", ar: "2000/1326", camera: "Fisheye" },
        { src: "images/lomography/supersampler-coachella-01.jpg", ar: "2000/1326", camera: "Super Sampler" },
        { src: "images/lomography/supersampler-coachella-02.jpg", ar: "1326/2000", camera: "Super Sampler" },
        { src: "images/lomography/supersampler-losangeles-01.jpg", ar: "2000/1340", camera: "Super Sampler" },
        { src: "images/lomography/supersampler-coachella-03.jpg", ar: "1326/2000", camera: "Super Sampler" },
        { src: "images/lomography/supersampler-santamonica.jpg", ar: "2000/1340", camera: "Super Sampler" },
        { src: "images/lomography/supersampler-losangeles-02.jpg", ar: "2000/1340", camera: "Super Sampler" },
        { src: "images/lomography/lca-saopaulo.jpg", ar: "2000/1326", camera: "LC-A" },
        { src: "images/lomography/lca-chouchin.jpg", ar: "2000/1326", camera: "LC-A" },
        { src: "images/lomography/lca-dancingshoes.jpg", ar: "2000/1326", camera: "LC-A" },
        { src: "images/lomography/lca-redlight.jpg", ar: "2000/1326", camera: "LC-A" },
        { src: "images/lomography/lca-loveclub.jpg", ar: "2000/1326", camera: "LC-A" },
      ],
    },
    {
      title: "Adidas 60",
      aiTag: true, // blue AI pill on the work list (Felipe, Dec 22 2026)
      // Felipe, Dec 21 2026 ("aprovado"): one closing line for the result and, where marked, what the AI did
      aiNote: { en: "Studies, storyboards and tests made with AI, towards a finished film", pt: "Estudos, storyboards e testes feitos com IA, a caminho de um filme finalizado" },
      track: { id: "04HOx7AhRXimqJETzRRAS9", name: "Filho Maravilha (Fio Maravilha)", by: "Jorge Ben Jor" },
      type: "motion",
      client: "Adidas",
      year: "2009 / 2026",
      role: { en: "Creative Director / Art Director / Motion Designer / AI Creator", pt: "Diretor de Criação / Diretor de Arte / Motion Designer / AI Creator" },
      scope: { en: "Work in progress · Key Visual // Film", pt: "Em desenvolvimento · Key Visual // Filme" },
      sector: { en: "Sportswear · Football", pt: "Esporte · Futebol" },
      deliverables: { en: "Studies, storyboards, tests and key visuals, towards a film", pt: "Estudos, storyboards, testes e key visuals, rumo a um filme" },
      tags: { en: ["WorkInProgress", "KeyVisual", "Film", "Football"], pt: ["WorkInProgress", "KeyVisual", "Filme", "Futebol"] },
      theme: { bg: "#000000", fg: "#ffffff", mute: "#8e8e8e", line: "#2a2a2a", panel: "#111111", accent: "#ffffff" },
      tools: ["Adobe CC", "*Claude Code", "*Flora.AI", "*ElevenLabs"],
      image: "images/warriors/key-visual.jpg",
      summary: {
        en: "An idea from around 2009, back in 2026: Adidas has made the official World Cup ball for 56 years and reaches 60 at the next Cup. A work in progress: studies, storyboards and tests made with AI, towards a finished film.",
        pt: "Uma ideia de lá por 2009 que volta em 2026: a Adidas faz a bola oficial da Copa há 56 anos e chega aos 60 na próxima. Um work in progress: estudos, storyboards e testes feitos com IA, a caminho de um filme pronto.",
      },
      // Told in storyboard order: duel films, the finale, the second key visual with the end line, then the storyboard as process
      hero: "bleed",
      layout: "loose", grid: "fluxo",
      gallery: [
        // The story Felipe told (Oct 27 2026): a print idea from about 2009 at AGE (Adidas account), carried to Lew'Lara\\TBWA in 2012, picked up again in 2026
        { chapter: { en: "01 · Idea", pt: "01 · Ideia" }, kicker: { en: "2009 · 2012 · print ads", pt: "2009 · 2012 · anúncios impressos" },
          head: { en: "From Beckenbauer to Messi. *The official World Cup ball for 40 years.*", pt: "De Beckenbauer a Messi. *A bola oficial da Copa há 40 anos.*" },
          text: { en: "Around 2009, at AGE, the first agency that let me think about this game, we had the Adidas account and I found out the World Cup ball had been Adidas for 40 years. The joke became print-ad headlines, and came with me to Lew'Lara\\TBWA in 2012, also an Adidas agency.", pt: "Lá por 2009, na AGE, a primeira agência que me deixou pensar nesse jogo, a gente atendia a Adidas e eu descobri que a bola da Copa era Adidas fazia 40 anos. A piada virou título de anúncio impresso e veio comigo pra Lew'Lara\\TBWA em 2012, outra agência da Adidas." } },
        { chapter: { en: "02 · Film", pt: "02 · Filme" }, kicker: { en: "Work in progress · 56 → 60 years", pt: "Work in progress · 56 → 60 anos" },
          head: { en: "Today, 56 years. At the next Cup, *60.*", pt: "Hoje são 56 anos. Na próxima Copa, *60.*" },
          text: { en: "In 2026 I picked the idea up again as a film: legends from different eras on the same pitch. Studies, storyboards and tests, all made with AI, on the way to a finished film.", pt: "Em 2026 retomei a ideia como filme: lendas de épocas diferentes no mesmo gramado. Estudos, storyboards e testes, tudo feito com IA, a caminho de um filme pronto." } },
        // Film 02 (The breakaway) removed (Felipe, Oct 26 2026); files kept in images/warriors/
        { video: "images/warriors/film.mp4?v=2", webm: "images/warriors/film.webm?v=2", poster: "images/warriors/film-poster.jpg?v=2", ar: "16/9", col: 1, span: 12, caption: { en: "Test 01 — Messi vs Beckenbauer", pt: "Teste 01 — Messi vs Beckenbauer" } },
        { video: "images/warriors/film-04.mp4", webm: "images/warriors/film-04.webm", poster: "images/warriors/film-04-poster.jpg", ar: "1280/714", col: 1, span: 12, caption: { en: "Test 02 — Maradona vs Pelé", pt: "Teste 02 — Maradona vs Pelé" } },

        { chapter: { en: "03 · Visual studies", pt: "03 · Estudos visuais" }, kicker: { en: "Frames · Characters", pt: "Frames · Personagens" },
          head: { en: "Legends from different eras. *One pitch.*", pt: "Lendas de épocas diferentes. *Um só campo.*" } },
        { src: "images/warriors/portrait-01.jpg", ar: "1376/768", col: 1, span: 6 },
        { src: "images/warriors/portrait-02.jpg", ar: "1920/1024", col: 7, span: 6 },
        { src: "images/warriors/frame-01.jpg", ar: "1920/1024", col: 1, span: 6 },
        { src: "images/warriors/frame-02.jpg", ar: "1920/1024", col: 7, span: 6 },
        { chapter: { en: "04 · Key visual", pt: "04 · Key visual" }, kicker: { en: "Yamal vs Higuita", pt: "Yamal vs Higuita" },
          head: { en: "Higuita, *final boss.*", pt: "Higuita, o *chefão final.*" } },
        { src: "images/warriors/key-visual-02.jpg", ar: "2000/1116", col: 1, span: 12, caption: { en: "Key visual 02 — Yamal vs Higuita", pt: "Key visual 02 — Yamal vs Higuita" } },
        { chapter: { en: "05 · Final showdown", pt: "05 · Confronto final" }, kicker: { en: "Yamal vs Higuita", pt: "Yamal vs Higuita" },
          head: { en: "One last match. *One final boss.*", pt: "O último confronto. *O chefão final.*" } },
        { video: "images/warriors/film-03.mp4", webm: "images/warriors/film-03.webm", poster: "images/warriors/film-03-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Yamal vs Higuita — final film test", pt: "Yamal vs Higuita — teste do filme final" } },
      ],
    },
    {
  "title": "DISORD/AIR",
  "slug": "disorder",
  "track": {"id":"3SKH53SPQbEnZR4cJPVaz2", "name":"Messy", "by":"Lola Young"},
  "type": "branding",
  "year": "2024",
  "client": {"en":"Personal project about music","pt":"Projeto pessoal sobre música"}, // Felipe, Dec 5 2026
  "role": {"en":"Research / Writer / Art Director / Brand Designer","pt":"Pesquisa / Redação / Direção de arte / Branding"}, // Felipe, Dec 5 2026
  "tools": ["Adobe CC"], // Felipe, Dec 5 2026
  "scope": {
    "en": "Personal project · Music, culture & editorial identity",
    "pt": "Projeto pessoal · Música, cultura e identidade editorial"
  },
  "sector": {
    "en": "Music & culture",
    "pt": "Música e cultura"
  },
  "deliverables": {
    "en": "Visual identity, Instagram & editorial content",
    "pt": "Identidade visual, Instagram e conteúdo editorial"
  },
  "tags": {
    "en": [
      "Music",
      "Editorial",
      "Identity",
      "Social"
    ],
    "pt": [
      "Música",
      "Editorial",
      "Identidade",
      "Social"
    ]
  },
  "image": "images/disorder/manifesto.jpg",
  "cardImage": "images/disorder/grid-cover.jpg?v=20261117",
  "cardVideo": { "mp4": "images/disorder/grid-loop.mp4?v=20261117", "webm": "images/disorder/grid-loop.webm?v=20261117", "poster": "images/disorder/grid-loop-poster.jpg" },
  "theme": {
    "bg": "#faf1e6",
    "fg": "#12110f",
    "mute": "#625445",
    "line": "#bca58a",
    "panel": "#faf1e6",
    "accent": "#ff4e23",
    "accentText": "#a6260a"
  },
  "summary": {
    "en": "DISORD/AIR was a personal digital project I launched and ran for a while. Discovering things and telling stories is one of my favorite things in life. Music is another passion, so I put them together on Instagram: discoveries, stories behind the artists and little oddities worth sharing. The project is on pause and should return soon, in a different format.",
    "pt": "DISORD/AIR foi um projeto pessoal digital que coloquei no ar e toquei durante um tempo. Descobrir coisas e contar histórias é um dos grandes baratos da minha vida. Como música é outra paixão, juntei tudo num Instagram: descobertas, histórias por trás dos artistas e umas doideirinhas que mereciam ser compartilhadas. O projeto está em pausa e deve voltar em breve, em outro formato."
},
  "layout": "disorder",
  "gallery": []
},
    // Carbono: year confirmed by Felipe. Live since Nov 16 2026 (Felipe: "Publish both"), placed before Logofolio.
    {
      title: "DMA",
      track: { id: "2VEZx7NWsZ1D0eJ4uv5Fym", name: "Digital Love", by: "Daft Punk" },
      type: "branding",
      client: "JBS",
      year: "2022",
      role: { en: "Brand Consultant / Brand Designer", pt: "Consultor de marca / Designer de marca" },
      scope: { en: "Brand identity // Brandbook // Launch", pt: "Identidade de marca // Brandbook // Lançamento" },
      sector: { en: "Corporate education", pt: "Educação corporativa" },
      deliverables: { en: "Monogram, logo system, palette, typography, pattern, brandbook, launch campaign, stationery and merchandise", pt: "Monograma, sistema de logos, paleta, tipografia, padrão, brandbook, campanha de lançamento, papelaria e brindes" },
      tags: { en: ["Branding", "VisualSystem", "Brandbook", "Launch"], pt: ["Branding", "SistemaVisual", "Brandbook", "Lançamento"] },
      // Felipe, Nov 13 2026: done alone; the academy launched and became the base for all of JBS's digital initiatives (incl. Seara Minha Receita, a case still to come). Photo scenes are Flora mockups; Felipe, Nov 15 2026: never say "mockup" in site text.
      tools: ["Adobe CC"],
      image: "images/dma/mockup-mural.jpg",
      // Home card (Felipe, Dec 22 2026, evening: "só mockups", from the lower half of the case): street posters, desk mat, training-room wall,
      // cropped 3.5:1 (its bento slot) from the 2.7K Flora originals (sharp at 100%, no upscale needed); hard cuts, 1s each
      cardImage: "images/v3/dma-mockups.jpg",
      cardVideo: { mp4: "images/v3/dma-mockups.mp4", webm: "images/v3/dma-mockups.webm" },
      hero: "bleed",
      heroAr: "2500/1061",
      theme: { bg: "#f2efe1", fg: "#111111", mute: "#5c5a55", line: "#d4d2c6", panel: "#e8e4d2", accent: "#ff0068", accentText: "#c40055" },
      summary: {
        en: "Digital Marketing Academy by JBS, a school for the marketing teams of one of the world's largest food companies. A brand built from the smallest unit of a screen.",
        pt: "Digital Marketing Academy by JBS, uma escola para os times de marketing de uma das maiores empresas de alimentos do mundo. Uma marca que nasce da menor unidade de uma tela.",
      },
      layout: "loose", grid: "trilho",
      gallery: [
        { chapter: { en: "01 · Intro", pt: "01 · Intro" }, kicker: { en: "Digital Marketing Academy", pt: "Digital Marketing Academy" },
          head: { en: "Every screen starts with a *pixel.*", pt: "Toda tela começa num *pixel.*" },
          text: { en: "A school for digital marketing needed a brand that spoke the language of its subject. The idea starts at the smallest unit of a screen: the pixel. From it come the monogram, the palette, the pattern and everything the academy puts out into the world.", pt: "Uma escola de marketing digital precisava de uma marca que falasse a língua do que ensina. A ideia parte da menor unidade de uma tela: o pixel. Dele saem o monograma, a paleta, o padrão e tudo o que a academia põe no mundo." } },
        { src: "images/dma/teaser-four.jpg", ar: "2000/900", col: 1, span: 12, caption: { en: "One message, four colorways", pt: "Uma mensagem, quatro cores" } },
        { chapter: { en: "02 · Challenge", pt: "02 · Desafio" }, kicker: { en: "The brief", pt: "O briefing" },
          head: { en: "One academy, *one face.*", pt: "Uma academia, *uma cara só.*" },
          text: { en: "Under contract with JBS, I worked directly with then-CMO Sérgio Valente. He wanted a digital academy to mentor staff and leaders at Seara, Swift, Friboi and the group's other companies, with one name and one face. Digital Marketing Academy was born from the pixel, and went on to become the base for all of JBS's digital initiatives.", pt: "Contratado pela JBS, trabalhei direto com o Sérgio Valente, CMO na época. Ele queria uma academia digital pra mentorar funcionários e líderes da Seara, Swift, Friboi e outras empresas do grupo, com um nome e uma cara só. Daí nasceu a Digital Marketing Academy, a partir do pixel, que virou a base de todas as iniciativas digitais da JBS." } },
        { src: "images/dma/mockup-stage.jpg", ar: "2000/1116", col: 1, span: 12, caption: { en: "The academy on the big screen", pt: "A academia no telão" } },
        { chapter: { en: "03 · The pixel", pt: "03 · O pixel" }, kicker: "pix · el",
          head: { en: "The heart of the brand is *a pixel.*", pt: "O coração da marca é *um pixel.*" },
          text: { en: "Pixel comes from pix (pictures) and el (element): the smallest element of an image on a screen. Each one alone is just a colored square; thousands together make any picture. The brand works the same way, square by square.", pt: "Pixel vem de pix (pictures, imagens) e el (element, elemento): a menor parte de uma imagem numa tela. Sozinho é só um quadradinho colorido; aos milhares, forma qualquer imagem. A marca funciona do mesmo jeito, quadradinho por quadradinho." } },
        { word: { glyph: "pixel", lang: "en", head: "pix·el · pixel", note: { en: "noun · pix (pictures) + el (element), the smallest element of a digital image", pt: "subst. · pix (pictures) + el (element), a menor parte de uma imagem digital" } }, col: 1, span: 12 },
        { src: "images/dma/pixel-born.jpg", ar: "2000/610", col: 1, span: 12, caption: { en: "A pixel-born brand", pt: "Uma marca que nasceu de um pixel" } },
        { chapter: { en: "04 · Monogram", pt: "04 · Monograma" }, kicker: { en: "D · M · A", pt: "D · M · A" },
          head: { en: "Built *pixel by pixel.*", pt: "Construído *pixel a pixel.*" },
          text: { en: "Three letters stacked on a grid, each one drawn square by square. The monogram comes in two weights, solid and outlined, and carries the full name, Digital Marketing Academy by JBS, beside it or at its foot.", pt: "Três letras empilhadas num grid, cada uma desenhada quadradinho por quadradinho. O monograma tem dois pesos, cheio e vazado, e leva o nome completo, Digital Marketing Academy by JBS, ao lado ou embaixo." },
          pills: [{ en: "Solid", pt: "Cheio" }, { en: "Outlined", pt: "Vazado" }, { en: "Horizontal", pt: "Horizontal" }, { en: "Vertical", pt: "Vertical" }] },
        { src: "images/dma/monogram-pair.jpg", ar: "1408/1195", col: 1, span: 6, caption: { en: "Monogram, two weights", pt: "Monograma, dois pesos" } },
        { src: "images/dma/logo-vertical-pair.jpg", ar: "1486/1245", col: 7, span: 6, caption: { en: "Full name at its foot", pt: "Nome completo embaixo" } },
        { src: "images/dma/logo-horizontal-air.jpg", ar: "2000/769", col: 1, span: 12, caption: { en: "Full name beside it", pt: "Nome completo ao lado" } },
        { chapter: { en: "05 · System", pt: "05 · Sistema" }, kicker: { en: "A variable-voice brand", pt: "Uma marca de voz variável" },
          head: { en: "No favorite version, *a few clear rules.*", pt: "Nenhuma versão preferida, *poucas regras claras.*" },
          text: { en: "DMA has no preferred logo: whoever applies it picks the version that fits best, in six colors or in negative. What holds it together is short: a safe area drawn from the monogram's own letters, minimum sizes for print and screen, and a list of what never to do.", pt: "A DMA não tem logo preferido: quem aplica escolhe a versão que funciona melhor, em seis cores ou em negativo. O que segura tudo é curto: uma área de proteção desenhada com as próprias letras do monograma, tamanhos mínimos pra impresso e tela e uma lista do que nunca fazer." } },
        { src: "images/dma/colour-tags.jpg", ar: "2000/760", col: 1, span: 12, caption: { en: "Six colors, full name below", pt: "Seis cores, nome completo embaixo" } },
        { src: "images/dma/negatives-2.jpg", ar: "2091/940", col: 1, span: 12, caption: { en: "Negative versions", pt: "Versões em negativo" } },
        { src: "images/dma/safe-area.jpg", ar: "2000/1054", col: 1, span: 6, caption: { en: "Safe area and minimum sizes", pt: "Área de proteção e tamanhos mínimos" } },
        { src: "images/dma/dos-donts.jpg", ar: "2000/894", col: 7, span: 6, caption: { en: "What not to do", pt: "O que não fazer" } },
        { chapter: { en: "06 · Color and type", pt: "06 · Cor e tipo" }, kicker: "Gotham",
          head: { en: "Six colors, *no shy ones.*", pt: "Seis cores, *nenhuma tímida.*" },
          text: { en: "Paradise Pink, Midnight Blue, Fluorescent Blue, Sunglow Yellow, Deep Saffron and Smart Green, over a warm off-white and grays for the monogram. Gotham sets the type, from Light to Ultra. Less is more: two sizes per piece, three at most, aligned left.", pt: "Paradise Pink, Midnight Blue, Fluorescent Blue, Sunglow Yellow, Deep Saffron e Smart Green, sobre um off-white quente e cinzas pro monograma. A Gotham faz o texto, do Light ao Ultra. Menos é mais: dois tamanhos por peça, no máximo três, alinhados à esquerda." },
          pillsAll: true, pills: ["#FF0068", "#1B1464", "#00EFE8", "#FFCB05", "#FF9933", "#E2E214"] },
        { src: "images/dma/palette-main.jpg", ar: "2000/757", col: 1, span: 12, caption: { en: "Main palette", pt: "Paleta principal" } },
        { src: "images/dma/type-gotham.jpg", ar: "2000/845", col: 1, span: 12, caption: { en: "Gotham, six weights", pt: "Gotham, seis pesos" } },
        { chapter: { en: "07 · Pattern", pt: "07 · Padrão" }, kicker: { en: "Square grids are very welcome", pt: "Grades de quadrados são muito bem-vindas" },
          head: { en: "Type *inside the box.*", pt: "Tipo *dentro da caixa.*" },
          text: { en: "The same pixels that build the monogram break apart into a pattern that dresses every surface. Words go inside boxes too: set in Gotham on off-white blocks, they pile up like pixels and turn text into image.", pt: "Os mesmos pixels que formam o monograma se desmancham num padrão que veste todas as superfícies. As palavras também entram em caixas: em Gotham, sobre blocos off-white, elas se empilham como pixels e o texto vira imagem." } },
        { src: "images/v3/4k/dma-pattern.jpg", ar: "3840/1703", col: 1, span: 12, caption: { en: "The pixel pattern", pt: "O padrão de pixels" } },
        { src: "images/dma/teaser-scatter.jpg", ar: "2000/987", col: 1, span: 12, caption: { en: "Type in boxes, scattered over the pattern", pt: "Tipo em caixas, espalhado sobre o padrão" } },
        { chapter: { en: "08 · Attitude", pt: "08 · Atitude" }, kicker: { en: "Experiment · Explore · Create", pt: "Experimentar · Explorar · Criar" },
          head: { en: "Don't be *afraid.*", pt: "Sem *medo.*" },
          text: { en: "Learning digital marketing means testing, getting it wrong and trying again. The brand's voice says it straight: don't be afraid to experiment, to explore, to innovate, to subvert, to create.", pt: "Aprender marketing digital é testar, errar e tentar de novo. A voz da marca diz isso sem rodeio: não tenha medo de experimentar, explorar, inovar, subverter, criar." } },
        { src: "images/dma/mockup-wall.jpg", ar: "2000/1116", col: 1, span: 12, caption: { en: "The lines on a training room wall", pt: "As frases na parede da sala de aula" } },
        { chapter: { en: "09 · Launch", pt: "09 · Lançamento" }, kicker: { en: "Coming on January 6th 2023", pt: "Chega em 6 de janeiro de 2023" },
          head: { en: "We do really *love our pixels.*", pt: "A gente ama *nossos pixels.* De verdade." },
          text: { en: "The launch teaser came with a date and a wink: “think inside the box”, set upside down, for a brand made of little boxes. In Portuguese the invitation became a pun: “Venha pixaprender”, come pixel-learn.", pt: "O teaser de lançamento veio com uma data e uma piscadinha: “think inside the box”, de ponta-cabeça, pra uma marca feita de quadradinhos. Em português, o convite virou trocadilho: “Venha pixaprender”." },
          pills: ["*We do really love our pixels!", "Think inside the box", "Venha pixaprender"] },
        { src: "images/dma/teaser-cyan.jpg", ar: "1932/1044", col: 1, span: 12, caption: { en: "Teaser", pt: "Teaser" } },
        { src: "images/dma/mockup-posters.jpg", ar: "2000/1116", col: 1, span: 12, caption: { en: "Teaser posters on the street", pt: "Cartazes do teaser na rua" } },
        { src: "images/dma/feed.jpg", ar: "2000/2000", col: 1, span: 6, caption: { en: "Launch feed", pt: "Feed de lançamento" } },
        { src: "images/dma/mockup-phone-full.jpg", ar: "1600/1986", col: 7, span: 6, caption: { en: "The teaser on social", pt: "O teaser nas redes" } },
        { chapter: { en: "10 · Applied identity", pt: "10 · Identidade aplicada" }, kicker: { en: "Stationery · Merchandise", pt: "Papelaria · Brindes" },
          head: { en: "A pixel at every *touchpoint.*", pt: "Um pixel em cada *ponto de contato.*" },
          text: { en: "Stationery for the day to day and a kit for whoever joins the academy: bags, badges, stickers and pins, phone cases, a desk mat, a bottle, a flash drive, sticky notes and a power bank. Every piece in the six colors, with the monogram never far away.", pt: "Papelaria pro dia a dia e um kit pra quem entra na academia: sacolas, crachá, adesivos e bottons, capinhas, mousepad, garrafa, pen drive, post-its e power bank. Tudo nas seis cores, com o monograma sempre por perto." } },
        { src: "images/dma/mockup-stationery-2500.jpg", ar: "2500/1581", col: 1, span: 12, caption: { en: "Stationery on the desk", pt: "Papelaria na mesa" } },
        { src: "images/dma/letter-pink-2.jpg", ar: "1831/979", col: 1, span: 6 },
        { src: "images/dma/letter-cyan-2.jpg", ar: "1968/1052", col: 7, span: 6 },
        { src: "images/dma/badge-detail-pink-20261115.jpg", ar: "1152/1536", col: 1, span: 6, caption: { en: "Badge detail", pt: "Detalhe do crachá" } },
        { src: "images/dma/cracha-pessoa.jpg", ar: "1600/1986", col: 7, span: 6, caption: { en: "Badge in use", pt: "Crachá em uso" } },
        { src: "images/dma/mockup-tote-final.jpg", ar: "2000/2000", col: 1, span: 12, caption: { en: "Tote bag", pt: "Sacola" } },
        { src: "images/dma/totes-4.jpg", ar: "1996/691", col: 1, span: 12, caption: { en: "Bags", pt: "Sacolas" } },
        { src: "images/dma/mockup-deskpad.jpg", ar: "2000/1116", col: 1, span: 12, caption: { en: "Desk mat, 90 × 40 cm", pt: "Mousepad, 90 × 40 cm" } },
        { src: "images/dma/gamer-pads.jpg", ar: "2000/930", col: 1, span: 12, caption: { en: "Desk mats", pt: "Mousepads" } },
        { src: "images/dma/mockup-phonecase.jpg", ar: "1600/1986", col: 1, span: 6, caption: { en: "Phone case", pt: "Capinha" } },
        { src: "images/dma/mockup-bottle.jpg", ar: "1600/1986", col: 7, span: 6, caption: { en: "Bottle", pt: "Garrafa" } },
      ],
    },
    {
      title: "Logofolio",
      track: { id: "6hHc7Pks7wtBIW8Z6A0iFq", name: "Blue Monday", by: "New Order" },
      scope: { en: "Logo design // Brand identity", pt: "Design de logotipo // Identidade de marca" },
      summary: {
        en: "Start with three complete identity projects, then explore a rotating collection of marks. Select any mark for a closer look.",
        pt: "Começa com três identidades completas e explora o restante do mural em uma ordem diferente a cada visita. Abre qualquer marca pra ver de perto.",
      },
      hue: [230, 90, 55],
      // The wall: one tile per logo, black on white; hover and the close-up flood in the site blue with the mark in white.
      // Each logo: { name (screen readers only), year, tag: { en, pt }, src: one-colour SVG or PNG on transparent (the site colours it),
      //   scale: optical size correction (1 = automatic; >1 for thin or detailed marks, <1 for heavy ones),
      //   color: optional full-colour file for the close-up, bg / ink: optional, to override the site blue and white, note: { en, pt } — the short description shown in the close-up }.
      // Sector filters appear when two or more tags are used.
      layout: "logos",
      logos: [
        { name: "REUD Co.", src: "images/logos/reud-co-hd.png" },
        { name: "HOU", src: "images/logos/hou-hd.png", scale: .82 },
        { name: "mokoko.", src: "images/logos/mokoko.png" },
        { name: "mr.", src: "images/logos/mr-hd.png" },
        { name: "Descubra o Brasil", src: "images/logos/descubra-o-brasil-hd.png" },
        { name: "ink", src: "images/logos/ink-hd.png" },
        { name: "Join", src: "images/logos/join-hd.png" },
        { name: "life's good", src: "images/logos/lifes-good.png" },
        { name: "Las Movidas de Puta Madre", src: "images/logos/las-movidas-hd.png" },
        { name: "Space Lab", src: "images/logos/space-lab-hd.png" },
        { name: "SavageBrit", src: "images/logos/savage-brit.png" },
        { name: "Thura", src: "images/logos/thura.png" },
        { name: "Soma", src: "images/logos/soma-hd.png" },
        { name: "Supawvisor of the Month", src: "images/logos/supawvisor.png", on: "images/logos/supawvisor-on.png" },
        { name: "Garage Ira", src: "images/logos/garage-ira-hd.png" },
        { name: "Logo", src: "images/logos/logo-p10.png" },
        { name: "Semana", src: "images/logos/semana.png" },
        { name: "Agro, a indústria-riqueza do Brasil", src: "images/logos/agro.png" },
        { name: "Globoplay", src: "images/logos/globoplay-hd.png" },
        { name: "Meu Ibira", src: "images/logos/meu-ibira.png" },
        { name: "Tá na vida, tá na Globo", src: "images/logos/ta-na-vida.png" },
        { name: "menos 30", src: "images/logos/menos-30.png" },
        { name: "Hora Um da Notícia", src: "images/logos/hora-um-hd.png" },
        { name: "Heritage Premium Olive Oil", src: "images/logos/heritage.png" },
        { name: "Bora Malhar", src: "images/logos/bora-malhar.png" },
        { name: "Domingo Maior", src: "images/logos/domingo-maior-hd.png" },
        { name: "Wings", src: "images/logos/wings-hd.png" },
        { name: "D", src: "images/logos/d-mark-hd.png" },
        { name: "Veeludo", src: "images/logos/veeludo.png" },
        { name: "CoreHi", src: "images/logos/corehi-hd.png" },
        { name: "JBS Sem Fronteiras", src: "images/logos/jbs-sem-fronteiras-hd.png" },
        { name: "Autoesporte", src: "images/logos/autoesporte.png" },
        { name: "Educação", src: "images/logos/educacao.png" },
        { name: "NoCarbon", src: "images/logos/nocarbon.png" },
        { name: "Palavra Animada", src: "images/logos/palavra-animada.png" },
        { name: "Digital Marketing Academy by JBS", src: "images/logos/dma-new-hd.png" },
        { name: "hyclean from JBS", src: "images/logos/hyclean.png" },
        { name: "Camarote Lew’Lara", src: "images/logos/camarote-lewlara.png" },
        { name: "House Party Orloff, 3D", src: "images/logos/houseparty-3d.png" },
        { name: "Top Fifty Unforgettable", src: "images/logos/top-fifty-hd.png" },
        { name: "Boogie Safari", src: "images/logos/boogie-safari-hd.png", scale: .8 },
        { name: "Dirty Projectors", src: "images/logos/dirty-projectors-hd.png", scale: .88 },
        { name: "Calatos Films", src: "images/logos/calatos-films-hd.png" },
        { name: "Atelier Gkeimich", src: "images/logos/gk-atelier-hd.png" },
        { name: "Boiler Filmes", src: "images/logos/boiler-filmes-hd.png" },
        { name: "Supernova", src: "images/logos/supernova.png", scale: 1.1 },
        { name: "GinTeam", src: "images/logos/ginteam.png" },
        { name: "DISORD/AIR", src: "images/logos/disordair.png" },
        { name: "Cinema Especial", src: "images/logos/cinema-especial-hd.png" },
        { name: "Heineken Two Door Cinema Club", src: "images/logos/heineken-two-door-cinema-club-hd.png" },
        { name: "Símbolo circular", src: "images/logos/symbol-circle-bar-hd.svg" },
        { name: "Símbolo hexagonal com raio", src: "images/logos/lightning-hexagon.svg", scale: .9 },
        { name: "GBR", src: "images/logos/gbr-hd.png" },
        { name: "Gatorade crest", src: "images/logos/gatorade-crest-hd.png" },
        { name: "Hackathon", src: "images/logos/hackathon-hd.png" },
        { name: "Swift Good 4 You", src: "images/logos/swift-good-4you-hd.png" },
        { name: "O Mundo dos Esquecidos", src: "images/logos/mundo-dos-esquecidos.png" },
        { name: "Today by Philips", src: "images/logos/today-philips.png" },
        { name: "Everything", src: "images/logos/everything-script.png" },
        { name: "Everything to run and grow your business", src: "images/logos/everything-stamp-lite.png" },
      // Leo Mafra and the flat House Party Orloff removed, and the empty "Logo 38–50" placeholders dropped (Felipe, Oct 27 2026)
      ],
    },
    // Concepts & KVs (Felipe, Dec 5 2026): loose visual pieces (concepts, key visuals) made for projects of several brands.
    // LIVE Dec 5 2026 (Felipe: "Publicar agora"). Each piece: { brand, year, src, ar, title?, note? }
    // (see conceptWall in main.js).
    {
      title: "Concepts & KVs",
      slug: "concepts-kvs",
      hidden: true, // Felipe, Dec 5 2026: hide Concepts & KVs for now (draft with more pieces on rascunho/concepts-garimpo)
      scope: { en: "Concepts // Key visuals", pt: "Conceitos // Key visuals" },
      summary: {
        en: "Loose visual pieces, concepts and key visuals, made for projects of several brands. Open any of them to look closer.",
        pt: "Peças visuais avulsas, conceitos e key visuals, criadas para projetos de várias marcas. Abre qualquer uma pra ver de perto.",
      },
      hue: [230, 90, 55],
      layout: "concepts",
      pieces: [
        // Lux Botanicals (Felipe, Dec 5 2026): liquid hand soap launch, three KVs; year still to confirm
        { brand: "Lux Botanicals", src: "images/concepts/lux-botanicals-kv-final.jpg", ar: "16/9" },
        { brand: "Lux Botanicals", src: "images/concepts/lux-botanicals-kv-cherry-b.jpg", ar: "16/9" },
        { brand: "Lux Botanicals", src: "images/concepts/lux-botanicals-kv-cherry-c.jpg", ar: "16/9" },
      ],
    },
    // Agency years (Felipe, Dec 23 2026: "criar uma área de advertising ... juntando um pouco de tudo que eu fiz nas
    // agências", divided by agency, year and client on each piece, in its own home section below Selected work / Work).
    // `agency: true` keeps a page off the work list and the bento; the home lists them in #agencies (main.js).
    // DRAFT on rascunho/agencias: nothing here goes live without Felipe's "aprovado".
    {
      title: "Wunderman Thompson",
      slug: "wunderman",
      agency: true,
      year: "2007 — 2009",
      role: { en: "Interactive Art Director", pt: "Diretor de Arte Interativo" },
      client: "Nokia, Natura, Diageo, Land Rover, TAM, Colgate, Telefônica, Getty Images",
      scope: { en: "Digital advertising", pt: "Publicidade digital" },
      short: { en: "At the Latin American hub that brought global campaigns to the region. Nokia was the main account, with Natura, Land Rover and Diageo.", pt: "No hub latino-americano que trazia as campanhas globais para a região. A Nokia era a conta principal, com Natura, Land Rover e Diageo." },
      summary: {
        en: "Interactive Art Director at Wunderman Thompson, São Paulo, from the Latin American hub that brought global campaigns to the region. Nokia was the main account, with Nokia Trends 2008 among its projects; Natura, Land Rover and Diageo too.",
        pt: "Diretor de arte interativo na Wunderman Thompson, em São Paulo, no hub latino-americano que trazia as campanhas globais para a região. A Nokia era a conta principal, com o Nokia Trends 2008 entre os projetos; também Natura, Land Rover e Diageo.",
      },
      hue: [230, 90, 55],
      layout: "concepts",
      columnPicks: [0,5,11,14], // column: the first one big, the rest in one row; the page keeps every piece
      pieces: [
        { brand: "Land Rover", year: "2008", src: "images/agencias/wunderman-landrover-defender-home.jpg", ar: "2000/1139", title: { en: "Defender 2008, hotsite", pt: "Defender 2008, hotsite" }, bg: "#e4ebf0", ink: "#111" },
        { brand: "Land Rover", year: "2008", src: "images/agencias/wunderman-landrover-defender-front.jpg", ar: "2000/1139", title: { en: "Defender 2008, front view", pt: "Defender 2008, vista frontal" }, bg: "#e4ebf0", ink: "#111" },
        { brand: "Land Rover", year: "2008", src: "images/agencias/wunderman-landrover-defender-parts.jpg", ar: "2000/1133", title: { en: "Defender 2008, the car in parts", pt: "Defender 2008, o carro em peças" }, bg: "#e4ebf0", ink: "#111" },
        { brand: "Land Rover", year: "2008", src: "images/agencias/wunderman-landrover-defender-intro.jpg", ar: "1376/824", title: { en: "Defender 2008, opening", pt: "Defender 2008, abertura" }, bg: "#e4ebf0", ink: "#111" },
        { brand: "Land Rover", year: "2008", src: "images/agencias/wunderman-landrover-rangerover-intro.jpg", ar: "1250/850", title: { en: "Range Rover Sport, Turn the lights on", pt: "Range Rover Sport, Turn the lights on" }, bg: "#000", ink: "#fff" },
        { brand: "Land Rover", year: "2008", src: "images/agencias/wunderman-landrover-rangerover-city.jpg", ar: "2000/1139", title: { en: "Range Rover Sport, the car", pt: "Range Rover Sport, o carro" }, bg: "#000", ink: "#fff" },
        { brand: "Land Rover", year: "2008", src: "images/agencias/wunderman-landrover-rangerover-engine.jpg", ar: "2000/1139", title: { en: "Range Rover Sport, performance", pt: "Range Rover Sport, performance" }, bg: "#000", ink: "#fff" },
        { brand: "Nokia", year: "2008", src: "images/agencias/wunderman-nokia-trends-home.jpg", ar: "1250/700", title: { en: "Nokia Trends, site", pt: "Nokia Trends, site" } },
        { brand: "Nokia", year: "2008", src: "images/agencias/wunderman-nokia-trends-lineup.jpg", ar: "1117/624", title: { en: "Nokia Trends, line-up", pt: "Nokia Trends, line-up" } },
        { brand: "Nokia", year: "2008", src: "images/agencias/wunderman-nokia-trends-evento.jpg", ar: "1117/624", title: { en: "Nokia Trends, the event", pt: "Nokia Trends, o evento" } },
        { brand: "Nokia", year: "2008", src: "images/agencias/wunderman-nokia-trends-obras.jpg", ar: "1117/624", title: { en: "Nokia Trends, the works", pt: "Nokia Trends, as obras" } },
        { brand: "Nokia", year: "2008", src: "images/agencias/wunderman-nokia-trends-curadoria.jpg", ar: "1117/624", title: { en: "Nokia Trends, curators", pt: "Nokia Trends, curadoria" } },
        { brand: "Nokia", src: "images/agencias/wunderman-nokia-xpressbands.jpg", ar: "715/1450", title: { en: "Nokia XpressBands", pt: "Nokia XpressBands" } },
        { brand: "Nokia", year: "2008", src: "images/agencias/wunderman-nokia-trends-produtos.jpg", ar: "1250/700", title: { en: "Nokia Trends 2008, the phones", pt: "Nokia Trends 2008, os aparelhos" }, bg: "#2a2627", ink: "#fff" },
        { brand: "Nokia", year: "2008", src: "images/agencias/wunderman-nokia-trends-ztrip.jpg", ar: "1250/700", title: { en: "Nokia Trends 2008, artist page", pt: "Nokia Trends 2008, página de artista" }, bg: "#2a2627", ink: "#fff" },
        { brand: "Nokia", src: "images/agencias/wunderman-nokia-xpressmusic-myspace.jpg", ar: "1133/1924", title: { en: "Nokia XpressMusic, MySpace page", pt: "Nokia XpressMusic, página no MySpace" } },
        { brand: "Nokia", src: "images/agencias/wunderman-nokia-n95.jpg", ar: "2000/648", title: { en: "Nokia N95 8GB, banner", pt: "Nokia N95 8GB, banner" } },
        { brand: "Nokia", src: "images/agencias/wunderman-nokia-n81-banner.jpg", ar: "920/770", title: { en: "Nokia N81, animated banner frames", pt: "Nokia N81, quadros do banner animado" }, bg: "#000", ink: "#fff" },
        { brand: "Getty Images", year: "2007", src: "images/agencias/wunderman-getty-site.jpg", ar: "800/1000", title: { en: "Getty Images, Latin American home page", pt: "Getty Images, home para a América Latina" } },
        { brand: "Johnnie Walker", year: "2008", src: "images/agencias/wunderman-johnniewalker-vip.jpg", ar: "1924/1147", title: { en: "Johnnie Walker VIP experience, Spanish GP site", pt: "Experiência VIP Johnnie Walker, site do GP da Espanha" }, bg: "#000", ink: "#fff" },
        { brand: "Baileys", src: "images/agencias/wunderman-baileys-banners.jpg", ar: "1/1", title: { en: "Baileys, a million moments of pleasure, banners", pt: "Baileys, um milhão de momentos de prazer, banners" } },
      ],
    },
    {
      title: "AgênciaClick",
      slug: "agenciaclick",
      agency: true,
      year: "2009 — 2010",
      role: { en: "Interactive Art Director", pt: "Diretor de Arte Interativo" },
      client: "Philips, Walita, Adidas, Bradesco, TIM, FIAT",
      scope: { en: "Digital advertising", pt: "Publicidade digital" },
      short: { en: "Philips, TIM and FIAT. For Philips TVs, the Ambilight Channel, where the film's colours spill past the screen.", pt: "Philips, TIM e FIAT. Para as TVs Philips, o Ambilight Channel, em que as cores do filme transbordam da tela." },
      summary: {
        en: "Interactive Art Director at AgênciaClick (Isobar), São Paulo, on Philips, TIM and FIAT. For Philips TVs, the Ambilight Channel: a player where you pick the TV model and the film's colours spill past the screen, as Ambilight does.",
        pt: "Diretor de arte interativo na AgênciaClick (Isobar), em São Paulo, para Philips, TIM e FIAT. Para as TVs Philips, o Ambilight Channel: um player em que você escolhe o modelo da TV e as cores do filme transbordam da tela, como faz o Ambilight.",
      },
      hue: [230, 90, 55],
      layout: "concepts",
      columnPicks: [6,9,3,8], // column: the first one big, the rest in one row; the page keeps every piece
      pieces: [
        { brand: "Philips", year: "2010", src: "images/agencias/agenciaclick-senseo-taste-drive-home.jpg", ar: "1003/900", title: { en: "Senseo Taste-Drive promo site", pt: "Site promocional Senseo Taste-Drive" }, bg: "#2a1a10", ink: "#fff" },
        { brand: "Philips", year: "2010", src: "images/agencias/agenciaclick-senseo-taste-drive-mapa.jpg", ar: "1003/900", title: { en: "Senseo Taste-Drive, the map of who tasted it", pt: "Senseo Taste-Drive, o mapa de quem provou" }, bg: "#2a1a10", ink: "#fff" },
        { brand: "Philips", year: "2010", src: "images/agencias/agenciaclick-senseo-bom-comeco-home.jpg", ar: "1440/900", title: { en: "Senseo, Um Bom Começo site", pt: "Senseo, site Um Bom Começo" } },
        { brand: "Philips", year: "2010", src: "images/agencias/agenciaclick-senseo-bom-comeco-produto.jpg", ar: "1440/900", title: { en: "Um Bom Começo, the product", pt: "Um Bom Começo, o produto" } },
        { brand: "Philips", year: "2010", src: "images/agencias/agenciaclick-senseo-bom-comeco-timeline.jpg", ar: "1440/900", title: { en: "Senseo Time Machine, your first steps online", pt: "Senseo Time Machine, seus primeiros passos na internet" } },
        { brand: "Philips", year: "2010", src: "images/agencias/agenciaclick-philips-ambilight-channel-02.jpg", ar: "1440/900", title: { en: "Ambilight Channel, the player", pt: "Ambilight Channel, o player" }, bg: "#000", ink: "#fff" },
        { brand: "Philips", year: "2010", src: "images/agencias/agenciaclick-philips-ambilight-channel-04.jpg", ar: "1440/900", title: { en: "Ambilight Channel, full screen", pt: "Ambilight Channel, tela cheia" }, bg: "#000", ink: "#fff" },
        { brand: "Philips", year: "2010", src: "images/agencias/agenciaclick-philips-ambilight-channel-03.jpg", ar: "1440/900", title: { en: "Ambilight Channel, choose your TV", pt: "Ambilight Channel, escolha a TV" }, bg: "#000", ink: "#fff" },
        { brand: "Philips", year: "2010", src: "images/agencias/agenciaclick-philips-ambilight-channel-01.jpg", ar: "1440/900", title: { en: "Ambilight Channel", pt: "Ambilight Channel" }, bg: "#000", ink: "#fff" },
        { brand: "Philips", year: "2010", src: "images/agencias/agenciaclick-philips-ambilight-joker.jpg", ar: "670/837", title: { en: "Philips Ambilight, Enlight your movies", pt: "Philips Ambilight, Enlight your movies" }, bg: "#000", ink: "#fff" },
      ],
    },
    {
      title: "Euro RSCG 4D",
      slug: "euro-rscg-4d",
      agency: true,
      year: "2011 — 2012",
      role: { en: "Head of Art", pt: "Head de Arte" },
      client: "Reckitt Benckiser, Hershey's, Telecine, Nova Schin, Pizza Hut, Chivas, Kraft Foods, Nutella, KLM, MSC Cruzeiros, Sanofi, Valor Econômico, Paris Filmes",
      scope: { en: "Digital advertising", pt: "Publicidade digital" },
      short: { en: "I led a digital team of eight. Reckitt Benckiser was the main account, with Hershey's, Telecine and KLM.", pt: "Liderei um time digital de oito pessoas. A Reckitt Benckiser era a conta principal, com Hershey's, Telecine e KLM." },
      summary: {
        en: "Head of Art at Euro RSCG 4D (today BETC Havas), São Paulo. I led a digital team of eight and bridged it with the film and print team. Reckitt Benckiser was the main account (Veja, SBP, Vanish, Air Wick), with Hershey's, Telecine, KLM, Belvita and Nutella.",
        pt: "Head de arte na Euro RSCG 4D (hoje BETC Havas), em São Paulo. Liderei um time digital de oito pessoas e fiz a ponte com o time de filme e impresso. A Reckitt Benckiser era a conta principal (Veja, SBP, Vanish, Air Wick), com Hershey's, Telecine, KLM, Belvita e Nutella.",
      },
      hue: [230, 90, 55],
      layout: "concepts",
      columnPicks: [15,3,9,14,10,18], keepSecond: true, // column: the first one big, the rest in one row; the page keeps every piece
      pieces: [
        { brand: "Vanish", year: "2011", src: "images/agencias/euro-vanish-site-telas.jpg", ar: "2000/1246", title: { en: "Vanish site for Reckitt Benckiser: How Vanish Works and the Stain Library", pt: "Site da Vanish para a Reckitt Benckiser: How Vanish Works e a Stain Library" } },
        { brand: "Vanish", year: "2011", src: "images/agencias/euro-vanish-site-home.jpg", ar: "1680/2033", title: { en: "Vanish site for Reckitt Benckiser, home", pt: "Site da Vanish para a Reckitt Benckiser, home" } },
        { brand: "Telecine", year: "2011", src: "images/agencias/euro-tropa-fanpage.jpg", ar: "757/734", title: { en: "Tropa de Elite 2, Facebook app with missions and prizes", pt: "Tropa de Elite 2, app no Facebook com missões e prêmios" } },
        { brand: "Telecine", year: "2011", src: "images/agencias/euro-tropa-kv.jpg", ar: "1680/1050", title: { en: "Tropa de Elite 2 premiere on Telecine, key visual", pt: "Estreia de Tropa de Elite 2 no Telecine, key visual" } },
        { brand: "Telecine", year: "2011", src: "images/agencias/euro-tropa-banner-bope.jpg", ar: "1212/504", title: { en: "Tropa de Elite 2, interactive banner: Quer entrar no BOPE?", pt: "Tropa de Elite 2, banner interativo: Quer entrar no BOPE?" } },
        { brand: "Telecine", year: "2011", src: "images/agencias/euro-tropa-banner-porta.jpg", ar: "1212/504", title: { en: "Tropa de Elite 2, interactive banner: open the door", pt: "Tropa de Elite 2, banner interativo: abra a porta" } },
        { brand: "Telecine", year: "2011", src: "images/agencias/euro-tropa-game.jpg", ar: "1812/1137", title: { en: "Tropa de Elite 2, shooting game in the Facebook app", pt: "Tropa de Elite 2, jogo de tiro no app do Facebook" } },
        { brand: "Telecine", year: "2011", src: "images/agencias/euro-tropa-banners.jpg", ar: "1457/756", title: { en: "Tropa de Elite 2, news-style banners", pt: "Tropa de Elite 2, banners em formato de notícia" } },
        { brand: "Telecine", year: "2011", src: "images/agencias/euro-tropa-fanpage-premios.jpg", ar: "757/890", title: { en: "Tropa de Elite 2, missions and prizes", pt: "Tropa de Elite 2, missões e prêmios" } },
        { brand: "Hershey's", year: "2011", src: "images/agencias/euro-hersheys-site-home.jpg", ar: "1400/850", title: { en: "Hershey's Mais site, home", pt: "Site do Hershey's Mais, home" } },
        { brand: "Hershey's", year: "2011", src: "images/agencias/euro-hersheys-kv.jpg", ar: "1000/703", title: { en: "Hershey's Mais Extra Cremoso, key visual", pt: "Hershey's Mais Extra Cremoso, key visual" } },
        { brand: "Hershey's", year: "2011", src: "images/agencias/euro-hersheys-site-pergunte.jpg", ar: "1400/850", title: { en: "Hershey's Mais site, Pergunte Mais", pt: "Site do Hershey's Mais, Pergunte Mais" } },
        { brand: "Hershey's", year: "2011", src: "images/agencias/euro-hersheys-site-produto.jpg", ar: "1400/850", title: { en: "Hershey's Mais site, Extra Cremoso", pt: "Site do Hershey's Mais, Extra Cremoso" } },
        { brand: "Hershey's", year: "2011", src: "images/agencias/euro-hersheys-site-pronto.jpg", ar: "1400/850", title: { en: "Hershey's Mais site, opening", pt: "Site do Hershey's Mais, abertura" } },
        { brand: "Hershey's", year: "2011", src: "images/agencias/euro-hersheys-site-loading.jpg", ar: "1400/850", title: { en: "Hershey's Mais site, loading", pt: "Site do Hershey's Mais, carregando" } },
        { brand: "Belvita", year: "2011", src: "images/agencias/euro-belvita-02.jpg", ar: "1400/850", title: { en: "Belvita, the morning page", pt: "Belvita, a página da manhã" } },
        { brand: "Belvita", year: "2011", src: "images/agencias/euro-belvita-03.jpg", ar: "1400/850", title: { en: "Belvita, the same page on a rainy day", pt: "Belvita, a mesma página num dia de chuva" } },
        { brand: "Belvita", year: "2011", src: "images/agencias/euro-belvita-ipad.jpg", ar: "1680/1050", title: { en: "Belvita, on iPad", pt: "Belvita, no iPad" } },
        { brand: "Belvita", year: "2011", src: "images/agencias/euro-belvita-01.jpg", ar: "1400/850", title: { en: "Belvita, opening", pt: "Belvita, abertura" } },
      ],
    },
    {
      title: "Lew'Lara\\TBWA",
      slug: "lew-lara-tbwa",
      agency: true,
      year: "2012 — 2014",
      role: { en: "Senior Art Director", pt: "Diretor de Arte Sênior" },
      client: "Gatorade, Nissan, Outback, Adidas, Lew'Lara\\TBWA",
      scope: { en: "Advertising", pt: "Publicidade" },
      short: { en: "Gatorade's Fueled by Fans with Corinthians, the Nissan New March launch, Adidas and the agency's own brand.", pt: "O Fueled by Fans do Gatorade com o Corinthians, o lançamento do Nissan New March, Adidas e a marca da própria agência." },
      summary: {
        en: "Senior Art Director at Lew'Lara\\TBWA, São Paulo, on Gatorade, Nissan and Adidas (Adidas 60 has its own page): Gatorade's Fueled by Fans with Corinthians, the Nissan New March launch. Also the agency's own brand: its site and the Camarote Lew'Lara identity.",
        pt: "Diretor de arte sênior na Lew'Lara\\TBWA, em São Paulo, para Gatorade, Nissan e Adidas (o Adidas 60 tem página própria): o Fueled by Fans do Gatorade com o Corinthians, o lançamento do Nissan New March. Também a marca da própria agência: o site e a identidade do Camarote Lew'Lara.",
      },
      hue: [230, 90, 55],
      layout: "concepts",
      columnPicks: [5,9,10,1], // column: the first one big, the rest in one row; the page keeps every piece
      pieces: [
        { brand: "Gatorade", year: "2012", src: "images/agencias/lewlara-gatorade-fueled-by-fans-board.jpg", ar: "2000/1333", title: { en: "Gatorade Fueled by Fans, with Corinthians", pt: "Gatorade Fueled by Fans, com o Corinthians" }, bg: "#1a1a1a", ink: "#fff" },
        { brand: "Gatorade", year: "2012", src: "images/agencias/lewlara-gatorade-fueled-by-fans-kv.jpg", ar: "2000/1333", title: { en: "Fueled by Fans, key visual", pt: "Fueled by Fans, key visual" }, bg: "#111", ink: "#fff" },
        { brand: "Gatorade", year: "2012", src: "images/agencias/lewlara-gatorade-fueled-by-fans-kv-wide.jpg", ar: "2000/1124", title: { en: "Fueled by Fans, the team that never stops", pt: "Fueled by Fans, o time que não para" }, bg: "#111", ink: "#fff" },
        { brand: "Gatorade", year: "2012", src: "images/agencias/lewlara-gatorade-fueled-by-fans-app.jpg", ar: "1630/840", title: { en: "Fueled by Fans, the Facebook app", pt: "Fueled by Fans, o app no Facebook" }, bg: "#111", ink: "#fff" },
        { brand: "Gatorade", year: "2012", src: "images/agencias/lewlara-gatorade-fueled-by-fans-garrafa.jpg", ar: "900/540", title: { en: "Fueled by Fans, the special bottle", pt: "Fueled by Fans, a garrafa especial" } },
        { brand: "Gatorade", year: "2014", src: "images/agencias/lewlara-gatorade-11-mil-litros-marca.jpg", ar: "1400/845", title: { en: "Gatorade 11 Mil Litros, the crest", pt: "Gatorade 11 Mil Litros, o brasão" }, bg: "#000", ink: "#fff" },
        { brand: "Gatorade", year: "2014", src: "images/agencias/lewlara-gatorade-11-mil-litros-frase.jpg", ar: "1400/845", title: { en: "Gatorade 11 Mil Litros, have you trained today?", pt: "Gatorade 11 Mil Litros, já treinou quanto hoje?" }, bg: "#000", ink: "#fff" },
        { brand: "Outback", year: "2012", src: "images/agencias/lewlara-outback-site-home.jpg", ar: "1480/2300", title: { en: "Outback Steakhouse site, home", pt: "Site do Outback Steakhouse, home" }, bg: "#3b2a20", ink: "#fff" },
        { brand: "Outback", year: "2012", src: "images/agencias/lewlara-outback-site-cardapio.jpg", ar: "1480/2300", title: { en: "Outback Steakhouse site, menu", pt: "Site do Outback Steakhouse, cardápio" }, bg: "#3b2a20", ink: "#fff" },
        { brand: "Nissan", year: "2014", src: "images/agencias/lewlara-nissan-new-march-kv.jpg", ar: "1920/1190", title: { en: "Nissan New March launch, key visual", pt: "Lançamento do Nissan New March, key visual" }, bg: "#000", ink: "#fff" },
        { brand: "Nissan", year: "2014", src: "images/agencias/lewlara-nissan-new-march-anuncio.jpg", ar: "1920/1264", title: { en: "Nissan New March launch, print ad", pt: "Lançamento do Nissan New March, anúncio" }, bg: "#000", ink: "#fff" },
        { brand: "Nissan", year: "2013", src: "images/agencias/lewlara-nissan-sentra-site.jpg", ar: "2000/2950", title: { en: "Nissan New Sentra, launch site", pt: "Nissan Novo Sentra, site de lançamento" } },
        { brand: "Nissan", year: "2013", src: "images/agencias/lewlara-nissan-altima-site.jpg", ar: "1494/2917", title: { en: "Nissan Altima, launch page", pt: "Nissan Altima, página de lançamento" }, bg: "#111", ink: "#fff" },
        { brand: "Lew'Lara\\TBWA", year: "2014", src: "images/agencias/lewlara-lewlara-site-home.jpg", ar: "16/9", title: { en: "The agency's site", pt: "O site da agência" }, bg: "#000", ink: "#fff" },
        { brand: "Lew'Lara\\TBWA", year: "2014", src: "images/agencias/lewlara-lewlara-site-cases.jpg", ar: "16/9", title: { en: "The agency's site, cases", pt: "O site da agência, cases" } },
        { brand: "Lew'Lara\\TBWA", year: "2014", src: "images/agencias/lewlara-lewlara-site-case.jpg", ar: "16/9", title: { en: "The agency's site, a case page", pt: "O site da agência, página de case" } },
        { brand: "Lew'Lara\\TBWA", year: "2014", src: "images/agencias/lewlara-lewlara-site-clientes.jpg", ar: "16/9", title: { en: "The agency's site, clients", pt: "O site da agência, clientes" } },
        { brand: "Lew'Lara\\TBWA", year: "2013", src: "images/agencias/lewlara-camarote-praia.jpg", ar: "16/9", title: { en: "Camarote Lew'Lara, beach edition", pt: "Camarote Lew'Lara na praia" } },
        { brand: "Lew'Lara\\TBWA", year: "2013", src: "images/agencias/lewlara-camarote-banner.jpg", ar: "2000/2671", title: { en: "Camarote Lew'Lara, banner", pt: "Camarote Lew'Lara, banner" } },
        { brand: "Lew'Lara\\TBWA", year: "2013", src: "images/agencias/lewlara-camarote-marca.jpg", ar: "2000/1471", title: { en: "Camarote Lew'Lara, the mark", pt: "Camarote Lew'Lara, a marca" } },
      ],
    },
    {
      // Felipe, Dec 23 2026: "já adicionar mais uma: Unilever (U-Studio)". He sends the selection of pieces; years, role,
      // clients and text come from him (never invent them).
      title: "Unilever (U-Studio)",
      slug: "unilever-u-studio",
      agency: true,
      year: "2019 — 2020",
      role: { en: "Head of Art", pt: "Head de Arte" },
      client: "Unilever (Rexona)",
      scope: { en: "Advertising", pt: "Publicidade" },
      short: { en: "Rexona at Unilever's in-house studio: the Rexona by Anitta launch for carnival 2020 and the #MovimentaEmCasa live classes.", pt: "Rexona no estúdio interno da Unilever: o lançamento de Rexona by Anitta no carnaval de 2020 e as aulas ao vivo #MovimentaEmCasa." },
      // Summary written from the files only (Felipe to review): role and years are his (Dec 24 2026); no numbers until he gives them.
      summary: {
        en: "Work for Rexona at U-Studio, Unilever's in-house content studio: the launch of Rexona by Anitta for carnival 2020, three cans named after her songs (Vai Malandra, Bang, Show das Poderosas), with the site, social posts, stories and the #BailaComigo challenge; and the #MovimentaEmCasa live classes.",
        pt: "Trabalhos para Rexona no U-Studio, o estúdio de conteúdo interno da Unilever: o lançamento de Rexona by Anitta no carnaval de 2020, três latas com nomes das músicas dela (Vai Malandra, Bang, Show das Poderosas), com site, posts, stories e o desafio #BailaComigo; e as aulas ao vivo #MovimentaEmCasa.",
      },
      hue: [230, 90, 55],
      layout: "concepts",
      // Dec 24 2026 (Felipe: "busque ... projetos da Unilever, especialmente os que envolvem a Anitta"): pieces from his Drive
      // (Rexona by Anitta launch, carnival 2020; Rexona Movimenta). Piece year 2020 from the files; agency years/role still from him.
      // Felipe, Dec 27 2026: this photo leads the column, is the page's cover and the first piece.
      image: "images/agencias/ustudio-rexona-anitta-bastidor.jpg",
      heroPos: "64% 25%", // the cover fills the screen: keep her face in upright crops
      columnPicks: [0,1,2], // then two of the set photos (Felipe, Dec 27 2026); the old site banner is off // column: the first one big, the rest in one row; the page keeps every piece
      pieces: [
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-bastidor.jpg", ar: "2500/1667", title: { en: "Rexona by Anitta, on set", pt: "Rexona by Anitta, no set" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-set-cena.jpg", ar: "2000/1333", title: { en: "Rexona by Anitta, the set", pt: "Rexona by Anitta, o set" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-set-anitta-danca.jpg", ar: "1600/2400", title: { en: "Rexona by Anitta, the performance", pt: "Rexona by Anitta, a performance" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-set-escada.jpg", ar: "1600/2400", title: { en: "Rexona by Anitta, the stairs", pt: "Rexona by Anitta, a escada" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-set-lata.jpg", ar: "1600/2400", title: { en: "Rexona by Anitta, with the can on set", pt: "Rexona by Anitta, com a lata no set" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-set-ensaio.jpg", ar: "2000/1333", title: { en: "Behind the scenes, directing on the stairs", pt: "Bastidores, direção na escada" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-set-pb.jpg", ar: "2000/1333", title: { en: "Behind the scenes, the cast", pt: "Bastidores, o elenco" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-set-silhuetas.jpg", ar: "2000/1333", title: { en: "Behind the scenes, choreography rehearsal", pt: "Bastidores, ensaio da coreografia" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-set-unhas.jpg", ar: "2000/1333", title: { en: "Behind the scenes, nails", pt: "Bastidores, as unhas" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-stories.jpg", ar: "1080/1920", title: { en: "Rexona by Anitta, Instagram stories: Porque Rexona não te abandona", pt: "Rexona by Anitta, stories no Instagram: Porque Rexona não te abandona" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-feed.jpg", ar: "1200/1200", title: { en: "Rexona by Anitta, Instagram feed: Pode bailar à vontade", pt: "Rexona by Anitta, feed no Instagram: Pode bailar à vontade" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-reacoes.jpg", ar: "2000/1178", title: { en: "Anitta reacts to the #BailaComigo challenge, stories", pt: "Anitta reage ao #BailaComigo challenge, stories" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-carnaval.jpg", ar: "1920/1080", title: { en: "Rexona by Anitta, carnival dance card", pt: "Rexona by Anitta, card da coreografia de carnaval" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-malandra.jpg", ar: "1080/1920", title: { en: "Vai Malandra can, stories card", pt: "Lata Vai Malandra, cartela de stories" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-capa-twitter.jpg", ar: "1500/500", title: { en: "Rexona by Anitta, coming soon: Twitter cover", pt: "Rexona by Anitta, em breve: capa do Twitter" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-boletim.jpg", ar: "1080/1080", title: { en: "Rexona by Anitta carnival bulletin: Salvador rehearsal", pt: "Boletim de carnaval Rexona by Anitta: ensaio em Salvador" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-carnaval-tipo.jpg", ar: "1080/1080", title: { en: "Rexona, carnival type post", pt: "Rexona, post tipográfico de carnaval" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-movimenta.jpg", ar: "1920/1080", title: { en: "Rexona #MovimentaEmCasa, live class cover", pt: "Rexona #MovimentaEmCasa, capa de aula ao vivo" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-post-nao-abandona.jpg", ar: "1200/1200", title: { en: "Rexona by Anitta, post: Porque Rexona não te abandona", pt: "Rexona by Anitta, post: Porque Rexona não te abandona" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-post-dancar.jpg", ar: "1200/1200", title: { en: "Rexona by Anitta, post: Pode dançar sem parar", pt: "Rexona by Anitta, post: Pode dançar sem parar" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-stories-em-breve.jpg", ar: "1080/1920", title: { en: "Rexona by Anitta, coming soon: stories", pt: "Rexona by Anitta, em breve: stories" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-coreografia.jpg", ar: "1920/1080", title: { en: "#BailaComigo, choreography card", pt: "#BailaComigo, card da coreografia" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-fanclub.jpg", ar: "1200/628", title: { en: "#DesafioBailaComigo, social card", pt: "#DesafioBailaComigo, card social" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-desafio.jpg", ar: "1080/1920", title: { en: "#DesafioBailaComigo, stories", pt: "#DesafioBailaComigo, stories" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-boletim-desafio.jpg", ar: "1080/1080", title: { en: "Carnival bulletin: #DesafioBailaComigo", pt: "Boletim de carnaval: #DesafioBailaComigo" } },
        { brand: "Rexona", year: "2020", src: "images/agencias/ustudio-rexona-anitta-boletim-memes.jpg", ar: "1080/1080", title: { en: "Carnival bulletin: the memes", pt: "Boletim de carnaval: os memes" } },
      ],
    },
  ],
};

window.SITE.disorder = {
  "copy": {
    "symbol": {
      "en": "original symbol",
      "pt": "símbolo original"
    },
    "feed": {
      "en": "The feed",
      "pt": "O feed"
    },
    "headline": {
      "en": "Music.\nWith a point of view.",
      "pt": "Música.\nCom opinião."
    },
    "intro": {
      "en": "A place to share music, discover little oddities and tell the stories I find along the way.",
      "pt": "Um espaço para dividir músicas, descobrir doideirinhas e contar as histórias que encontro pelo caminho."
    },
    "explore": {
      "en": "Explore the archive",
      "pt": "Explora o arquivo"
    },
    "mockup": {
      "en": "Hand holding an iPhone with the interactive DISORD/AIR feed",
      "pt": "Mão segurando um iPhone com o feed interativo do DISORD/AIR"
    },
    "bio": {
      "en": "Music, culture & discoveries.",
      "pt": "Música, cultura e descobertas."
    },
    "tap": {
      "en": "TAP A POST TO EXPLORE",
      "pt": "TOQUE NUM POST PARA EXPLORAR"
    },
    "open": {
      "en": "Open post",
      "pt": "Abrir post"
    },
    "story": {
      "en": "The Daft Punk story",
      "pt": "A história do Daft Punk"
    },
    "archive": {
      "en": "Music of the day",
      "pt": "Música do dia"
    },
    "curated": {
      "en": "SELECTED POSTS / ORIGINAL ARTWORK",
      "pt": "POSTS SELECIONADOS / ARTES ORIGINAIS"
    },
    "filter": {
      "en": "Filter the archive",
      "pt": "Filtrar o arquivo"
    },
    "all": {
      "en": "All",
      "pt": "Todos"
    },
    "discoveries": {
      "en": "Discoveries",
      "pt": "Descobertas"
    },
    "voice": {
      "en": "A voice of its own",
      "pt": "Uma voz própria"
    },
    "quote": {
      "en": "“It’s not only what we say, report or convey, but how we do it.”",
      "pt": "“Não é apenas o que dizemos, noticiamos ou veiculamos, e sim, como fazemos isso.”"
    },
    "source": {
      "en": "From the original project presentation",
      "pt": "Da apresentação original do projeto"
    },
    "viewer": {
      "en": "Post viewer",
      "pt": "Leitor de posts"
    },
    "close": {
      "en": "Close",
      "pt": "Fechar"
    },
    "prev": {
      "en": "Previous",
      "pt": "Anterior"
    },
    "next": {
      "en": "Next",
      "pt": "Próximo"
    },
    "listen": {
      "en": "Find on Spotify",
      "pt": "Buscar no Spotify"
    },
    "pauseLoop": {
      "en": "Pause loop",
      "pt": "Pausar loop"
    },
    "playLoop": {
      "en": "Play loop",
      "pt": "Reproduzir loop"
    },
    "sideB": {
      "en": "02 / SIDE B",
      "pt": "02 / LADO B"
    },
    "readStory": {
      "en": "Behind the helmets.",
      "pt": "Por trás dos capacetes."
    },
    "deckIntro": {
      "en": "A bad review. A new name. Nine original pages and the review clipping that connects them. Move through the story, one sleeve at a time.",
      "pt": "Uma crítica ruim. Um novo nome. Nove páginas originais e o recorte da crítica que liga essa história. Passa por ela como quem escolhe o próximo disco."
    },
    "mix": {
      "en": "Mix transitions",
      "pt": "Misturar transições"
    },
    "readText": {
      "en": "Read the text",
      "pt": "Ler o texto"
    },
    "swipe": {
      "en": "ARROWS / SWIPE / CHOOSE A PAGE",
      "pt": "SETAS / ARRASTE / ESCOLHA UMA PÁGINA"
    },
    "page": {
      "en": "Page",
      "pt": "Página"
    },
    "fullArt": {
      "en": "Open artwork",
      "pt": "Abrir arte"
    },
    "storyCta": {
      "en": "OPEN THE FULL STORY",
      "pt": "ABRIR A HISTÓRIA COMPLETA"
    },
    "storyInvite": {
      "en": "Take the story out of the phone.",
      "pt": "Tira a história de dentro do celular."
    },
    "storyHelp": {
      "en": "Tap the Daft Punk cover on the phone, or open it here.",
      "pt": "Clica na capa do Daft Punk no celular ou abre por aqui."
    },
    "returnNote": {
      "en": "On pause. Back soon, in a different format.",
      "pt": "Em pausa. Deve voltar em breve, em outro formato."
    }
  },
  "posts": [
    {
      "src": "images/disorder/lola.jpg",
      "title": "Big Brown Eyes",
      "by": "Lola Young",
      "kind": "discovery"
    },
    {
      "src": "images/disorder/dexys.jpg",
      "title": "Come On Eileen",
      "by": "Dexys Midnight Runners",
      "kind": "discovery"
    },
    {
      "src": "images/disorder/dandy.jpg",
      "title": "The Last High",
      "by": "The Dandy Warhols",
      "kind": "discovery"
    },
    {
      "src": "images/disorder/edi-rock.jpg",
      "title": "Upperhand (Inferno Astral)",
      "by": "Edi Rock, Ian Thomassen",
      "kind": "brasil"
    },
    {
      "src": "images/disorder/soulwax.jpg",
      "title": "Let It Happen [Soulwax Remix]",
      "by": "Tame Impala & Soulwax",
      "kind": "discovery"
    },
    {
      "src": "images/disorder/vanusa.jpg",
      "title": "What To Do",
      "by": "Vanusa",
      "kind": "brasil"
    }
  ],
  "story": [
    {
      "src": "images/disorder/daft-punk/01.jpg",
      "title": "Uma crítica de merd*.",
      "label": "DAFT PUNK / 01",
      "text": "UMA CRÍTICA\u0003DE MERD*."
    },
    {
      "src": "images/disorder/daft-punk/02.jpg",
      "title": "Antes do Daft Punk",
      "label": "DAFT PUNK / 02",
      "text": "@disordair"
    },
    {
      "src": "images/disorder/daft-punk/03.jpg",
      "title": "Duophonic",
      "label": "DAFT PUNK / 03",
      "text": "@disordair"
    },
    {
      "src": "images/disorder/daft-punk/04.jpg",
      "title": "Shimmies in Super 8",
      "label": "DAFT PUNK / 04",
      "text": "@disordair"
    },
    {
      "src": "images/disorder/daft-punk/05.jpg",
      "title": "Uma crítica muda tudo",
      "label": "DAFT PUNK / 05",
      "text": "@disordair"
    },
    {
      "src": "images/disorder/daft-punk/original-review.png",
      "title": "O recorte original",
      "label": "DAFT PUNK / RECORTE ORIGINAL",
      "text": "The two Darlin’ tracks are a daft punky thrash called “Cindy So Loud” (that’s the title and the sole lyric), and a bizarre fuzz-guitar reading of The Beach Boys’",
      "clipping": true,
      "source": {
        "en": "Original review clipping · “a daft punky thrash”",
        "pt": "Recorte da crítica original · “a daft punky thrash”"
      }
    },
    {
      "src": "images/disorder/daft-punk/06.jpg",
      "title": "Nasce o duo",
      "label": "DAFT PUNK / 06",
      "text": "@disordair"
    },
    {
      "src": "images/disorder/daft-punk/07.jpg",
      "title": "The New Wave / Da Funk",
      "label": "DAFT PUNK / 07",
      "text": "@disordair"
    },
    {
      "src": "images/disorder/daft-punk/08.jpg",
      "title": "Daft Punk",
      "label": "DAFT PUNK / 08",
      "text": "Daft Punk se torna então \u0003um dos artistas de maior \u0003influência e sucesso da \u0003história da música eletrônica.\n\n@disordair"
    },
    {
      "src": "images/disorder/daft-punk/09.jpg",
      "title": "Créditos",
      "label": "DAFT PUNK / 09",
      "text": ""
    }
  ]
};

window.SITE.ramon = {
  "photos": [
    {
      "category": "PORTRAITS",
      "title": "RV Portraits retratos",
      "width": 1709,
      "height": 2560,
      "src": "images/ramon/photo-01.jpg",
      "alt": {
        "en": "Photograph by Ramón Vasconcelos",
        "pt": "Fotografia de Ramón Vasconcelos"
      }
    },
    {
      "category": "PORTRAITS",
      "title": "",
      "width": 1709,
      "height": 2560,
      "src": "images/ramon/photo-04.jpg",
      "alt": {
        "en": "Photograph by Ramón Vasconcelos",
        "pt": "Fotografia de Ramón Vasconcelos"
      }
    },
    {
      "category": "PORTRAITS",
      "title": "",
      "width": 1709,
      "height": 2560,
      "src": "images/ramon/photo-05.jpg",
      "alt": {
        "en": "Photograph by Ramón Vasconcelos",
        "pt": "Fotografia de Ramón Vasconcelos"
      }
    },
    {
      "category": "PORTRAITS",
      "title": "",
      "width": 1704,
      "height": 2560,
      "src": "images/ramon/photo-07.jpg",
      "alt": {
        "en": "Photograph by Ramón Vasconcelos",
        "pt": "Fotografia de Ramón Vasconcelos"
      }
    },
    {
      "category": "PORTRAITS",
      "title": "",
      "width": 1709,
      "height": 2560,
      "src": "images/ramon/photo-08.jpg",
      "alt": {
        "en": "Photograph by Ramón Vasconcelos",
        "pt": "Fotografia de Ramón Vasconcelos"
      }
    },
    {
      "category": "PORTRAITS",
      "title": "",
      "width": 1704,
      "height": 2560,
      "src": "images/ramon/photo-15.jpg",
      "alt": {
        "en": "Photograph by Ramón Vasconcelos",
        "pt": "Fotografia de Ramón Vasconcelos"
      }
    },
    {
      "category": "FOOD PHOTOGRAPHY",
      "title": "RV Food",
      "width": 1709,
      "height": 2560,
      "src": "images/ramon/photo-02.jpg",
      "alt": {
        "en": "Photograph by Ramón Vasconcelos",
        "pt": "Fotografia de Ramón Vasconcelos"
      }
    },
    {
      "category": "ARCHITECTURE/INTERIOR DESIGN",
      "title": "Architecture",
      "width": 717,
      "height": 1080,
      "src": "images/ramon/photo-03.jpg",
      "alt": {
        "en": "Photograph by Ramón Vasconcelos",
        "pt": "Fotografia de Ramón Vasconcelos"
      }
    },
    {
      "category": "PORTRAITS",
      "title": "",
      "width": 1709,
      "height": 2560,
      "src": "images/ramon/photo-09.jpg",
      "alt": {
        "en": "Photograph by Ramón Vasconcelos",
        "pt": "Fotografia de Ramón Vasconcelos"
      }
    }
  ],
  "boards": [
    {
      "src": "images/ramon/identity-01_black.jpg",
      "caption": "01 · black"
    },
    {
      "src": "images/ramon/identity-02_white.jpg",
      "caption": "02 · white"
    },
    {
      "src": "images/ramon/identity-03_black.jpg",
      "caption": "03 · black"
    },
    {
      "src": "images/ramon/identity-04_black.jpg",
      "caption": "04 · black"
    },
    {
      "src": "images/ramon/identity-04_white.jpg",
      "caption": "04 · white"
    },
    {
      "src": "images/ramon/identity-05.jpg",
      "caption": "05"
    },
    {
      "src": "images/ramon/identity-06.jpg",
      "caption": "06"
    },
    {
      "src": "images/ramon/identity-07.jpg",
      "caption": "07"
    },
    {
      "src": "images/ramon/identity-08.jpg",
      "caption": "08"
    },
    {
      "src": "images/ramon/identity-09.jpg",
      "caption": "09"
    },
    {
      "src": "images/ramon/identity-10.jpg",
      "caption": "10"
    }
  ],
  "assets": {
    "symbol": "images/ramon/symbol.png",
    "wordmark": "images/ramon/wordmark.png",
    "signature": "images/ramon/signature.png",
    // Felipe, Dec 27 2026 (ramon_final.pdf): the idea as an equation, the lockup system and the stationery flat lay,
    // whose stock placeholder text and screen were replaced with the real name, site and photographs
    "equation": [
      { "src": "images/ramon/eq-accent.png", "h": 364, "cap": { "en": "The accent in the name", "pt": "O acento do nome" } },
      { "src": "images/ramon/eq-camera.png", "h": 516, "cap": { "en": "The camera", "pt": "A câmera" } },
      { "src": "images/ramon/eq-mark.png", "h": 411, "cap": { "en": "One sign", "pt": "Um só sinal" } }
    ],
    "overPhoto": "images/ramon/signature-photo.jpg",
    "mockups": [
      "images/ramon/flatlay.jpg"
    ],
    // Felipe, Dec 22 2026: more elaborate scenes made in FLORA (Nano Banana 3) from the real marks and Ramón's own photos
    "scenes": [
      { "src": "images/ramon/scene-shoot-v2.jpg", "ar": "3/2", "wide": true, "cap": { "en": "On set", "pt": "No set" } },
      { "src": "images/ramon/scene-tape.jpg", "ar": "3/2", "span": 8, "cap": { "en": "Gaffer tape, grey card and light meter", "pt": "Fita gaffer, cartão cinza e fotômetro" } },
      { "src": "images/ramon/scene-boxes.jpg", "ar": "4/5", "span": 4, "cap": { "en": "Apple boxes", "pt": "Apple boxes" } },
      { "src": "images/ramon/scene-studio.jpg", "ar": "3/2", "wide": true, "cap": { "en": "Studio wall", "pt": "Parede do estúdio" } },
      { "src": "images/ramon/scene-prints-v2.jpg", "ar": "3/2", "span": 8, "cap": { "en": "Stamp on the back of the prints", "pt": "Carimbo no verso das fotos" } },
      { "src": "images/ramon/scene-phone.jpg", "ar": "4/5", "span": 4, "cap": { "en": "Portfolio on the phone", "pt": "Portfólio no celular" } },
      { "src": "images/ramon/scene-tether.jpg", "ar": "3/2", "span": 6, "cap": { "en": "Tethered shoot", "pt": "Ensaio com a foto direto no notebook" } },
      { "src": "images/ramon/scene-laptop.jpg", "ar": "3/2", "span": 6, "cap": { "en": "Portfolio website", "pt": "Site do portfólio" } }
    ]
  },
  "copy": {
    "boardsLabel": { "en": "Boards", "pt": "Pranchas" },
    "boardsHint": { "en": "boards · select any image to enlarge", "pt": "pranchas · clica em qualquer imagem pra ampliar" },
    "openBoards": { "en": "See the boards", "pt": "Ver as pranchas" },
    "viewBoard": { "en": "Enlarge", "pt": "Ampliar" },
    "openHint": { "en": "Select a photo to enlarge", "pt": "Clica na foto pra ampliar" },
    "photoInvite": { "en": "Select any photograph to see it up close, browse the sequence or visit Ramón’s portfolio.", "pt": "Clica em qualquer fotografia pra ver de perto, navegar pela sequência ou visitar o portfólio do Ramón." },
    "visitShort": { "en": "Ramón’s website", "pt": "Site do Ramón" },
    "nav": {
      "en": "Explore the case",
      "pt": "Explora o case"
    },
    "idea": {
      "en": "The idea",
      "pt": "A ideia"
    },
    "system": {
      "en": "The identity",
      "pt": "A identidade"
    },
    "photography": {
      "en": "Photography",
      "pt": "Fotografia"
    },
    "applications": {
      "en": "Applications",
      "pt": "Aplicações"
    },
    "ideaHead": {
      "en": "The name becomes a *camera*.",
      "pt": "O nome vira *câmera*."
    },
    "ideaText": {"en": "It starts with the accent in Ramón. It lies flat, turns into a bar and becomes the shutter button. The O becomes the lens. One letter holds the name, the click and the camera, and it can stand on its own.", "pt": "Tudo começa no acento de Ramón. Ele deita, vira uma barra e passa a ser o disparador. O O vira a lente. Uma letra só junta o nome, o clique e a câmera, e consegue viver sozinha."},
    "accent": {"en": "Bar · the shutter button", "pt": "Barra · o disparador"},
    "click": {
      "en": "Click",
      "pt": "Clica"
    },
    "lens": {"en": "Circle · the lens", "pt": "Círculo · a lente"},
    "invert": {
      "en": "Switch black / white",
      "pt": "Alternar preto / branco"
    },
    "systemHead": {
      "en": "Black. White. *Ramón*.",
      "pt": "Preto. Branco. *Ramón*."
    },
    "systemText": {"en": "One sign, several compositions: the name alone, the symbol alone, the name in a line with Vasconcelos Photography, the symbol beside it, the symbol over the name and inside a black block. All in black and white, so the photographs keep the color.", "pt": "Um sinal, várias composições: o nome sozinho, o símbolo sozinho, o nome em linha com Vasconcelos Photography, o símbolo ao lado, o símbolo sobre o nome e dentro de um bloco preto. Tudo em preto e branco, para a cor ficar com as fotografias."},
    "line": { "en": "Name in a line", "pt": "Nome em linha" },
    "markName": { "en": "Symbol and name", "pt": "Símbolo e assinatura" },
    "vertical": { "en": "Vertical", "pt": "Vertical" },
    "plate": { "en": "Black block", "pt": "Bloco preto" },
    "overPhoto": { "en": "Signature over a photograph", "pt": "Assinatura sobre a fotografia" },
    "wordmark": {
      "en": "Wordmark",
      "pt": "Logotipo"
    },
    "symbol": {
      "en": "Camera symbol",
      "pt": "Símbolo da câmera"
    },
    "signature": {
      "en": "Full signature",
      "pt": "Assinatura completa"
    },
    "photoHead": {
      "en": "The photographs bring the *color*.",
      "pt": "A cor vem das *fotografias*."
    },
    "photoText": {
      "en": "His portraits, food and architecture photographs bring the color. A quick sequence puts the quiet signature beside the range of his work.",
      "pt": "Retratos, gastronomia e arquitetura trazem a cor. Uma sequência rápida coloca a assinatura discreta ao lado da variedade do trabalho dele."
    },
    "phone": {
      "en": "Mobile portfolio · layout study",
      "pt": "Portfólio mobile · estudo de layout"
    },
    "photoCredit": {
      "en": "Photographs: Ramón Vasconcelos · from his portfolio",
      "pt": "Fotografias: Ramón Vasconcelos · do seu portfólio"
    },
    "sequence": {
      "en": "Color in motion",
      "pt": "Cor em movimento"
    },
    "viewPhoto": {
      "en": "View photograph",
      "pt": "Ver fotografia"
    },
    "pause": {
      "en": "Pause sequence",
      "pt": "Pausar sequência"
    },
    "play": {
      "en": "Play sequence",
      "pt": "Reproduzir sequência"
    },
    "visit": {
      "en": "Explore Ramón’s photography",
      "pt": "Explora a fotografia do Ramón"
    },
    "appHead": {
      "en": "The identity on *paper*.",
      "pt": "A identidade no *papel*."
    },
    "appText": {"en": "The identity moves onto the stationery: poster tube, letterhead, folder, business cards, envelope, disc, buttons and the portfolio on the phone. The symbol signs almost everything on its own. Then it leaves the desk for the set, the studio wall, the back of each print and the screens.", "pt": "A identidade vai para a papelaria: tubo para pôsteres, papel timbrado, pasta, cartões, envelope, disco, botons e o portfólio no celular. O símbolo assina quase tudo sozinho. Depois sai da mesa para o set, a parede do estúdio, o verso de cada foto e as telas."},
    "mockupNote": {"en": "Studio scenes made with FLORA", "pt": "Cenas de estúdio feitas com FLORA"},
    "paper": {"en": "Stationery set", "pt": "Conjunto de papelaria"},
    "cards": {
      "en": "Cards & envelope",
      "pt": "Cartões & envelope"
    },
    "folio": {
      "en": "Photographic print folio",
      "pt": "Pasta para fotografias"
    },
    "originals": {
      "en": "Original identity *boards*",
      "pt": "*Pranchas* originais da identidade"
    },
    "originalNote": {
      "en": "2018 source artwork · 2× upscaled in FLORA",
      "pt": "Artes originais de 2018 · ampliadas 2× no FLORA"
    },
    "close": {
      "en": "Close",
      "pt": "Fechar"
    },
    "next": {
      "en": "Next",
      "pt": "Próxima"
    },
    "prev": {
      "en": "Previous",
      "pt": "Anterior"
    }
  }
};

window.SITE.carbono = {
  "boards": [
    {
      "src": "images/carbono/clean-03.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Reoxigenar · typographic rhythm",
        "pt": "Reoxigenar · ritmo tipográfico"
      }
    },
    {
      "src": "images/carbono/clean-04.jpg",
      "ar": "16/9",
      "caption": {
        "en": "The concept: renewal and new energy",
        "pt": "O conceito: renovação e novo ânimo"
      }
    },
    {
      "src": "images/carbono/clean-05.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Shall we open the window?",
        "pt": "Vamos abrir a janela?"
      }
    },
    {
      "src": "images/carbono/clean-02.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Carbono Box · negative mark",
        "pt": "Carbono Box · marca negativa"
      }
    },
    {
      "src": "images/carbono/clean-06.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Vertical opening",
        "pt": "Abertura vertical"
      }
    },
    {
      "src": "images/carbono/clean-07.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Motion study · the first window opens",
        "pt": "Estudo de movimento · a primeira janela se abre"
      }
    },
    {
      "src": "images/carbono/clean-08.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Horizontal opening",
        "pt": "Abertura horizontal"
      }
    },
    {
      "src": "images/carbono/clean-09.jpg",
      "ar": "16/9",
      "caption": {
        "en": "The frame meets typography",
        "pt": "A moldura encontra a tipografia"
      }
    },
    {
      "src": "images/carbono/clean-10.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Color studies",
        "pt": "Estudos de cor"
      }
    },
    {
      "src": "images/carbono/clean-11.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Earthy color palette",
        "pt": "Paleta de tons terrosos"
      }
    },
    {
      "src": "images/carbono/clean-12.jpg",
      "ar": "16/9",
      "caption": {
        "en": "A palette drawn from the product",
        "pt": "Uma paleta que vem do produto"
      }
    },
    {
      "src": "images/carbono/clean-14-new.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Instagram · communication direction",
        "pt": "Instagram · direção da comunicação"
      }
    },
    {
      "src": "images/carbono/clean-15.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Feed 01 · before and after",
        "pt": "Feed 01 · antes e depois"
      }
    },
    {
      "src": "images/carbono/clean-16.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Feed 01 · paired posts",
        "pt": "Feed 01 · posts casados"
      }
    },
    {
      "src": "images/carbono/clean-21.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Feed 02 · before and after",
        "pt": "Feed 02 · antes e depois"
      }
    },
    {
      "src": "images/carbono/clean-22.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Feed 02 · grid and paired posts",
        "pt": "Feed 02 · grid e posts casados"
      }
    },
    {
      "src": "images/carbono/clean-23.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Product and invitation across three posts",
        "pt": "Produto e convite em três posts"
      }
    },
    {
      "src": "images/carbono/clean-18.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Plus sign · transition study",
        "pt": "Sinal de mais · estudo de transição"
      }
    },
    {
      "src": "images/carbono/clean-19.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Opening a new space",
        "pt": "Abrindo um novo espaço"
      }
    },
    {
      "src": "images/carbono/carousel-clean.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Carousel · original artwork",
        "pt": "Carrossel · arte original"
      }
    },
    {
      "src": "images/carbono/clean-24.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Quebra Tudo · campaign line",
        "pt": "Quebra Tudo · chamada da campanha"
      }
    },
    {
      "src": "images/carbono/clean-25.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Promotional identity · main composition",
        "pt": "Identidade promocional · composição principal"
      }
    },
    {
      "src": "images/carbono/clean-29.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Logo variations and promotional tags",
        "pt": "Variações de marca e tags promocionais"
      }
    },
    {
      "src": "images/carbono/clean-26.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Type in motion · composition studies",
        "pt": "Tipografia em movimento · estudos de composição"
      }
    },
    {
      "src": "images/carbono/clean-27.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Type and product · layout variations",
        "pt": "Tipografia e produto · variações de layout"
      }
    },
    {
      "src": "images/carbono/clean-28.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Type, color and product",
        "pt": "Tipografia, cor e produto"
      }
    },
    {
      "src": "images/carbono/clean-17.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Quebra Tudo · paired posts",
        "pt": "Quebra Tudo · posts casados"
      }
    },
    {
      "src": "images/carbono/clean-30.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Post sequence · typographic states",
        "pt": "Sequência de posts · estados da tipografia"
      }
    },
    {
      "src": "images/carbono/clean-31.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Quebra Tudo · reel storyboard",
        "pt": "Quebra Tudo · storyboard do reel"
      }
    }
  ],
  "assets": {
    "wordmark": "images/carbono/wordmark.svg",
    "symbol": "images/carbono/symbol.svg",
    "sofa": "images/carbono/sofa.png",
    "promo": "images/carbono/quebra-tudo.svg",
    "feeds": [
      "images/carbono/feed-before.jpg",
      "images/carbono/feed-after.jpg",
      "images/carbono/feed-02n.jpg"
    ],
    "carousel": "images/carbono/carousel-clean.jpg",
    "reel": "images/carbono/qt-reel.mp4",
    "webm": "images/carbono/qt-reel.webm",
    "poster": "images/carbono/qt-reel-poster.jpg"
  },
  "palette": [
    "#39452d",
    "#9d582a",
    "#ca9d50",
    "#b39a6d",
    "#e9d9bd",
    "#59432c",
    "#7b7150",
    "#a59a70",
    "#aaa491",
    "#d1c9bb"
  ],
  "copy": {
    "eyebrow": {
      "en": "Social & promotion / 2025",
      "pt": "Social & promoção / 2025"
    },
    "hero": {
      "en": "Shall we\nopen the\nwindow?",
      "pt": "Vamos\nabrir a\njanela?"
    },
    "heroNote": {
      "en": "A new breath for Carbono.",
      "pt": "Um novo respiro para a Carbono."
    },
    "idea": {
      "en": "Reoxigenar",
      "pt": "Reoxigenar"
    },
    "system": {
      "en": "The system",
      "pt": "O sistema"
    },
    "social": {
      "en": "Social",
      "pt": "Social"
    },
    "promo": {
      "en": "Quebra Tudo",
      "pt": "Quebra Tudo"
    },
    "nav": {
      "en": "Explore Carbono",
      "pt": "Explora a Carbono"
    },
    "ideaHead": {
      "en": "Rescue. Revitalize.\nGive new meaning.",
      "pt": "Resgatar. Revitalizar.\nRessignificar."
    },
    "ideaText": {
      "en": "“Reoxigenar” is the starting point: bring Carbono’s own character back into its communication. The window opens. Typography echoes. There is room for what comes next.",
      "pt": "“Reoxigenar” é o ponto de partida: trazer a cara da Carbono de volta à comunicação. A janela se abre. A tipografia se repete. Tem espaço para o que vem a seguir."
    },
    "systemHead": {
      "en": "One corner.\nA whole system.",
      "pt": "Um canto.\nUm sistema inteiro."
    },
    "systemText": {
      "en": "The cut corner of the Carbono Box becomes a frame, a color field and an invitation. Earthy colors connect the graphics to the furniture. Try the palette.",
      "pt": "O canto cortado do Carbono Box vira moldura, campo de cor e convite. Os tons terrosos aproximam o grafismo do mobiliário. Experimenta a paleta."
    },
    "palette": {
      "en": "Change the background color",
      "pt": "Mudar a cor de fundo"
    },
    "paletteStudy": {
      "en": "Color study · original product image",
      "pt": "Estudo de cor · imagem original do produto"
    },
    "socialHead": {
      "en": "A grid with\nroom to breathe.",
      "pt": "Um grid com\nespaço para respirar."
    },
    "socialText": {
      "en": "Products, people and typography share the same language. Change the view to compare the original feed and the two visual directions.",
      "pt": "Produtos, pessoas e tipografia passam a falar a mesma língua. Alterna a visualização para comparar o feed original e os dois caminhos visuais."
    },
    "before": {
      "en": "Before",
      "pt": "Antes"
    },
    "after1": {
      "en": "After / 01",
      "pt": "Depois / 01"
    },
    "after2": {
      "en": "After / 02",
      "pt": "Depois / 02"
    },
    "connected": {
      "en": "One image.\nMore than one post.",
      "pt": "Uma imagem.\nMais de um post."
    },
    "connectedText": {
      "en": "The furniture continues from one tile to the next. Graphic elements make the connection; the product keeps the leading role.",
      "pt": "O móvel continua de um quadro para o outro. Os elementos gráficos fazem a conexão; o produto segue como protagonista."
    },
    "carouselHead": {
      "en": "Beyond\nthe frame.",
      "pt": "Além da\nmoldura."
    },
    "carouselText": {
      "en": "The plus sign opens into corners. A new space appears. The carousel takes the product beyond the phone.",
      "pt": "O sinal de mais se abre em cantos. Um novo espaço aparece. O carrossel leva o produto para além do celular."
    },
    "carousel": {
      "en": "Carousel · original artwork",
      "pt": "Carrossel · arte original"
    },
    "promoHead": {
      "en": "Break the type.\nKeep the identity.",
      "pt": "Desmontar a tipografia.\nManter a identidade."
    },
    "promoText": {
      "en": "“Quebra Tudo” turns the promotional line into a graphic identity. Letters, rules and the asterisk break apart and come together in posts, tags and the original reel.",
      "pt": "“Quebra Tudo” transforma a chamada promocional em identidade gráfica. Letras, fios e asterisco se desmontam e se reorganizam em posts, tags e no reel original."
    },
    "reel": {
      "en": "Original promotional reel",
      "pt": "Reel promocional original"
    },
    "play": {
      "en": "Play",
      "pt": "Reproduzir"
    },
    "pause": {
      "en": "Pause",
      "pt": "Pausar"
    },
    "sound": {
      "en": "Sound on",
      "pt": "Ativar som"
    },
    "fullscreen": {
      "en": "Full screen",
      "pt": "Tela cheia"
    },
    "originals": {
      "en": "Explore the original boards",
      "pt": "Explora as pranchas originais"
    },
    "originalNote": {
      "en": "Concept, color, feeds, transitions and promotion.",
      "pt": "Conceito, cor, feeds, transições e promoção."
    },
    "view": {
      "en": "View artwork",
      "pt": "Ver peça"
    },
    "close": {
      "en": "Close",
      "pt": "Fechar"
    },
    "prev": {
      "en": "Previous",
      "pt": "Anterior"
    },
    "next": {
      "en": "Next",
      "pt": "Próxima"
    }
  }
};

// Image descriptions for screen readers and search (alt text), by file (Felipe, Dec 5 2026: "resolva como fizer mais sentido"
// for the 96 suggestions of Nov 1 2026). Images without an entry use their caption, else the project title.
window.SITE.alts = {
  "images/ramon/cover-bubble-hd.jpg": { en: "Portrait of a woman with short platinum hair blowing a pink bubble gum bubble against a pink backdrop", pt: "Retrato de uma mulher de cabelo platinado curto fazendo uma bola de chiclete rosa contra um fundo rosa" },
  "images/anti/skeletons.jpg": { en: "Four skeletons in streetwear with neon accessories pose on a stage with a lime-green backdrop", pt: "Quatro esqueletos com roupas streetwear e acessórios em neon posam num palco com fundo verde-limão" },
  "images/anti/poster-skeleton.jpg": { en: "Black poster with a skeleton in a suit and the line “Não espere uma vida para receber” in lime green", pt: "Pôster preto com um esqueleto de terno e a frase “Não espere uma vida para receber” em verde-limão" },
  "images/anti/poster-anti.jpg": { en: "Black poster reading “Receba antes, seja ANTI” in lime green, with the brand symbol", pt: "Pôster preto com “Receba antes, seja ANTI” em verde-limão e o símbolo da marca" },
  "images/anti/street-wall-night.jpg": { en: "A street wall at night covered in ANTI campaign posters in lime green and red", pt: "Muro de rua à noite coberto de lambe-lambes da campanha ANTI em verde-limão e vermelho" },
  "images/globo/cover.jpg": { en: "Soft gradient in pink, turquoise and blue, the colors of the new Globo brand", pt: "Degradê suave em rosa, turquesa e azul, as cores da nova marca Globo" },
  "images/globo/a-seguir-04.jpg": { en: "“Up next” screen for Jornal Nacional, the anchors at the desk under a blue gradient", pt: "Tela “A seguir” do Jornal Nacional com os apresentadores na bancada sob um degradê azul" },
  "images/globo/a-seguir-10.jpg": { en: "“Up next” screen for Velho Chico: a man in a leather hat under an orange and pink gradient", pt: "Tela “A seguir” de Velho Chico: um homem de chapéu de couro sob um degradê laranja e rosa" },
  "images/globo/a-seguir-16.jpg": { en: "“Up next” screen for Brasileirão: two commentators in the booth under a yellow and green gradient", pt: "Tela “A seguir” do Brasileirão: dois comentaristas na cabine sob um degradê amarelo e verde" },
  "images/globo/a-seguir-18.jpg": { en: "The Brasileirão booth scene framed inside the Globo circle", pt: "A cena da cabine do Brasileirão recortada dentro do círculo da Globo" },
  "images/globo/a-seguir-20.jpg": { en: "The Globo circle, small, in an orange and pink gradient on a light gray ground", pt: "O círculo da Globo, pequeno, com degradê laranja e rosa, sobre fundo cinza-claro" },
  "images/globo/a-seguir-22.jpg": { en: "Three circles with the day's line-up: Jornal Nacional, Velho Chico and Brasileirão, with times", pt: "Três círculos com a programação do dia: Jornal Nacional, Velho Chico e Brasileirão, com horários" },
  "images/globo/chamada-hoje-na-globo.jpg": { en: "The “Hoje na Globo” title in thin letters on a light gray ground", pt: "A assinatura “Hoje na Globo” em letras finas sobre fundo cinza-claro" },
  "images/globo/chamada-pilulas.jpg": { en: "“Hoje na Globo” promo with three colored pills, one per show and time", pt: "Chamada “Hoje na Globo” com três pílulas coloridas, uma para cada programa e horário" },
  "images/globo/chamada-grade.jpg": { en: "Grid of three gradient bands: Jornal Nacional, Velho Chico and Brasileirão", pt: "Grade com três faixas em degradê: Jornal Nacional, Velho Chico e Brasileirão" },
  "images/globo/chamada-jornal-nacional.jpg": { en: "Jornal Nacional promo: the studio with a camera in the foreground and the “Hoje” tag", pt: "Chamada do Jornal Nacional: estúdio com câmera em primeiro plano e o selo “Hoje”" },
  "images/globo/chamada-velho-chico.jpg": { en: "Velho Chico promo: portrait of the character in a hat with the “Hoje” tag and time", pt: "Chamada de Velho Chico: retrato do personagem de chapéu com o selo “Hoje” e o horário" },
  "images/globo/chamada-brasileirao.jpg": { en: "Brasileirão promo: the commentators in the stadium booth with the “Hoje” tag", pt: "Chamada do Brasileirão: os comentaristas na cabine do estádio com o selo “Hoje”" },
  "images/scriva/cover.jpg": { en: "The SCRV.ag logo in gray with the black asterisk on a red ground", pt: "Logo SCRV.ag em cinza com o asterisco preto sobre fundo vermelho" },
  "images/scriva/billboard-logo.jpg": { en: "A red billboard with the SCRV.ag logo at large scale", pt: "Outdoor vermelho com o logo SCRV.ag em grande escala" },
  "images/scriva/flag.jpg": { en: "A red flag with the SCRV logo hanging on the facade of an old building", pt: "Bandeira vermelha com o logo SCRV pendurada na fachada de um prédio antigo" },
  "images/scriva/bag.jpg": { en: "A hand holding a kraft bag with the red SCRV asterisk", pt: "Mão segurando uma sacola kraft com o asterisco vermelho da SCRV" },
  "images/scriva/process.jpg": { en: "Photoshop screen with studies of the SCRV logo and asterisk in red and black", pt: "Tela do Photoshop com estudos do logo e do asterisco SCRV em vermelho e preto" },
  "images/top50/van-scene.jpg": { en: "Vertical still: a tradesman beside the wrapped van at dusk", pt: "Still vertical: um profissional ao lado da van envelopada, ao entardecer" },
  "images/top50/van-worker.jpg": { en: "Vertical still: the tradesman opens the van's rear doors", pt: "Still vertical: o profissional abre as portas traseiras da van" },
  "images/top50/van-branding.jpg": { en: "Vertical still: the van's rear doors with the badge and trade icons", pt: "Still vertical: as portas traseiras da van com o selo e os ícones de ofícios" },
  "images/xp/stadium.jpg": { en: "Black and white stadium with “Investidora oficial do esporte brasileiro”, “patrocinadora” struck out, and the XP logo", pt: "Estádio em preto e branco com “Investidora oficial do esporte brasileiro”, “patrocinadora” riscado, e o logo XP" },
  "images/xp/design-01.jpg": { en: "A swimmer in black and white cutting through water among gold particles", pt: "Nadador em preto e branco cortando a água entre partículas douradas" },
  "images/xp/design-02.jpg": { en: "A swimmer in cap and goggles, in profile, with gold particles and the XP copy", pt: "Nadador de touca e óculos, de perfil, com partículas douradas e o texto da XP" },
  "images/xp/design-03.jpg": { en: "A judoka in a gi in fighting stance, with gold particles and the XP copy", pt: "Judoca de quimono em posição de luta, com partículas douradas e o texto da XP" },
  "images/xp/volei-02.jpg": { en: "Volleyball piece: a player celebrating, with “Investidora oficial do esporte brasileiro” in yellow and white", pt: "Peça de vôlei: jogador comemorando, com “Investidora oficial do esporte brasileiro” em amarelo e branco" },
  "images/xp/volei-03.jpg": { en: "A variation of the volleyball piece with the big headline on top and the XP logo", pt: "Variação da peça de vôlei com o título grande no alto e o logo XP" },
  "images/xp/volei-04.jpg": { en: "Volleyball piece: “Se transforma um jogador de vôlei na voz da comunidade LGBTQIA+ no esporte, a XP investe”", pt: "Peça de vôlei: “Se transforma um jogador de vôlei na voz da comunidade LGBTQIA+ no esporte, a XP investe”" },
  "images/cinema-especial/cover.jpg": { en: "The Cinema Especial logo in silver on a dark textured ground", pt: "Logo Cinema Especial em prata sobre fundo escuro texturizado" },
  "images/cinema-especial/logo-final-dark.jpg": { en: "The Cinema Especial logo in white on black", pt: "Logo Cinema Especial em branco sobre preto" },
  "images/popstar/neon.jpg": { en: "The PopStar logo in neon with a star, in purple, pink and blue, with confetti", pt: "Logo PopStar em neon com estrela, em roxo, rosa e azul, com confetes" },
  "images/tela-quente/render-branco.jpg": { en: "The Tela Quente logo in white 3D with its rainbow stripes", pt: "Logo Tela Quente em 3D branco com as faixas coloridas do arco-íris" },
  "images/corehi/tote.jpg": { en: "A person in black carrying a red tote bag with the CoreHi symbol", pt: "Uma pessoa de preto carregando uma ecobag vermelha com o símbolo do CoreHi" },
  "images/corehi/window-manifesto.jpg": { en: "A shop window with the manifesto “Our brand is born at the core of human creativity”, “core of human” circled in red", pt: "Vitrine com o manifesto “Our brand is born at the core of human creativity”, com “core of human” circulado em vermelho" },
  "images/warriors/key-visual.jpg": { en: "Key visual: players in Argentina and Brazil shirts fight for the ball on a soaked pitch, in the rain", pt: "Key visual: jogadores com camisas da Argentina e do Brasil disputam a bola num gramado encharcado, sob a chuva" },
  "images/warriors/portrait-01.jpg": { en: "Portrait of a player in Argentina's striped shirt, wet with rain, under floodlights", pt: "Retrato de um jogador com a camisa listrada da Argentina, molhado de chuva, sob os refletores" },
  "images/warriors/portrait-02.jpg": { en: "Portrait of a player in a white shirt, wet with rain, under floodlights", pt: "Retrato de um jogador de camisa branca, molhado de chuva, sob os refletores" },
  "images/warriors/frame-01.jpg": { en: "Film frame: a player runs with the ball on the wet stadium pitch", pt: "Quadro do filme: jogador conduz a bola no gramado molhado do estádio" },
  "images/warriors/frame-02.jpg": { en: "Film frame: a player strikes the ball, spraying water from the pitch", pt: "Quadro do filme: jogador chuta a bola, levantando água do gramado" },
  "images/dj-shadow/poster-bw.jpg": { en: "The DJ Shadow poster in black and white: a halftone silhouette with open hands and a black circle with the name", pt: "Pôster do DJ Shadow em preto e branco: uma silhueta em retícula com as mãos espalmadas e um círculo preto com o nome" },
  "images/dj-shadow/version-black.jpg": { en: "Negative version: a pale silhouette on black with a white circle", pt: "Versão em negativo: silhueta clara sobre fundo preto e círculo branco" },
  "images/dj-shadow/detail-x-hd.jpg": { en: "Detail: the halftone hand and the circle reading “apresenta DJ Shadow”", pt: "Detalhe: a mão em retícula e o círculo com “apresenta DJ Shadow”" },
  "images/dj-shadow/detail-x2-hd.jpg": { en: "Detail: the line-up and the date 19.10.2012 in serif type", pt: "Detalhe: a lista de atrações e a data 19.10.2012 em letras serifadas" },
  "images/dj-shadow/detail-z-hd.jpg": { en: "Detail: the footer with “10 anos de Chocolate” and ticket information", pt: "Detalhe: o rodapé com “10 anos de Chocolate” e as informações de ingresso" },
  "images/dirty-projectors/cover-signed.jpg": { en: "The signed Dirty Projectors poster, framed on a white wall beside another print", pt: "O pôster do Dirty Projectors autografado, emoldurado numa parede branca ao lado de outro quadro" },
  "images/dirty-projectors/poster.jpg": { en: "The Dirty Projectors poster: two faces, one blue and one red, with a tear, and the band name stacked", pt: "Pôster do Dirty Projectors: dois rostos, um azul e um vermelho, com uma lágrima, e o nome da banda empilhado" },
  "images/dirty-projectors/type-02.jpg": { en: "Lettering study: “Dirty Projectors” in red with “Dorgas, São Paulo 30.11.12” in blue", pt: "Estudo de lettering: “Dirty Projectors” em vermelho com “Dorgas, São Paulo 30.11.12” em azul" },
  "images/dirty-projectors/type-01.jpg": { en: "Lettering study: “Dirty Projectors” in blue with red details", pt: "Estudo de lettering: “Dirty Projectors” em azul com detalhes em vermelho" },
  "images/dirty-projectors/tshirt-01.jpg": { en: "Lettering study with “Cinejoia” at the bottom, in red and blue", pt: "Estudo de lettering com “Cinejoia” na base, em vermelho e azul" },
  "images/dirty-projectors/print-01.jpg": { en: "Printed copies of the poster spread on a table", pt: "Cópias impressas do pôster espalhadas sobre uma mesa" },
  "images/dirty-projectors/print-02.jpg": { en: "Copies of the poster stacked, seen at an angle", pt: "Cópias do pôster empilhadas, vistas em ângulo" },
  "images/dirty-projectors/print-detail.jpg": { en: "Print detail: the eye and the flat red, blue and cream colors", pt: "Detalhe da impressão: o olho e as cores chapadas em vermelho, azul e creme" },
  "images/globoplay/vinheta-poster.jpg": { en: "The Globoplay logo: “Globo” in gray and the circle with a gradient play button", pt: "Logo Globoplay: “Globo” em cinza e o círculo com o play em degradê" },
  "images/explosions-in-the-sky/cover-night.jpg": { en: "The Explosions in the Sky band logo in white script on a starry sky", pt: "O logo da banda Explosions in the Sky em letra cursiva branca sobre um céu estrelado" },
  "images/explosions-in-the-sky/print-01.jpg": { en: "Printed copies of the poster: pink buildings like lit windows and the band logo", pt: "Cópias impressas do pôster: prédios em rosa como janelas acesas e o logo da banda" },
  "images/explosions-in-the-sky/print-03.jpg": { en: "A stack of poster copies on cardboard", pt: "Pilha de cópias do pôster sobre papelão" },
  "images/explosions-in-the-sky/print-02.jpg": { en: "Print detail: the pink city, the band logo and the show dates", pt: "Detalhe da impressão: a cidade em rosa, o logo da banda e as datas do show" },
  "images/two-door/poster.jpg": { en: "The Two Door Cinema Club and Jimmy Eat World poster: pink dripping letters over a yellow sun, a face hidden behind its hands, palm trees, and Jimmy Eat World in dripping orange letters", pt: "Pôster do Two Door Cinema Club e Jimmy Eat World: letras rosa escorrendo sobre um sol amarelo, um rosto escondido atrás das mãos, coqueiros e Jimmy Eat World em letras laranja escorrendo" },
  "images/two-door/print-table-hd.jpg": { en: "Printed copies of the poster spread on a table at the venue", pt: "Cópias impressas do pôster espalhadas numa mesa na casa de show" },
  "images/two-door/print-stack-hd.jpg": { en: "Stacks of the printed poster on a red table at the venue", pt: "Pilhas do pôster impresso numa mesa vermelha na casa de show" },
  "images/two-door/lettering.jpg": { en: "Lettering study: Two Door Cinema Club in glossy pink dripping letters over a yellow sun with birds", pt: "Estudo de lettering: Two Door Cinema Club em letras rosa brilhantes escorrendo sobre um sol amarelo com pássaros" },
  "images/two-door/detail-lettering.jpg": { en: "Detail of the pink lettering, drips running off every letter", pt: "Detalhe do lettering rosa, com gotas escorrendo de cada letra" },
  "images/two-door/detail-face.jpg": { en: "Detail of the illustration: hands over the eyes, pink drips, the nose and an open mouth with pink lips", pt: "Detalhe da ilustração: mãos sobre os olhos, gotas rosa, o nariz e a boca aberta de lábios rosa" },
  "images/two-door/signed-hd.jpg": { en: "Three members of Two Door Cinema Club holding signed copies of the poster", pt: "Três integrantes do Two Door Cinema Club segurando cópias autografadas do pôster" },
  "images/two-door/fans-hd.jpg": { en: "Two fans outside the venue at night holding the poster", pt: "Duas fãs na porta da casa de show, à noite, segurando o pôster" },
  "images/two-door/show-tdcc.jpg": { en: "Two Door Cinema Club on stage, the singer with a red guitar and the drummer behind", pt: "Two Door Cinema Club no palco, o vocalista com uma guitarra vermelha e o baterista atrás" },
  "images/two-door/show-jew.jpg": { en: "Jimmy Eat World's singer playing guitar under blue light", pt: "O vocalista do Jimmy Eat World tocando guitarra sob luz azul" },
};
