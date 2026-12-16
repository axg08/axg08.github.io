/**
 * Interactive Portfolio Application — Muhamad Alfaannurrofiq Rahmawan
 * Supports: Bilingual (ID / EN), Dark / Light Theme, Filterable Gallery,
 * Multi-Page Publication & Comic Reader, Inline YouTube Film Player, Copy Email.
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // --------------------------------------------------------------------------
  // STATE
  // --------------------------------------------------------------------------
  const state = {
    lang: getInitialLang(),
    theme: getInitialTheme(),
    activeFilter: "all",
    filteredWorks: [],
    modalWorkIndex: -1,
    modalPageIndex: 0,
    lastFocusedEl: null,
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem("alfa_portfolio_lang");
      if (saved === "id" || saved === "en") return saved;
    } catch (_) {}
    return "id";
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem("alfa_portfolio_theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    return document.documentElement.getAttribute("data-theme") || "dark";
  }

  // --------------------------------------------------------------------------
  // SVG ICON LIBRARY
  // --------------------------------------------------------------------------
  const ICONS = {
    brush: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18.37 2.63L14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`,
    pen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    film: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 8h5M2 12h20M2 16h5M17 8h5M17 16h5"/></svg>`,
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M7 7h10v10"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
  };

  // --------------------------------------------------------------------------
  // HELPERS
  // --------------------------------------------------------------------------
  function t(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.id || obj.en || "";
  }

  function getNested(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  // --------------------------------------------------------------------------
  // THEME & LANGUAGE
  // --------------------------------------------------------------------------
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0E0E11" : "#F7F4EE");
    }
    try {
      localStorage.setItem("alfa_portfolio_theme", theme);
    } catch (_) {}
  }

  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem("alfa_portfolio_lang", lang);
    } catch (_) {}

    document.querySelectorAll("[data-lang-opt]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-lang-opt") === lang);
    });

    renderAll();
    // If modal is currently open, refresh its localized strings too
    if (state.modalWorkIndex >= 0 && !document.getElementById("work-modal").hidden) {
      renderModalContent();
    }
  }

  // --------------------------------------------------------------------------
  // RENDERERS
  // --------------------------------------------------------------------------
  function renderStaticI18n() {
    const dict = DATA.ui[state.lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getNested(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    // Dynamic config fields (1-line updatable location, emails, badges)
    const cfg = DATA.config;
    const locStr = t(cfg.currentLocation);
    const origStr = t(cfg.originLocation);
    const heroLoc = document.getElementById("hero-location-text");
    const contactLoc = document.getElementById("contact-current-loc");
    const contactOrigin = document.getElementById("contact-origin-loc");
    const roleBadge = document.getElementById("hero-role-badge");
    const availEl = document.getElementById("hero-availability");
    const primaryEmail = document.getElementById("primary-email-link");
    const academicEmail = document.getElementById("academic-email-link");
    const footerYear = document.getElementById("footer-year");

    if (heroLoc) heroLoc.textContent = locStr;
    if (contactLoc) contactLoc.textContent = locStr;
    if (contactOrigin) contactOrigin.textContent = origStr;
    if (roleBadge) roleBadge.textContent = t(cfg.currentRoleBadge);
    if (availEl) availEl.textContent = t(cfg.availabilityStatus);
    if (primaryEmail) {
      primaryEmail.textContent = cfg.emailPrimary;
      primaryEmail.href = `mailto:${cfg.emailPrimary}`;
    }
    if (academicEmail) {
      academicEmail.textContent = cfg.emailAcademic;
      academicEmail.href = `mailto:${cfg.emailAcademic}`;
    }
    if (footerYear) footerYear.textContent = cfg.lastUpdated || "2026";

    // Localized aria labels
    const filterBar = document.getElementById("works-filters");
    if (filterBar) {
      filterBar.setAttribute(
        "aria-label",
        state.lang === "en" ? "Filter works by category" : "Filter Kategori Karya"
      );
    }
    const statsStrip = document.getElementById("stats-strip");
    if (statsStrip) {
      statsStrip.setAttribute(
        "aria-label",
        state.lang === "en" ? "Creative Profile Highlights" : "Ringkasan Profil Kreatif"
      );
    }
  }

  function renderStats() {
    const container = document.getElementById("stats-strip");
    if (!container) return;
    const stats = DATA.ui[state.lang].stats;
    container.innerHTML = stats
      .map(
        (s) => `
        <div class="stat-card">
          <span class="stat-value">${escapeHtml(s.value)}</span>
          <span class="stat-label">${escapeHtml(s.label)}</span>
        </div>`
      )
      .join("");
  }

  function renderFilters() {
    const container = document.getElementById("works-filters");
    if (!container) return;
    const filters = DATA.ui[state.lang].works.filters;

    container.innerHTML = filters
      .map((f) => {
        const count =
          f.id === "all"
            ? DATA.works.length
            : DATA.works.filter((w) => w.category === f.id).length;
        const active = state.activeFilter === f.id ? "active" : "";
        return `
          <button
            type="button"
            class="filter-btn ${active}"
            role="tab"
            aria-selected="${state.activeFilter === f.id}"
            data-filter="${f.id}"
          >
            <span>${escapeHtml(f.label)}</span>
            <span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.getAttribute("data-filter");
        renderFilters();
        renderWorks();
      });
    });
  }

  function getCategoryLabel(catId) {
    const f = DATA.ui[state.lang].works.filters.find((item) => item.id === catId);
    return f ? f.label : catId;
  }

  function renderWorks() {
    const grid = document.getElementById("works-grid");
    if (!grid) return;
    const uiWorks = DATA.ui[state.lang].works;

    state.filteredWorks =
      state.activeFilter === "all"
        ? DATA.works.slice()
        : DATA.works.filter((w) => w.category === state.activeFilter);

    grid.innerHTML = state.filteredWorks
      .map((work, idx) => {
        const hasPages = Array.isArray(work.pages) && work.pages.length > 0;
        const isPixel = work.id.includes("pixel");
        const aspectClass = work.aspect ? `is-${work.aspect}` : "";
        let badgeRight = "";
        let ctaLabel = uiWorks.viewWork;

        if (work.isComic) {
          badgeRight = `<span class="work-chip comic-chip">${work.totalPagesNote} ${uiWorks.pagesLabel}</span>`;
          ctaLabel = uiWorks.readComic;
        } else if (hasPages) {
          badgeRight = `<span class="work-chip pages-chip">${work.totalPagesNote} ${uiWorks.pagesLabel}</span>`;
          ctaLabel = uiWorks.readPublication;
        }

        return `
          <button type="button" class="work-card ${aspectClass} ${isPixel ? "is-pixel" : ""}" data-work-idx="${idx}">
            <div class="work-thumb">
              <img src="${work.cover}" alt="${escapeHtml(t(work.title))}" loading="lazy" />
              <div class="work-pill-overlay">
                <span class="work-chip">${escapeHtml(getCategoryLabel(work.category))}</span>
                ${badgeRight}
              </div>
            </div>
            <div class="work-body">
              <div class="work-meta-row">
                <span>${escapeHtml(work.year)}</span>
                <span>${escapeHtml(t(work.medium).split("·")[0].trim())}</span>
              </div>
              <h3 class="work-title">${escapeHtml(t(work.title))}</h3>
              <p class="work-role">${escapeHtml(t(work.role))}</p>
              <div class="work-cta-row">
                <span>${escapeHtml(ctaLabel)}</span>
                ${ICONS.arrowUpRight}
              </div>
            </div>
          </button>`;
      })
      .join("");

    grid.querySelectorAll(".work-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-work-idx"));
        openWorkModal(idx, card);
      });
    });
  }

  function renderFilms() {
    const grid = document.getElementById("films-grid");
    if (!grid) return;
    const uiFilms = DATA.ui[state.lang].films;

    grid.innerHTML = DATA.films
      .map((film) => {
        const thumbUrl = `https://i.ytimg.com/vi/${film.youtubeId}/hqdefault.jpg`;
        return `
          <article class="film-card">
            <div class="film-player-box" data-film-box="${film.id}">
              <button
                type="button"
                class="film-poster-btn"
                data-play-yt="${film.youtubeId}"
                data-film-title="${escapeHtml(t(film.title))}"
                aria-label="${escapeHtml(uiFilms.playBtn)}: ${escapeHtml(t(film.title))}"
              >
                <img src="${thumbUrl}" alt="${escapeHtml(t(film.title))} — Thumbnail" loading="lazy" />
                <span class="film-play-circle">${ICONS.play}</span>
                <span class="film-duration-badge">${escapeHtml(film.duration)}</span>
              </button>
            </div>
            <div class="film-info">
              <div class="film-meta">
                <span>${escapeHtml(t(film.category))}</span>
                <span>${escapeHtml(film.year)}</span>
              </div>
              <h3 class="film-title">${escapeHtml(t(film.title))}</h3>
              <p class="film-subtitle">${escapeHtml(t(film.subtitle))}</p>
              <p class="film-desc">${escapeHtml(t(film.description))}</p>
              <div class="film-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-play-trigger="${film.id}" data-yt-id="${film.youtubeId}">
                  ${escapeHtml(uiFilms.playBtn)}
                </button>
                <a href="${film.url}" target="_blank" rel="noopener noreferrer" class="film-link">
                  <span>${escapeHtml(uiFilms.watchYoutube)}</span>
                  ${ICONS.arrowUpRight}
                </a>
              </div>
            </div>
          </article>`;
      })
      .join("");

    function activateFilmEmbed(box, ytId, title) {
      if (!box) return;
      box.innerHTML = `<iframe
        src="https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0"
        title="${escapeHtml(title)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>`;
    }

    grid.querySelectorAll("[data-play-yt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = btn.closest(".film-player-box");
        activateFilmEmbed(box, btn.getAttribute("data-play-yt"), btn.getAttribute("data-film-title"));
      });
    });

    grid.querySelectorAll("[data-play-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filmId = btn.getAttribute("data-play-trigger");
        const ytId = btn.getAttribute("data-yt-id");
        const box = grid.querySelector(`[data-film-box="${filmId}"]`);
        activateFilmEmbed(box, ytId, filmId);
      });
    });
  }

  function renderHobbiesAndSkills() {
    const hobbiesGrid = document.getElementById("hobbies-grid");
    if (hobbiesGrid) {
      hobbiesGrid.innerHTML = DATA.ui[state.lang].about.hobbies
        .map(
          (h) => `
          <div class="hobby-card">
            <h4>${escapeHtml(h.title)}</h4>
            <p>${escapeHtml(h.desc)}</p>
          </div>`
        )
        .join("");
    }

    const skillsGrid = document.getElementById("skills-grid");
    if (skillsGrid) {
      skillsGrid.innerHTML = DATA.skills
        .map(
          (sk) => `
          <article class="skill-card accent-${sk.accent}">
            <div class="skill-icon">${ICONS[sk.icon] || ""}</div>
            <div>
              <h4 class="skill-title">${escapeHtml(t(sk.title))}</h4>
              <p class="skill-sub">${escapeHtml(t(sk.subtitle))}</p>
            </div>
            <div class="skill-tags">
              ${(sk.tags[state.lang] || sk.tags.id)
                .map((tag) => `<span class="skill-tag">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>
          </article>`
        )
        .join("");
    }
  }

  function renderTimelines() {
    const eduList = document.getElementById("education-list");
    if (eduList) {
      eduList.innerHTML = DATA.education
        .map(
          (ed) => `
          <li class="timeline-item ${ed.current ? "accent-red" : ""}">
            <div class="tl-top">
              <span class="tl-period">${escapeHtml(t(ed.period))}</span>
              <span class="tl-badge">${escapeHtml(ed.location)}</span>
            </div>
            <h4 class="tl-title">${escapeHtml(ed.institution)}</h4>
            <p class="tl-desc">${escapeHtml(t(ed.detail))}</p>
          </li>`
        )
        .join("");
    }

    const eduSnap = document.getElementById("edu-snapshot");
    if (eduSnap) {
      const expUi = DATA.ui[state.lang].experience;
      eduSnap.innerHTML = `
        <div class="edu-snapshot-box">
          <h4 class="edu-snapshot-title">${escapeHtml(expUi.eduNoteTitle)}</h4>
          <dl class="edu-snapshot-list">
            ${expUi.eduNotes
              .map(
                (item) => `
                <div>
                  <dt>${escapeHtml(item.k)}</dt>
                  <dd>${escapeHtml(item.v)}</dd>
                </div>`
              )
              .join("")}
          </dl>
        </div>`;
    }

    const expList = document.getElementById("experience-list");
    if (expList) {
      expList.innerHTML = DATA.experience
        .map(
          (ex) => `
          <li class="timeline-item accent-${ex.accent}">
            <div class="tl-top">
              <span class="tl-period">${escapeHtml(ex.period)}</span>
              <span class="tl-badge">${escapeHtml(t(ex.badge))}</span>
            </div>
            <h4 class="tl-title">${escapeHtml(t(ex.role))}</h4>
            <p class="tl-org">${escapeHtml(t(ex.org))}</p>
            <p class="tl-desc">${escapeHtml(t(ex.desc))}</p>
          </li>`
        )
        .join("");
    }
  }

  function renderSocials() {
    const grid = document.getElementById("socials-grid");
    if (!grid) return;

    grid.innerHTML = DATA.socials
      .map(
        (soc) => `
        <a href="${soc.url}" target="_blank" rel="noopener noreferrer" class="social-card">
          <span class="social-icon" aria-hidden="true">${ICONS[soc.icon] || ICONS.arrowUpRight}</span>
          <span class="social-text">
            <span class="social-name">${escapeHtml(soc.name)}</span>
            <span class="social-handle">${escapeHtml(soc.handle)}</span>
            <span class="social-tag">${escapeHtml(t(soc.tag))}</span>
          </span>
        </a>`
      )
      .join("");
  }

  function renderAll() {
    renderStaticI18n();
    renderStats();
    renderFilters();
    renderWorks();
    renderFilms();
    renderHobbiesAndSkills();
    renderTimelines();
    renderSocials();
  }

  // --------------------------------------------------------------------------
  // MODAL LIGHTBOX + MULTI-PAGE PUBLICATION / COMIC READER
  // --------------------------------------------------------------------------
  const modal = document.getElementById("work-modal");
  const modalMainImg = document.getElementById("modal-main-img");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalSpecs = document.getElementById("modal-specs");
  const modalCategory = document.getElementById("modal-category");
  const modalPageIndicator = document.getElementById("modal-page-indicator");
  const modalPageCaption = document.getElementById("modal-page-caption");
  const modalThumbsStrip = document.getElementById("modal-thumbs-strip");
  const btnPrevPage = document.getElementById("reader-prev-page");
  const btnNextPage = document.getElementById("reader-next-page");
  const btnPrevWork = document.getElementById("modal-prev-work");
  const btnNextWork = document.getElementById("modal-next-work");
  const btnCloseModal = document.getElementById("modal-close-btn");

  function openWorkModal(workIndex, triggerEl) {
    state.modalWorkIndex = workIndex;
    state.modalPageIndex = 0;
    state.lastFocusedEl = triggerEl || document.activeElement;
    renderModalContent();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    btnCloseModal.focus();
  }

  function closeWorkModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function renderModalContent() {
    const work = state.filteredWorks[state.modalWorkIndex];
    if (!work) return;
    const labels = DATA.ui[state.lang].modal;
    const hasPages = Array.isArray(work.pages) && work.pages.length > 1;

    modalCategory.textContent = getCategoryLabel(work.category);
    modalTitle.textContent = t(work.title);
    modalDesc.textContent = t(work.description);

    // Specs
    const specs = [
      { k: labels.role, v: t(work.role) },
      { k: labels.year, v: work.year },
      { k: labels.medium, v: t(work.medium) },
    ];
    if (work.credit) {
      specs.push({ k: labels.credit, v: t(work.credit) });
    }
    modalSpecs.innerHTML = specs
      .map(
        (s) => `
        <div class="spec-item">
          <dt>${escapeHtml(s.k)}</dt>
          <dd>${escapeHtml(s.v)}</dd>
        </div>`
      )
      .join("");

    // Image / Multi-page reader state
    if (hasPages) {
      const page = work.pages[state.modalPageIndex] || work.pages[0];
      modalMainImg.src = page.src;
      modalMainImg.alt = `${t(work.title)} — ${t(page.caption)}`;
      modalMainImg.style.imageRendering = "auto";

      modalPageIndicator.hidden = false;
      modalPageIndicator.textContent = `${state.modalPageIndex + 1} ${labels.pageOf} ${work.pages.length}`;

      modalPageCaption.hidden = false;
      modalPageCaption.textContent = t(page.caption);

      btnPrevPage.hidden = false;
      btnNextPage.hidden = false;
      btnPrevPage.disabled = state.modalPageIndex === 0;
      btnNextPage.disabled = state.modalPageIndex === work.pages.length - 1;

      modalThumbsStrip.hidden = false;
      modalThumbsStrip.innerHTML = work.pages
        .map(
          (pg, i) => `
          <button type="button" class="thumb-btn ${i === state.modalPageIndex ? "active" : ""}" data-thumb-idx="${i}" aria-label="${escapeHtml(t(pg.caption))}">
            <img src="${pg.src}" alt="" loading="lazy" />
          </button>`
        )
        .join("");

      modalThumbsStrip.querySelectorAll(".thumb-btn").forEach((tb) => {
        tb.addEventListener("click", () => {
          state.modalPageIndex = Number(tb.getAttribute("data-thumb-idx"));
          renderModalContent();
        });
      });

      const activeThumb = modalThumbsStrip.querySelector(".thumb-btn.active");
      if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    } else {
      modalMainImg.src = work.cover;
      modalMainImg.alt = t(work.title);
      modalMainImg.style.imageRendering = work.id.includes("pixel") ? "pixelated" : "auto";
      modalPageIndicator.hidden = true;
      modalPageCaption.hidden = true;
      btnPrevPage.hidden = true;
      btnNextPage.hidden = true;
      modalThumbsStrip.hidden = true;
      modalThumbsStrip.innerHTML = "";
    }

    btnPrevWork.title = labels.prevItem;
    btnNextWork.title = labels.nextItem;
  }

  function stepWork(delta) {
    if (!state.filteredWorks.length) return;
    state.modalWorkIndex =
      (state.modalWorkIndex + delta + state.filteredWorks.length) % state.filteredWorks.length;
    state.modalPageIndex = 0;
    renderModalContent();
  }

  function stepPage(delta) {
    const work = state.filteredWorks[state.modalWorkIndex];
    if (!work || !Array.isArray(work.pages)) return;
    const next = state.modalPageIndex + delta;
    if (next >= 0 && next < work.pages.length) {
      state.modalPageIndex = next;
      renderModalContent();
    }
  }

  // Modal listeners
  btnCloseModal.addEventListener("click", closeWorkModal);
  btnPrevWork.addEventListener("click", () => stepWork(-1));
  btnNextWork.addEventListener("click", () => stepWork(1));
  btnPrevPage.addEventListener("click", () => stepPage(-1));
  btnNextPage.addEventListener("click", () => stepPage(1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeWorkModal();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    const work = state.filteredWorks[state.modalWorkIndex];
    const hasPages = work && Array.isArray(work.pages) && work.pages.length > 1;
    if (e.key === "Escape") {
      closeWorkModal();
    } else if (e.key === "ArrowRight") {
      if (hasPages) stepPage(1);
      else stepWork(1);
    } else if (e.key === "ArrowLeft") {
      if (hasPages) stepPage(-1);
      else stepWork(-1);
    }
  });

  // Mobile swipe support inside modal stage
  let touchStartX = 0;
  const stageEl = document.getElementById("modal-image-stage");
  stageEl.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  stageEl.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) < 42) return;
      const work = state.filteredWorks[state.modalWorkIndex];
      const hasPages = work && Array.isArray(work.pages) && work.pages.length > 1;
      if (dx < 0) {
        if (hasPages) stepPage(1);
        else stepWork(1);
      } else {
        if (hasPages) stepPage(-1);
        else stepWork(-1);
      }
    },
    { passive: true }
  );

  // --------------------------------------------------------------------------
  // CONTROLS: LANGUAGE, THEME, MOBILE MENU, COPY EMAIL
  // --------------------------------------------------------------------------
  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLang(state.lang === "id" ? "en" : "id");
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  menuToggle.addEventListener("click", () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  });

  mobileDrawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    const email = DATA.config.emailPrimary;
    const copiedLabel = DATA.ui[state.lang].contact.copiedBtn;
    const copyLabel = DATA.ui[state.lang].contact.copyBtn;
    const labelEl = document.getElementById("copy-email-label");

    try {
      await navigator.clipboard.writeText(email);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }

    if (labelEl) labelEl.textContent = copiedLabel;
    showToast(`${copiedLabel} — ${email}`);
    setTimeout(() => {
      if (labelEl) labelEl.textContent = copyLabel;
    }, 2000);
  });

  // --------------------------------------------------------------------------
  // SCROLL REVEAL & ACTIVE NAV SPY
  // --------------------------------------------------------------------------
  function setupObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              revObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => revObs.observe(el));

      const sections = document.querySelectorAll("main section[id]");
      const navLinks = document.querySelectorAll(".main-nav .nav-link");
      const spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((l) => {
                l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((s) => spyObs.observe(s));
    } else {
      revealEls.forEach((el) => el.classList.add("in-view"));
    }
  }

  // --------------------------------------------------------------------------
  // INIT
  // --------------------------------------------------------------------------
  applyTheme(state.theme);
  applyLang(state.lang);
  setupObservers();
})();
