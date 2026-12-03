/**
 * CARDÁPIO DE JOGOS COOP - APP JAVASCRIPT
 * Navegação (Home/Menu/Wishlist/Como funciona), busca inteligente tolerante a typos,
 * filtro Sabor (gêneros), complexidade 5 níveis, estrutura de sessão,
 * modos de visualização (grandes/grade/pequenos/lista), carrossel, lightbox e WhatsApp.
 */

document.addEventListener("DOMContentLoaded", () => {
  const gamesGrid = document.getElementById("games-grid");
  const controlsBar = document.getElementById("controls-bar");
  const infoSection = document.getElementById("info-section");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const flavorSelect = document.getElementById("flavor-select");
  const complexitySelect = document.getElementById("complexity-select");
  const sessionSelect = document.getElementById("session-select");
  const sortSelect = document.getElementById("sort-select");
  const statusCounter = document.getElementById("status-counter");
  const liveAnnouncer = document.getElementById("live-announcer");
  const viewButtons = document.querySelectorAll(".view-btn");

  // Navegação
  const homeBtn = document.getElementById("home-btn");
  const wishlistNavBtn = document.getElementById("wishlist-nav-btn");
  const wishlistNavCount = document.getElementById("wishlist-nav-count");
  const infoNavBtn = document.getElementById("info-nav-btn");
  const siteMenuBtn = document.getElementById("site-menu-btn");
  const siteMenuPanel = document.getElementById("site-menu-panel");
  const menuResetFiltersBtn = document.getElementById("menu-reset-filters-btn");
  const wishlistModeBar = document.getElementById("wishlist-mode-bar");
  const backToMenuBtn = document.getElementById("back-to-menu-btn");
  const infoBackToMenuBtn = document.getElementById("info-back-to-menu-btn");
  const pageTitle = document.getElementById("page-title");
  const pageSubtitle = document.getElementById("page-subtitle");

  // Contadores de filtros
  const countAllEl = document.getElementById("count-all");
  const count2pEl = document.getElementById("count-2p");
  const count3pEl = document.getElementById("count-3p");
  const count4pEl = document.getElementById("count-4p");

  // Status da sexta
  const fridayCard = document.getElementById("friday-status-card");
  const fridayIcon = document.getElementById("friday-status-icon");
  const fridayTitle = document.getElementById("friday-status-title");
  const fridayDesc = document.getElementById("friday-status-desc");
  const fridayAddress = document.getElementById("friday-address");
  const fridayInstruction = document.getElementById("friday-instruction");

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCloseBtn = document.getElementById("lightbox-close-btn");
  const lightboxPrevBtn = document.getElementById("lightbox-prev-btn");
  const lightboxNextBtn = document.getElementById("lightbox-next-btn");

  const SUBTITLES = {
    menu: "Noite de jogos na minha casa de sexta-feira à noite. Acesse o cardápio e faça seu pedido.",
    wishlist: "Jogos que ainda não estão na biblioteca. Escolha um e peça delivery no grupo.",
    info: "Formato, horários, casa, uso do site, complexidade e estrutura de sessão."
  };

  const PAGE_HEADINGS = {
    menu: "CARDÁPIO DE JOGOS",
    wishlist: "WISHLIST",
    info: "COMO FUNCIONA"
  };

  const PAGE_TITLES = {
    menu: "CARDÁPIO DE JOGOS | Sextas em casa",
    wishlist: "WISHLIST | Cardápio de Jogos",
    info: "COMO FUNCIONA | Cardápio de Jogos"
  };

  const HASH_TO_MODE = {
    "#cardapio": "menu",
    "#wishlist": "wishlist",
    "#como-funciona": "info"
  };

  const MODE_TO_HASH = {
    menu: "#cardapio",
    wishlist: "#wishlist",
    info: "#como-funciona"
  };

  // 5 níveis padronizados: Casual -> Tranquilo -> Moderado -> Difícil -> Implacável
  const COMPLEXITY_RANK = {
    casual: 1,
    tranquilo: 2,
    moderado: 3,
    dificil: 4,
    implacavel: 5
  };

  const COMPLEXITY_LABELS = {
    all: "Todas",
    casual: "Casual",
    tranquilo: "Tranquilo",
    moderado: "Moderado",
    dificil: "Difícil",
    implacavel: "Implacável"
  };

  const SESSION_LABELS = {
    all: "Todas",
    "partida-avulsa": "Partida avulsa",
    "runs-roguelite": "Runs / Roguelite",
    "campanha-curta": "Campanha curta",
    "campanha-longa": "Campanha longa"
  };

  const FILTER_LABELS = {
    all: "Todos",
    "2p": "Até 2 jogadores",
    "3p": "3+ jogadores",
    "4p": "4 jogadores"
  };

  const VIEW_LABELS = {
    large: "Ícones grandes",
    grid: "Grade padrão",
    compact: "Ícones pequenos",
    list: "Lista"
  };

  // =========================================================================
  // MOTOR DE TAGS E BUSCA INTELIGENTE (SINÔNIMOS + ABREVIAÇÕES + FUZZY TYPOS)
  // =========================================================================
  const TAG_SYNONYM_GROUPS = [
    ["roguelike", "roguelite", "rogue", "run", "runs", "procedural", "masmorra", "dungeon", "dungeon crawler"],
    ["beat em up", "beatemup", "brawler", "briga de rua", "porradaria", "hack and slash", "hack n slash", "hacknslash"],
    ["rpg", "roleplay", "tatico", "turnos", "tatico em turnos", "estrategia", "estrategico"],
    ["plataforma", "platformer", "parkour", "pulo", "pular", "precisao", "escalada"],
    ["puzzle", "quebra cabeca", "quebracabeca", "enigma", "logica", "raciocinio"],
    ["party", "festa", "galera", "zoeira", "caos", "versus", "competitivo", "pvp", "batalha"],
    ["tiro", "shooter", "bullet hell", "bullethell", "run and gun", "fps", "primeira pessoa", "arma", "pistoleiro"],
    ["luta", "luta 2d", "fighting", "combate", "porrada", "arena", "arcade"],
    ["gestao", "microgestao", "gerenciamento", "simulacao", "fazenda", "culinaria", "cozinha", "restaurante", "overcooked"],
    ["terror", "horror", "medo", "susto", "sombrio", "suspense"],
    ["corrida", "racing", "carro", "pista", "velocidade"],
    ["esporte", "volei", "volleyball", "bola"],
    ["furtividade", "stealth", "esconder", "espiao", "disfarce"],
    ["fisica", "ragdoll", "fisica ragdoll", "comedia", "engracado", "humor", "ganso"],
    ["acao", "acao 2d", "acao 3d", "action", "survivors", "horda", "hordas"],
    ["aventura", "adventure", "exploracao", "historia", "narrativa"],
    ["casual", "facil", "simples", "iniciante", "leve", "de boa", "relax", "tranquilo"],
    ["moderado", "medio", "normal", "intermediario"],
    ["dificil", "hard", "tecnico", "pesado", "complexo"],
    ["implacavel", "rage", "rage game", "insano", "impossivel", "desafiador", "extremo", "brutal"],
    ["partida avulsa", "sessao unica", "avulsa", "rapido", "curto", "rodada"],
    ["campanha curta", "campanha", "capitulo", "linear"],
    ["campanha longa", "longa", "compromisso"],
    ["coop", "co op", "cooperativo", "local", "sofa", "couch", "tela dividida", "split screen", "splitscreen"],
    ["bg3", "baldurs", "baldurs gate", "baldurs gate 3", "baldur"],
    ["dos2", "divinity", "divinity original sin 2"],
    ["itt", "it takes two"],
    ["uch", "ultimate chicken horse", "galinha", "cavalo"],
    ["etg", "enter the gungeon", "gungeon"],
    ["wol", "wizard of legend", "mago", "magia", "feitico"],
    ["cotl", "cult of the lamb", "cordeiro", "culto"],
    ["sdv", "stardew", "stardew valley"],
    ["ugg", "untitled goose game", "ganso"],
    ["bbt", "battleblock", "battleblock theater"],
    ["hips", "hidden in plain sight"],
    ["pinguim", "pinguins", "bread fred", "bread and fred"]
  ];

  const ALIAS_LOOKUP = new Map();
  TAG_SYNONYM_GROUPS.forEach(group => {
    const normGroup = group.map(normalizeKey).filter(Boolean);
    normGroup.forEach(term => {
      if (!ALIAS_LOOKUP.has(term)) ALIAS_LOOKUP.set(term, new Set());
      const bucket = ALIAS_LOOKUP.get(term);
      normGroup.forEach(other => bucket.add(other));
    });
  });

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function normalizeKey(value) {
    return normalizeText(value)
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function slugify(value) {
    return normalizeKey(value).replace(/\s+/g, "-");
  }

  function escapeHTML(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function canonicalComplexity(raw) {
    const slug = slugify(raw);
    if (slug === "casual") return "casual";
    if (slug === "tranquilo" || slug === "facil" || slug === "baixo") return "tranquilo";
    if (slug === "moderado" || slug === "medio") return "moderado";
    if (slug === "dificil" || slug === "alto") return "dificil";
    if (slug === "implacavel" || slug === "desafiador") return "implacavel";
    return "moderado";
  }

  function canonicalSession(raw) {
    const slug = slugify(raw);
    if (slug.includes("avulsa") || slug.includes("unica")) return "partida-avulsa";
    if (slug.includes("run") || slug.includes("rogue")) return "runs-roguelite";
    if (slug.includes("longa")) return "campanha-longa";
    if (slug.includes("curta")) return "campanha-curta";
    return "partida-avulsa";
  }

  function formatGenreLabel(raw) {
    const text = String(raw || "").trim();
    if (!text) return "";
    if (/^(rpg|fps|2d|3d)$/i.test(text)) return text.toUpperCase();
    return text
      .toLowerCase()
      .replace(/(^|\s)(\S)/g, (_, sp, ch) => sp + ch.toUpperCase())
      .replace(/\b(De|Em|E|Da|Do|P\/|And)\b/g, m => m.toLowerCase())
      .replace(/\b3d\b/i, "3D")
      .replace(/\b2d\b/i, "2D")
      .replace(/\bRpg\b/g, "RPG");
  }

  function parseMinutes(tempoStr) {
    const text = String(tempoStr || "").toLowerCase();
    const hourMatch = text.match(/(\d+)\s*h(?:\s*(\d+))?/);
    if (hourMatch) {
      const h = parseInt(hourMatch[1], 10);
      const m = hourMatch[2] ? parseInt(hourMatch[2], 10) : 0;
      return h * 60 + m;
    }
    const minMatch = text.match(/(\d+)/);
    return minMatch ? parseInt(minMatch[1], 10) : 999;
  }

  // Distância Damerau-Levenshtein (tolera trocas de letras, omissões, extras e substituições)
  function damerauLevenshtein(a, b, maxDist) {
    const alen = a.length;
    const blen = b.length;
    if (Math.abs(alen - blen) > maxDist) return maxDist + 1;
    if (a === b) return 0;

    const d = Array.from({ length: alen + 1 }, () => new Array(blen + 1).fill(0));
    for (let i = 0; i <= alen; i++) d[i][0] = i;
    for (let j = 0; j <= blen; j++) d[0][j] = j;

    for (let i = 1; i <= alen; i++) {
      let rowMin = Infinity;
      for (let j = 1; j <= blen; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let val = Math.min(
          d[i - 1][j] + 1,
          d[i][j - 1] + 1,
          d[i - 1][j - 1] + cost
        );
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          val = Math.min(val, d[i - 2][j - 2] + 1);
        }
        d[i][j] = val;
        if (val < rowMin) rowMin = val;
      }
      if (rowMin > maxDist) return maxDist + 1;
    }
    return d[alen][blen];
  }

  function maxTypoDistance(len) {
    if (len <= 3) return 0;
    if (len <= 5) return 1;
    return 2;
  }

  // Pré-indexação inteligente de cada jogo para busca instantânea
  const searchIndexCache = new WeakMap();

  function getGameSearchIndex(game) {
    if (searchIndexCache.has(game)) return searchIndexCache.get(game);

    const titleNorm = normalizeKey(game.title);
    const compSlug = canonicalComplexity(game.complexity);
    const sessSlug = canonicalSession(game.sessao);
    const genresNorm = (game.genero || []).map(normalizeKey);

    const rawPhrases = [
      titleNorm,
      normalizeKey(game.synopsis),
      normalizeKey(game.coop),
      normalizeKey(game.complexity),
      compSlug,
      normalizeKey(game.sessao),
      sessSlug.replace(/-/g, " "),
      normalizeKey(game.tempo),
      `${game.max} jogadores`,
      `${game.min} jogadores`,
      ...genresNorm
    ].filter(Boolean);

    const fullText = rawPhrases.join(" ");
    const tokenSet = new Set();
    const expandedSet = new Set();

    // Quebra em tokens e expande sinônimos
    rawPhrases.forEach(phrase => {
      if (ALIAS_LOOKUP.has(phrase)) {
        ALIAS_LOOKUP.get(phrase).forEach(alias => expandedSet.add(alias));
      }
      const words = phrase.split(" ").filter(Boolean);
      words.forEach(w => {
        tokenSet.add(w);
        if (ALIAS_LOOKUP.has(w)) {
          ALIAS_LOOKUP.get(w).forEach(alias => expandedSet.add(alias));
        }
      });
      // Bigramas para frases como "beat em up", "bullet hell", "tela dividida"
      for (let i = 0; i < words.length - 1; i++) {
        const bi = `${words[i]} ${words[i + 1]}`;
        if (ALIAS_LOOKUP.has(bi)) {
          ALIAS_LOOKUP.get(bi).forEach(alias => expandedSet.add(alias));
        }
      }
    });

    // Adiciona também palavras individuais dos sinônimos expandidos
    const expandedWords = new Set();
    expandedSet.forEach(phrase => {
      phrase.split(" ").forEach(w => {
        if (w.length >= 2) expandedWords.add(w);
      });
    });

    const entry = {
      titleNorm,
      titleTokens: titleNorm.split(" ").filter(Boolean),
      genresNorm,
      fullText,
      tokens: Array.from(tokenSet),
      expandedPhrases: Array.from(expandedSet),
      expandedWords: Array.from(expandedWords)
    };

    searchIndexCache.set(game, entry);
    return entry;
  }

  function scoreGameAgainstQuery(game, rawQuery) {
    const queryNorm = normalizeKey(rawQuery);
    if (!queryNorm) return 1;

    const idx = getGameSearchIndex(game);

    // 1. Match direto no título inteiro ou frase exata
    if (idx.titleNorm === queryNorm) return 120;
    if (idx.titleNorm.includes(queryNorm)) return 95;

    // 2. Match de frase inteira via sinônimos (ex: "briga de rua", "bg3", "overcooked")
    const queryAliases = ALIAS_LOOKUP.get(queryNorm);
    if (queryAliases) {
      for (const alias of queryAliases) {
        if (idx.titleNorm.includes(alias)) return 90;
        if (idx.fullText.includes(alias) || idx.expandedPhrases.includes(alias)) return 75;
      }
    }

    if (idx.fullText.includes(queryNorm)) return 70;

    // 3. Match por tokens (todos os tokens da busca precisam casar via exato, prefixo, sinônimo ou fuzzy)
    const queryTokens = queryNorm.split(" ").filter(Boolean);
    let totalScore = 0;

    for (const qt of queryTokens) {
      let bestTokenScore = 0;

      // 3a. Título exato/prefixo
      for (const tt of idx.titleTokens) {
        if (tt === qt) bestTokenScore = Math.max(bestTokenScore, 40);
        else if (tt.startsWith(qt) && qt.length >= 2) bestTokenScore = Math.max(bestTokenScore, 34);
      }

      // 3b. Tokens diretos do jogo
      if (bestTokenScore < 34) {
        for (const t of idx.tokens) {
          if (t === qt) {
            bestTokenScore = Math.max(bestTokenScore, 30);
            break;
          }
          if (qt.length >= 3 && t.startsWith(qt)) {
            bestTokenScore = Math.max(bestTokenScore, 25);
          } else if (qt.length >= 4 && t.includes(qt)) {
            bestTokenScore = Math.max(bestTokenScore, 20);
          }
        }
      }

      // 3c. Sinônimos expandidos do token da busca ou do jogo
      if (bestTokenScore < 25) {
        const tokenAliases = ALIAS_LOOKUP.get(qt);
        if (tokenAliases) {
          for (const alias of tokenAliases) {
            if (idx.fullText.includes(alias) || idx.expandedPhrases.includes(alias)) {
              bestTokenScore = Math.max(bestTokenScore, 24);
              break;
            }
          }
        }
        if (bestTokenScore < 24) {
          for (const ew of idx.expandedWords) {
            if (ew === qt || (qt.length >= 3 && ew.startsWith(qt))) {
              bestTokenScore = Math.max(bestTokenScore, 22);
              break;
            }
          }
        }
      }

      // 3d. Fuzzy matching tolerante a typos (Damerau-Levenshtein)
      if (bestTokenScore === 0) {
        const limit = maxTypoDistance(qt.length);
        if (limit > 0) {
          // Testa contra tokens do jogo e palavras de sinônimos
          let minDist = limit + 1;
          for (const t of idx.tokens) {
            const dist = damerauLevenshtein(qt, t, limit);
            if (dist < minDist) {
              minDist = dist;
              if (minDist === 1) break;
            }
          }
          if (minDist > limit) {
            for (const ew of idx.expandedWords) {
              const dist = damerauLevenshtein(qt, ew, limit);
              if (dist < minDist) {
                minDist = dist;
                if (minDist === 1) break;
              }
            }
          }
          // Também tolera typos na chave do próprio dicionário de sinônimos
          if (minDist > limit) {
            for (const [aliasKey, aliasSet] of ALIAS_LOOKUP.entries()) {
              if (aliasKey.includes(" ")) continue;
              const dist = damerauLevenshtein(qt, aliasKey, limit);
              if (dist <= limit) {
                for (const target of aliasSet) {
                  if (idx.fullText.includes(target) || idx.expandedPhrases.includes(target)) {
                    minDist = dist;
                    break;
                  }
                }
                if (minDist <= limit) break;
              }
            }
          }

          if (minDist <= limit) {
            bestTokenScore = minDist === 1 ? 16 : 11;
          }
        }
      }

      if (bestTokenScore === 0) {
        return 0; // Token não casou nem com fuzzy
      }
      totalScore += bestTokenScore;
    }

    return totalScore;
  }

  // Estado
  let viewMode = "menu"; // "menu" | "wishlist" | "info"
  let currentFilter = "all";
  let currentFlavor = "all";
  let currentComplexity = "all";
  let currentSession = "all";
  let currentSort = "default";
  let currentGridView = "grid"; // "large" | "grid" | "compact" | "list"
  let searchQuery = "";
  let renderedGames = [];

  try {
    const savedView = window.localStorage.getItem("cardapio_grid_view");
    if (savedView && VIEW_LABELS[savedView]) {
      currentGridView = savedView;
    }
  } catch {}

  let lightboxState = {
    gameTitle: "",
    screenshots: [],
    index: 0,
    triggerEl: null
  };

  function announce(message) {
    if (!liveAnnouncer) return;
    liveAnnouncer.textContent = "";
    window.requestAnimationFrame(() => {
      liveAnnouncer.textContent = message;
    });
  }

  function renderLevelBarsSVG(level) {
    const bars = [
      { x: 0, y: 7, h: 3, active: level >= 1 },
      { x: 3.8, y: 5.5, h: 4.5, active: level >= 2 },
      { x: 7.6, y: 4, h: 6, active: level >= 3 },
      { x: 11.4, y: 2, h: 8, active: level >= 4 },
      { x: 15.2, y: 0, h: 10, active: level >= 5 }
    ];
    const rects = bars
      .map(b => `<rect x="${b.x}" y="${b.y}" width="2.4" height="${b.h}" fill="currentColor"${b.active ? "" : ' opacity="0.22"'}/>`)
      .join("");
    return `<svg class="level-bars" width="18" height="10" viewBox="0 0 18 10" aria-hidden="true">${rects}</svg>`;
  }

  function getHeartIconSVG(size = 12) {
    return `
      <svg class="geo-icon" width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 13.7L2.6 8.6C1.4 7.4 1.4 5.4 2.6 4.2C3.8 3 5.7 3 6.9 4.2L8 5.3L9.1 4.2C10.3 3 12.2 3 13.4 4.2C14.6 5.4 14.6 7.4 13.4 8.6L8 13.7Z" stroke="currentColor" stroke-width="1.6"/>
      </svg>
    `;
  }

  function getStatusIconSVG(isAvailable) {
    if (isAvailable) {
      return `
        <svg class="geo-icon" width="15" height="15" viewBox="0 0 16 16" fill="none">
          <rect x="1.5" y="1.5" width="13" height="13" stroke="currentColor" stroke-width="1.6"/>
          <polyline points="4.5,8.2 7,10.7 11.5,5.5" stroke="currentColor" stroke-width="1.8" fill="none"/>
        </svg>
      `;
    }
    return `
      <svg class="geo-icon" width="15" height="15" viewBox="0 0 16 16" fill="none">
        <rect x="1.5" y="1.5" width="13" height="13" stroke="currentColor" stroke-width="1.6"/>
        <line x1="4.8" y1="4.8" x2="11.2" y2="11.2" stroke="currentColor" stroke-width="1.8"/>
        <line x1="11.2" y1="4.8" x2="4.8" y2="11.2" stroke="currentColor" stroke-width="1.8"/>
      </svg>
    `;
  }

  // 1. CONTADORES E POPULAR DROPDOWN "SABOR"
  function initNavCounts() {
    if (wishlistNavCount) wishlistNavCount.textContent = String(WISHLIST_DATA.length);
  }

  function populateFlavorOptions(baseList) {
    if (!flavorSelect) return;
    const counts = new Map();
    const labels = new Map();

    baseList.forEach(game => {
      const seenInGame = new Set();
      (game.genero || []).forEach(g => {
        const key = normalizeKey(g);
        if (!key || seenInGame.has(key)) return;
        seenInGame.add(key);
        counts.set(key, (counts.get(key) || 0) + 1);
        if (!labels.has(key)) labels.set(key, formatGenreLabel(g));
      });
    });

    const sortedKeys = Array.from(counts.keys()).sort((a, b) =>
      labels.get(a).localeCompare(labels.get(b), "pt-BR")
    );

    const optionsHTML = [
      `<option value="all">Sabor: Todos</option>`,
      ...sortedKeys.map(k => `<option value="${escapeHTML(k)}">Sabor: ${escapeHTML(labels.get(k))} (${counts.get(k)})</option>`)
    ].join("");

    flavorSelect.innerHTML = optionsHTML;
    if (currentFlavor !== "all" && !counts.has(currentFlavor)) {
      currentFlavor = "all";
    }
    flavorSelect.value = currentFlavor;
  }

  function updateFilterCounts(baseList) {
    const total = baseList.length;
    const count2p = baseList.filter(g => g.max === 2).length;
    const count3p = baseList.filter(g => g.max >= 3).length;
    const count4p = baseList.filter(g => g.max >= 4).length;

    if (countAllEl) countAllEl.textContent = String(total);
    if (count2pEl) count2pEl.textContent = String(count2p);
    if (count3pEl) count3pEl.textContent = String(count3p);
    if (count4pEl) count4pEl.textContent = String(count4p);
  }

  function updateNavButtons() {
    const navMap = [
      { el: homeBtn, mode: "menu" },
      { el: wishlistNavBtn, mode: "wishlist" },
      { el: infoNavBtn, mode: "info" }
    ];

    navMap.forEach(({ el, mode }) => {
      if (!el) return;
      const isActive = (viewMode === mode);
      el.classList.toggle("active", isActive);
      if (isActive) {
        el.setAttribute("aria-current", "page");
      } else {
        el.removeAttribute("aria-current");
      }
    });
  }

  // 2. STATUS DA SEXTA E LOCAL
  function initFridayStatus() {
    const isAvailable = Boolean(FRIDAY_CONFIG.disponivel);
    const timeText = FRIDAY_CONFIG.horario;

    if (fridayAddress && FRIDAY_CONFIG.endereco) {
      fridayAddress.textContent = FRIDAY_CONFIG.endereco;
    }
    if (fridayInstruction && FRIDAY_CONFIG.instrucao) {
      fridayInstruction.textContent = FRIDAY_CONFIG.instrucao;
    }

    if (!fridayCard || !fridayTitle || !fridayDesc) return;

    if (isAvailable) {
      fridayCard.className = "status-strip available";
      fridayTitle.textContent = "Disponível nesta sexta";
      fridayDesc.textContent = timeText;
    } else {
      fridayCard.className = "status-strip unavailable";
      fridayTitle.textContent = "Indisponível nesta sexta";
      fridayDesc.textContent = "Sem sessão esta semana.";
    }

    if (fridayIcon) {
      fridayIcon.innerHTML = getStatusIconSVG(isAvailable);
    }
  }

  // 3. MENU DROPDOWN E VISUALIZAÇÃO
  function setSiteMenuOpen(open) {
    if (!siteMenuBtn || !siteMenuPanel) return;
    siteMenuPanel.hidden = !open;
    siteMenuBtn.setAttribute("aria-expanded", String(open));
  }

  if (siteMenuBtn && siteMenuPanel) {
    siteMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setSiteMenuOpen(siteMenuPanel.hidden);
    });

    siteMenuPanel.querySelectorAll("[data-nav]").forEach(item => {
      item.addEventListener("click", () => {
        const target = item.dataset.nav;
        setSiteMenuOpen(false);
        if (target) setViewMode(target);
      });
    });

    if (menuResetFiltersBtn) {
      menuResetFiltersBtn.addEventListener("click", () => {
        setSiteMenuOpen(false);
        if (viewMode === "info") setViewMode("menu");
        resetAllFilters();
        announce("Filtros e busca limpos.");
      });
    }

    document.addEventListener("click", (e) => {
      if (!siteMenuPanel.hidden && !siteMenuPanel.contains(e.target) && !siteMenuBtn.contains(e.target)) {
        setSiteMenuOpen(false);
      }
    });
  }

  function applyGridView(nextView, { persist = true, announceChange = false } = {}) {
    if (!VIEW_LABELS[nextView]) return;
    currentGridView = nextView;
    if (gamesGrid) {
      gamesGrid.classList.remove("view-large", "view-grid", "view-compact", "view-list");
      gamesGrid.classList.add(`view-${currentGridView}`);
    }
    viewButtons.forEach(btn => {
      const isActive = btn.dataset.view === currentGridView;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    if (persist) {
      try {
        window.localStorage.setItem("cardapio_grid_view", currentGridView);
      } catch {}
    }
    if (announceChange) {
      announce(`Visualização alterada para ${VIEW_LABELS[currentGridView]}.`);
    }
  }

  viewButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      applyGridView(btn.dataset.view, { persist: true, announceChange: true });
    });
  });

  // 4. ALTERNÂNCIA DE SEÇÕES + HISTÓRICO
  function resetAllFilters({ silent = false } = {}) {
    currentFilter = "all";
    currentFlavor = "all";
    currentComplexity = "all";
    currentSession = "all";
    currentSort = "default";
    searchQuery = "";

    if (searchInput) searchInput.value = "";
    if (clearSearchBtn) clearSearchBtn.hidden = true;
    if (flavorSelect) flavorSelect.value = "all";
    if (complexitySelect) complexitySelect.value = "all";
    if (sessionSelect) sessionSelect.value = "all";
    if (sortSelect) sortSelect.value = "default";

    filterButtons.forEach(btn => {
      const isAll = btn.dataset.filter === "all";
      btn.classList.toggle("active", isAll);
      btn.setAttribute("aria-pressed", String(isAll));
    });

    if (!silent) {
      applyFilters();
    }
  }

  function setViewMode(nextMode, { updateHash = true, scrollTop = true } = {}) {
    const changed = viewMode !== nextMode;
    viewMode = nextMode;
    const isWishlist = (viewMode === "wishlist");
    const isInfo = (viewMode === "info");

    if (pageTitle) pageTitle.textContent = PAGE_HEADINGS[viewMode] || PAGE_HEADINGS.menu;
    if (pageSubtitle) pageSubtitle.textContent = SUBTITLES[viewMode] || SUBTITLES.menu;
    document.title = PAGE_TITLES[viewMode] || PAGE_TITLES.menu;

    if (controlsBar) controlsBar.hidden = isInfo;
    if (gamesGrid) gamesGrid.hidden = isInfo;
    if (infoSection) infoSection.hidden = !isInfo;
    if (wishlistModeBar) wishlistModeBar.hidden = !isWishlist;

    updateNavButtons();

    if (changed && !isInfo) {
      resetAllFilters({ silent: true });
    }

    if (!isInfo) {
      const baseList = isWishlist ? WISHLIST_DATA : GAMES_DATA;
      populateFlavorOptions(baseList);
      updateFilterCounts(baseList);
      applyFilters();
    }

    if (updateHash) {
      const targetHash = MODE_TO_HASH[viewMode];
      if (targetHash && window.location.hash !== targetHash) {
        try {
          window.history.pushState({ viewMode }, "", targetHash);
        } catch {
          window.location.hash = targetHash;
        }
      }
    }

    if (scrollTop && window.scrollY > 180) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }

    if (changed) {
      announce(`Seção ${PAGE_HEADINGS[viewMode]} exibida.`);
    }
  }

  if (homeBtn) {
    homeBtn.addEventListener("click", () => {
      setViewMode("menu", { updateHash: true, scrollTop: true });
      resetAllFilters();
    });
  }
  if (wishlistNavBtn) wishlistNavBtn.addEventListener("click", () => setViewMode("wishlist"));
  if (infoNavBtn) infoNavBtn.addEventListener("click", () => setViewMode("info"));
  if (backToMenuBtn) backToMenuBtn.addEventListener("click", () => setViewMode("menu"));
  if (infoBackToMenuBtn) infoBackToMenuBtn.addEventListener("click", () => setViewMode("menu"));

  window.addEventListener("hashchange", () => {
    const modeFromHash = HASH_TO_MODE[window.location.hash] || "menu";
    if (modeFromHash !== viewMode) {
      setViewMode(modeFromHash, { updateHash: false, scrollTop: true });
    }
  });

  // 5. FILTRAGEM, BUSCA INTELIGENTE E ORDENAÇÃO
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      currentFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  if (flavorSelect) {
    flavorSelect.addEventListener("change", (e) => {
      currentFlavor = e.target.value;
      applyFilters();
    });
  }

  if (complexitySelect) {
    complexitySelect.addEventListener("change", (e) => {
      currentComplexity = e.target.value;
      applyFilters();
    });
  }

  if (sessionSelect) {
    sessionSelect.addEventListener("change", (e) => {
      currentSession = e.target.value;
      applyFilters();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      currentSort = e.target.value;
      applyFilters();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      if (clearSearchBtn) clearSearchBtn.hidden = searchQuery.length === 0;
      applyFilters();
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && searchInput.value) {
        e.preventDefault();
        clearSearch();
      }
    });
  }

  function clearSearch() {
    searchQuery = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    if (clearSearchBtn) clearSearchBtn.hidden = true;
    applyFilters();
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", clearSearch);
  }

  function applyFilters() {
    const isWishlist = (viewMode === "wishlist");
    const baseList = isWishlist ? WISHLIST_DATA : GAMES_DATA;
    const hasSearch = searchQuery.length > 0;

    let scored = [];

    baseList.forEach(game => {
      if (currentFilter === "2p" && game.max !== 2) return;
      if (currentFilter === "3p" && game.max < 3) return;
      if (currentFilter === "4p" && game.max < 4) return;

      if (currentFlavor !== "all") {
        const gameFlavors = (game.genero || []).map(normalizeKey);
        if (!gameFlavors.includes(currentFlavor)) return;
      }

      if (currentComplexity !== "all") {
        if (canonicalComplexity(game.complexity) !== currentComplexity) return;
      }

      if (currentSession !== "all") {
        if (canonicalSession(game.sessao) !== currentSession) return;
      }

      let relevance = 1;
      if (hasSearch) {
        relevance = scoreGameAgainstQuery(game, searchQuery);
        if (relevance <= 0) return;
      }

      scored.push({ game, relevance });
    });

    if (currentSort === "alpha") {
      scored.sort((a, b) => a.game.title.localeCompare(b.game.title, "pt-BR"));
    } else if (currentSort === "fastest") {
      scored.sort((a, b) => {
        const diff = parseMinutes(a.game.tempo) - parseMinutes(b.game.tempo);
        return diff !== 0 ? diff : a.game.title.localeCompare(b.game.title, "pt-BR");
      });
    } else if (currentSort === "simplest") {
      scored.sort((a, b) => {
        const rankA = COMPLEXITY_RANK[canonicalComplexity(a.game.complexity)] || 9;
        const rankB = COMPLEXITY_RANK[canonicalComplexity(b.game.complexity)] || 9;
        if (rankA !== rankB) return rankA - rankB;
        return a.game.title.localeCompare(b.game.title, "pt-BR");
      });
    } else if (hasSearch) {
      scored.sort((a, b) => b.relevance - a.relevance);
    }

    const filtered = scored.map(item => item.game);
    renderedGames = filtered;
    renderGrid(filtered, isWishlist);
    updateCounter(filtered.length, baseList.length, isWishlist);
  }

  function updateCounter(visible, total, isWishlist) {
    if (!statusCounter) return;
    statusCounter.textContent = isWishlist
      ? `${visible} de ${total} na wishlist`
      : `${visible} de ${total} jogos`;
  }

  function buildEmptyDiagnosis() {
    const parts = [];
    if (searchQuery) parts.push(`busca "${escapeHTML(searchQuery)}"`);
    if (currentFilter !== "all") parts.push(`filtro ${FILTER_LABELS[currentFilter]}`);
    if (currentFlavor !== "all") parts.push(`sabor ${escapeHTML(formatGenreLabel(currentFlavor))}`);
    if (currentComplexity !== "all") parts.push(`complexidade ${COMPLEXITY_LABELS[currentComplexity]}`);
    if (currentSession !== "all") parts.push(`sessão ${SESSION_LABELS[currentSession]}`);

    if (parts.length === 0) {
      return "Nenhum jogo cadastrado nesta seção.";
    }
    return `Nenhum resultado para ${parts.join(" + ")}.`;
  }

  // 6. RENDERIZAÇÃO DOS CARTÕES
  function renderGrid(games, isWishlist) {
    if (!gamesGrid) return;

    if (games.length === 0) {
      gamesGrid.innerHTML = `
        <div class="empty-state" role="status">
          <div class="empty-title">Nenhum jogo encontrado</div>
          <p class="empty-desc">${buildEmptyDiagnosis()}</p>
          <button type="button" id="empty-reset-btn" class="empty-reset-btn">Limpar busca e filtros</button>
        </div>
      `;
      const resetBtn = document.getElementById("empty-reset-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          resetAllFilters();
          if (searchInput) searchInput.focus();
          announce("Busca e filtros limpos.");
        });
      }
      return;
    }

    gamesGrid.innerHTML = games.map((game, index) => createGameCardHTML(game, index, isWishlist)).join("");
    setupCarousels();
    setupGenreButtons();
    setupCopyButtons();
  }

  function createGameCardHTML(game, index, isWishlist) {
    const safeTitle = escapeHTML(game.title);
    const safeCoop = escapeHTML(game.coop.toLowerCase().replace(/^./, c => c.toUpperCase()));
    const safeSynopsis = escapeHTML(game.synopsis);
    const safeTime = escapeHTML(game.tempo);
    const sessSlug = canonicalSession(game.sessao);
    const safeSession = escapeHTML(SESSION_LABELS[sessSlug] || game.sessao || "Partida avulsa");
    const totalSlides = game.screenshots.length;

    const slidesHTML = game.screenshots.map((url, i) => {
      const altText = i === 0
        ? `Capa de ${safeTitle}`
        : `Captura de tela ${i} de ${safeTitle}`;
      return `
        <div class="carousel-slide">
          <button
            type="button"
            class="carousel-image-btn"
            data-game-index="${index}"
            data-slide-index="${i}"
            aria-label="Ampliar imagem ${i + 1} de ${totalSlides} de ${safeTitle}"
          >
            <img
              src="${escapeHTML(url)}"
              alt="${altText}"
              class="carousel-image"
              loading="lazy"
              data-fallback-title="${safeTitle}"
            />
          </button>
        </div>
      `;
    }).join("");

    const dotsHTML = game.screenshots.map((_, i) => `
      <button
        type="button"
        class="carousel-dot ${i === 0 ? "active" : ""}"
        data-index="${i}"
        aria-label="Ir para imagem ${i + 1} de ${totalSlides} de ${safeTitle}"
        ${i === 0 ? 'aria-current="true"' : ""}
      ></button>
    `).join("");

    const genresHTML = game.genero.map(gen => {
      const displayGen = escapeHTML(formatGenreLabel(gen));
      const keyGen = normalizeKey(gen);
      const isSelected = currentFlavor !== "all" && currentFlavor === keyGen;
      return `
        <button
          type="button"
          class="genre-tag ${isSelected ? "active" : ""}"
          data-genre-key="${escapeHTML(keyGen)}"
          data-genre-label="${displayGen}"
          aria-pressed="${isSelected}"
          title="Filtrar por sabor ${displayGen}"
        >${displayGen}</button>
      `;
    }).join("");

    const playersLabel = (game.min === game.max)
      ? `${game.max} jogadores`
      : `${game.min}–${game.max} jogadores`;

    const compSlug = canonicalComplexity(game.complexity);
    const compClass = `comp-${compSlug}`;
    const compRank = COMPLEXITY_RANK[compSlug] || 3;
    const compLabel = escapeHTML(COMPLEXITY_LABELS[compSlug] || game.complexity);

    const copyLabel = isWishlist ? "Peça delivery" : "Fazer o pedido";

    return `
      <article class="game-card ${isWishlist ? "is-wishlist" : ""}" data-id="${escapeHTML(game.id)}">
        <div class="carousel" id="carousel-${index}" role="region" aria-roledescription="carrossel" aria-label="Galeria de ${safeTitle}">
          <div class="carousel-track" style="transform: translateX(0%);">
            ${slidesHTML}
          </div>
          ${totalSlides > 1 ? `
            <span class="carousel-counter" aria-hidden="true">1 / ${totalSlides}</span>
            <button class="carousel-btn prev" type="button" aria-label="Imagem anterior de ${safeTitle}"><span aria-hidden="true">&#10094;</span></button>
            <button class="carousel-btn next" type="button" aria-label="Próxima imagem de ${safeTitle}"><span aria-hidden="true">&#10095;</span></button>
            <div class="carousel-dots">${dotsHTML}</div>
          ` : ""}
        </div>

        <div class="game-info">
          <div class="game-meta-pills">
            ${isWishlist ? `<span class="meta-pill wishlist-pill">${getHeartIconSVG(12)}Wishlist</span>` : ""}
            <span class="meta-pill">${playersLabel}</span>
            <span class="meta-pill ${compClass}">${renderLevelBarsSVG(compRank)}${compLabel}</span>
            <span class="meta-pill session-pill">${safeSession}</span>
            <span class="meta-pill">${safeTime}</span>
          </div>

          <h2 class="game-title">${safeTitle}</h2>
          <div class="game-mode">${safeCoop}</div>

          <p class="game-synopsis">${safeSynopsis}</p>

          <div class="game-genres" aria-label="Sabores de ${safeTitle}">
            ${genresHTML}
          </div>

          <div class="card-actions">
            <button
              class="copy-btn"
              type="button"
              data-game-index="${index}"
              data-wishlist="${isWishlist}"
              data-default-label="${copyLabel}"
            >
              <span>${copyLabel}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // 7. CARROSSEL (TECLADO, CLIQUE, TOQUE, FALLBACK E LIGHTBOX)
  function setupCarousels() {
    const carousels = document.querySelectorAll(".carousel");

    carousels.forEach(carousel => {
      const track = carousel.querySelector(".carousel-track");
      const slides = carousel.querySelectorAll(".carousel-slide");
      const prevBtn = carousel.querySelector(".carousel-btn.prev");
      const nextBtn = carousel.querySelector(".carousel-btn.next");
      const dots = carousel.querySelectorAll(".carousel-dot");
      const counterEl = carousel.querySelector(".carousel-counter");

      carousel.querySelectorAll(".carousel-image").forEach(img => {
        img.addEventListener("error", () => {
          const title = img.dataset.fallbackTitle || "Jogo";
          const fallback = document.createElement("div");
          fallback.className = "carousel-fallback";
          fallback.innerHTML = `<strong>${escapeHTML(title)}</strong><span>Imagem indisponível</span>`;
          img.replaceWith(fallback);
        }, { once: true });
      });

      carousel.querySelectorAll(".carousel-image-btn").forEach(imgBtn => {
        imgBtn.addEventListener("click", () => {
          const gIdx = parseInt(imgBtn.dataset.gameIndex, 10);
          const sIdx = parseInt(imgBtn.dataset.slideIndex, 10);
          const game = renderedGames[gIdx];
          if (game) {
            openLightbox(game.title, game.screenshots, sIdx, imgBtn);
          }
        });
      });

      if (slides.length <= 1) return;

      let currentIndex = 0;
      const totalSlides = slides.length;

      function updateSlide(newIndex) {
        currentIndex = (newIndex + totalSlides) % totalSlides;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        if (counterEl) {
          counterEl.textContent = `${currentIndex + 1} / ${totalSlides}`;
        }
        dots.forEach((dot, idx) => {
          const active = idx === currentIndex;
          dot.classList.toggle("active", active);
          if (active) dot.setAttribute("aria-current", "true");
          else dot.removeAttribute("aria-current");
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          updateSlide(currentIndex + 1);
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          updateSlide(currentIndex - 1);
        });
      }

      dots.forEach((dot, idx) => {
        dot.addEventListener("click", (e) => {
          e.stopPropagation();
          updateSlide(idx);
        });
      });

      carousel.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          updateSlide(currentIndex + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          updateSlide(currentIndex - 1);
        }
      });

      let touchStartX = 0;
      let touchEndX = 0;

      carousel.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      carousel.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const threshold = 40;
        if (touchEndX < touchStartX - threshold) {
          updateSlide(currentIndex + 1);
        } else if (touchEndX > touchStartX + threshold) {
          updateSlide(currentIndex - 1);
        }
      }, { passive: true });
    });
  }

  // 8. SABORES (GÊNEROS) CLICÁVEIS SINCRONIZADOS COM O FILTRO "SABOR"
  function setupGenreButtons() {
    document.querySelectorAll(".genre-tag").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.genreKey || "";
        const label = btn.dataset.genreLabel || key;
        const alreadyActive = currentFlavor === key;
        currentFlavor = alreadyActive ? "all" : key;

        if (flavorSelect) flavorSelect.value = currentFlavor;
        applyFilters();
        announce(alreadyActive ? "Filtro de sabor removido." : `Filtrando por sabor ${label}.`);
      });
    });
  }

  // 9. COPIAR PEDIDO PARA WHATSAPP
  function setupCopyButtons() {
    document.querySelectorAll(".copy-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const gameIdx = parseInt(btn.dataset.gameIndex, 10);
        const game = renderedGames[gameIdx];
        if (!game) return;

        const isWishlist = (btn.dataset.wishlist === "true");
        const defaultLabel = btn.dataset.defaultLabel || (isWishlist ? "Peça delivery" : "Fazer o pedido");
        const playersLabel = (game.min === game.max)
          ? `${game.max} jogadores`
          : `${game.min}–${game.max} jogadores`;
        const compLabel = COMPLEXITY_LABELS[canonicalComplexity(game.complexity)] || game.complexity;
        const sessLabel = SESSION_LABELS[canonicalSession(game.sessao)] || game.sessao || "";

        const prefix = isWishlist ? "Pedido de delivery (Wishlist)" : "Pedido para sexta";
        const metaLine = [playersLabel, compLabel, sessLabel, game.tempo].filter(Boolean).join(" | ");
        const textToCopy = `${prefix}: *${game.title}*\n${metaLine}\n${game.synopsis}`;

        function showFeedback(ok) {
          if (btn._copyTimer) clearTimeout(btn._copyTimer);
          btn.classList.remove("copied", "copy-error");

          if (ok) {
            btn.innerHTML = `<span>Copiado para o WhatsApp</span>`;
            btn.classList.add("copied");
            announce(`Pedido de ${game.title} copiado para o WhatsApp.`);
          } else {
            btn.innerHTML = `<span>Falha ao copiar</span>`;
            btn.classList.add("copy-error");
            announce("Não foi possível copiar automaticamente. Tente novamente.");
          }

          btn._copyTimer = setTimeout(() => {
            btn.innerHTML = `<span>${escapeHTML(defaultLabel)}</span>`;
            btn.classList.remove("copied", "copy-error");
            btn._copyTimer = null;
          }, 1800);
        }

        function fallbackCopy() {
          try {
            const textarea = document.createElement("textarea");
            textarea.value = textToCopy;
            textarea.setAttribute("readonly", "");
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            const success = document.execCommand("copy");
            document.body.removeChild(textarea);
            showFeedback(Boolean(success));
          } catch {
            showFeedback(false);
          }
        }

        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(textToCopy)
            .then(() => showFeedback(true))
            .catch(fallbackCopy);
        } else {
          fallbackCopy();
        }
      });
    });
  }

  // 10. LIGHTBOX ACESSÍVEL
  function renderLightboxSlide() {
    const { gameTitle, screenshots, index } = lightboxState;
    const total = screenshots.length;
    const src = screenshots[index];
    const altText = index === 0
      ? `Capa de ${gameTitle}`
      : `Captura de tela ${index} de ${gameTitle}`;

    if (lightboxImg) {
      lightboxImg.src = src;
      lightboxImg.alt = altText;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = `${gameTitle} (${index + 1} / ${total})`;
    }
  }

  function openLightbox(gameTitle, screenshots, startIndex, triggerEl) {
    if (!lightbox || !screenshots || screenshots.length === 0) return;

    lightboxState = {
      gameTitle,
      screenshots,
      index: startIndex || 0,
      triggerEl: triggerEl || null
    };

    renderLightboxSlide();
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");

    if (lightboxPrevBtn) lightboxPrevBtn.hidden = screenshots.length <= 1;
    if (lightboxNextBtn) lightboxNextBtn.hidden = screenshots.length <= 1;

    if (lightboxCloseBtn) lightboxCloseBtn.focus();
    announce(`Imagem ampliada de ${gameTitle}, ${lightboxState.index + 1} de ${screenshots.length}.`);
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lightboxImg) lightboxImg.src = "";

    const returnEl = lightboxState.triggerEl;
    lightboxState.triggerEl = null;
    if (returnEl && typeof returnEl.focus === "function") {
      returnEl.focus();
    }
  }

  function stepLightbox(delta) {
    const total = lightboxState.screenshots.length;
    if (total <= 1) return;
    lightboxState.index = (lightboxState.index + delta + total) % total;
    renderLightboxSlide();
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target && e.target.dataset && e.target.dataset.closeLightbox === "true") {
        closeLightbox();
      }
    });
  }
  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener("click", () => stepLightbox(-1));
  if (lightboxNextBtn) lightboxNextBtn.addEventListener("click", () => stepLightbox(1));

  // 11. ATALHOS DE TECLADO GLOBAIS
  document.addEventListener("keydown", (e) => {
    const lightboxOpen = lightbox && !lightbox.hidden;

    if (lightboxOpen) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === "Tab") {
        const focusables = [lightboxCloseBtn, lightboxPrevBtn, lightboxNextBtn].filter(el => el && !el.hidden);
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }

    if (e.key === "Escape" && siteMenuPanel && !siteMenuPanel.hidden) {
      setSiteMenuOpen(false);
      if (siteMenuBtn) siteMenuBtn.focus();
      return;
    }

    const activeTag = document.activeElement ? document.activeElement.tagName : "";
    const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";

    if (e.key === "/" && !isTyping && viewMode !== "info" && searchInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });

  // INICIALIZAÇÃO
  initNavCounts();
  initFridayStatus();
  applyGridView(currentGridView, { persist: false, announceChange: false });

  const initialMode = HASH_TO_MODE[window.location.hash] || "menu";
  setViewMode(initialMode, { updateHash: false, scrollTop: false });
});
