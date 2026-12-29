/**
 * Interactive Portfolio Application — Muhamad Alfaannurrofiq Rahmawan
 * Modern Organic Wave UI · Bilingual (ID / EN) · Light (default) / Dark Mode
 * Inline Category Expansion · Full PDF Viewer + Page-Flip · Cinema Focus Modal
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
    activeGroupId: null, // Active expanded category ID (or null when all collapsed)
    groupSubfilters: {}, // Per-group active subfilter (e.g., { illustration: "all" })
    modalMode: "work", // "work" | "personal"
    modalWorksList: [],
    modalIndex: -1,
    modalPageIndex: 0,
    pdfViewMode: "pdf", // "pdf" | "flip"
    activeFilmIndex: -1,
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
      const saved = localStorage.getItem("alfa_portfolio_theme_v2");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "light";
  }

  // --------------------------------------------------------------------------
  // SVG ICONS
  // --------------------------------------------------------------------------
  const ICONS = {
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M7 7h10v10"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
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

  async function copyPrimaryEmail(labelEl) {
    const email = DATA.config.emailPrimary;
    const copiedLabel = DATA.ui[state.lang].contact.copiedBtn;
    const copyLabel = DATA.ui[state.lang].contact.copyBtn;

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
  }

  // --------------------------------------------------------------------------
  // THEME & LANGUAGE
  // --------------------------------------------------------------------------
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0E101D" : "#FFFFFF");
    }
    try {
      localStorage.setItem("alfa_portfolio_theme_v2", theme);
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

    if (!document.getElementById("work-modal").hidden) {
      renderWorkModalContent();
    }
    if (!document.getElementById("film-modal").hidden && state.activeFilmIndex >= 0) {
      renderCinemaContent(false);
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
      if (typeof val === "string") el.textContent = val;
    });

    const cfg = DATA.config;
    const locStr = t(cfg.currentLocation);
    const origStr = t(cfg.originLocation);

    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setEl("contact-current-loc", locStr);
    setEl("contact-origin-loc", origStr);
    setEl("hero-role-badge", t(cfg.currentRoleBadge));
    setEl("hero-availability", t(cfg.availabilityStatus));
    setEl("footer-year", cfg.lastUpdated || "2026");

    const primaryEmail = document.getElementById("primary-email-link");
    const academicEmail = document.getElementById("academic-email-link");
    if (primaryEmail) {
      primaryEmail.textContent = cfg.emailPrimary;
      primaryEmail.href = `mailto:${cfg.emailPrimary}`;
    }
    if (academicEmail) {
      academicEmail.textContent = cfg.emailAcademic;
      academicEmail.href = `mailto:${cfg.emailAcademic}`;
    }
  }

  function renderQuickConnectBar() {
    const bar = document.getElementById("quick-connect-bar");
    if (!bar) return;
    const uiHero = DATA.ui[state.lang].hero;
    const uiContact = DATA.ui[state.lang].contact;

    bar.innerHTML = `
      <div class="qc-email-group">
        <span class="qc-label">${escapeHtml(uiHero.quickConnectLabel)}</span>
        <a href="mailto:${escapeHtml(DATA.config.emailPrimary)}" class="qc-email-link">${escapeHtml(DATA.config.emailPrimary)}</a>
        <button type="button" class="qc-copy-mini" id="qc-copy-btn">
          ${ICONS.copy}
          <span id="qc-copy-label">${escapeHtml(uiContact.copyBtn)}</span>
        </button>
      </div>
      <div class="qc-socials">
        ${DATA.socials
          .map(
            (soc) => `
            <a href="${soc.url}" target="_blank" rel="noopener noreferrer" class="qc-pill" data-brand="${escapeHtml(soc.brand || "")}" title="${escapeHtml(soc.name)} — ${escapeHtml(soc.handle)}">
              ${ICONS[soc.icon] || ICONS.arrowUpRight}
              <span>${escapeHtml(soc.name === "Instagram (Art)" ? "@presiden.wibu_" : soc.name === "Instagram" ? "@alpaaw_08" : soc.name)}</span>
            </a>`
          )
          .join("")}
      </div>`;

    const qcBtn = document.getElementById("qc-copy-btn");
    const qcLbl = document.getElementById("qc-copy-label");
    if (qcBtn) {
      qcBtn.addEventListener("click", () => copyPrimaryEmail(qcLbl));
    }
  }

  // --- INLINE EXPANDABLE SPECIALIZATION CARDS & PORTFOLIO GRID ---
  function getGroupWorks(groupId) {
    return DATA.works.filter((w) => !w.hidden && w.group === groupId);
  }

  function getFilteredGroupWorks(groupId) {
    const allInGroup = getGroupWorks(groupId);
    const activeSf = state.groupSubfilters[groupId] || "all";
    return activeSf === "all" ? allInGroup : allInGroup.filter((w) => w.subcat === activeSf);
  }

  function renderGroupPanelHtml(grp) {
    const uiWorks = DATA.ui[state.lang].works;
    const allInGroup = getGroupWorks(grp.id);
    const activeSf = state.groupSubfilters[grp.id] || "all";
    const visible = getFilteredGroupWorks(grp.id);

    let subfiltersHtml = "";
    if (Array.isArray(grp.subfilters) && grp.subfilters.length > 0) {
      subfiltersHtml = `
        <div class="subfilter-bar" role="tablist" aria-label="${escapeHtml(t(grp.title))}">
          ${grp.subfilters
            .map((sf) => {
              const cnt =
                sf.id === "all"
                  ? allInGroup.length
                  : allInGroup.filter((w) => w.subcat === sf.id).length;
              return `
                <button
                  type="button"
                  class="subfilter-btn ${activeSf === sf.id ? "active" : ""}"
                  role="tab"
                  aria-selected="${activeSf === sf.id}"
                  data-sf-group="${grp.id}"
                  data-sf-val="${sf.id}"
                >
                  ${escapeHtml(t(sf.label))} (${cnt})
                </button>`;
            })
            .join("")}
        </div>`;
    }

    const cardsHtml = visible
      .map((work, idx) => {
        const hasPdf = Boolean(work.pdfUrl);
        let rightBadge = "";
        let ctaLabel = uiWorks.viewWork;

        if (work.isComic) {
          rightBadge = `<span class="work-chip comic-chip">${work.totalPagesNote} ${escapeHtml(uiWorks.pagesShort)} PDF</span>`;
          ctaLabel = uiWorks.readComic;
        } else if (hasPdf) {
          rightBadge = `<span class="work-chip pdf-chip">${escapeHtml(uiWorks.pdfBadge)} (${work.totalPagesNote} ${escapeHtml(uiWorks.pagesShort)})</span>`;
          ctaLabel = uiWorks.openPdf;
        }

        return `
          <button
            type="button"
            class="work-card ${work.isPixel ? "is-pixel" : ""}"
            data-open-work-group="${grp.id}"
            data-open-work-idx="${idx}"
          >
            <div class="work-thumb">
              <img src="${work.cover}" alt="${escapeHtml(t(work.title))}" loading="lazy" />
              <div class="work-pill-overlay">
                <span class="work-chip">${escapeHtml(work.year)}</span>
                ${rightBadge}
              </div>
            </div>
            <div class="work-body">
              <div class="work-meta-row">
                <span>${escapeHtml(t(work.medium).split("·")[0].trim())}</span>
              </div>
              <h4 class="work-title">${escapeHtml(t(work.title))}</h4>
              <p class="work-role">${escapeHtml(t(work.role))}</p>
              <div class="work-cta-row">
                <span>${escapeHtml(ctaLabel)}</span>
                ${ICONS.arrowUpRight}
              </div>
            </div>
          </button>`;
      })
      .join("");

    return `
      <div class="panel-head-bar">
        <h3 class="panel-head-title">${escapeHtml(t(grp.title))}</h3>
        <button type="button" class="btn btn-outline btn-sm" data-close-group="${grp.id}">
          ${escapeHtml(uiWorks.closeGroupBtn)}
        </button>
      </div>
      ${subfiltersHtml}
      <div class="works-grid">${cardsHtml}</div>`;
  }

  function renderWorksSection() {
    const showcase = document.getElementById("groups-showcase");
    if (!showcase) return;
    const uiWorks = DATA.ui[state.lang].works;

    showcase.innerHTML = DATA.groups
      .map((grp) => {
        const isOpen = state.activeGroupId === grp.id;
        const count = getGroupWorks(grp.id).length;
        const countLabel =
          state.lang === "en" && count === 1 ? "work" : uiWorks.itemsCountLabel;
        const linkText = isOpen ? uiWorks.closeGroupBtn : uiWorks.openGroupBtn;

        return `
          <div class="group-item" data-group-wrap="${grp.id}">
            <button
              type="button"
              class="group-card-btn ${isOpen ? "is-open" : ""}"
              data-toggle-group="${grp.id}"
              aria-expanded="${isOpen}"
              aria-controls="panel-${grp.id}"
            >
              <div class="group-preview-bento">
                <div class="bento-main">
                  <img src="${grp.previews[0]}" alt="${escapeHtml(t(grp.title))}" loading="lazy" />
                </div>
                <div class="bento-side">
                  <img src="${grp.previews[1]}" alt="" loading="lazy" />
                  <img src="${grp.previews[2]}" alt="" loading="lazy" />
                </div>
                <span class="group-count-pill">${count} ${escapeHtml(countLabel)}</span>
              </div>
              <div class="group-card-content">
                <h3 class="group-card-title">${escapeHtml(t(grp.title))}</h3>
                <p class="group-card-desc">${escapeHtml(t(grp.desc))}</p>
                <span class="group-cta-btn">
                  <span>${escapeHtml(linkText)}</span>
                  ${ICONS.chevronDown}
                </span>
              </div>
            </button>

            <div class="group-inline-panel" id="panel-${grp.id}" ${isOpen ? "" : "hidden"}>
              ${isOpen ? renderGroupPanelHtml(grp) : ""}
            </div>
          </div>`;
      })
      .join("");

    showcase.querySelectorAll("[data-toggle-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const grpId = btn.getAttribute("data-toggle-group");
        state.activeGroupId = state.activeGroupId === grpId ? null : grpId;
        renderWorksSection();
      });
    });

    showcase.querySelectorAll("[data-close-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeGroupId = null;
        renderWorksSection();
      });
    });

    showcase.querySelectorAll("[data-sf-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const grpId = btn.getAttribute("data-sf-group");
        const val = btn.getAttribute("data-sf-val");
        state.groupSubfilters[grpId] = val;
        renderWorksSection();
      });
    });

    showcase.querySelectorAll("[data-open-work-group]").forEach((card) => {
      card.addEventListener("click", () => {
        const grpId = card.getAttribute("data-open-work-group");
        const idx = Number(card.getAttribute("data-open-work-idx"));
        openWorkModal(grpId, idx, card);
      });
    });
  }

  // --- SHORT FILMS SECTION (CLICK ANYWHERE -> FULL-SCREEN CINEMA FOCUS) ---
  function renderFilms() {
    const grid = document.getElementById("films-grid");
    if (!grid) return;
    const uiFilms = DATA.ui[state.lang].films;

    grid.innerHTML = DATA.films
      .map((film, idx) => {
        const thumbUrl = `https://i.ytimg.com/vi/${film.youtubeId}/hqdefault.jpg`;
        return `
          <article class="film-card" data-film-idx="${idx}" tabindex="0" role="button" aria-label="${escapeHtml(uiFilms.playBtn)}: ${escapeHtml(t(film.title))}">
            <div class="film-poster-wrap">
              <img src="${thumbUrl}" alt="${escapeHtml(t(film.title))} — Thumbnail" loading="lazy" />
              <span class="film-focus-pill">${escapeHtml(uiFilms.focusHint)}</span>
              <span class="film-play-circle">${ICONS.play}</span>
              <span class="film-duration-badge">${escapeHtml(film.duration)}</span>
            </div>
            <div class="film-info">
              <div class="film-meta">
                <span>${escapeHtml(t(film.category))}</span>
                <span>${escapeHtml(film.year)}</span>
              </div>
              <h3 class="film-title">${escapeHtml(t(film.title))}</h3>
              <p class="film-subtitle">${escapeHtml(t(film.subtitle))}</p>
              ${
                film.role
                  ? `<p class="film-role"><span class="film-role-label">${escapeHtml(uiFilms.roleLabel)}</span><span class="film-role-value">${escapeHtml(t(film.role))}</span></p>`
                  : ""
              }
              <p class="film-desc">${escapeHtml(t(film.description))}</p>
              <div class="film-actions">
                <span class="btn btn-primary btn-sm">
                  ${escapeHtml(uiFilms.playBtn)}
                </span>
                <a href="${film.url}" target="_blank" rel="noopener noreferrer" class="film-link" data-external-yt="true">
                  <span>${escapeHtml(uiFilms.watchYoutube)}</span>
                  ${ICONS.arrowUpRight}
                </a>
              </div>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll(".film-card").forEach((card) => {
      const idx = Number(card.getAttribute("data-film-idx"));
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-external-yt]")) return;
        openCinemaModal(idx, card);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("[data-external-yt]")) return;
          e.preventDefault();
          openCinemaModal(idx, card);
        }
      });
    });
  }

  // --- PERSONAL PHOTOS GALLERY ---
  function renderPersonalPhotos() {
    const grid = document.getElementById("personal-photos-grid");
    if (!grid) return;

    grid.innerHTML = DATA.personalPhotos
      .map(
        (photo, idx) => `
        <button type="button" class="personal-photo-card" data-personal-idx="${idx}">
          <img src="${photo.src}" alt="${escapeHtml(t(photo.caption))}" loading="lazy" />
          <span class="personal-photo-cap">
            <span class="personal-photo-year">${escapeHtml(photo.year)}</span>
            <span class="personal-photo-text">${escapeHtml(t(photo.caption))}</span>
          </span>
        </button>`
      )
      .join("");

    grid.querySelectorAll(".personal-photo-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-personal-idx"));
        openPersonalPhotoModal(idx, card);
      });
    });
  }

  // --- COMPACT EDITORIAL CV / RESUME SECTION ---
  function renderCvSection() {
    const sheet = document.getElementById("cv-sheet");
    if (!sheet || !DATA.cv) return;
    const uiCv = DATA.ui[state.lang].cv;
    const locStr = t(DATA.config.currentLocation);

    const eduHtml = DATA.cv.education
      .map(
        (ed) => `
        <li class="cv-edu-item ${ed.current ? "is-current" : ""}">
          <div class="cv-edu-top">
            <span class="cv-period">${escapeHtml(t(ed.period))}</span>
            <span class="cv-loc">${escapeHtml(ed.location)}</span>
          </div>
          <h4 class="cv-edu-inst">${escapeHtml(ed.institution)}</h4>
          <p class="cv-edu-detail">${escapeHtml(t(ed.detail))}</p>
        </li>`
      )
      .join("");

    const skillsHtml = DATA.cv.skills
      .map((sk) => {
        const list = (sk.items && sk.items[state.lang]) || [];
        return `
          <div class="cv-skill-item">
            <div class="cv-skill-head">
              <h4 class="cv-skill-name">${escapeHtml(t(sk.title))}</h4>
              <span class="cv-skill-sub">${escapeHtml(t(sk.sub))}</span>
            </div>
            <p class="cv-skill-list">${list.map((x) => escapeHtml(x)).join(" · ")}</p>
          </div>`;
      })
      .join("");

    const expHtml = DATA.cv.experience
      .map(
        (ex) => `
        <li class="cv-exp-item ${ex.current ? "is-current" : ""}">
          <div class="cv-exp-year">${escapeHtml(ex.period)}</div>
          <div class="cv-exp-body">
            <div class="cv-exp-head">
              <h4 class="cv-exp-role">${escapeHtml(t(ex.role))}</h4>
              <span class="cv-exp-org">${escapeHtml(t(ex.org))}</span>
            </div>
            <p class="cv-exp-desc">${escapeHtml(t(ex.desc))}</p>
          </div>
        </li>`
      )
      .join("");

    sheet.innerHTML = `
      <div class="cv-meta-bar">
        <span><strong>${escapeHtml(uiCv.birthLabel)}:</strong> ${escapeHtml(uiCv.birthValue)}</span>
        <span class="cv-meta-dot" aria-hidden="true">·</span>
        <span><strong>${escapeHtml(uiCv.locLabel)}:</strong> ${escapeHtml(locStr)}</span>
        <span class="cv-meta-dot" aria-hidden="true">·</span>
        <span><strong>${escapeHtml(uiCv.focusLabel)}:</strong> ${escapeHtml(uiCv.focusValue)}</span>
      </div>

      <div class="cv-grid">
        <div class="cv-col-left">
          <div class="cv-block">
            <div class="cv-block-head">
              <h3>${escapeHtml(uiCv.eduTitle)}</h3>
              <span class="cv-block-meta">${escapeHtml(uiCv.eduRange)}</span>
            </div>
            <ol class="cv-edu-list">${eduHtml}</ol>
          </div>

          <div class="cv-block cv-block-skills">
            <div class="cv-block-head">
              <h3>${escapeHtml(uiCv.skillsTitle)}</h3>
            </div>
            <div class="cv-skills-grid">${skillsHtml}</div>
          </div>
        </div>

        <div class="cv-col-right">
          <div class="cv-block">
            <div class="cv-block-head">
              <h3>${escapeHtml(uiCv.expTitle)}</h3>
            </div>
            <ol class="cv-exp-list">${expHtml}</ol>
          </div>
        </div>
      </div>`;
  }

  // --- SOCIALS SECTION ---
  function renderSocials() {
    const grid = document.getElementById("socials-grid");
    if (!grid) return;

    grid.innerHTML = DATA.socials
      .map(
        (soc) => `
        <a href="${soc.url}" target="_blank" rel="noopener noreferrer" class="social-card" data-brand="${escapeHtml(soc.brand || "")}">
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
    renderQuickConnectBar();
    renderWorksSection();
    renderFilms();
    renderCvSection();
    renderPersonalPhotos();
    renderSocials();
  }

  // --------------------------------------------------------------------------
  // MODAL 1: WORK LIGHTBOX / FULL PDF VIEWER / FLIP READER / PERSONAL PHOTO
  // --------------------------------------------------------------------------
  const workModal = document.getElementById("work-modal");
  const modalMainImg = document.getElementById("modal-main-img");
  const modalImageStage = document.getElementById("modal-image-stage");
  const modalPdfStage = document.getElementById("modal-pdf-stage");
  const modalPdfIframe = document.getElementById("modal-pdf-iframe");
  const pdfModeSwitch = document.getElementById("pdf-mode-switch");
  const btnModePdf = document.getElementById("btn-mode-pdf");
  const btnModeFlip = document.getElementById("btn-mode-flip");
  const modalPdfDownload = document.getElementById("modal-pdf-download");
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

  function openWorkModal(groupId, workIndex, triggerEl) {
    state.modalMode = "work";
    state.modalWorksList = getFilteredGroupWorks(groupId);
    state.modalIndex = workIndex;
    state.modalPageIndex = 0;
    const work = state.modalWorksList[workIndex];
    state.pdfViewMode = work && work.pdfUrl ? (window.innerWidth <= 720 ? "flip" : "pdf") : "flip";
    state.lastFocusedEl = triggerEl || document.activeElement;
    renderWorkModalContent();
    workModal.hidden = false;
    document.body.classList.add("modal-open");
    btnCloseModal.focus();
  }

  function openPersonalPhotoModal(photoIndex, triggerEl) {
    state.modalMode = "personal";
    state.modalIndex = photoIndex;
    state.modalPageIndex = 0;
    state.lastFocusedEl = triggerEl || document.activeElement;
    renderWorkModalContent();
    workModal.hidden = false;
    document.body.classList.add("modal-open");
    btnCloseModal.focus();
  }

  function closeWorkModal() {
    workModal.hidden = true;
    modalPdfIframe.src = "about:blank";
    document.body.classList.remove("modal-open");
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function renderWorkModalContent() {
    const labels = DATA.ui[state.lang].modal;

    if (state.modalMode === "personal") {
      const photo = DATA.personalPhotos[state.modalIndex];
      if (!photo) return;
      modalCategory.textContent = labels.personalPhotoTag;
      modalTitle.textContent = t(photo.caption);
      modalDesc.textContent = DATA.ui[state.lang].about.personalGallerySub;
      modalSpecs.innerHTML = `
        <div class="spec-item">
          <dt>${escapeHtml(labels.year)}</dt>
          <dd>${escapeHtml(photo.year)}</dd>
        </div>`;

      pdfModeSwitch.hidden = true;
      modalPdfDownload.hidden = true;
      modalPdfStage.hidden = true;
      modalPdfIframe.src = "about:blank";

      modalImageStage.hidden = false;
      modalMainImg.src = photo.src;
      modalMainImg.alt = t(photo.caption);
      modalMainImg.style.imageRendering = "auto";
      modalPageIndicator.hidden = true;
      modalPageCaption.hidden = true;
      btnPrevPage.hidden = true;
      btnNextPage.hidden = true;
      modalThumbsStrip.hidden = true;
      modalThumbsStrip.innerHTML = "";
      return;
    }

    const work = state.modalWorksList[state.modalIndex];
    if (!work) return;
    const grp = DATA.groups.find((g) => g.id === work.group);
    const hasPdf = Boolean(work.pdfUrl);
    const hasPages = Array.isArray(work.pages) && work.pages.length > 1;

    modalCategory.textContent = grp ? t(grp.title) : work.group;
    modalTitle.textContent = t(work.title);
    modalDesc.textContent = t(work.description);

    const specs = [
      { k: labels.role, v: t(work.role) },
      { k: labels.year, v: work.year },
      { k: labels.medium, v: t(work.medium) },
    ];
    if (work.credit) specs.push({ k: labels.credit, v: t(work.credit) });
    modalSpecs.innerHTML = specs
      .map(
        (s) => `
        <div class="spec-item">
          <dt>${escapeHtml(s.k)}</dt>
          <dd>${escapeHtml(s.v)}</dd>
        </div>`
      )
      .join("");

    if (hasPdf) {
      pdfModeSwitch.hidden = false;
      modalPdfDownload.hidden = false;
      modalPdfDownload.href = work.pdfUrl;
      btnModePdf.classList.toggle("active", state.pdfViewMode === "pdf");
      btnModeFlip.classList.toggle("active", state.pdfViewMode === "flip");
    } else {
      pdfModeSwitch.hidden = true;
      modalPdfDownload.hidden = true;
    }

    if (hasPdf && state.pdfViewMode === "pdf") {
      modalPdfStage.hidden = false;
      const targetSrc = `${work.pdfUrl}#view=FitH`;
      if (!modalPdfIframe.src.endsWith(targetSrc)) {
        modalPdfIframe.src = targetSrc;
      }
      modalImageStage.hidden = true;
      modalPageIndicator.hidden = true;
      modalPageCaption.hidden = true;
      modalThumbsStrip.hidden = true;
    } else if (hasPages) {
      modalPdfStage.hidden = true;
      modalPdfIframe.src = "about:blank";
      modalImageStage.hidden = false;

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
          renderWorkModalContent();
        });
      });

      const activeThumb = modalThumbsStrip.querySelector(".thumb-btn.active");
      if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    } else {
      modalPdfStage.hidden = true;
      modalPdfIframe.src = "about:blank";
      modalImageStage.hidden = false;
      modalMainImg.src = work.cover;
      modalMainImg.alt = t(work.title);
      modalMainImg.style.imageRendering = work.isPixel ? "pixelated" : "auto";
      modalPageIndicator.hidden = true;
      modalPageCaption.hidden = true;
      btnPrevPage.hidden = true;
      btnNextPage.hidden = true;
      modalThumbsStrip.hidden = true;
      modalThumbsStrip.innerHTML = "";
    }
  }

  function stepModalItem(delta) {
    const list = state.modalMode === "personal" ? DATA.personalPhotos : state.modalWorksList;
    if (!list.length) return;
    state.modalIndex = (state.modalIndex + delta + list.length) % list.length;
    state.modalPageIndex = 0;
    if (state.modalMode === "work") {
      const work = state.modalWorksList[state.modalIndex];
      state.pdfViewMode = work && work.pdfUrl ? (window.innerWidth <= 720 ? "flip" : "pdf") : "flip";
    }
    renderWorkModalContent();
  }

  function stepModalPage(delta) {
    if (state.modalMode !== "work") return;
    const work = state.modalWorksList[state.modalIndex];
    if (!work || !Array.isArray(work.pages)) return;
    const next = state.modalPageIndex + delta;
    if (next >= 0 && next < work.pages.length) {
      state.modalPageIndex = next;
      renderWorkModalContent();
    }
  }

  btnModePdf.addEventListener("click", () => {
    state.pdfViewMode = "pdf";
    renderWorkModalContent();
  });
  btnModeFlip.addEventListener("click", () => {
    state.pdfViewMode = "flip";
    renderWorkModalContent();
  });
  btnCloseModal.addEventListener("click", closeWorkModal);
  btnPrevWork.addEventListener("click", () => stepModalItem(-1));
  btnNextWork.addEventListener("click", () => stepModalItem(1));
  btnPrevPage.addEventListener("click", () => stepModalPage(-1));
  btnNextPage.addEventListener("click", () => stepModalPage(1));
  workModal.addEventListener("click", (e) => {
    if (e.target === workModal) closeWorkModal();
  });

  // --------------------------------------------------------------------------
  // MODAL 2: FULL-SCREEN CINEMA FOCUS MODAL (1 FILM AT A TIME)
  // --------------------------------------------------------------------------
  const filmModal = document.getElementById("film-modal");
  const cinemaVideoFrame = document.getElementById("cinema-video-frame");
  const cinemaCategory = document.getElementById("cinema-category");
  const cinemaMeta = document.getElementById("cinema-meta");
  const cinemaTitle = document.getElementById("cinema-title");
  const cinemaSubtitle = document.getElementById("cinema-subtitle");
  const cinemaRole = document.getElementById("cinema-role");
  const cinemaDesc = document.getElementById("cinema-desc");
  const cinemaYtLink = document.getElementById("cinema-yt-link");
  const cinemaPrevBtn = document.getElementById("cinema-prev-btn");
  const cinemaNextBtn = document.getElementById("cinema-next-btn");
  const cinemaCloseBtn = document.getElementById("cinema-close-btn");

  function openCinemaModal(filmIndex, triggerEl) {
    state.activeFilmIndex = filmIndex;
    state.lastFocusedEl = triggerEl || document.activeElement;
    renderCinemaContent(true);
    filmModal.hidden = false;
    document.body.classList.add("modal-open");
    cinemaCloseBtn.focus();
  }

  function closeCinemaModal() {
    filmModal.hidden = true;
    cinemaVideoFrame.innerHTML = "";
    state.activeFilmIndex = -1;
    document.body.classList.remove("modal-open");
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function renderCinemaContent(reloadVideo) {
    const film = DATA.films[state.activeFilmIndex];
    if (!film) return;
    const uiFilms = DATA.ui[state.lang].films;

    cinemaCategory.textContent = t(film.category);
    cinemaMeta.textContent = `${film.year} · ${film.duration}`;
    cinemaTitle.textContent = t(film.title);
    cinemaSubtitle.textContent = t(film.subtitle);
    if (cinemaRole) {
      if (film.role) {
        cinemaRole.innerHTML = `<span class="cinema-role-label">${escapeHtml(uiFilms.roleLabel)}</span><span class="cinema-role-value">${escapeHtml(t(film.role))}</span>`;
        cinemaRole.hidden = false;
      } else {
        cinemaRole.hidden = true;
      }
    }
    cinemaDesc.textContent = t(film.description);
    cinemaYtLink.href = film.url;
    cinemaPrevBtn.title = uiFilms.prevFilm;
    cinemaNextBtn.title = uiFilms.nextFilm;

    if (reloadVideo) {
      cinemaVideoFrame.innerHTML = `<iframe
        src="https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0&modestbranding=1"
        title="${escapeHtml(t(film.title))}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>`;
    }
  }

  function stepCinemaFilm(delta) {
    if (!DATA.films.length) return;
    state.activeFilmIndex = (state.activeFilmIndex + delta + DATA.films.length) % DATA.films.length;
    renderCinemaContent(true);
  }

  cinemaCloseBtn.addEventListener("click", closeCinemaModal);
  cinemaPrevBtn.addEventListener("click", () => stepCinemaFilm(-1));
  cinemaNextBtn.addEventListener("click", () => stepCinemaFilm(1));
  filmModal.addEventListener("click", (e) => {
    if (e.target === filmModal) closeCinemaModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!filmModal.hidden) {
      if (e.key === "Escape") closeCinemaModal();
      else if (e.key === "ArrowRight") stepCinemaFilm(1);
      else if (e.key === "ArrowLeft") stepCinemaFilm(-1);
      return;
    }
    if (!workModal.hidden) {
      const isFlip = state.modalMode === "work" && state.pdfViewMode === "flip";
      const work = state.modalWorksList[state.modalIndex];
      const hasPages = isFlip && work && Array.isArray(work.pages) && work.pages.length > 1;
      if (e.key === "Escape") closeWorkModal();
      else if (e.key === "ArrowRight") {
        if (hasPages) stepModalPage(1);
        else stepModalItem(1);
      } else if (e.key === "ArrowLeft") {
        if (hasPages) stepModalPage(-1);
        else stepModalItem(-1);
      }
    }
  });

  let touchStartX = 0;
  modalImageStage.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  modalImageStage.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) < 42) return;
      const isFlip = state.modalMode === "work" && state.pdfViewMode === "flip";
      const work = state.modalWorksList[state.modalIndex];
      const hasPages = isFlip && work && Array.isArray(work.pages) && work.pages.length > 1;
      if (dx < 0) {
        if (hasPages) stepModalPage(1);
        else stepModalItem(1);
      } else {
        if (hasPages) stepModalPage(-1);
        else stepModalItem(-1);
      }
    },
    { passive: true }
  );

  // --------------------------------------------------------------------------
  // CONTROLS: HEADER SCROLL STATE, LANGUAGE, THEME, MOBILE MENU, COPY EMAIL
  // --------------------------------------------------------------------------
  const siteHeader = document.getElementById("site-header");
  function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 30);
  }
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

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

  document.getElementById("copy-email-btn").addEventListener("click", () => {
    copyPrimaryEmail(document.getElementById("copy-email-label"));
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
  // AUTO-REFRESH AFTER 5 MINUTES IDLE / AWAY (SAFE FOR ACTIVE CINEMA PLAYBACK)
  // --------------------------------------------------------------------------
  function setupIdleAutoRefresh() {
    const IDLE_REFRESH_MS = 5 * 60 * 1000; // 5 menit
    let idleTimer = null;
    let hiddenSince = null;
    let lastActivityAt = 0;

    function triggerSafeRefresh() {
      // Jangan memutus pengunjung yang sedang menonton film di layar bioskop
      if (filmModal && !filmModal.hidden) {
        scheduleRefresh();
        return;
      }
      window.location.reload();
    }

    function scheduleRefresh() {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(triggerSafeRefresh, IDLE_REFRESH_MS);
    }

    function onUserActivity() {
      const now = Date.now();
      if (now - lastActivityAt < 1000) return;
      lastActivityAt = now;
      scheduleRefresh();
    }

    ["pointerdown", "keydown", "wheel", "touchstart", "mousemove", "scroll"].forEach((evt) => {
      window.addEventListener(evt, onUserActivity, { passive: true });
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        hiddenSince = Date.now();
        if (idleTimer) {
          clearTimeout(idleTimer);
          idleTimer = null;
        }
      } else {
        const awayMs = hiddenSince ? Date.now() - hiddenSince : 0;
        hiddenSince = null;
        if (awayMs >= IDLE_REFRESH_MS) {
          triggerSafeRefresh();
        } else {
          scheduleRefresh();
        }
      }
    });

    scheduleRefresh();
  }

  // --------------------------------------------------------------------------
  // INIT
  // --------------------------------------------------------------------------
  applyTheme(state.theme);
  applyLang(state.lang);
  setupObservers();
  setupIdleAutoRefresh();
})();
