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
  tagline: {
    en: "Multidisciplinary designer, art director, creative mind, hyperfocused ADHD brain, dad of a 7-year-old princess, music freak, amateur photographer, and whatever comes next.",
    pt: "Designer multidisciplinar, diretor de arte, criativo hiperfocado (valeu, TDAH), pai de uma princesa de 7 anos, viciado em música, fotógrafo amador e o que mais vier.", es: "Diseñador multidisciplinario, director de arte, creativo hiperenfocado (gracias, TDAH), papá de una princesa de 7 años, fanático de la música, fotógrafo aficionado y lo que venga.",
  },
  subline: {
    en: ["Branding & Identity, Advertising, Digital, Social, Vibe Coding and AI Workflows"],
    pt: ["Branding & identidade, publicidade, digital, social, vibe coding e workflows com IA"], es: ["Branding & identidad, publicidad, digital, social, vibe coding y workflows con IA"],
  },
  // Intro loader: lines of words, left-aligned; each word cuts on in turn (a word starting with * shows in blue).
  // loaderBig ends on one huge line that then bursts toward the viewer and reveals the site (Felipe, Oct 27 2026).
  // English only, in both languages (Felipe).
  loader: [["Daft", "Punk", "is", "playing"], ["at", "my", "house,"]],
  loaderBig: "My house",
  // Suggested music (Felipe, Oct 27 2026): a small Spotify player behind "Soundtrack" in the top-right corner (was "♪ Music" until Oct 29 2026).
  // Each project sets track: { id (Spotify track id, from open.spotify.com/track/<id>), name, by }; the home plays homeTrack.
  // false: "Falta" placeholders ("?" meta, todo boxes, empty chapters) stay off the site; true brings them back
  showMissing: false,
  homeTrack: { id: "73mlvsfJM2qwlDUJxeaatI", name: "Daft Punk Is Playing at My House", by: "LCD Soundsystem" },
  // Services follow the tagline/subline and the kinds of work shown (Oct 27 2026 review)
  services: {
    en: ["Branding & identity", "Campaigns & advertising", "Art direction", "Video, Content & TV", "Digital & social", "Vibe coding & AI workflows"],
    pt: ["Branding & identidade", "Campanhas & publicidade", "Direção de arte", "Video, Content & TV", "Digital & social", "Vibe coding & workflows com IA"], es: ["Branding & identidad", "Campañas & publicidad", "Dirección de arte", "Video, Content & TV", "Digital & social", "Vibe coding & workflows con IA"],
  },

  // About, run as film end credits (content from LinkedIn).
  // Each block: { head, rows }. A row is { role, name, years, url } (name, role, years on one ruled line) or a single
  // value; `flow: true` runs single values as one line of text. `placeholder: true` marks unfinished blocks.
  about: {
    intro: {
      en: "I build brands, design systems and creative operations that scale. Multidisciplinary designer and Adobe Insider, with over 20 years leading branding, design and creative work across Latin America, Europe and North America. Today I design B2B Tech/SaaS campaigns and build AI-powered workflows with Claude, Flora and Higgsfield to speed up ideation and production.",
      pt: "Crio marcas, sistemas de design e operações criativas que crescem junto com a empresa. Designer multidisciplinar e Adobe Insider, há mais de 20 anos lidero branding, design e criação na América Latina, na Europa e na América do Norte. Hoje desenho campanhas B2B de Tech/SaaS e monto workflows com IA usando Claude, Flora e Higgsfield pra acelerar a ideação e a produção.", es: "Creo marcas, sistemas de diseño y operaciones creativas que crecen junto con la empresa. Diseñador multidisciplinario y Adobe Insider, hace más de 20 años que lidero branding, diseño y creación en América Latina, Europa y Norteamérica. Hoy diseño campañas B2B de Tech/SaaS y armo workflows con IA usando Claude, Flora y Higgsfield para acelerar la ideación y la producción.",
    },
    credits: [
      { head: { en: "Experience", pt: "Experiência", es: "Experiencia" }, rows: [
        { role: "Senior Visual Designer", name: "Housecall Pro", years: { en: "2026 — now", pt: "2026 — hoje", es: "2026 — hoy" } },
        { role: "Creative Director", name: "500 Designs", years: "2026" },
        { role: "Design Studio Owner", name: "Haute Rift", years: "2018 — 2025" },
        { role: "Brand Designer", name: "JBS", years: "2021 — 2023" },
        { role: "Senior Art Director", name: "VML", years: "2020 — 2022" },
        { role: "Lead Designer", name: "Globo", years: "2014 — 2018" },
        { role: "Senior Integrated Art Director", name: "Lew'Lara\\TBWA", years: "2012 — 2014" },
        { role: "Senior Integrated Art Director", name: "BETC Havas (EuroRSCG 4D)", years: "2010 — 2011" },
        { role: "Interactive Art Director", name: "AgênciaClick", years: "2008 — 2010" },
        { role: "Interactive Art Director / Team Lead", name: "Wunderman Thompson", years: "2006 — 2008" },
      ] },
      { head: { en: "Clients", pt: "Clientes", es: "Clientes" }, flow: true, rows: [
        "Adidas", "PepsiCo", "Unilever", "General Mills", "Globo", "Meta", "Pernod Ricard", "Diageo", "Absolut", "Gatorade", "Nissan",
        "Land Rover", "Nokia", "Philips", "FIAT", "TIM", "Banco do Brasil", "Velo / Vuse", "Qiddiya", "JBS", "Seara", "Friboi",
        "Housecall Pro", "The Home Depot", "ANTI Creative Finance", "SCRV.ag",
      ] },
      // Tools (from the CV, Nov 22 2026)
      { head: { en: "Tools", pt: "Ferramentas", es: "Herramientas" }, flow: true, rows: [
        "Adobe CC", "Figma", "Flora.ai", "Higgsfield", "Claude (Code)", "ChatGPT (Codex)", "ExtendScript", "ElevenLabs", "Midjourney", "Gemini", "GitHub", "Cloudflare",
      ] },
      { head: { en: "AI in my workflow", pt: "IA no meu processo", es: "IA en mi proceso" }, workflow: {
        title: { en: "From brief to final artwork", pt: "Do briefing à arte final", es: "Del brief al arte final" },
        lede: { en: "Claude Code is where I plan and write. FLORA, the node-based canvas I build in, is where the images, motion, 3D and sound get made. AI speeds up the exploring; the art direction and the final polish stay mine.", pt: "O Claude Code é onde planejo e escrevo. O FLORA, o canvas baseado em nós onde eu construo, é onde as imagens, o movimento, o 3D e o som ganham forma. A IA acelera a exploração; a direção de arte e o acabamento final continuam comigo.", es: "Claude Code es donde planifico y escribo. FLORA, el lienzo basado en nodos donde construyo, es donde se hacen las imágenes, el movimiento, el 3D y el sonido. La IA acelera la exploración; la dirección de arte y el acabado final siguen siendo míos." },
        steps: [
          { title: { en: "Develop the brief", pt: "Desenvolvo o briefing", es: "Desarrollo el brief" },
            description: { en: "Claude Code is where I turn the brief into creative directions, write prompts, and build brand rules into reusable workflows.", pt: "No Claude Code, transformo o briefing em rotas criativas, escrevo prompts e incorporo as regras da marca a fluxos reutilizáveis.", es: "En Claude Code, convierto el brief en rutas creativas, escribo prompts e incorporo las reglas de marca a flujos reutilizables." },
            tools: ["Claude Opus 5.5", "Claude Sonnet 5", "Claude Opus 5"] },
          { title: { en: "Make the stills", pt: "Crio as imagens", es: "Creo las imágenes" },
            description: { en: "I send the brief to FLORA, my node-based canvas, straight from Claude Code. I use Gemini 3 Pro for key visuals, Flash Image to explore variations quickly, and GPT Image 2.6 Sunburst for targeted edits.", pt: "Envio o briefing do Claude Code direto para o FLORA, meu canvas baseado em nós. Uso Gemini 3 Pro para os visuais principais, Flash Image para explorar variações rápido e GPT Image 2.6 Sunburst para ajustes pontuais.", es: "Envío el brief de Claude Code directo a FLORA, mi lienzo basado en nodos. Uso Gemini 3 Pro para las imágenes principales, Flash Image para explorar variantes rápidamente y GPT Image 2.6 Sunburst para ajustes puntuales." },
            tools: ["Gemini 3 Pro", "Gemini 3.1 Flash Image", "GPT Image 2.6 Sunburst"] },
          { title: { en: "Build motion", pt: "Dou movimento", es: "Doy movimiento" },
            description: { en: "I take selected stills into motion, testing how the camera moves and how the scene holds together before choosing a take.", pt: "Animo as imagens selecionadas e testo o movimento de câmera e a continuidade da cena antes de escolher uma tomada.", es: "Animo las imágenes seleccionadas y pruebo el movimiento de cámara y la continuidad de la escena antes de elegir una toma." },
            tools: ["Gemini Omni 1.1 Flash", "Kling 3.0 Pro", "Seedance 2.5"] },
          { title: { en: "Finish the assets", pt: "Finalizo as peças", es: "Finalizo las piezas" },
            description: { en: "I use Topaz to upscale, Magnific when a still needs detail refinement, and Recraft to turn selected graphics into editable SVGs.", pt: "Uso Topaz para ampliar, Magnific para refinar os detalhes das imagens e Recraft para transformar grafismos em SVGs editáveis.", es: "Uso Topaz para ampliar, Magnific para refinar detalles y Recraft para convertir gráficos en SVG editables." },
            tools: ["Topaz Wonder 4", "Magnific Precision V2", "Recraft SVG"] },
        ],
        // The small part that opens: every area and model, main picks first ("also" ones shown lighter)
        toolkit: {
          label: { en: "Full toolkit", pt: "Todas as ferramentas", es: "Todas las herramientas" },
          count: { en: "{a} areas · {m} models · +60 models tested", pt: "{a} áreas · {m} modelos · +60 modelos testados", es: "{a} áreas · {m} modelos · +60 modelos probados" },
          areas: [
            { title: { en: "Creative direction and planning", pt: "Direção criativa e planejamento", es: "Dirección creativa y planificación" }, where: "Claude Code",
              use: { en: "Turning briefs into creative routes, developing prompts, and building brand guidelines into reusable workflows.", pt: "Transformo briefings em rotas criativas, desenvolvo prompts e incorporo as diretrizes da marca a fluxos reutilizáveis.", es: "Convierto briefs en rutas creativas, desarrollo prompts e incorporo las directrices de marca a flujos reutilizables." },
              main: ["Claude Opus 5.5"], also: ["Claude Sonnet 5", "Claude Opus 5"] },
            { title: { en: "Image generation and editing", pt: "Geração e edição de imagens", es: "Generación y edición de imágenes" }, where: "FLORA",
              use: { en: "Key visuals, quick variations and targeted edits. FLUX 2 for believable textures, realistic materials and a more photographic look; Seedream and Ideogram to explore other directions.", pt: "Visuais principais, variações rápidas e ajustes pontuais. FLUX 2 para texturas críveis, materiais realistas e um visual mais fotográfico; Seedream e Ideogram para explorar outras direções.", es: "Imágenes principales, variantes rápidas y ajustes puntuales. FLUX 2 para texturas creíbles, materiales realistas y un aspecto más fotográfico; Seedream e Ideogram para explorar otras direcciones." },
              main: ["Gemini 3 Pro (Nano Banana Pro)", "Gemini 3.1 Flash Image", "GPT Image 2.6 Sunburst"], also: ["FLUX 2", "Seedream 5 Pro", "Ideogram 3.0"] },
            { title: { en: "Video and motion", pt: "Vídeo e movimento", es: "Video y movimiento" }, where: "FLORA",
              use: { en: "Animating stills and testing camera movement, timing and scene continuity.", pt: "Animo imagens e testo movimento de câmera, ritmo e continuidade da cena.", es: "Animo imágenes y pruebo movimiento de cámara, ritmo y continuidad de la escena." },
              main: ["Gemini Omni 1.1 Flash", "Kling 3.0 Pro", "Seedance 2.5"], also: ["Runway Gen-4.5", "Veo 2"] },
            { title: { en: "3D", pt: "3D", es: "3D" }, where: "FLORA",
              use: { en: "Turning image references into 3D assets and exploring objects from different angles.", pt: "Transformo referências de imagem em assets 3D e exploro objetos de diferentes ângulos.", es: "Convierto referencias de imagen en assets 3D y exploro objetos desde distintos ángulos." },
              main: ["Meshy 6", "SAM 3D"], also: [] },
            { title: { en: "Audio and sound design", pt: "Áudio e design de som", es: "Audio y diseño de sonido" }, where: "FLORA",
              use: { en: "Music tracks, and sound effects generated against picture.", pt: "Trilhas musicais e efeitos sonoros gerados a partir da imagem.", es: "Pistas musicales y efectos de sonido generados a partir de la imagen." },
              main: ["ElevenLabs Music"], also: ["MMAudio v2", "Mirelo SFX 1.5"] },
            { title: { en: "Finishing and delivery", pt: "Finalização e entrega", es: "Acabado y entrega" }, where: "FLORA",
              use: { en: "Upscaling, refining detail, editable vectors, background removal and splitting images into editable layers.", pt: "Ampliação, refinamento de detalhes, vetores editáveis, remoção de fundo e separação de imagens em camadas editáveis.", es: "Ampliación, refinado de detalles, vectores editables, eliminación de fondo y separación de imágenes en capas editables." },
              main: ["Topaz Wonder 4", "Magnific Precision V2", "Recraft SVG"], also: ["BiRefNet", "Seedream Layerize"] },
          ],
        },
        caseLabel: { en: "See the Seja ANTI case study", pt: "Veja o case Seja ANTI", es: "Ver el caso Seja ANTI" },
      } },
      { head: { en: "Education", pt: "Formação", es: "Formación" }, rows: [
        { role: { en: "MBA, Data-Driven Marketing and AI", pt: "MBA, Marketing Orientado a Dados e IA", es: "MBA, Marketing Basado en Datos e IA" }, name: "USP / Esalq", years: "2026 — 2027" },
        { role: { en: "Master's, Branding", pt: "Mestrado, Branding", es: "Maestría, Branding" }, name: "ESPM", years: "2022 — 2024" },
        { role: { en: "UX/UI Design", pt: "UX/UI Design", es: "UX/UI Design" }, name: "EBAC", years: "2020 — 2022" },
        { role: { en: "Master's, Design and Applied Arts", pt: "Mestrado, Design e Artes Aplicadas", es: "Maestría, Diseño y Artes Aplicadas" }, name: "IDEP Barcelona", years: "2005 — 2006" },
        { role: { en: "Bachelor's, Advertising and Marketing", pt: "Bacharelado, Propaganda e Marketing", es: "Licenciatura, Publicidad y Marketing" }, name: "FAAP", years: "1998 — 2002" },
      ] },
      { head: { en: "Languages", pt: "Idiomas", es: "Idiomas" }, rows: [
        { role: { en: "Native or bilingual", pt: "Nativo ou bilíngue", es: "Nativo o bilingüe" }, name: { en: "Portuguese", pt: "Português", es: "Portugués" } },
        { role: { en: "Native or bilingual", pt: "Nativo ou bilíngue", es: "Nativo o bilingüe" }, name: { en: "English", pt: "Inglês", es: "Inglés" } },
        { role: { en: "Native or bilingual", pt: "Nativo ou bilíngue", es: "Nativo o bilingüe" }, name: { en: "Spanish", pt: "Espanhol", es: "Español" } },
      ] },
      { head: { en: "Contact", pt: "Contato", es: "Contacto" }, rows: [
        { role: "Email", name: "felipe@bellintani.work", url: "mailto:felipe@bellintani.work" },
        { role: "Instagram", name: "@bllnt_", url: "https://www.instagram.com/bllnt_/" },
        { role: "LinkedIn", name: "in/fbellintani", url: "https://www.linkedin.com/in/fbellintani/" },
      ] },
    ],
    end: { en: "No pixels were harmed in the making of this portfolio.", pt: "Nenhum pixel foi ferido durante a produção deste portfólio.", es: "Ningún píxel salió herido durante la producción de este portafolio." },
  },

  // Interface labels
  ui: {
    en: {
      homeNav: "Home", work: "Work", backHome: "← Home", services: "Services", letsTalk: "Let's talk",
      skip: "Skip intro →", replay: "↻ Replay intro", index: "Index", grid: "Grid", view: "View",
      gotProject: "( Got a project? )", next: "( Next project )", about: "( About )",
      client: "Client", year: "Year", scope: "Scope", role: "Role", type: "Type", before: "Before", after: "After", sector: "Sector", deliverables: "Deliverables", tools: "Tools & AI", openSite: "Open the site", aiMark: "AI", live: "Live",
      dragToRotate: "⟷ Drag to rotate", play: "Play", pause: "Pause", soundOn: "Sound on", soundOff: "Sound off", fullscreen: "Full screen", all: "All", filter: "Filter by sector", close: "Close", prev: "Previous", nextItem: "Next", brandCases: "Cases", caseOf: "Case {n} of {t}", backToBrand: "Back to {b}", closeCase: "Close", soon: "Under construction", scrollToPlay: "Scroll to play ↓", aboutNav: "About", scrollDown: "Scroll down to see the work", camera: "Camera", film: "Film", drag: "Drag", aboutTitle: "About",
      logoHint: "Click the logo to close · ← → to browse", logoHintTouch: "Tap the logo to close · Swipe to browse",
      pieceHint: "Click the image to close · ← → to browse", pieceHintTouch: "Tap the image to close · Swipe to browse", filterBrand: "Filter by brand",
      placeholder: "Placeholder", missing: "Missing",
      placeholderText: "Placeholder text. Replace with the project story: the brief, the idea, and what was made.",
      music: "Soundtrack", musicLabel: "Soundtrack: suggested music", nowSuggested: "Suggested soundtrack", musicSwap: "Play this project's song",
      fullCase: "See the full case", viewLabel: "View", viewList: "List", viewGrid: "Grid", moreChapters: "{n} more chapters", turning: "Turning B®", langLabel: "Language", viewProject: "View", skipToContent: "Skip to content", projectNav: "Project navigation", filterArea: "Filter projects by discipline", filterGroup: "Project categories", soundtrack: "Portfolio soundtrack",
      description: "Bellintani — Multidisciplinary designer, art director, creative mind, hyperfocused ADHD brain, dad of a 7-year-old princess, music freak, amateur photographer, and whatever comes next.",
    },
    pt: {
      homeNav: "Início", work: "Trabalhos", backHome: "← Início", services: "Serviços", letsTalk: "Vamos conversar",
      skip: "Pular intro →", replay: "↻ Rever intro", index: "Lista", grid: "Grade", view: "Ver",
      gotProject: "( Tem um projeto? )", next: "( Próximo projeto )", about: "( Sobre )",
      client: "Cliente", year: "Ano", scope: "Escopo", role: "Função", type: "Tipo", before: "Antes", after: "Depois", sector: "Setor", deliverables: "Entregas", tools: "Ferramentas & IA", openSite: "Abrir o site", aiMark: "IA", live: "No ar",
      dragToRotate: "⟷ Arrasta pra girar", play: "Play", pause: "Pausar", soundOn: "Com som", soundOff: "Sem som", fullscreen: "Tela cheia", all: "Todos", filter: "Filtrar por setor", close: "Fechar", prev: "Anterior", nextItem: "Próximo", brandCases: "Cases", caseOf: "Case {n} de {t}", backToBrand: "Voltar para {b}", closeCase: "Fechar", soon: "Em construção", scrollToPlay: "Desce pra assistir ↓", aboutNav: "Sobre", scrollDown: "Desce pra ver os trabalhos", camera: "Câmera", film: "Filme", drag: "Arrasta", aboutTitle: "Sobre",
      logoHint: "Clica no logo pra fechar · ← → pra navegar", logoHintTouch: "Toca no logo pra fechar · Arrasta pro lado pra navegar",
      pieceHint: "Clica na imagem pra fechar · ← → pra navegar", pieceHintTouch: "Toca na imagem pra fechar · Arrasta pro lado pra navegar", filterBrand: "Filtrar por marca",
      placeholder: "Provisório", missing: "Falta",
      placeholderText: "Texto provisório. Aqui entra a história do projeto: o briefing, a ideia e o que saiu dele.",
      music: "Trilha", musicLabel: "Trilha: música sugerida", nowSuggested: "Trilha sugerida", musicSwap: "Tocar a música deste projeto",
      fullCase: "Ver o case completo", viewLabel: "Visualização", viewList: "Lista", viewGrid: "Grade", moreChapters: "mais {n} capítulos", turning: "Girando o B®", langLabel: "Idioma", viewProject: "Ver", skipToContent: "Pular para o conteúdo", projectNav: "Navegação entre projetos", filterArea: "Filtrar projetos por disciplina", filterGroup: "Categorias de projeto", soundtrack: "Trilha do portfólio",
      description: "Bellintani — Designer multidisciplinar, diretor de arte, criativo hiperfocado (valeu, TDAH), pai de uma princesa de 7 anos, viciado em música, fotógrafo amador e o que mais vier.",
    },
    es: {
      homeNav: "Inicio", work: "Trabajos", backHome: "← Inicio", services: "Servicios", letsTalk: "Hablemos",
      skip: "Saltar intro →", replay: "↻ Ver intro de nuevo", index: "Lista", grid: "Cuadrícula", view: "Vista",
      gotProject: "( ¿Tienes un proyecto? )", next: "( Siguiente proyecto )", about: "( Sobre mí )",
      client: "Cliente", year: "Año", scope: "Alcance", role: "Rol", type: "Tipo", before: "Antes", after: "Después", sector: "Sector", deliverables: "Entregables", tools: "Herramientas & IA", openSite: "Abrir el sitio", aiMark: "IA", live: "En línea",
      dragToRotate: "⟷ Arrastra para girar", play: "Play", pause: "Pausa", soundOn: "Con sonido", soundOff: "Sin sonido", fullscreen: "Pantalla completa", all: "Todos", filter: "Filtrar por sector", close: "Cerrar", prev: "Anterior", nextItem: "Siguiente", brandCases: "Casos", caseOf: "Caso {n} de {t}", backToBrand: "Volver a {b}", closeCase: "Cerrar", soon: "En construcción", scrollToPlay: "Desliza para ver ↓", aboutNav: "Sobre mí", scrollDown: "Desliza para ver los trabajos", camera: "Cámara", film: "Película", drag: "Arrastra", aboutTitle: "Sobre mí",
      logoHint: "Haz clic en el logo para cerrar · ← → para navegar", logoHintTouch: "Toca el logo para cerrar · Desliza para navegar",
      pieceHint: "Haz clic en la imagen para cerrar · ← → para navegar", pieceHintTouch: "Toca la imagen para cerrar · Desliza para navegar", filterBrand: "Filtrar por marca",
      placeholder: "Provisional", missing: "Falta",
      placeholderText: "Texto provisional. Reemplázalo con la historia del proyecto: el brief, la idea y lo que se hizo.",
      music: "Banda sonora", musicLabel: "Banda sonora: música sugerida", nowSuggested: "Banda sonora sugerida", musicSwap: "Reproducir la canción de este proyecto",
      fullCase: "Ver el caso completo", viewLabel: "Vista", viewList: "Lista", viewGrid: "Cuadrícula", moreChapters: "{n} capítulos más", turning: "Girando la B®", langLabel: "Idioma", viewProject: "Ver", skipToContent: "Saltar al contenido", projectNav: "Navegación entre proyectos", filterArea: "Filtrar proyectos por disciplina", filterGroup: "Categorías de proyecto", soundtrack: "Banda sonora del portafolio",
      description: "Bellintani — Diseñador multidisciplinario, director de arte, creativo hiperenfocado (gracias, TDAH), papá de una princesa de 7 años, fanático de la música, fotógrafo aficionado y lo que venga.",
    },
  },

  // Kinds of work. Each project sets `type` and tells its story in that kind's chapter pattern:
  //   branding: 01 Intro · Desafio · Naming/Símbolo · Sistema (cor, tipo) · Posicionamento/Estratégia · Identidade aplicada
  //   campaign: 01 Ideia · Ativação/Key visual · Peças (rua, digital, social) · Filmes · 360°/extras
  //   motion:   01 Ideia · Filme · Frames · Processo
  types: {
    branding: { en: "Branding", pt: "Branding", es: "Branding" },
    campaign: { en: "Campaign · Advertising", pt: "Campanha · Publicidade", es: "Campaña · Publicidad" },
    motion: { en: "Motion · Film", pt: "Motion · Filme", es: "Motion · Cine" },
    poster: { en: "Poster · Lettering", pt: "Pôster · Lettering", es: "Póster · Lettering" },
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
      // FIO (Felipe, Dec 5 2026): his own engine that turns drawings + a script + a song into a film drawn by one line.
      // Approved and live Dec 5 2026. Brand page = the engine (intro + how it works); each song is a case below it.
      title: "FIO",
      track: { id: "01Q3OyB05mLgH01fpdAMPP", name: "Wait", by: "M83" },
      type: "motion",
      client: { en: "Personal project", pt: "Projeto pessoal", es: "Proyecto personal" },
      year: "2026",
      role: { en: "Ideation / Concepting / Vibe Coding / Art Direction / Design", pt: "Ideação / Conceito / Vibe Coding / Direção de arte / Design", es: "Ideación / Concepto / Vibe Coding / Dirección de arte / Diseño" },
      scope: { en: "Music films // Generative drawing // Code", pt: "Filmes musicais // Desenho generativo // Código", es: "Videos musicales // Dibujo generativo // Código" },
      sector: { en: "Music · Experimental animation", pt: "Música · Animação experimental", es: "Música · Animación experimental" },
      deliverables: { en: "Animation engine, vectorizer, drawings, films in 16:9 and 9:16", pt: "Motor de animação, vetorizador, desenhos, filmes em 16:9 e 9:16", es: "Motor de animación, vectorizador, dibujos, videos en 16:9 y 9:16" },
      tags: { en: ["MusicVideo", "Animation", "VibeCoding", "AI"], pt: ["Videoclipe", "Animação", "VibeCoding", "IA"], es: ["Videoclip", "Animación", "VibeCoding", "IA"] },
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
        es: "FIO (término portugués para hilo/alambre/hebra) es un motor que convierte una canción, un guion y un conjunto de dibujos en un video dibujado por una sola línea de tinta. El hilo entra en la página blanca, dibuja la escena, la deja respirar al ritmo de la música y después se suelta y viaja a la siguiente. Estas son las primeras pruebas: cada canción es un experimento nuevo, y vienen más videos.",
      },
      stats: [
        ["6", { en: "Stations, song to film", pt: "Etapas, da música ao filme", es: "Etapas, de la canción al video" }],
        ["3", { en: "Depth planes per drawing", pt: "Planos de profundidade por desenho", es: "Planos de profundidad por dibujo" }],
        ["21s", { en: "To trace one drawing", pt: "Para traçar um desenho", es: "Para trazar un dibujo" }],
        ["2", { en: "Formats from one script", pt: "Formatos de um só roteiro", es: "Formatos de un solo guion" }],
      ],
      layout: "loose", grid: "fluxo",
      gallery: [
        { resultLink: { case: "wait", thumb: "images/fio/wait-v2-70.jpg",
            kicker: { en: "The result", pt: "O resultado", es: "El resultado" },
            label: { en: "Watch Wait — M83", pt: "Assista Wait — M83", es: "Mira Wait — M83" },
            note: { en: "Or pick a song in the list below to open each full case.", pt: "Ou escolha uma música na lista abaixo para abrir cada case completo.", es: "O elige una canción en la lista de abajo para abrir cada caso completo." },
            tag: { en: "Film · 5:55", pt: "Filme · 5:55", es: "Video · 5:55" },
            alt: { en: "Still from Wait: a girl whose hair turns into a galaxy, in black ink", pt: "Frame de Wait: uma menina cujo cabelo vira galáxia, em tinta preta", es: "Fotograma de Wait: una niña cuyo cabello se vuelve galaxia, en tinta negra" } } },
        { chapter: { en: "01 · The engine", pt: "01 · O motor", es: "01 · El motor" }, kicker: { en: "JavaScript · Canvas · Chromium", pt: "JavaScript · Canvas · Chromium", es: "JavaScript · Canvas · Chromium" },
          head: { en: "Not drawn frame by frame. *Performed by a line.*", pt: "Não é desenhado quadro a quadro. *É tocado por uma linha.*", es: "No se dibuja cuadro a cuadro. *Lo interpreta una línea.*" },
          text: { en: "A JavaScript engine reads the script and the music and performs the film on a canvas: the pen draws, holds and travels, cuts land on the beat, and the camera follows, drifts, rolls and pulls back. In the second version the pen uncovers the full drawing as it passes, split into three depth planes that move in parallax.", pt: "Um motor em JavaScript lê o roteiro e a música e toca o filme num canvas: a caneta desenha, segura e viaja, os cortes caem na batida e a câmera segue, deriva, gira e se afasta. Na segunda versão a caneta revela o desenho completo por onde passa, dividido em três planos de profundidade que se movem em paralaxe.", es: "Un motor en JavaScript lee el guion y la música y ejecuta el video en un canvas: la pluma dibuja, se detiene y viaja, los cortes caen en el beat y la cámara sigue, deriva, gira y se aleja. En la segunda versión la pluma revela el dibujo completo por donde pasa, dividido en tres planos de profundidad que se mueven en paralaje." },
          pills: ["*Claude Code", "JavaScript", "Canvas 2D", "Playwright"] },
        { src: "images/fio/reveal-sheet.jpg", ar: "1280/1080", col: 6, span: 7, caption: { en: "Caught mid-reveal: the pen uncovers the drawing as it passes", pt: "No meio da revelação: a caneta descobre o desenho por onde passa", es: "En plena revelación: la pluma descubre el dibujo por donde pasa" } },
        { chapter: { en: "02 · Song to film", pt: "02 · Da música ao filme", es: "02 · De la canción al video" }, kicker: { en: "Listen · Cut · Draw · Trace · Perform · Render", pt: "Ouvir · Decupar · Desenhar · Traçar · Tocar · Renderizar", es: "Escuchar · Desglosar · Dibujar · Trazar · Interpretar · Renderizar" },
          head: { en: "A new song is a new script, *not a new production.*", pt: "Uma música nova é um roteiro novo, *não uma produção nova.*", es: "Una canción nueva es un guion nuevo, *no una producción nueva.*" },
          text: { en: "librosa reads tempo, beats and energy. ffmpeg scene detection rebuilds the shot list. FLORA draws each shot. A Python vectorizer turns every drawing into a pen path, with pen lifts, stroke weight and a depth map. The engine performs it in headless Chromium, four pages at a time, and ffmpeg writes a 1080p master that is finished in Adobe CC.", pt: "O librosa lê andamento, batidas e energia. A detecção de cenas do ffmpeg remonta a decupagem. O FLORA desenha cada plano. Um vetorizador em Python transforma cada desenho num caminho de caneta, com levantadas, peso de traço e mapa de profundidade. O motor toca tudo num Chromium headless, quatro páginas por vez, e o ffmpeg grava um master em 1080p finalizado no Adobe CC.", es: "librosa lee el tempo, los beats y la energía. La detección de escenas de ffmpeg rearma el desglose de planos. FLORA dibuja cada plano. Un vectorizador en Python convierte cada dibujo en un recorrido de pluma, con levantadas, peso de trazo y mapa de profundidad. El motor lo ejecuta en un Chromium headless, cuatro páginas a la vez, y ffmpeg graba un máster en 1080p que se termina en Adobe CC." },
          pills: ["Python", "librosa", "scikit-image", "ffmpeg", "*Flora.AI", "Adobe CC"] },
        { src: "images/fio/drawings-51.jpg", ar: "1800/1586", col: 6, span: 7, caption: { en: "51 drawings, one per shot, in film order", pt: "51 desenhos, um por plano, na ordem do filme", es: "51 dibujos, uno por plano, en el orden del video" } },
        { chapter: { en: "03 · Choosing the hand", pt: "03 · Escolhendo a mão", es: "03 · Eligiendo la mano" }, kicker: { en: "Same prompt, four models", pt: "Mesmo prompt, quatro modelos", es: "Mismo prompt, cuatro modelos" },
          head: { en: "Every model draws *with its own hand.*", pt: "Cada modelo desenha *com a sua mão.*", es: "Cada modelo dibuja *con su propia mano.*" },
          text: { en: "The same two storyboard prompts went to each model in FLORA. Seedream 5.5 won: fine hatching, a full 16:9 frame and the line that survives tracing best, at $0.024 an image. FLUX 3 ($0.053) came close and is a pick for the next films; GPT Image 2.6 ($0.078) was rich but pricier; Nano Banana Pro ($0.18) looked like a comic. Nano Banana drew the first line tests.", pt: "Os mesmos dois prompts do storyboard foram pra cada modelo no FLORA. O Seedream 5.5 ganhou: hachura fina, quadro 16:9 cheio e a linha que melhor sobrevive ao traçado, a US$ 0,024 por imagem. O FLUX 3 (US$ 0,053) chegou perto e é aposta pros próximos filmes; o GPT Image 2.6 (US$ 0,078) veio rico, mas mais caro; o Nano Banana Pro (US$ 0,18) ficou com cara de quadrinho. O Nano Banana desenhou os primeiros testes de linha.", es: "Los mismos dos prompts del storyboard fueron a cada modelo en FLORA. Seedream 5.5 ganó: trama fina, cuadro 16:9 lleno y la línea que mejor sobrevive al trazado, a US$ 0,024 por imagen. FLUX 3 (US$ 0,053) quedó cerca y es apuesta para los próximos videos; GPT Image 2.6 (US$ 0,078) salió rico pero más caro; Nano Banana Pro (US$ 0,18) parecía cómic. Nano Banana dibujó las primeras pruebas de línea." },
          pills: ["*Seedream 5.5", "*FLUX 3", "*GPT Image 2.6", "*Nano Banana"] },
        { src: "images/fio/model-test.jpg", ar: "1800/536", col: 1, span: 12, caption: { en: "Seedream 5.5 · GPT Image 2.6 · FLUX 3 · Nano Banana Pro", pt: "Seedream 5.5 · GPT Image 2.6 · FLUX 3 · Nano Banana Pro", es: "Seedream 5.5 · GPT Image 2.6 · FLUX 3 · Nano Banana Pro" } },
      ],
      cases: [
        {
          slug: "wait",
          title: { en: "Wait — M83", pt: "Wait — M83", es: "Wait — M83" },
          track: { id: "01Q3OyB05mLgH01fpdAMPP", name: "Wait", by: "M83" },
          type: "motion",
          year: "2026",
          scope: { en: "Music film // 16:9 // Black and white", pt: "Filme musical // 16:9 // Preto e branco", es: "Video musical // 16:9 // Blanco y negro" },
          role: { en: "Ideation / Concepting / Vibe Coding / Art Direction / Design", pt: "Ideação / Conceito / Vibe Coding / Direção de arte / Design", es: "Ideación / Concepto / Vibe Coding / Dirección de arte / Diseño" },
          deliverables: { en: "Two films (5:55), 51 drawings, a 9:16 cut", pt: "Dois filmes (5:55), 51 desenhos, um corte 9:16", es: "Dos videos (5:55), 51 dibujos, un corte 9:16" },
          tools: ["*Claude Code", "*Flora.AI", "*Seedream 5.5", "Python", "JavaScript", "ffmpeg", "Adobe CC"],
          summary: {
            en: "The first FIO film: a study of M83's “Wait” and its music video. All 51 shots kept in order and at their real cut times, redrawn in black ink on white, and performed by the thread in sync with the song. Two versions: the continuous line, then the reveal with depth.",
            pt: "O primeiro filme do FIO: um estudo de “Wait”, do M83, e do seu clipe. Os 51 planos na ordem e nos tempos de corte reais, redesenhados em tinta preta sobre branco e tocados pelo fio em sincronia com a música. Duas versões: a linha contínua e depois a revelação com profundidade.",
            es: "El primer video de FIO: un estudio de “Wait”, de M83, y de su videoclip. Los 51 planos en orden y en sus tiempos de corte reales, redibujados en tinta negra sobre blanco e interpretados por el hilo en sincronía con la canción. Dos versiones: la línea continua y después la revelación con profundidad.",
          },
          stats: [
            ["51", { en: "Shots drawn", pt: "Planos desenhados", es: "Planos dibujados" }],
            ["5:55", { en: "In sync with the song", pt: "Em sincronia com a música", es: "En sincronía con la canción" }],
            ["152", { en: "BPM, cuts on the beat", pt: "BPM, cortes na batida", es: "BPM, cortes en el beat" }],
            [{ en: "<$4", pt: "<US$ 4", es: "<US$ 4" }, { en: "In drawings, both versions", pt: "Em desenhos, nas duas versões", es: "En dibujos, ambas versiones" }],
          ],
          image: "images/fio/wait-v2-70.jpg",
          coverVideo: { mp4: "images/fio/wait-cover.mp4", webm: "images/fio/wait-cover.webm" },
          heroAr: "16/9",
          layout: "loose", grid: "fluxo",
          gallery: [
            { chapter: { en: "01 · Idea", pt: "01 · Ideia", es: "01 · Idea" }, kicker: { en: "A study of the music video", pt: "Um estudo do clipe", es: "Un estudio del videoclip" },
              head: { en: "Deserts, jungles, ruins, space: *one line of ink.*", pt: "Desertos, selvas, ruínas, espaço: *uma linha de tinta.*", es: "Desiertos, selvas, ruinas, espacio: *una línea de tinta.*" },
              text: { en: "The shot list came from the clip itself: dense contact sheets and scene detection gave 51 shots and their real cut times. Each was redrawn in black and white, and every cut snaps to a beat of the song.", pt: "A decupagem saiu do próprio clipe: folhas de contato densas e detecção de cenas deram 51 planos e seus tempos de corte reais. Cada um foi redesenhado em preto e branco, e todo corte cai numa batida da música.", es: "El desglose salió del propio videoclip: hojas de contacto densas y detección de escenas dieron 51 planos y sus tiempos de corte reales. Cada uno se redibujó en blanco y negro, y cada corte cae en un beat de la canción." } },
            { src: "images/fio/shot-order.jpg", ar: "1680/1225", col: 6, span: 7, caption: { en: "Checking the shot order against the clip", pt: "Conferindo a ordem dos planos com o clipe", es: "Revisando el orden de los planos con el videoclip" } },
            { chapter: { en: "02 · Films", pt: "02 · Filmes", es: "02 · Videos" }, kicker: { en: "Two versions · 5:55 each", pt: "Duas versões · 5:55 cada", es: "Dos versiones · 5:55 cada una" },
              head: { en: "First the line. *Then the drawing, in depth.*", pt: "Primeiro a linha. *Depois o desenho, em profundidade.*", es: "Primero la línea. *Después el dibujo, en profundidad.*" },
              text: { en: "Version 2 lets the pen uncover the full drawing, with bigger frames, three planes in parallax, faster travel and longer holds, and the line free to lift. Version 1 is the pure continuous thread, the one where the rhythm was found.", pt: "Na versão 2 a caneta revela o desenho completo, com quadros maiores, três planos em paralaxe, viagens mais rápidas, pausas mais longas e a linha livre pra levantar. A versão 1 é o fio contínuo puro, onde o ritmo foi encontrado.", es: "En la versión 2 la pluma revela el dibujo completo, con cuadros más grandes, tres planos en paralaje, viajes más rápidos, pausas más largas y la línea libre para levantarse. La versión 1 es el hilo continuo puro, donde se encontró el ritmo." } },
            // Full 5:55 films as H.264 MP4 only (a VP9 copy under the 25 MB limit took too long to encode); every browser plays it
            { video: "images/fio/wait-v2.mp4", poster: "images/fio/wait-v2-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Version 2 — reveal and depth", pt: "Versão 2 — revelação e profundidade", es: "Versión 2 — revelación y profundidad" } },
            { video: "images/fio/wait-v1.mp4", poster: "images/fio/wait-v1-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Version 1 — the continuous thread", pt: "Versão 1 — o fio contínuo", es: "Versión 1 — el hilo continuo" } },
            { spotify: "track/01Q3OyB05mLgH01fpdAMPP", h: 152, col: 1, span: 12, caption: { en: "The song: Wait, M83", pt: "A música: Wait, M83", es: "La canción: Wait, M83" } },
            { chapter: { en: "03 · Frames", pt: "03 · Frames", es: "03 · Frames" }, kicker: { en: "Style frames · version 2", pt: "Style frames · versão 2", es: "Style frames · versión 2" },
              head: { en: "Fine hatching, *full frame.*", pt: "Hachura fina, *quadro cheio.*", es: "Trama fina, *cuadro lleno.*" } },
            ...[["70", "1"], ["240", "7"], ["140", "1"], ["30", "7"], ["98", "1"], ["305", "7"], ["325", "1"], ["215", "7"], ["50", "1"], ["262", "7"]].map(([t, c]) => ({ src: `images/fio/wait-v2-${t}.jpg`, ar: "16/9", col: +c, span: 6 })),
            { src: "images/fio/wait-9x16.jpg", ar: "720/1280", col: 1, span: 4, caption: { en: "The same engine in 9:16", pt: "O mesmo motor em 9:16", es: "El mismo motor en 9:16" } },
            { chapter: { en: "04 · Process", pt: "04 · Processo", es: "04 · Proceso" }, kicker: { en: "Version 1 → version 2", pt: "Versão 1 → versão 2", es: "Versión 1 → versión 2" },
              head: { en: "Same moment, *two hands.*", pt: "Mesmo momento, *duas mãos.*", es: "Mismo momento, *dos manos.*" },
              text: { en: "The line got lighter and the drawings richer. Pen lifts ended the over-thick strokes, a reveal brought back the hatching, and a depth map split each drawing into far, middle and near planes, with corrected alpha so they stack back to the original.", pt: "A linha ficou mais leve e os desenhos mais ricos. As levantadas de caneta acabaram com o traço grosso demais, a revelação trouxe a hachura de volta e um mapa de profundidade dividiu cada desenho em planos de fundo, meio e frente, com alfa corrigido pra somarem de volta ao original.", es: "La línea se volvió más liviana y los dibujos más ricos. Las levantadas de pluma acabaron con el trazo demasiado grueso, la revelación trajo de vuelta la trama y un mapa de profundidad dividió cada dibujo en planos de fondo, medio y frente, con alfa corregido para que sumen de nuevo el original." } },
            ...["50", "120", "190", "305"].flatMap(t => [
              { src: `images/fio/wait-v1-${t}.jpg`, ar: "16/9", col: 1, span: 6, caption: { en: "Version 1", pt: "Versão 1", es: "Versión 1" } },
              { src: `images/fio/wait-v2-${t}.jpg`, ar: "16/9", col: 7, span: 6, caption: { en: "Version 2", pt: "Versão 2", es: "Versión 2" } },
            ]),
          ],
        },
        {
          // Next film (Felipe, Dec 5 2026): a high-energy rock song, Pearl Jam or Nirvana. Locked row until it is made.
          slug: "next-rock",
          title: { en: "Next — rock", pt: "Próximo — rock", es: "Próximo — rock" },
          comingSoon: true,
          type: "motion",
          year: "2026",
          summary: {
            en: "The next FIO film goes the other way from “Wait”: a rock song with a lot of energy, likely Pearl Jam or Nirvana. Faster cuts on the snare, the zoom pulse let loose, a rougher line and heavier ink.",
            pt: "O próximo filme do FIO vai na direção oposta de “Wait”: um rock com muita energia, provavelmente Pearl Jam ou Nirvana. Cortes mais rápidos na caixa, o pulso de zoom solto, uma linha mais crua e tinta mais pesada.",
            es: "El próximo video de FIO va en la dirección opuesta a “Wait”: un rock con mucha energía, probablemente Pearl Jam o Nirvana. Cortes más rápidos en la caja, el pulso de zoom suelto, una línea más cruda y tinta más pesada.",
          },
          layout: "loose", grid: "fluxo",
          gallery: [],
        },
      ],
    },
    // Curated work order (Oct 28 2026): brand and campaign work first, alternating disciplines; Logofolio last. Navigation follows this list.
    {
      title: "Seja ANTI",
      track: { id: "59WN2psjkt1tyaxjspN8fp", name: "Killing In The Name", by: "Rage Against The Machine" },
      type: "campaign",
      client: "ANTI Creative Finance",
      // Credits (ficha técnica): shown in the meta after Tools; url makes the name a link
      credits: [
        { role: { en: "Agency", pt: "Agência", es: "Agencia" }, name: "Fair Creativity Shop", url: "https://fair.com.ag/" },
        { role: "COO", name: "Mauricio Prado" },
        { role: "CCO / Copywriter", name: "Juliano Ribas" },
        { role: { en: "Production", pt: "Produção", es: "Producción" }, name: "CASAAS", url: "https://casaas.com.br/" },
      ],
      year: "2026",
      role: { en: "Lead Designer / Art Director / AI Creator / UX/UI", pt: "Lead Designer / Diretor de Arte / AI Creator / UX/UI", es: "Lead Designer / Director de Arte / AI Creator / UX/UI" },
      scope: { en: "Campaign // Activation // Digital", pt: "Campanha // Ativação // Digital", es: "Campaña // Activación // Digital" },
      sector: { en: "Finance for creatives", pt: "Finanças para criativos", es: "Finanzas para creativos" },
      deliverables: { en: "Activation, films, posters, social content and landing page", pt: "Ativação, filmes, pôsteres, conteúdo de redes sociais e landing page", es: "Activación, videos, pósteres, contenido para redes y landing page" },
      tags: { en: ["Campaign", "Activation", "OOH", "Digital"], pt: ["Campanha", "Ativação", "OOH", "Digital"], es: ["Campaña", "Activación", "OOH", "Digital"] },
      // Black page, white type, ANTI lime accent
      theme: { bg: "#000000", fg: "#ffffff", mute: "#8e8e8e", line: "#2a2a2a", panel: "#111111", accent: "#d7f205" },
      // Tools in use order; a leading * marks an AI tool
      tools: ["Adobe CC", "*Flora.AI", "*Claude Code", "*Midjourney"],
      image: "images/anti/skeletons.jpg",
      link: { label: "naoespere.sejaanti.com.br", url: "https://naoespere.sejaanti.com.br" },
      summary: {
        en: "“Não espere uma vida para receber.” Don't wait a lifetime to get paid. At the Clube de Criação de São Paulo festival, four benches were taken by skeletons still waiting for their money: the Influencer, the Producer, the Creator and the Creative. The idea then ran through films, street posters, social and a landing page.",
        pt: "“Não espere uma vida para receber.” No festival do Clube de Criação de São Paulo, quatro esqueletos tomaram quatro bancos, ainda à espera do pagamento: o Influencer, o Produtor, o Creator e o Criativo. Depois, a ideia ganhou filmes, lambe-lambes, redes sociais e uma landing page.", es: "“Não espere uma vida para receber.” No esperes toda una vida para cobrar. En el festival del Clube de Criação de São Paulo, cuatro esqueletos ocuparon cuatro bancos, todavía esperando su pago: el Influencer, el Productor, el Creator y el Creativo. Después, la idea saltó a videos, carteles pegados en la calle, redes sociales y una landing page.",
      },
      stats: [
        ["4", { en: "Benches", pt: "Bancos", es: "Bancos" }],
        ["4", { en: "Films", pt: "Filmes", es: "Videos" }],
        ["23", { en: "Posters", pt: "Pôsteres", es: "Pósteres" }],
        ["117", { en: "Social statics", pt: "Posts estáticos", es: "Estáticos para redes" }],
        ["30", { en: "Animations", pt: "Animações", es: "Animaciones" }],
        ["1", { en: "Landing page", pt: "Landing page", es: "Landing page" }],
      ],
      // Loose layout: benches float as a staggered collage, the campaign line sits big between them and the films
      layout: "loose", grid: "fluxo",
      gallery: [
        { chapter: { en: "01 · Idea", pt: "01 · Ideia", es: "01 · Idea" }, kicker: { en: "Receba antes, seja ANTI", pt: "Receba antes, seja ANTI", es: "Receba antes, seja ANTI" },
          head: { en: "Don't wait a *lifetime* to get paid.", pt: "Não espere uma *vida* para receber.", es: "No esperes toda una *vida* para cobrar." },
          text: { en: "The campaign line, taken literally: people who waited so long for their money that only the skeleton is left. The Influencer, the Producer, the Creator and the Creative.", pt: "A frase da campanha, levada ao pé da letra: gente que esperou tanto pelo pagamento que só sobrou o esqueleto. O Influencer, o Produtor, o Creator e o Criativo.", es: "La frase de la campaña, tomada al pie de la letra: gente que esperó tanto su pago que solo le quedó el esqueleto. El Influencer, el Productor, el Creator y el Creativo." } },
        { chapter: { en: "02 · Activation", pt: "02 · Ativação", es: "02 · Activación" }, kicker: { en: "Clube de Criação de São Paulo", pt: "Clube de Criação de São Paulo", es: "Clube de Criação de São Paulo" },
          head: { en: "Four benches, four skeletons, *still waiting.*", pt: "Quatro bancos, quatro esqueletos, *ainda esperando.*", es: "Cuatro bancos, cuatro esqueletos, *todavía esperando.*" },
          text: { en: "At the Clube de Criação de São Paulo festival, four benches were taken by skeletons still waiting for their money.", pt: "No festival do Clube de Criação de São Paulo, quatro esqueletos tomaram quatro bancos, ainda à espera do pagamento.", es: "En el festival del Clube de Criação de São Paulo, cuatro esqueletos ocuparon cuatro bancos, todavía esperando su pago." } },
        { flip: [
            { src: "images/anti/bench-influencer.jpg", ar: "9/5", caption: { en: "Bench 01 — Influencer", pt: "Banco 01 — Influencer", es: "Banco 01 — Influencer" } },
            { src: "images/anti/bench-produtor.jpg", ar: "9/5", caption: { en: "Bench 02 — Producer", pt: "Banco 02 — Produtor", es: "Banco 02 — Productor" } },
            { src: "images/anti/bench-creator.jpg", ar: "9/5", caption: { en: "Bench 03 — Creator", pt: "Banco 03 — Creator", es: "Banco 03 — Creator" } },
            { src: "images/anti/bench-criativo.jpg", ar: "9/5", caption: { en: "Bench 04 — Creative", pt: "Banco 04 — Criativo", es: "Banco 04 — Creativo" } },
          ], col: 1, span: 12 },
        { chapter: { en: "03 · Street", pt: "03 · Rua", es: "03 · Calle" }, kicker: { en: "Lambe-lambes · São Paulo", pt: "Lambe-lambes · São Paulo", es: "Lambe-lambes · São Paulo" },
          head: { en: "From the festival to the *street.*", pt: "Do festival para a *rua.*", es: "Del festival a la *calle.*" } },
        // Free my freela poster removed for now (Felipe, Oct 26 2026); file kept. Backstage film (film-ccsp) moved to
        // 04 Digital, beside the headline (Felipe, Oct 27 2026)
        { src: "images/anti/poster-skeleton.jpg", ar: "1411/2000", col: 1, span: 6 },
        { src: "images/anti/poster-anti.jpg", ar: "1411/2000", col: 7, span: 6 },
        { src: "images/anti/street-posters.jpg", ar: "2000/1121", col: 1, span: 12, caption: { en: "Lambe-lambe posters on the street, São Paulo", pt: "Lambe-lambes nas ruas de São Paulo", es: "Carteles pegados en las calles de São Paulo" } },
        { src: "images/anti/street-wall-night.jpg", ar: "2000/1121", col: 1, span: 12 },
        // Yellow poster wall (street-wall-yellow.jpg) removed by Felipe, Oct 26 2026; file kept
        { chapter: { en: "04 · Digital", pt: "04 · Digital", es: "04 · Digital" }, kicker: { en: "naoespere.sejaanti.com.br", pt: "naoespere.sejaanti.com.br", es: "naoespere.sejaanti.com.br" },
          head: { en: "A landing page that counts the *wait.*", pt: "Uma landing page que conta a *espera.*", es: "Una landing page que cuenta la *espera.*" } },
        { embed: { url: "https://naoespere.sejaanti.com.br", src: "embeds/anti/index.html", w: 1440, h: 900 }, poster: "images/anti/site-espere.jpg", col: 1, span: 12, featureWide: true,
          side: { video: "images/anti/film-ccsp.mp4", poster: "images/anti/film-ccsp-poster.jpg", ar: "9/16", caption: { en: "Backstage — ANTI at the CCSP festival", pt: "Bastidores — ANTI no festival do CCSP", es: "Detrás de cámaras — ANTI en el festival del CCSP" } },
          caption: { en: "Landing page, live — click to open the site", pt: "Landing page no ar — clique para abrir o site", es: "Landing page online — haz clic para abrir el sitio" } },
        { chapter: { en: "05 · Films", pt: "05 · Filmes", es: "05 · Videos" }, kicker: { en: "4 films", pt: "4 filmes", es: "4 videos" },
          head: { en: "The same wait, *in motion.*", pt: "A mesma espera, *em movimento.*", es: "La misma espera, *en movimiento.*" } },
        // 2×2, yellow and red on the diagonal; each film starts at a different point so the four never look in sync
        { video: "images/anti/film-freela.mp4", webm: "images/anti/film-freela.webm", poster: "images/anti/film-freela-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 6, caption: { en: "Film 001 — Free my freela", pt: "Filme 001 — Free my freela", es: "Video 001 — Free my freela" } },
        { video: "images/anti/film-umavida.mp4", webm: "images/anti/film-umavida.webm", poster: "images/anti/film-umavida-poster.jpg", ar: "16/9", offset: 2.5, col: 7, span: 6, caption: { en: "Film 003 — Uma vida", pt: "Filme 003 — Uma vida", es: "Video 003 — Uma vida" } },
        { video: "images/anti/film-payday.mp4", webm: "images/anti/film-payday.webm", poster: "images/anti/film-payday-poster.jpg", ar: "16/9", offset: 5, col: 1, span: 6, caption: { en: "Film 004 — Payday", pt: "Filme 004 — Payday", es: "Video 004 — Payday" } },
        { video: "images/anti/film-jab.mp4", webm: "images/anti/film-jab.webm", poster: "images/anti/film-jab-poster.jpg", ar: "16/9", offset: 7.5, col: 7, span: 6, caption: { en: "Film 002 — Jab", pt: "Filme 002 — Jab", es: "Video 002 — Jab" } },
        { spin: { frames: "images/anti/spin/###.jpg", count: 120 }, ar: "16/9", col: 1, span: 12, caption: { en: "The waiting skeleton, in 360°", pt: "O esqueleto à espera, em 360°", es: "El esqueleto que espera, en 360°" } },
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
      "role": { "en": "Brand Designer / Graphic Designer / Art Director", "pt": "Brand designer / Designer gráfico / Diretor de arte", "es": "Brand designer / Diseñador gráfico / Director de arte" },
      "scope": {
        "en": "Visual identity",
        "pt": "Identidade visual",
        "es": "Identidad visual"
      },
      "sector": {
        "en": "Photography · Toronto",
        "pt": "Fotografia · Toronto",
        "es": "Fotografía · Toronto"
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
        ],
        "es": [
          "Branding",
          "Fotografía",
          "Identidad"
        ]
      },
      "tools": [
        "*Flora.AI"
      ],
      "image": "images/ramon/identity-01_black.jpg",
      "layout": "ramon",
      "gallery": [],
      "summary": {
        "en": "A visual identity for Toronto-based photographer Ramón Vasconcelos. The idea starts in his name: the accent becomes the element above the camera, joining the shutter click to the lens. A black-and-white signature leaves the color to his photographs.",
        "pt": "Uma identidade visual para Ramón Vasconcelos, fotógrafo que vive em Toronto. A ideia começa no nome: o acento vira o elemento sobre a câmera, unindo o clique à lente. Uma assinatura em preto e branco deixa a cor por conta das fotografias.",
        "es": "Una identidad visual para Ramón Vasconcelos, fotógrafo que vive en Toronto. La idea nace en el nombre: el acento se convierte en el elemento sobre la cámara, uniendo el clic con la lente. Una firma en blanco y negro deja el color a las fotografías."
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
      role: { en: "Brand Strategist / Brand Consultant / Lead Designer / Art Director / Motion Designer", pt: "Brand Strategist / Consultor de marca / Lead Designer / Diretor de Arte / Motion Designer", es: "Brand Strategist / Consultor de marca / Lead Designer / Director de Arte / Motion Designer" },
      scope: { en: "Rebranding // Positioning // Brand content", pt: "Rebranding // Posicionamento // Conteúdo de marca", es: "Rebranding // Posicionamiento // Contenido de marca" },
      sector: { en: "Branding and brand content agency", pt: "Agência de branding e conteúdo de marca", es: "Agencia de branding y contenido de marca" },
      deliverables: { en: "Symbol, logo, color, type, kinetic type, posters, social and deck", pt: "Símbolo, logotipo, cores, tipografia, tipografia cinética, lambe-lambes, redes e deck", es: "Símbolo, logotipo, colores, tipografía, tipografía cinética, carteles pegados en la calle, redes y deck" },
      tags: { en: ["Rebranding", "Positioning", "BrandContent"], pt: ["Rebranding", "Posicionamento", "ConteúdoDeMarca"], es: ["Rebranding", "Posicionamiento", "ContenidoDeMarca"] },
      // SCRV's own code: Deep Black page, Hey Grey type, Red Fuse accent
      theme: { bg: "#000000", fg: "#c2cec9", mute: "#7f8a86", line: "#2a2e2c", panel: "#111111", accent: "#f61009" },
      tools: ["Adobe CC", "*Midjourney", "*Flora.AI"],
      image: "images/scriva/cover.jpg",
      summary: {
        en: "Rebranding for SCRV.ag, an agency that only posts when it makes sense. Think (+), create (×), position (✱): three verbs, three marks that together make the asterisk. Red Fuse, Deep Black and Hey Grey, in Mango Grotesque and Space Mono.",
        pt: "Rebranding da SCRV.ag, agência que só posta quando faz sentido. Pensar (+), criar (×), posicionar (✱): três verbos, três sinais que, juntos, formam o asterisco. Red Fuse, Deep Black e Hey Grey, em Mango Grotesque e Space Mono.", es: "Rebranding de SCRV.ag, una agencia que solo publica cuando tiene sentido. Pensar (+), crear (×), posicionar (✱): tres verbos, tres signos que juntos forman el asterisco. Red Fuse, Deep Black y Hey Grey, en Mango Grotesque y Space Mono.",
      },
      // Story: the symbol, the system, type in motion, the street, then the agency's own voice
      layout: "loose", grid: "cartaz",
      gallery: [
        { chapter: { en: "01 · Challenge", pt: "01 · Desafio", es: "01 · Desafío" }, kicker: { en: "The brief", pt: "O briefing", es: "El brief" },
          head: { en: "Break the *status quo.*", pt: "Quebrar o *status quo.*", es: "Romper el *status quo.*" },
          text: { en: "The Venezuelan founder took the name from escriba, Spanish for scribe. His way of working is almost revolutionary, and the agency needed a face to match: modern, disruptive, even aggressive, to break the status quo of brand agencies.", pt: "O fundador é venezuelano e tirou o nome de escriba, quem escreve. O jeito dele de trabalhar é quase revolucionário, e a agência precisava de uma cara à altura: moderna, disruptiva, até agressiva, pra quebrar o status quo das agências de branding.", es: "El fundador es venezolano y sacó el nombre de escriba, el que escribe. Su forma de trabajar es casi revolucionaria, y la agencia necesitaba una cara a la altura: moderna, disruptiva, hasta agresiva, para romper el status quo de las agencias de branding." } },
        { chapter: { en: "02 · Symbol", pt: "02 · Símbolo", es: "02 · Símbolo" }, kicker: { en: "Think + · Create × · Position ✱", pt: "Pensar + · Criar × · Posicionar ✱", es: "Pensar + · Crear × · Posicionar ✱" },
          head: { en: "Three verbs, *three marks.*", pt: "Três verbos, *três sinais.*", es: "Tres verbos, *tres signos.*" },
          text: { en: "An agency that only posts when it makes sense. Think (+), create (×), position (✱): three verbs became three marks, and together they make the asterisk.", pt: "Uma agência que só posta quando faz sentido. Pensar (+), criar (×), posicionar (✱): três verbos viraram três sinais, e juntos formam o asterisco.", es: "Una agencia que solo publica cuando tiene sentido. Pensar (+), crear (×), posicionar (✱): tres verbos se convirtieron en tres signos, y juntos forman el asterisco." } },
        { video: "images/scriva/asterisk.mp4", webm: "images/scriva/asterisk.webm", poster: "images/scriva/asterisk-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "The asterisk, in 3D", pt: "O asterisco, em 3D", es: "El asterisco, en 3D" } },
        { word: { glyph: "ἀστερίσκος", lang: "grc", head: "ἀστερίσκος · asteriskos", note: { en: "Greek · little star", pt: "grego · estrelinha", es: "griego · estrellita" } }, col: 1, span: 12 },
        { chapter: { en: "03 · System", pt: "03 · Sistema", es: "03 · Sistema" }, kicker: { en: "Red Fuse · Deep Black · Hey Grey", pt: "Red Fuse · Deep Black · Hey Grey", es: "Red Fuse · Deep Black · Hey Grey" },
          head: { en: "Mango Grotesque and *Space Mono.*", pt: "Mango Grotesque e *Space Mono.*", es: "Mango Grotesque y *Space Mono.*" } },
        // Colour + type open the chapter; the symbols and seal pair was removed (Felipe, Oct 27 2026), files kept in images/scriva/.
        { src: "images/scriva/color.jpg", ar: "16/9", col: 1, span: 6, caption: { en: "Color code", pt: "Cores", es: "Colores" } },
        { src: "images/scriva/type.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "Type: Mango Grotesque and Space Mono", pt: "Tipografia: Mango Grotesque e Space Mono", es: "Tipografía: Mango Grotesque y Space Mono" } },
        { src: "images/scriva/logo-red.jpg", ar: "16/9", col: 1, span: 6, caption: { en: "Wordmark", pt: "Logotipo", es: "Logotipo" } },
        { src: "images/scriva/logo-versions.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "Versions", pt: "Versões", es: "Versiones" } },
        { src: "images/scriva/billboard-logo.jpg", ar: "3/2", col: 1, span: 12 },
        { chapter: { en: "04 · Motion", pt: "04 · Motion", es: "04 · Motion" }, kicker: { en: "Kinetic type", pt: "Tipografia cinética", es: "Tipografía cinética" },
          head: { en: "Type that *moves.*", pt: "Tipografia que se *mexe.*", es: "Tipografía que se *mueve.*" } },
        { video: "images/scriva/kinetic.mp4", poster: "images/scriva/kinetic-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Kinetic type", pt: "Tipografia cinética", es: "Tipografía cinética" } },
        { tunnel: { word: "SCRV", bg: "#222" }, poster: "images/scriva/kinetic-outline.jpg", ar: "2000/833", col: 3, span: 10, caption: { en: "Kinetic type, outline", pt: "Tipografia cinética, contorno", es: "Tipografía cinética, contorno" } },
        { chapter: { en: "05 · Applied identity", pt: "05 · Identidade aplicada", es: "05 · Identidad aplicada" }, kicker: { en: "Street · Merch · Social", pt: "Rua · Brindes · Redes", es: "Calle · Merch · Redes" },
          head: { en: "Quem não se posiciona é *posicionado.*", pt: "Quem não se posiciona é *posicionado.*", es: "Quem não se posiciona é *posicionado.*" } },
        { src: "images/scriva/posters.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Lambe-lambe posters", pt: "Lambe-lambes", es: "Carteles pegados en la calle" } },
        { src: "images/scriva/flag.jpg", ar: "3/2", col: 1, span: 6 },
        { src: "images/scriva/bag.jpg", ar: "3/2", col: 7, span: 6 },
        { src: "images/scriva/instagram-profile.jpg", ar: "1103/2000", col: 1, span: 5, caption: { en: "Social: the grid as one image", pt: "Redes: o grid como uma imagem só", es: "Redes: el grid como una sola imagen" } },
        { src: "images/scriva/process.jpg", ar: "1920/1018", col: 6, span: 7 },
      ],
    },
    {
      title: "HOUSECALL PRO",
      track: { id: "4w3tQBXhn5345eUXDGBWZG", name: "9 to 5", by: "Dolly Parton" },
      type: "campaign",
      client: "Housecall Pro",
      year: "2026",
      role: "Senior Visual Designer",
      scope: { en: "Brand identity // Social // AI production", pt: "Identidade de marca // Social // Produção com IA", es: "Identidad de marca // Social // Producción con IA" },
      sector: { en: "Software for home-service businesses", pt: "Software para empresas de serviços residenciais", es: "Software para empresas de servicios para el hogar" },
      tags: { en: ["Campaign", "BrandIdentity", "Social", "AI"], pt: ["Campanha", "IdentidadeDeMarca", "Social", "IA"], es: ["Campaña", "IdentidadDeMarca", "Social", "IA"] },
      // Night-navy page from the campaign blue, cream type, the countdown orange as accent
      theme: { bg: "#0b1a33", fg: "#f3efe6", mute: "#9aa6b8", line: "#22345a", panel: "#10223f", accent: "#f7a823" },
      // Tools in use order; a leading * marks an AI tool
      tools: ["Adobe CC", "*Flora.AI", "*Claude Code"],
      // A brand case (Felipe, Nov 13 2026): the page is about what Felipe did for Housecall Pro; its campaigns open
      // inside it from the list of `cases`. Cover = the brand line "Everything to run and grow your business".
      // The orange cover stays still; a click on it plays the stop motion (Felipe, Nov 13 2026). The film also sits small in chapter 01.
      image: "images/top50/everything-still.jpg",
      coverPlay: { mp4: "images/top50/everything-stopmotion.mp4", webm: "images/top50/everything-stopmotion.webm" },
      hero: "bleed",
      heroAr: "2000/1116",
      summary: { // Felipe, Dec 5 2026: from housecallpro.com/about (founded 2013, 45,000+ businesses) + reported $1.1B valuation (2022)
        en: "Housecall Pro is the app that runs home-service businesses: an American SaaS platform, founded in 2013 and already a unicorn, used by more than 45,000 HVAC, plumbing, electrical and cleaning companies to schedule, dispatch, quote, invoice and get paid. Since 2026 I've been its Senior Visual Designer, across brand, social and AI production.",
        pt: "A Housecall Pro é o app que faz rodar empresas de serviços residenciais: um SaaS americano, fundado em 2013 e já unicórnio, usado por mais de 45 mil empresas de climatização, encanamento, elétrica e limpeza para agendar, despachar equipes, orçar, faturar e receber. Desde 2026 sou Senior Visual Designer lá, em marca, social e produção com IA.",
        es: "Housecall Pro es la app que hace funcionar a las empresas de servicios para el hogar: un SaaS estadounidense, fundado en 2013 y ya unicornio, que usan más de 45 mil empresas de climatización, plomería, electricidad y limpieza para agendar, despachar equipos, cotizar, facturar y cobrar. Desde 2026 soy Senior Visual Designer ahí, en marca, social y producción con IA." },
      layout: "loose", grid: "fluxo",
      gallery: [
        { chapter: { en: "01 · The brand", pt: "01 · A marca", es: "01 · La marca" }, kicker: { en: "Lettering · stop motion", pt: "Lettering · stop motion", es: "Lettering · stop motion" },
          head: { en: "Everything to run and *grow your business.*", pt: "Everything to run and *grow your business.*", es: "Everything to run and *grow your business.*" } },
        { video: "images/top50/everything-stopmotion.mp4", webm: "images/top50/everything-stopmotion.webm", poster: "images/top50/everything-stopmotion-poster.jpg", ar: "16/9", col: 6, span: 7, caption: { en: "Stop motion — the line, letter by letter", pt: "Stop motion — a frase, letra por letra", es: "Stop motion — la frase, letra por letra" } },
      ],
      cases: [
        {
          // Full name "Top 50 Unforgettable Home Service Brand Names"; under the Housecall Pro umbrella it is "Top 50 Brands" (Felipe, Nov 13 2026)
          slug: "top-50",
          title: "Top 50 Brands",
          type: "campaign",
          year: "2026",
          scope: { en: "Brand identity // Social // AI production", pt: "Identidade de marca // Social // Produção com IA", es: "Identidad de marca // Social // Producción con IA" },
          role: { en: "Campaign logo, key visual, AI van and films, social system, winners carousels and kit", pt: "Logo da campanha, key visual, van e filmes com IA, sistema de social, carrosséis dos vencedores e kit", es: "Logo de la campaña, key visual, van y videos con IA, sistema de social, carruseles de ganadores y kit" },
          deliverables: { en: "Campaign logo, type system, van renders, films, social, email and finalist kit", pt: "Logo da campanha, sistema tipográfico, vans, filmes, social, e-mail e kit dos finalistas", es: "Logo de la campaña, sistema tipográfico, vans, videos, social, email y kit de finalistas" },
          tools: ["Adobe CC", "*Flora.AI", "*Claude Code"],
          summary: {
            en: "Housecall Pro let the public vote for America's 50 most unforgettable home-service business names. The campaign needed a trade-shop badge, loud on a van and clean on a phone. Almost all of it was made with AI in Flora: logo, vans and films.",
            pt: "A Housecall Pro abriu uma votação pública pra eleger os 50 nomes de empresas de serviços residenciais mais inesquecíveis dos EUA. A campanha pedia um selo com cara de oficina, que gritasse numa van e ficasse limpo no celular. Quase tudo saiu de IA, no Flora: logo, vans e filmes.", es: "Housecall Pro abrió una votación pública para elegir los 50 nombres de empresas de servicios para el hogar más inolvidables de EE. UU. La campaña pedía un sello con aire de taller, que gritara en una van y se viera limpio en el celular. Casi todo salió de la IA, en Flora: logo, vans y videos.",
          },
          stats: [
            [{ en: "1,340", pt: "1.340", es: "1.340" }, { en: "Names submitted", pt: "Nomes inscritos", es: "Nombres inscritos" }],
            ["460+", { en: "In the first 6 hours", pt: "Nas primeiras 6 horas", es: "En las primeras 6 horas" }],
            ["50", { en: "Unforgettable names", pt: "Nomes inesquecíveis", es: "Nombres inolvidables" }],
            ["4", { en: "Press outlets", pt: "Veículos de imprensa", es: "Medios de prensa" }],
          ],
          // Lettering only, its blue texture taken out so it sits on the page (Felipe, Nov 13 2026)
          image: "images/top50/cover-lettering.png",
          heroAr: "2000/1047",
          layout: "loose", grid: "fluxo",
          gallery: [
            { chapter: { en: "01 · Idea", pt: "01 · Ideia", es: "01 · Idea" }, kicker: { en: "Crowdsourced naming · public vote", pt: "Nomes enviados pelo público · voto popular", es: "Nombres enviados por el público · votación abierta" },
              head: { en: "Your company name belongs on *this list.*", pt: "O nome da sua empresa tem que estar *nessa lista.*", es: "El nombre de tu empresa tiene que estar *en esta lista.*" },
              text: { en: "Pros submitted their business names on a landing page and the public voted for the 50 most unforgettable. 1,340 names came in, more than 460 in the first six hours.", pt: "Os profissionais inscreveram o nome das suas empresas numa landing page, e o público votou nos 50 mais inesquecíveis. Chegaram 1.340 nomes, mais de 460 nas primeiras seis horas.", es: "Los profesionales inscribieron el nombre de su empresa en una landing page y el público votó por los 50 más inolvidables. Llegaron 1.340 nombres, más de 460 en las primeras seis horas." } },
            { chapter: { en: "02 · Key visual", pt: "02 · Key visual", es: "02 · Key visual" }, kicker: { en: "The logo, born in Flora", pt: "Um logo que nasceu no Flora", es: "Un logo que nació en Flora" },
              head: { en: "A trade-shop badge, *re-lettered by AI.*", pt: "Um selo de oficina, *com lettering refeito por IA.*", es: "Un sello de taller, *con lettering rehecho por IA.*" },
              text: { en: "Twenty-odd directions on one Flora canvas. The winner started as a vintage badge, re-lettered with AI, then redrawn by hand as vector with a crossed hammer and wrench.", pt: "Umas vinte direções num canvas só do Flora. A vencedora começou como um selo vintage, ganhou lettering novo com IA e depois foi redesenhada à mão em vetor, com martelo e chave cruzados.", es: "Unas veinte direcciones en un solo canvas de Flora. La ganadora arrancó como un sello vintage, recibió lettering nuevo con IA y después se redibujó a mano en vector, con martillo y llave cruzados." },
              pills: ["*Flora.AI", "Adobe CC"] },
            { src: "images/top50/explorations.jpg", ar: "1/1", col: 1, span: 6, caption: { en: "Twenty-odd directions, side by side", pt: "Umas vinte direções, lado a lado", es: "Unas veinte direcciones, lado a lado" } },
            { src: "images/top50/flora.jpg", ar: "1600/1477", col: 7, span: 6, caption: { en: "The Flora canvas", pt: "O canvas no Flora", es: "El canvas en Flora" } },
            { src: "images/top50/lockups.png", ar: "2000/831", col: 1, span: 12, caption: { en: "Main and stacked lockups", pt: "Assinaturas principal e empilhada", es: "Firmas principal y apilada" } },
            // Process steps as one narrower strip, with breathing room on both sides
            { strip: [1, 2, 3, 4, 5].map(k => ({ src: `images/top50/logo-step-${k}.jpg`, ar: "960/735" })), narrow: true, col: 1, span: 12 },
            { src: "images/top50/type-gin.png", ar: "16/9", col: 1, span: 6, caption: { en: "Gin, for headlines and the countdown", pt: "Gin, para títulos e a contagem regressiva", es: "Gin, para títulos y la cuenta regresiva" } },
            { src: "images/top50/type-citrus.png", ar: "16/9", col: 7, span: 6, caption: { en: "Citrus Gothic, the everyday voice", pt: "Citrus Gothic, a voz do dia a dia", es: "Citrus Gothic, la voz del día a día" } },
            { chapter: { en: "03 · The van", pt: "03 · A van", es: "03 · La van" }, kicker: { en: "Photo → Flora.AI → film", pt: "Foto → Flora.AI → filme", es: "Foto → Flora.AI → video" },
              head: { en: "No van was wrapped in the *making of this campaign.*", pt: "Nenhuma van foi envelopada durante *a produção desta campanha.*", es: "Ninguna van fue rotulada durante *la producción de esta campaña.*" },
              text: { en: "A real white van became the plate: repainted in Housecall navy, wrapped with the crest and tagline, then put in motion, all in Flora.", pt: "Uma van branca de verdade virou a base: ganhou o azul Housecall, foi envelopada com o brasão e a assinatura e depois entrou em movimento, tudo no Flora.", es: "Una van blanca de verdad fue la base: se repintó con el azul Housecall, se rotuló con el escudo y el eslogan y después se puso en movimiento, todo en Flora." } },
            // Process steps as one narrower strip, with breathing room on both sides
            { strip: [1, 2, 3, 4, 5, 6].map(k => ({ src: `images/top50/van-step-${k}.jpg`, ar: "960/735" })), narrow: true, col: 1, span: 12 },
            { flip: [
                { src: "images/top50/van-plate-back.jpg", ar: "2000/1116", caption: { en: "Plate — rear doors", pt: "Base — portas traseiras", es: "Base — puertas traseras" } },
                { src: "images/top50/van-logo-back.jpg", ar: "2000/1116", caption: { en: "Logo applied — rear doors", pt: "Logo aplicado — portas traseiras", es: "Logo aplicado — puertas traseras" } },
                { src: "images/top50/van-plate-hood.jpg", ar: "2000/1116", caption: { en: "Plate — hood", pt: "Base — capô", es: "Base — capó" } },
                { src: "images/top50/van-logo-hood.jpg", ar: "2000/1116", caption: { en: "Logo applied — hood", pt: "Logo aplicado — capô", es: "Logo aplicado — capó" } },
              ], col: 1, span: 12 },
            { src: "images/top50/van-hero.jpg", ar: "2000/1121", col: 1, span: 12, caption: { en: "The full wrap: crest, trades and “Trusted. Reliable. Unforgettable.”", pt: "O envelopamento completo: brasão, ofícios e “Trusted. Reliable. Unforgettable.”", es: "El rotulado completo: escudo, oficios y “Trusted. Reliable. Unforgettable.”" } },
            { chapter: { en: "04 · Social", pt: "04 · Social", es: "04 · Social" }, kicker: { en: "Launch · FAQ · countdown · voting", pt: "Lançamento · FAQ · contagem · votação", es: "Lanzamiento · FAQ · cuenta regresiva · votación" },
              head: { en: "From launch to the *last vote.*", pt: "Do lançamento ao *último voto.*", es: "Del lanzamiento al *último voto.*" },
              text: { en: "One system for every step: a rules FAQ, a countdown, the voting launch, a finalist kit and an email for the 50 who made it.", pt: "Um sistema só pra todas as etapas: FAQ das regras, contagem regressiva, abertura da votação, kit dos finalistas e um e-mail pros 50 que chegaram lá.", es: "Un solo sistema para todas las etapas: FAQ de las reglas, cuenta regresiva, apertura de la votación, kit de finalistas y un email para los 50 que llegaron." } },
            { marquee: [1, 2, 3, 4, 5, 6, 7].map(k => ({ src: `images/top50/carousel-0${k}.jpg`, ar: "1200/1500" })),
              col: 1, span: 12, caption: { en: "FAQ carousel: everything you need to know", pt: "Carrossel de FAQ: tudo o que você precisa saber", es: "Carrusel de FAQ: todo lo que necesitas saber" } },
            { src: "images/top50/countdown-ig.jpg", ar: "1200/1500", col: 1, span: 4, caption: { en: "Countdown, Instagram", pt: "Contagem regressiva, Instagram", es: "Cuenta regresiva, Instagram" } },
            { src: "images/top50/countdown-fb.jpg", ar: "2000/1045", col: 5, span: 8, caption: { en: "Countdown, Facebook and LinkedIn", pt: "Contagem regressiva, Facebook e LinkedIn", es: "Cuenta regresiva, Facebook y LinkedIn" } },
            { src: "images/top50/voting-open.jpg", ar: "2000/1045", col: 1, span: 12, caption: { en: "Voting has opened", pt: "A votação está aberta", es: "La votación está abierta" } },
            { src: "images/top50/vote-for.jpg", ar: "2000/1045", col: 1, span: 6, caption: { en: "Finalist kit: “We've been selected — vote for…”", pt: "Kit dos finalistas: “Fomos selecionados — vote em…”", es: "Kit de finalistas: “Fuimos seleccionados — vota por…”" } },
            { src: "images/top50/email-made-it.jpg", ar: "2000/666", col: 7, span: 6, caption: { en: "Email header for the 50 finalists", pt: "Header de e-mail para os 50 finalistas", es: "Header de email para los 50 finalistas" } },
            { chapter: { en: "05 · The 50 winners", pt: "05 · Os 50 vencedores", es: "05 · Los 50 ganadores" }, kicker: { en: "1080 × 1350 · six carousels", pt: "1080 × 1350 · seis carrosséis", es: "1080 × 1350 · seis carruseles" },
              head: { en: "Every name got *a slide of its own.*", pt: "Cada nome ganhou *um slide só seu.*", es: "Cada nombre tuvo *su propio slide.*" },
              text: { en: "Motherflushers Plumbing, Honey Go Fix It, Sprinklers and Stinkers: the names were the content. Six carousels gave each of the 50 winners its moment, and a kit of templates let the Pros show it off themselves.", pt: "Motherflushers Plumbing, Honey Go Fix It, Sprinklers and Stinkers: os nomes eram o conteúdo. Seis carrosséis deram a cada um dos 50 vencedores o seu momento, e um kit de templates deixou os próprios Pros mostrarem a conquista.", es: "Motherflushers Plumbing, Honey Go Fix It, Sprinklers and Stinkers: los nombres eran el contenido. Seis carruseles le dieron a cada uno de los 50 ganadores su momento, y un kit de plantillas dejó que los propios Pros lo mostraran." } },
            { strip: [12, 13, 31, 32, 48].map(k => ({ src: `images/top50/win-${k}.jpg`, ar: "1080/1350" })), col: 1, span: 12, caption: { en: "Winners #12, #13, #31, #32 and #48", pt: "Vencedores #12, #13, #31, #32 e #48", es: "Ganadores #12, #13, #31, #32 y #48" } },
            { chapter: { en: "06 · Films", pt: "06 · Filmes", es: "06 · Videos" }, kicker: "Flora.AI",
              head: { en: "The van, *in motion.*", pt: "A van, *em movimento.*", es: "La van, *en movimiento.*" },
              text: { en: "The shot list was written as one cinematic prompt and cut in four; stills from the shoot were resized for Stories.", pt: "A decupagem virou um prompt cinematográfico só, cortado em quatro; os stills da produção foram adaptados pra Stories.", es: "La lista de planos se convirtió en un solo prompt cinematográfico, cortado en cuatro; los stills de la producción se adaptaron para Stories." } },
            { video: "images/top50/film-van.mp4", webm: "images/top50/film-van.webm", poster: "images/top50/film-van-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Film — the van in motion", pt: "Filme — a van em movimento", es: "Video — la van en movimiento" } },
            { src: "images/top50/van-scene.jpg", ar: "1080/1920", col: 1, span: 4 },
            { src: "images/top50/van-worker.jpg", ar: "1080/1920", col: 5, span: 4 },
            { src: "images/top50/van-branding.jpg", ar: "1080/1920", col: 9, span: 4 },
          ],
        },
        {
          // The Home Depot × Housecall Pro: paid launch creative for the Pro Business Hub app (Felipe's Behance panels, Nov 13 2026).
          // It wears the material's own look: the panels' warm grey page, near-black ink and Home Depot orange.
          slug: "the-home-depot-pilot",
          title: "The Home Depot (Pilot)",
          type: "campaign",
          year: "2026",
          theme: { bg: "#edebe7", fg: "#1c1d1f", mute: "#5f5f5f", line: "#c9c5be", panel: "#e2dfd9", accent: "#f96302" },
          scope: { en: "Paid launch creative // Meta // Yahoo", pt: "Criação da campanha de lançamento // Meta // Yahoo", es: "Creatividad de lanzamiento // Meta // Yahoo" },
          role: { en: "Lead designer on the paid creative: concept, imagery, layout system, production", pt: "Designer líder da mídia paga: conceito, imagem, sistema de layout, produção", es: "Diseñador líder de la pauta paga: concepto, imagen, sistema de layout, producción" },
          deliverables: { en: "30 ad units in 10 formats and 3 concepts: Meta feed and stories, Yahoo billboard, display and mobile", pt: "30 peças em 10 formatos e 3 conceitos: feed e stories na Meta, billboard no Yahoo, display e mobile", es: "30 piezas en 10 formatos y 3 conceptos: feed y stories en Meta, billboard en Yahoo, display y mobile" },
          summary: {
            en: "Housecall Pro and The Home Depot launched Pro Business Hub, a free co-branded business app for Pro Xtra members. I designed the paid ad inventory that introduced it: four creative rounds in seventeen days, from first concept to a 30-unit set across Meta and Yahoo. Live on September 1.",
            pt: "A Housecall Pro e a The Home Depot lançaram o Pro Business Hub, um app de gestão gratuito e co-branded para os membros do Pro Xtra. Eu desenhei a mídia paga que apresentou o app: quatro rodadas de criação em dezessete dias, do primeiro conceito a um conjunto de 30 peças na Meta e no Yahoo. No ar em 1º de setembro.",
            es: "Housecall Pro y The Home Depot lanzaron Pro Business Hub, una app de gestión gratuita y co-branded para los miembros de Pro Xtra. Diseñé la pauta paga que la presentó: cuatro rondas creativas en diecisiete días, del primer concepto a un set de 30 piezas en Meta y Yahoo. Al aire el 1 de septiembre.",
          },
          stats: [
            ["17", { en: "Days from first concept to sign-off", pt: "Dias do primeiro conceito à aprovação", es: "Días del primer concepto a la aprobación" }],
            ["4", { en: "Creative rounds", pt: "Rodadas de criação", es: "Rondas creativas" }],
            ["30", { en: "Ad units in 10 formats", pt: "Peças em 10 formatos", es: "Piezas en 10 formatos" }],
            ["~900", { en: "Pros enrolled in the pilot", pt: "Pros inscritos no piloto", es: "Pros inscritos en el piloto" }],
          ],
          image: "images/hcp-thd/billboard-1.jpg",
          heroAr: "1960/504",
          layout: "loose", grid: "fluxo",
          gallery: [
            { chapter: { en: "01 · Brief", pt: "01 · Briefing", es: "01 · Brief" }, kicker: { en: "Two brands · one app", pt: "Duas marcas · um app", es: "Dos marcas · una app" },
              head: { en: "Two brands, one app, *one month* to launch.", pt: "Duas marcas, um app, *um mês* pro lançamento.", es: "Dos marcas, una app, *un mes* para el lanzamiento." },
              text: { en: "Pro Business Hub puts Housecall Pro's estimates, scheduling and invoicing inside a free app for Home Depot Pros, with Home Depot prices built into every estimate. The pilot opened in three stores on September 1 and the ads had to be ready first. They had to sell a new product, read unmistakably as The Home Depot and still say “powered by Housecall Pro”, through two creative teams and two sets of brand rules.",
                pt: "O Pro Business Hub coloca orçamento, agenda e faturamento da Housecall Pro dentro de um app gratuito para os Pros da Home Depot, com os preços da Home Depot em cada orçamento. O piloto abriu em três lojas em 1º de setembro e as peças tinham que estar prontas antes. Elas precisavam vender um produto novo, ser Home Depot sem dúvida nenhuma e ainda dizer “powered by Housecall Pro”, passando por dois times de criação e dois manuais de marca.",
                es: "Pro Business Hub pone los presupuestos, la agenda y la facturación de Housecall Pro dentro de una app gratuita para los Pros de Home Depot, con los precios de Home Depot en cada presupuesto. El piloto abrió en tres tiendas el 1 de septiembre y las piezas tenían que estar listas antes. Debían vender un producto nuevo, ser Home Depot sin duda alguna y aun así decir “powered by Housecall Pro”, pasando por dos equipos creativos y dos manuales de marca." },
              pills: [
                { en: "The partner's orange leads", pt: "O laranja do parceiro na frente", es: "El naranja del socio adelante" },
                { en: "Bright, clean imagery", pt: "Imagem clara e limpa", es: "Imagen clara y limpia" },
                { en: "AI only where the rules allow", pt: "IA só onde as regras deixam", es: "IA solo donde las reglas lo permiten" },
                { en: "The product as the hero", pt: "O produto como herói", es: "El producto como héroe" },
                { en: "Claims cleared by legal", pt: "Claims aprovados pelo jurídico", es: "Claims aprobados por legal" },
              ] },
            { chapter: { en: "02 · Process", pt: "02 · Processo", es: "02 · Proceso" }, kicker: { en: "Aug 5 to Aug 21, 2026", pt: "De 5 a 21 de agosto de 2026", es: "Del 5 al 21 de agosto de 2026" },
              head: { en: "Four rounds, *one direction.*", pt: "Quatro rodadas, *uma direção.*", es: "Cuatro rondas, *una dirección.*" },
              text: { en: "Each round answered the feedback from the one before. The fastest way to agreement was to put finished-looking options on the table, early and often.", pt: "Cada rodada respondia ao feedback da anterior. O caminho mais rápido até o acordo foi pôr na mesa opções com cara de peça pronta, cedo e sempre.", es: "Cada ronda respondía al feedback de la anterior. El camino más rápido al acuerdo fue poner sobre la mesa opciones con cara de pieza terminada, temprano y seguido." } },
            { text: { en: "Round 1 · Aug 5 — Eight concepts overnight. Partner feedback: too AI.", pt: "Rodada 1 · 5 ago — Oito conceitos de um dia pro outro. O parceiro achou “IA demais”.", es: "Ronda 1 · 5 ago — Ocho conceptos de un día para otro. El socio los encontró “demasiado IA”." }, col: 1, span: 12 },
            { src: "images/hcp-thd/r1-1.jpg", ar: "550/550", col: 1, span: 4, caption: { en: "Prices in the estimate", pt: "Preços no orçamento", es: "Precios en el presupuesto" } },
            { src: "images/hcp-thd/r1-2.jpg", ar: "548/550", col: 5, span: 4, caption: { en: "Get paid before the truck", pt: "Receba antes de voltar pra caminhonete", es: "Cobra antes de volver a la camioneta" } },
            { src: "images/hcp-thd/r1-3.jpg", ar: "550/550", col: 9, span: 4, caption: { en: "Invoice tonight", pt: "Fature hoje à noite", es: "Factura esta noche" } },
            { text: { en: "Round 2 · Aug 11 — Back to real light: photography, warmer grading, less Housecall blue.", pt: "Rodada 2 · 11 ago — De volta à luz de verdade: fotografia, cor mais quente, menos azul Housecall.", es: "Ronda 2 · 11 ago — De vuelta a la luz real: fotografía, color más cálido, menos azul Housecall." }, col: 1, span: 12 },
            { src: "images/hcp-thd/r2-1.jpg", ar: "550/550", col: 1, span: 4, caption: { en: "A · Phone in hand", pt: "A · Celular na mão", es: "A · Celular en la mano" } },
            { src: "images/hcp-thd/r2-2.jpg", ar: "548/550", col: 5, span: 4, caption: { en: "B · Floating UI", pt: "B · Interface flutuante", es: "B · Interfaz flotante" } },
            { src: "images/hcp-thd/r2-3.jpg", ar: "550/550", col: 9, span: 4, caption: { en: "C · Pro focused", pt: "C · Foco no Pro", es: "C · Foco en el Pro" } },
            { text: { en: "Round 3 · Aug 12–14 — The charcoal panel: the photo on top, the message below. The move that unlocked the system.", pt: "Rodada 3 · 12–14 ago — O painel grafite: a foto em cima, a mensagem embaixo. A virada que destravou o sistema.", es: "Ronda 3 · 12–14 ago — El panel grafito: la foto arriba, el mensaje abajo. El giro que destrabó el sistema." }, col: 1, span: 12 },
            { src: "images/hcp-thd/r3-1.jpg", ar: "838/838", col: 1, span: 6, caption: { en: "Product close-up", pt: "Close no produto", es: "Primer plano del producto" } },
            { src: "images/hcp-thd/r3-2.jpg", ar: "838/838", col: 7, span: 6, caption: { en: "Job progress card", pt: "Card de andamento da obra", es: "Tarjeta de avance de la obra" } },
            { text: { en: "Round 4 · Aug 17 — Headlines that clear legal, cut to three concepts.", pt: "Rodada 4 · 17 ago — Títulos que passam no jurídico, cortados para três conceitos.", es: "Ronda 4 · 17 ago — Títulos que pasan por legal, reducidos a tres conceptos." }, col: 1, span: 12 },
            { src: "images/hcp-thd/r4-1.jpg", ar: "550/550", col: 1, span: 4, caption: { en: "Launch news", pt: "Notícia de lançamento", es: "Noticia de lanzamiento" } },
            { src: "images/hcp-thd/r4-2.jpg", ar: "548/550", col: 5, span: 4, caption: { en: "Introducing", pt: "Apresentando", es: "Presentando" } },
            { src: "images/hcp-thd/r4-3.jpg", ar: "550/550", col: 9, span: 4, caption: { en: "Time saved", pt: "Tempo ganho", es: "Tiempo ganado" } },
            { chapter: { en: "03 · The product", pt: "03 · O produto", es: "03 · El producto" }, kicker: { en: "Real UI only · readable at 300 × 50", pt: "Só interface real · legível em 300 × 50", es: "Solo interfaz real · legible en 300 × 50" },
              head: { en: "The product, *on every screen.*", pt: "O produto, *em cada tela.*", es: "El producto, *en cada pantalla.*" },
              text: { en: "Every phone shows real Pro Business Hub screens: estimates, purchase orders, job schedules. Composited by hand to match angle, light and reflections, in a placement workflow built to repeat across every format.", pt: "Todo celular mostra telas reais do Pro Business Hub: orçamentos, pedidos de compra, agenda de obras. Montadas à mão para casar ângulo, luz e reflexos, num fluxo de aplicação feito pra se repetir em todos os formatos.", es: "Cada celular muestra pantallas reales de Pro Business Hub: presupuestos, órdenes de compra, agenda de obras. Montadas a mano para igualar ángulo, luz y reflejos, en un flujo de aplicación pensado para repetirse en todos los formatos." } },
            { src: "images/hcp-thd/craft-1.jpg", ar: "1274/1418", col: 1, span: 5 },
            { src: "images/hcp-thd/craft-2.jpg", ar: "1106/690", col: 6, span: 7 },
            { src: "images/hcp-thd/craft-3.jpg", ar: "1106/692", col: 1, span: 12 },
            { chapter: { en: "04 · The system", pt: "04 · O sistema", es: "04 · El sistema" }, kicker: { en: "Meta · Yahoo · display · mobile", pt: "Meta · Yahoo · display · mobile", es: "Meta · Yahoo · display · mobile" },
              head: { en: "Three concepts, *ten formats.*", pt: "Três conceitos, *dez formatos.*", es: "Tres conceptos, *diez formatos.*" },
              text: { en: "Win More Jobs, Limited-Time Free Offer, Invoice and Get Paid. One rule carries them all: the photo above, the charcoal panel below, the lockup bottom right.", pt: "Win More Jobs, Limited-Time Free Offer, Invoice and Get Paid. Uma regra leva todos: a foto em cima, o painel grafite embaixo, a assinatura no canto inferior direito.", es: "Win More Jobs, Limited-Time Free Offer, Invoice and Get Paid. Una sola regla los lleva a todos: la foto arriba, el panel grafito abajo, la firma en la esquina inferior derecha." } },
            { device: "iphone", src: "images/hcp-thd/story-1.jpg", ar: "508/904", col: 1, span: 4, caption: { en: "Meta stories 1080 × 1920", pt: "Stories Meta 1080 × 1920", es: "Stories Meta 1080 × 1920" } },
            { device: "iphone", src: "images/hcp-thd/story-2.jpg", ar: "504/904", col: 5, span: 4 },
            { device: "iphone", src: "images/hcp-thd/story-3.jpg", ar: "508/904", col: 9, span: 4 },
            { src: "images/hcp-thd/feed-1.jpg", ar: "784/784", col: 1, span: 4, caption: { en: "Meta feed 1080 × 1080", pt: "Feed Meta 1080 × 1080", es: "Feed Meta 1080 × 1080" } },
            { src: "images/hcp-thd/feed-2.jpg", ar: "784/784", col: 5, span: 4 },
            { src: "images/hcp-thd/feed-3.jpg", ar: "784/784", col: 9, span: 4 },
            { src: "images/hcp-thd/billboard-2.jpg", ar: "1960/504", col: 1, span: 12, caption: { en: "Yahoo billboard 970 × 250", pt: "Billboard Yahoo 970 × 250", es: "Billboard Yahoo 970 × 250" } },
            { src: "images/hcp-thd/billboard-3.jpg", ar: "1960/504", col: 1, span: 12 },
            { src: "images/hcp-thd/display-1.jpg", ar: "420/840", col: 1, span: 3, caption: { en: "Display 300 × 600", pt: "Display 300 × 600", es: "Display 300 × 600" } },
            { src: "images/hcp-thd/display-2.jpg", ar: "420/840", col: 4, span: 3 },
            { src: "images/hcp-thd/display-3.jpg", ar: "256/840", col: 7, span: 2, caption: { en: "160 × 600", pt: "160 × 600", es: "160 × 600" } },
            { src: "images/hcp-thd/display-4.jpg", ar: "256/840", col: 9, span: 1 },
            { src: "images/hcp-thd/display-5.jpg", ar: "520/432", col: 10, span: 3, caption: { en: "300 × 250", pt: "300 × 250", es: "300 × 250" } },
            { src: "images/hcp-thd/leader-1.jpg", ar: "1520/188", col: 1, span: 12, caption: { en: "Leaderboard 728 × 90", pt: "Leaderboard 728 × 90", es: "Leaderboard 728 × 90" } },
            { src: "images/hcp-thd/leader-2.jpg", ar: "1520/188", col: 1, span: 12 },
          ],
        },
        {
          // Organic social, Apr 2026 on (Felipe's case pages, Nov 13 2026). It is the Housecall Pro brand itself
          // (Denim + Golden Hour), so it keeps the brand page's colours.
          slug: "social-media",
          title: "Social Media",
          type: "campaign",
          year: "2026",
          scope: { en: "Organic social // Template system // Automation", pt: "Social orgânico // Sistema de templates // Automação", es: "Social orgánico // Sistema de plantillas // Automatización" },
          role: { en: "Owner of organic social design: carousels, statics, events, seasonal and customer stories", pt: "Responsável pelo design do social orgânico: carrosséis, posts estáticos, eventos, datas sazonais e histórias de clientes", es: "Responsable del diseño del social orgánico: carruseles, posts estáticos, eventos, fechas de temporada e historias de clientes" },
          deliverables: { en: "Feed design for Facebook, Instagram and LinkedIn, the master template and the production tooling", pt: "Design do feed no Facebook, Instagram e LinkedIn, o template mestre e as ferramentas de produção", es: "Diseño del feed en Facebook, Instagram y LinkedIn, la plantilla maestra y las herramientas de producción" },
          tools: ["Adobe CC", "ExtendScript", "*Claude Code", "Google Sheets", "Monday.com"],
          summary: {
            en: "I took over Housecall Pro's organic social design in April 2026, standardized it into one template system, and then automated the most time-heavy format: a weekly customer story carousel now goes from a calendar row to an editable five-slide Photoshop file in minutes.",
            pt: "Assumi o design do social orgânico da Housecall Pro em abril de 2026, padronizei tudo num sistema de templates só e depois automatizei o formato que mais tomava tempo: o carrossel semanal de história de cliente agora sai de uma linha do calendário para um arquivo de Photoshop editável, com cinco slides, em minutos.",
            es: "Asumí el diseño del social orgánico de Housecall Pro en abril de 2026, lo estandaricé en un solo sistema de plantillas y después automaticé el formato que más tiempo tomaba: el carrusel semanal de historia de cliente ahora pasa de una fila del calendario a un archivo de Photoshop editable, con cinco slides, en minutos.",
          },
          stats: [
            [{ en: "2 wks", pt: "2 sem.", es: "2 sem." }, { en: "From my first day to the first set live", pt: "Do primeiro dia ao primeiro post no ar", es: "Del primer día al primer post al aire" }],
            ["61", { en: "Deliverables in July, up from 9 in April", pt: "Entregas em julho, contra 9 em abril", es: "Entregas en julio, frente a 9 en abril" }],
            ["23 / 23", { en: "October posts delivered (8 carousels, 14 videos, 1 other)", pt: "Posts de outubro entregues (8 carrosséis, 14 vídeos, 1 outro)", es: "Posts de octubre entregados (8 carruseles, 14 videos, 1 otro)" }],
            ["1 → 5", { en: "One calendar row, a five-slide carousel", pt: "Uma linha do calendário, um carrossel de cinco slides", es: "Una fila del calendario, un carrusel de cinco slides" }],
          ],
          image: "images/hcp-social/faq-grid.jpg",
          heroAr: "1992/1652",
          layout: "loose", grid: "fluxo",
          gallery: [
            // Simplified Dec 2 2026 (Felipe: "simplificar"): three chapters, no repeated strips, no Winter Summit / Halloween
            // (he dropped both Nov 15 2026), the bar chart folded into the numbers above.
            { chapter: { en: "01 · Brief", pt: "01 · Briefing", es: "01 · Brief" }, kicker: { en: "Facebook · Instagram · LinkedIn", pt: "Facebook · Instagram · LinkedIn", es: "Facebook · Instagram · LinkedIn" },
              head: { en: "Own the feed, *then make it faster.*", pt: "Assumir o feed e *depois acelerar.*", es: "Hacerse cargo del feed y *después acelerar.*" },
              text: { en: "When I joined, every post started from a blank file. The job grew from designing posts to owning how they get made.", pt: "Quando entrei, cada post começava de um arquivo em branco. O trabalho cresceu de desenhar posts para cuidar de como eles são feitos.", es: "Cuando entré, cada post empezaba en un archivo en blanco. El trabajo pasó de diseñar posts a cuidar cómo se hacen." } },
            { roll: [12, 13, 31, 32, 48].map(k => ({ src: `images/top50/win-${k}.jpg`, ar: "1080/1350" })), auto: true,
              name: { en: "Top 50 Unforgettable Brand Names · winners", pt: "Top 50 Unforgettable Brand Names · vencedores", es: "Top 50 Unforgettable Brand Names · ganadores" },
              caption: { en: "Five slides, each winner with its own logo", pt: "Cinco slides, cada vencedor com o próprio logo", es: "Cinco slides, cada ganador con su propio logo" } },
            { chapter: { en: "02 · Automation", pt: "02 · Automação", es: "02 · Automatización" }, kicker: { en: "October 2026", pt: "Outubro de 2026", es: "Octubre de 2026" },
              head: { en: "One calendar row, *five slides.*", pt: "Uma linha do calendário, *cinco slides.*", es: "Una fila del calendario, *cinco slides.*" },
              text: { en: "A Photoshop fill script and a Claude skill read the calendar row, write the slides, place real photos and save the file. A designer reviews and ships every one.", pt: "Um script de Photoshop e uma skill do Claude leem a linha do calendário, escrevem os slides, colocam fotos reais e salvam o arquivo. Um designer revisa e publica cada um.", es: "Un script de Photoshop y una skill de Claude leen la fila del calendario, escriben los slides, colocan fotos reales y guardan el archivo. Un diseñador revisa y publica cada uno." } },
            { src: "images/hcp-social/story-cranford.jpg", ar: "2000/500", col: 1, span: 12 },
            { src: "images/hcp-social/story-marer.jpg", ar: "2000/500", col: 1, span: 12 },
            { src: "images/hcp-social/story-guedes.jpg", ar: "2000/500", col: 1, span: 12 },
            { src: "images/hcp-social/story-hirthe.jpg", ar: "2000/500", col: 1, span: 12, caption: { en: "Customer stories · October. Four Pros, four weeks, the same five-slide template", pt: "Histórias de cliente · outubro. Quatro Pros, quatro semanas, o mesmo template de cinco slides", es: "Historias de cliente · octubre. Cuatro Pros, cuatro semanas, la misma plantilla de cinco slides" } },
            { chapter: { en: "03 · The feed", pt: "03 · O feed", es: "03 · El feed" }, kicker: { en: "April to October 2026", pt: "Abril a outubro de 2026", es: "Abril a octubre de 2026" },
              head: { en: "One system, *every kind of post.*", pt: "Um sistema, *todo tipo de post.*", es: "Un sistema, *todo tipo de post.*" },
              text: { en: "Customer stories, events, trade days and feature explainers, all on the same grid.", pt: "Histórias de clientes, eventos, datas dos ofícios e explicações de funcionalidades, tudo no mesmo grid.", es: "Historias de clientes, eventos, días de los oficios y explicaciones de funciones, todo en la misma grilla." } },
            { src: "images/hcp-social/hvac.jpg", ar: "1026/1400", col: 1, span: 4, caption: { en: "Trade explainer · April", pt: "Explicação de ofício · abril", es: "Explicación de oficio · abril" } },
            { src: "images/hcp-social/spring-summit.jpg", ar: "1080/1350", col: 5, span: 4, caption: { en: "Event lineup · June", pt: "Line-up de evento · junho", es: "Line-up de evento · junio" } },
            { src: "images/hcp-social/tradesmen.jpg", ar: "1080/1350", col: 9, span: 4, caption: { en: "Trade celebration · September", pt: "Homenagem aos ofícios · setembro", es: "Homenaje a los oficios · septiembre" } },
            { src: "images/hcp-social/fire-week.jpg", ar: "2400/500", col: 1, span: 12, caption: { en: "Fire Prevention Week · October. Six slides", pt: "Fire Prevention Week · outubro. Seis slides", es: "Fire Prevention Week · octubre. Seis slides" } },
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
            ], caption: { en: "12 feed posts · May to August 2026", pt: "12 posts de feed · maio a agosto de 2026", es: "12 posts de feed · mayo a agosto de 2026" } },
          ],
        },
        {
          // Black Friday & More (renamed from "Black Friday & the Holidays", Felipe Nov 19 2026): the 2026 end-of-year promo (Felipe, Nov 19 2026). Built while it is still running, so
          // `comingSoon` keeps it locked on the public site ("Coming soon" row) until Felipe releases it, likely on Black Friday.
          // Everything here comes from the approved set (shared Final folder, approved Nov 13 2026) and the project's own rounds.
          slug: "holidays",
          title: "Black Friday & More",
          // Unlocks by itself on Thursday Nov 26 2026, 00:00 São Paulo, the day before Black Friday (Felipe, Nov 19 2026)
          comingSoon: "2026-11-26T00:00:00-03:00",
          type: "campaign",
          year: "2026",
          // The set's own look: Carbon page, Satin Finish type, Golden Hour accent
          theme: { bg: "#13181A", fg: "#F0F4F7", mute: "#9AA4AA", line: "#2B3336", panel: "#1B2124", accent: "#FF9B24" },
          scope: { en: "Paid social // Email // Organic // Lifecycle", pt: "Mídia paga // E-mail // Orgânico // CRM", es: "Pauta paga // Email // Orgánico // CRM" },
          role: { en: "Designer: layout system and production of the holiday set", pt: "Designer: sistema de layout e produção do pacote de fim de ano", es: "Diseñador: sistema de layout y producción del paquete de fin de año" },
          deliverables: { en: "65 approved files: paid Meta in 9:16, 4:5 and 1.91:1, email heroes, organic posts and lifecycle banners", pt: "65 arquivos aprovados: Meta pago em 9:16, 4:5 e 1.91:1, heroes de e-mail, posts orgânicos e banners de CRM", es: "65 archivos aprobados: Meta pago en 9:16, 4:5 y 1.91:1, heroes de email, posts orgánicos y banners de CRM" },
          tools: ["Adobe CC", "*Flora.AI", "*Claude Code"],
          summary: {
            en: "Housecall Pro's end-of-year promo ran across four moments: Black Friday, Cyber Monday, Small Business Saturday and New Year's. I designed the holiday set: one offer, 50% off your first three months, carried by one system that changes its mood with each holiday.",
            pt: "A promoção de fim de ano da Housecall Pro passou por quatro momentos: Black Friday, Cyber Monday, Small Business Saturday e Ano Novo. Eu desenhei o pacote de fim de ano: uma oferta só, 50% off nos três primeiros meses, levada por um sistema que muda de clima a cada data.",
            es: "La promoción de fin de año de Housecall Pro pasó por cuatro momentos: Black Friday, Cyber Monday, Small Business Saturday y Año Nuevo. Diseñé el paquete de fin de año: una sola oferta, 50% off en los tres primeros meses, llevada por un sistema que cambia de clima con cada fecha.",
          },
          stats: [
            ["65", { en: "Approved files across four moments", pt: "Arquivos aprovados em quatro momentos", es: "Archivos aprobados en cuatro momentos" }],
            ["16", { en: "Lifecycle email banners", pt: "Banners de e-mail de CRM", es: "Banners de email de CRM" }],
            ["4", { en: "Layout families in one system", pt: "Famílias de layout num sistema só", es: "Familias de layout en un solo sistema" }],
            ["9", { en: "Ads in the A/B test", pt: "Peças no teste A/B", es: "Piezas en el test A/B" }],
          ],
          image: "images/hcp-holidays/cover.jpg",
          heroAr: "2000/634",
          layout: "loose", grid: "fluxo",
          fold: 4,
          gallery: [
            { chapter: { en: "01 · Brief", pt: "01 · Briefing", es: "01 · Brief" }, kicker: { en: "One offer · four moments", pt: "Uma oferta · quatro momentos", es: "Una oferta · cuatro momentos" },
              head: { en: "One offer, *four holidays.*", pt: "Uma oferta, *quatro datas.*", es: "Una oferta, *cuatro fechas.*" },
              text: { en: "One line for every plan: 50% off your first three months, with 30 days of free onboarding coaching added after Cyber Monday. The creative had to carry it from November 16 to January 8, across paid social, email, organic posts and lifecycle email.",
                pt: "Uma linha só, igual pra todos os planos: 50% off nos três primeiros meses, com 30 dias de onboarding grátis depois da Cyber Monday. A criação tinha que segurar isso de 16 de novembro a 8 de janeiro, em mídia paga, e-mail, posts orgânicos e CRM.",
                es: "Una sola línea para todos los planes: 50% off en los tres primeros meses, con 30 días de onboarding gratis después del Cyber Monday. La creatividad tenía que sostenerla del 16 de noviembre al 8 de enero, en pauta paga, email, posts orgánicos y CRM." },
              pills: [
                { en: "Black Friday · 11/16 to 11/28", pt: "Black Friday · 16/11 a 28/11", es: "Black Friday · 16/11 al 28/11" },
                { en: "Small Business Saturday · 11/28", pt: "Small Business Saturday · 28/11", es: "Small Business Saturday · 28/11" },
                { en: "Cyber Monday · 11/28 to 11/30", pt: "Cyber Monday · 28/11 a 30/11", es: "Cyber Monday · 28/11 al 30/11" },
                { en: "New Year's · from 12/1", pt: "Ano Novo · a partir de 1/12", es: "Año Nuevo · desde el 1/12" },
              ] },
            { chapter: { en: "02 · System", pt: "02 · Sistema", es: "02 · Sistema" }, kicker: { en: "Door · Photo in the middle · Photo on top · Logo on top", pt: "Porta · Foto no meio · Foto em cima · Logo em cima", es: "Puerta · Foto al medio · Foto arriba · Logo arriba" },
              head: { en: "Built like a *job-site sign.*", pt: "Feito como uma *placa de obra.*", es: "Hecho como un *cartel de obra.*" },
              text: { en: "Pros don't run their business in a gift shop, so no confetti and no gift boxes. Worn paper, stamped type, tape and a plain black bar that reads like a label on a toolbox. The offer sits in that bar so it reads first, even in a fast scroll; one button and one code stack the same way in every size.",
                pt: "Os Pros não tocam o negócio numa loja de presentes, então nada de confete nem caixa de presente. Papel gasto, tipo carimbado, fita e uma barra preta que parece etiqueta de caixa de ferramentas. A oferta mora nessa barra pra ser lida primeiro, mesmo rolando rápido; um botão e um código empilhados do mesmo jeito em todo formato.",
                es: "Los Pros no manejan su negocio en una tienda de regalos, así que nada de confeti ni cajas de regalo. Papel gastado, tipografía de sello, cinta y una barra negra que se lee como la etiqueta de una caja de herramientas. La oferta vive en esa barra para leerse primero, incluso en un scroll rápido; un botón y un código apilados igual en cada formato." },
              pills: ["Headline Gothic ATF", "Manrope", "Golden Hour #FF9B24", "Carbon #13181A", "Blue #0065C1", "Denim #003A6D"] },
            { src: "images/hcp-holidays/bf-paid-v1-door-deep-45.jpg", ar: "1200/1500", col: 1, span: 3, caption: { en: "Door", pt: "Porta", es: "Puerta" } },
            { src: "images/hcp-holidays/cm-paid-v3-logo-in-date-45.jpg", ar: "1200/1500", col: 4, span: 3, caption: { en: "Photo in the middle", pt: "Foto no meio", es: "Foto al medio" } },
            { src: "images/hcp-holidays/bf-paid-v4-logo-in-date-45.jpg", ar: "1200/1500", col: 7, span: 3, caption: { en: "Photo on top", pt: "Foto em cima", es: "Foto arriba" } },
            { src: "images/hcp-holidays/cm-paid-v6-logo-top-45.jpg", ar: "1200/1500", col: 10, span: 3, caption: { en: "Logo on top", pt: "Logo em cima", es: "Logo arriba" } },

            { chapter: { en: "03 · Black Friday", pt: "03 · Black Friday", es: "03 · Black Friday" }, kicker: { en: "11/16 to 11/28 · 20 files", pt: "16/11 a 28/11 · 20 arquivos", es: "16/11 al 28/11 · 20 archivos" },
              head: { en: "Golden Hour owns the *opening weekend.*", pt: "O Golden Hour domina o *primeiro fim de semana.*", es: "El Golden Hour domina el *primer fin de semana.*" },
              text: { en: "Five designs, each in 9:16, 4:5 and 1.91:1: the door in a deep and a light tone, the A/B test door, photo in the middle and photo on top, plus a lifecycle banner for each. Live in paid social on November 16.",
                pt: "Cinco layouts, cada um em 9:16, 4:5 e 1.91:1: a porta em tom escuro e claro, a porta do teste A/B, foto no meio e foto em cima, mais um banner de CRM pra cada. No ar na mídia paga em 16 de novembro.",
                es: "Cinco diseños, cada uno en 9:16, 4:5 y 1.91:1: la puerta en tono oscuro y claro, la puerta del test A/B, foto al medio y foto arriba, más un banner de CRM para cada uno. Al aire en pauta paga el 16 de noviembre." } },
            { src: "images/hcp-holidays/board-bf.jpg", ar: "2000/1333", col: 1, span: 12, caption: { en: "Black Friday board: every approved file", pt: "Board da Black Friday: todos os arquivos aprovados", es: "Board de Black Friday: todos los archivos aprobados" } },
            { strip: ["v1-door-deep", "v1-door-light", "v3-logo-in-date", "v4-logo-in-date"].map(v => ({ src: `images/hcp-holidays/bf-paid-${v}-916.jpg`, ar: "1200/2133" })), col: 1, span: 12, caption: { en: "9:16 Stories and Reels", pt: "9:16 Stories e Reels", es: "9:16 Stories y Reels" } },

            { chapter: { en: "04 · Cyber Monday", pt: "04 · Cyber Monday", es: "04 · Cyber Monday" }, kicker: { en: "11/28 to 11/30 · 16 files", pt: "28/11 a 30/11 · 16 arquivos", es: "28/11 al 30/11 · 16 archivos" },
              head: { en: "Same layouts, *a new chapter.*", pt: "Os mesmos layouts, *um novo capítulo.*", es: "Los mismos layouts, *un nuevo capítulo.*" },
              text: { en: "The switch to blue tells you the weekend turned, without asking anyone to relearn the ad. Door, A/B test door, photo in the middle and logo on top.",
                pt: "A virada pro azul avisa que o fim de semana mudou, sem ninguém precisar reaprender o anúncio. Porta, porta do teste A/B, foto no meio e logo em cima.",
                es: "El cambio al azul avisa que el fin de semana cambió, sin que nadie tenga que reaprender el anuncio. Puerta, puerta del test A/B, foto al medio y logo arriba." } },
            { src: "images/hcp-holidays/board-cm.jpg", ar: "2000/1333", col: 1, span: 12, caption: { en: "Cyber Monday board", pt: "Board da Cyber Monday", es: "Board de Cyber Monday" } },
            { src: "images/hcp-holidays/cm-paid-v1-door-deep-191.jpg", ar: "2000/1046", col: 1, span: 6, caption: { en: "Door · 1.91:1 link ad", pt: "Porta · link ad 1.91:1", es: "Puerta · link ad 1.91:1" } },
            { src: "images/hcp-holidays/cm-paid-v6-logo-top-191.jpg", ar: "2000/1046", col: 7, span: 6, caption: { en: "Logo on top · 1.91:1 link ad", pt: "Logo em cima · link ad 1.91:1", es: "Logo arriba · link ad 1.91:1" } },

            { chapter: { en: "05 · Small Business Saturday", pt: "05 · Small Business Saturday", es: "05 · Small Business Saturday" }, kicker: { en: "11/28 · paid, email, organic, lifecycle", pt: "28/11 · pago, e-mail, orgânico, CRM", es: "28/11 · pago, email, orgánico, CRM" },
              head: { en: "Black for the day *between the two.*", pt: "Preto pro dia *entre as duas.*", es: "Negro para el día *entre los dos.*" },
              text: { en: "Added mid-flight, on the team's request. Carbon keeps it apart from Black Friday's orange inside the same weekend: the door on Carbon and a gray photo version, each in five formats, plus three lifecycle banners.",
                pt: "Entrou com a campanha andando, a pedido do time. O Carbon separa do laranja da Black Friday no mesmo fim de semana: a porta no Carbon e uma versão com foto em cinza, cada uma em cinco formatos, mais três banners de CRM.",
                es: "Entró con la campaña en marcha, a pedido del equipo. El Carbon lo separa del naranja de Black Friday en el mismo fin de semana: la puerta sobre Carbon y una versión con foto en gris, cada una en cinco formatos, más tres banners de CRM." } },
            { src: "images/hcp-holidays/board-sbs.jpg", ar: "2000/1333", col: 1, span: 12, caption: { en: "Small Business Saturday board", pt: "Board do Small Business Saturday", es: "Board de Small Business Saturday" } },
            { src: "images/hcp-holidays/sbs-organic-v2-door-carbon-11.jpg", ar: "1/1", col: 1, span: 6, caption: { en: "Organic feed · 1:1", pt: "Feed orgânico · 1:1", es: "Feed orgánico · 1:1" } },
            { src: "images/hcp-holidays/sbs-organic-v3-photo-gray-11.jpg", ar: "1/1", col: 7, span: 6, caption: { en: "Organic feed · photo version", pt: "Feed orgânico · versão com foto", es: "Feed orgánico · versión con foto" } },

            { chapter: { en: "06 · New Year's", pt: "06 · Ano Novo", es: "06 · Año Nuevo" }, kicker: { en: "Countdown from 12/1 · 16 files", pt: "Contagem a partir de 1/12 · 16 arquivos", es: "Cuenta regresiva desde el 1/12 · 16 archivos" },
              head: { en: "A Denim close to *the season.*", pt: "Um fechamento em Denim *pra temporada.*", es: "Un cierre en Denim *para la temporada.*" },
              text: { en: "Deeper than Cyber Monday's blue, with Golden Hour offer bars, and the copy picks up the sweetener: plus 30 days of free onboarding coaching.",
                pt: "Mais fundo que o azul da Cyber Monday, com as barras de oferta em Golden Hour, e o texto ganha o bônus: mais 30 dias de onboarding grátis.",
                es: "Más profundo que el azul del Cyber Monday, con las barras de oferta en Golden Hour, y el texto suma el extra: más 30 días de onboarding gratis." } },
            { src: "images/hcp-holidays/board-ny.jpg", ar: "2000/1333", col: 1, span: 12, caption: { en: "New Year's board", pt: "Board de Ano Novo", es: "Board de Año Nuevo" } },
            { strip: ["v1-door-blue", "v4-logo-in-date", "v5-logo-top"].map(v => ({ src: `images/hcp-holidays/ny-paid-${v}-45.jpg`, ar: "1200/1500" })), col: 1, span: 12, caption: { en: "4:5 Feed", pt: "4:5 Feed", es: "4:5 Feed" } },

            { chapter: { en: "07 · A/B test", pt: "07 · Teste A/B", es: "07 · Test A/B" }, kicker: { en: "Same design · new message", pt: "Mesmo layout · outra mensagem", es: "Mismo diseño · otro mensaje" },
              head: { en: "Lead with the holiday, *or the product?*", pt: "Abrir com a data *ou com o produto?*", es: "¿Abrir con la fecha *o con el producto?*" },
              text: { en: "The paid team asked for a version a stranger to the brand would understand in one look. B keeps the door, the sizes, the code and the button, and leads with the deal and a line on what Housecall Pro is. Nine ads, on the door design of each holiday.",
                pt: "O time de mídia pediu uma versão que alguém que não conhece a marca entendesse de primeira. A B mantém a porta, os formatos, o código e o botão, e abre com a oferta e uma linha sobre o que é a Housecall Pro. Nove peças, na porta de cada data.",
                es: "El equipo de pauta pidió una versión que alguien que no conoce la marca entendiera de un vistazo. La B mantiene la puerta, los formatos, el código y el botón, y abre con la oferta y una línea sobre qué es Housecall Pro. Nueve piezas, en la puerta de cada fecha." } },
            { src: "images/hcp-holidays/bf-paid-v1-door-deep-45.jpg", ar: "1200/1500", col: 1, span: 6, caption: { en: "A · leads with the holiday", pt: "A · abre com a data", es: "A · abre con la fecha" } },
            { src: "images/hcp-holidays/bf-paid-v1-door-deep-b-45.jpg", ar: "1200/1500", col: 7, span: 6, caption: { en: "B · leads with the product", pt: "B · abre com o produto", es: "B · abre con el producto" } },

            { chapter: { en: "08 · Lifecycle", pt: "08 · CRM", es: "08 · CRM" }, kicker: { en: "1.91:1 email banners", pt: "Banners de e-mail 1.91:1", es: "Banners de email 1.91:1" },
              head: { en: "The same art, *cleaned for the inbox.*", pt: "A mesma arte, *limpa pra caixa de entrada.*", es: "El mismo arte, *limpio para el inbox.*" },
              text: { en: "Email templates already carry the logo and the terms, so the lifecycle banners drop both: 16 banners, one for each design.",
                pt: "Os templates de e-mail já têm o logo e os termos, então os banners de CRM tiram os dois: 16 banners, um pra cada layout.",
                es: "Los templates de email ya tienen el logo y los términos, así que los banners de CRM quitan los dos: 16 banners, uno para cada diseño." } },
            { src: "images/hcp-holidays/bf-lcm-v1-door-deep-191.jpg", ar: "2000/1046", col: 1, span: 6, caption: { en: "Black Friday", pt: "Black Friday", es: "Black Friday" } },
            { src: "images/hcp-holidays/cm-lcm-v1-door-deep-191.jpg", ar: "2000/1046", col: 7, span: 6, caption: { en: "Cyber Monday", pt: "Cyber Monday", es: "Cyber Monday" } },
            { src: "images/hcp-holidays/sbs-lcm-v1-door-deep-191.jpg", ar: "2000/1046", col: 1, span: 6, caption: { en: "Small Business Saturday", pt: "Small Business Saturday", es: "Small Business Saturday" } },
            { src: "images/hcp-holidays/ny-lcm-v1-door-blue-191.jpg", ar: "2000/1046", col: 7, span: 6, caption: { en: "New Year's", pt: "Ano Novo", es: "Año Nuevo" } },
          ],
        },
      ],
    },
    {
      title: "Globo",
      track: { id: "4NexI5goFxDd1zXcLF2x6x", name: "Do Leme ao Pontal", by: "Tim Maia" },
      // A brand case (Felipe, Nov 13 2026, same navigation as Housecall Pro): Globo opens on the brand, then its three
      // cases in this order: Globo, Globo On, Globoplay. Old links /p/globo-on/ and /p/globoplay/ land on their case here.
      type: "branding",
      client: "Globo",
      year: "2014 — 2018",
      role: { en: "Lead Designer / Head of Art / Illustrator / Senior Multidisciplinary Designer", pt: "Lead Designer / Head of Art / Ilustrador / Designer multidisciplinar sênior", es: "Lead Designer / Head of Art / Ilustrador / Diseñador multidisciplinario sénior" },
      scope: { en: "Branding // On air // Streaming", pt: "Branding // On air // Streaming", es: "Branding // On air // Streaming" },
      sector: { en: "TV broadcaster", pt: "Emissora de TV", es: "Canal de TV" },
      tags: { en: ["Branding", "OnAir", "Motion", "Streaming"], pt: ["Branding", "OnAir", "Motion", "Streaming"], es: ["Branding", "OnAir", "Motion", "Streaming"] },
      tools: ["Adobe CC"],
      // Cover (Felipe, Nov 15 2026): the 3D mark film, large, above the cases; the gradient still went to the Rebranding case
      image: "images/globo/nave-mae-poster.jpg",
      coverVideo: { mp4: "images/globo/nave-mae.mp4", webm: "images/globo/nave-mae.webm" },
      hero: "bleed",
      heroAr: "16/9",
      // Intro of the brand page (Felipe, Nov 15 2026: suggestion based on his LinkedIn, Lead Designer 2014-2018)
      summary: {
        en: "Four years at Globo, 2014 to 2018, as Lead Designer for branding and identity: from the brand itself to entertainment, news and sports products and events, in Brazil and abroad. Three cases tell the story: Globo's rebrand, Globo On and Globoplay.",
        pt: "Quatro anos na Globo, de 2014 a 2018, como Lead Designer de branding e identidade: da própria marca a produtos e eventos de entretenimento, jornalismo e esporte, no Brasil e em outros países. Três cases contam essa história: o rebranding da Globo, o Globo On e o Globoplay.",
        es: "Cuatro años en Globo, de 2014 a 2018, como Lead Designer de branding e identidad: desde la propia marca hasta productos y eventos de entretenimiento, periodismo y deportes, en Brasil y en otros países. Tres casos cuentan esta historia: el rebranding de Globo, Globo On y Globoplay.",
      },
      layout: "loose", grid: "fluxo",
      gallery: [],
      cases: [
        {
          // The 2016 graphic system (was the "Globo" project until Nov 13 2026; just "Rebranding" inside the brand, Felipe Nov 15 2026)
          slug: "rebranding",
          title: { en: "Rebranding", pt: "Rebranding", es: "Rebranding" },
          fold: 4, // v2: shorter case, the rest behind "See the full case" (Nov 16 2026)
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
            { role: { en: "Signage", pt: "Sinalização", es: "Señalización" }, name: "Estúdio Sílvia Girão" },
          ],
          year: "2014 — 2018",
          role: { en: "Lead Designer / Head of Art / Illustrator / Senior Multidisciplinary Designer", pt: "Lead Designer / Head of Art / Ilustrador / Designer multidisciplinar sênior", es: "Lead Designer / Head of Art / Ilustrador / Diseñador multidisciplinario sénior" },
          scope: { en: "Branding // Rebrand // Motion", pt: "Branding // Rebranding // Motion", es: "Branding // Rebranding // Motion" },
          sector: { en: "TV broadcaster", pt: "Emissora de TV", es: "Canal de TV" },
          deliverables: { en: "Design system, colors and gradients, type family, show identities, openings and vignettes", pt: "Sistema de design, cores e degradês, família tipográfica, identidades de programas, aberturas e vinhetas", es: "Sistema de diseño, colores y degradados, familia tipográfica, identidades de programas, aperturas y viñetas" },
          tags: { en: ["Branding", "Rebrand", "Motion"], pt: ["Branding", "Rebranding", "Motion"], es: ["Branding", "Rebranding", "Motion"] },
          tools: ["Adobe CC"],
          summary: {
            en: "Globo's rebrand, Brazil's largest broadcaster: the new design system, brand volume rules, colors and gradients, the new type family and the materials behind the new brandbook. Around it, on-air studies, show identities, openings and vignettes.",
            pt: "O rebranding da Globo, a maior emissora do Brasil: o novo sistema de design, as regras de volume da marca, cores e degradês, a nova família tipográfica e o material que alimentou o novo brandbook. Em volta dele, estudos on air, identidades de programas, aberturas e vinhetas.",
            es: "El rebranding de Globo, el canal más grande de Brasil: el nuevo sistema de diseño, las reglas de volumen de la marca, colores y degradados, la nueva familia tipográfica y el material que alimentó el nuevo brandbook. A su alrededor, estudios on air, identidades de programas, aperturas y viñetas.",
          },
          layout: "loose", grid: "trilho",
          gallery: [
            { chapter: { en: "01 · Intro", pt: "01 · Intro", es: "01 · Intro" }, kicker: { en: "2014 — 2018", pt: "2014 — 2018", es: "2014 — 2018" },
              head: { en: "Four years at Brazil's largest *broadcaster.*", pt: "Quatro anos na maior *emissora* do Brasil.", es: "Cuatro años en el *canal* más grande de Brasil." } },
            { video: "images/globo/nave-mae.mp4", webm: "images/globo/nave-mae.webm", poster: "images/globo/nave-mae-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "The 3D mark, always in motion", pt: "A marca 3D, sempre em movimento", es: "La marca 3D, siempre en movimiento" } },
            { chapter: { en: "02 · Challenge", pt: "02 · Desafio", es: "02 · Desafío" }, kicker: { en: "Graphic system", pt: "Linguagem gráfica", es: "Sistema gráfico" },
              head: { en: "Circle and gradient, *always moving.*", pt: "Círculo e degradê, *sempre em movimento.*", es: "Círculo y degradado, *siempre en movimiento.*" },
              text: { en: "Join Globo's circle and gradient into a metaphor for endless motion: a flexible device, on film or in print, that speaks for the brand with or without a show on screen.", pt: "Juntar o círculo e o degradê da Globo numa metáfora de movimento sem fim: um recurso flexível, no filme ou no impresso, que fala pela marca com ou sem programa na tela.", es: "Unir el círculo y el degradado de Globo en una metáfora de movimiento sin fin: un recurso flexible, en video o en impresos, que habla por la marca con o sin programa en pantalla." },
              pills: [{ en: "One screen → many", pt: "Uma tela → várias", es: "Una pantalla → varias" }, { en: "Monologue → conversation", pt: "Monólogo → conversa", es: "Monólogo → conversación" }, { en: "Solidity → lightness", pt: "Solidez → leveza", es: "Solidez → ligereza" }, { en: "Linear → non-linear", pt: "Linear → não linear", es: "Lineal → no lineal" }, { en: "Certainty → beta", pt: "Certeza → beta", es: "Certeza → beta" }, { en: "*Me → us", pt: "*Eu → nós", es: "*Yo → nosotros" }] },
            // The cover already shows the living gradient, so the movement diagram sits beside the Challenge text
            // (Felipe, Oct 29 2026: the repeated gradient here was redundant; degrade.jpg is kept in images/). `vh: 56` keeps it
            // well below the screen height (Felipe, Oct 29 2026: "dar uma boa diminuída").
            { src: "images/globo/movimento-diagrama.png", ar: "1854/1577", vh: 56, col: 1, span: 12, caption: { en: "Movement and its meanings", pt: "O movimento e seus significados", es: "El movimiento y sus significados" } },
            { grid: "trilho", chapter: { en: "04 · System", pt: "04 · Sistema", es: "04 · Sistema" }, kicker: { en: "Logo · graphics · color", pt: "Logo · grafismos · cores", es: "Logo · gráficos · colores" },
              head: { en: "A new design system for the *network.*", pt: "Um novo sistema de design para a *emissora.*", es: "Un nuevo sistema de diseño para el *canal.*" },
              text: { en: "The logo's circle and rainbow take on new roles. The 3D logo stays institutional; the flat version takes the palette's colors. Gradients name the three pillars: news, sport and entertainment.", pt: "O círculo e o arco-íris do logo ganham novos papéis. O logo 3D fica com o institucional; o vetor assume as cores da paleta. Os degradês dão nome aos três pilares: jornalismo, esporte e entretenimento.", es: "El círculo y el arcoíris del logo ganan nuevos papeles. El logo 3D se queda con lo institucional; el vectorial toma los colores de la paleta. Los degradados le ponen nombre a los tres pilares: noticias, deportes y entretenimiento." },
              pills: [{ en: "3D logo", pt: "Logo 3D", es: "Logo 3D" }, { en: "Flat logo", pt: "Logo vetor", es: "Logo vectorial" }, { en: "Circle pattern", pt: "Pattern de círculos", es: "Patrón de círculos" }, { en: "8 colors", pt: "8 cores", es: "8 colores" }, { en: "*Gradients", pt: "*Degradês", es: "*Degradados" }] },
            { src: "images/globo/logo-3d-vetor.jpg", ar: "1397/646", col: 1, span: 6, caption: { en: "Logo — 3D and flat versions", pt: "Logo — versões 3D e vetor", es: "Logo — versiones 3D y vectorial" } },
            { src: "images/globo/grafismos.jpg", ar: "1962/1088", col: 7, span: 6, caption: { en: "Free circle pattern, white and solid color", pt: "Pattern livre de círculos, branco e cor sólida", es: "Patrón libre de círculos, blanco y color sólido" } },
            // One large editorial infographic on the right; decorative gradient removed from this row.
            { src: "images/globo/gradientes-funcionais.jpg", ar: "1743/904", col: 1, span: 12, caption: { en: "Functional gradients — news, sport, entertainment", pt: "Degradês funcionais — jornalismo, esporte, entretenimento", es: "Degradados funcionales — noticias, deportes, entretenimiento" } },
            { gradientPalette: true },
            { chapter: { en: "06 · Type", pt: "06 · Tipografia", es: "06 · Tipografía" }, kicker: { en: "Globoface → Globotipo", pt: "Globoface → Globotipo", es: "Globoface → Globotipo" },
              head: { en: "From Globoface to *Globotipo.*", pt: "Da Globoface à *Globotipo.*", es: "De la Globoface a la *Globotipo.*" },
              text: { en: "Globotipo was born on Globoplay, replacing a mix of Swiss, Avant Garde and Futura. The idea was mine: a more modern Futura with rounded corners. It was drawn with the Globo team, especially Mariana Sá, Sérgio Valente and Cristiano Calvé. The June 2016 manual sets three classes, Text, Condensed and Rounded, each in five weights.", pt: "A Globotipo nasceu no Globoplay, no lugar de uma mistura de Swiss, Avant Garde e Futura. A ideia foi minha: uma Futura mais moderna, com cantos arredondados. O desenho saiu junto com o time da Globo, principalmente Mariana Sá, Sérgio Valente e Cristiano Calvé. O manual de junho de 2016 define três classes, Texto, Condensada e Arredondada, cada uma com cinco pesos.", es: "La Globotipo nació en Globoplay, en lugar de una mezcla de Swiss, Avant Garde y Futura. La idea fue mía: una Futura más moderna, con esquinas redondeadas. El diseño salió junto con el equipo de Globo, sobre todo Mariana Sá, Sérgio Valente y Cristiano Calvé. El manual de junio de 2016 define tres clases, Texto, Condensada y Redondeada, cada una con cinco pesos." },
              pills: [{ en: "Text", pt: "Texto", es: "Texto" }, { en: "Condensed", pt: "Condensada", es: "Condensada" }, { en: "*Rounded", pt: "*Arredondada", es: "*Redondeada" }, { en: "5 weights + italics", pt: "5 pesos + itálicos", es: "5 pesos + itálicas" }, { en: "Concept: Felipe Bellintani", pt: "Conceito: Felipe Bellintani", es: "Concepto: Felipe Bellintani" }] },
            { video: "images/globo/globotipo.mp4", webm: "images/globo/globotipo.webm", poster: "images/globo/globotipo-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Globotipo — the making-of", pt: "Globotipo — o making of", es: "Globotipo — el making of" } },
            { src: "images/globo/globotipo-familia.jpg", ar: "1901/1028", col: 1, span: 12, caption: { en: "Three classes, five weights, roman and italic: 30 fonts", pt: "Três classes, cinco pesos, romanos e itálicos: 30 fontes", es: "Tres clases, cinco pesos, redondas e itálicas: 30 fuentes" } },
            { src: "images/globo/globotipo-caracteres.jpg", ar: "1573/1031", col: 1, span: 6, caption: { en: "Globotipo Rounded, for titles", pt: "Globotipo Arredondada, para títulos", es: "Globotipo Redondeada, para títulos" } },
            { src: "images/globo/globotipo-uso.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "Rounded and Condensed over the brand gradient", pt: "Arredondada e Condensada sobre o degradê da marca", es: "Redondeada y Condensada sobre el degradado de la marca" } },
            { text: { en: "Rounding, figures and accents — 29.01.2016", pt: "Arredondamento, numerais e acentos — 29.01.2016", es: "Redondeo, números y acentos — 29.01.2016" }, col: 1, span: 12 },
            { loop: { frames: ["images/globo/tipo/f2-09.jpg", "images/globo/tipo/f2-03.jpg", "images/globo/tipo/f2-04.jpg", "images/globo/tipo/f2-05.jpg", "images/globo/tipo/f2-07.jpg", "images/globo/tipo/f2-08.jpg", "images/globo/tipo/f2-10.jpg", "images/globo/tipo/f2-11.jpg", "images/globo/tipo/f2-12.jpg", "images/globo/tipo/f2-13.jpg", "images/globo/tipo/f2-14.jpg"], fps: 2, ar: "16/9" }, caption: { en: "Globoface revisions", pt: "Revisões da Globoface", es: "Revisiones de la Globoface" }, col: 1, span: 12 }, // was a flip (Nov 16 2026)
            { grid: "fluxo", fullWidthIntro: true, chapter: { en: "07 · On air", pt: "07 · No ar", es: "07 · Al aire" }, kicker: { en: "Promos · vignettes", pt: "Chamadas · vinhetas", es: "Promos · viñetas" },
              head: { en: "Entertainment, journalism and *sport.*", pt: "Entretenimento, jornalismo e *esporte.*", es: "Entretenimiento, periodismo y *deporte.*" },
              text: { en: "The system on screen. \"A seguir\" (up next) reveals the show through a circle and closes on the 3D mark. \"Hoje na Globo\" (tonight) gives each show its own gradient: news, drama and sport.", pt: "O sistema na tela. O \"A seguir\" revela o programa num círculo e fecha na marca 3D. O \"Hoje na Globo\" dá a cada programa seu próprio degradê: jornalismo, novela e esporte.", es: "El sistema en pantalla. \"A seguir\" (a continuación) revela el programa dentro de un círculo y cierra con la marca 3D. \"Hoje na Globo\" (hoy en Globo) le da a cada programa su propio degradado: noticias, telenovela y deporte." } },
            { video: "images/globo/a-seguir-na-globo.mp4", webm: "images/globo/a-seguir-na-globo.webm", poster: "images/globo/a-seguir-na-globo-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "A seguir na Globo — coming up next", pt: "A seguir na Globo", es: "A seguir na Globo — a continuación" } },
            { video: "images/globo/hoje-na-globo.mp4", webm: "images/globo/hoje-na-globo.webm", poster: "images/globo/hoje-na-globo-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Hoje na Globo — tonight's line-up in 30 seconds", pt: "Hoje na Globo — a programação da noite em 30 segundos", es: "Hoje na Globo — la programación de la noche en 30 segundos" } },
            // "Hoje na Globo" promo, circles version (nova_v1), sent by Felipe Oct 27 2026
            { src: "images/globo/a-seguir-04.jpg", ar: "16/9", col: 4, span: 3 },
            { src: "images/globo/a-seguir-10.jpg", ar: "16/9", col: 7, span: 3 },
            { src: "images/globo/a-seguir-16.jpg", ar: "16/9", col: 10, span: 3 },
            { src: "images/globo/a-seguir-18.jpg", ar: "16/9", col: 1, span: 3 },
            { src: "images/globo/a-seguir-20.jpg", ar: "16/9", col: 4, span: 3 },
            { src: "images/globo/a-seguir-22.jpg", ar: "16/9", col: 7, span: 3 },
            { src: "images/globo/a-seguir-23.jpg", ar: "16/9", col: 10, span: 3, caption: { en: "Hoje na Globo — one gradient per show, closing in circles", pt: "Hoje na Globo — um degradê por programa, fechando em círculos", es: "Hoje na Globo — un degradado por programa, que cierra en círculos" } },
            // "Hoje na Globo" on-air promos (chamadas), sent by Felipe Oct 27 2026
            { src: "images/globo/chamada-hoje-na-globo.jpg", ar: "16/9", col: 1, span: 6 },
            { src: "images/globo/chamada-pilulas.jpg", ar: "16/9", col: 7, span: 6 },
            { src: "images/globo/chamada-grade.jpg", ar: "16/9", col: 1, span: 6 },
            { src: "images/globo/chamada-jornal-nacional.jpg", ar: "16/9", col: 1, span: 6 },
            { src: "images/globo/chamada-velho-chico.jpg", ar: "16/9", col: 7, span: 6 },
            { src: "images/globo/chamada-brasileirao.jpg", ar: "16/9", col: 1, span: 6 },
            { src: "images/globo/chamada-logo.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "Tonight on Globo — news, drama, sport and the network signature", pt: "Hoje na Globo — jornalismo, novela, esporte e a assinatura da emissora", es: "Hoje na Globo — noticias, telenovela, deporte y la firma del canal" } },
            { grid: "trilho", chapter: { en: "08 · On-air studies", pt: "08 · Estudos on air", es: "08 · Estudios on air" }, kicker: { en: "4 routes", pt: "4 caminhos", es: "4 caminos" },
              head: { en: "One promo, *four routes.*", pt: "Uma chamada, *quatro caminhos.*", es: "Una promo, *cuatro caminos.*" },
              text: { en: "One promo, drawn four ways: the gradient over the image (the films above), vertical color bands, sliding panels and a typographic route. Click or use the arrows to flip through each album.", pt: "A mesma chamada, desenhada de quatro jeitos: o degradê sobre a imagem (os filmes lá em cima), faixas verticais de cor, painéis deslizantes e um caminho tipográfico. Clique ou use as setas pra folhear cada álbum.", es: "La misma promo, diseñada de cuatro maneras: el degradado sobre la imagen (los videos de arriba), franjas verticales de color, paneles que se deslizan y un camino tipográfico. Haz clic o usa las flechas para hojear cada álbum." },
              pills: [{ en: "*1 · Gradient", pt: "*1 · Degradê", es: "*1 · Degradado" }, { en: "2 · Bands", pt: "2 · Faixas", es: "2 · Franjas" }, { en: "3 · Panels", pt: "3 · Painéis", es: "3 · Paneles" }, { en: "4 · Type", pt: "4 · Tipográfico", es: "4 · Tipográfico" }] },
            { text: { en: "Route 1 — Gradient", pt: "Caminho 1 — Degradê", es: "Camino 1 — Degradado" }, col: 1, span: 12 },
            { flip: [
              { src: "images/globo/estudos/p01.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 01/12", pt: "Caminho 1 · Degradê — 01/12", es: "Camino 1 · Degradado — 01/12" } },
              { src: "images/globo/estudos/p04.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 02/12", pt: "Caminho 1 · Degradê — 02/12", es: "Camino 1 · Degradado — 02/12" } },
              { src: "images/globo/estudos/p07.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 03/12", pt: "Caminho 1 · Degradê — 03/12", es: "Camino 1 · Degradado — 03/12" } },
              { src: "images/globo/estudos/p08.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 04/12", pt: "Caminho 1 · Degradê — 04/12", es: "Camino 1 · Degradado — 04/12" } },
              { src: "images/globo/estudos/p09.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 05/12", pt: "Caminho 1 · Degradê — 05/12", es: "Camino 1 · Degradado — 05/12" } },
              { src: "images/globo/estudos/p12.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 06/12", pt: "Caminho 1 · Degradê — 06/12", es: "Camino 1 · Degradado — 06/12" } },
              { src: "images/globo/estudos/p16.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 07/12", pt: "Caminho 1 · Degradê — 07/12", es: "Camino 1 · Degradado — 07/12" } },
              { src: "images/globo/estudos/p20.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 08/12", pt: "Caminho 1 · Degradê — 08/12", es: "Camino 1 · Degradado — 08/12" } },
              { src: "images/globo/estudos/p28.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 09/12", pt: "Caminho 1 · Degradê — 09/12", es: "Camino 1 · Degradado — 09/12" } },
              { src: "images/globo/estudos/p34.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 10/12", pt: "Caminho 1 · Degradê — 10/12", es: "Camino 1 · Degradado — 10/12" } },
              { src: "images/globo/estudos/p35.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 11/12", pt: "Caminho 1 · Degradê — 11/12", es: "Camino 1 · Degradado — 11/12" } },
              { src: "images/globo/estudos/p36.jpg", ar: "16/9", caption: { en: "Route 1 · Gradient — 12/12", pt: "Caminho 1 · Degradê — 12/12", es: "Camino 1 · Degradado — 12/12" } }
            ], cols: 6, col: 1, span: 12 },
            { text: { en: "Route 2 — Bands", pt: "Caminho 2 — Faixas", es: "Camino 2 — Franjas" }, col: 1, span: 12 },
            { flip: [
              { src: "images/globo/estudos/p39.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 01/12", pt: "Caminho 2 · Faixas — 01/12", es: "Camino 2 · Franjas — 01/12" } },
              { src: "images/globo/estudos/p40.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 02/12", pt: "Caminho 2 · Faixas — 02/12", es: "Camino 2 · Franjas — 02/12" } },
              { src: "images/globo/estudos/p42.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 03/12", pt: "Caminho 2 · Faixas — 03/12", es: "Camino 2 · Franjas — 03/12" } },
              { src: "images/globo/estudos/p43.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 04/12", pt: "Caminho 2 · Faixas — 04/12", es: "Camino 2 · Franjas — 04/12" } },
              { src: "images/globo/estudos/p45.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 05/12", pt: "Caminho 2 · Faixas — 05/12", es: "Camino 2 · Franjas — 05/12" } },
              { src: "images/globo/estudos/p46.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 06/12", pt: "Caminho 2 · Faixas — 06/12", es: "Camino 2 · Franjas — 06/12" } },
              { src: "images/globo/estudos/p48.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 07/12", pt: "Caminho 2 · Faixas — 07/12", es: "Camino 2 · Franjas — 07/12" } },
              { src: "images/globo/estudos/p50.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 08/12", pt: "Caminho 2 · Faixas — 08/12", es: "Camino 2 · Franjas — 08/12" } },
              { src: "images/globo/estudos/p52.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 09/12", pt: "Caminho 2 · Faixas — 09/12", es: "Camino 2 · Franjas — 09/12" } },
              { src: "images/globo/estudos/p56.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 10/12", pt: "Caminho 2 · Faixas — 10/12", es: "Camino 2 · Franjas — 10/12" } },
              { src: "images/globo/estudos/p60.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 11/12", pt: "Caminho 2 · Faixas — 11/12", es: "Camino 2 · Franjas — 11/12" } },
              { src: "images/globo/estudos/p62.jpg", ar: "16/9", caption: { en: "Route 2 · Bands — 12/12", pt: "Caminho 2 · Faixas — 12/12", es: "Camino 2 · Franjas — 12/12" } }
            ], cols: 6, col: 1, span: 12 },
            { text: { en: "Route 3 — Panels", pt: "Caminho 3 — Painéis", es: "Camino 3 — Paneles" }, col: 1, span: 12 },
            { flip: [
              { src: "images/globo/estudos/p63.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 01/12", pt: "Caminho 3 · Painéis — 01/12", es: "Camino 3 · Paneles — 01/12" } },
              { src: "images/globo/estudos/p64.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 02/12", pt: "Caminho 3 · Painéis — 02/12", es: "Camino 3 · Paneles — 02/12" } },
              { src: "images/globo/estudos/p65.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 03/12", pt: "Caminho 3 · Painéis — 03/12", es: "Camino 3 · Paneles — 03/12" } },
              { src: "images/globo/estudos/p66.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 04/12", pt: "Caminho 3 · Painéis — 04/12", es: "Camino 3 · Paneles — 04/12" } },
              { src: "images/globo/estudos/p67.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 05/12", pt: "Caminho 3 · Painéis — 05/12", es: "Camino 3 · Paneles — 05/12" } },
              { src: "images/globo/estudos/p68.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 06/12", pt: "Caminho 3 · Painéis — 06/12", es: "Camino 3 · Paneles — 06/12" } },
              { src: "images/globo/estudos/p69.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 07/12", pt: "Caminho 3 · Painéis — 07/12", es: "Camino 3 · Paneles — 07/12" } },
              { src: "images/globo/estudos/p70.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 08/12", pt: "Caminho 3 · Painéis — 08/12", es: "Camino 3 · Paneles — 08/12" } },
              { src: "images/globo/estudos/p71.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 09/12", pt: "Caminho 3 · Painéis — 09/12", es: "Camino 3 · Paneles — 09/12" } },
              { src: "images/globo/estudos/p72.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 10/12", pt: "Caminho 3 · Painéis — 10/12", es: "Camino 3 · Paneles — 10/12" } },
              { src: "images/globo/estudos/p73.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 11/12", pt: "Caminho 3 · Painéis — 11/12", es: "Camino 3 · Paneles — 11/12" } },
              { src: "images/globo/estudos/p74.jpg", ar: "16/9", caption: { en: "Route 3 · Panels — 12/12", pt: "Caminho 3 · Painéis — 12/12", es: "Camino 3 · Paneles — 12/12" } }
            ], cols: 6, col: 1, span: 12 },
            { text: { en: "Route 4 — Type", pt: "Caminho 4 — Tipográfico", es: "Camino 4 — Tipográfico" }, col: 1, span: 12 },
            { flip: [
              { src: "images/globo/estudos/p75.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 01/06", pt: "Caminho 4 · Tipográfico — 01/06", es: "Camino 4 · Tipográfico — 01/06" } },
              { src: "images/globo/estudos/p76.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 02/06", pt: "Caminho 4 · Tipográfico — 02/06", es: "Camino 4 · Tipográfico — 02/06" } },
              { src: "images/globo/estudos/p77.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 03/06", pt: "Caminho 4 · Tipográfico — 03/06", es: "Ruta 4 · Tipografía — 03/06" } },
              { src: "images/globo/estudos/p78.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 04/06", pt: "Caminho 4 · Tipográfico — 04/06", es: "Ruta 4 · Tipografía — 04/06" } },
              { src: "images/globo/estudos/p79.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 05/06", pt: "Caminho 4 · Tipográfico — 05/06", es: "Ruta 4 · Tipografía — 05/06" } },
              { src: "images/globo/estudos/p80.jpg", ar: "16/9", caption: { en: "Route 4 · Type — 06/06", pt: "Caminho 4 · Tipográfico — 06/06", es: "Ruta 4 · Tipografía — 06/06" } }
            ], cols: 6, col: 1, span: 12 },
            { chapter: { en: "09 · Signage", pt: "09 · Sinalização", es: "09 · Señalización" }, kicker: { en: "Globo team", pt: "Equipe Globo", es: "Equipo Globo" },
              head: { en: "The brand *inside the building.*", pt: "A marca *dentro do prédio.*", es: "La marca *dentro del edificio.*" },
              text: { en: "The system leaves the screen for the building: signs shaped like the on-air pills, gradients, rounded pictograms and walls of circles. Two projects, the second from June 2016. Here, the twelve key pieces in four groups.", pt: "O sistema sai da tela e vai pro prédio: placas no formato das pílulas do on air, degradês, pictogramas arredondados e paredes de círculos. Foram dois projetos, o segundo de junho de 2016. Aqui estão as doze peças principais, em quatro grupos.", es: "El sistema sale de la pantalla y se va al edificio: placas con la forma de las píldoras del on air, degradados, pictogramas redondeados y paredes de círculos. Fueron dos proyectos, el segundo de junio de 2016. Aquí están las doce piezas principales, en cuatro grupos." },
              pills: [{ en: "Directional", pt: "Orientação", es: "Orientación" }, { en: "Doors", pt: "Portas", es: "Puertas" }, { en: "Pictograms", pt: "Pictogramas", es: "Pictogramas" }, { en: "Walls", pt: "Paredes", es: "Paredes" }, { en: "*Globo team", pt: "*Equipe Globo", es: "*Equipo Globo" }] },
            // Signage (Felipe, Oct 28 2026): the 12 most relevant of 35 in four groups, one at a time; the rest stay in images/globo/sinal/
            { roomsAuto: true, rooms: [
              { name: { en: "Doors and rooms", pt: "Portas e salas", es: "Puertas y salas" }, items: [{ src: "images/globo/sinal/b07.jpg", ar: "1932/1347", caption: { en: "Proposal 1 · door sign", pt: "Proposta 1 · placa de porta", es: "Propuesta 1 · placa de puerta" } }, { src: "images/globo/sinal/b13.jpg", ar: "1932/1347", caption: { en: "Meeting room: free", pt: "Sala de reunião: livre", es: "Sala de reuniones: libre" } }, { src: "images/globo/sinal/a11.jpg", ar: "16/9", caption: { en: "Restroom signs", pt: "Placas de banheiro", es: "Placas de baño" } }] },
              { name: { en: "Pictograms", pt: "Pictogramas", es: "Pictogramas" }, items: [{ src: "images/globo/sinal/a12.jpg", ar: "16/9", caption: { en: "Pictograms", pt: "Pictogramas", es: "Pictogramas" } }, { src: "images/globo/sinal/b18.jpg", ar: "1932/1347", caption: { en: "Pictograms", pt: "Pictogramas", es: "Pictogramas" } }, { src: "images/globo/sinal/a29.jpg", ar: "16/9", caption: { en: "Warning signs", pt: "Placas de advertência", es: "Placas de advertencia" } }] },
              { name: { en: "Wayfinding", pt: "Orientação", es: "Orientación" }, items: [{ src: "images/globo/sinal/a08.jpg", ar: "16/9", caption: { en: "Directional sign", pt: "Placa de orientação", es: "Placa de orientación" } }, { src: "images/globo/sinal/a19.jpg", ar: "16/9", caption: { en: "Flag sign", pt: "Placa bandeira", es: "Placa bandera" } }, { src: "images/globo/sinal/b43.jpg", ar: "1932/1347", caption: { en: "Stairs", pt: "Escadas", es: "Escaleras" } }] },
              { name: { en: "Spaces", pt: "Ambientes", es: "Ambientes" }, items: [{ src: "images/globo/sinal/b26.jpg", ar: "1932/1347", caption: { en: "Reception", pt: "Recepção", es: "Recepción" } }, { src: "images/globo/sinal/b30.jpg", ar: "1932/1347", caption: { en: "Lift hall and corridor", pt: "Hall de elevadores e corredor", es: "Hall de ascensores y pasillo" } }, { src: "images/globo/sinal/b39.jpg", ar: "1932/1347", caption: { en: "Interactive panel", pt: "Painel interativo", es: "Panel interactivo" } }] }
            ], ar: "16/10", col: 1, span: 12 },
          ],
        },
        {
          // Globo On, 2015/2016 (own project Nov 11-13 2026); its cream theme takes over while it is open
          slug: "globo-on",
          title: "Globo On",
          fold: 4, // v2: shorter case, the rest behind "See the full case" (Nov 16 2026)
          // Published Nov 13 2026 (Felipe: "pode subir").
          type: "branding",
          client: "Globo",
          year: "2016",
          role: { en: "Head of Art / Illustrator / 3D / Motion Director / Style Frame Designer", pt: "Head of Art / Ilustrador / 3D / Diretor de motion / Style frame designer", es: "Head of Art / Ilustrador / 3D / Director de motion / Style frame designer" }, // Felipe, Dec 5 2026
          track: { id: "0BTub3Vk43uINbTv3tXNt7", name: "Mona Ki Ngi Xica", by: "Bonga" }, // Felipe, Dec 5 2026
          scope: { en: "Refresh // Branding // Visual and verbal identity // Full graphic package, on and offline", pt: "Refresh // Branding // Identidade visual e verbal // Pacote gráfico completo, on e offline", es: "Refresh // Branding // Identidad visual y verbal // Paquete gráfico completo, on y offline" },
          sector: { en: "International TV channel · Angola and Mozambique", pt: "Canal de TV internacional · Angola e Moçambique", es: "Canal de TV internacional · Angola y Mozambique" },
          deliverables: { en: "Logo and versions, color and gradients, typography, verbal identity, 3D signature, on-air package, brand book", pt: "Logo e versões, cores e degradês, tipografia, identidade verbal, assinatura 3D, pacote on air, brandbook", es: "Logo y versiones, colores y degradados, tipografía, identidad verbal, firma 3D, paquete on air, brandbook" },
          tags: { en: ["Branding", "Refresh", "OnAir", "VerbalIdentity"], pt: ["Branding", "Refresh", "OnAir", "IdentidadeVerbal"], es: ["Branding", "Refresh", "OnAir", "IdentidadVerbal"] },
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
            es: "El refresh de 2016 de Globo On, el canal de Globo para Angola y Mozambique: una marca nueva, una paleta sin color preferido, una voz construida sobre una palabra, ON, y el paquete on air que lo lleva todo a la pantalla.",
          },
          layout: "loose", grid: "trilho",
          gallery: [
            { chapter: { en: "01 · Intro", pt: "01 · Intro", es: "01 · Intro" }, kicker: { en: "Angola · Mozambique · 2016", pt: "Angola · Moçambique · 2016", es: "Angola · Mozambique · 2016" },
              head: { en: "Stay *ON.*", pt: "Fique *ON.*", es: "Quédate *ON.*" },
              text: { en: "Globo On is Globo's channel for Angola and Mozambique, launched in 2015. In 2016, on its first birthday, it got a refresh made with the Globo Internacional team: a new mark, new colors, a new voice and a new on-air package. It all starts with a 60-second film.", pt: "O Globo On é o canal da Globo para Angola e Moçambique, lançado em 2015. Em 2016, no primeiro aniversário, ganhou um refresh feito com a equipe da Globo Internacional: marca nova, cores novas, uma voz nova e um pacote on air novo. Tudo começa num filme de 60 segundos.", es: "Globo On es el canal de Globo para Angola y Mozambique, lanzado en 2015. En 2016, en su primer aniversario, recibió un refresh hecho con el equipo de Globo Internacional: una marca nueva, colores nuevos, una voz nueva y un paquete on air nuevo. Todo empieza con una película de 60 segundos." } },
            { video: "images/globo-on/filme-720.mp4", webm: "images/globo-on/filme-720.webm", poster: "images/globo-on/filme-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Institutional film — 60s", pt: "Filme institucional — 60s", es: "Película institucional — 60s" } },
            { chapter: { en: "02 · Challenge", pt: "02 · Desafio", es: "02 · Desafío" }, kicker: { en: "2015 → 2016", pt: "2015 → 2016", es: "2015 → 2016" },
              // Story from Felipe, Nov 11 2026: created from scratch in 2015, refresh at one year old, like Brazil's Viva but
              // nothing there was a rerun; free on open TV to bring in Globo Internacional subscribers.
              head: { en: "Soap operas *never seen before.*", pt: "Novela *nunca vista.*", es: "Telenovelas *nunca vistas.*" },
              text: { en: "Globo On was created from scratch in 2015. It works a bit like Viva, Globo's classics channel in Brazil, with one difference: in Angola and Mozambique these soap operas had never aired, so nothing on it was a rerun. The channel goes free on open TV and opens the door to Globo Internacional, the global reference for Portuguese-language television, for whoever wants to subscribe. One year later it was time for a refresh: the same channel, a brighter screen.", pt: "O Globo On foi criado do zero em 2015. Funciona um pouco como o nosso Viva, com uma diferença: em Angola e Moçambique essas novelas nunca tinham passado, então nada ali era reprise. O canal entra de graça na TV aberta e abre a porta da Globo Internacional, referência mundial de TV em língua portuguesa, para quem quiser assinar. Um ano depois chegou a hora do refresh: o mesmo canal, uma tela mais viva.", es: "Globo On se creó desde cero en 2015. Funciona un poco como Viva, el canal de clásicos de Globo en Brasil, con una diferencia: en Angola y Mozambique esas telenovelas nunca se habían emitido, así que nada era repetición. El canal entra gratis en la TV abierta y abre la puerta de Globo Internacional, referencia mundial de la televisión en portugués, para quien quiera suscribirse. Un año después llegó el refresh: el mismo canal, una pantalla más viva." } },
            // The 2015 GLOBOON wordmark (rebuilt Nov 20 2026 from the 2015 logo pack; the inline copy had been cut in half)
            { src: "images/globo-on/marca-2015.png", ar: "750/266", col: 1, span: 12 },
            { chapter: { en: "03 · Symbol", pt: "03 · Símbolo", es: "03 · Símbolo" }, kicker: { en: "Studies · seal · 3 versions", pt: "Estudos · selo · 3 versões", es: "Estudios · sello · 3 versiones" },
              // Felipe, Nov 11 2026: the O is not a ring; it stands for the planet, the globe of the parent brand.
              head: { en: "The *O* is the globe.", pt: "O *O* é o globo.", es: "La *O* es el globo." },
              text: { en: "In the March 2016 studies, the O of ON grows into a planet, a nod to the globe of the parent brand, and GLOBO shrinks to sit on top of the N. Three versions come out of it: the seal, inside a larger circle; GLOBOON, horizontal, for narrow spaces and small sizes; and ON on its own. The negative version comes first.", pt: "Nos estudos de março de 2016, o O de ON cresce e vira um planeta, uma referência ao globo da marca-mãe, e o GLOBO diminui até sentar em cima do N. Daí saem três versões: o selo, dentro de um círculo maior; o GLOBOON, horizontal, para espaços estreitos e tamanhos pequenos; e o ON sozinho. O negativo vem primeiro.", es: "En los estudios de marzo de 2016, la O de ON crece y se vuelve un planeta, una referencia al globo de la marca madre, y GLOBO se achica hasta quedar sobre la N. De ahí salen tres versiones: el sello, dentro de un círculo mayor; GLOBOON, horizontal, para espacios estrechos y tamaños pequeños; y ON solo. El negativo va primero." },
              pillsAll: true, pills: [{ en: "Seal", pt: "Selo", es: "Sello" }, "GLOBOON", "ON"] },
            { goMarca: true, col: 1, span: 12 },
            { src: "images/globo-on/estudos/estudo-02-c.jpg", ar: "2000/1414", col: 1, span: 6, caption: { en: "Studies, March 2016 — weights of GLOBO against ON", pt: "Estudos, março de 2016 — pesos de GLOBO contra o ON", es: "Estudios, marzo de 2016 — pesos de GLOBO frente a ON" } },
            { src: "images/globo-on/estudos/estudo-04-c.jpg", ar: "2000/1414", col: 7, span: 6, caption: { en: "Studies, April 2016 — horizontal and vertical", pt: "Estudos, abril de 2016 — horizontal e vertical", es: "Estudios, abril de 2016 — horizontal y vertical" } },
            { chapter: { en: "04 · Color", pt: "04 · Cor", es: "04 · Color" }, kicker: { en: "Plurality and diversity", pt: "Pluralidade e diversidade", es: "Pluralidad y diversidad" },
              head: { en: "A brand with *no favorite color.*", pt: "Uma marca *sem cor preferida.*", es: "Una marca *sin color preferido.*" },
              text: { en: "Like its parent brand, Globo On is always moving: six colors and a cream, mixed in gradients at 45°, always 75% of one and 25% of the other. The logo and text in negative are always cream, never white. On air, the gradient turns into diagonal bands.", pt: "Como a marca-mãe, o Globo On está sempre em movimento: seis cores e um creme, misturados em degradês a 45°, sempre 75% de uma e 25% de outra. Logo e textos em negativo são sempre creme, nunca branco. No ar, o degradê vira faixas diagonais.", es: "Como su marca madre, Globo On siempre está en movimiento: seis colores y un crema, mezclados en degradados a 45°, siempre 75% de uno y 25% del otro. El logo y los textos en negativo son siempre crema, nunca blancos. Al aire, el degradado se vuelve franjas diagonales." },
              pillsAll: true, pills: ["#E71D73", "#E94E1B", "#32B3CA", "#FFCC00", "#A48A7B", "#F5F0E0"] },
            { goCores: true, col: 1, span: 12 },
            { chapter: { en: "05 · Type", pt: "05 · Tipografia", es: "05 · Tipografía" }, kicker: "Brandon Grotesque · Futura",
              head: { en: "Clarity and *legibility.*", pt: "Clareza e *legibilidade.*", es: "Claridad y *legibilidad.*" },
              text: { en: "Brandon Grotesque is the main typeface, in six weights, set in upper and lower case: titles are never all caps. Futura comes in as the secondary family, for support text.", pt: "A Brandon Grotesque é a fonte principal, em seis pesos, sempre em caixa alta e baixa: título nunca vai só em caixa alta. A Futura entra como família secundária, nos textos de apoio.", es: "Brandon Grotesque es la tipografía principal, en seis pesos, siempre en altas y bajas: los títulos nunca van solo en mayúsculas. Futura entra como familia secundaria, en los textos de apoyo." } },
            { src: "images/globo-on/tipo-glifos-2.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Brandon Grotesque — the main typeface", pt: "Brandon Grotesque — a fonte principal", es: "Brandon Grotesque — la tipografía principal" } },
            { src: "images/globo-on/tipo-pesos-2.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Six weights, one line", pt: "Seis pesos, uma frase", es: "Seis pesos, una frase" } },
            { chapter: { en: "06 · Verbal identity", pt: "06 · Identidade verbal", es: "06 · Identidad verbal" }, kicker: { en: "Fique ON", pt: "Fique ON", es: "Fique ON" },
              head: { en: "Being *ON* connects us.", pt: "Ficar *ON* nos conecta.", es: "Estar *ON* nos conecta." },
              text: { en: "ON is switched on, connected, on air. The FIQUE ON (\"stay on\") signature leads a family of lines for the vignettes: being ON brings us closer, shortens distances, connects us. Sometimes ON hides inside the words, in sONhos (dreams) and cONecta (connects).", pt: "ON é ligado, conectado, no ar. A assinatura FIQUE ON puxa uma família de frases para as vinhetas: Ficar ON aproxima, diminui distâncias, nos conecta. Às vezes o ON se esconde dentro das palavras, em sONhos e cONecta.", es: "ON es encendido, conectado, al aire. La firma FIQUE ON (\"quédate on\") abre una familia de frases para las viñetas: estar ON acerca, acorta distancias, nos conecta. A veces el ON se esconde dentro de las palabras, en sONhos (sueños) y cONecta (conecta)." },
              pills: ["*FIQUE ON", "Ficar ON aproxima", "É ficando ON que ficamos juntos", "sONhos · cONecta"] },
            { word: { glyph: "ON", img: "images/globo-on/on-brandon.png", lang: "en", head: "ON · on", note: { en: "English · switched on, connected, on air", pt: "inglês · ligado, conectado, no ar", es: "inglés · encendido, conectado, al aire" } }, col: 1, span: 12 },
            { video: "images/globo-on/vinhetas/vinheta-2.mp4", webm: "images/globo-on/vinhetas/vinheta-2.webm", poster: "images/globo-on/vinhetas/vinheta-2-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 12, caption: { en: "Vignette — Ficar ON é se ligar em tudo que emociona", pt: "Vinheta — Ficar ON é se ligar em tudo que emociona", es: "Viñeta — Ficar ON é se ligar em tudo que emociona" } },
            { video: "images/globo-on/vinhetas/vinheta-4.mp4", webm: "images/globo-on/vinhetas/vinheta-4.webm", poster: "images/globo-on/vinhetas/vinheta-4-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 12, caption: { en: "Vignette — Ligue a energia da emoção, dos sonhos, da imaginação", pt: "Vinheta — Ligue a energia da emoção, dos sonhos, da imaginação", es: "Viñeta — Ligue a energia da emoção, dos sonhos, da imaginação" } },
            { video: "images/globo-on/vinhetas/vinheta-3.mp4", webm: "images/globo-on/vinhetas/vinheta-3.webm", poster: "images/globo-on/vinhetas/vinheta-3-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 4 },
            { video: "images/globo-on/vinhetas/vinheta-6.mp4", webm: "images/globo-on/vinhetas/vinheta-6.webm", poster: "images/globo-on/vinhetas/vinheta-6-poster.jpg", ar: "16/9", offset: 1.5, col: 5, span: 4 },
            { video: "images/globo-on/vinhetas/vinheta-7.mp4", webm: "images/globo-on/vinhetas/vinheta-7.webm", poster: "images/globo-on/vinhetas/vinheta-7-poster.jpg", ar: "16/9", offset: 3, col: 9, span: 4, caption: { en: "É ficando ON que ficamos juntos · Ficar ON aproxima · nos cONecta com os sONhos", pt: "É ficando ON que ficamos juntos · Ficar ON aproxima · nos cONecta com os sONhos", es: "É ficando ON que ficamos juntos · Ficar ON aproxima · nos cONecta com os sONhos" } },
            { chapter: { en: "07 · 3D signature", pt: "07 · Assinatura 3D", es: "07 · Firma 3D" }, kicker: { en: "End of every vignette", pt: "Fim de cada vinheta", es: "Final de cada viñeta" },
              head: { en: "The mark in *three dimensions.*", pt: "A marca em *três dimensões.*", es: "La marca en *tres dimensiones.*" },
              text: { en: "To close vignettes and promos, the seal gets volume: extruded in cream, over the gradient. FIQUE ON became an object too, in white letters.", pt: "Para fechar vinhetas e chamadas, o selo ganha volume: extrudado em creme, sobre o degradê. O FIQUE ON também virou objeto, em letras brancas.", es: "Para cerrar viñetas y promos, el sello gana volumen: extruido en crema, sobre el degradado. FIQUE ON también se volvió objeto, en letras blancas." } },
            { src: "images/globo-on/onair/fique-on-03.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "FIQUE ON, the signature in 3D", pt: "FIQUE ON, a assinatura em 3D", es: "FIQUE ON, la firma en 3D" } },
            { src: "images/globo-on/onair/fique-on-05.jpg", ar: "16/9", col: 1, span: 4 },
            { src: "images/globo-on/onair/fique-on-04.jpg", ar: "16/9", col: 5, span: 4 },
            { src: "images/globo-on/onair/fique-on-06.jpg", ar: "16/9", col: 9, span: 4, caption: { en: "One card per color", pt: "Uma cartela por cor", es: "Una cartela por color" } },
            { src: "images/globo-on/fique-on-3d-1.jpg", ar: "16/9", col: 1, span: 6 },
            { src: "images/globo-on/fique-on-3d-2.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "White on white — the object before the color", pt: "Branco sobre branco — o objeto antes da cor", es: "Blanco sobre blanco — el objeto antes del color" } },
            { grid: "fluxo", fullWidthIntro: true, chapter: { en: "08 · On air", pt: "08 · No ar", es: "08 · Al aire" }, kicker: { en: "On air 2016", pt: "On air 2016", es: "On air 2016" },
              head: { en: "From *You're watching* to *Today.*", pt: "Do *Você está assistindo* ao *Hoje.*", es: "De *Estás viendo* a *Hoy.*" },
              text: { en: "The system on screen: schedule cards with the photo cut by an arc, Luanda and Maputo times side by side, and a FIQUE ON card closing each vignette.", pt: "O sistema na tela: os cards de programação com a foto recortada por um arco, os horários de Luanda e Maputo lado a lado e uma cartela FIQUE ON fechando cada vinheta.", es: "El sistema en pantalla: las tarjetas de programación con la foto cortada por un arco, los horarios de Luanda y Maputo lado a lado y una cartela FIQUE ON que cierra cada viñeta." } },
            { video: "images/globo-on/onair/assistindo-rosa.mp4", webm: "images/globo-on/onair/assistindo-rosa.webm", poster: "images/globo-on/onair/assistindo-rosa-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 12, caption: { en: "You're watching", pt: "Você está assistindo", es: "Estás viendo" } },
            { video: "images/globo-on/onair/assistindo-azul-escuro.mp4", webm: "images/globo-on/onair/assistindo-azul-escuro.webm", poster: "images/globo-on/onair/assistindo-azul-escuro-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 3 },
            { video: "images/globo-on/onair/assistindo-laranja.mp4", webm: "images/globo-on/onair/assistindo-laranja.webm", poster: "images/globo-on/onair/assistindo-laranja-poster.jpg", ar: "16/9", offset: 1, col: 4, span: 3 },
            { video: "images/globo-on/onair/assistindo-azul.mp4", webm: "images/globo-on/onair/assistindo-azul.webm", poster: "images/globo-on/onair/assistindo-azul-poster.jpg", ar: "16/9", offset: 2, col: 7, span: 3 },
            { video: "images/globo-on/onair/assistindo-bege.mp4", webm: "images/globo-on/onair/assistindo-bege.webm", poster: "images/globo-on/onair/assistindo-bege-poster.jpg", ar: "16/9", offset: 3, col: 10, span: 3, caption: { en: "You're watching — the same card in other colors", pt: "Você está assistindo — o mesmo card em outras cores", es: "Estás viendo — la misma tarjeta en otros colores" } },
            { video: "images/globo-on/onair/dia-azul-escuro.mp4", webm: "images/globo-on/onair/dia-azul-escuro.webm", poster: "images/globo-on/onair/dia-azul-escuro-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 12, caption: { en: "Show of the day — the photo inside the circle, Luanda and Maputo times, and the seal closing it", pt: "Programa do dia — a foto dentro do círculo, os horários de Luanda e Maputo e o selo fechando", es: "Programa del día — la foto dentro del círculo, los horarios de Luanda y Maputo y el sello que cierra" } },
            { video: "images/globo-on/onair/dia-rosa.mp4", webm: "images/globo-on/onair/dia-rosa.webm", poster: "images/globo-on/onair/dia-rosa-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 3 },
            { video: "images/globo-on/onair/dia-laranja.mp4", webm: "images/globo-on/onair/dia-laranja.webm", poster: "images/globo-on/onair/dia-laranja-poster.jpg", ar: "16/9", offset: 1, col: 4, span: 3 },
            { video: "images/globo-on/onair/dia-azul.mp4", webm: "images/globo-on/onair/dia-azul.webm", poster: "images/globo-on/onair/dia-azul-poster.jpg", ar: "16/9", offset: 2, col: 7, span: 3 },
            { video: "images/globo-on/onair/dia-bege.mp4", webm: "images/globo-on/onair/dia-bege.webm", poster: "images/globo-on/onair/dia-bege-poster.jpg", ar: "16/9", offset: 3, col: 10, span: 3 },
            { video: "images/globo-on/onair/hoje-rosa.mp4", webm: "images/globo-on/onair/hoje-rosa.webm", poster: "images/globo-on/onair/hoje-rosa-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 12, caption: { en: "Today — the show of the night inside the circle, Luanda and Maputo times below", pt: "Hoje — o programa da noite dentro do círculo, horários de Luanda e Maputo embaixo", es: "Hoy — el programa de la noche dentro del círculo, horarios de Luanda y Maputo abajo" } },
            { video: "images/globo-on/onair/hoje-azul-escuro.mp4", webm: "images/globo-on/onair/hoje-azul-escuro.webm", poster: "images/globo-on/onair/hoje-azul-escuro-poster.jpg", ar: "16/9", offset: 0, col: 1, span: 3 },
            { video: "images/globo-on/onair/hoje-laranja.mp4", webm: "images/globo-on/onair/hoje-laranja.webm", poster: "images/globo-on/onair/hoje-laranja-poster.jpg", ar: "16/9", offset: 1, col: 4, span: 3 },
            { video: "images/globo-on/onair/hoje-azul.mp4", webm: "images/globo-on/onair/hoje-azul.webm", poster: "images/globo-on/onair/hoje-azul-poster.jpg", ar: "16/9", offset: 2, col: 7, span: 3 },
            { video: "images/globo-on/onair/hoje-bege.mp4", webm: "images/globo-on/onair/hoje-bege.webm", poster: "images/globo-on/onair/hoje-bege-poster.jpg", ar: "16/9", offset: 3, col: 10, span: 3, caption: { en: "Today — the same card in other colors", pt: "Hoje — o mesmo card em outras cores", es: "Hoy — la misma tarjeta en otros colores" } },
            { grid: "fluxo", fullWidthIntro: true, chapter: { en: "09 · Styleframes", pt: "09 · Styleframes", es: "09 · Styleframes" }, kicker: { en: "The originals, 2016", pt: "Os originais, 2016", es: "Los originales, 2016" },
              head: { en: "The screen, *frame by frame.*", pt: "A tela, *quadro a quadro.*", es: "La pantalla, *cuadro a cuadro.*" },
              text: { en: "The original styleframes, before they moved: the week line-up, Watch now, Today and Tomorrow, each show in its own color, with Luanda and Maputo times side by side.", pt: "Os styleframes originais, antes de ganharem movimento: a grade da semana, o Assista agora, o Hoje e o Amanhã, cada programa na sua cor, com os horários de Luanda e Maputo lado a lado.", es: "Los styleframes originales, antes de moverse: la programación de la semana, Assista agora, Hoje y Amanhã, cada programa en su color, con los horarios de Luanda y Maputo lado a lado." } },
            { loop: { frames: ["images/globo-on/styleframes/semana-seq-a.jpg", "images/globo-on/styleframes/semana-seq-b.jpg", "images/globo-on/styleframes/semana-seq-c.jpg", "images/globo-on/styleframes/semana-seq-d.jpg", "images/globo-on/styleframes/semana-seq-e.jpg", "images/globo-on/styleframes/semana-seq-f.jpg", "images/globo-on/styleframes/semana-seq-g.jpg", "images/globo-on/styleframes/semana-seq-h.jpg", "images/globo-on/styleframes/semana-seq-i.jpg", "images/globo-on/styleframes/semana-seq-j.jpg"], fps: 3, ar: "16/9" }, caption: { en: "Series of the week — the promo frame by frame, Monday to Friday", pt: "Séries da semana — a chamada quadro a quadro, de segunda a sexta", es: "Series de la semana — la promo cuadro a cuadro, de lunes a viernes" }, col: 1, span: 12 }, // was a frame mosaic (Nov 16 2026)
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
              ], col: 1, span: 12, caption: { en: "Original styleframes — Globo On on air, 2016", pt: "Styleframes originais — on air do Globo On, 2016", es: "Styleframes originales — on air de Globo On, 2016" } },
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
      role: { en: "Lead Designer / Illustrator", pt: "Lead Designer / Ilustrador", es: "Lead Designer / Ilustrador" },
      scope: { en: "TV opening // Style frames // Motion", pt: "Abertura de TV // Style frames // Motion", es: "Apertura de TV // Style frames // Motion" },
      sector: { en: "TV · Entertainment", pt: "TV · Entretenimento", es: "TV · Entretenimiento" },
      deliverables: { en: "Opening (black & white base and color version), style frames, logo and logo animation", pt: "Abertura (base P&B e versão colorida), style frames, logo e animação do logo", es: "Apertura (base en B&N y versión a color), style frames, logo y animación del logo" },
      tags: { en: ["TVOpening", "StyleFrames", "Motion"], pt: ["AberturaDeTV", "StyleFrames", "Motion"], es: ["AperturaDeTV", "StyleFrames", "Motion"] },
      theme: { bg: "#000000", fg: "#ffffff", mute: "#8e8e8e", line: "#2a2a2a", panel: "#111111", accent: "#ffffff" },
      tools: ["Adobe CC"],
      image: "images/cinema-especial/cover.jpg",
      coverVideo: { mp4: "images/cinema-especial/opening.mp4", webm: "images/cinema-especial/opening.webm" }, // v2: film-first cover (Nov 16 2026)
      summary: {
        en: "Opening for Cinema Especial, Globo's movie slot. Ink spreads over old film stock, the featured film's hero surfaces from the stains, and the title lands before the Globo mark closes. Style frames shown with The Amazing Spider-Man as the featured film.",
        pt: "Abertura do Cinema Especial, a faixa de filmes da Globo. A tinta se espalha sobre película antiga, o herói do filme da noite surge das manchas e o título entra antes da marca da Globo fechar. Style frames com O Espetacular Homem-Aranha como filme da noite.", es: "Apertura de Cinema Especial, la franja de películas de Globo. La tinta se esparce sobre película antigua, el héroe del filme de la noche surge de las manchas y el título entra antes de que cierre la marca Globo. Style frames con El Sorprendente Hombre Araña como película de la noche.",
      },
      layout: "loose", grid: "fluxo",
      // Order (Felipe, Oct 27 2026): logo, logo in motion, black & white opening, colour version frame by frame,
      // the full opening, and the Spider-Man style frames last and small. Grids mixed per chapter.
      gallery: [
        { chapter: { en: "01 · Logo", pt: "01 · Logo", es: "01 · Logo" }, kicker: { en: "Final logo", pt: "Logo final", es: "Logo final" },
          head: { en: "The title, *on its own.*", pt: "O título, *sozinho.*", es: "El título, *solo.*" },
          text: { en: "The final logo: CINEMA in heavy caps with the N cut through, ESPECIAL spaced out underneath.", pt: "O logo final: CINEMA em caixa-alta pesada, com o N cortado, e ESPECIAL espaçado embaixo.", es: "El logo final: CINEMA en mayúsculas gruesas, con la N cortada, y ESPECIAL espaciado debajo." } },
        { src: "images/cinema-especial/logo-final-dark.jpg", ar: "16/9", col: 1, span: 12 },
        { chapter: { en: "02 · Logo in motion", pt: "02 · Logo em movimento", es: "02 · Logo en movimiento" }, kicker: { en: "3s animation", pt: "Animação de 3s", es: "Animación de 3 s" }, grid: "fluxo",
          head: { en: "Ink sweeps, *the title settles.*", pt: "A tinta varre, *o título pousa.*", es: "La tinta barre, *el título se asienta.*" },
          text: { en: "In the 3-second animation, the ink sweeps across the screen until the title settles.", pt: "Na animação de 3 segundos, a tinta varre a tela até o título pousar.", es: "En la animación de 3 segundos, la tinta barre la pantalla hasta que el título se asienta." } },
        { video: "images/cinema-especial/logo-anim.mp4", webm: "images/cinema-especial/logo-anim.webm", poster: "images/cinema-especial/logo-anim-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Logo animation — 3s", pt: "Animação do logo — 3s", es: "Animación del logo — 3 s" } },
        { chapter: { en: "03 · Black & white opening", pt: "03 · Abertura P&B", es: "03 · Apertura en B&N" }, grid: "fluxo", kicker: { en: "Ink · film stock · title", pt: "Tinta · película · título", es: "Tinta · película · título" },
          head: { en: "One base, *any film.*", pt: "Uma base, *qualquer filme.*", es: "Una base, *cualquier película.*" },
          text: { en: "The opening was built first in black and white, with no film inside: paper, ink stains, scratched film stock and the title. That base carries the whole sequence, from Globo Apresenta to the Cinema Especial logo.", pt: "A abertura nasceu em preto e branco, sem filme nenhum dentro: papel, manchas de tinta, película riscada e o título. Essa base segura a sequência inteira, do Globo Apresenta ao logo do Cinema Especial.", es: "La apertura nació en blanco y negro, sin ninguna película adentro: papel, manchas de tinta, película rayada y el título. Esa base sostiene toda la secuencia, desde Globo Apresenta hasta el logo de Cinema Especial." } },
        { loop: { frames: ["images/cinema-especial/base-01.jpg", "images/cinema-especial/base-02.jpg", "images/cinema-especial/base-03.jpg", "images/cinema-especial/base-04.jpg", "images/cinema-especial/base-05.jpg", "images/cinema-especial/base-06.jpg", "images/cinema-especial/base-07.jpg"], fps: 3, ar: "16/9" }, caption: { en: "Black & white base", pt: "Base P&B", es: "Base en B&N" }, col: 1, span: 12 }, // v2: was a flip of these frames (Nov 16 2026)
        { chapter: { en: "04 · Color version", pt: "04 · Versão colorida", es: "04 · Versión a color" }, kicker: { en: "The film of the night", pt: "O filme da noite", es: "La película de la noche" },
          head: { en: "The same base, now *on fire.*", pt: "A mesma base, agora *pegando fogo.*", es: "La misma base, ahora *en llamas.*" },
          text: { en: "Over the same base, the paper turns warm, the ink burns in reds and browns, and the stars of the night's film surface from the stains while CINEMA and ESPECIAL slide in.", pt: "Na mesma base, o papel esquenta, a tinta queima em vermelhos e marrons e os astros do filme da noite surgem das manchas enquanto CINEMA e ESPECIAL deslizam pra dentro.", es: "Sobre la misma base, el papel se calienta, la tinta arde en rojos y marrones, y las estrellas de la película de la noche surgen de las manchas mientras CINEMA y ESPECIAL se deslizan en pantalla." } },
        { loop: { frames: ["images/cinema-especial/color-01.jpg", "images/cinema-especial/color-02.jpg", "images/cinema-especial/color-03.jpg", "images/cinema-especial/color-04.jpg", "images/cinema-especial/color-05.jpg", "images/cinema-especial/color-06.jpg", "images/cinema-especial/color-07.jpg"], fps: 3, ar: "16/9" }, caption: { en: "Color version", pt: "Versão colorida", es: "Versión a color" }, col: 1, span: 12 }, // v2: was a flip of these frames (Nov 16 2026)
        { fullWidthIntro: true, chapter: { en: "05 · Opening", pt: "05 · Abertura", es: "05 · Apertura" }, kicker: { en: "Globo's movie slot", pt: "A faixa de filmes da Globo", es: "La franja de películas de Globo" }, grid: "fluxo",
          head: { en: "Ink, old film and the *hero of the night.*", pt: "Tinta, película antiga e o *herói da noite.*", es: "Tinta, película antigua y el *héroe de la noche.*" },
          text: { en: "Ink spreads over old film stock, the featured film's hero surfaces from the stains, and the title lands before the Globo mark closes.", pt: "A tinta se espalha sobre película antiga, o herói do filme da noite surge das manchas e o título entra antes da marca da Globo fechar.", es: "La tinta se esparce sobre película antigua, el héroe del filme de la noche surge de las manchas y el título entra antes de que cierre la marca Globo." } },
        { size: "cinema-finale", video: "images/cinema-especial/opening.mp4", webm: "images/cinema-especial/opening.webm", poster: "images/cinema-especial/opening-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Opening — 7s preview", pt: "Abertura — prévia de 7s", es: "Apertura — avance de 7 s" } },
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
      role: { en: "Art Direction · Opening Design", pt: "Direção de Arte · Abertura", es: "Dirección de Arte · Apertura" },
      scope: { en: "TV opening // Visual identity // Entertainment", pt: "Abertura de TV // Identidade visual // Entretenimento", es: "Apertura de TV // Identidad visual // Entretenimiento" },
      sector: { en: "Television · Music · Entertainment", pt: "Televisão · Música · Entretenimento", es: "Televisión · Música · Entretenimiento" },
      deliverables: { en: "Opening title sequence, logo development and visual studies", pt: "Abertura, desenvolvimento de marca e estudos visuais", es: "Apertura, desarrollo de marca y estudios visuales" },
      tags: { en: ["TVOpening", "TitleSequence", "VisualIdentity"], pt: ["AberturaDeTV", "Vinheta", "IdentidadeVisual"], es: ["AperturaDeTV", "Viñeta", "IdentidadVisual"] },
      theme: { bg: "#070316", fg: "#ffffff", mute: "#a29bb9", line: "#39304d", panel: "#120b28", accent: "#e900d2" },
      tools: ["Adobe CC"],
      image: "images/popstar/neon.jpg",
      coverVideo: { mp4: "images/popstar/opening-v2.mp4", webm: "images/popstar/opening.webm" }, // v2: film-first cover (Nov 16 2026)
      hero: "bleed",
      heroAr: "16/9",
      summary: {
        en: "A stage built for familiar faces in unfamiliar roles. In Globo's 2017 musical reality PopStar, 14 TV personalities took the spotlight as singers. I worked on the show's opening: a star-shaped identity moving from a stripped-back graphic symbol into a colorful, glowing entertainment spectacle.",
        pt: "Um palco pra rostos conhecidos em papéis inesperados. No PopStar, reality musical da Globo de 2017, 14 personalidades da TV encararam o microfone como cantores. Trabalhei na abertura do programa: uma identidade em torno da estrela, que sai de um símbolo gráfico enxuto e vira um espetáculo de luz e cor.", es: "Un escenario para caras conocidas en papeles inesperados. En PopStar, el reality musical de Globo de 2017, 14 personalidades de la TV se animaron a cantar frente al micrófono. Trabajé en la apertura del programa: una identidad construida alrededor de la estrella, que pasa de un símbolo gráfico mínimo a un espectáculo de luz y color.",
      },
      layout: "loose", grid: "fluxo",
      gallery: [
        { chapter: { en: "01 · Opening", pt: "01 · Abertura", es: "01 · Apertura" }, kicker: { en: "TV Globo · 2017", pt: "TV Globo · 2017", es: "TV Globo · 2017" },
          head: { en: "From familiar faces to *pop stars.*", pt: "De rostos conhecidos a *astros pop.*", es: "De caras conocidas a *estrellas pop.*" },
          text: { en: "The opening connects the show's central idea with the energy of a live music performance: 14 familiar faces step out of their usual roles and into the spotlight.", pt: "A abertura leva a ideia do programa pra energia de um show ao vivo: 14 rostos conhecidos saem dos papéis de sempre e vão pro centro do palco.", es: "La apertura lleva la idea del programa a la energía de un show en vivo: 14 caras conocidas dejan sus papeles de siempre y se van al centro del escenario." } },
        { fullWidthIntro: true, chapter: { en: "02 · Visual identity", pt: "02 · Identidade visual", es: "02 · Identidad visual" }, kicker: { en: "Symbol · Wordmark", pt: "Símbolo · Logotipo", es: "Símbolo · Logotipo" },
          head: { en: "The star starts *with a line.*", pt: "A estrela começa *com uma linha.*", es: "La estrella empieza *con una línea.*" },
          text: { en: "Simple strokes outline the star and staff-like graphic, setting up the foundation for the PopStar wordmark and the full on-screen identity.", pt: "Traços simples desenham a estrela sobre uma estrutura que lembra uma pauta musical. É a base do logotipo PopStar e de toda a identidade na tela.", es: "Trazos simples dibujan la estrella sobre una estructura que recuerda a un pentagrama. Es la base del logotipo PopStar y de toda la identidad en pantalla." } },
        { flipWide: true, flip: [
          { src: "images/popstar/symbol-tight.jpg", popstarInvert: true, ar: "16/9", caption: { en: "Symbol study", pt: "Estudo do símbolo", es: "Estudio del símbolo" } },
          { src: "images/popstar/logo-tight.jpg", popstarInvert: true, ar: "16/9", caption: { en: "Wordmark construction", pt: "Construção do logotipo", es: "Construcción del logotipo" } }
        ], col: 1, span: 12 },
        { video: "images/popstar/opening-v2.mp4", webm: "images/popstar/opening.webm", poster: "images/popstar/neon.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Original PopStar opening · TV Globo · 2017", pt: "Abertura original do PopStar · TV Globo · 2017", es: "Apertura original de PopStar · TV Globo · 2017" } },
        { chapter: { en: "03 · Showtime", pt: "03 · Hora do show", es: "03 · Hora del show" }, kicker: { en: "The on-screen expression", pt: "A identidade na tela", es: "La identidad en pantalla" },
          head: { en: "From black lines to *neon lights.*", pt: "Do traço preto às *luzes de neon.*", es: "Del trazo negro a las *luces de neón.*" },
          text: { en: "The restrained graphic foundation transforms into a bright stage-world of glowing lines, saturated color and showtime spectacle.", pt: "A base gráfica contida vira um universo de palco: linhas luminosas, cores saturadas e clima de grande show.", es: "La base gráfica contenida se convierte en un universo de escenario: líneas luminosas, colores saturados y clima de gran show." } },
        { src: "images/popstar/neon.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "PopStar — final on-screen identity", pt: "PopStar — identidade final na tela", es: "PopStar — identidad final en pantalla" } },
        { chapter: { en: "04 · On air", pt: "04 · No ar", es: "04 · Al aire" }, kicker: { en: "Sunday afternoons · Globo", pt: "Domingo à tarde · Globo", es: "Domingos por la tarde · Globo" },
          head: { en: "Familiar faces. *Unexpected voices.*", pt: "Rostos conhecidos. *Vozes inesperadas.*", es: "Rostros conocidos. *Voces inesperadas.*" },
          text: { en: "Hosted by Fernanda Lima, the first season brought together André Frateschi, Claudio Lins, Eduardo Sterblitch, Fabiana Karla, Lucio Mauro Filho, Mariana Rios, Sabrina Parlatore and other TV personalities. André Frateschi won the 2017 final.", pt: "Apresentada por Fernanda Lima, a primeira temporada reuniu André Frateschi, Claudio Lins, Eduardo Sterblitch, Fabiana Karla, Lucio Mauro Filho, Mariana Rios, Sabrina Parlatore e outras personalidades da TV. André Frateschi venceu a final de 2017.", es: "Conducida por Fernanda Lima, la primera temporada reunió a André Frateschi, Claudio Lins, Eduardo Sterblitch, Fabiana Karla, Lucio Mauro Filho, Mariana Rios, Sabrina Parlatore y otras personalidades de la TV. André Frateschi ganó la final de 2017." } },
        { src: "images/popstar/cast.jpg", ar: "2048/1365", col: 1, span: 12, caption: { en: "Cast and host · PopStar, 2017", pt: "Elenco e apresentadora · PopStar, 2017", es: "Elenco y conductora · PopStar, 2017" } },
        { episodeLink: { url: "https://globoplay.globo.com/popstar/t/sDWCkghbGS/", title: { en: "Watch the grand final", pt: "Assistir à grande final", es: "Ver la gran final" }, detail: { en: "Episode 10 · 10 Sep 2017 · Globoplay", pt: "Episódio 10 · 10 set 2017 · Globoplay", es: "Episodio 10 · 10 sep 2017 · Globoplay" } } },
      ],
    },
        {
          // Globoplay, 2015 (own project until Nov 13 2026)
          slug: "globoplay",
          title: "Globoplay",
          type: "branding",
          client: "Globo",
          credits: [
            { role: { en: "Animation", pt: "Animação", es: "Animación" }, name: "Bild" },
            { role: "Type design", name: "Plau" },
            { role: { en: "Globo team", pt: "Time Globo", es: "Equipo Globo" }, name: "Mariana Sá, Sérgio Valente, Cristiano Calvé" },
          ],
          year: "2015",
          role: { en: "Lead Designer / Illustrator", pt: "Lead Designer / Ilustrador", es: "Lead Designer / Ilustrador" },
          scope: { en: "Visual identity // Vignette // Motion", pt: "Identidade visual // Vinheta // Motion", es: "Identidad visual // Viñeta // Motion" },
          sector: { en: "Streaming · TV", pt: "Streaming · TV", es: "Streaming · TV" },
          deliverables: { en: "Logo and symbol, vignette, sign-off of the launch film", pt: "Logo e símbolo, vinheta, assinatura do filme de lançamento", es: "Logo y símbolo, viñeta, firma del comercial de lanzamiento" },
          tags: { en: ["Branding", "Streaming", "Motion"], pt: ["Branding", "Streaming", "Motion"], es: ["Branding", "Streaming", "Motion"] },
          tools: ["Adobe CC"],
          image: "images/globoplay/vinheta-poster.jpg",
          coverVideo: { mp4: "images/globoplay/vinheta.mp4" },
          summary: {
            en: "Visual identity for Globoplay, Globo's streaming platform, and direction of its vignette. This is where Globotipo, Globo's own typeface, was born.",
            pt: "Identidade visual do Globoplay, o streaming da Globo, e direção da vinheta. Foi nesse projeto que nasceu a Globotipo, a fonte própria da casa.", es: "Identidad visual de Globoplay, el streaming de Globo, y dirección de la viñeta. En este proyecto nació Globotipo, la tipografía propia de la casa.",
          },
          layout: "loose", grid: "destaque",
          gallery: [
            { chapter: { en: "02 · Type", pt: "02 · Tipografia", es: "02 · Tipografía" }, kicker: { en: "Where Globotipo was born", pt: "Onde nasceu a Globotipo", es: "Donde nació Globotipo" },
              head: { en: "A more modern *Futura.*", pt: "Uma Futura *mais moderna.*", es: "Una Futura *más moderna.*" },
              text: { en: "Globo still mixed Swiss, Avant Garde and Futura. Globoplay is when we decided on our own typeface: my idea was a more modern Futura with rounded corners.", pt: "A Globo ainda misturava Swiss, Avant Garde e Futura. Foi no Globoplay que a gente decidiu ter uma fonte própria: minha ideia era uma Futura mais moderna, com cantos arredondados.", es: "Globo todavía mezclaba Swiss, Avant Garde y Futura. Con Globoplay decidimos tener una tipografía propia: mi idea era una Futura más moderna, de esquinas redondeadas." },
              pills: ["Swiss", "Avant Garde", "Futura", "*Globotipo"] },
            { src: "images/globoplay/logo-05.jpg", ar: "1920/480", col: 1, span: 12, caption: { en: "The logo, already with the rounded letters", pt: "O logo, já com as letras arredondadas", es: "El logo, ya con las letras redondeadas" } },
            { src: "images/globo/globotipo-familia.jpg", ar: "1901/1028", col: 1, span: 12, caption: { en: "Globotipo, the family that grew out of it", pt: "Globotipo, a família que saiu daqui", es: "Globotipo, la familia que salió de aquí" } },
            { chapter: { en: "03 · Brand", pt: "03 · Marca", es: "03 · Marca" }, kicker: { en: "Logo and symbol", pt: "Logo e símbolo", es: "Logo y símbolo" },
              head: { en: "Globo's circle *hits play.*", pt: "O círculo da Globo *aperta o play.*", es: "El círculo de Globo *le da play.*" },
              text: { en: "The symbol joins the Globo circle to a play button. In the vignette, strokes and color build the full name, which then folds into the symbol.", pt: "O símbolo junta o círculo da Globo com o botão de play. Na vinheta, traços e cor vão montando o nome inteiro, que depois se fecha no símbolo.", es: "El símbolo junta el círculo de Globo con el botón de play. En la viñeta, trazos y color van armando el nombre completo, que después se cierra en el símbolo." } },
            { loop: { frames: ["images/globoplay/logo-01.jpg", "images/globoplay/logo-02.jpg", "images/globoplay/logo-03.jpg", "images/globoplay/logo-04.jpg", "images/globoplay/logo-05.jpg", "images/globoplay/logo-06.jpg"], fps: 4, ar: "1920/480" }, caption: { en: "Vignette", pt: "Vinheta", es: "Viñeta" }, col: 1, span: 12 }, // v2: was a flip of these frames (Nov 16 2026)
            { chapter: { en: "04 · Launch", pt: "04 · Lançamento", es: "04 · Lanzamiento" }, kicker: { en: "Launch film", pt: "Filme de lançamento", es: "Comercial de lanzamiento" },
              head: { en: "Globo's faces, *in the palm of your hand.*", pt: "Os rostos da Globo *na palma da mão.*", es: "Los rostros de Globo, *en la palma de tu mano.*" },
              text: { en: "In the launch film the network's faces jump onto phones, tablets and laptops, and the Globoplay sign-off closes it.", pt: "No filme de lançamento, os rostos da casa pulam pro celular, pro tablet e pro notebook, e a assinatura do Globoplay fecha o filme.", es: "En el comercial de lanzamiento, los rostros de la casa saltan al celular, a la tablet y a la laptop, y la firma de Globoplay cierra el comercial." } },
            { video: "images/globoplay/filme.mp4", webm: "images/globoplay/filme.webm", poster: "images/globoplay/filme-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Launch film — 30s", pt: "Filme de lançamento — 30s", es: "Comercial de lanzamiento — 30s" } },
          ],
        },
    {
      slug: "tela-quente", // was its own project until Nov 26 2026 (Felipe: moved inside Globo); /p/tela-quente/ redirects here
      title: "Tela Quente",
      track: { id: "6ZFbXIJkuI1dVNWvzJzown", name: "Time", by: "Hans Zimmer" },
      type: "motion",
      client: "TV Globo",
      year: "2016",
      role: { en: "Lead Designer / Concept / Illustrator", pt: "Lead Designer / Conceito / Ilustrador", es: "Lead Designer / Concepto / Ilustrador" },
      scope: { en: "TV opening // Logo // 3D // Motion", pt: "Abertura de TV // Logo // 3D // Motion", es: "Apertura de TV // Logo // 3D // Motion" },
      sector: { en: "TV · Entertainment", pt: "TV · Entretenimento", es: "TV · Entretenimiento" },
      deliverables: { en: "Opening, redesigned 3D logo, one opening per film, animatic and studies", pt: "Abertura, logo redesenhado em 3D, uma abertura para cada filme, animático e estudos", es: "Apertura, logo rediseñado en 3D, una apertura para cada película, animatic y estudios" },
      tags: { en: ["TVOpening", "3D", "Motion"], pt: ["AberturaDeTV", "3D", "Motion"], es: ["AperturaDeTV", "3D", "Motion"] },
      tools: ["Adobe CC"],
      image: "images/tela-quente/render-branco.jpg",
      coverVideo: { mp4: "images/tela-quente/abertura.mp4", webm: "images/tela-quente/abertura.webm" }, // v2: film-first cover (Nov 16 2026)
      summary: {
        en: "New opening for Tela Quente, one of Brazil's most classic movie slots, on Globo. The red and silver look gives way to Globo's white and 3D, and the colored screens of the original logo come back as a rainbow.",
        pt: "Nova abertura da Tela Quente, uma das sessões de cinema mais clássicas do Brasil, na Globo. Sai o visual vermelho e prateado, entram o branco e o 3D da Globo, e as telas coloridas do logo original voltam em arco-íris.", es: "Nueva apertura de Tela Quente, una de las funciones de cine más clásicas de Brasil, en Globo. Sale el look rojo y plateado, entran el blanco y el 3D de Globo, y las pantallas de colores del logo original vuelven en arcoíris.",
      },
      layout: "loose", grid: "trilho",
      gallery: [
        { chapter: { en: "01 · Challenge", pt: "01 · Desafio", es: "01 · Desafío" }, kicker: { en: "Where it started", pt: "Onde tudo começou", es: "Dónde empezó todo" },
          head: { en: "Bring back the *colored screens.*", pt: "Trazer de volta as *telas coloridas.*", es: "Traer de vuelta las *pantallas de colores.*" },
          text: { en: "The Tela Quente opening was all red and silver. I wanted to bring back the classic version, with colored screens, and take it to Globo's new look: lots of white and 3D.", pt: "A abertura da Tela Quente era toda vermelha e prateada. Eu quis trazer de volta a versão clássica, com as telas coloridas, e levar isso pro visual novo da Globo: muito branco e 3D.", es: "La apertura de Tela Quente era toda roja y plateada. Quise traer de vuelta la versión clásica, con las pantallas de colores, y llevarla al nuevo look de Globo: mucho blanco y 3D." } },
        { src: "images/tela-quente/logo-1999.jpg", ar: "820/593", col: 1, span: 5, caption: { en: "The classic logo, 1999 — historical reference", pt: "O logo clássico, 1999 — referência histórica", es: "El logo clásico, 1999 — referencia histórica" } },
        { video: "images/tela-quente/abertura-anterior.mp4", webm: "images/tela-quente/abertura-anterior.webm", poster: "images/tela-quente/abertura-anterior-poster.jpg", ar: "16/9", col: 6, span: 7, caption: { en: "The previous opening, red and silver — reference", pt: "A abertura anterior, vermelha e prateada — referência", es: "La apertura anterior, roja y plateada — referencia" } },
        { chapter: { en: "02 · Concept", pt: "02 · Conceito", es: "02 · Concepto" }, kicker: { en: "White, 3D and color", pt: "Branco, 3D e cor", es: "Blanco, 3D y color" },
          head: { en: "All white, and the screens *in rainbow.*", pt: "Tudo branco, e as telas *em arco-íris.*", es: "Todo blanco, y las pantallas *en arcoíris.*" },
          text: { en: "The letters became white 3D blocks and the screens of the E got their color back, in a parallel with the LGBT rainbow flag, a conversation also happening at the time.", pt: "As letras viraram blocos brancos em 3D e as telas do E ganharam cor de novo, num paralelo com a bandeira LGBT do arco-íris, uma conversa que também estava rolando na época.", es: "Las letras se volvieron bloques blancos en 3D y las pantallas de la E volvieron a tener color, en un paralelo con la bandera arcoíris LGBT, una conversación que también estaba en el aire en ese momento." },
          pills: [{ en: "White", pt: "Branco", es: "Blanco" }, "3D", { en: "*Colored screens", pt: "*Telas coloridas", es: "*Pantallas de colores" }, { en: "Rainbow", pt: "Arco-íris", es: "Arcoíris" }] },
        { src: "images/tela-quente/cover.jpg", ar: "2000/1124", col: 1, span: 12, caption: { en: "The new logo, white 3D with the rainbow screens", pt: "O novo logo, 3D branco com as telas em arco-íris", es: "El nuevo logo, 3D blanco con las pantallas en arcoíris" } },
        { chapter: { en: "03 · Opening", pt: "03 · Abertura", es: "03 · Apertura" }, kicker: { en: "The final opening", pt: "A abertura final", es: "La apertura final" },
          head: { en: "Glass, light and the logo *floating in the studio.*", pt: "Vidro, luz e o logo *flutuando no estúdio.*", es: "Vidrio, luz y el logo *flotando en el estudio.*" },
          text: { en: "In the final opening, glass shards swirl through a concrete studio, form a crystal car that shatters into light, and the logo settles, floating in the middle of the room.", pt: "Na abertura final, cacos de vidro giram por um estúdio de concreto, formam um carro de cristal que se desfaz em luz, e o logo pousa, flutuando no meio da sala.", es: "En la apertura final, fragmentos de vidrio giran por un estudio de concreto, forman un auto de cristal que se deshace en luz, y el logo se posa, flotando en medio de la sala." } },
        { video: "images/tela-quente/abertura.mp4", webm: "images/tela-quente/abertura.webm", poster: "images/tela-quente/abertura-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Opening — 7s", pt: "Abertura — 7s", es: "Apertura — 7s" } },
        { chapter: { en: "04 · One opening per film", pt: "04 · Uma abertura para cada filme", es: "04 · Una apertura para cada película" }, kicker: { en: "The film of the night", pt: "O filme da noite", es: "La película de la noche" },
          head: { en: "The studio stays, *the film comes in.*", pt: "O estúdio fica, *o filme entra.*", es: "El estudio se queda, *la película entra.*" },
          text: { en: "As in Cinema Especial, the idea was for the opening to always link to the film. The studio and the logo stay, and the night's film takes over the room: the wave floods it, Maleficent walks in, the tornado passes through.", pt: "Como no Cinema Especial, a ideia era a abertura conversar sempre com o filme. O estúdio e o logo ficam, e o filme da noite toma conta da sala: a onda invade, a Malévola entra, o tornado passa.", es: "Como en Cinema Especial, la idea era que la apertura siempre dialogara con la película. El estudio y el logo se quedan, y la película de la noche se adueña de la sala: la ola la inunda, entra Maléfica, pasa el tornado." } },
        { src: "images/tela-quente/filme-a-onda.jpg", ar: "16/9", col: 1, span: 4, caption: { en: "The Wave", pt: "A Onda", es: "La ola" } },
        { src: "images/tela-quente/filme-malevola.jpg", ar: "16/9", col: 5, span: 4, caption: { en: "Maleficent", pt: "Malévola", es: "Maléfica" } },
        { src: "images/tela-quente/filme-no-olho-do-tornado.jpg", ar: "16/9", col: 9, span: 4, caption: { en: "Into the Storm", pt: "No Olho do Tornado", es: "En el tornado" } },
        { chapter: { en: "05 · Process", pt: "05 · Processo", es: "05 · Proceso" }, kicker: { en: "Animatic · studies", pt: "Animático · estudos", es: "Animatic · estudios" },
          head: { en: "Before the final, *other paths.*", pt: "Antes da versão final, *outros caminhos.*", es: "Antes de la versión final, *otros caminos.*" },
          text: { en: "The first animatic set the logo in an all-white world: a popcorn bucket opens onto it, surrounded by films turned into white objects. Another study dropped colored glass pieces into the logo.", pt: "O primeiro animático colocava o logo num mundo todo branco: um balde de pipoca se abre e revela o logo, cercado de filmes transformados em objetos brancos. Outro estudo jogava peças de vidro coloridas sobre o logo.", es: "El primer animatic ponía el logo en un mundo todo blanco: un balde de palomitas se abre y revela el logo, rodeado de películas convertidas en objetos blancos. Otro estudio dejaba caer piezas de vidrio de colores sobre el logo." } },
        { video: "images/tela-quente/animatico.mp4", webm: "images/tela-quente/animatico.webm", poster: "images/tela-quente/animatico-poster.jpg", ar: "16/9", col: 1, span: 6, caption: { en: "First animatic — 6s", pt: "Primeiro animático — 6s", es: "Primer animatic — 6s" } },
        { video: "images/tela-quente/estudo-vidro.mp4", webm: "images/tela-quente/estudo-vidro.webm", poster: "images/tela-quente/estudo-vidro-poster.jpg", ar: "16/9", col: 7, span: 6, caption: { en: "Study, colored glass — 8s", pt: "Estudo, vidro colorido — 8s", es: "Estudio, vidrio de colores — 8s" } },
        { src: "images/tela-quente/render-branco-icones.jpg", ar: "1920/1078", col: 1, span: 12, caption: { en: "The white world of the animatic, films turned into objects", pt: "O mundo branco do animático, com filmes virando objetos", es: "El mundo blanco del animatic, películas convertidas en objetos" } },
        { chapter: { en: "06 · Behind the scenes", pt: "06 · Bastidores", es: "06 · Detrás de cámaras" }, kicker: { en: "Many people, many ideas", pt: "Muita gente, muitas ideias", es: "Mucha gente, muchas ideas" },
          head: { en: "One opening, *many ideas.*", pt: "Uma abertura, *muitas ideias.*", es: "Una apertura, *muchas ideas.*" },
          text: { en: "At a broadcaster, many people take part in an opening. It went through many versions, and you learn to embrace ideas along the way. It is never one creation alone, and always a pleasure.", pt: "Numa emissora, muita gente participa de uma abertura. Essa passou por muitas versões, e a gente aprende a abraçar as ideias que aparecem no caminho. Nunca é criação de uma pessoa só, e é sempre um prazer.", es: "En una televisora, mucha gente participa en una apertura. Esta pasó por muchas versiones, y uno aprende a abrazar las ideas que aparecen en el camino. Nunca es creación de una sola persona, y siempre es un gusto." } },
      ],
    },
      ],
    },
    {
      title: "XP Inc.",
      track: { id: "5W3cjX2J3tjhG8zb6u0qHn", name: "Harder, Better, Faster, Stronger", by: "Daft Punk" },
      type: "campaign",
      client: "XP Inc.",
      year: "2021",
      role: { en: "Art Director", pt: "Diretor de Arte", es: "Director de Arte" },
      scope: { en: "Sponsorship identity // Campaign", pt: "Identidade de patrocínio // Campanha", es: "Identidad de patrocinio // Campaña" },
      sector: { en: "Investments · Sport", pt: "Investimentos · Esporte", es: "Inversiones · Deporte" },
      deliverables: { en: "Sponsorship sign-off, key visuals and athlete stories", pt: "Assinatura de patrocínio, key visuals e histórias de atletas", es: "Firma de patrocinio, key visuals e historias de atletas" },
      tags: { en: ["SponsorshipIdentity", "Campaign", "Sport"], pt: ["IdentidadeDePatrocínio", "Campanha", "Esporte"], es: ["IdentidadDePatrocinio", "Campaña", "Deporte"] },
      // Black page, white type, XP yellow accent
      theme: { bg: "#000000", fg: "#ffffff", mute: "#8e8e8e", line: "#2a2a2a", panel: "#111111", accent: "#fec142" },
      tools: ["Adobe CC"],
      image: "images/xp/stadium.jpg",
      hero: "bleed",
      heroAr: "16/9",
      summary: {
        en: "XP doesn't sponsor Brazilian sport, it invests in it. One crossed-out word becomes the sign-off: “Investidora oficial do esporte brasileiro”.",
        pt: "A XP não patrocina o esporte brasileiro: investe nele. Uma palavra riscada vira a assinatura: “Investidora oficial do esporte brasileiro”.", es: "XP no patrocina el deporte brasileño: invierte en él. Una palabra tachada se convierte en la firma: “Investidora oficial do esporte brasileiro”.",
      },
      layout: "loose", grid: "fluxo",
      gallery: [
        { chapter: { en: "01 · Idea", pt: "01 · Ideia", es: "01 · Idea" }, kicker: { en: "Sponsor → Investor", pt: "Patrocinadora → Investidora", es: "Patrocinadora → Inversora" },
          head: { en: "XP doesn't sponsor. *It invests.*", pt: "A XP não patrocina. *Investe.*", es: "XP no patrocina. *Invierte.*" },
          text: { en: "An investment company shouldn't sound like any other sponsor. The crossed-out word becomes a statement that works for the Brazilian Olympic Committee and for sport as a whole.", pt: "Uma empresa de investimentos não podia soar como qualquer patrocinador. A palavra riscada vira um posicionamento que serve pro Comitê Olímpico Brasileiro e pro esporte como um todo.", es: "Una empresa de inversiones no podía sonar como cualquier patrocinador. La palabra tachada se convierte en un posicionamiento que sirve para el Comité Olímpico Brasileño y para el deporte en general." } },
        { swap: { before: { en: "Patrocinadora", pt: "Patrocinadora", es: "Patrocinadora" }, after: { en: "Investidora", pt: "Investidora", es: "Investidora" } }, col: 1, span: 12 },
        { chapter: { en: "02 · Key visuals", pt: "02 · Key visuals", es: "02 · Key visuals" }, kicker: { en: "Black, white and gold", pt: "Preto, branco e dourado", es: "Negro, blanco y dorado" },
          head: { en: "The athlete at the center, the *investment* around them.", pt: "O atleta no centro, o *investimento* em volta.", es: "El atleta en el centro, la *inversión* alrededor." },
          text: { en: "Black and white portraits of the athletes, lit by a spray of gold, with the crossed-out sign-off always at hand.", pt: "Retratos dos atletas em preto e branco, iluminados por uma explosão dourada, com a assinatura riscada sempre por perto.", es: "Retratos de los atletas en blanco y negro, iluminados por una explosión dorada, con la firma tachada siempre cerca." } },
        { src: "images/xp/design-01.jpg", ar: "16/9", col: 1, span: 12 },
        { src: "images/xp/design-02.jpg", ar: "16/9", col: 1, span: 12 },
        { src: "images/xp/design-03.jpg", ar: "16/9", col: 1, span: 12 },
        { fullWidthIntro: true, chapter: { en: "03 · Chegada / Largada", pt: "03 · Chegada / Largada", es: "03 · Chegada / Largada" }, kicker: { en: "Sport · Campaign extension", pt: "Esporte · Desdobramento de campanha", es: "Deporte · Extensión de campaña" },
          head: { en: "Every finish is *another start.*", pt: "Toda chegada é *uma nova largada.*", es: "Cada llegada es *un nuevo punto de partida.*" },
          text: { en: "A graphic system built around the idea that an athlete's finish line is also a new starting line, from typographic experiments to the swimming and judo campaign executions.", pt: "Um sistema gráfico construído em cima da ideia de que a linha de chegada de um atleta também é uma nova largada, dos estudos tipográficos às peças de natação e judô.", es: "Un sistema gráfico construido sobre la idea de que la meta de un atleta también es un nuevo punto de partida, de los estudios tipográficos a las piezas de natación y judo." } },
        { src: "images/xp/largada-empurra.gif", ar: "2560/1439", col: 1, span: 12, caption: { en: "Largada — hero typography", pt: "Largada — tipografia principal", es: "Largada — tipografía principal" } },
        { src: "images/xp/chegada-largada-03-hd.jpg", ar: "1719/966", col: 1, span: 6, caption: { en: "Swimming — Chegada / Largada", pt: "Natação — Chegada / Largada", es: "Natación — Chegada / Largada" } },
        { src: "images/xp/chegada-largada-04-hd.jpg", ar: "1719/966", col: 7, span: 6, caption: { en: "Judo — Ponto de partida / Ponto final", pt: "Judô — Ponto de partida / Ponto final", es: "Judo — Ponto de partida / Ponto final" } },
        { chapter: { en: "04 · Volleyball", pt: "04 · Vôlei", es: "04 · Vóley" }, grid: "fluxo", kicker: { en: "Athlete stories", pt: "Histórias de atletas", es: "Historias de atletas" },
          head: { en: "Turning a volleyball player into the voice of the LGBTQIA+ community in sport: *XP invests.*", pt: "Transformar um jogador de vôlei na voz da comunidade LGBTQIA+ no esporte: *a XP investe.*", es: "Convertir a un jugador de vóley en la voz de la comunidad LGBTQIA+ en el deporte: *XP invierte.*" } },
        { loop: { frames: ["images/xp/volei-01.jpg", "images/xp/volei-02.jpg", "images/xp/volei-03.jpg", "images/xp/volei-04.jpg"], fps: 1.5, ar: "16/9" }, caption: { en: "Story frames", pt: "Quadros da história", es: "Cuadros de la historia" }, col: 1, span: 12 }, // was four frames in pairs (Nov 16 2026)
        { chapter: { en: "05 · Swimming", pt: "05 · Natação", es: "05 · Natación" }, kicker: { en: "Athlete stories", pt: "Histórias de atletas", es: "Historias de atletas" },
          head: { en: "Turning a Brazilian into the first swimmer in history to win an Olympic medal at 32: *XP invests.*", pt: "Transformar um brasileiro no 1º nadador da história a ganhar medalha olímpica aos 32 anos: *a XP investe.*", es: "Convertir a un brasileño en el 1.er nadador de la historia en ganar una medalla olímpica a los 32 años: *XP invierte.*" } },
        { scrub: { frames: "images/xp/natacao-##.jpg", count: 5 }, ar: "16/9", col: 1, span: 12, caption: { en: "Story frames, played by scroll", pt: "Quadros da história, rodando no scroll", es: "Cuadros de la historia, que avanzan con el scroll" } },
      ],
    },
    {
      title: "DMA",
      track: { id: "2VEZx7NWsZ1D0eJ4uv5Fym", name: "Digital Love", by: "Daft Punk" },
      type: "branding",
      client: "JBS",
      year: "2022",
      role: { en: "Brand Consultant / Brand Designer", pt: "Consultor de marca / Designer de marca", es: "Consultor de marca / Diseñador de marca" },
      scope: { en: "Brand identity // Brandbook // Launch", pt: "Identidade de marca // Brandbook // Lançamento", es: "Identidad de marca // Brandbook // Lanzamiento" },
      sector: { en: "Corporate education", pt: "Educação corporativa", es: "Educación corporativa" },
      deliverables: { en: "Monogram, logo system, palette, typography, pattern, brandbook, launch campaign, stationery and merchandise", pt: "Monograma, sistema de logos, paleta, tipografia, padrão, brandbook, campanha de lançamento, papelaria e brindes", es: "Monograma, sistema de logos, paleta, tipografía, patrón, brandbook, campaña de lanzamiento, papelería y merch" },
      tags: { en: ["Branding", "VisualSystem", "Brandbook", "Launch"], pt: ["Branding", "SistemaVisual", "Brandbook", "Lançamento"], es: ["Branding", "SistemaVisual", "Brandbook", "Lanzamiento"] },
      // Felipe, Nov 13 2026: done alone; the academy launched and became the base for all of JBS's digital initiatives (incl. Seara Minha Receita, a case still to come). Photo scenes are Flora mockups; Felipe, Nov 15 2026: never say "mockup" in site text.
      tools: ["Adobe CC", "*Flora.AI"],
      image: "images/dma/mockup-mural.jpg",
      hero: "bleed",
      heroAr: "2500/1061",
      theme: { bg: "#f2efe1", fg: "#111111", mute: "#5c5a55", line: "#d4d2c6", panel: "#e8e4d2", accent: "#ff0068", accentText: "#c40055" },
      summary: {
        en: "Digital Marketing Academy by JBS, a school for the marketing teams of one of the world's largest food companies. A brand built from the smallest unit of a screen.",
        pt: "Digital Marketing Academy by JBS, uma escola para os times de marketing de uma das maiores empresas de alimentos do mundo. Uma marca que nasce da menor unidade de uma tela.", es: "Digital Marketing Academy by JBS, una escuela para los equipos de marketing de una de las mayores empresas de alimentos del mundo. Una marca que nace de la unidad más pequeña de una pantalla.",
      },
      layout: "loose", grid: "trilho",
      gallery: [
        { chapter: { en: "01 · Intro", pt: "01 · Intro", es: "01 · Intro" }, kicker: { en: "Digital Marketing Academy", pt: "Digital Marketing Academy", es: "Digital Marketing Academy" },
          head: { en: "Every screen starts with a *pixel.*", pt: "Toda tela começa num *pixel.*", es: "Toda pantalla empieza en un *pixel.*" },
          text: { en: "A school for digital marketing needed a brand that spoke the language of its subject. The idea starts at the smallest unit of a screen: the pixel. From it come the monogram, the palette, the pattern and everything the academy puts out into the world.", pt: "Uma escola de marketing digital precisava de uma marca que falasse a língua do que ensina. A ideia parte da menor unidade de uma tela: o pixel. Dele saem o monograma, a paleta, o padrão e tudo o que a academia põe no mundo.", es: "Una escuela de marketing digital necesitaba una marca que hablara el idioma de lo que enseña. La idea parte de la unidad más pequeña de una pantalla: el pixel. De ahí salen el monograma, la paleta, el patrón y todo lo que la academia pone en el mundo." } },
        { src: "images/dma/teaser-four.jpg", ar: "2000/900", col: 1, span: 12, caption: { en: "One message, four colorways", pt: "Uma mensagem, quatro cores", es: "Un mensaje, cuatro colores" } },
        { chapter: { en: "02 · Challenge", pt: "02 · Desafio", es: "02 · Desafío" }, kicker: { en: "The brief", pt: "O briefing", es: "El brief" },
          head: { en: "One academy, *one face.*", pt: "Uma academia, *uma cara só.*", es: "Una academia, *una sola cara.*" },
          text: { en: "Under contract with JBS, I worked directly with then-CMO Sérgio Valente. He wanted a digital academy to mentor staff and leaders at Seara, Swift, Friboi and the group's other companies, with one name and one face. Digital Marketing Academy was born from the pixel, and went on to become the base for all of JBS's digital initiatives.", pt: "Contratado pela JBS, trabalhei direto com o Sérgio Valente, CMO na época. Ele queria uma academia digital pra mentorar funcionários e líderes da Seara, Swift, Friboi e outras empresas do grupo, com um nome e uma cara só. Daí nasceu a Digital Marketing Academy, a partir do pixel, que virou a base de todas as iniciativas digitais da JBS.", es: "Contratado por JBS, trabajé directo con Sérgio Valente, el CMO de ese momento. Él quería una academia digital para mentorear a empleados y líderes de Seara, Swift, Friboi y otras empresas del grupo, con un solo nombre y una sola cara. De ahí nació Digital Marketing Academy, a partir del pixel, que se volvió la base de todas las iniciativas digitales de JBS." } },
        { src: "images/dma/mockup-stage.jpg", ar: "2000/1116", col: 1, span: 12, caption: { en: "The academy on the big screen", pt: "A academia no telão", es: "La academia en la pantalla grande" } },
        { chapter: { en: "03 · The pixel", pt: "03 · O pixel", es: "03 · El pixel" }, kicker: "pix · el",
          head: { en: "The heart of the brand is *a pixel.*", pt: "O coração da marca é *um pixel.*", es: "El corazón de la marca es *un pixel.*" },
          text: { en: "Pixel comes from pix (pictures) and el (element): the smallest element of an image on a screen. Each one alone is just a colored square; thousands together make any picture. The brand works the same way, square by square.", pt: "Pixel vem de pix (pictures, imagens) e el (element, elemento): a menor parte de uma imagem numa tela. Sozinho é só um quadradinho colorido; aos milhares, forma qualquer imagem. A marca funciona do mesmo jeito, quadradinho por quadradinho.", es: "Pixel viene de pix (pictures, imágenes) y el (element, elemento): la parte más pequeña de una imagen en una pantalla. Solo es apenas un cuadrito de color; por miles, forma cualquier imagen. La marca funciona igual, cuadrito por cuadrito." } },
        { word: { glyph: "pixel", lang: "en", head: "pix·el · pixel", note: { en: "noun · pix (pictures) + el (element), the smallest element of a digital image", pt: "subst. · pix (pictures) + el (element), a menor parte de uma imagem digital", es: "sust. · pix (pictures) + el (element), la parte más pequeña de una imagen digital" } }, col: 1, span: 12 },
        { src: "images/dma/pixel-born.jpg", ar: "2000/610", col: 1, span: 12, caption: { en: "A pixel-born brand", pt: "Uma marca que nasceu de um pixel", es: "Una marca que nació de un pixel" } },
        { chapter: { en: "04 · Monogram", pt: "04 · Monograma", es: "04 · Monograma" }, kicker: { en: "D · M · A", pt: "D · M · A", es: "D · M · A" },
          head: { en: "Built *pixel by pixel.*", pt: "Construído *pixel a pixel.*", es: "Construido *pixel a pixel.*" },
          text: { en: "Three letters stacked on a grid, each one drawn square by square. The monogram comes in two weights, solid and outlined, and carries the full name, Digital Marketing Academy by JBS, beside it or at its foot.", pt: "Três letras empilhadas num grid, cada uma desenhada quadradinho por quadradinho. O monograma tem dois pesos, cheio e vazado, e leva o nome completo, Digital Marketing Academy by JBS, ao lado ou embaixo.", es: "Tres letras apiladas sobre una retícula, cada una dibujada cuadrito por cuadrito. El monograma tiene dos pesos, sólido y calado, y lleva el nombre completo, Digital Marketing Academy by JBS, al lado o abajo." },
          pills: [{ en: "Solid", pt: "Cheio", es: "Sólido" }, { en: "Outlined", pt: "Vazado", es: "Calado" }, { en: "Horizontal", pt: "Horizontal", es: "Horizontal" }, { en: "Vertical", pt: "Vertical", es: "Vertical" }] },
        { src: "images/dma/monogram-pair.jpg", ar: "1408/1195", col: 1, span: 6, caption: { en: "Monogram, two weights", pt: "Monograma, dois pesos", es: "Monograma, dos pesos" } },
        { src: "images/dma/logo-vertical-pair.jpg", ar: "1486/1245", col: 7, span: 6, caption: { en: "Full name at its foot", pt: "Nome completo embaixo", es: "Nombre completo abajo" } },
        { src: "images/dma/logo-horizontal-air.jpg", ar: "2000/769", col: 1, span: 12, caption: { en: "Full name beside it", pt: "Nome completo ao lado", es: "Nombre completo al lado" } },
        { chapter: { en: "05 · System", pt: "05 · Sistema", es: "05 · Sistema" }, kicker: { en: "A variable-voice brand", pt: "Uma marca de voz variável", es: "Una marca de voz variable" },
          head: { en: "No favorite version, *a few clear rules.*", pt: "Nenhuma versão preferida, *poucas regras claras.*", es: "Ninguna versión preferida, *pocas reglas claras.*" },
          text: { en: "DMA has no preferred logo: whoever applies it picks the version that fits best, in six colors or in negative. What holds it together is short: a safe area drawn from the monogram's own letters, minimum sizes for print and screen, and a list of what never to do.", pt: "A DMA não tem logo preferido: quem aplica escolhe a versão que funciona melhor, em seis cores ou em negativo. O que segura tudo é curto: uma área de proteção desenhada com as próprias letras do monograma, tamanhos mínimos pra impresso e tela e uma lista do que nunca fazer.", es: "DMA no tiene logo preferido: quien lo aplica elige la versión que mejor funciona, en seis colores o en negativo. Lo que sostiene todo es corto: un área de protección dibujada con las propias letras del monograma, tamaños mínimos para impreso y pantalla y una lista de lo que nunca hay que hacer." } },
        { src: "images/dma/colour-tags.jpg", ar: "2000/760", col: 1, span: 12, caption: { en: "Six colors, full name below", pt: "Seis cores, nome completo embaixo", es: "Seis colores, nombre completo abajo" } },
        { src: "images/dma/negatives-2.jpg", ar: "2091/940", col: 1, span: 12, caption: { en: "Negative versions", pt: "Versões em negativo", es: "Versiones en negativo" } },
        { src: "images/dma/safe-area.jpg", ar: "2000/1054", col: 1, span: 6, caption: { en: "Safe area and minimum sizes", pt: "Área de proteção e tamanhos mínimos", es: "Área de protección y tamaños mínimos" } },
        { src: "images/dma/dos-donts.jpg", ar: "2000/894", col: 7, span: 6, caption: { en: "What not to do", pt: "O que não fazer", es: "Qué no hacer" } },
        { chapter: { en: "06 · Color and type", pt: "06 · Cor e tipo", es: "06 · Color y tipo" }, kicker: "Gotham",
          head: { en: "Six colors, *no shy ones.*", pt: "Seis cores, *nenhuma tímida.*", es: "Seis colores, *ninguno tímido.*" },
          text: { en: "Paradise Pink, Midnight Blue, Fluorescent Blue, Sunglow Yellow, Deep Saffron and Smart Green, over a warm off-white and grays for the monogram. Gotham sets the type, from Light to Ultra. Less is more: two sizes per piece, three at most, aligned left.", pt: "Paradise Pink, Midnight Blue, Fluorescent Blue, Sunglow Yellow, Deep Saffron e Smart Green, sobre um off-white quente e cinzas pro monograma. A Gotham faz o texto, do Light ao Ultra. Menos é mais: dois tamanhos por peça, no máximo três, alinhados à esquerda.", es: "Paradise Pink, Midnight Blue, Fluorescent Blue, Sunglow Yellow, Deep Saffron y Smart Green, sobre un off-white cálido y grises para el monograma. Gotham compone el texto, del Light al Ultra. Menos es más: dos tamaños por pieza, como mucho tres, alineados a la izquierda." },
          pillsAll: true, pills: ["#FF0068", "#1B1464", "#00EFE8", "#FFCB05", "#FF9933", "#E2E214"] },
        { src: "images/dma/palette-main.jpg", ar: "2000/757", col: 1, span: 12, caption: { en: "Main palette", pt: "Paleta principal", es: "Paleta principal" } },
        { src: "images/dma/type-gotham.jpg", ar: "2000/845", col: 1, span: 12, caption: { en: "Gotham, six weights", pt: "Gotham, seis pesos", es: "Gotham, seis pesos" } },
        { chapter: { en: "07 · Pattern", pt: "07 · Padrão", es: "07 · Patrón" }, kicker: { en: "Square grids are very welcome", pt: "Grades de quadrados são muito bem-vindas", es: "Las retículas de cuadrados son muy bienvenidas" },
          head: { en: "Type *inside the box.*", pt: "Tipo *dentro da caixa.*", es: "Tipo *dentro de la caja.*" },
          text: { en: "The same pixels that build the monogram break apart into a pattern that dresses every surface. Words go inside boxes too: set in Gotham on off-white blocks, they pile up like pixels and turn text into image.", pt: "Os mesmos pixels que formam o monograma se desmancham num padrão que veste todas as superfícies. As palavras também entram em caixas: em Gotham, sobre blocos off-white, elas se empilham como pixels e o texto vira imagem.", es: "Los mismos pixeles que forman el monograma se deshacen en un patrón que viste todas las superficies. Las palabras también entran en cajas: en Gotham, sobre bloques off-white, se apilan como pixeles y el texto se vuelve imagen." } },
        { src: "images/dma/pattern-wide-2.jpg", ar: "2000/887", col: 1, span: 12, caption: { en: "The pixel pattern", pt: "O padrão de pixels", es: "El patrón de pixeles" } },
        { src: "images/dma/teaser-scatter.jpg", ar: "2000/987", col: 1, span: 12, caption: { en: "Type in boxes, scattered over the pattern", pt: "Tipo em caixas, espalhado sobre o padrão", es: "Tipo en cajas, sobre el patrón" } },
        { chapter: { en: "08 · Attitude", pt: "08 · Atitude", es: "08 · Actitud" }, kicker: { en: "Experiment · Explore · Create", pt: "Experimentar · Explorar · Criar", es: "Experimentar · Explorar · Crear" },
          head: { en: "Don't be *afraid.*", pt: "Sem *medo.*", es: "Sin *miedo.*" },
          text: { en: "Learning digital marketing means testing, getting it wrong and trying again. The brand's voice says it straight: don't be afraid to experiment, to explore, to innovate, to subvert, to create.", pt: "Aprender marketing digital é testar, errar e tentar de novo. A voz da marca diz isso sem rodeio: não tenha medo de experimentar, explorar, inovar, subverter, criar.", es: "Aprender marketing digital es probar, equivocarse y volver a intentarlo. La voz de la marca lo dice sin rodeos: no tengas miedo de experimentar, explorar, innovar, subvertir, crear." } },
        { src: "images/dma/mockup-wall.jpg", ar: "2000/1116", col: 1, span: 12, caption: { en: "The lines on a training room wall", pt: "As frases na parede da sala de aula", es: "Las frases en la pared del aula" } },
        { chapter: { en: "09 · Launch", pt: "09 · Lançamento", es: "09 · Lanzamiento" }, kicker: { en: "Coming on January 6th 2023", pt: "Coming on January 6th 2023", es: "Coming on January 6th 2023" },
          head: { en: "We do really *love our pixels.*", pt: "A gente ama *nossos pixels.* De verdade.", es: "Amamos *nuestros pixeles.* En serio." },
          text: { en: "The launch teaser came with a date and a wink: “think inside the box”, set upside down, for a brand made of little boxes. In Portuguese the invitation became a pun: “Venha pixaprender”, come pixel-learn.", pt: "O teaser de lançamento veio com uma data e uma piscadinha: “think inside the box”, de ponta-cabeça, pra uma marca feita de quadradinhos. Em português, o convite virou trocadilho: “Venha pixaprender”.", es: "El teaser de lanzamiento llegó con una fecha y un guiño: “think inside the box”, al revés, para una marca hecha de cuadritos. En portugués, la invitación se volvió juego de palabras: “Venha pixaprender”." },
          pills: ["*We do really love our pixels!", "Think inside the box", "Venha pixaprender"] },
        { src: "images/dma/teaser-cyan.jpg", ar: "1932/1044", col: 1, span: 12, caption: { en: "Teaser", pt: "Teaser", es: "Teaser" } },
        { src: "images/dma/mockup-posters.jpg", ar: "2000/1116", col: 1, span: 12, caption: { en: "Teaser posters on the street", pt: "Cartazes do teaser na rua", es: "Afiches del teaser en la calle" } },
        { src: "images/dma/feed.jpg", ar: "2000/2000", col: 1, span: 6, caption: { en: "Launch feed", pt: "Feed de lançamento", es: "Feed de lanzamiento" } },
        { src: "images/dma/mockup-phone-full.jpg", ar: "1600/1986", col: 7, span: 6, caption: { en: "The teaser on social", pt: "O teaser nas redes", es: "El teaser en redes" } },
        { chapter: { en: "10 · Applied identity", pt: "10 · Identidade aplicada", es: "10 · Identidad aplicada" }, kicker: { en: "Stationery · Merchandise", pt: "Papelaria · Brindes", es: "Papelería · Merch" },
          head: { en: "A pixel at every *touchpoint.*", pt: "Um pixel em cada *ponto de contato.*", es: "Un pixel en cada *punto de contacto.*" },
          text: { en: "Stationery for the day to day and a kit for whoever joins the academy: bags, badges, stickers and pins, phone cases, a desk mat, a bottle, a flash drive, sticky notes and a power bank. Every piece in the six colors, with the monogram never far away.", pt: "Papelaria pro dia a dia e um kit pra quem entra na academia: sacolas, crachá, adesivos e bottons, capinhas, mousepad, garrafa, pen drive, post-its e power bank. Tudo nas seis cores, com o monograma sempre por perto.", es: "Papelería para el día a día y un kit para quien entra a la academia: bolsas, credencial, stickers y pines, fundas, mousepad, botella, pendrive, notas adhesivas y power bank. Todo en los seis colores, con el monograma siempre cerca." } },
        { src: "images/dma/mockup-stationery-2500.jpg", ar: "2500/1581", col: 1, span: 12, caption: { en: "Stationery on the desk", pt: "Papelaria na mesa", es: "Papelería en la mesa" } },
        { src: "images/dma/letter-pink-2.jpg", ar: "1831/979", col: 1, span: 6 },
        { src: "images/dma/letter-cyan-2.jpg", ar: "1968/1052", col: 7, span: 6 },
        { src: "images/dma/badge-detail-pink-20261115.jpg", ar: "1152/1536", col: 1, span: 6, caption: { en: "Badge detail", pt: "Detalhe do crachá", es: "Detalle de la credencial" } },
        { src: "images/dma/cracha-pessoa.jpg", ar: "1600/1986", col: 7, span: 6, caption: { en: "Badge in use", pt: "Crachá em uso", es: "Credencial en uso" } },
        { src: "images/dma/mockup-tote-final.jpg", ar: "2000/2000", col: 1, span: 12, caption: { en: "Tote bag", pt: "Sacola", es: "Bolsa" } },
        { src: "images/dma/totes-4.jpg", ar: "1996/691", col: 1, span: 12, caption: { en: "Bags", pt: "Sacolas", es: "Bolsas" } },
        { src: "images/dma/stickers-pins.jpg", ar: "1944/1014", col: 1, span: 12, caption: { en: "Stickers and pins", pt: "Adesivos e bottons", es: "Stickers y pines" } },
        { src: "images/dma/mockup-deskpad.jpg", ar: "2000/1116", col: 1, span: 12, caption: { en: "Desk mat, 90 × 40 cm", pt: "Mousepad, 90 × 40 cm", es: "Mousepad, 90 × 40 cm" } },
        { src: "images/dma/gamer-pads.jpg", ar: "2000/930", col: 1, span: 12, caption: { en: "Desk mats", pt: "Mousepads", es: "Mousepads" } },
        { src: "images/dma/mockup-phonecase.jpg", ar: "1600/1986", col: 1, span: 6, caption: { en: "Phone case", pt: "Capinha", es: "Funda" } },
        { src: "images/dma/mockup-bottle.jpg", ar: "1600/1986", col: 7, span: 6, caption: { en: "Bottle", pt: "Garrafa", es: "Botella" } },
        { src: "images/dma/mockup-powerbank.jpg", ar: "2000/1116", col: 1, span: 12, caption: { en: "Power bank", pt: "Power bank", es: "Power bank" } },
        { src: "images/dma/posters-wall.jpg", ar: "2000/900", col: 1, span: 12, caption: { en: "Posters", pt: "Pôsteres", es: "Afiches" } },
      ],
    },
    {
      title: "THURA",
      hidden: true, // Felipe, Oct 28 2026: off the site, everything kept (remove this line to bring it back)
      track: { id: "6aBUnkXuCEQQHAlTokv9or", name: "This Must Be the Place", by: "Talking Heads" },
      type: "branding",
      client: "THURA Negócios Imobiliários",
      year: "2025",
      role: { en: "Brand Strategist / Identity Designer / Brand Consultant", pt: "Brand Strategist / Designer de identidade / Consultor de marca", es: "Brand Strategist / Diseñador de identidad / Consultor de marca" },
      scope: { en: "Naming // Rebrand // Brand strategy", pt: "Naming // Rebranding // Estratégia de marca", es: "Naming // Rebranding // Estrategia de marca" },
      before: "DIGIMOB Invest",
      sector: { en: "Real estate", pt: "Mercado imobiliário", es: "Mercado inmobiliario" },
      deliverables: { en: "Naming, positioning, identity, communication and consulting", pt: "Naming, posicionamento, identidade, comunicação e consultoria", es: "Naming, posicionamiento, identidad, comunicación y consultoría" },
      tags: { en: ["Naming", "BrandStrategy", "Rebranding", "Founder-LedGrowth"], pt: ["Naming", "BrandStrategy", "Rebranding", "Founder-LedGrowth"], es: ["Naming", "EstrategiaDeMarca", "Rebranding", "FounderLedGrowth"] },
      // The page wears THURA's own colours: night green, cream type, mint accent
      theme: { bg: "#0c3829", fg: "#f3e6c4", mute: "#a3b5a5", line: "#2c5b48", panel: "#114634", accent: "#09d189" },
      tools: ["Adobe CC", "*Midjourney", "*Flora.AI"],
      image: "images/thura/cover.jpg",
      hero: "bleed",
      heroAr: "2400/1350",
      summary: {
        en: "A new name, a new positioning and a brand the size of the business. DIGIMOB Invest became THURA, a project done at SCRV.ag.",
        pt: "Nome novo, posicionamento novo e uma marca do tamanho do negócio. A DIGIMOB Invest virou THURA, num projeto feito na SCRV.ag.", es: "Nombre nuevo, posicionamiento nuevo y una marca a la medida del negocio. DIGIMOB Invest pasó a ser THURA, en un proyecto hecho en SCRV.ag.",
      },
      layout: "loose", grid: "trilho",
      gallery: [
        { chapter: { en: "01 · Intro", pt: "01 · Intro", es: "01 · Intro" }, kicker: { en: "Sell · Live · Invest", pt: "Vender · Morar · Investir", es: "Vender · Vivir · Invertir" },
          head: { en: "Some doors change *everything.*", pt: "Tem porta que muda *tudo.*", es: "Algunas puertas lo cambian *todo.*" },
          text: { en: "Some want to sell, some look for a home, some see an investment in a property. Three views, one market, and a brand that had to make room for all of them.", pt: "Tem gente que quer vender, gente que procura um lar e gente que vê num imóvel um investimento. Três olhares, um mercado só, e uma marca que precisava abrir espaço pra todos eles.", es: "Hay quien quiere vender, quien busca un hogar y quien ve una inversión en un inmueble. Tres miradas, un solo mercado y una marca que tenía que hacerle lugar a todos." } },
        { strip: [
          { src: "images/thura/campanha-02.jpg", ar: "1120/1400", caption: { en: "For those who want to sell", pt: "Para quem quer vender", es: "Para quien quiere vender" } },
          { src: "images/thura/card-lar.jpg", ar: "1120/1400", caption: { en: "For those looking for a home", pt: "Para quem procura um lar", es: "Para quien busca un hogar" } },
          { src: "images/thura/card-investe.jpg", ar: "1120/1400", caption: { en: "For those who invest", pt: "Para quem investe", es: "Para quien invierte" } },
        ], col: 1, span: 12 },
        { chapter: { en: "02 · Challenge", pt: "02 · Desafio", es: "02 · Desafío" }, kicker: "DIGIMOB → THURA",
          head: { en: "The business was bigger than the category.", pt: "O negócio era maior que a categoria.", es: "El negocio era más grande que la categoría." },
          text: { en: "DIGIMOB was seen as a real estate agency, but the business went beyond buying and selling. The challenge was to break that perception and build a brand the real size of the business, with personality and room to grow.", pt: "A DIGIMOB era vista como imobiliária, mas o negócio ia além de compra e venda. O desafio era quebrar essa percepção e construir uma marca do tamanho real do negócio, com personalidade e espaço pra crescer.", es: "DIGIMOB era vista como una inmobiliaria, pero el negocio iba más allá de comprar y vender. El desafío era romper esa percepción y construir una marca del tamaño real del negocio, con personalidad y espacio para crecer." } },
        { swap: { before: "DIGIMOB", after: "THURA" }, col: 1, span: 12 },
        { strip: [
          { src: "images/thura/campanha-01.jpg", ar: "1120/1400", caption: { en: "Launch · DIGIMOB Invest is now THURA", pt: "Lançamento · DIGIMOB Invest agora é THURA", es: "Lanzamiento · DIGIMOB Invest ahora es THURA" } },
          { src: "images/thura/campanha-04.jpg", ar: "1120/1400", caption: { en: "The natural evolution of a successful project", pt: "A evolução natural de um projeto de sucesso", es: "La evolución natural de un proyecto exitoso" } },
        ], col: 3, span: 8 },
        { chapter: { en: "03 · Naming", pt: "03 · Naming", es: "03 · Naming" }, kicker: { en: "θύρα · ancient Greek", pt: "θύρα · grego antigo", es: "θύρα · griego antiguo" },
          head: { en: "Door. Entrance. *Passage.*", pt: "Porta. Entrada. *Passagem.*", es: "Puerta. Entrada. *Paso.*" },
          text: { en: "THURA comes from the ancient Greek θύρα, door or entrance. More than a name, a territory: access, transition and possibility, where what exists meets what can begin.", pt: "THURA vem do grego antigo θύρα: porta, entrada. Mais que um nome, é um território de acesso, transição e possibilidade, onde o que existe encontra o que pode começar.", es: "THURA viene del griego antiguo θύρα: puerta, entrada. Más que un nombre, es un territorio de acceso, transición y posibilidad, donde lo que existe se encuentra con lo que puede empezar." } },
        { word: { glyph: "θύρα", lang: "grc", head: "θύρα · thýra", note: { en: "fem. noun · door, entrance", pt: "subst. fem. · porta, entrada", es: "sust. fem. · puerta, entrada" } }, col: 1, span: 12 },
        { src: "images/thura/grafismo.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Symbol and graphics · the half-open door becomes a system", pt: "Símbolo e grafismo · a porta entreaberta vira sistema", es: "Símbolo y gráfica · la puerta entreabierta se vuelve sistema" } },
        { chapter: { en: "04 · Positioning", pt: "04 · Posicionamento", es: "04 · Posicionamiento" }, kicker: { en: "Data + strategy + people", pt: "Dados + estratégia + pessoas", es: "Datos + estrategia + personas" },
          head: { en: "The market is made of opportunities. *Data helps find them.*", pt: "O mercado é feito de oportunidades. *Os dados ajudam a achar.*", es: "El mercado está hecho de oportunidades. *Los datos ayudan a encontrarlas.*" },
          text: { en: "Business intelligence, technology and closeness to people. THURA works from data and strategy and finds opportunities for those who sell, buy or invest.", pt: "Inteligência de negócio, tecnologia e proximidade com as pessoas. A THURA parte de dados e estratégia e encontra oportunidades para quem vende, compra ou investe.", es: "Inteligencia de negocio, tecnología y cercanía con las personas. THURA parte de datos y estrategia, y encuentra oportunidades para quien vende, compra o invierte." } },
        { src: "images/thura/campanha-03.jpg", ar: "1120/1400", col: 7, span: 5, caption: { en: "Technology, data and strategy", pt: "Tecnologia, dados e estratégia", es: "Tecnología, datos y estrategia" } },
        { src: "images/thura/assinatura.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Sign-off · Sell. Buy. Invest.", pt: "Assinatura · Vender. Comprar. Investir.", es: "Firma · Vender. Comprar. Invertir." } },
        { src: "images/thura/grafismo-edificios.jpg", ar: "2000/1125", col: 1, span: 12 },
        { chapter: { en: "05 · Strategy", pt: "05 · Estratégia", es: "05 · Estrategia" }, kicker: "Founder-Led Growth",
          head: { en: "From the brand to the *founders.*", pt: "Da marca aos *fundadores.*", es: "De la marca a los *fundadores.*" },
          text: { en: "Beyond naming, positioning and communication, consulting sessions with the founders shaped a Founder-Led Growth approach, with their voices at the heart of growth.", pt: "Além de naming, posicionamento e comunicação, as consultorias com os fundadores deram forma a uma abordagem de Founder-Led Growth, com a voz deles no centro do crescimento.", es: "Además del naming, el posicionamiento y la comunicación, las consultorías con los fundadores le dieron forma a un enfoque de Founder-Led Growth, con su voz en el centro del crecimiento." },
          pills: [{ en: "Naming", pt: "Naming", es: "Naming" }, { en: "Positioning", pt: "Posicionamento", es: "Posicionamiento" }, "Rebranding", { en: "Communication", pt: "Comunicação", es: "Comunicación" }, "*Founder-Led Growth"] },
        { src: "images/thura/linkedin-fundador.jpg", ar: "1400/700", col: 1, span: 12, caption: { en: "The founders' own LinkedIn", pt: "O LinkedIn dos próprios fundadores", es: "El LinkedIn de los propios fundadores" } },
        { chapter: { en: "06 · Applied identity", pt: "06 · Identidade aplicada", es: "06 · Identidad aplicada" }, kicker: { en: "Stationery · Gifts · Social", pt: "Papelaria · Brindes · Social", es: "Papelería · Regalos · Social" },
          head: { en: "An open door at every touchpoint.", pt: "Uma porta aberta em cada ponto de contato.", es: "Una puerta abierta en cada punto de contacto." } },
        { src: "images/thura/papelaria-laranja.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Stationery", pt: "Papelaria", es: "Papelería" } },
        { src: "images/thura/kit.jpg", ar: "1400/1089", col: 1, span: 6, caption: { en: "Deal Closed kit", pt: "Kit Negócio Fechado", es: "Kit Negocio Cerrado" } },
        { src: "images/thura/carta.jpg", ar: "1400/934", col: 7, span: 6, caption: { en: "Letter to the seller", pt: "Carta ao vendedor", es: "Carta al vendedor" } },
        { src: "images/thura/caneca.jpg", ar: "1400/831", col: 1, span: 6, caption: { en: "Mug", pt: "Caneca", es: "Taza" } },
        { src: "images/thura/ecobag.jpg", ar: "1400/1050", col: 7, span: 6, caption: { en: "Tote bag", pt: "Ecobag", es: "Tote bag" } },
        { marquee: ["campanha-01", "campanha-02", "campanha-03", "campanha-04", "carrossel-05"].map(f => ({ src: `images/thura/${f}.jpg`, ar: "1120/1400" })),
          col: 1, span: 12, caption: { en: "Social · launch carousel", pt: "Social · carrossel de lançamento", es: "Social · carrusel de lanzamiento" } },
        { src: "images/thura/social-laranja.jpg", ar: "2000/1125", col: 1, span: 12, caption: { en: "Social · listings campaign for owners", pt: "Social · campanha de captação", es: "Social · campaña de captación de inmuebles" } },
      ],
    },
    {
      title: "CoreHi",
      track: { id: "5BXBi5pLeJhblMVH2ltjpl", name: "Computer Love", by: "Kraftwerk" },
      type: "branding",
      client: "CoreHuman Intelligence",
      year: "2025",
      role: { en: "Brand Strategist / Brand Consultant / Researcher / Head of Design", pt: "Brand Strategist / Consultor de marca / Pesquisador / Head de Design", es: "Brand Strategist / Consultor de marca / Investigador / Head of Design" },
      scope: { en: "Brand identity // Logo // Brandbook", pt: "Identidade de marca // Logo // Brandbook", es: "Identidad de marca // Logo // Brandbook" },
      sector: { en: "Artificial intelligence", pt: "Inteligência artificial", es: "Inteligencia artificial" },
      deliverables: { en: "Name lockups, icon, palette, typography and brandbook", pt: "Assinaturas, ícone, paleta, tipografia e brandbook", es: "Firmas, ícono, paleta, tipografía y brandbook" },
      tags: { en: ["BrandIdentity", "Logo", "Brandbook"], pt: ["IdentidadeDeMarca", "Logo", "Brandbook"], es: ["IdentidadDeMarca", "Logo", "Brandbook"] },
      // White page; the core red is the only accent
      theme: { accent: "#ea1e2a", accentText: "#d01436" },
      tools: ["Adobe CC", "*Flora.AI"],
      image: "images/corehi/tote.jpg",
      hero: "bleed",
      heroAr: "16/9",
      summary: {
        en: "CoreHuman Intelligence: human creativity at the core of artificial intelligence. The O of Core became the icon, a ring around an open center where people sit. Shortened, the name says hello: Core.Hi.",
        pt: "CoreHuman Intelligence: a criatividade humana no centro da inteligência artificial. O O de Core virou o ícone, um anel em volta de um centro aberto, que é onde ficam as pessoas. Abreviado, o nome dá oi: Core.Hi.", es: "CoreHuman Intelligence: la creatividad humana en el centro de la inteligencia artificial. La O de Core se volvió el ícono, un anillo alrededor de un centro abierto, que es donde están las personas. Abreviado, el nombre saluda: Core.Hi.",
      },
      stats: [
        ["3", { en: "Lockups", pt: "Assinaturas", es: "Firmas" }],
        ["2", { en: "Typefaces", pt: "Fontes", es: "Tipografías" }],
        ["8", { en: "Colors", pt: "Cores", es: "Colores" }],
      ],
      // Editorial CoreHi case: four clear acts, from idea to identity in the world.
      layout: "loose", grid: "fluxo",
      gallery: [
        { fullWidthIntro: true, chapter: { en: "01 · The idea", pt: "01 · A ideia", es: "01 · La idea" },
          kicker: { en: "Human creativity × artificial intelligence", pt: "Criatividade humana × inteligência artificial", es: "Creatividad humana × inteligencia artificial" },
          head: { en: "The human at the *core.*", pt: "O humano no *centro.*", es: "Lo humano en el *centro.*" },
          text: { en: "What if an AI company put people, not technology, at the center of its identity? I led the research, strategy and design to turn that proposition into a brand. The O became a bold ring around an open, human center.", pt: "E se uma empresa de IA colocasse as pessoas, e não a tecnologia, no centro da sua identidade? Liderei a pesquisa, a estratégia e o design pra transformar essa proposta em marca. O O virou um anel forte em volta de um centro aberto e humano.", es: "¿Y si una empresa de IA pusiera a las personas, y no la tecnología, en el centro de su identidad? Lideré la investigación, la estrategia y el diseño para convertir esa idea en marca. La O se volvió un anillo potente alrededor de un centro abierto y humano." } },
        { src: "images/corehi/icon-light.jpg", corehiInteractive: true, ar: "16/9", col: 1, span: 12,
          caption: { en: "A simple shape. A human idea.", pt: "Uma forma simples. Uma ideia humana.", es: "Una forma simple. Una idea humana." } },

        { fullWidthIntro: true, chapter: { en: "02 · The name", pt: "02 · O nome", es: "02 · El nombre" },
          kicker: { en: "CoreHuman Intelligence → Core.Hi", pt: "CoreHuman Intelligence → Core.Hi", es: "CoreHuman Intelligence → Core.Hi" },
          head: { en: "A complex idea. A simple *hello.*", pt: "Uma ideia complexa. Um simples *oi.*", es: "Una idea compleja. Un simple *hola.*" },
          text: { en: "CoreHuman Intelligence is the full promise. Core.Hi makes it memorable: a shorter, friendlier name that even reads like a greeting. One visual system holds both.", pt: "CoreHuman Intelligence é a promessa completa. Core.Hi é o que fica na cabeça: um nome mais curto e simpático, que soa até como um cumprimento. Um único sistema visual segura os dois.", es: "CoreHuman Intelligence es la promesa completa. Core.Hi es lo que se queda en la cabeza: un nombre más corto y simpático, que hasta suena como un saludo. Un solo sistema visual sostiene a los dos." } },
        { scrub: { frames: "images/corehi/name-##.jpg", count: 4 }, ar: "16/9", col: 1, span: 12,
          caption: { en: "From the full name to a hello. Scroll to explore.", pt: "Do nome completo a um oi. Rola pra explorar.", es: "Del nombre completo a un hola. Desplázate para explorar." } },
        { src: "images/corehi/core-hi-red.jpg", ar: "16/9", col: 1, span: 12,
          caption: { en: "The compact signature", pt: "A assinatura compacta", es: "La firma compacta" } },

        { fullWidthIntro: true, chapter: { en: "03 · The system", pt: "03 · O sistema", es: "03 · El sistema" },
          kicker: { en: "Color · typography · expression", pt: "Cor · tipografia · expressão", es: "Color · tipografía · expresión" },
          head: { en: "Quiet by default. Color at the *core.*", pt: "Contido por fora. Cor no *núcleo.*", es: "Contenido por fuera. Color en el *núcleo.*" },
          text: { en: "A restrained gray foundation makes room for energy where it matters. The palette gives the core a voice, while Nexa and Bodoni Moda balance system and personality.", pt: "Uma base contida, em cinzas, abre espaço pra energia onde ela faz diferença. A paleta dá voz ao núcleo, e Nexa e Bodoni Moda equilibram sistema e personalidade.", es: "Una base contenida, en grises, abre espacio a la energía donde hace la diferencia. La paleta le da voz al núcleo, y Nexa y Bodoni Moda equilibran sistema y personalidad." } },
        { src: "images/corehi/palette-8.jpg", ar: "2500/496", col: 1, span: 12,
          caption: { en: "The palette: restraint meets energy", pt: "A paleta: contenção e energia", es: "La paleta: contención y energía" } },
        { flip: [
          { src: "images/corehi/colour-red.jpg", ar: "16/9", caption: { en: "Core red", pt: "Vermelho do núcleo", es: "Rojo núcleo" } },
          { src: "images/corehi/colour-cyan.jpg", ar: "16/9", caption: { en: "Core cyan", pt: "Ciano do núcleo", es: "Cian núcleo" } },
          { src: "images/corehi/colour-yellow.jpg", ar: "16/9", caption: { en: "Core yellow", pt: "Amarelo do núcleo", es: "Amarillo núcleo" } }
        ], col: 1, span: 12 },
        { src: "images/corehi/type-pair.jpg", ar: "2000/1124", col: 1, span: 12,
          caption: { en: "Nexa for clarity. Bodoni Moda for character.", pt: "Nexa para clareza. Bodoni Moda para personalidade.", es: "Nexa para la claridad. Bodoni Moda para la personalidad." } },

        { fullWidthIntro: true, chapter: { en: "04 · In the world", pt: "04 · No mundo", es: "04 · En el mundo" },
          kicker: { en: "Manifesto · environmental graphics", pt: "Manifesto · comunicação ambiental", es: "Manifiesto · gráfica ambiental" },
          head: { en: "A system designed to *speak.*", pt: "Um sistema feito pra *falar.*", es: "Un sistema hecho para *hablar.*" },
          text: { en: "The identity extends beyond a logo. Its core shape becomes a graphic gesture, framing messages and bringing the human idea into physical spaces.", pt: "A identidade vai além do logo. A forma do núcleo vira um gesto gráfico, que emoldura mensagens e leva a ideia humana pros espaços físicos.", es: "La identidad va más allá del logo. La forma del núcleo se vuelve un gesto gráfico que enmarca mensajes y lleva la idea humana a los espacios físicos." } },
        { src: "images/corehi/manifesto.jpg", ar: "16/9", col: 1, span: 12,
          caption: { en: "An idea that scales into communication", pt: "Uma ideia que cresce na comunicação", es: "Una idea que crece en la comunicación" } },
        { src: "images/corehi/window-manifesto.jpg", ar: "16/9", col: 1, span: 6 },
        { src: "images/corehi/window-core.jpg", ar: "16/9", col: 7, span: 6,
          caption: { en: "The identity in the environment", pt: "A identidade no ambiente", es: "La identidad en el ambiente" } },

        { chapter: { en: "05 · Applied identity", pt: "05 · Identidade aplicada", es: "05 · Identidad aplicada" },
          kicker: { en: "Stationery · spaces · merch · social", pt: "Papelaria · espaços · brindes · redes", es: "Papelería · espacios · merch · redes" },
          head: { en: "Gray on the outside. Red at the *core.*", pt: "Cinza por fora. Vermelho no *núcleo.*", es: "Gris por fuera. Rojo en el *núcleo.*" },
          text: { en: "The full name signs the institutional pieces; Core.Hi speaks on social and everywhere else. The logo stays gray, or white over strong color, and color only ever goes to the core.", pt: "O nome completo assina as peças institucionais; o Core.Hi fala nas redes e no resto. O logo fica em cinza, ou branco sobre cor forte, e a cor só vai pro núcleo.", es: "El nombre completo firma las piezas institucionales; Core.Hi habla en redes y en todo lo demás. El logo queda en gris, o blanco sobre color fuerte, y el color solo va al núcleo." } },
        { src: "images/corehi/mockup-stationery-1logo.jpg", ar: "2000/1342", col: 1, span: 12,
          caption: { en: "Letterhead, envelope and card", pt: "Papel timbrado, envelope e cartão", es: "Hoja membretada, sobre y tarjeta" } },
        { src: "images/corehi/mockup-cards.jpg", ar: "2000/1342", col: 1, span: 12,
          caption: { en: "Business cards, the core blind-embossed", pt: "Cartões de visita, com o núcleo em relevo seco", es: "Tarjetas de presentación, con el núcleo en relieve seco" } },
        { src: "images/corehi/mockup-phone.jpg", ar: "1600/1986", col: 1, span: 5,
          caption: { en: "Or just, Core.hi!", pt: "Ou só, Core.hi!", es: "O solo, Core.hi!" } },
        { src: "images/corehi/feed-grid.jpg", ar: "2000/2000", col: 6, span: 7,
          caption: { en: "A feed in red and grays", pt: "Um feed em vermelho e cinzas", es: "Un feed en rojo y grises" } },
        { src: "images/corehi/app-reception-wall.jpg", ar: "2000/1116", col: 1, span: 12,
          caption: { en: "Reception wall", pt: "Parede da recepção", es: "Pared de la recepción" } },
        { src: "images/corehi/app-laptop-site.jpg", ar: "2000/1116", col: 1, span: 6,
          caption: { en: "Website", pt: "Site", es: "Sitio web" } },
        { src: "images/corehi/app-notebook.jpg", ar: "2000/1342", col: 7, span: 6,
          caption: { en: "Notebook", pt: "Caderno", es: "Cuaderno" } },
        { src: "images/corehi/app-badge.jpg", ar: "1600/1986", col: 1, span: 4,
          caption: { en: "Badge", pt: "Crachá", es: "Credencial" } },
        { src: "images/corehi/app-hoodie.jpg", ar: "1600/1986", col: 5, span: 4,
          caption: { en: "Hoodie", pt: "Moletom", es: "Sudadera" } },
        { src: "images/corehi/app-mug.jpg", ar: "2000/2000", col: 9, span: 4,
          caption: { en: "Mug", pt: "Caneca", es: "Taza" } },
        { src: "images/corehi/app-stickers.jpg", ar: "2000/2000", col: 1, span: 6,
          caption: { en: "Stickers", pt: "Adesivos", es: "Stickers" } },
        { src: "images/corehi/app-feed-phone.jpg", ar: "1600/1986", col: 7, span: 6,
          caption: { en: "The feed in hand", pt: "O feed na mão", es: "El feed en la mano" } },
        { src: "images/corehi/app-stage.jpg", ar: "2000/1116", col: 1, span: 12,
          caption: { en: "On stage", pt: "No palco", es: "En el escenario" } },
      ],
    },
    {
      title: "Adidas 60",
      track: { id: "04HOx7AhRXimqJETzRRAS9", name: "Filho Maravilha (Fio Maravilha)", by: "Jorge Ben Jor" },
      type: "motion",
      client: "Adidas",
      year: "2009 / 2026",
      role: { en: "Creative Director / Art Director / Motion Designer / AI Creator", pt: "Diretor de Criação / Diretor de Arte / Motion Designer / AI Creator", es: "Director Creativo / Director de Arte / Motion Designer / AI Creator" },
      scope: { en: "Key Visual // Film", pt: "Key Visual // Filme", es: "Key Visual // Spot" },
      sector: { en: "Sportswear · Football", pt: "Esporte · Futebol", es: "Deporte · Fútbol" },
      deliverables: { en: "Studies, storyboards, tests and key visuals, towards a film", pt: "Estudos, storyboards, testes e key visuals, rumo a um filme", es: "Estudios, storyboards, pruebas y key visuals, rumbo a un spot" },
      tags: { en: ["WorkInProgress", "KeyVisual", "Film", "Football"], pt: ["WorkInProgress", "KeyVisual", "Filme", "Futebol"], es: ["WorkInProgress", "KeyVisual", "Spot", "Fútbol"] },
      theme: { bg: "#000000", fg: "#ffffff", mute: "#8e8e8e", line: "#2a2a2a", panel: "#111111", accent: "#ffffff" },
      tools: ["Adobe CC", "*Claude Code", "*Flora.AI", "*ElevenLabs"],
      image: "images/warriors/key-visual.jpg",
      summary: {
        en: "An idea from around 2009, back in 2026: Adidas has made the official World Cup ball for 56 years and reaches 60 at the next Cup. A work in progress: studies, storyboards and tests made with AI, towards a finished film.",
        pt: "Uma ideia de lá por 2009 que volta em 2026: a Adidas faz a bola oficial da Copa há 56 anos e chega aos 60 na próxima. Um work in progress: estudos, storyboards e testes feitos com IA, a caminho de um filme pronto.", es: "Una idea de alrededor de 2009 que vuelve en 2026: Adidas hace el balón oficial del Mundial desde hace 56 años y cumple 60 en el próximo. Un work in progress: estudios, storyboards y pruebas hechos con IA, camino a un spot terminado.",
      },
      // Told in storyboard order: duel films, the finale, the second key visual with the end line, then the storyboard as process
      hero: "bleed",
      layout: "loose", grid: "fluxo",
      gallery: [
        // The story Felipe told (Oct 27 2026): a print idea from about 2009 at AGE (Adidas account), carried to Lew'Lara\\TBWA in 2012, picked up again in 2026
        { chapter: { en: "01 · Idea", pt: "01 · Ideia", es: "01 · Idea" }, kicker: { en: "2009 · 2012 · print ads", pt: "2009 · 2012 · anúncios impressos", es: "2009 · 2012 · anuncios impresos" },
          head: { en: "From Beckenbauer to Messi. *The official World Cup ball for 40 years.*", pt: "De Beckenbauer a Messi. *A bola oficial da Copa há 40 anos.*", es: "De Beckenbauer a Messi. *El balón oficial del Mundial desde hace 40 años.*" },
          text: { en: "Around 2009, at AGE, the first agency that let me think about this game, we had the Adidas account and I found out the World Cup ball had been Adidas for 40 years. The joke became print-ad headlines, and came with me to Lew'Lara\\TBWA in 2012, also an Adidas agency.", pt: "Lá por 2009, na AGE, a primeira agência que me deixou pensar nesse jogo, a gente atendia a Adidas e eu descobri que a bola da Copa era Adidas fazia 40 anos. A piada virou título de anúncio impresso e veio comigo pra Lew'Lara\\TBWA em 2012, outra agência da Adidas.", es: "Hacia 2009, en AGE, la primera agencia que me dejó pensar en este juego, teníamos la cuenta de Adidas y descubrí que el balón del Mundial era Adidas desde hacía 40 años. La broma se volvió titular de anuncio impreso y se vino conmigo a Lew'Lara\\TBWA en 2012, otra agencia de Adidas." } },
        { chapter: { en: "02 · Film", pt: "02 · Filme", es: "02 · Spot" }, kicker: { en: "Work in progress · 56 → 60 years", pt: "Work in progress · 56 → 60 anos", es: "Work in progress · 56 → 60 años" },
          head: { en: "Today, 56 years. At the next Cup, *60.*", pt: "Hoje são 56 anos. Na próxima Copa, *60.*", es: "Hoy son 56 años. En el próximo Mundial, *60.*" },
          text: { en: "In 2026 I picked the idea up again as a film: legends from different eras on the same pitch. Studies, storyboards and tests, all made with AI, on the way to a finished film.", pt: "Em 2026 retomei a ideia como filme: lendas de épocas diferentes no mesmo gramado. Estudos, storyboards e testes, tudo feito com IA, a caminho de um filme pronto.", es: "En 2026 retomé la idea como spot: leyendas de distintas épocas en la misma cancha. Estudios, storyboards y pruebas, todos hechos con IA, camino a un spot terminado." } },
        // Film 02 (The breakaway) removed (Felipe, Oct 26 2026); files kept in images/warriors/
        { video: "images/warriors/film.mp4?v=2", webm: "images/warriors/film.webm?v=2", poster: "images/warriors/film-poster.jpg?v=2", ar: "16/9", col: 1, span: 12, caption: { en: "Test 01 — Messi vs Beckenbauer", pt: "Teste 01 — Messi vs Beckenbauer", es: "Prueba 01 — Messi vs Beckenbauer" } },
        { video: "images/warriors/film-04.mp4", webm: "images/warriors/film-04.webm", poster: "images/warriors/film-04-poster.jpg", ar: "1280/714", col: 1, span: 12, caption: { en: "Test 02 — Maradona vs Pelé", pt: "Teste 02 — Maradona vs Pelé", es: "Prueba 02 — Maradona vs Pelé" } },

        { chapter: { en: "03 · Visual studies", pt: "03 · Estudos visuais", es: "03 · Estudios visuales" }, kicker: { en: "Frames · Characters", pt: "Frames · Personagens", es: "Frames · Personajes" },
          head: { en: "Legends from different eras. *One pitch.*", pt: "Lendas de épocas diferentes. *Um só campo.*", es: "Leyendas de distintas épocas. *Una sola cancha.*" } },
        { src: "images/warriors/portrait-01.jpg", ar: "1376/768", col: 1, span: 6 },
        { src: "images/warriors/portrait-02.jpg", ar: "1920/1024", col: 7, span: 6 },
        { src: "images/warriors/frame-01.jpg", ar: "1920/1024", col: 1, span: 6 },
        { src: "images/warriors/frame-02.jpg", ar: "1920/1024", col: 7, span: 6 },
        { chapter: { en: "04 · Key visual", pt: "04 · Key visual", es: "04 · Key visual" }, kicker: { en: "Yamal vs Higuita", pt: "Yamal vs Higuita", es: "Yamal vs Higuita" },
          head: { en: "Higuita, *final boss.*", pt: "Higuita, o *chefão final.*", es: "Higuita, el *jefe final.*" } },
        { src: "images/warriors/key-visual-02.jpg", ar: "2000/1116", col: 1, span: 12, caption: { en: "Key visual 02 — Yamal vs Higuita", pt: "Key visual 02 — Yamal vs Higuita", es: "Key visual 02 — Yamal vs Higuita" } },
        { chapter: { en: "05 · Final showdown", pt: "05 · Confronto final", es: "05 · Duelo final" }, kicker: { en: "Yamal vs Higuita", pt: "Yamal vs Higuita", es: "Yamal vs Higuita" },
          head: { en: "One last match. *One final boss.*", pt: "O último confronto. *O chefão final.*", es: "El último duelo. *El jefe final.*" } },
        { video: "images/warriors/film-03.mp4", webm: "images/warriors/film-03.webm", poster: "images/warriors/film-03-poster.jpg", ar: "16/9", col: 1, span: 12, caption: { en: "Yamal vs Higuita — final film test", pt: "Yamal vs Higuita — teste do filme final", es: "Yamal vs Higuita — prueba del spot final" } },
      ],
    },
    {
      title: "DJ Shadow",
      fold: 4, // v2: shorter case, the rest behind "See the full case" (Nov 16 2026)
      // Approved by Felipe on the preview and published (Oct 29 2026). The hands poster was rejected at the time
      // (Felipe): only the silhouette line is shown, the black & white one first.
      track: { id: "1a9maLxqpx3cxjY1lTj62B", name: "Midnight In A Perfect World", by: "DJ Shadow" },
      type: "poster",
      client: "Cine Joia",
      year: "2012",
      role: { en: "Graphic Designer", pt: "Designer gráfico", es: "Diseñador gráfico" },
      scope: { en: "Gig poster // Black & white", pt: "Pôster de show // Preto e branco", es: "Póster de concierto // Blanco y negro" },
      sector: { en: "Concert venue, São Paulo", pt: "Casa de shows, São Paulo", es: "Sala de conciertos, São Paulo" },
      deliverables: { en: "Poster and digital pieces", pt: "Pôster e peças digitais", es: "Póster y piezas digitales" },
      tags: { en: ["GigPoster", "Halftone", "Music"], pt: ["PôsterDeShow", "Retícula", "Música"], es: ["PósterDeConcierto", "Semitono", "Música"] },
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
        pt: "Pôster do DJ Shadow no Cine Joia, São Paulo, 19.10.12, na noite dos 10 anos da festa Chocolate. Uma figura colada num vidro fosco, em retícula, com o nome cortado num círculo. Em preto e branco.", es: "Póster de DJ Shadow en Cine Joia, São Paulo, 19.10.12, la noche de los 10 años de la fiesta Chocolate. Una figura pegada a un vidrio esmerilado, en semitono, con el nombre cortado en un círculo. En blanco y negro.",
      },
      layout: "loose", grid: "trilho",
      gallery: [
        // The black & white version, Felipe's favourite, large and centred right under the cover
        { fullWidthIntro: true, grid: "fluxo", chapter: { en: "01 · The poster", pt: "01 · O pôster", es: "01 · El póster" }, kicker: { en: "Cine Joia presents · 19.10.12", pt: "Cine Joia apresenta · 19.10.12", es: "Cine Joia presenta · 19.10.12" },
          head: { en: "A shadow *behind the glass.*", pt: "Uma sombra *atrás do vidro.*", es: "Una sombra *detrás del vidrio.*" },
          text: { en: "A figure pressed against frosted glass, one hand raised, drawn only with halftone dots. The name is cut along the diagonal of a circle.", pt: "Uma figura colada num vidro fosco, com uma mão levantada, desenhada só com pontos de retícula. O nome é cortado na diagonal de um círculo.", es: "Una figura pegada a un vidrio esmerilado, con una mano levantada, dibujada solo con puntos de semitono. El nombre se corta en la diagonal de un círculo. " } },
        { src: "images/dj-shadow/poster-bw.jpg", ar: "1428/2000", col: 1, span: 12 },
        { chapter: { en: "02 · Negative", pt: "02 · Negativo", es: "02 · Negativo" }, kicker: { en: "Black · white", pt: "Preto · branco", es: "Negro · blanco" }, grid: "fluxo", fullWidthIntro: true,
          head: { en: "The same shadow, *in reverse.*", pt: "A mesma sombra, *ao contrário.*", es: "La misma sombra, *al revés.*" },
          text: { en: "The inverted version brings the figure forward in white against a black ground.", pt: "Na versão invertida, a figura aparece em branco sobre o fundo preto.", es: "En la versión invertida, la figura aparece en blanco sobre el fondo negro." } },
        { src: "images/dj-shadow/version-black.jpg", ar: "999/1400", col: 1, span: 12 },
        { chapter: { en: "03 · Up close", pt: "03 · De perto", es: "03 · De cerca" }, kicker: { en: "Halftone · type", pt: "Retícula · tipografia", es: "Semitono · tipografía" }, grid: "fluxo", fullWidthIntro: true,
          head: { en: "The dot *does the blur.*", pt: "O ponto *faz o desfoque.*", es: "El punto *hace el desenfoque.*" },
          text: { en: "Close up, the shadow is only halftone dots getting bigger and smaller. The name breaks along the diagonal that splits the circle.", pt: "De perto, a sombra é só ponto de retícula aumentando e diminuindo. O nome quebra na diagonal que corta o círculo.", es: "De cerca, la sombra es solo puntos de semitono que crecen y se achican. El nombre se quiebra en la diagonal que divide el círculo." } },
        { src: "images/dj-shadow/detail-x.jpg", ar: "1000/664", col: 1, span: 4 },
        { src: "images/dj-shadow/detail-x2.jpg", ar: "1000/664", col: 5, span: 4 },
        { src: "images/dj-shadow/detail-z.jpg", ar: "1000/664", col: 9, span: 4 },
        // Proposed applications (Felipe, Nov 15 2026: no "mockup" label in site text).
        { chapter: { en: "04 · Applications", pt: "04 · Aplicações", es: "04 · Aplicaciones" }, kicker: { en: "T-shirt · vinyl", pt: "Camiseta · vinil", es: "Camiseta · vinilo" }, grid: "fluxo", fullWidthIntro: true,
          head: { en: "Beyond *the poster.*", pt: "Além *do pôster.*", es: "Más allá *del póster.*" },
          text: { en: "Two proposed applications of the black-and-white artwork: a concert T-shirt and a vinyl sleeve.", pt: "Duas propostas de aplicação da arte em preto e branco: camiseta de show e capa de vinil.", es: "Dos propuestas de aplicación del arte en blanco y negro: camiseta de concierto y portada de vinilo." } },
        { src: "images/dj-shadow/mockup-shirt-bw-v2.jpg", ar: "3/2", col: 1, span: 6, caption: { en: "T-shirt · concept", pt: "Camiseta · conceitual", es: "Camiseta · conceptual" } },
        { src: "images/dj-shadow/mockup-vinyl-bw-v2.jpg", ar: "3/2", col: 7, span: 6, caption: { en: "Vinyl · concept", pt: "Vinil · conceitual", es: "Vinilo · conceptual" } },
        { chapter: { en: "05 · Stickers", pt: "05 · Adesivos", es: "05 · Stickers" }, kicker: { en: "Wear", pt: "Desgaste", es: "Desgaste" }, grid: "fluxo", fullWidthIntro: true,
          head: { en: "Just *the circle.*", pt: "Só *o círculo.*", es: "Solo *el círculo.*" },
          text: { en: "The circle as a black-and-white sticker on a worn club bathroom door. Layers of paper, torn edges and traces of glue.", pt: "O círculo em adesivos preto e branco na porta gasta de um banheiro de casa noturna. Camadas de papel, bordas rasgadas e marcas de cola.", es: "El círculo en stickers blancos y negros sobre la puerta gastada de un baño de club. Capas de papel, bordes rasgados y marcas de pegamento." } },
        { src: "images/dj-shadow/mockup-sticker-torn-v2.jpg", ar: "1/1", col: 1, span: 5, caption: { en: "Torn sticker", pt: "Adesivo rasgado", es: "Sticker rasgado" } },
        { src: "images/dj-shadow/mockup-stickers-bathroom-v2.jpg", ar: "3/2", col: 6, span: 7, caption: { en: "Club bathroom · concept", pt: "Banheiro de casa noturna · conceitual", es: "Baño de club · conceptual" } },
        // The night: facts from Cine Joia's own film (YouTube description) and Popload's announcement (Aug 2012; its
        // picture is a different flyer, so it is not shown). Photos: Serjão Carvalho on Flickr, all rights reserved,
        // credited and linked; Felipe to ask him (Oct 29 2026).
        { grid: "trilho", chapter: { en: "06 · The night", pt: "06 · A noite", es: "06 · La noche" }, kicker: { en: "Friday, 19.10.12", pt: "Sexta, 19.10.12", es: "Viernes, 19.10.12" },
          head: { en: "Chocolate *turns ten.*", pt: "A Chocolate *faz dez anos.*", es: "La Chocolate *cumple diez años.*" },
          text: { en: "The first night of the 10th anniversary of Chocolate, one of São Paulo's main hip hop parties. Its founders, Guigo Lima and Kadu Mattar, brought DJ Shadow to Cine Joia, with Dubstrong, Nuts and Tamenpi on the decks the same night, the eve of Planeta Terra.", pt: "A primeira noite do aniversário de 10 anos da Chocolate, uma das festas de hip hop mais importantes de São Paulo. Os criadores, Guigo Lima e Kadu Mattar, trouxeram o DJ Shadow pro Cine Joia, e na mesma noite ainda tinha Dubstrong, Nuts e Tamenpi nas pick-ups, na véspera do Planeta Terra.", es: "La primera noche de los 10 años de la Chocolate, una de las fiestas de hip hop más importantes de São Paulo. Sus creadores, Guigo Lima y Kadu Mattar, trajeron a DJ Shadow al Cine Joia, y esa misma noche también estaban Dubstrong, Nuts y Tamenpi en los platos, un día antes del Planeta Terra." } },
        { roomsAuto: true, rooms: [
          { name: { en: "DJ Shadow at Cine Joia", pt: "DJ Shadow no Cine Joia", es: "DJ Shadow en el Cine Joia" }, items: [
            { src: "images/dj-shadow/show/show-04.jpg", ar: "1024/591", caption: { en: "Cine Joia, 19.10.12 · photo: Serjão Carvalho", pt: "Cine Joia, 19.10.12 · foto: Serjão Carvalho", es: "Cine Joia, 19.10.12 · foto: Serjão Carvalho" } },
            { src: "images/dj-shadow/show/show-03.jpg", ar: "1024/679", caption: { en: "Cine Joia, 19.10.12 · photo: Serjão Carvalho", pt: "Cine Joia, 19.10.12 · foto: Serjão Carvalho", es: "Cine Joia, 19.10.12 · foto: Serjão Carvalho" } },
            { src: "images/dj-shadow/show/show-05.jpg", ar: "1024/726", caption: { en: "Cine Joia, 19.10.12 · photo: Serjão Carvalho", pt: "Cine Joia, 19.10.12 · foto: Serjão Carvalho", es: "Cine Joia, 19.10.12 · foto: Serjão Carvalho" } },
            { src: "images/dj-shadow/show/show-02.jpg", ar: "1024/607", caption: { en: "Cine Joia, 19.10.12 · photo: Serjão Carvalho", pt: "Cine Joia, 19.10.12 · foto: Serjão Carvalho", es: "Cine Joia, 19.10.12 · foto: Serjão Carvalho" } },
            { src: "images/dj-shadow/show/show-01.jpg", ar: "1024/639", caption: { en: "Cine Joia, 19.10.12 · photo: Serjão Carvalho", pt: "Cine Joia, 19.10.12 · foto: Serjão Carvalho", es: "Cine Joia, 19.10.12 · foto: Serjão Carvalho" } }
          ] },
        ], ar: "3/2", col: 1, span: 12 },
        { yt: "YYq4k9wMJfs", ar: "16/9", caption: { en: "“Chocolate 10 anos @ Cine Joia – DJ Shadow” · video: Cine Joia / YouTube (camera Henrique EDMX Montanari, edit Abner Palma)", pt: "“Chocolate 10 anos @ Cine Joia – DJ Shadow” · vídeo: Cine Joia / YouTube (câmera Henrique EDMX Montanari, montagem Abner Palma)", es: "“Chocolate 10 anos @ Cine Joia – DJ Shadow” · video: Cine Joia / YouTube (cámara Henrique EDMX Montanari, edición Abner Palma)" } },
        { yt: "j-TbaO_Bxik", ar: "16/9", caption: { en: "The night, by the party · video: GuigoChocolate / YouTube", pt: "A noite, pelo olhar da festa · vídeo: GuigoChocolate / YouTube", es: "La noche, vista por la fiesta · video: GuigoChocolate / YouTube" } },
        { yt: "JTAPlO8-QeQ", ar: "16/9", caption: { en: "“Organ Donor”, from the crowd · video: MarcosB79 / YouTube", pt: "“Organ Donor”, da pista · vídeo: MarcosB79 / YouTube", es: "“Organ Donor”, desde la pista · video: MarcosB79 / YouTube" } },
        { episodeLink: { url: "https://www.flickr.com/photos/serjaocarvalho/albums/72157631839299293", title: { en: "More photos by Serjão Carvalho", pt: "Mais fotos de Serjão Carvalho", es: "Más fotos de Serjão Carvalho" }, detail: { en: "Photos: Serjão Carvalho · Flickr", pt: "Fotos: Serjão Carvalho · Flickr", es: "Fotos: Serjão Carvalho · Flickr" } } },
        { episodeLink: { url: "https://www.popload.com.br/dj-shadow-tem-show-confirmado-no-cine-joia-em-sp", title: { en: "Read the announcement", pt: "Ler o anúncio", es: "Leer el anuncio" }, detail: { en: "Popload · August 2012", pt: "Popload · agosto de 2012", es: "Popload · agosto de 2012" } } },
        // Dec 3 2026: chapter 07 "Dubstrong live" hidden: the SoundCloud set was deleted (404), so the player came up empty.
        // To bring it back with a new link from Felipe, uncomment it and renumber "Listen" to 08.
        // // Dubstrong's own recording of his set that night (SoundCloud), which Felipe loves
        // { chapter: { en: "07 · Dubstrong live", pt: "07 · Dubstrong ao vivo", es: "07 · Dubstrong en vivo" }, kicker: { en: "Same night · SoundCloud", pt: "Na mesma noite · SoundCloud", es: "Esa misma noche · SoundCloud" }, grid: "trilho",
        //   head: { en: "Before *the Shadow.*", pt: "Antes *do Shadow.*", es: "Antes *de Shadow.*" },
        //   text: { en: "DJ Dubstrong recorded his set that night at Cine Joia, and put it online.", pt: "O DJ Dubstrong gravou o set daquela noite no Cine Joia e soltou na internet.", es: "DJ Dubstrong grabó su set de esa noche en el Cine Joia y lo subió a internet." } },
        // { soundcloud: "https://soundcloud.com/dubstrong/djdubstrong-live-chocolate10anos", h: 166, caption: { en: "DJ Dubstrong live @ Cine Joia, Chocolate 10 anos · SoundCloud", pt: "DJ Dubstrong ao vivo no Cine Joia, Chocolate 10 anos · SoundCloud", es: "DJ Dubstrong en vivo en el Cine Joia, Chocolate 10 anos · SoundCloud" } },
        { chapter: { en: "07 · Listen", pt: "07 · Pra ouvir", es: "07 · Para escuchar" }, kicker: { en: "Sample-based", pt: "Tudo sampleado", es: "Todo sampleado" }, grid: "trilho",
          head: { en: "Built from *other records.*", pt: "Feito de *outros discos.*", es: "Hecho de *otros discos.*" },
          text: { en: "DJ Shadow builds his music from samples. Start with Endtroducing..... (1996) and “Midnight in a Perfect World”.", pt: "O DJ Shadow monta as músicas dele com samples. Pra começar: Endtroducing..... (1996) e “Midnight in a Perfect World”.", es: "DJ Shadow arma sus canciones con samples. Para empezar: Endtroducing..... (1996) y “Midnight in a Perfect World”." } },
        { spotify: "artist/5CE2IfdYZEQGIDsfiRm8SI", h: 452, caption: { en: "DJ Shadow on Spotify", pt: "DJ Shadow no Spotify", es: "DJ Shadow en Spotify" } },
      ],
    },
    {
  "title": "DISORD/AIR",
  "slug": "disorder",
  "track": {"id":"3SKH53SPQbEnZR4cJPVaz2", "name":"Messy", "by":"Lola Young"},
  "type": "branding",
  "year": "2024",
  "client": {"en":"Personal project about music","pt":"Projeto pessoal sobre música","es":"Proyecto personal sobre música"}, // Felipe, Dec 5 2026
  "role": {"en":"Research / Writer / Art Director / Brand Designer","pt":"Pesquisa / Redação / Direção de arte / Branding","es":"Investigación / Redacción / Dirección de arte / Branding"}, // Felipe, Dec 5 2026
  "tools": ["Adobe CC"], // Felipe, Dec 5 2026
  "scope": {
    "en": "Music, culture & editorial identity",
    "pt": "Música, cultura e identidade editorial",
    "es": "Música, cultura e identidad editorial"
  },
  "sector": {
    "en": "Music & culture",
    "pt": "Música e cultura",
    "es": "Música y cultura"
  },
  "deliverables": {
    "en": "Visual identity, Instagram & editorial content",
    "pt": "Identidade visual, Instagram e conteúdo editorial",
    "es": "Identidad visual, Instagram y contenido editorial"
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
    ],
    "es": [
      "Música",
      "Editorial",
      "Identidad",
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
    "pt": "DISORD/AIR foi um projeto pessoal digital que coloquei no ar e toquei durante um tempo. Descobrir coisas e contar histórias é um dos grandes baratos da minha vida. Como música é outra paixão, juntei tudo num Instagram: descobertas, histórias por trás dos artistas e umas doideirinhas que mereciam ser compartilhadas. O projeto está em pausa e deve voltar em breve, em outro formato.",
    "es": "DISORD/AIR fue un proyecto personal digital que lancé y llevé durante un tiempo. Descubrir cosas y contar historias es una de las cosas que más disfruto en la vida. La música es otra pasión, así que lo junté todo en Instagram: descubrimientos, historias de los artistas y pequeñas rarezas para compartir. El proyecto está en pausa y debería volver pronto, en otro formato."
},
  "layout": "disorder",
  "gallery": []
},
    {
      title: "Dirty Projectors",
      track: { id: "0uX0CZRfsZlFPihkuIMMFp", name: "Gun Has No Trigger", by: "Dirty Projectors" },
      type: "poster",
      client: "Cine Joia",
      year: "2012",
      role: { en: "Graphic Designer / Illustrator", pt: "Designer gráfico / Ilustrador", es: "Diseñador gráfico / Ilustrador" },
      scope: { en: "Gig poster // Lettering", pt: "Pôster de show // Lettering", es: "Póster de concierto // Lettering" },
      sector: { en: "Concert venue, São Paulo", pt: "Casa de shows, São Paulo", es: "Sala de conciertos, São Paulo" },
      deliverables: { en: "Poster, lettering, versions and social posts", pt: "Pôster, lettering, versões e posts pras redes", es: "Póster, lettering, versiones y posts para redes" },
      tags: { en: ["GigPoster", "Lettering", "Music"], pt: ["PôsterDeShow", "Lettering", "Música"], es: ["PósterDeConcierto", "Lettering", "Música"] },
      // The poster's own colours: cream paper, navy ink, red and cyan faces; the title in the poster's cyan (Felipe, Oct 28 2026)
      theme: { bg: "#f6f5ec", fg: "#00002e", mute: "#6d6d7e", line: "#dedbcc", panel: "#ecead9", accent: "#ec163c", accentText: "#ec163c", title: "#02adef" },
      tools: ["Adobe CC"],
      // Cover: the signed poster framed on Felipe's wall (Felipe, Oct 28 2026); the old lettering cover is kept as cover.jpg
      image: "images/dirty-projectors/cover-signed.jpg",
      hero: "bleed",
      heroAr: "2500/1359",
      summary: {
        en: "Poster for Dirty Projectors at Cine Joia, São Paulo, 30.11.12. Two faces, one cyan and one red, and the band's name in angular, cut-out letters. The band signed it.",
        pt: "Pôster do show do Dirty Projectors no Cine Joia, São Paulo, 30.11.12. Dois rostos, um azul e outro vermelho, e o nome da banda em letras angulosas, recortadas. A banda autografou.", es: "Póster del concierto de Dirty Projectors en el Cine Joia, São Paulo, 30.11.12. Dos rostros, uno azul y otro rojo, y el nombre de la banda en letras angulosas, recortadas. La banda lo autografió.",
      },
      // Grids mixed by chapter (Felipe, Oct 28 2026): trilho for the poster and the night, modulos for the lettering set, destaque for the prints
      layout: "loose", grid: "trilho",
      gallery: [
        { chapter: { en: "01 · The poster", pt: "01 · O pôster", es: "01 · El póster" }, kicker: { en: "Cine Joia presents · 30.11.12", pt: "Cine Joia apresenta · 30.11.12", es: "Cine Joia presenta · 30.11.12" },
          head: { en: "Two faces, *one show.*", pt: "Dois rostos, *um show.*", es: "Dos rostros, *un concierto.*" },
          text: { en: "A cyan face and a red face meet in the middle, eyes wide, a tear running. Flat colors on cream paper, and the band's name stacked in the corner.", pt: "Um rosto azul e um vermelho se encontram no meio, de olhos arregalados e uma lágrima escorrendo. Cores chapadas no papel creme e o nome da banda empilhado no canto.", es: "Un rostro azul y uno rojo se encuentran en el medio, con los ojos muy abiertos y una lágrima cayendo. Colores planos sobre papel crema y el nombre de la banda apilado en la esquina." } },
        // The art and the printed poster side by side, one row filling the column (no empty side)
        { src: "images/dirty-projectors/poster.jpg", ar: "1337/1964", col: 1, span: 6 },
        { src: "images/dirty-projectors/poster-room.jpg", ar: "800/991", col: 7, span: 6, caption: { en: "Printed", pt: "Impresso", es: "Impreso" } },
        { chapter: { en: "02 · Lettering", pt: "02 · Lettering", es: "02 · Lettering" }, kicker: "DIRTY / PROJE / CTORS", grid: "modulos", cols: 3, cell: "3/5", bare: true,
          head: { en: "Letters with *sharp edges.*", pt: "Letras de *corte seco.*", es: "Letras de *corte seco.*" },
          text: { en: "The name broken into three lines and drawn in angular, uneven letters, in red and cyan.", pt: "O nome quebrado em três linhas e desenhado com letras angulosas e irregulares, em vermelho e azul.", es: "El nombre partido en tres líneas y dibujado en letras angulosas e irregulares, en rojo y azul." } },
        // Second row of studies (red/cyan Cinejoia, navy, navy 3D) removed (Felipe, Oct 28 2026); files kept in images/dirty-projectors/
        { src: "images/dirty-projectors/type-02.jpg", ar: "879/1392" },
        { src: "images/dirty-projectors/type-01.jpg", ar: "879/1392" },
        { src: "images/dirty-projectors/tshirt-01.jpg", ar: "843/1520" },
        { chapter: { en: "03 · Print", pt: "03 · Impressão", es: "03 · Impresión" }, kicker: { en: "On paper", pt: "No papel", es: "En papel" }, grid: "destaque",
          head: { en: "Off the press, *in a pile.*", pt: "Na mão, *aos montes.*", es: "Recién impresos, *a montones.*" } },
        { src: "images/dirty-projectors/print-01.jpg", ar: "2000/1494" },
        { src: "images/dirty-projectors/print-02.jpg", ar: "2000/1494" },
        { src: "images/dirty-projectors/print-detail.jpg", ar: "1280/594" },
        // Mockups (Oct 29 2026): Flora scenes with the real artwork composited on top
        { chapter: { en: "04 · On the street", pt: "04 · Na rua", es: "04 · En la calle" }, grid: "fluxo", fullWidthIntro: true,
          head: { en: "Two faces *on every wall.*", pt: "Dois rostos *em cada muro.*", es: "Dos rostros *en cada muro.*" },
          text: { en: "The poster taken out to the street: wheat-pasted in a row downtown and as stickers on a street box.", pt: "O pôster indo pra rua: em lambe-lambe, lado a lado no centro, e em adesivo numa caixa de luz.", es: "El póster saliendo a la calle: pegado en fila en el centro y en stickers sobre una caja de luz." } },
        { src: "images/dirty-projectors/mockup-wall.jpg", ar: "2000/1341", col: 1, span: 12, caption: { en: "Wheat-pasted", pt: "Lambe-lambe", es: "Pegado en muro" } },
        { chapter: { en: "05 · The show", pt: "05 · O show", es: "05 · El concierto" }, kicker: { en: "Cine Joia · Friday, 30.11.12", pt: "Cine Joia · sexta, 30.11.12", es: "Cine Joia · viernes, 30.11.12" }, grid: "trilho",
          head: { en: "The night *itself.*", pt: "A noite *em si.*", es: "La noche *en sí.*" },
          text: { en: "Dirty Projectors at Cine Joia, São Paulo, with Holger opening. About an hour, encore included, mostly Swing Lo Magellan. The band loved the poster and took a stack of copies back home.", pt: "Dirty Projectors no Cine Joia, em São Paulo, com abertura do Holger. Coisa de uma hora, contando o bis, quase tudo do Swing Lo Magellan. A banda adorou o pôster e levou uma pilha de cópias pra casa.", es: "Dirty Projectors en el Cine Joia, en São Paulo, con Holger abriendo. Cerca de una hora contando el encore, casi todo de Swing Lo Magellan. A la banda le encantó el póster y se llevó un montón de copias a casa." } },
        { yt: "_Ekh2BRJwLc", ar: "16/9", caption: { en: "“About to Die”, live at Cine Joia · video: sapiamaia / YouTube", pt: "“About to Die”, ao vivo no Cine Joia · vídeo: sapiamaia / YouTube", es: "“About to Die”, en vivo en el Cine Joia · video: sapiamaia / YouTube" } },
        { src: "images/dirty-projectors/show-01.jpg", ar: "600/307", caption: { en: "Photo: Fabrício Vianna / Popload, via Monkeybuzz", pt: "Foto: Fabrício Vianna / Popload, via Monkeybuzz", es: "Foto: Fabrício Vianna / Popload, vía Monkeybuzz" } },
        { todo: { en: "More photos of the show", pt: "Mais fotos do show", es: "Más fotos del concierto" }, ar: "3/2", col: 1, span: 6 },
      ],
    },
    {
      title: "Lomography",
      hidden: true, // Felipe, Oct 27 2026: kept here but off the site (remove this line to bring it back)
      track: { id: "3f0U5NaD1bCk8nmKpn2ZJY", name: "Kodachrome", by: "Paul Simon" },
      scope: { en: "Analogue photography", pt: "Fotografia analógica", es: "Fotografía analógica" },
      image: "images/lomography/supersampler-losangeles-01.jpg",
      summary: {
        en: "Film photography shot on three Lomography cameras: the LC-A, the Fisheye and the Super Sampler. Flares, double exposures and whatever the street gives.",
        pt: "Fotografia em filme feita com três câmeras Lomography: a LC-A, a Fisheye e a Super Sampler. Flares, dupla exposição e o que a rua der.", es: "Fotografía analógica con tres cámaras Lomography: la LC-A, la Fisheye y la Super Sampler. Flares, doble exposición y lo que dé la calle.",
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
      title: "Explosions in the Sky",
      // Approved by Felipe on the preview and published (Oct 29 2026)
      track: { id: "3HBcQ5GenzAlBhCIgDGL3x", name: "Your Hand in Mine", by: "Explosions in the Sky" },
      type: "poster",
      client: "Sesc Belenzinho",
      year: "2013",
      role: { en: "Graphic Designer / Illustrator", pt: "Designer gráfico / Ilustrador", es: "Diseñador gráfico / Ilustrador" },
      scope: { en: "Gig poster // Illustration // Screen print", pt: "Pôster de show // Ilustração // Serigrafia", es: "Póster de concierto // Ilustración // Serigrafía" },
      sector: { en: "Cultural center, São Paulo", pt: "Centro cultural, São Paulo", es: "Centro cultural, São Paulo" },
      deliverables: { en: "Poster, skyline illustration, signed limited screen print", pt: "Pôster, ilustração da cidade, serigrafia limitada e assinada", es: "Póster, ilustración de la ciudad, serigrafía limitada y firmada" },
      tags: { en: ["GigPoster", "Illustration", "ScreenPrint", "Music"], pt: ["PôsterDeShow", "Ilustração", "Serigrafia", "Música"], es: ["PósterDeConcierto", "Ilustración", "Serigrafía", "Música"] },
      // The poster's own colours: dark slate ink, white, the pink of the windows (Felipe, Oct 29 2026)
      theme: { bg: "#26353a", fg: "#f1f1f3", mute: "#93a1a6", line: "#3c4c52", panel: "#2e3e44", accent: "#e01563", accentText: "#ff6699" },
      tools: ["Adobe CC"],
      // Cover: Felipe's night sky with the band's logo, slate matched to the page (#253231 -> #273639 ~ #26353a), a little shorter
      image: "images/explosions-in-the-sky/cover-night.jpg",
      hero: "bleed",
      heroAr: "2500/1250",
      summary: {
        en: "Poster for Explosions in the Sky at Sesc Belenzinho, São Paulo, 22 and 23 May 2013. A city of lit windows with the band's logo across it. A small screen-printed run, signed by me and by the band.",
        pt: "Pôster do show do Explosions in the Sky no Sesc Belenzinho, São Paulo, 22 e 23 de maio de 2013. Uma cidade de janelas acesas com o logo da banda atravessando. Uma tiragem pequena em serigrafia, assinada por mim e pela banda.", es: "Póster del concierto de Explosions in the Sky en el Sesc Belenzinho, São Paulo, 22 y 23 de mayo de 2013. Una ciudad de ventanas encendidas atravesada por el logo de la banda. Un tiraje chico en serigrafía, firmado por mí y por la banda.",
      },
      layout: "loose", grid: "trilho",
      gallery: [
        // The poster right under the cover, large and centred (Felipe: a poster loses its weight small at the side).
        // Mockup: the real artwork composited on a Flora scene, so every text is the original.
        { fullWidthIntro: true, grid: "fluxo", chapter: { en: "01 · The poster", pt: "01 · O pôster", es: "01 · El póster" }, kicker: { en: "Sesc Belenzinho · 22–23.05.13", pt: "Sesc Belenzinho · 22–23.05.13", es: "Sesc Belenzinho · 22–23.05.13" },
          head: { en: "A city that *lights up.*", pt: "Uma cidade que *se acende.*", es: "Una ciudad que *se enciende.*" },
          text: { en: "Buildings drawn as lit windows in pink and white, the band's logo across the skyline, and the lights running down like rain.", pt: "Prédios desenhados como janelas acesas, em rosa e branco, o logo da banda cruzando a cidade e as luzes escorrendo feito chuva.", es: "Edificios dibujados como ventanas encendidas, en rosa y blanco, el logo de la banda cruzando la ciudad y las luces chorreando como lluvia." } },
        { src: "images/explosions-in-the-sky/poster-hanging.jpg", ar: "1856/2304", col: 1, span: 12, caption: { en: "The poster", pt: "O pôster", es: "El póster" } },
        { grid: "trilho", chapter: { en: "02 · The invitation", pt: "02 · O convite", es: "02 · La invitación" }, kicker: { en: "One of my favorite bands", pt: "Uma das minhas bandas favoritas", es: "Una de mis bandas favoritas" },
          head: { en: "A small show, *a deep sound.*", pt: "Um show pequeno, *um som profundo.*", es: "Un concierto pequeño, *un sonido profundo.*" },
          text: { en: "A small show at Sesc Belenzinho. A friend was producing it and invited me to make the poster. Music, and anything made for it, is one of the things I love most: drawing this one and then watching the band live was deeply moving.", pt: "Um show pequeno no Sesc Belenzinho. Uma amiga estava produzindo e me chamou pra fazer o pôster. Música, e tudo que se faz pra ela, é uma das coisas que eu mais amo: desenhar esse pôster e depois ver a banda ao vivo foi muito emocionante.", es: "Un concierto chico en el Sesc Belenzinho. Una amiga lo estaba produciendo y me llamó para hacer el póster. La música, y todo lo que se hace para ella, es de lo que más amo: dibujar este póster y después ver a la banda en vivo fue muy emocionante." } },
        // The band's own handwritten logo (not Felipe's lettering: Oct 29 2026), as a transparent PNG over the page's slate
        { src: "images/explosions-in-the-sky/band-logo.png", ar: "2000/346", col: 1, span: 12 },
        // The three print photos as one row of equal height (Felipe, Oct 29 2026: "destaque" left a big void beside the text)
        { fullWidthIntro: true, chapter: { en: "03 · Screen print", pt: "03 · Serigrafia", es: "03 · Serigrafía" }, kicker: { en: "Limited and signed", pt: "Limitada e assinada", es: "Limitada y firmada" }, grid: "fluxo",
          head: { en: "A rare, *signed run.*", pt: "Uma tiragem *rara e assinada.*", es: "Un tiraje *raro y firmado.*" },
          text: { en: "Screen printed in a small limited series, signed by me and by the band. Very few copies were made.", pt: "Serigrafia numa série pequena e limitada, assinada por mim e pela banda. Saíram pouquíssimas cópias.", es: "Serigrafía en una serie chica y limitada, firmada por mí y por la banda. Salieron poquísimas copias." } },
        { src: "images/explosions-in-the-sky/print-01.jpg", ar: "2000/1500", col: 1, span: 4 },
        { src: "images/explosions-in-the-sky/print-03.jpg", ar: "1500/2000", col: 5, span: 4 },
        { src: "images/explosions-in-the-sky/print-02.jpg", ar: "2000/1500", col: 9, span: 4 },
        { chapter: { en: "04 · Out in the city", pt: "04 · Na cidade", es: "04 · En la ciudad" }, grid: "destaque",
          head: { en: "The city *on the street.*", pt: "A cidade *na rua.*", es: "La ciudad *en la calle.*" },
          text: { en: "The skyline taken off the paper: pasted on a São Paulo wall, on a tote bag and on a t-shirt.", pt: "A cidade saindo do papel: colada num muro de São Paulo, numa ecobag e numa camiseta.", es: "La ciudad saliendo del papel: pegada en un muro de São Paulo, en una tote bag y en una camiseta." } },
        { src: "images/explosions-in-the-sky/mockup-wall-paste.jpg", ar: "2000/1342", caption: { en: "Wheat-pasted", pt: "Lambe-lambe", es: "Pegado en muro" } },
        { src: "images/explosions-in-the-sky/mockup-tote-canvas.jpg", ar: "1856/2304", caption: { en: "Tote bag", pt: "Ecobag", es: "Tote bag" } },
        { src: "images/explosions-in-the-sky/mockup-tshirt.jpg", ar: "1856/2304", caption: { en: "T-shirt", pt: "Camiseta", es: "Camiseta" } },
        // The second night, photographed by edi fortini (Flickr efortini, all rights reserved; Felipe knows her and
        // is asking her personally, Oct 29 2026). Her signature stays on the photos; credit and link below the carousel.
        { grid: "trilho", chapter: { en: "05 · The night", pt: "05 · A noite", es: "05 · La noche" }, kicker: { en: "Thursday, 23.05.13", pt: "Quinta, 23.05.13", es: "Jueves, 23.05.13" },
          head: { en: "Two nights, *sold out.*", pt: "Duas noites, *esgotadas.*", es: "Dos noches, *agotadas.*" },
          text: { en: "Explosions in the Sky played Sesc Belenzinho on 22 and 23 May 2013, both nights sold out. The photos and the film are from the second night.", pt: "O Explosions in the Sky tocou no Sesc Belenzinho nos dias 22 e 23 de maio de 2013, com as duas noites esgotadas. As fotos e o vídeo são da segunda noite.", es: "Explosions in the Sky tocó en el Sesc Belenzinho el 22 y 23 de mayo de 2013, con las dos noches agotadas. Las fotos y el video son de la segunda noche." } },
        { roomsAuto: true, rooms: [
          { name: { en: "Live at Sesc Belenzinho", pt: "Ao vivo no Sesc Belenzinho", es: "En vivo en el Sesc Belenzinho" }, items: [
            { src: "images/explosions-in-the-sky/show/show-01.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
            { src: "images/explosions-in-the-sky/show/show-02.jpg", ar: "698/1024", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
            { src: "images/explosions-in-the-sky/show/show-03.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
            { src: "images/explosions-in-the-sky/show/show-04.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
            { src: "images/explosions-in-the-sky/show/show-05.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
            { src: "images/explosions-in-the-sky/show/show-06.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
            { src: "images/explosions-in-the-sky/show/show-07.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
            { src: "images/explosions-in-the-sky/show/show-08.jpg", ar: "1600/1193", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
            { src: "images/explosions-in-the-sky/show/show-09.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
            { src: "images/explosions-in-the-sky/show/show-10.jpg", ar: "678/1023", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
            { src: "images/explosions-in-the-sky/show/show-11.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } },
            { src: "images/explosions-in-the-sky/show/show-12.jpg", ar: "1600/1060", caption: { en: "Sesc Belenzinho, 23.05.13 · photo: edi fortini", pt: "Sesc Belenzinho, 23.05.13 · foto: edi fortini", es: "Sesc Belenzinho, 23.05.13 · foto: edi fortini" } }
          ] },
        ], ar: "3/2", col: 1, span: 12 },
        // The same night on film: "First Breath After Coma", 23.05.2013 (YouTube, Hominis Canidae)
        { yt: "GNbmcK3z4J8", ar: "16/9", caption: { en: "“First Breath After Coma”, live at Sesc Belenzinho, 23.05.13 · video: Hominis Canidae / YouTube", pt: "“First Breath After Coma”, ao vivo no Sesc Belenzinho, 23.05.13 · vídeo: Hominis Canidae / YouTube", es: "“First Breath After Coma”, en vivo en el Sesc Belenzinho, 23.05.13 · video: Hominis Canidae / YouTube" } },
        { episodeLink: { url: "https://www.flickr.com/photos/efortini/", title: { en: "More by edi fortini", pt: "Mais fotos de edi fortini", es: "Más fotos de edi fortini" }, detail: { en: "Photos: edi fortini · Flickr", pt: "Fotos: edi fortini · Flickr", es: "Fotos: edi fortini · Flickr" } } },
        { chapter: { en: "06 · Listen", pt: "06 · Pra ouvir", es: "06 · Para escuchar" }, kicker: { en: "Instrumental · post-rock", pt: "Instrumental · post-rock", es: "Instrumental · post-rock" }, grid: "trilho",
          head: { en: "If you don't know them, *you should.*", pt: "Quem não conhece *devia conhecer.*", es: "Si no los conoces, *deberías.*" },
          text: { en: "Instrumental, long songs, post-rock, the real thing. Start with “Your Hand in Mine” and “First Breath After Coma”.", pt: "Instrumental, músicas longas, post-rock de verdade. Pra começar: “Your Hand in Mine” e “First Breath After Coma”.", es: "Instrumental, canciones largas, post-rock de verdad. Para empezar: “Your Hand in Mine” y “First Breath After Coma”." } },
        { spotify: "artist/1uQWmt1OhuHGRKmZ2ZcL6p", h: 452, caption: { en: "Explosions in the Sky on Spotify", pt: "Explosions in the Sky no Spotify", es: "Explosions in the Sky en Spotify" } },
        // The night itself: the Rolling Stone Brasil review (its photo is Rodrigo Lacal's, so it is linked, not copied) and the setlist
        { episodeLink: { url: "https://rollingstone.com.br/noticia/explosions-sky-propoe-viagens-sonoras-e-instrumentais-em-sao-paulo/", title: { en: "Read the review of the night", pt: "Ler a crítica da noite", es: "Leer la reseña de la noche" }, detail: { en: "Rolling Stone Brasil · 23 May 2013 · photo: Rodrigo Lacal", pt: "Rolling Stone Brasil · 23 de maio de 2013 · foto: Rodrigo Lacal", es: "Rolling Stone Brasil · 23 de mayo de 2013 · foto: Rodrigo Lacal" } } },
        { episodeLink: { url: "https://screamyell.com.br/site/2013/05/31/explosions-in-the-sky-em-sp-e-no-rio/", title: { en: "Another review of the night", pt: "Outra crítica da noite", es: "Otra reseña de la noche" }, detail: { en: "Scream & Yell · 31 May 2013 · Leonardo Vinhas", pt: "Scream & Yell · 31 de maio de 2013 · Leonardo Vinhas", es: "Scream & Yell · 31 de mayo de 2013 · Leonardo Vinhas" } } },
        { episodeLink: { url: "https://www.setlist.fm/setlist/explosions-in-the-sky/2013/sesc-belenzinho-sao-paulo-brazil-73d84299.html", title: { en: "See what they played", pt: "Ver o que eles tocaram", es: "Ver lo que tocaron" }, detail: { en: "Setlist · Sesc Belenzinho, 22 May 2013", pt: "Setlist · Sesc Belenzinho, 22 de maio de 2013", es: "Setlist · Sesc Belenzinho, 22 de mayo de 2013" } } },
      ],
    },
    // Carbono: year confirmed by Felipe. Live since Nov 16 2026 (Felipe: "Publish both"), placed before Logofolio.
    {
      "title": "Carbono",
      "slug": "carbono",
      "type": "branding",
      "client": "Carbono",
      "year": "2025",
      "track": { "id": "2ctvdKmETyOzPb2GiJJT53", "name": "Breathe (In the Air)", "by": "Pink Floyd" }, // Felipe, Dec 5 2026
      "tools": ["Adobe CC"], // Felipe, Dec 5 2026: no AI
      "role": { "en": "Creative Concept / Visual Designer / Brand Strategist / Social Content Creator", "pt": "Conceito criativo / Designer visual / Brand strategist / Criador de conteúdo social", "es": "Concepto creativo / Diseñador visual / Brand strategist / Creador de contenido social" },
      "scope": {
        "en": "Rebrand // Social // Promotion",
        "pt": "Rebrand // Social // Promoção",
        "es": "Rebrand // Redes // Promoción"
      },
      "sector": {
        "en": "Furniture & design",
        "pt": "Mobiliário & design",
        "es": "Mobiliario y diseño"
      },
      "deliverables": {
        "en": "Visual system, social layouts and promotional identity",
        "pt": "Sistema visual, layouts para social e identidade promocional",
        "es": "Sistema visual, layouts para redes e identidad promocional"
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
        ],
        "es": [
          "Branding",
          "Rebrand",
          "Redes",
          "Promoción"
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
        "pt": "Um novo respiro para a comunicação da Carbono em social e promoção. “Reoxigenar” conecta o Carbono Box, as cores terrosas, a fotografia de produto e uma tipografia que se abre, se repete e se desmonta. O sistema se desdobra em feeds, carrosséis e na promoção “Quebra Tudo”.",
        "es": "Un nuevo aire para la comunicación de Carbono en redes y promoción. “Reoxigenar” conecta el Carbono Box, los colores terrosos, la fotografía de producto y una tipografía que se abre, se repite y se desarma. El sistema se extiende a feeds, carruseles y la promoción “Quebra Tudo”."
      },
      "layout": "loose",
      "fold": 3,
      "grid": "fluxo",
      "gallery": [ // v2 (Nov 16 2026): Carbono on the site's standard case system; all 29 original boards in the flow
        {"chapter":{"en":"01 · Reoxigenar","pt":"01 · Reoxigenar","es":"01 · Reoxigenar"},"head":{"en":"Rescue. Revitalize. *Give new meaning.*","pt":"Resgatar. Revitalizar. *Ressignificar.*","es":"Rescatar. Revitalizar. *Resignificar.*"},"text":{"en":"“Reoxigenar” is the starting point: bring Carbono’s own character back into its communication. The window opens. Typography echoes. There is room for what comes next.","pt":"“Reoxigenar” é o ponto de partida: trazer a cara da Carbono de volta à comunicação. A janela se abre. A tipografia se repete. Tem espaço para o que vem a seguir.","es":"“Reoxigenar” es el punto de partida: devolver el carácter de Carbono a su comunicación. La ventana se abre. La tipografía se repite. Hay espacio para lo que viene."}},
        {"src":"images/carbono/clean-03.jpg","ar":"2000/1125","caption":{"en":"Reoxigenar · typographic rhythm","pt":"Reoxigenar · ritmo tipográfico","es":"Reoxigenar · ritmo tipográfico"},"col":1,"span":12},
        {"src":"images/carbono/clean-04.jpg","ar":"2000/1125","caption":{"en":"The concept: renewal and new energy","pt":"O conceito: renovação e novo ânimo","es":"El concepto: renovación y nueva energía"},"col":1,"span":6},
        {"src":"images/carbono/clean-05.jpg","ar":"2000/1125","caption":{"en":"Shall we open the window?","pt":"Vamos abrir a janela?","es":"¿Abrimos la ventana?"},"span":6},
        {"src":"images/carbono/clean-02.jpg","ar":"2000/1125","caption":{"en":"Carbono Box · negative mark","pt":"Carbono Box · marca negativa","es":"Carbono Box · marca negativa"},"col":1,"span":12},
        {"chapter":{"en":"02 · The system","pt":"02 · O sistema","es":"02 · El sistema"},"head":{"en":"One corner. *A whole system.*","pt":"Um canto. *Um sistema inteiro.*","es":"Una esquina. *Todo un sistema.*"},"text":{"en":"The cut corner of the Carbono Box becomes a frame, a color field and an invitation. Earthy colors connect the graphics to the furniture. Try the palette.","pt":"O canto cortado do Carbono Box vira moldura, campo de cor e convite. Os tons terrosos aproximam o grafismo do mobiliário. Experimente a paleta.","es":"La esquina recortada del Carbono Box se convierte en marco, campo de color e invitación. Los tonos terrosos acercan los gráficos al mobiliario. Prueba la paleta."}},
        {"cbPalette":true},
        {"loop":{"frames":["images/carbono/clean-06.jpg","images/carbono/clean-07.jpg","images/carbono/clean-08.jpg"],"fps":1.5,"ar":"2000/1125"},"caption":{"en":"Motion study · the first window opens","pt":"Estudo de movimento · a primeira janela se abre","es":"Estudio de movimiento · se abre la primera ventana"},"col":1,"span":12},
        {"src":"images/carbono/clean-09.jpg","ar":"2000/1125","caption":{"en":"The frame meets typography","pt":"A moldura encontra a tipografia","es":"El marco encuentra la tipografía"},"col":1,"span":12},
        {"src":"images/carbono/clean-10.jpg","ar":"2000/1125","caption":{"en":"Color studies","pt":"Estudos de cor","es":"Estudios de color"},"col":1,"span":4},
        {"src":"images/carbono/clean-11.jpg","ar":"2000/1125","caption":{"en":"Earthy color palette","pt":"Paleta de tons terrosos","es":"Paleta de tonos terrosos"},"span":4},
        {"src":"images/carbono/clean-12.jpg","ar":"2000/1125","caption":{"en":"A palette drawn from the product","pt":"Uma paleta que vem do produto","es":"Una paleta que nace del producto"},"span":4},
        {"chapter":{"en":"03 · Social","pt":"03 · Social","es":"03 · Redes"},"head":{"en":"A grid with *room to breathe.*","pt":"Um grid com *espaço para respirar.*","es":"Una cuadrícula con *espacio para respirar.*"},"text":{"en":"Products, people and typography share the same language. Change the view to compare the original feed and the two visual directions.","pt":"Produtos, pessoas e tipografia passam a falar a mesma língua. Alterne a visualização para comparar o feed original e os dois caminhos visuais.","es":"Productos, personas y tipografía comparten un mismo lenguaje. Cambia la vista para comparar el feed original y las dos propuestas visuales."}},
        {"cbFeed":true},
        {"src":"images/carbono/clean-14-new.jpg","ar":"2000/1125","caption":{"en":"Instagram · communication direction","pt":"Instagram · direção da comunicação","es":"Instagram · dirección de comunicación"},"col":1,"span":12},
        {"src":"images/carbono/clean-15.jpg","ar":"2000/1125","caption":{"en":"Feed 01 · before and after","pt":"Feed 01 · antes e depois","es":"Feed 01 · antes y después"},"col":1,"span":6},
        {"src":"images/carbono/clean-21.jpg","ar":"2000/1125","caption":{"en":"Feed 02 · before and after","pt":"Feed 02 · antes e depois","es":"Feed 02 · antes y después"},"span":6},
        {"src":"images/carbono/clean-16.jpg","ar":"2000/1125","caption":{"en":"Feed 01 · paired posts","pt":"Feed 01 · posts casados","es":"Feed 01 · publicaciones conectadas"},"col":1,"span":6},
        {"src":"images/carbono/clean-22.jpg","ar":"2000/1125","caption":{"en":"Feed 02 · grid and paired posts","pt":"Feed 02 · grid e posts casados","es":"Feed 02 · cuadrícula y publicaciones conectadas"},"span":6},
        {"text":{"en":"One image. More than one post.","pt":"Uma imagem. Mais de um post.","es":"Una imagen. Más de una publicación."},"col":1,"span":12},
        {"src":"images/carbono/clean-23.jpg","ar":"2000/1125","caption":{"en":"Product and invitation across three posts. The furniture continues from one tile to the next. Graphic elements make the connection; the product keeps the leading role.","pt":"Produto e convite em três posts. O móvel continua de um quadro para o outro. Os elementos gráficos fazem a conexão; o produto segue como protagonista.","es":"Producto e invitación en tres publicaciones. El mueble continúa de un cuadro a otro. Los elementos gráficos crean la conexión; el producto sigue siendo protagonista."},"col":1,"span":12},
        {"chapter":{"en":"04 · Beyond the frame","pt":"04 · Além da moldura.","es":"04 · Más allá del marco."},"head":{"en":"Beyond *the frame.*","pt":"Além da *moldura.*","es":"Más allá *del marco.*"},"text":{"en":"The plus sign opens into corners. A new space appears. The carousel takes the product beyond the phone.","pt":"O sinal de mais se abre em cantos. Um novo espaço aparece. O carrossel leva o produto para além do celular.","es":"El signo de más se abre en esquinas. Aparece un nuevo espacio. El carrusel lleva el producto más allá del teléfono."},"grid":"cartaz"},
        {"loop":{"frames":["images/carbono/clean-18.jpg","images/carbono/clean-19.jpg"],"fps":1,"ar":"2000/1125"},"caption":{"en":"Plus sign · transition study","pt":"Sinal de mais · estudo de transição","es":"Signo de más · estudio de transición"},"col":1,"span":12},
        {"src":"images/carbono/carousel-clean.jpg","ar":"2000/1125","caption":{"en":"Carousel · original artwork","pt":"Carrossel · arte original","es":"Carrusel · arte original"},"col":1,"span":12},
        {"chapter":{"en":"05 · Quebra Tudo","pt":"05 · Quebra Tudo","es":"05 · Quebra Tudo"},"head":{"en":"Break the type. *Keep the identity.*","pt":"Desmontar a tipografia. *Manter a identidade.*","es":"Desarmar la tipografía. *Mantener la identidad.*"},"text":{"en":"“Quebra Tudo” turns the promotional line into a graphic identity. Letters, rules and the asterisk break apart and come together in posts, tags and the original reel.","pt":"“Quebra Tudo” transforma a chamada promocional em identidade gráfica. Letras, fios e asterisco se desmontam e se reorganizam em posts, tags e no reel original.","es":"“Quebra Tudo” convierte la frase promocional en identidad gráfica. Letras, líneas y asterisco se desarman y se reorganizan en publicaciones, etiquetas y el reel original."},"grid":"fluxo"},
        {"src":"images/carbono/clean-24.jpg","ar":"2000/1125","caption":{"en":"Quebra Tudo · campaign line","pt":"Quebra Tudo · chamada da campanha","es":"Quebra Tudo · frase de campaña"},"col":1,"span":12},
        {"device":"iphone","video":"images/carbono/qt-reel.mp4","webm":"images/carbono/qt-reel.webm","poster":"images/carbono/qt-reel-poster.jpg","ar":"720/1280","caption":{"en":"Original promotional reel","pt":"Reel promocional original","es":"Reel promocional original"},"col":1,"span":4},
        {"src":"images/carbono/clean-25.jpg","ar":"2000/1125","caption":{"en":"Promotional identity · main composition","pt":"Identidade promocional · composição principal","es":"Identidad promocional · composición principal"},"span":8},
        {"loop":{"frames":["images/carbono/clean-26.jpg","images/carbono/clean-27.jpg","images/carbono/clean-28.jpg"],"fps":1.5,"ar":"2000/1125"},"caption":{"en":"Type in motion · composition studies","pt":"Tipografia em movimento · estudos de composição","es":"Tipografía en movimiento · estudios de composición"},"col":1,"span":12},
        {"src":"images/carbono/clean-29.jpg","ar":"2000/1125","caption":{"en":"Logo variations and promotional tags","pt":"Variações de marca e tags promocionais","es":"Variaciones de marca y etiquetas promocionales"},"col":1,"span":12},
        {"src":"images/carbono/clean-17.jpg","ar":"2000/1125","caption":{"en":"Quebra Tudo · paired posts","pt":"Quebra Tudo · posts casados","es":"Quebra Tudo · publicaciones conectadas"},"col":1,"span":6},
        {"src":"images/carbono/clean-30.jpg","ar":"2000/1125","caption":{"en":"Post sequence · typographic states","pt":"Sequência de posts · estados da tipografia","es":"Secuencia de publicaciones · estados tipográficos"},"span":6},
        {"src":"images/carbono/clean-31.jpg","ar":"2000/1125","caption":{"en":"Quebra Tudo · reel storyboard","pt":"Quebra Tudo · storyboard do reel","es":"Quebra Tudo · storyboard del reel"},"col":1,"span":12},
      ]
    },
    // Logofolio, then Concepts & KVs (Felipe, Dec 5 2026: the new area goes right after the Logofolio).
    {
      title: "Logofolio",
      tools: ["*AI"],
      track: { id: "6hHc7Pks7wtBIW8Z6A0iFq", name: "Blue Monday", by: "New Order" },
      scope: { en: "Logo design // Brand identity", pt: "Design de logotipo // Identidade de marca", es: "Diseño de logotipo // Identidad de marca" },
      summary: {
        en: "A wall of marks, from full identities to a single sign, in a new order on every visit. Open any of them to look closer.",
        pt: "Um mural de marcas, de identidades completas a um símbolo só, numa ordem diferente a cada visita. Abre qualquer uma pra ver de perto.", es: "Un mural de marcas, de identidades completas a un solo símbolo, en un orden distinto en cada visita. Abre cualquiera para verla de cerca.",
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
      scope: { en: "Concepts // Key visuals", pt: "Conceitos // Key visuals", es: "Conceptos // Key visuals" },
      summary: {
        en: "Loose visual pieces, concepts and key visuals, made for projects of several brands. Open any of them to look closer.",
        pt: "Peças visuais avulsas, conceitos e key visuals, criadas para projetos de várias marcas. Abre qualquer uma pra ver de perto.",
        es: "Piezas visuales sueltas, conceptos y key visuals, creadas para proyectos de varias marcas. Abre cualquiera para verla de cerca.",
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
  ],
};

window.SITE.disorder = {
  "copy": {
    "symbol": {
      "en": "original symbol",
      "pt": "símbolo original",
      "es": "símbolo original"
    },
    "feed": {
      "en": "The feed",
      "pt": "O feed",
      "es": "El feed"
    },
    "headline": {
      "en": "Music.\nWith a point of view.",
      "pt": "Música.\nCom opinião.",
      "es": "Música.\nCon opinión."
    },
    "intro": {
      "en": "A place to share music, discover little oddities and tell the stories I find along the way.",
      "pt": "Um espaço para dividir músicas, descobrir doideirinhas e contar as histórias que encontro pelo caminho.",
      "es": "Un espacio para compartir música, descubrir rarezas y contar las historias que encuentro en el camino."
    },
    "explore": {
      "en": "Explore the archive",
      "pt": "Explora o arquivo",
      "es": "Explora el archivo"
    },
    "mockup": {
      "en": "Hand holding an iPhone with the interactive DISORD/AIR feed",
      "pt": "Mão segurando um iPhone com o feed interativo do DISORD/AIR",
      "es": "Mano sosteniendo un iPhone con el feed interactivo de DISORD/AIR"
    },
    "bio": {
      "en": "Music, culture & discoveries.",
      "pt": "Música, cultura e descobertas.",
      "es": "Música, cultura y descubrimientos."
    },
    "tap": {
      "en": "TAP A POST TO EXPLORE",
      "pt": "TOQUE NUM POST PARA EXPLORAR",
      "es": "TOCA UN POST PARA EXPLORAR"
    },
    "open": {
      "en": "Open post",
      "pt": "Abrir post",
      "es": "Abrir publicación"
    },
    "story": {
      "en": "The Daft Punk story",
      "pt": "A história do Daft Punk",
      "es": "La historia de Daft Punk"
    },
    "archive": {
      "en": "Music of the day",
      "pt": "Música do dia",
      "es": "Música del día"
    },
    "curated": {
      "en": "SELECTED POSTS / ORIGINAL ARTWORK",
      "pt": "POSTS SELECIONADOS / ARTES ORIGINAIS",
      "es": "POSTS SELECCIONADOS / ARTES ORIGINALES"
    },
    "filter": {
      "en": "Filter the archive",
      "pt": "Filtrar o arquivo",
      "es": "Filtrar el archivo"
    },
    "all": {
      "en": "All",
      "pt": "Todos",
      "es": "Todos"
    },
    "discoveries": {
      "en": "Discoveries",
      "pt": "Descobertas",
      "es": "Descubrimientos"
    },
    "voice": {
      "en": "A voice of its own",
      "pt": "Uma voz própria",
      "es": "Una voz propia"
    },
    "quote": {
      "en": "“It’s not only what we say, report or convey, but how we do it.”",
      "pt": "“Não é apenas o que dizemos, noticiamos ou veiculamos, e sim, como fazemos isso.”",
      "es": "“No es solo lo que decimos, contamos o comunicamos, sino cómo lo hacemos.”"
    },
    "source": {
      "en": "From the original project presentation",
      "pt": "Da apresentação original do projeto",
      "es": "De la presentación original del proyecto"
    },
    "viewer": {
      "en": "Post viewer",
      "pt": "Leitor de posts",
      "es": "Visor de publicaciones"
    },
    "close": {
      "en": "Close",
      "pt": "Fechar",
      "es": "Cerrar"
    },
    "prev": {
      "en": "Previous",
      "pt": "Anterior",
      "es": "Anterior"
    },
    "next": {
      "en": "Next",
      "pt": "Próximo",
      "es": "Siguiente"
    },
    "listen": {
      "en": "Find on Spotify",
      "pt": "Buscar no Spotify",
      "es": "Buscar en Spotify"
    },
    "pauseLoop": {
      "en": "Pause loop",
      "pt": "Pausar loop",
      "es": "Pausar loop"
    },
    "playLoop": {
      "en": "Play loop",
      "pt": "Reproduzir loop",
      "es": "Reproducir loop"
    },
    "sideB": {
      "en": "02 / SIDE B",
      "pt": "02 / LADO B",
      "es": "02 / LADO B"
    },
    "readStory": {
      "en": "Behind the helmets.",
      "pt": "Por trás dos capacetes.",
      "es": "Detrás de los cascos."
    },
    "deckIntro": {
      "en": "A bad review. A new name. Nine original pages and the review clipping that connects them. Move through the story, one sleeve at a time.",
      "pt": "Uma crítica ruim. Um novo nome. Nove páginas originais e o recorte da crítica que liga essa história. Passe por ela como quem escolhe o próximo disco.",
      "es": "Una mala crítica. Un nuevo nombre. Nueve páginas originales y el recorte de la reseña que conecta la historia. Recorre las piezas como quien elige el siguiente disco."
    },
    "mix": {
      "en": "Mix transitions",
      "pt": "Misturar transições",
      "es": "Mezclar transiciones"
    },
    "readText": {
      "en": "Read the text",
      "pt": "Ler o texto",
      "es": "Leer el texto"
    },
    "swipe": {
      "en": "ARROWS / SWIPE / CHOOSE A PAGE",
      "pt": "SETAS / ARRASTE / ESCOLHA UMA PÁGINA",
      "es": "FLECHAS / DESLIZA / ELIGE UNA PÁGINA"
    },
    "page": {
      "en": "Page",
      "pt": "Página",
      "es": "Página"
    },
    "fullArt": {
      "en": "Open artwork",
      "pt": "Abrir arte",
      "es": "Abrir arte"
    },
    "storyCta": {
      "en": "OPEN THE FULL STORY",
      "pt": "ABRIR A HISTÓRIA COMPLETA",
      "es": "ABRIR LA HISTORIA COMPLETA"
    },
    "storyInvite": {
      "en": "Take the story out of the phone.",
      "pt": "Tire a história de dentro do celular.",
      "es": "Saca la historia del teléfono."
    },
    "storyHelp": {
      "en": "Tap the Daft Punk cover on the phone, or open it here.",
      "pt": "Clica na capa do Daft Punk no celular ou abre por aqui.",
      "es": "Toca la portada de Daft Punk en el teléfono o ábrela aquí."
    },
    "returnNote": {
      "en": "On pause. Back soon, in a different format.",
      "pt": "Em pausa. Deve voltar em breve, em outro formato.",
      "es": "En pausa. Debería volver pronto, en otro formato."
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
        "pt": "Recorte da crítica original · “a daft punky thrash”",
        "es": "Recorte de la crítica original · “a daft punky thrash”"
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
        "pt": "Fotografia de Ramón Vasconcelos",
        "es": "Fotografía de Ramón Vasconcelos"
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
        "pt": "Fotografia de Ramón Vasconcelos",
        "es": "Fotografía de Ramón Vasconcelos"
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
        "pt": "Fotografia de Ramón Vasconcelos",
        "es": "Fotografía de Ramón Vasconcelos"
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
        "pt": "Fotografia de Ramón Vasconcelos",
        "es": "Fotografía de Ramón Vasconcelos"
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
        "pt": "Fotografia de Ramón Vasconcelos",
        "es": "Fotografía de Ramón Vasconcelos"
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
        "pt": "Fotografia de Ramón Vasconcelos",
        "es": "Fotografía de Ramón Vasconcelos"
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
        "pt": "Fotografia de Ramón Vasconcelos",
        "es": "Fotografía de Ramón Vasconcelos"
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
        "pt": "Fotografia de Ramón Vasconcelos",
        "es": "Fotografía de Ramón Vasconcelos"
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
        "pt": "Fotografia de Ramón Vasconcelos",
        "es": "Fotografía de Ramón Vasconcelos"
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
    "mockups": [
      "images/ramon/mockup-1.jpg",
      "images/ramon/mockup-2.jpg",
      "images/ramon/mockup-3.jpg"
    ]
  },
  "copy": {
    "boardsLabel": { "en": "Boards", "pt": "Pranchas", "es": "Láminas" },
    "boardsHint": { "en": "boards · select any image to enlarge", "pt": "pranchas · clica em qualquer imagem pra ampliar", "es": "láminas · selecciona una imagen para ampliarla" },
    "openBoards": { "en": "See the boards", "pt": "Ver as pranchas", "es": "Ver las láminas" },
    "viewBoard": { "en": "Enlarge", "pt": "Ampliar", "es": "Ampliar" },
    "openHint": { "en": "Select a photo to enlarge", "pt": "Clica na foto pra ampliar", "es": "Selecciona una foto para ampliarla" },
    "photoInvite": { "en": "Select any photograph to see it up close, browse the sequence or visit Ramón’s portfolio.", "pt": "Clica em qualquer fotografia pra ver de perto, navegar pela sequência ou visitar o portfólio do Ramón.", "es": "Selecciona una fotografía para verla de cerca, recorrer la secuencia o visitar el portafolio de Ramón." },
    "visitShort": { "en": "Ramón’s website", "pt": "Site do Ramón", "es": "Sitio de Ramón" },
    "nav": {
      "en": "Explore the case",
      "pt": "Explora o case",
      "es": "Explora el proyecto"
    },
    "idea": {
      "en": "The idea",
      "pt": "A ideia",
      "es": "La idea"
    },
    "system": {
      "en": "The identity",
      "pt": "A identidade",
      "es": "La identidad"
    },
    "photography": {
      "en": "Photography",
      "pt": "Fotografia",
      "es": "Fotografía"
    },
    "applications": {
      "en": "Applications",
      "pt": "Aplicações",
      "es": "Aplicaciones"
    },
    "ideaHead": {
      "en": "The name becomes a camera.",
      "pt": "O nome vira câmera.",
      "es": "El nombre se convierte en cámara."
    },
    "ideaText": {
      "en": "Ramón’s accent becomes the element over the camera. Below it, the O becomes the lens. Name, shutter and photograph meet in one sign.",
      "pt": "O acento de Ramón vira o elemento sobre a câmera. Abaixo dele, o O se transforma em lente. Nome, clique e fotografia se encontram num só sinal.",
      "es": "El acento de Ramón se convierte en el elemento sobre la cámara. Debajo, la O se transforma en lente. Nombre, clic y fotografía se encuentran en un solo signo."
    },
    "accent": {
      "en": "Accent",
      "pt": "Acento",
      "es": "Acento"
    },
    "click": {
      "en": "Click",
      "pt": "Clica",
      "es": "Clic"
    },
    "lens": {
      "en": "Lens",
      "pt": "Lente",
      "es": "Lente"
    },
    "invert": {
      "en": "Switch black / white",
      "pt": "Alternar preto / branco",
      "es": "Alternar blanco / negro"
    },
    "systemHead": {
      "en": "Black. White. Ramón.",
      "pt": "Preto. Branco. Ramón.",
      "es": "Blanco. Negro. Ramón."
    },
    "systemText": {
      "en": "The circle and the accent work alone or with the name. Black and white give the identity a consistent presence, without competing with the photographs.",
      "pt": "O círculo e o acento funcionam sozinhos ou com o nome. O preto e o branco mantêm a identidade presente, sem disputar espaço com as fotografias.",
      "es": "El círculo y el acento funcionan solos o con el nombre. El blanco y negro mantienen la identidad presente, sin competir con las fotografías."
    },
    "wordmark": {
      "en": "Wordmark",
      "pt": "Logotipo",
      "es": "Logotipo"
    },
    "symbol": {
      "en": "Camera symbol",
      "pt": "Símbolo da câmera",
      "es": "Símbolo de la cámara"
    },
    "signature": {
      "en": "Full signature",
      "pt": "Assinatura completa",
      "es": "Firma completa"
    },
    "photoHead": {
      "en": "The photographs bring the color.",
      "pt": "A cor vem das fotografias.",
      "es": "El color viene de las fotografías."
    },
    "photoText": {
      "en": "His portraits, food and architecture photographs bring the color. A quick sequence puts the quiet signature beside the range of his work.",
      "pt": "Retratos, gastronomia e arquitetura trazem a cor. Uma sequência rápida coloca a assinatura discreta ao lado da variedade do trabalho dele.",
      "es": "Retratos, gastronomía y arquitectura aportan el color. Una secuencia rápida pone la firma discreta junto a la variedad de su trabajo."
    },
    "phone": {
      "en": "Mobile portfolio · layout study",
      "pt": "Portfólio mobile · estudo de layout",
      "es": "Portafolio móvil · estudio de layout"
    },
    "photoCredit": {
      "en": "Photographs: Ramón Vasconcelos · from his portfolio",
      "pt": "Fotografias: Ramón Vasconcelos · do seu portfólio",
      "es": "Fotografías: Ramón Vasconcelos · de su portafolio"
    },
    "sequence": {
      "en": "Color in motion",
      "pt": "Cor em movimento",
      "es": "Color en movimiento"
    },
    "viewPhoto": {
      "en": "View photograph",
      "pt": "Ver fotografia",
      "es": "Ver fotografía"
    },
    "pause": {
      "en": "Pause sequence",
      "pt": "Pausar sequência",
      "es": "Pausar secuencia"
    },
    "play": {
      "en": "Play sequence",
      "pt": "Reproduzir sequência",
      "es": "Reproducir secuencia"
    },
    "visit": {
      "en": "Explore Ramón’s photography",
      "pt": "Explora a fotografia do Ramón",
      "es": "Explora la fotografía de Ramón"
    },
    "appHead": {
      "en": "The identity on paper.",
      "pt": "A identidade no papel.",
      "es": "La identidad en papel."
    },
    "appText": {
      "en": "The identity moves onto paper: business cards, envelopes, letterhead and a print folio. Three new material studies explore the contrast of white ink, black stock and textured paper.",
      "pt": "A identidade vai para o papel: cartões, envelopes, papel timbrado e pasta para fotografias. Três novos estudos de aplicação exploram o contraste da tinta branca, do papel preto e das texturas.",
      "es": "La identidad pasa al papel: tarjetas, sobres, papel membretado y una carpeta para fotografías. Tres nuevos estudios de aplicación exploran el contraste de la tinta blanca, el papel negro y las texturas."
    },
    "mockupNote": {
      "en": "New application studies · made with FLORA",
      "pt": "Novos estudos de aplicação · feitos com FLORA",
      "es": "Nuevos estudios de aplicación · creados con FLORA"
    },
    "paper": {
      "en": "Stationery set",
      "pt": "Conjunto de papelaria",
      "es": "Conjunto de papelería"
    },
    "cards": {
      "en": "Cards & envelope",
      "pt": "Cartões & envelope",
      "es": "Tarjetas y sobre"
    },
    "folio": {
      "en": "Photographic print folio",
      "pt": "Pasta para fotografias",
      "es": "Carpeta para fotografías"
    },
    "originals": {
      "en": "Original identity boards",
      "pt": "Pranchas originais da identidade",
      "es": "Láminas originales de la identidad"
    },
    "originalNote": {
      "en": "2018 source artwork · 2× upscaled in FLORA",
      "pt": "Artes originais de 2018 · ampliadas 2× no FLORA",
      "es": "Artes originales de 2018 · ampliadas 2× en FLORA"
    },
    "close": {
      "en": "Close",
      "pt": "Fechar",
      "es": "Cerrar"
    },
    "next": {
      "en": "Next",
      "pt": "Próxima",
      "es": "Siguiente"
    },
    "prev": {
      "en": "Previous",
      "pt": "Anterior",
      "es": "Anterior"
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
        "pt": "Reoxigenar · ritmo tipográfico",
        "es": "Reoxigenar · ritmo tipográfico"
      }
    },
    {
      "src": "images/carbono/clean-04.jpg",
      "ar": "16/9",
      "caption": {
        "en": "The concept: renewal and new energy",
        "pt": "O conceito: renovação e novo ânimo",
        "es": "El concepto: renovación y nueva energía"
      }
    },
    {
      "src": "images/carbono/clean-05.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Shall we open the window?",
        "pt": "Vamos abrir a janela?",
        "es": "¿Abrimos la ventana?"
      }
    },
    {
      "src": "images/carbono/clean-02.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Carbono Box · negative mark",
        "pt": "Carbono Box · marca negativa",
        "es": "Carbono Box · marca negativa"
      }
    },
    {
      "src": "images/carbono/clean-06.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Vertical opening",
        "pt": "Abertura vertical",
        "es": "Apertura vertical"
      }
    },
    {
      "src": "images/carbono/clean-07.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Motion study · the first window opens",
        "pt": "Estudo de movimento · a primeira janela se abre",
        "es": "Estudio de movimiento · se abre la primera ventana"
      }
    },
    {
      "src": "images/carbono/clean-08.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Horizontal opening",
        "pt": "Abertura horizontal",
        "es": "Apertura horizontal"
      }
    },
    {
      "src": "images/carbono/clean-09.jpg",
      "ar": "16/9",
      "caption": {
        "en": "The frame meets typography",
        "pt": "A moldura encontra a tipografia",
        "es": "El marco encuentra la tipografía"
      }
    },
    {
      "src": "images/carbono/clean-10.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Color studies",
        "pt": "Estudos de cor",
        "es": "Estudios de color"
      }
    },
    {
      "src": "images/carbono/clean-11.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Earthy color palette",
        "pt": "Paleta de tons terrosos",
        "es": "Paleta de tonos terrosos"
      }
    },
    {
      "src": "images/carbono/clean-12.jpg",
      "ar": "16/9",
      "caption": {
        "en": "A palette drawn from the product",
        "pt": "Uma paleta que vem do produto",
        "es": "Una paleta que nace del producto"
      }
    },
    {
      "src": "images/carbono/clean-14-new.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Instagram · communication direction",
        "pt": "Instagram · direção da comunicação",
        "es": "Instagram · dirección de comunicación"
      }
    },
    {
      "src": "images/carbono/clean-15.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Feed 01 · before and after",
        "pt": "Feed 01 · antes e depois",
        "es": "Feed 01 · antes y después"
      }
    },
    {
      "src": "images/carbono/clean-16.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Feed 01 · paired posts",
        "pt": "Feed 01 · posts casados",
        "es": "Feed 01 · publicaciones conectadas"
      }
    },
    {
      "src": "images/carbono/clean-21.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Feed 02 · before and after",
        "pt": "Feed 02 · antes e depois",
        "es": "Feed 02 · antes y después"
      }
    },
    {
      "src": "images/carbono/clean-22.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Feed 02 · grid and paired posts",
        "pt": "Feed 02 · grid e posts casados",
        "es": "Feed 02 · cuadrícula y publicaciones conectadas"
      }
    },
    {
      "src": "images/carbono/clean-23.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Product and invitation across three posts",
        "pt": "Produto e convite em três posts",
        "es": "Producto e invitación en tres publicaciones"
      }
    },
    {
      "src": "images/carbono/clean-18.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Plus sign · transition study",
        "pt": "Sinal de mais · estudo de transição",
        "es": "Signo de más · estudio de transición"
      }
    },
    {
      "src": "images/carbono/clean-19.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Opening a new space",
        "pt": "Abrindo um novo espaço",
        "es": "Abriendo un nuevo espacio"
      }
    },
    {
      "src": "images/carbono/carousel-clean.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Carousel · original artwork",
        "pt": "Carrossel · arte original",
        "es": "Carrusel · arte original"
      }
    },
    {
      "src": "images/carbono/clean-24.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Quebra Tudo · campaign line",
        "pt": "Quebra Tudo · chamada da campanha",
        "es": "Quebra Tudo · frase de campaña"
      }
    },
    {
      "src": "images/carbono/clean-25.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Promotional identity · main composition",
        "pt": "Identidade promocional · composição principal",
        "es": "Identidad promocional · composición principal"
      }
    },
    {
      "src": "images/carbono/clean-29.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Logo variations and promotional tags",
        "pt": "Variações de marca e tags promocionais",
        "es": "Variaciones de marca y etiquetas promocionales"
      }
    },
    {
      "src": "images/carbono/clean-26.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Type in motion · composition studies",
        "pt": "Tipografia em movimento · estudos de composição",
        "es": "Tipografía en movimiento · estudios de composición"
      }
    },
    {
      "src": "images/carbono/clean-27.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Type and product · layout variations",
        "pt": "Tipografia e produto · variações de layout",
        "es": "Tipografía y producto · variaciones de layout"
      }
    },
    {
      "src": "images/carbono/clean-28.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Type, color and product",
        "pt": "Tipografia, cor e produto",
        "es": "Tipografía, color y producto"
      }
    },
    {
      "src": "images/carbono/clean-17.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Quebra Tudo · paired posts",
        "pt": "Quebra Tudo · posts casados",
        "es": "Quebra Tudo · publicaciones conectadas"
      }
    },
    {
      "src": "images/carbono/clean-30.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Post sequence · typographic states",
        "pt": "Sequência de posts · estados da tipografia",
        "es": "Secuencia de publicaciones · estados tipográficos"
      }
    },
    {
      "src": "images/carbono/clean-31.jpg",
      "ar": "16/9",
      "caption": {
        "en": "Quebra Tudo · reel storyboard",
        "pt": "Quebra Tudo · storyboard do reel",
        "es": "Quebra Tudo · storyboard del reel"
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
      "pt": "Social & promoção / 2025",
      "es": "Redes y promoción / 2025"
    },
    "hero": {
      "en": "Shall we\nopen the\nwindow?",
      "pt": "Vamos\nabrir a\njanela?",
      "es": "¿Abrimos\nla\nventana?"
    },
    "heroNote": {
      "en": "A new breath for Carbono.",
      "pt": "Um novo respiro para a Carbono.",
      "es": "Un nuevo aire para Carbono."
    },
    "idea": {
      "en": "Reoxigenar",
      "pt": "Reoxigenar",
      "es": "Reoxigenar"
    },
    "system": {
      "en": "The system",
      "pt": "O sistema",
      "es": "El sistema"
    },
    "social": {
      "en": "Social",
      "pt": "Social",
      "es": "Redes"
    },
    "promo": {
      "en": "Quebra Tudo",
      "pt": "Quebra Tudo",
      "es": "Quebra Tudo"
    },
    "nav": {
      "en": "Explore Carbono",
      "pt": "Explora a Carbono",
      "es": "Explora Carbono"
    },
    "ideaHead": {
      "en": "Rescue. Revitalize.\nGive new meaning.",
      "pt": "Resgatar. Revitalizar.\nRessignificar.",
      "es": "Rescatar. Revitalizar.\nResignificar."
    },
    "ideaText": {
      "en": "“Reoxigenar” is the starting point: bring Carbono’s own character back into its communication. The window opens. Typography echoes. There is room for what comes next.",
      "pt": "“Reoxigenar” é o ponto de partida: trazer a cara da Carbono de volta à comunicação. A janela se abre. A tipografia se repete. Tem espaço para o que vem a seguir.",
      "es": "“Reoxigenar” es el punto de partida: devolver el carácter de Carbono a su comunicación. La ventana se abre. La tipografía se repite. Hay espacio para lo que viene."
    },
    "systemHead": {
      "en": "One corner.\nA whole system.",
      "pt": "Um canto.\nUm sistema inteiro.",
      "es": "Una esquina.\nTodo un sistema."
    },
    "systemText": {
      "en": "The cut corner of the Carbono Box becomes a frame, a color field and an invitation. Earthy colors connect the graphics to the furniture. Try the palette.",
      "pt": "O canto cortado do Carbono Box vira moldura, campo de cor e convite. Os tons terrosos aproximam o grafismo do mobiliário. Experimente a paleta.",
      "es": "La esquina recortada del Carbono Box se convierte en marco, campo de color e invitación. Los tonos terrosos acercan los gráficos al mobiliario. Prueba la paleta."
    },
    "palette": {
      "en": "Change the background color",
      "pt": "Mudar a cor de fundo",
      "es": "Cambiar el color de fondo"
    },
    "paletteStudy": {
      "en": "Color study · original product image",
      "pt": "Estudo de cor · imagem original do produto",
      "es": "Estudio de color · imagen original del producto"
    },
    "socialHead": {
      "en": "A grid with\nroom to breathe.",
      "pt": "Um grid com\nespaço para respirar.",
      "es": "Una cuadrícula con\nespacio para respirar."
    },
    "socialText": {
      "en": "Products, people and typography share the same language. Change the view to compare the original feed and the two visual directions.",
      "pt": "Produtos, pessoas e tipografia passam a falar a mesma língua. Alterne a visualização para comparar o feed original e os dois caminhos visuais.",
      "es": "Productos, personas y tipografía comparten un mismo lenguaje. Cambia la vista para comparar el feed original y las dos propuestas visuales."
    },
    "before": {
      "en": "Before",
      "pt": "Antes",
      "es": "Antes"
    },
    "after1": {
      "en": "After / 01",
      "pt": "Depois / 01",
      "es": "Después / 01"
    },
    "after2": {
      "en": "After / 02",
      "pt": "Depois / 02",
      "es": "Después / 02"
    },
    "connected": {
      "en": "One image.\nMore than one post.",
      "pt": "Uma imagem.\nMais de um post.",
      "es": "Una imagen.\nMás de una publicación."
    },
    "connectedText": {
      "en": "The furniture continues from one tile to the next. Graphic elements make the connection; the product keeps the leading role.",
      "pt": "O móvel continua de um quadro para o outro. Os elementos gráficos fazem a conexão; o produto segue como protagonista.",
      "es": "El mueble continúa de un cuadro a otro. Los elementos gráficos crean la conexión; el producto sigue siendo protagonista."
    },
    "carouselHead": {
      "en": "Beyond\nthe frame.",
      "pt": "Além da\nmoldura.",
      "es": "Más allá\ndel marco."
    },
    "carouselText": {
      "en": "The plus sign opens into corners. A new space appears. The carousel takes the product beyond the phone.",
      "pt": "O sinal de mais se abre em cantos. Um novo espaço aparece. O carrossel leva o produto para além do celular.",
      "es": "El signo de más se abre en esquinas. Aparece un nuevo espacio. El carrusel lleva el producto más allá del teléfono."
    },
    "carousel": {
      "en": "Carousel · original artwork",
      "pt": "Carrossel · arte original",
      "es": "Carrusel · arte original"
    },
    "promoHead": {
      "en": "Break the type.\nKeep the identity.",
      "pt": "Desmontar a tipografia.\nManter a identidade.",
      "es": "Desarmar la tipografía.\nMantener la identidad."
    },
    "promoText": {
      "en": "“Quebra Tudo” turns the promotional line into a graphic identity. Letters, rules and the asterisk break apart and come together in posts, tags and the original reel.",
      "pt": "“Quebra Tudo” transforma a chamada promocional em identidade gráfica. Letras, fios e asterisco se desmontam e se reorganizam em posts, tags e no reel original.",
      "es": "“Quebra Tudo” convierte la frase promocional en identidad gráfica. Letras, líneas y asterisco se desarman y se reorganizan en publicaciones, etiquetas y el reel original."
    },
    "reel": {
      "en": "Original promotional reel",
      "pt": "Reel promocional original",
      "es": "Reel promocional original"
    },
    "play": {
      "en": "Play",
      "pt": "Reproduzir",
      "es": "Reproducir"
    },
    "pause": {
      "en": "Pause",
      "pt": "Pausar",
      "es": "Pausar"
    },
    "sound": {
      "en": "Sound on",
      "pt": "Ativar som",
      "es": "Activar sonido"
    },
    "fullscreen": {
      "en": "Full screen",
      "pt": "Tela cheia",
      "es": "Pantalla completa"
    },
    "originals": {
      "en": "Explore the original boards",
      "pt": "Explora as pranchas originais",
      "es": "Explora las láminas originales"
    },
    "originalNote": {
      "en": "Concept, color, feeds, transitions and promotion.",
      "pt": "Conceito, cor, feeds, transições e promoção.",
      "es": "Concepto, color, feeds, transiciones y promoción."
    },
    "view": {
      "en": "View artwork",
      "pt": "Ver peça",
      "es": "Ver pieza"
    },
    "close": {
      "en": "Close",
      "pt": "Fechar",
      "es": "Cerrar"
    },
    "prev": {
      "en": "Previous",
      "pt": "Anterior",
      "es": "Anterior"
    },
    "next": {
      "en": "Next",
      "pt": "Próxima",
      "es": "Siguiente"
    }
  }
};

// Image descriptions for screen readers and search (alt text), by file (Felipe, Dec 5 2026: "resolva como fizer mais sentido"
// for the 96 suggestions of Nov 1 2026). Images without an entry use their caption, else the project title.
window.SITE.alts = {
  "images/anti/skeletons.jpg": { en: "Four skeletons in streetwear with neon accessories pose on a stage with a lime-green backdrop", pt: "Quatro esqueletos com roupas streetwear e acessórios em neon posam num palco com fundo verde-limão", es: "Cuatro esqueletos con ropa streetwear y accesorios neón posan en un escenario con fondo verde lima" },
  "images/anti/poster-skeleton.jpg": { en: "Black poster with a skeleton in a suit and the line “Não espere uma vida para receber” in lime green", pt: "Pôster preto com um esqueleto de terno e a frase “Não espere uma vida para receber” em verde-limão", es: "Póster negro con un esqueleto de traje y la frase “Não espere uma vida para receber” en verde lima" },
  "images/anti/poster-anti.jpg": { en: "Black poster reading “Receba antes, seja ANTI” in lime green, with the brand symbol", pt: "Pôster preto com “Receba antes, seja ANTI” em verde-limão e o símbolo da marca", es: "Póster negro con la frase “Receba antes, seja ANTI” en verde lima y el símbolo de la marca" },
  "images/anti/street-wall-night.jpg": { en: "A street wall at night covered in ANTI campaign posters in lime green and red", pt: "Muro de rua à noite coberto de lambe-lambes da campanha ANTI em verde-limão e vermelho", es: "Un muro en la calle, de noche, cubierto de pósters de la campaña ANTI en verde lima y rojo" },
  "images/globo/cover.jpg": { en: "Soft gradient in pink, turquoise and blue, the colors of the new Globo brand", pt: "Degradê suave em rosa, turquesa e azul, as cores da nova marca Globo", es: "Degradado suave en rosa, turquesa y azul, los colores de la nueva marca Globo" },
  "images/globo/a-seguir-04.jpg": { en: "“Up next” screen for Jornal Nacional, the anchors at the desk under a blue gradient", pt: "Tela “A seguir” do Jornal Nacional com os apresentadores na bancada sob um degradê azul", es: "Pantalla “A continuación” de Jornal Nacional: los presentadores en la bancada bajo un degradado azul" },
  "images/globo/a-seguir-10.jpg": { en: "“Up next” screen for Velho Chico: a man in a leather hat under an orange and pink gradient", pt: "Tela “A seguir” de Velho Chico: um homem de chapéu de couro sob um degradê laranja e rosa", es: "Pantalla “A continuación” de Velho Chico: un hombre con sombrero de cuero bajo un degradado naranja y rosa" },
  "images/globo/a-seguir-16.jpg": { en: "“Up next” screen for Brasileirão: two commentators in the booth under a yellow and green gradient", pt: "Tela “A seguir” do Brasileirão: dois comentaristas na cabine sob um degradê amarelo e verde", es: "Pantalla “A continuación” del Brasileirão: dos comentaristas en la cabina bajo un degradado amarillo y verde" },
  "images/globo/a-seguir-18.jpg": { en: "The Brasileirão booth scene framed inside the Globo circle", pt: "A cena da cabine do Brasileirão recortada dentro do círculo da Globo", es: "La escena de la cabina del Brasileirão encuadrada dentro del círculo de Globo" },
  "images/globo/a-seguir-20.jpg": { en: "The Globo circle, small, in an orange and pink gradient on a light gray ground", pt: "O círculo da Globo, pequeno, com degradê laranja e rosa, sobre fundo cinza-claro", es: "El círculo de Globo, pequeño, en degradado naranja y rosa sobre fondo gris claro" },
  "images/globo/a-seguir-22.jpg": { en: "Three circles with the day's line-up: Jornal Nacional, Velho Chico and Brasileirão, with times", pt: "Três círculos com a programação do dia: Jornal Nacional, Velho Chico e Brasileirão, com horários", es: "Tres círculos con la programación del día: Jornal Nacional, Velho Chico y Brasileirão, con horarios" },
  "images/globo/chamada-hoje-na-globo.jpg": { en: "The “Hoje na Globo” title in thin letters on a light gray ground", pt: "A assinatura “Hoje na Globo” em letras finas sobre fundo cinza-claro", es: "El título “Hoje na Globo” en letras finas sobre fondo gris claro" },
  "images/globo/chamada-pilulas.jpg": { en: "“Hoje na Globo” promo with three colored pills, one per show and time", pt: "Chamada “Hoje na Globo” com três pílulas coloridas, uma para cada programa e horário", es: "Promo “Hoje na Globo” con tres píldoras de color, una por programa y horario" },
  "images/globo/chamada-grade.jpg": { en: "Grid of three gradient bands: Jornal Nacional, Velho Chico and Brasileirão", pt: "Grade com três faixas em degradê: Jornal Nacional, Velho Chico e Brasileirão", es: "Grilla de tres franjas en degradado: Jornal Nacional, Velho Chico y Brasileirão" },
  "images/globo/chamada-jornal-nacional.jpg": { en: "Jornal Nacional promo: the studio with a camera in the foreground and the “Hoje” tag", pt: "Chamada do Jornal Nacional: estúdio com câmera em primeiro plano e o selo “Hoje”", es: "Promo de Jornal Nacional: el estudio con una cámara en primer plano y la etiqueta “Hoje”" },
  "images/globo/chamada-velho-chico.jpg": { en: "Velho Chico promo: portrait of the character in a hat with the “Hoje” tag and time", pt: "Chamada de Velho Chico: retrato do personagem de chapéu com o selo “Hoje” e o horário", es: "Promo de Velho Chico: retrato del personaje con sombrero, con la etiqueta “Hoje” y el horario" },
  "images/globo/chamada-brasileirao.jpg": { en: "Brasileirão promo: the commentators in the stadium booth with the “Hoje” tag", pt: "Chamada do Brasileirão: os comentaristas na cabine do estádio com o selo “Hoje”", es: "Promo del Brasileirão: los comentaristas en la cabina del estadio con la etiqueta “Hoje”" },
  "images/scriva/cover.jpg": { en: "The SCRV.ag logo in gray with the black asterisk on a red ground", pt: "Logo SCRV.ag em cinza com o asterisco preto sobre fundo vermelho", es: "El logo de SCRV.ag en gris con el asterisco negro sobre fondo rojo" },
  "images/scriva/billboard-logo.jpg": { en: "A red billboard with the SCRV.ag logo at large scale", pt: "Outdoor vermelho com o logo SCRV.ag em grande escala", es: "Una valla roja con el logo de SCRV.ag en gran formato" },
  "images/scriva/flag.jpg": { en: "A red flag with the SCRV logo hanging on the facade of an old building", pt: "Bandeira vermelha com o logo SCRV pendurada na fachada de um prédio antigo", es: "Una bandera roja con el logo de SCRV colgada en la fachada de un edificio antiguo" },
  "images/scriva/bag.jpg": { en: "A hand holding a kraft bag with the red SCRV asterisk", pt: "Mão segurando uma sacola kraft com o asterisco vermelho da SCRV", es: "Una mano sostiene una bolsa kraft con el asterisco rojo de SCRV" },
  "images/scriva/process.jpg": { en: "Photoshop screen with studies of the SCRV logo and asterisk in red and black", pt: "Tela do Photoshop com estudos do logo e do asterisco SCRV em vermelho e preto", es: "Pantalla de Photoshop con estudios del logo y el asterisco de SCRV en rojo y negro" },
  "images/top50/van-scene.jpg": { en: "Vertical still: a tradesman beside the wrapped van at dusk", pt: "Still vertical: um profissional ao lado da van envelopada, ao entardecer", es: "Fotograma vertical: un técnico junto a la van rotulada al atardecer" },
  "images/top50/van-worker.jpg": { en: "Vertical still: the tradesman opens the van's rear doors", pt: "Still vertical: o profissional abre as portas traseiras da van", es: "Fotograma vertical: el técnico abre las puertas traseras de la van" },
  "images/top50/van-branding.jpg": { en: "Vertical still: the van's rear doors with the badge and trade icons", pt: "Still vertical: as portas traseiras da van com o selo e os ícones de ofícios", es: "Fotograma vertical: las puertas traseras de la van con el emblema y los íconos de oficios" },
  "images/xp/stadium.jpg": { en: "Black and white stadium with “Investidora oficial do esporte brasileiro”, “patrocinadora” struck out, and the XP logo", pt: "Estádio em preto e branco com “Investidora oficial do esporte brasileiro”, “patrocinadora” riscado, e o logo XP", es: "Estadio en blanco y negro con “Investidora oficial do esporte brasileiro”, “patrocinadora” tachado, y el logo de XP" },
  "images/xp/design-01.jpg": { en: "A swimmer in black and white cutting through water among gold particles", pt: "Nadador em preto e branco cortando a água entre partículas douradas", es: "Un nadador en blanco y negro atraviesa el agua entre partículas doradas" },
  "images/xp/design-02.jpg": { en: "A swimmer in cap and goggles, in profile, with gold particles and the XP copy", pt: "Nadador de touca e óculos, de perfil, com partículas douradas e o texto da XP", es: "Un nadador con gorro y gafas, de perfil, con partículas doradas y el texto de XP" },
  "images/xp/design-03.jpg": { en: "A judoka in a gi in fighting stance, with gold particles and the XP copy", pt: "Judoca de quimono em posição de luta, com partículas douradas e o texto da XP", es: "Una judoca con judogi en guardia, con partículas doradas y el texto de XP" },
  "images/xp/volei-02.jpg": { en: "Volleyball piece: a player celebrating, with “Investidora oficial do esporte brasileiro” in yellow and white", pt: "Peça de vôlei: jogador comemorando, com “Investidora oficial do esporte brasileiro” em amarelo e branco", es: "Pieza de vóleibol: un jugador celebra, con “Investidora oficial do esporte brasileiro” en amarillo y blanco" },
  "images/xp/volei-03.jpg": { en: "A variation of the volleyball piece with the big headline on top and the XP logo", pt: "Variação da peça de vôlei com o título grande no alto e o logo XP", es: "Una variación de la pieza de vóleibol con el gran titular arriba y el logo de XP" },
  "images/xp/volei-04.jpg": { en: "Volleyball piece: “Se transforma um jogador de vôlei na voz da comunidade LGBTQIA+ no esporte, a XP investe”", pt: "Peça de vôlei: “Se transforma um jogador de vôlei na voz da comunidade LGBTQIA+ no esporte, a XP investe”", es: "Pieza de vóleibol: “Se transforma um jogador de vôlei na voz da comunidade LGBTQIA+ no esporte, a XP investe”" },
  "images/cinema-especial/cover.jpg": { en: "The Cinema Especial logo in silver on a dark textured ground", pt: "Logo Cinema Especial em prata sobre fundo escuro texturizado", es: "El logo de Cinema Especial en plateado sobre un fondo oscuro con textura" },
  "images/cinema-especial/logo-final-dark.jpg": { en: "The Cinema Especial logo in white on black", pt: "Logo Cinema Especial em branco sobre preto", es: "El logo de Cinema Especial en blanco sobre negro" },
  "images/popstar/neon.jpg": { en: "The PopStar logo in neon with a star, in purple, pink and blue, with confetti", pt: "Logo PopStar em neon com estrela, em roxo, rosa e azul, com confetes", es: "El logo de PopStar en neón con una estrella, en morado, rosa y azul, con confeti" },
  "images/tela-quente/render-branco.jpg": { en: "The Tela Quente logo in white 3D with its rainbow stripes", pt: "Logo Tela Quente em 3D branco com as faixas coloridas do arco-íris", es: "El logo de Tela Quente en 3D blanco con sus franjas de arcoíris" },
  "images/corehi/tote.jpg": { en: "A person in black carrying a red tote bag with the CoreHi symbol", pt: "Uma pessoa de preto carregando uma ecobag vermelha com o símbolo do CoreHi", es: "Una persona vestida de negro lleva una bolsa roja con el símbolo de CoreHi" },
  "images/corehi/window-manifesto.jpg": { en: "A shop window with the manifesto “Our brand is born at the core of human creativity”, “core of human” circled in red", pt: "Vitrine com o manifesto “Our brand is born at the core of human creativity”, com “core of human” circulado em vermelho", es: "Un escaparate con el manifiesto “Our brand is born at the core of human creativity”, con “core of human” rodeado en rojo" },
  "images/warriors/key-visual.jpg": { en: "Key visual: players in Argentina and Brazil shirts fight for the ball on a soaked pitch, in the rain", pt: "Key visual: jogadores com camisas da Argentina e do Brasil disputam a bola num gramado encharcado, sob a chuva", es: "Key visual: jugadores con camisetas de Argentina y Brasil disputan el balón en un campo empapado, bajo la lluvia" },
  "images/warriors/portrait-01.jpg": { en: "Portrait of a player in Argentina's striped shirt, wet with rain, under floodlights", pt: "Retrato de um jogador com a camisa listrada da Argentina, molhado de chuva, sob os refletores", es: "Retrato de un jugador con la camiseta a rayas de Argentina, mojado por la lluvia, bajo los reflectores" },
  "images/warriors/portrait-02.jpg": { en: "Portrait of a player in a white shirt, wet with rain, under floodlights", pt: "Retrato de um jogador de camisa branca, molhado de chuva, sob os refletores", es: "Retrato de un jugador con camiseta blanca, mojado por la lluvia, bajo los reflectores" },
  "images/warriors/frame-01.jpg": { en: "Film frame: a player runs with the ball on the wet stadium pitch", pt: "Quadro do filme: jogador conduz a bola no gramado molhado do estádio", es: "Fotograma de la película: un jugador corre con el balón por el campo mojado del estadio" },
  "images/warriors/frame-02.jpg": { en: "Film frame: a player strikes the ball, spraying water from the pitch", pt: "Quadro do filme: jogador chuta a bola, levantando água do gramado", es: "Fotograma de la película: un jugador patea el balón y levanta agua del campo" },
  "images/dj-shadow/poster-bw.jpg": { en: "The DJ Shadow poster in black and white: a halftone silhouette with open hands and a black circle with the name", pt: "Pôster do DJ Shadow em preto e branco: uma silhueta em retícula com as mãos espalmadas e um círculo preto com o nome", es: "El póster de DJ Shadow en blanco y negro: una silueta en semitono con las manos abiertas y un círculo negro con el nombre" },
  "images/dj-shadow/version-black.jpg": { en: "Negative version: a pale silhouette on black with a white circle", pt: "Versão em negativo: silhueta clara sobre fundo preto e círculo branco", es: "Versión en negativo: una silueta clara sobre negro con un círculo blanco" },
  "images/dj-shadow/detail-x.jpg": { en: "Detail: the halftone hand and the circle reading “apresenta DJ Shadow”", pt: "Detalhe: a mão em retícula e o círculo com “apresenta DJ Shadow”", es: "Detalle: la mano en semitono y el círculo con “apresenta DJ Shadow”" },
  "images/dj-shadow/detail-x2.jpg": { en: "Detail: the line-up and the date 19.10.2012 in serif type", pt: "Detalhe: a lista de atrações e a data 19.10.2012 em letras serifadas", es: "Detalle: el line-up y la fecha 19.10.2012 en tipografía con serifa" },
  "images/dj-shadow/detail-z.jpg": { en: "Detail: the footer with “10 anos de Chocolate” and ticket information", pt: "Detalhe: o rodapé com “10 anos de Chocolate” e as informações de ingresso", es: "Detalle: el pie con “10 anos de Chocolate” y la información de entradas" },
  "images/dirty-projectors/cover-signed.jpg": { en: "The signed Dirty Projectors poster, framed on a white wall beside another print", pt: "O pôster do Dirty Projectors autografado, emoldurado numa parede branca ao lado de outro quadro", es: "El póster firmado de Dirty Projectors, enmarcado en una pared blanca junto a otra lámina" },
  "images/dirty-projectors/poster.jpg": { en: "The Dirty Projectors poster: two faces, one blue and one red, with a tear, and the band name stacked", pt: "Pôster do Dirty Projectors: dois rostos, um azul e um vermelho, com uma lágrima, e o nome da banda empilhado", es: "El póster de Dirty Projectors: dos rostros, uno azul y uno rojo, con una lágrima, y el nombre de la banda apilado" },
  "images/dirty-projectors/type-02.jpg": { en: "Lettering study: “Dirty Projectors” in red with “Dorgas, São Paulo 30.11.12” in blue", pt: "Estudo de lettering: “Dirty Projectors” em vermelho com “Dorgas, São Paulo 30.11.12” em azul", es: "Estudio de lettering: “Dirty Projectors” en rojo con “Dorgas, São Paulo 30.11.12” en azul" },
  "images/dirty-projectors/type-01.jpg": { en: "Lettering study: “Dirty Projectors” in blue with red details", pt: "Estudo de lettering: “Dirty Projectors” em azul com detalhes em vermelho", es: "Estudio de lettering: “Dirty Projectors” en azul con detalles en rojo" },
  "images/dirty-projectors/tshirt-01.jpg": { en: "Lettering study with “Cinejoia” at the bottom, in red and blue", pt: "Estudo de lettering com “Cinejoia” na base, em vermelho e azul", es: "Estudio de lettering con “Cinejoia” abajo, en rojo y azul" },
  "images/dirty-projectors/print-01.jpg": { en: "Printed copies of the poster spread on a table", pt: "Cópias impressas do pôster espalhadas sobre uma mesa", es: "Copias impresas del póster extendidas sobre una mesa" },
  "images/dirty-projectors/print-02.jpg": { en: "Copies of the poster stacked, seen at an angle", pt: "Cópias do pôster empilhadas, vistas em ângulo", es: "Copias del póster apiladas, vistas en ángulo" },
  "images/dirty-projectors/print-detail.jpg": { en: "Print detail: the eye and the flat red, blue and cream colors", pt: "Detalhe da impressão: o olho e as cores chapadas em vermelho, azul e creme", es: "Detalle de la impresión: el ojo y los colores planos rojo, azul y crema" },
  "images/globoplay/vinheta-poster.jpg": { en: "The Globoplay logo: “Globo” in gray and the circle with a gradient play button", pt: "Logo Globoplay: “Globo” em cinza e o círculo com o play em degradê", es: "El logo de Globoplay: “Globo” en gris y el círculo con un botón de play en degradado" },
  "images/explosions-in-the-sky/cover-night.jpg": { en: "The Explosions in the Sky band logo in white script on a starry sky", pt: "O logo da banda Explosions in the Sky em letra cursiva branca sobre um céu estrelado", es: "El logo de Explosions in the Sky en letra manuscrita blanca sobre un cielo estrellado" },
  "images/explosions-in-the-sky/print-01.jpg": { en: "Printed copies of the poster: pink buildings like lit windows and the band logo", pt: "Cópias impressas do pôster: prédios em rosa como janelas acesas e o logo da banda", es: "Copias impresas del póster: edificios rosas como ventanas encendidas y el logo de la banda" },
  "images/explosions-in-the-sky/print-03.jpg": { en: "A stack of poster copies on cardboard", pt: "Pilha de cópias do pôster sobre papelão", es: "Una pila de copias del póster sobre cartón" },
  "images/explosions-in-the-sky/print-02.jpg": { en: "Print detail: the pink city, the band logo and the show dates", pt: "Detalhe da impressão: a cidade em rosa, o logo da banda e as datas do show", es: "Detalle de la impresión: la ciudad rosa, el logo de la banda y las fechas de los shows" },
};
