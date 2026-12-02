/**
 * CARDÁPIO DE JOGOS COOP - APP JAVASCRIPT
 * Navegação separada Cardápio vs Wishlist, filtros de jogadores, busca, carrossel e status da sexta.
 */

document.addEventListener("DOMContentLoaded", () => {
  const gamesGrid = document.getElementById("games-grid");
  const controlsBar = document.getElementById("controls-bar");
  const infoSection = document.getElementById("info-section");
  const searchInput = document.getElementById("search-input");
  const filtersList = document.getElementById("filters-list");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const statusCounter = document.getElementById("status-counter");

  // Elementos de Navegação Dedicada (Cardápio / Wishlist / Como Funciona)
  const menuNavBtn = document.getElementById("menu-nav-btn");
  const menuNavCount = document.getElementById("menu-nav-count");
  const wishlistNavBtn = document.getElementById("wishlist-nav-btn");
  const wishlistNavCount = document.getElementById("wishlist-nav-count");
  const infoNavBtn = document.getElementById("info-nav-btn");
  const wishlistModeBar = document.getElementById("wishlist-mode-bar");
  const backToMenuBtn = document.getElementById("back-to-menu-btn");
  const infoBackToMenuBtn = document.getElementById("info-back-to-menu-btn");
  const pageTitle = document.getElementById("page-title");
  const pageSubtitle = document.getElementById("page-subtitle");

  // Contadores Dinâmicos
  const countAllEl = document.getElementById("count-all");
  const count2pEl = document.getElementById("count-2p");
  const count4pEl = document.getElementById("count-4p");

  // Elementos do Status da Sexta + Local
  const fridayCard = document.getElementById("friday-status-card");
  const fridayTitle = document.getElementById("friday-status-title");
  const fridayDesc = document.getElementById("friday-status-desc");
  const fridayAddress = document.getElementById("friday-address");
  const fridayInstruction = document.getElementById("friday-instruction");

  const MENU_SUBTITLE = "Catálogo de jogos cooperativos presenciais para as sextas em casa (2 a 4 controles no mesmo PC). Filtre pelo número de pessoas, veja os detalhes e copie a sugestão para mandar no grupo. Regras da casa em \"Como funciona\".";
  const WISHLIST_SUBTITLE = "Jogos cooperativos locais que ainda não estão na biblioteca, aguardando promoção ou orçamento menos limitado.";
  const INFO_SUBTITLE = "Resumo prático de como funciona a sexta em casa, logística básica e uso do cardápio.";

  let viewMode = "menu"; // "menu" | "wishlist" | "info"
  let currentFilter = "all";
  let searchQuery = "";

  // 1. CONTADORES DINÂMICOS
  function initCounts() {
    const total = GAMES_DATA.length;
    const count2p = GAMES_DATA.filter(g => g.min <= 2 && g.max === 2).length;
    const count4p = GAMES_DATA.filter(g => g.max >= 4).length;

    if (countAllEl) countAllEl.textContent = `(${total})`;
    if (count2pEl) count2pEl.textContent = `(${count2p})`;
    if (count4pEl) count4pEl.textContent = `(${count4p})`;
    if (menuNavCount) menuNavCount.textContent = `(${total})`;
    if (wishlistNavCount) wishlistNavCount.textContent = `(${WISHLIST_DATA.length})`;
  }

  function updateNavButtons() {
    const navMap = [
      { el: menuNavBtn, mode: "menu" },
      { el: wishlistNavBtn, mode: "wishlist" },
      { el: infoNavBtn, mode: "info" }
    ];

    navMap.forEach(({ el, mode }) => {
      if (!el) return;
      const isActive = (viewMode === mode);
      el.classList.toggle("active", isActive);
      el.setAttribute("aria-pressed", String(isActive));
    });
  }

  // 2. GESTÃO DO STATUS DA SEXTA E LOCAL (SOMENTE LEITURA NO APP)
  function initFridayStatus() {
    const isAvailable = Boolean(FRIDAY_CONFIG.disponivel);
    const timeText = FRIDAY_CONFIG.horario;

    if (fridayAddress && FRIDAY_CONFIG.endereco) {
      fridayAddress.textContent = FRIDAY_CONFIG.endereco;
    }
    if (fridayInstruction && FRIDAY_CONFIG.instrucao) {
      fridayInstruction.textContent = FRIDAY_CONFIG.instrucao;
    }

    renderFridayStatus(isAvailable, timeText);
  }

  function renderFridayStatus(isAvailable, timeText) {
    if (!fridayCard || !fridayTitle || !fridayDesc) return;

    if (isAvailable) {
      fridayCard.className = "friday-status-card available";
      fridayTitle.textContent = "DISPONÍVEL NESTA SEXTA";
      fridayDesc.textContent = timeText;
    } else {
      fridayCard.className = "friday-status-card unavailable";
      fridayTitle.textContent = "INDISPONÍVEL NESTA SEXTA";
      fridayDesc.textContent = "Sem sessão esta semana.";
    }
  }

  // 3. ALTERNÂNCIA DEDICADA: CARDÁPIO / WISHLIST / COMO FUNCIONA
  function setViewMode(nextMode) {
    viewMode = nextMode;
    const isWishlist = (viewMode === "wishlist");
    const isInfo = (viewMode === "info");

    if (pageTitle) {
      if (isInfo) pageTitle.textContent = "COMO FUNCIONA";
      else if (isWishlist) pageTitle.textContent = "WISHLIST";
      else pageTitle.textContent = "CARDÁPIO DE JOGOS";
    }
    if (pageSubtitle) {
      if (isInfo) pageSubtitle.textContent = INFO_SUBTITLE;
      else if (isWishlist) pageSubtitle.textContent = WISHLIST_SUBTITLE;
      else pageSubtitle.textContent = MENU_SUBTITLE;
    }

    if (controlsBar) controlsBar.hidden = isInfo;
    if (gamesGrid) gamesGrid.hidden = isInfo;
    if (infoSection) infoSection.hidden = !isInfo;

    if (filtersList) filtersList.hidden = isWishlist;
    if (wishlistModeBar) wishlistModeBar.hidden = !isWishlist;

    updateNavButtons();
    if (!isInfo) {
      applyFilters();
    }
  }

  if (menuNavBtn) {
    menuNavBtn.addEventListener("click", () => setViewMode("menu"));
  }
  if (wishlistNavBtn) {
    wishlistNavBtn.addEventListener("click", () => setViewMode("wishlist"));
  }
  if (infoNavBtn) {
    infoNavBtn.addEventListener("click", () => setViewMode("info"));
  }
  if (backToMenuBtn) {
    backToMenuBtn.addEventListener("click", () => setViewMode("menu"));
  }
  if (infoBackToMenuBtn) {
    infoBackToMenuBtn.addEventListener("click", () => setViewMode("menu"));
  }

  // 4. FILTRAGEM E BUSCA
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    applyFilters();
  });

  function applyFilters() {
    const isWishlist = (viewMode === "wishlist");
    const baseList = isWishlist ? WISHLIST_DATA : GAMES_DATA;

    const filtered = baseList.filter(game => {
      let matchesCategory = true;
      if (!isWishlist) {
        if (currentFilter === "2p") {
          matchesCategory = (game.min <= 2 && game.max === 2);
        } else if (currentFilter === "4p") {
          matchesCategory = (game.max >= 4);
        }
      }

      let matchesSearch = true;
      if (searchQuery) {
        const titleMatch = game.title.toLowerCase().includes(searchQuery);
        const synopsisMatch = game.synopsis.toLowerCase().includes(searchQuery);
        const genreMatch = game.genero.some(g => g.toLowerCase().includes(searchQuery));
        const modeMatch = game.coop.toLowerCase().includes(searchQuery);
        matchesSearch = titleMatch || synopsisMatch || genreMatch || modeMatch;
      }

      return matchesCategory && matchesSearch;
    });

    renderGrid(filtered, isWishlist);
    updateCounter(filtered.length, baseList.length, isWishlist);
  }

  function updateCounter(visible, total, isWishlist) {
    if (!statusCounter) return;
    if (isWishlist) {
      statusCounter.textContent = `${visible} DE ${total} NA WISHLIST`;
    } else {
      statusCounter.textContent = `${visible} DE ${total} JOGOS`;
    }
  }

  // 5. RENDERIZAÇÃO DOS CARTÕES
  function renderGrid(games, isWishlist) {
    if (!gamesGrid) return;

    if (games.length === 0) {
      gamesGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-title">NENHUM JOGO ENCONTRADO</div>
          <div class="empty-desc">Tente alterar os termos da busca ou selecionar outro filtro.</div>
        </div>
      `;
      return;
    }

    gamesGrid.innerHTML = games.map((game, index) => createGameCardHTML(game, index, isWishlist)).join("");
    setupCarousels();
    setupCopyButtons();
  }

  function createGameCardHTML(game, index, isWishlist) {
    const slidesHTML = game.screenshots.map((url, i) => `
      <div class="carousel-slide">
        <img src="${url}" alt="${game.title} - Tela ${i+1}" class="carousel-image" loading="lazy" />
      </div>
    `).join("");

    const dotsHTML = game.screenshots.map((_, i) => `
      <div class="carousel-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
    `).join("");

    const genresHTML = game.genero.map(gen => `
      <span class="genre-tag">${gen}</span>
    `).join("");

    const playersLabel = (game.min === game.max) ? `${game.max} JOGADORES` : `${game.min}-${game.max} JOGADORES`;

    const compSlug = game.complexity.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const compClass = `comp-${compSlug}`;

    return `
      <article class="game-card ${isWishlist ? 'is-wishlist' : ''}" data-id="${game.id}">
        <div class="carousel" id="carousel-${index}">
          <div class="carousel-track" style="transform: translateX(0%);">
            ${slidesHTML}
          </div>
          ${game.screenshots.length > 1 ? `
            <button class="carousel-btn prev" type="button" aria-label="Anterior">&#10094;</button>
            <button class="carousel-btn next" type="button" aria-label="Próximo">&#10095;</button>
            <div class="carousel-dots">${dotsHTML}</div>
          ` : ''}
        </div>

        <div class="game-info">
          <div class="game-meta-pills">
            ${isWishlist ? `<span class="meta-pill wishlist-pill">WISHLIST</span>` : ''}
            <span class="meta-pill">${playersLabel}</span>
            <span class="meta-pill ${compClass}">${game.complexity}</span>
            <span class="meta-pill time-pill">${game.tempo}</span>
            <span class="meta-pill time-pill">${game.controles} CONTROLES</span>
          </div>

          <h2 class="game-title">${game.title}</h2>
          <div class="game-mode">${game.coop}</div>

          <p class="game-synopsis">${game.synopsis}</p>

          <div class="game-genres">
            ${genresHTML}
          </div>

          <div class="card-actions">
            <button class="copy-btn" type="button" data-title="${game.title}" data-players="${playersLabel}" data-time="${game.tempo}" data-synopsis="${game.synopsis}" data-wishlist="${isWishlist}">
              <span>${isWishlist ? 'COPIAR SUGESTÃO DE COMPRA' : 'COPIAR SUGESTÃO'}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // 6. CARROSSEL (TOQUE E CLIQUE)
  function setupCarousels() {
    const carousels = document.querySelectorAll(".carousel");

    carousels.forEach(carousel => {
      const track = carousel.querySelector(".carousel-track");
      const slides = carousel.querySelectorAll(".carousel-slide");
      const prevBtn = carousel.querySelector(".carousel-btn.prev");
      const nextBtn = carousel.querySelector(".carousel-btn.next");
      const dots = carousel.querySelectorAll(".carousel-dot");

      if (slides.length <= 1) return;

      let currentIndex = 0;
      const totalSlides = slides.length;

      function updateSlide(newIndex) {
        currentIndex = (newIndex + totalSlides) % totalSlides;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, idx) => {
          dot.classList.toggle("active", idx === currentIndex);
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

      let touchStartX = 0;
      let touchEndX = 0;

      carousel.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      carousel.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
      }, { passive: true });

      function handleSwipe() {
        const threshold = 40;
        if (touchEndX < touchStartX - threshold) {
          updateSlide(currentIndex + 1);
        } else if (touchEndX > touchStartX + threshold) {
          updateSlide(currentIndex - 1);
        }
      }
    });
  }

  // 7. COPIAR SUGESTÃO FORMATADA PARA WHATSAPP
  function setupCopyButtons() {
    const copyBtns = document.querySelectorAll(".copy-btn");

    copyBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const title = btn.dataset.title;
        const players = btn.dataset.players;
        const time = btn.dataset.time;
        const synopsis = btn.dataset.synopsis;
        const isWishlist = (btn.dataset.wishlist === "true");

        const prefix = isWishlist ? "Sugestão de jogo para comprar" : "Sugestão para sexta";
        const textToCopy = `${prefix}: *${title}*\n${players} | ${time}\n${synopsis}`;

        navigator.clipboard.writeText(textToCopy).then(() => {
          const originalText = btn.innerHTML;
          btn.innerHTML = `<span>COPIADO P/ WHATSAPP</span>`;
          btn.classList.add("copied");

          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.remove("copied");
          }, 1600);
        }).catch(() => {
          const textarea = document.createElement("textarea");
          textarea.value = textToCopy;
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);

          btn.innerHTML = `<span>COPIADO P/ WHATSAPP</span>`;
          btn.classList.add("copied");
          setTimeout(() => {
            btn.innerHTML = `<span>${isWishlist ? 'COPIAR SUGESTÃO DE COMPRA' : 'COPIAR SUGESTÃO'}</span>`;
            btn.classList.remove("copied");
          }, 1600);
        });
      });
    });
  }

  // INICIALIZAÇÃO
  initCounts();
  initFridayStatus();
  applyFilters();
});
