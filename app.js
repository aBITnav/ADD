/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   ADD — 1,000+ Animated Dropdown Menus & Agentic Selectors Studio Engine
   Pure ES6 JavaScript · Zero Dependencies · 60fps Paged + IntersectionObserver
   ========================================================================== */

(function () {
  'use strict';

  const CATEGORIES = window.DROPDOWN_CATEGORIES || [];
  const SKINS = window.DESIGN_SKINS || [];
  const USE_CASES = window.USE_CASES || [];
  const CATALOG = window.DROPDOWN_CATALOG || window.DROPDOWN_ITEMS || [];
  const PAGES_BASE = window.ADD_PAGES_BASE || 'https://eabhisoft.github.io/ADD';

  const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));
  const SKIN_MAP = new Map(SKINS.map((s) => [s.id, s]));
  const USE_CASE_MAP = new Map(USE_CASES.map((u) => [u.id, u]));
  const CATALOG_MAP = new Map(CATALOG.map((item) => [item.id, item]));

  const PAGE_SIZE = 36;
  const PALETTE_STEP = 24;

  const FRAME_CONFIGS = {
    'ai-toolbar': {
      url: 'antigravity.studio / agent-session · live',
      meta: 'AI Agent Toolbar · Drop selectors above',
      bodyHtml: `
        <div class="mock-card">
          <div class="mock-card-title">✦ Agentic Reasoning Trace</div>
          <div class="mock-card-sub">Switch models, reasoning effort, MCP tools, or swarm roles live using the dropdowns in your composed toolbar above.</div>
        </div>
        <div class="mock-grid">
          <div class="mock-kpi"><strong>2.0M</strong><span>Context Window</span></div>
          <div class="mock-kpi"><strong>4 MCP</strong><span>Connected Tools</span></div>
          <div class="mock-kpi"><strong>60 fps</strong><span>Compositor Motion</span></div>
        </div>`
    },
    'saas-topbar': {
      url: 'app.acmecloud.io / org / overview',
      meta: 'SaaS Workspace Header · Live Interactive',
      bodyHtml: `
        <div class="mock-grid">
          <div class="mock-kpi"><strong>99.99%</strong><span>Global Uptime SLA</span></div>
          <div class="mock-kpi"><strong>14 ms</strong><span>us-east-1 Latency</span></div>
          <div class="mock-kpi"><strong>48</strong><span>Active Seats</span></div>
        </div>
        <div class="mock-card">
          <div class="mock-card-title">Enterprise Deployment Pipeline</div>
          <div class="mock-card-sub">Test workspace switchers, RBAC menus, region selectors, and rollout controls directly in this header.</div>
        </div>`
    },
    'ide-bar': {
      url: 'workbench://aBITnav/ADD · master',
      meta: 'IDE Command Bar · Dev Controls',
      bodyHtml: `
        <div class="mock-card">
          <div class="mock-card-title">{} skins.css — 10 Design System Themes</div>
          <div class="mock-card-sub">Line 42 · UTF-8 · Zero external JS libraries · 1,000 orthogonal animated dropdown components verified.</div>
        </div>
        <div class="mock-grid">
          <div class="mock-kpi"><strong>0 err</strong><span>Syntax &amp; Braces</span></div>
          <div class="mock-kpi"><strong>1,000</strong><span>Catalog Entries</span></div>
          <div class="mock-kpi"><strong>18 ms</strong><span>Filter Render</span></div>
        </div>`
    },
    'ecom-filter': {
      url: 'store.atelier.dev / collection / studio-gear',
      meta: 'E-Commerce Filter Bar · Storefront',
      bodyHtml: `
        <div class="mock-grid">
          <div class="mock-kpi"><strong>$289</strong><span>Reference Studio DAC</span></div>
          <div class="mock-kpi"><strong>$179</strong><span>Tactile 75% Keyboard</span></div>
          <div class="mock-kpi"><strong>$129</strong><span>Modular Desk Mat</span></div>
        </div>
        <div class="mock-card">
          <div class="mock-card-title">Storefront Facets &amp; Fulfillment</div>
          <div class="mock-card-sub">Preview sort orders, size selectors, currency switchers, and express delivery menus side by side.</div>
        </div>`
    },
    'mobile-screen': {
      url: 'ios-19 · control-sheet',
      meta: 'Mobile App Frame · 430px',
      bodyHtml: `
        <div class="mock-card">
          <div class="mock-card-title">◎ Mobile Action Header</div>
          <div class="mock-card-sub">Verify compact touch targets, upward pop-ups, and spring physics inside a 430px viewport.</div>
        </div>
        <div class="mock-grid">
          <div class="mock-kpi"><strong>120 Hz</strong><span>ProMotion</span></div>
          <div class="mock-kpi"><strong>Focus</strong><span>Deep Work</span></div>
        </div>`
    },
    'blank-glass': {
      url: 'stage://clean-glass-canvas',
      meta: 'Blank Presentation Stage',
      bodyHtml: `
        <div class="mock-card">
          <div class="mock-card-title">◇ Clean Presentation Stage</div>
          <div class="mock-card-sub">A neutral luminous stage to inspect shadows, backdrop-filter glass blurs, 3D perspectives, and custom accents cleanly.</div>
        </div>`
    }
  };

  const state = {
    theme: document.documentElement.getAttribute('data-theme') || 'dark',
    openMode: 'click',
    activeView: 'gallery',
    activeCategory: 'all',
    activeSkin: 'all',
    activeUseCase: 'all',
    searchQuery: '',
    currentPage: 1,
    extraPagesLoaded: 0,
    allExpanded: false,
    topZ: 240,
    // Studio Canvas state
    activeFrame: 'ai-toolbar',
    canvasItems: [],
    selectedSlotUid: null,
    paletteSearch: '',
    paletteUseCase: 'all',
    paletteSkin: 'all',
    paletteLimit: PALETTE_STEP,
    dragSourceSlotUid: null,
    // Export modal state
    modalMode: 'single', // 'single' | 'canvas'
    activeModalItem: null,
    activeModalTab: 'html',
    // Cached source assets
    dropdownsCssText: null,
    skinsCssText: null,
    llmsTxtContent: null,
    cardObserver: null
  };

  let uidCounter = 1;
  function nextSlotUid() {
    uidCounter += 1;
    return `slot-${Date.now().toString(36)}-${uidCounter}`;
  }

  // DOM References
  const el = {
    brandHomeLink: document.getElementById('brandHomeLink'),
    totalCountBadge: document.getElementById('totalCountBadge'),
    navCanvasCount: document.getElementById('navCanvasCount'),
    viewTabs: document.querySelectorAll('.view-tab'),
    viewGallery: document.getElementById('viewGallery'),
    viewStudio: document.getElementById('viewStudio'),
    viewAgentic: document.getElementById('viewAgentic'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    modeButtons: document.querySelectorAll('.mode-btn'),
    toggleAllBtn: document.getElementById('toggleAllBtn'),
    toggleAllIcon: document.getElementById('toggleAllIcon'),
    toggleAllLabel: document.getElementById('toggleAllLabel'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIcon: document.getElementById('themeIcon'),
    // Hero actions
    heroOpenStudioBtn: document.getElementById('heroOpenStudioBtn'),
    heroFilterAiBtn: document.getElementById('heroFilterAiBtn'),
    heroOpenAgenticBtn: document.getElementById('heroOpenAgenticBtn'),
    // Gallery filters & grid
    useCasePills: document.getElementById('useCasePills'),
    skinPills: document.getElementById('skinPills'),
    categoryPills: document.getElementById('categoryPills'),
    resultsCountText: document.getElementById('resultsCountText'),
    clearAllFiltersBtn: document.getElementById('clearAllFiltersBtn'),
    paginationTop: document.getElementById('paginationTop'),
    paginationBottom: document.getElementById('paginationBottom'),
    galleryGrid: document.getElementById('galleryGrid'),
    // Drop Dock
    dropDock: document.getElementById('dropDock'),
    dockDropTarget: document.getElementById('dockDropTarget'),
    dockStatusText: document.getElementById('dockStatusText'),
    dockChips: document.getElementById('dockChips'),
    dockExportBtn: document.getElementById('dockExportBtn'),
    dockOpenStudioBtn: document.getElementById('dockOpenStudioBtn'),
    dockCountNum: document.getElementById('dockCountNum'),
    // Studio Workbench
    studioClearBtn: document.getElementById('studioClearBtn'),
    studioExportBtn: document.getElementById('studioExportBtn'),
    presetButtons: document.querySelectorAll('[data-preset]'),
    paletteCountBadge: document.getElementById('paletteCountBadge'),
    paletteSearchInput: document.getElementById('paletteSearchInput'),
    paletteUseCaseSelect: document.getElementById('paletteUseCaseSelect'),
    paletteSkinSelect: document.getElementById('paletteSkinSelect'),
    paletteList: document.getElementById('paletteList'),
    paletteMoreBtn: document.getElementById('paletteMoreBtn'),
    frameSwitcher: document.getElementById('frameSwitcher'),
    studioAppFrame: document.getElementById('studioAppFrame'),
    frameUrlLabel: document.getElementById('frameUrlLabel'),
    frameMetaLabel: document.getElementById('frameMetaLabel'),
    canvasDropZone: document.getElementById('canvasDropZone'),
    frameMockBody: document.getElementById('frameMockBody'),
    inspectorSelectedBadge: document.getElementById('inspectorSelectedBadge'),
    inspectorBody: document.getElementById('inspectorBody'),
    // Agentic View
    agenticItemSelect: document.getElementById('agenticItemSelect'),
    agenticFrameworkSelect: document.getElementById('agenticFrameworkSelect'),
    agenticPromptOutput: document.getElementById('agenticPromptOutput'),
    copyAgenticPromptBtn: document.getElementById('copyAgenticPromptBtn'),
    llmsPreviewCode: document.getElementById('llmsPreviewCode'),
    copyLlmsTxtBtn: document.getElementById('copyLlmsTxtBtn'),
    // Export Modal
    codeModal: document.getElementById('codeModal'),
    modalIdBadge: document.getElementById('modalIdBadge'),
    modalTitle: document.getElementById('modalTitle'),
    modalCategoryBadge: document.getElementById('modalCategoryBadge'),
    modalSkinBadge: document.getElementById('modalSkinBadge'),
    modalUseCaseBadge: document.getElementById('modalUseCaseBadge'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalTabs: document.querySelectorAll('.modal-tab'),
    modalCopyBtn: document.getElementById('modalCopyBtn'),
    modalCopyLabel: document.getElementById('modalCopyLabel'),
    modalSecondaryCopyBtn: document.getElementById('modalSecondaryCopyBtn'),
    modalCodeContent: document.getElementById('modalCodeContent'),
    toastStack: document.getElementById('toastStack')
  };

  /* ------------------------------------------------------------------------
     Utilities & Clipboard
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    if (!el.toastStack) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
    el.toastStack.appendChild(toast);

    while (el.toastStack.children.length > 3) {
      el.toastStack.removeChild(el.toastStack.firstChild);
    }

    window.setTimeout(() => {
      toast.classList.add('is-leaving');
      window.setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 220);
    }, 2600);
  }

  async function copyTextToClipboard(text) {
    if (!text) return false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}

    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  function debounce(fn, waitMs) {
    let timer = null;
    return function (...args) {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => fn.apply(this, args), waitMs);
    };
  }

  /* ------------------------------------------------------------------------
     Theme, Open Mode & Studio View Persistence
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    if (el.themeIcon) {
      el.themeIcon.textContent = state.theme === 'dark' ? '☀' : '☾';
    }
    try {
      localStorage.setItem('add-theme', state.theme);
    } catch (e) {}
  }

  function applyOpenMode(mode) {
    state.openMode = mode === 'hover' ? 'hover' : 'click';
    document.body.setAttribute('data-open-mode', state.openMode);
    el.modeButtons.forEach((btn) => {
      const isMatch = btn.dataset.mode === state.openMode;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
    try {
      localStorage.setItem('add-open-mode', state.openMode);
    } catch (e) {}
  }

  function switchView(viewName) {
    const valid = ['gallery', 'studio', 'agentic'].includes(viewName) ? viewName : 'gallery';
    state.activeView = valid;
    document.body.setAttribute('data-view', valid);

    if (el.viewGallery) el.viewGallery.hidden = valid !== 'gallery';
    if (el.viewStudio) el.viewStudio.hidden = valid !== 'studio';
    if (el.viewAgentic) el.viewAgentic.hidden = valid !== 'agentic';

    el.viewTabs.forEach((tab) => {
      const isActive = tab.dataset.viewTarget === valid;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    if (valid === 'studio') {
      renderPalette();
      renderCanvas();
      renderInspector();
    } else if (valid === 'agentic') {
      loadLlmsPreview();
      updateAgenticPrompt();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ------------------------------------------------------------------------
     Dropdown Open / Close & Dynamic Z-Index Promotion
     ------------------------------------------------------------------------ */
  function setDropdownOpen(ddEl, isOpen) {
    if (!ddEl) return;
    const host = ddEl.closest('.dd-card, .canvas-slot');
    const trigger = ddEl.querySelector('.dd-trigger');

    if (isOpen) {
      ddEl.classList.add('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
      if (host) {
        state.topZ += 1;
        host.classList.add('has-open-dd');
        host.style.zIndex = String(state.topZ);
      }
    } else {
      ddEl.classList.remove('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (host) {
        host.classList.remove('has-open-dd');
        host.style.zIndex = '';
      }
      ddEl.querySelectorAll('.dd-has-sub.sub-open').forEach((sub) => {
        sub.classList.remove('sub-open');
      });
    }
  }

  function closeAllDropdowns(exceptDd) {
    document.querySelectorAll('.dd.is-open').forEach((dd) => {
      if (dd !== exceptDd) {
        setDropdownOpen(dd, false);
      }
    });
    if (!exceptDd && state.allExpanded) {
      state.allExpanded = false;
      syncExpandAllButton();
    }
  }

  function syncExpandAllButton() {
    if (!el.toggleAllBtn) return;
    el.toggleAllBtn.classList.toggle('is-active', state.allExpanded);
    el.toggleAllBtn.setAttribute('aria-pressed', String(state.allExpanded));
    if (el.toggleAllIcon) {
      el.toggleAllIcon.textContent = state.allExpanded ? '⊟' : '⊞';
    }
    if (el.toggleAllLabel) {
      el.toggleAllLabel.textContent = state.allExpanded ? 'Close Page' : 'Expand Page';
    }
  }

  /* ------------------------------------------------------------------------
     Dropdown HTML Builder (Combines Archetype .dd-XXX + Skin .skin-YYY)
     ------------------------------------------------------------------------ */
  function resolveItemWithOverrides(item, overrides) {
    if (!overrides) return item;
    const skinObj = SKIN_MAP.get(overrides.skin || item.skin) || SKIN_MAP.get(item.skin);
    return {
      ...item,
      triggerLabel: overrides.triggerLabel || item.triggerLabel,
      skin: skinObj ? skinObj.id : item.skin,
      skinCls: skinObj ? skinObj.cls : item.skinCls,
      skinName: skinObj ? skinObj.name : item.skinName,
      items: Array.isArray(overrides.customItems) && overrides.customItems.length > 0
        ? overrides.customItems
        : item.items
    };
  }

  function buildDropdownMarkup(rawItem, overrides) {
    const item = resolveItemWithOverrides(rawItem, overrides);
    const caretHtml = `<span class="dd-caret" aria-hidden="true">${item.cls === 'dd-063' ? '' : '▾'}</span>`;
    const extraSpeedAttr = overrides && overrides.speed && overrides.speed !== 'normal'
      ? ` data-speed="${escapeHtml(overrides.speed)}"`
      : '';
    const hasAccent = Boolean(overrides && overrides.accentColor);
    const accentCls = hasAccent ? ' has-custom-accent' : '';
    const accentStyle = hasAccent ? ` style="--dd-custom-accent:${escapeHtml(overrides.accentColor)}"` : '';
    const ddClasses = `dd ${item.cls} ${item.skinCls}${accentCls}`;

    // #081 Searchable Filter Menu
    if (item.interactive === 'search') {
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item" role="menuitem" data-label="${escapeHtml(entry.label)}">
            <span class="dd-item-main">
              <span class="dd-item-icon">${escapeHtml(entry.icon || '◈')}</span>
              <span>${escapeHtml(entry.label)}</span>
            </span>
            <span class="dd-item-meta">${escapeHtml(entry.meta || '')}</span>
          </button>`
        )
        .join('');
      return `
        <div class="${ddClasses}" data-dd-id="${escapeHtml(item.id)}"${extraSpeedAttr}${accentStyle}>
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span>${escapeHtml(item.triggerLabel)}</span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">
            <input type="text" class="dd-search-box" placeholder="Type to filter..." aria-label="Filter menu items">
            ${rows}
            <div class="dd-search-empty">No matching items</div>
          </div>
        </div>`;
    }

    // #082 Multi-Select Checkboxes
    if (item.interactive === 'multiselect') {
      const checkedCount = item.items.filter((x) => x.checked).length;
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item ${entry.checked ? 'is-checked' : ''}" role="menuitemcheckbox" aria-checked="${entry.checked ? 'true' : 'false'}" data-label="${escapeHtml(entry.label)}">
            <span class="dd-item-main">
              <span class="dd-check" aria-hidden="true">${entry.checked ? '✓' : ''}</span>
              <span>${escapeHtml(entry.label)}</span>
            </span>
            <span class="dd-item-meta">${escapeHtml(entry.meta || '')}</span>
          </button>`
        )
        .join('');
      return `
        <div class="${ddClasses}" data-dd-id="${escapeHtml(item.id)}"${extraSpeedAttr}${accentStyle}>
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span class="dd-multi-label">${escapeHtml(item.triggerLabel)} (${checkedCount})</span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">${rows}</div>
        </div>`;
    }

    // #083 Profile Card Menu
    if (item.interactive === 'profile') {
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item ${entry.danger ? 'is-danger' : ''}" role="menuitem" data-label="${escapeHtml(entry.label)}">
            <span class="dd-item-main">
              <span class="dd-item-icon">${escapeHtml(entry.icon || '◈')}</span>
              <span>${escapeHtml(entry.label)}</span>
            </span>
            <span class="dd-item-meta">${escapeHtml(entry.meta || '')}</span>
          </button>`
        )
        .join('');
      return `
        <div class="${ddClasses}" data-dd-id="${escapeHtml(item.id)}"${extraSpeedAttr}${accentStyle}>
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span class="dd-item-main">
              <span class="dd-avatar" aria-hidden="true">AJ</span>
              <span>${escapeHtml(item.triggerLabel)}</span>
            </span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">
            <div class="dd-profile-head">
              <span class="dd-avatar" aria-hidden="true">AJ</span>
              <div>
                <div class="dd-profile-name">Abhinav Jha</div>
                <div class="dd-profile-mail">${escapeHtml(item.useCaseName)}</div>
              </div>
            </div>
            ${rows}
          </div>
        </div>`;
    }

    // #084 Notification Drawer
    if (item.interactive === 'notifications') {
      const unreadCount = item.items.filter((x) => x.unread).length;
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item ${entry.unread ? 'is-unread' : ''}" role="menuitem" data-label="${escapeHtml(entry.label)}">
            <span class="dd-item-main">
              <span class="dd-item-icon">${escapeHtml(entry.icon || '●')}</span>
              <span class="dd-item-text">
                <span>${escapeHtml(entry.label)}</span>
                <span class="dd-item-sub">${escapeHtml(entry.sub || '')}</span>
              </span>
            </span>
          </button>`
        )
        .join('');
      return `
        <div class="${ddClasses}" data-dd-id="${escapeHtml(item.id)}"${extraSpeedAttr}${accentStyle}>
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span class="dd-item-main">
              <span>${escapeHtml(item.triggerLabel)}</span>
              <span class="dd-badge">${unreadCount}</span>
            </span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">
            <div class="dd-notif-head">
              <span>${escapeHtml(item.roleTitle)}</span>
              <button type="button" class="dd-mark-read">Mark all read</button>
            </div>
            ${rows}
          </div>
        </div>`;
    }

    // #085 Swatch Picker
    if (item.interactive === 'swatch') {
      const firstColor = (item.items[0] && item.items[0].color) || '#6366f1';
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item" role="menuitem" data-label="${escapeHtml(entry.label)}" data-color="${escapeHtml(entry.color || '#6366f1')}">
            <span class="dd-item-main">
              <span class="dd-swatch-dot" style="background:${escapeHtml(entry.color || '#6366f1')}"></span>
              <span>${escapeHtml(entry.label)}</span>
            </span>
            <span class="dd-item-meta">${escapeHtml(entry.meta || '')}</span>
          </button>`
        )
        .join('');
      return `
        <div class="${ddClasses}" data-dd-id="${escapeHtml(item.id)}"${extraSpeedAttr}${accentStyle}>
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span class="dd-item-main">
              <span class="dd-swatch-chip" style="background:${escapeHtml(firstColor)}" aria-hidden="true"></span>
              <span class="dd-swatch-label">${escapeHtml(item.triggerLabel)}</span>
            </span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">${rows}</div>
        </div>`;
    }

    // #086 Workspace Switcher
    if (item.interactive === 'workspace') {
      const firstBadge = (item.items[0] && item.items[0].icon) || 'A';
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item ${entry.active ? 'is-active' : ''}" role="menuitem" data-label="${escapeHtml(entry.label)}" data-badge="${escapeHtml(entry.icon || 'A')}">
            <span class="dd-item-main">
              <span class="dd-ws-badge">${escapeHtml(entry.icon || 'A')}</span>
              <span class="dd-item-text">
                <span>${escapeHtml(entry.label)}</span>
                <span class="dd-item-sub">${escapeHtml(entry.sub || '')}</span>
              </span>
            </span>
            <span class="dd-item-meta">${entry.active ? '✓' : ''}</span>
          </button>`
        )
        .join('');
      return `
        <div class="${ddClasses}" data-dd-id="${escapeHtml(item.id)}"${extraSpeedAttr}${accentStyle}>
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span class="dd-item-main">
              <span class="dd-ws-badge dd-ws-current">${escapeHtml(firstBadge)}</span>
              <span class="dd-ws-label">${escapeHtml(item.triggerLabel)}</span>
            </span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">${rows}</div>
        </div>`;
    }

    // #087 Status Selector
    if (item.interactive === 'status') {
      const firstColor = (item.items[0] && item.items[0].color) || '#22c55e';
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item" role="menuitem" data-label="${escapeHtml(entry.label)}" data-color="${escapeHtml(entry.color || '#22c55e')}">
            <span class="dd-item-main">
              <span class="dd-status-dot" style="background:${escapeHtml(entry.color || '#22c55e')};box-shadow:0 0 8px ${escapeHtml(entry.color || '#22c55e')}"></span>
              <span>${escapeHtml(entry.label)}</span>
            </span>
            <span class="dd-item-meta">${escapeHtml(entry.meta || '')}</span>
          </button>`
        )
        .join('');
      return `
        <div class="${ddClasses}" data-dd-id="${escapeHtml(item.id)}"${extraSpeedAttr}${accentStyle}>
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span class="dd-item-main">
              <span class="dd-status-dot dd-status-current" style="background:${escapeHtml(firstColor)};box-shadow:0 0 8px ${escapeHtml(firstColor)}" aria-hidden="true"></span>
              <span class="dd-status-label">${escapeHtml(item.triggerLabel)}</span>
            </span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">${rows}</div>
        </div>`;
    }

    // #088 Keyboard Shortcut Hints
    if (item.interactive === 'shortcuts') {
      const rows = item.items
        .map((entry) => {
          const kbds = (entry.keys || ['⌘', 'K']).map((k) => `<kbd>${escapeHtml(k)}</kbd>`).join('');
          return `
            <button type="button" class="dd-item" role="menuitem" data-label="${escapeHtml(entry.label)}">
              <span class="dd-item-main">
                <span class="dd-item-icon">${escapeHtml(entry.icon || '⌘')}</span>
                <span>${escapeHtml(entry.label)}</span>
              </span>
              <span class="dd-kbd-group">${kbds}</span>
            </button>`;
        })
        .join('');
      return `
        <div class="${ddClasses}" data-dd-id="${escapeHtml(item.id)}"${extraSpeedAttr}${accentStyle}>
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span>${escapeHtml(item.triggerLabel)}</span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">${rows}</div>
        </div>`;
    }

    // #089 Split Action Button
    if (item.interactive === 'split') {
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item" role="menuitem" data-label="${escapeHtml(entry.label)}">
            <span class="dd-item-main">
              <span class="dd-item-icon">${escapeHtml(entry.icon || '◈')}</span>
              <span>${escapeHtml(entry.label)}</span>
            </span>
            <span class="dd-item-meta">${escapeHtml(entry.meta || '')}</span>
          </button>`
        )
        .join('');
      return `
        <div class="${ddClasses}" data-dd-id="${escapeHtml(item.id)}"${extraSpeedAttr}${accentStyle}>
          <div class="dd-split-wrap">
            <button type="button" class="dd-split-primary">${escapeHtml(item.triggerLabel)}</button>
            <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false" aria-label="More options">
              ${caretHtml}
            </button>
          </div>
          <div class="dd-menu" role="menu">${rows}</div>
        </div>`;
    }

    // #090 Nested Submenu
    if (item.interactive === 'nested') {
      const rows = item.items
        .map((entry) => {
          if (entry.submenu) {
            const subRows = entry.submenu
              .map(
                (sub) => `
                <button type="button" class="dd-item" role="menuitem" data-label="${escapeHtml(entry.label)} › ${escapeHtml(sub.label)}">
                  <span>${escapeHtml(sub.label)}</span>
                  <span class="dd-item-meta">${escapeHtml(sub.meta || '')}</span>
                </button>`
              )
              .join('');
            return `
              <div class="dd-has-sub">
                <button type="button" class="dd-item dd-sub-trigger" aria-haspopup="menu">
                  <span class="dd-item-main">
                    <span class="dd-item-icon">${escapeHtml(entry.icon || '❖')}</span>
                    <span>${escapeHtml(entry.label)}</span>
                  </span>
                  <span class="dd-item-meta">▸</span>
                </button>
                <div class="dd-submenu" role="menu">${subRows}</div>
              </div>`;
          }
          return `
            <button type="button" class="dd-item" role="menuitem" data-label="${escapeHtml(entry.label)}">
              <span class="dd-item-main">
                <span class="dd-item-icon">${escapeHtml(entry.icon || '◈')}</span>
                <span>${escapeHtml(entry.label)}</span>
              </span>
              <span class="dd-item-meta">${escapeHtml(entry.meta || '')}</span>
            </button>`;
        })
        .join('');
      return `
        <div class="${ddClasses}" data-dd-id="${escapeHtml(item.id)}"${extraSpeedAttr}${accentStyle}>
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span>${escapeHtml(item.triggerLabel)}</span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">${rows}</div>
        </div>`;
    }

    // Standard Animated Dropdown (90 archetypes)
    const rows = item.items
      .map((entry) => {
        const iconPart = entry.icon
          ? `<span class="dd-item-icon" aria-hidden="true">${escapeHtml(entry.icon)}</span>`
          : '';
        const textPart = entry.sub
          ? `<span class="dd-item-text"><span>${escapeHtml(entry.label)}</span><span class="dd-item-sub">${escapeHtml(entry.sub)}</span></span>`
          : `<span>${escapeHtml(entry.label)}</span>`;
        const metaPart = entry.meta
          ? `<span class="dd-item-meta">${escapeHtml(entry.meta)}</span>`
          : '';
        return `
          <button type="button" class="dd-item ${entry.danger ? 'is-danger' : ''}" role="menuitem" data-label="${escapeHtml(entry.label)}">
            <span class="dd-item-main">${iconPart}${textPart}</span>
            ${metaPart}
          </button>`;
      })
      .join('');

    return `
      <div class="${ddClasses}" data-dd-id="${escapeHtml(item.id)}"${extraSpeedAttr}${accentStyle}>
        <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
          <span>${escapeHtml(item.triggerLabel)}</span>
          ${caretHtml}
        </button>
        <div class="dd-menu" role="menu">${rows}</div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Per-Dropdown Interactive Behavior Wiring (Gallery & Studio Canvas)
     ------------------------------------------------------------------------ */
  function attachDropdownBehavior(containerEl, item) {
    const ddEl = containerEl.querySelector('.dd');
    const trigger = containerEl.querySelector('.dd-trigger');
    if (!ddEl || !trigger) return;

    let hoverCloseTimer = null;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !ddEl.classList.contains('is-open');
      if (willOpen && !state.allExpanded) {
        closeAllDropdowns(ddEl);
      }
      setDropdownOpen(ddEl, willOpen);
      if (willOpen && item.interactive === 'search') {
        const input = ddEl.querySelector('.dd-search-box');
        if (input) window.setTimeout(() => input.focus(), 60);
      }
    });

    ddEl.addEventListener('mouseenter', () => {
      if (state.openMode !== 'hover') return;
      if (hoverCloseTimer) {
        window.clearTimeout(hoverCloseTimer);
        hoverCloseTimer = null;
      }
      if (!state.allExpanded) {
        closeAllDropdowns(ddEl);
      }
      setDropdownOpen(ddEl, true);
    });

    ddEl.addEventListener('mouseleave', () => {
      if (state.openMode !== 'hover' || state.allExpanded) return;
      hoverCloseTimer = window.setTimeout(() => {
        setDropdownOpen(ddEl, false);
      }, 160);
    });

    if (item.interactive === 'search') {
      const searchBox = ddEl.querySelector('.dd-search-box');
      const emptyMsg = ddEl.querySelector('.dd-search-empty');
      if (searchBox) {
        searchBox.addEventListener('click', (e) => e.stopPropagation());
        searchBox.addEventListener('input', () => {
          const term = searchBox.value.trim().toLowerCase();
          let visible = 0;
          ddEl.querySelectorAll('.dd-item').forEach((row) => {
            const match = (row.dataset.label || '').toLowerCase().includes(term);
            row.classList.toggle('is-hidden', !match);
            if (match) visible += 1;
          });
          if (emptyMsg) emptyMsg.style.display = visible === 0 ? 'block' : 'none';
        });
      }
    }

    if (item.interactive === 'notifications') {
      const markBtn = ddEl.querySelector('.dd-mark-read');
      if (markBtn) {
        markBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          ddEl.querySelectorAll('.dd-item.is-unread').forEach((row) => {
            row.classList.remove('is-unread');
            const ic = row.querySelector('.dd-item-icon');
            if (ic) ic.textContent = '○';
          });
          const badge = ddEl.querySelector('.dd-badge');
          if (badge) badge.textContent = '0';
          showToast(`#${item.code} ${item.roleTitle} → All marked read`);
        });
      }
    }

    if (item.interactive === 'split') {
      const primaryBtn = ddEl.querySelector('.dd-split-primary');
      if (primaryBtn) {
        primaryBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          showToast(`#${item.code} → Primary action: ${primaryBtn.textContent.trim()}`);
        });
      }
    }

    if (item.interactive === 'nested') {
      const subTrigger = ddEl.querySelector('.dd-sub-trigger');
      if (subTrigger) {
        subTrigger.addEventListener('click', (e) => {
          e.stopPropagation();
          const holder = subTrigger.closest('.dd-has-sub');
          if (holder) holder.classList.toggle('sub-open');
        });
      }
    }

    ddEl.querySelectorAll('.dd-item:not(.dd-sub-trigger)').forEach((row) => {
      row.addEventListener('click', (e) => {
        e.stopPropagation();
        const label = row.dataset.label || row.textContent.trim();

        if (item.interactive === 'multiselect') {
          const checked = !row.classList.contains('is-checked');
          row.classList.toggle('is-checked', checked);
          row.setAttribute('aria-checked', String(checked));
          const box = row.querySelector('.dd-check');
          if (box) box.textContent = checked ? '✓' : '';
          const totalChecked = ddEl.querySelectorAll('.dd-item.is-checked').length;
          const lbl = ddEl.querySelector('.dd-multi-label');
          if (lbl) lbl.textContent = `${item.triggerLabel} (${totalChecked})`;
          showToast(`#${item.code} → ${checked ? 'Selected' : 'Removed'} "${label}"`);
          return;
        }

        if (item.interactive === 'swatch') {
          const color = row.dataset.color || '#6366f1';
          const chip = ddEl.querySelector('.dd-swatch-chip');
          const lbl = ddEl.querySelector('.dd-swatch-label');
          if (chip) chip.style.background = color;
          if (lbl) lbl.textContent = label;
        }

        if (item.interactive === 'workspace') {
          ddEl.querySelectorAll('.dd-item').forEach((r) => {
            r.classList.remove('is-active');
            const m = r.querySelector('.dd-item-meta');
            if (m) m.textContent = '';
          });
          row.classList.add('is-active');
          const m = row.querySelector('.dd-item-meta');
          if (m) m.textContent = '✓';
          const badgeEl = ddEl.querySelector('.dd-ws-current');
          const labelEl = ddEl.querySelector('.dd-ws-label');
          if (badgeEl) badgeEl.textContent = row.dataset.badge || 'W';
          if (labelEl) labelEl.textContent = label;
        }

        if (item.interactive === 'status') {
          const color = row.dataset.color || '#22c55e';
          const dot = ddEl.querySelector('.dd-status-current');
          const lbl = ddEl.querySelector('.dd-status-label');
          if (dot) {
            dot.style.background = color;
            dot.style.boxShadow = `0 0 10px ${color}`;
          }
          if (lbl) lbl.textContent = label;
        }

        showToast(`#${item.code} ${item.roleTitle} → "${label}"`);
        if (!state.allExpanded) {
          setDropdownOpen(ddEl, false);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Filtering, Facets, Pagination (36 per page) & IntersectionObserver
     ------------------------------------------------------------------------ */
  function getFilteredItems() {
    const q = state.searchQuery.trim().toLowerCase();
    return CATALOG.filter((item) => {
      if (state.activeUseCase !== 'all' && item.useCase !== state.activeUseCase) return false;
      if (state.activeSkin !== 'all' && item.skin !== state.activeSkin) return false;
      if (state.activeCategory !== 'all' && item.category !== state.activeCategory) return false;
      if (!q) return true;
      const cat = CATEGORY_MAP.get(item.category);
      const haystack = [
        item.id,
        `#${item.code}`,
        item.code,
        item.cls,
        item.skinCls,
        item.name,
        item.roleTitle,
        item.triggerLabel,
        item.skinName,
        item.useCaseName,
        item.motion,
        cat ? cat.name : '',
        (item.tags || []).join(' ')
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function hasActiveFilters() {
    return (
      state.activeUseCase !== 'all' ||
      state.activeSkin !== 'all' ||
      state.activeCategory !== 'all' ||
      state.searchQuery.trim().length > 0
    );
  }

  function resetAllFilters() {
    state.activeUseCase = 'all';
    state.activeSkin = 'all';
    state.activeCategory = 'all';
    state.searchQuery = '';
    state.currentPage = 1;
    state.extraPagesLoaded = 0;
    if (el.searchInput) el.searchInput.value = '';
    if (el.searchClearBtn) el.searchClearBtn.classList.remove('is-visible');
    renderFilterFacets();
    renderGallery();
  }

  function renderFilterFacets() {
    // 1. Use Case Pills
    if (el.useCasePills) {
      const pills = [
        `<button type="button" class="filter-pill ${state.activeUseCase === 'all' ? 'is-active' : ''}" data-usecase="all" role="tab" aria-selected="${state.activeUseCase === 'all'}">
          <span>All Domains</span>
          <span class="pill-count">${CATALOG.length}</span>
        </button>`
      ];
      USE_CASES.forEach((uc) => {
        const active = state.activeUseCase === uc.id;
        const featuredCls = uc.featured && !active ? ' is-featured' : '';
        pills.push(`
          <button type="button" class="filter-pill${featuredCls} ${active ? 'is-active' : ''}" data-usecase="${uc.id}" role="tab" aria-selected="${active}">
            <span aria-hidden="true">${escapeHtml(uc.icon)}</span>
            <span>${escapeHtml(uc.shortName)}</span>
            <span class="pill-count">100</span>
          </button>`);
      });
      el.useCasePills.innerHTML = pills.join('');
    }

    // 2. Design Skin Pills
    if (el.skinPills) {
      const pills = [
        `<button type="button" class="filter-pill ${state.activeSkin === 'all' ? 'is-active' : ''}" data-skin="all" role="tab" aria-selected="${state.activeSkin === 'all'}">
          <span>All Skins</span>
          <span class="pill-count">10</span>
        </button>`
      ];
      SKINS.forEach((sk) => {
        const active = state.activeSkin === sk.id;
        pills.push(`
          <button type="button" class="filter-pill ${active ? 'is-active' : ''}" data-skin="${sk.id}" role="tab" aria-selected="${active}">
            <span class="skin-swatch-dot" style="background:${sk.swatch}" aria-hidden="true"></span>
            <span>${escapeHtml(sk.name)}</span>
          </button>`);
      });
      el.skinPills.innerHTML = pills.join('');
    }

    // 3. Animation Category Pills
    if (el.categoryPills) {
      const pills = [
        `<button type="button" class="filter-pill ${state.activeCategory === 'all' ? 'is-active' : ''}" data-category="all" role="tab" aria-selected="${state.activeCategory === 'all'}">
          <span>All Motions</span>
          <span class="pill-count">100</span>
        </button>`
      ];
      CATEGORIES.forEach((cat) => {
        const active = state.activeCategory === cat.id;
        pills.push(`
          <button type="button" class="filter-pill ${active ? 'is-active' : ''}" data-category="${cat.id}" role="tab" aria-selected="${active}">
            <span class="pill-dot" style="background:${cat.accent}" aria-hidden="true"></span>
            <span>${escapeHtml(cat.name)}</span>
          </button>`);
      });
      el.categoryPills.innerHTML = pills.join('');
    }
  }

  function buildPaginationHtml(totalItems, totalPages, startIdx, endIdx) {
    if (totalItems === 0 || totalPages <= 1) return '';

    const pageNums = new Set([1, totalPages, state.currentPage]);
    for (let d = -2; d <= 2; d += 1) {
      const p = state.currentPage + d;
      if (p >= 1 && p <= totalPages) pageNums.add(p);
    }
    const sorted = Array.from(pageNums).sort((a, b) => a - b);

    let numsHtml = '';
    let prev = 0;
    sorted.forEach((p) => {
      if (prev && p - prev > 1) {
        numsHtml += `<span class="page-ellipsis" aria-hidden="true">…</span>`;
      }
      numsHtml += `<button type="button" class="page-btn ${p === state.currentPage ? 'is-active' : ''}" data-page="${p}" aria-current="${p === state.currentPage ? 'page' : 'false'}">${p}</button>`;
      prev = p;
    });

    const hasMoreToAppend = endIdx < totalItems;
    const nextBatch = Math.min(PAGE_SIZE, totalItems - endIdx);

    return `
      <div class="page-controls">
        <button type="button" class="page-btn" data-page="${state.currentPage - 1}" ${state.currentPage <= 1 ? 'disabled' : ''}>← Prev</button>
        ${numsHtml}
        <button type="button" class="page-btn" data-page="${state.currentPage + 1}" ${state.currentPage >= totalPages ? 'disabled' : ''}>Next →</button>
      </div>
      <div class="page-controls">
        ${
          hasMoreToAppend
            ? `<button type="button" class="load-more-btn" data-load-more="true">+ Load ${nextBatch} More</button>`
            : `<span class="results-meta" style="margin:0;">End of results (${totalItems.toLocaleString()})</span>`
        }
      </div>`;
  }

  function setupCardObserver() {
    if (state.cardObserver) {
      state.cardObserver.disconnect();
      state.cardObserver = null;
    }
    if (typeof window.IntersectionObserver !== 'function') return;

    state.cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.dataset.offscreen = entry.isIntersecting ? 'false' : 'true';
        });
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );
  }

  function renderGallery() {
    if (!el.galleryGrid) return;
    const filtered = getFilteredItems();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.currentPage > totalPages) {
      state.currentPage = 1;
      state.extraPagesLoaded = 0;
    }

    const startIdx = (state.currentPage - 1) * PAGE_SIZE;
    const endIdx = Math.min(total, startIdx + PAGE_SIZE * (1 + state.extraPagesLoaded));
    const slice = filtered.slice(startIdx, endIdx);

    if (el.clearAllFiltersBtn) {
      el.clearAllFiltersBtn.style.display = hasActiveFilters() ? 'inline-flex' : 'none';
    }

    if (el.resultsCountText) {
      if (total === 0) {
        el.resultsCountText.textContent = `Showing 0 of ${CATALOG.length.toLocaleString()} styles`;
      } else {
        el.resultsCountText.textContent = `Showing ${startIdx + 1}–${endIdx} of ${total.toLocaleString()} styles${total < CATALOG.length ? ` (filtered from ${CATALOG.length.toLocaleString()})` : ''}`;
      }
    }

    const pagHtml = buildPaginationHtml(total, totalPages, startIdx, endIdx);
    if (el.paginationTop) el.paginationTop.innerHTML = pagHtml;
    if (el.paginationBottom) el.paginationBottom.innerHTML = pagHtml;

    if (total === 0) {
      el.galleryGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching dropdown styles found</h3>
          <p>Try searching for "Model Router", "Glass", "Cyber", "Brutalist", "Git Branch", or reset your filters.</p>
          <button type="button" class="studio-btn is-active" id="resetFiltersEmptyBtn">Reset All Filters</button>
        </div>`;
      const resetBtn = document.getElementById('resetFiltersEmptyBtn');
      if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
      return;
    }

    setupCardObserver();
    const fragment = document.createDocumentFragment();

    slice.forEach((item) => {
      const cat = CATEGORY_MAP.get(item.category);
      const skin = SKIN_MAP.get(item.skin);
      const uc = USE_CASE_MAP.get(item.useCase);

      const card = document.createElement('article');
      card.className = 'dd-card';
      card.dataset.id = item.id;
      card.dataset.offscreen = 'false';
      card.setAttribute('draggable', 'true');

      card.innerHTML = `
        <div class="card-head">
          <div class="card-meta">
            <div class="card-title-row">
              <span class="drag-grip" title="Drag into Drag & Drop Studio Dock" aria-hidden="true">⋮⋮</span>
              <span class="card-id">#${item.code}</span>
              <h3 class="card-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</h3>
            </div>
            <div class="card-badges-row">
              <span class="usecase-badge ${item.useCase === 'ai-agentic' ? 'is-ai' : ''}">
                <span aria-hidden="true">${escapeHtml(uc ? uc.icon : '◈')}</span>
                <span>${escapeHtml(uc ? uc.shortName : item.useCaseName)}</span>
              </span>
              <span class="skin-badge">
                <span class="skin-swatch-dot" style="width:8px;height:8px;background:${skin ? skin.swatch : '#818cf8'}" aria-hidden="true"></span>
                <span>${escapeHtml(skin ? skin.shortLabel : item.skinName)}</span>
              </span>
              <span class="cat-mini-badge">${escapeHtml(cat ? cat.shortName : item.category)}</span>
            </div>
          </div>
          <div class="card-actions">
            <button type="button" class="card-action-btn is-add" data-add-canvas="${item.id}" title="Add to Drag & Drop Canvas">+ Canvas</button>
            <button type="button" class="card-action-btn" data-copy-id="${item.id}" title="Export HTML, React, Web Component or Agentic JSON">&lt;/&gt;</button>
          </div>
        </div>
        <div class="card-stage" data-stage="${escapeHtml(item.stageTheme || 'default')}">
          ${buildDropdownMarkup(item)}
        </div>
        <div class="card-foot">
          <p class="card-desc">${escapeHtml(item.desc)}</p>
          <div class="card-motion-row">
            <span class="motion-badge">${escapeHtml(item.motion)}</span>
            <span class="card-class-name">.${item.cls}.${item.skinCls}</span>
          </div>
        </div>`;

      attachDropdownBehavior(card, item);

      // HTML5 Drag & Drop from Gallery Card -> Sticky Drop Dock
      card.addEventListener('dragstart', (e) => {
        card.classList.add('is-dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'copy';
          e.dataTransfer.setData('text/plain', item.id);
          e.dataTransfer.setData('application/x-add-item', item.id);
        }
        if (el.dockStatusText) {
          el.dockStatusText.textContent = `Drop "${item.name}" onto dock to add to Canvas!`;
        }
      });

      card.addEventListener('dragend', () => {
        card.classList.remove('is-dragging');
        if (el.dropDock) el.dropDock.classList.remove('is-drag-over');
        if (el.dockStatusText) {
          el.dockStatusText.textContent = 'Drop any dropdown card here or click "+ Canvas"';
        }
      });

      const addBtn = card.querySelector('[data-add-canvas]');
      if (addBtn) {
        addBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          addItemToCanvas(item.id);
        });
      }

      const exportBtn = card.querySelector('[data-copy-id]');
      if (exportBtn) {
        exportBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          openSingleExportModal(item);
        });
      }

      if (state.allExpanded) {
        setDropdownOpen(card.querySelector('.dd'), true);
      }

      if (state.cardObserver) {
        state.cardObserver.observe(card);
      }

      fragment.appendChild(card);
    });

    el.galleryGrid.innerHTML = '';
    el.galleryGrid.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     Drag & Drop Studio Canvas State, Persistence & Presets
     ------------------------------------------------------------------------ */
  function createCanvasSlot(itemId, customProps) {
    const item = CATALOG_MAP.get(itemId);
    if (!item) return null;
    return {
      uid: nextSlotUid(),
      itemId: item.id,
      triggerLabel: (customProps && customProps.triggerLabel) || item.triggerLabel,
      skin: (customProps && customProps.skin) || item.skin,
      accentColor: (customProps && customProps.accentColor) || '',
      scale: (customProps && customProps.scale) || 1,
      speed: (customProps && customProps.speed) || 'normal',
      customItems: (customProps && customProps.customItems) || null
    };
  }

  function saveCanvasState() {
    try {
      localStorage.setItem(
        'add-studio-canvas-v2',
        JSON.stringify({
          frame: state.activeFrame,
          items: state.canvasItems
        })
      );
    } catch (e) {}
  }

  function loadPreset(presetKey, silent) {
    const presets = {
      'ai-agent': {
        frame: 'ai-toolbar',
        ids: CATALOG.filter((x) => x.useCase === 'ai-agentic').slice(0, 4).map((x) => x.id)
      },
      'ide-bar': {
        frame: 'ide-bar',
        ids: CATALOG.filter((x) => x.useCase === 'developer-ide').slice(0, 4).map((x) => x.id)
      },
      'saas-nav': {
        frame: 'saas-topbar',
        ids: CATALOG.filter((x) => x.useCase === 'saas-cloud').slice(0, 4).map((x) => x.id)
      }
    };
    const preset = presets[presetKey] || presets['ai-agent'];
    state.activeFrame = preset.frame;
    state.canvasItems = preset.ids.map((id) => createCanvasSlot(id)).filter(Boolean);
    state.selectedSlotUid = state.canvasItems[0] ? state.canvasItems[0].uid : null;
    saveCanvasState();
    syncCanvasBadges();
    renderDock();
    if (state.activeView === 'studio') {
      applyStudioFrame(state.activeFrame);
      renderCanvas();
      renderInspector();
    }
    if (!silent) {
      showToast(`Loaded "${presetKey}" starter kit (${state.canvasItems.length} dropdowns)`);
    }
  }

  function restoreCanvasState() {
    try {
      const raw = localStorage.getItem('add-studio-canvas-v2');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
          const valid = parsed.items.filter((s) => s && CATALOG_MAP.has(s.itemId));
          if (valid.length > 0) {
            state.activeFrame = FRAME_CONFIGS[parsed.frame] ? parsed.frame : 'ai-toolbar';
            state.canvasItems = valid;
            state.selectedSlotUid = valid[0].uid;
            syncCanvasBadges();
            renderDock();
            return;
          }
        }
      }
    } catch (e) {}
    loadPreset('ai-agent', true);
  }

  function syncCanvasBadges() {
    const count = state.canvasItems.length;
    if (el.navCanvasCount) el.navCanvasCount.textContent = String(count);
    if (el.dockCountNum) el.dockCountNum.textContent = String(count);
  }

  function addItemToCanvas(itemId) {
    const slot = createCanvasSlot(itemId);
    if (!slot) return;
    if (state.canvasItems.length >= 12) {
      showToast('Canvas holds up to 12 dropdowns — remove one to add more.');
      return;
    }
    state.canvasItems.push(slot);
    state.selectedSlotUid = slot.uid;
    saveCanvasState();
    syncCanvasBadges();
    renderDock();
    if (state.activeView === 'studio') {
      renderCanvas();
      renderInspector();
    }
    const item = CATALOG_MAP.get(itemId);
    showToast(`Added #${item.code} ${item.roleTitle} to Drag & Drop Canvas`);
  }

  function removeSlotFromCanvas(uid) {
    state.canvasItems = state.canvasItems.filter((s) => s.uid !== uid);
    if (state.selectedSlotUid === uid) {
      state.selectedSlotUid = state.canvasItems[0] ? state.canvasItems[0].uid : null;
    }
    saveCanvasState();
    syncCanvasBadges();
    renderDock();
    if (state.activeView === 'studio') {
      renderCanvas();
      renderInspector();
    }
  }

  function moveCanvasSlot(uid, delta) {
    const idx = state.canvasItems.findIndex((s) => s.uid === uid);
    if (idx === -1) return;
    const targetIdx = idx + delta;
    if (targetIdx < 0 || targetIdx >= state.canvasItems.length) return;
    const [moved] = state.canvasItems.splice(idx, 1);
    state.canvasItems.splice(targetIdx, 0, moved);
    saveCanvasState();
    renderDock();
    renderCanvas();
  }

  function reorderCanvasSlotToTarget(sourceUid, targetUid) {
    if (!sourceUid || !targetUid || sourceUid === targetUid) return;
    const fromIdx = state.canvasItems.findIndex((s) => s.uid === sourceUid);
    const toIdx = state.canvasItems.findIndex((s) => s.uid === targetUid);
    if (fromIdx === -1 || toIdx === -1) return;
    const [moved] = state.canvasItems.splice(fromIdx, 1);
    state.canvasItems.splice(toIdx, 0, moved);
    saveCanvasState();
    renderDock();
    renderCanvas();
  }

  function renderDock() {
    if (!el.dockChips) return;
    if (state.canvasItems.length === 0) {
      el.dockChips.innerHTML = `<span class="dock-chip" style="opacity:0.7;">Canvas empty — drag cards here</span>`;
      return;
    }
    el.dockChips.innerHTML = state.canvasItems
      .map((slot) => {
        const item = CATALOG_MAP.get(slot.itemId);
        if (!item) return '';
        return `
          <span class="dock-chip">
            <span>#${item.code} ${escapeHtml(slot.triggerLabel)}</span>
            <button type="button" class="dock-chip-remove" data-dock-remove="${slot.uid}" aria-label="Remove ${escapeHtml(slot.triggerLabel)}">✕</button>
          </span>`;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Studio Palette, Live App Frame & Property Inspector
     ------------------------------------------------------------------------ */
  function populateStudioSelects() {
    if (el.paletteUseCaseSelect) {
      el.paletteUseCaseSelect.innerHTML = [
        `<option value="all">All 10 Domains</option>`,
        ...USE_CASES.map((u) => `<option value="${u.id}">${escapeHtml(u.name)}</option>`)
      ].join('');
    }
    if (el.paletteSkinSelect) {
      el.paletteSkinSelect.innerHTML = [
        `<option value="all">All 10 Skins</option>`,
        ...SKINS.map((s) => `<option value="${s.id}">${escapeHtml(s.name)}</option>`)
      ].join('');
    }
    if (el.agenticItemSelect) {
      const featured = [
        ...CATALOG.filter((x) => x.useCase === 'ai-agentic').slice(0, 12),
        ...CATALOG.filter((x) => x.useCase !== 'ai-agentic').slice(0, 18)
      ];
      el.agenticItemSelect.innerHTML = featured
        .map((it) => `<option value="${it.id}">#${it.code} · ${escapeHtml(it.name)}</option>`)
        .join('');
    }
  }

  function getFilteredPaletteItems() {
    const q = state.paletteSearch.trim().toLowerCase();
    return CATALOG.filter((item) => {
      if (state.paletteUseCase !== 'all' && item.useCase !== state.paletteUseCase) return false;
      if (state.paletteSkin !== 'all' && item.skin !== state.paletteSkin) return false;
      if (!q) return true;
      return `${item.id} #${item.code} ${item.name} ${item.triggerLabel} ${item.skinName} ${item.useCaseName}`
        .toLowerCase()
        .includes(q);
    });
  }

  function renderPalette() {
    if (!el.paletteList) return;
    const matches = getFilteredPaletteItems();
    if (el.paletteCountBadge) el.paletteCountBadge.textContent = matches.length.toLocaleString();
    const visible = matches.slice(0, state.paletteLimit);

    if (visible.length === 0) {
      el.paletteList.innerHTML = `<div class="inspector-empty">No matching components in palette.</div>`;
    } else {
      el.paletteList.innerHTML = visible
        .map(
          (item) => `
          <div class="palette-item" draggable="true" data-palette-id="${item.id}">
            <div class="palette-item-info">
              <div class="palette-item-title" title="${escapeHtml(item.name)}">#${item.code} ${escapeHtml(item.name)}</div>
              <div class="palette-item-meta">${escapeHtml(item.useCaseName)} · ${escapeHtml(item.skinName)}</div>
            </div>
            <button type="button" class="palette-add-btn" data-palette-add="${item.id}">+ Add</button>
          </div>`
        )
        .join('');

      el.paletteList.querySelectorAll('.palette-item').forEach((row) => {
        row.addEventListener('dragstart', (e) => {
          const id = row.dataset.paletteId;
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = 'copy';
            e.dataTransfer.setData('text/plain', id);
            e.dataTransfer.setData('application/x-add-item', id);
          }
        });
      });
    }

    if (el.paletteMoreBtn) {
      el.paletteMoreBtn.style.display = visible.length < matches.length ? 'inline-flex' : 'none';
    }
  }

  function applyStudioFrame(frameKey) {
    const key = FRAME_CONFIGS[frameKey] ? frameKey : 'ai-toolbar';
    state.activeFrame = key;
    const cfg = FRAME_CONFIGS[key];

    if (el.studioAppFrame) {
      el.studioAppFrame.className = `app-frame frame-${key}`;
    }
    if (el.frameUrlLabel) el.frameUrlLabel.textContent = cfg.url;
    if (el.frameMetaLabel) el.frameMetaLabel.textContent = cfg.meta;
    if (el.frameMockBody) el.frameMockBody.innerHTML = cfg.bodyHtml;

    if (el.frameSwitcher) {
      el.frameSwitcher.querySelectorAll('.frame-tab').forEach((btn) => {
        const active = btn.dataset.frame === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
    }
    saveCanvasState();
  }

  function renderCanvas() {
    if (!el.canvasDropZone) return;
    if (state.canvasItems.length === 0) {
      el.canvasDropZone.innerHTML = `
        <div class="canvas-empty">
          <strong>Drop any dropdown here</strong> from the left palette (or click a starter kit above) to build a live interactive toolbar.
        </div>`;
      return;
    }

    const fragment = document.createDocumentFragment();

    state.canvasItems.forEach((slot, idx) => {
      const item = CATALOG_MAP.get(slot.itemId);
      if (!item) return;

      const slotEl = document.createElement('div');
      slotEl.className = `canvas-slot ${slot.uid === state.selectedSlotUid ? 'is-selected' : ''}`;
      slotEl.dataset.slotUid = slot.uid;
      slotEl.setAttribute('draggable', 'true');

      slotEl.innerHTML = `
        <div class="slot-controls">
          <button type="button" class="slot-btn is-select ${slot.uid === state.selectedSlotUid ? 'is-selected' : ''}" data-slot-select="${slot.uid}" title="Inspect & customize">
            #${item.code} Edit
          </button>
          <button type="button" class="slot-btn" data-slot-left="${slot.uid}" ${idx === 0 ? 'disabled' : ''} title="Move left">◀</button>
          <button type="button" class="slot-btn" data-slot-right="${slot.uid}" ${idx === state.canvasItems.length - 1 ? 'disabled' : ''} title="Move right">▶</button>
          <button type="button" class="slot-btn is-del" data-slot-remove="${slot.uid}" title="Remove from canvas">✕</button>
        </div>
        <div class="slot-stage" style="transform:scale(${Number(slot.scale || 1).toFixed(2)})">
          ${buildDropdownMarkup(item, slot)}
        </div>`;

      attachDropdownBehavior(slotEl, resolveItemWithOverrides(item, slot));

      slotEl.addEventListener('dragstart', (e) => {
        state.dragSourceSlotUid = slot.uid;
        slotEl.classList.add('is-dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('application/x-add-canvas-slot', slot.uid);
        }
      });

      slotEl.addEventListener('dragend', () => {
        state.dragSourceSlotUid = null;
        slotEl.classList.remove('is-dragging');
        el.canvasDropZone.querySelectorAll('.is-drop-target').forEach((n) => n.classList.remove('is-drop-target'));
      });

      slotEl.addEventListener('dragover', (e) => {
        if (state.dragSourceSlotUid && state.dragSourceSlotUid !== slot.uid) {
          e.preventDefault();
          slotEl.classList.add('is-drop-target');
        }
      });

      slotEl.addEventListener('dragleave', () => {
        slotEl.classList.remove('is-drop-target');
      });

      slotEl.addEventListener('drop', (e) => {
        const srcUid = e.dataTransfer && e.dataTransfer.getData('application/x-add-canvas-slot');
        if (srcUid) {
          e.preventDefault();
          e.stopPropagation();
          slotEl.classList.remove('is-drop-target');
          reorderCanvasSlotToTarget(srcUid, slot.uid);
        }
      });

      fragment.appendChild(slotEl);
    });

    el.canvasDropZone.innerHTML = '';
    el.canvasDropZone.appendChild(fragment);
  }

  function renderInspector() {
    if (!el.inspectorBody) return;
    const slot = state.canvasItems.find((s) => s.uid === state.selectedSlotUid);
    if (!slot) {
      if (el.inspectorSelectedBadge) el.inspectorSelectedBadge.textContent = 'None';
      el.inspectorBody.innerHTML = `
        <div class="inspector-empty">
          Click <strong>Edit</strong> on any dropdown in the canvas to customize its label, skin, accent color, scale, animation speed, and menu items.
        </div>`;
      return;
    }

    const baseItem = CATALOG_MAP.get(slot.itemId);
    if (!baseItem) return;
    const resolved = resolveItemWithOverrides(baseItem, slot);

    if (el.inspectorSelectedBadge) {
      el.inspectorSelectedBadge.textContent = `#${baseItem.code}`;
    }

    const skinOptions = SKINS.map(
      (sk) => `<option value="${sk.id}" ${slot.skin === sk.id ? 'selected' : ''}>${escapeHtml(sk.name)}</option>`
    ).join('');

    const itemsText = (resolved.items || [])
      .map((entry) => `${entry.label}${entry.meta ? ` | ${entry.meta}` : ''}`)
      .join('\n');

    el.inspectorBody.innerHTML = `
      <div class="insp-field">
        <span>Component</span>
        <div style="font-size:0.8rem;font-weight:700;">${escapeHtml(baseItem.name)}</div>
        <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--text-muted);">.${baseItem.cls} · ${escapeHtml(baseItem.motion)}</div>
      </div>

      <label class="insp-field">
        <span>Trigger Label</span>
        <input type="text" id="inspTriggerInput" class="insp-input" value="${escapeHtml(slot.triggerLabel)}">
      </label>

      <label class="insp-field">
        <span>Design System Skin Override</span>
        <select id="inspSkinSelect" class="palette-select">${skinOptions}</select>
      </label>

      <div class="insp-field">
        <span>Custom Accent Color</span>
        <div class="insp-row">
          <input type="color" id="inspAccentColor" class="insp-color" value="${escapeHtml(slot.accentColor || '#6366f1')}">
          <button type="button" class="studio-btn" id="inspAccentResetBtn" style="flex:1;">${slot.accentColor ? 'Reset Skin Default' : 'Using Skin Default'}</button>
        </div>
      </div>

      <label class="insp-field">
        <span>Size Scale: <strong id="inspScaleVal">${Number(slot.scale || 1).toFixed(2)}×</strong></span>
        <input type="range" id="inspScaleRange" class="insp-range" min="0.80" max="1.25" step="0.05" value="${Number(slot.scale || 1)}">
      </label>

      <label class="insp-field">
        <span>Animation Speed</span>
        <select id="inspSpeedSelect" class="palette-select">
          <option value="fast" ${slot.speed === 'fast' ? 'selected' : ''}>Fast (0.65× snappy)</option>
          <option value="normal" ${slot.speed === 'normal' ? 'selected' : ''}>Normal (1.0× balanced)</option>
          <option value="slow" ${slot.speed === 'slow' ? 'selected' : ''}>Dramatic (1.5× showcase)</option>
        </select>
      </label>

      <label class="insp-field">
        <span>Menu Items (Label | Meta per line)</span>
        <textarea id="inspItemsArea" class="insp-textarea">${escapeHtml(itemsText)}</textarea>
      </label>

      <div class="insp-actions">
        <button type="button" class="studio-btn" id="inspExportSingleBtn" style="flex:1;">&lt;/&gt; Export Item</button>
        <button type="button" class="studio-btn" id="inspDuplicateBtn">Duplicate</button>
      </div>`;

    const triggerInput = document.getElementById('inspTriggerInput');
    const skinSelect = document.getElementById('inspSkinSelect');
    const accentColor = document.getElementById('inspAccentColor');
    const accentResetBtn = document.getElementById('inspAccentResetBtn');
    const scaleRange = document.getElementById('inspScaleRange');
    const scaleVal = document.getElementById('inspScaleVal');
    const speedSelect = document.getElementById('inspSpeedSelect');
    const itemsArea = document.getElementById('inspItemsArea');
    const exportSingleBtn = document.getElementById('inspExportSingleBtn');
    const dupBtn = document.getElementById('inspDuplicateBtn');

    if (triggerInput) {
      triggerInput.addEventListener('input', () => {
        slot.triggerLabel = triggerInput.value || baseItem.triggerLabel;
        saveCanvasState();
        renderDock();
        renderCanvas();
      });
    }

    if (skinSelect) {
      skinSelect.addEventListener('change', () => {
        slot.skin = skinSelect.value;
        saveCanvasState();
        renderCanvas();
      });
    }

    if (accentColor) {
      accentColor.addEventListener('input', () => {
        slot.accentColor = accentColor.value;
        if (accentResetBtn) accentResetBtn.textContent = 'Reset Skin Default';
        saveCanvasState();
        renderCanvas();
      });
    }

    if (accentResetBtn) {
      accentResetBtn.addEventListener('click', () => {
        slot.accentColor = '';
        accentResetBtn.textContent = 'Using Skin Default';
        saveCanvasState();
        renderCanvas();
      });
    }

    if (scaleRange) {
      scaleRange.addEventListener('input', () => {
        slot.scale = parseFloat(scaleRange.value) || 1;
        if (scaleVal) scaleVal.textContent = `${slot.scale.toFixed(2)}×`;
        saveCanvasState();
        renderCanvas();
      });
    }

    if (speedSelect) {
      speedSelect.addEventListener('change', () => {
        slot.speed = speedSelect.value;
        saveCanvasState();
        renderCanvas();
      });
    }

    if (itemsArea) {
      itemsArea.addEventListener('input', () => {
        const lines = itemsArea.value
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        if (lines.length > 0) {
          slot.customItems = lines.map((line, i) => {
            const parts = line.split('|').map((p) => p.trim());
            const orig = (baseItem.items && baseItem.items[i]) || {};
            return {
              ...orig,
              label: parts[0] || `Option ${i + 1}`,
              meta: parts[1] != null ? parts[1] : orig.meta || '',
              icon: orig.icon || '◈'
            };
          });
        } else {
          slot.customItems = null;
        }
        saveCanvasState();
        renderCanvas();
      });
    }

    if (exportSingleBtn) {
      exportSingleBtn.addEventListener('click', () => {
        openSingleExportModal(resolveItemWithOverrides(baseItem, slot), slot);
      });
    }

    if (dupBtn) {
      dupBtn.addEventListener('click', () => {
        addItemToCanvas(baseItem.id);
      });
    }
  }

  /* ------------------------------------------------------------------------
     CSS Source Extractors & 4-Format Multi-Exporter (Single + Full Canvas)
     ------------------------------------------------------------------------ */
  const BASE_SNIPPET_CSS = `/* Minimal Base Dropdown Primitives */
.dd {
  --dd-bg: #161b26;
  --dd-bg-hover: rgba(129, 140, 248, 0.14);
  --dd-border: rgba(255, 255, 255, 0.14);
  --dd-text: #f1f5f9;
  --dd-muted: #94a3b8;
  --dd-accent: #818cf8;
  --dd-shadow: 0 18px 42px -12px rgba(0, 0, 0, 0.55);
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
}
.dd-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-width: 164px;
  padding: 10px 15px;
  border-radius: 12px;
  border: 1px solid var(--dd-border);
  background: var(--dd-bg);
  color: var(--dd-text);
  font-weight: 600;
  cursor: pointer;
}
.dd-caret { transition: transform 0.25s ease; }
.dd.is-open .dd-caret { transform: rotate(180deg); }
.dd-menu {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  min-width: 214px;
  padding: 6px;
  border-radius: 14px;
  border: 1px solid var(--dd-border);
  background: var(--dd-bg);
  box-shadow: var(--dd-shadow);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  z-index: 60;
}
.dd.is-open .dd-menu { opacity: 1; visibility: visible; pointer-events: auto; }
.dd-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 9px 11px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: var(--dd-text);
  font-size: 0.84rem;
  cursor: pointer;
}
.dd-item-main { display: inline-flex; align-items: center; gap: 8px; }
.dd-item-meta { font-size: 0.72rem; color: var(--dd-muted); }`;

  async function ensureCssSourcesLoaded() {
    if (state.dropdownsCssText === null) {
      try {
        const resp = await fetch('dropdowns.css');
        state.dropdownsCssText = resp.ok ? await resp.text() : '';
      } catch (e) {
        state.dropdownsCssText = '';
      }
    }
    if (state.skinsCssText === null) {
      try {
        const resp = await fetch('skins.css');
        state.skinsCssText = resp.ok ? await resp.text() : '';
      } catch (e) {
        state.skinsCssText = '';
      }
    }
    return {
      dropdownsCss: state.dropdownsCssText || '',
      skinsCss: state.skinsCssText || ''
    };
  }

  function extractArchetypeCss(archetypeCode, dropdownsCss) {
    if (!dropdownsCss) return `/* Include https://eabhisoft.github.io/ADD/dropdowns.css for .dd-${archetypeCode} */`;
    const marker = `/* === #${archetypeCode} `;
    const start = dropdownsCss.indexOf(marker);
    if (start === -1) return `/* See dropdowns.css for .dd-${archetypeCode} */`;
    const rest = dropdownsCss.slice(start);
    const nextIdx = rest.indexOf('\n/* ===', 8);
    const nextCat = rest.indexOf('\n/* ====', 8);
    let end = rest.length;
    if (nextIdx !== -1 && nextIdx < end) end = nextIdx;
    if (nextCat !== -1 && nextCat < end) end = nextCat;
    return rest.slice(0, end).trim();
  }

  function extractSkinCss(skinCls, skinsCss) {
    if (!skinsCss) return `/* Include https://eabhisoft.github.io/ADD/skins.css for .${skinCls} */`;
    const marker = `/* === SKIN: .${skinCls} === */`;
    const start = skinsCss.indexOf(marker);
    if (start === -1) return `/* See skins.css for .${skinCls} */`;
    const rest = skinsCss.slice(start);
    const nextIdx = rest.indexOf('\n/* ====', 12);
    const end = nextIdx !== -1 ? nextIdx : rest.length;
    return rest.slice(0, end).trim();
  }

  function buildSingleExport(item, tab, sources, overrides) {
    const archetypeCss = extractArchetypeCss(item.archetypeCode, sources.dropdownsCss);
    const skinCss = extractSkinCss(item.skinCls, sources.skinsCss);
    const combinedCss = `${BASE_SNIPPET_CSS}\n\n${archetypeCss}\n\n${skinCss}`;
    const cleanHtml = buildDropdownMarkup(item, overrides)
      .replace(/\n\s+/g, '\n  ')
      .trim();

    if (tab === 'html') {
      return `<!-- ${item.id.toUpperCase()} · ${item.name} — Zero-Dependency Standalone HTML + CSS + JS -->
<style>
${combinedCss}
</style>

${cleanHtml}

<script>
  document.querySelectorAll('.dd-trigger').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const dd = btn.closest('.dd');
      const open = dd.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.dd.is-open').forEach((d) => d.classList.remove('is-open'));
  });
</script>`;
    }

    if (tab === 'react') {
      const compName = `AddDropdown${item.code}`;
      const itemsJson = JSON.stringify(
        item.items.map((x) => ({ label: x.label, icon: x.icon || '◈', meta: x.meta || '' })),
        null,
        2
      );
      return `// ${item.id} · ${item.name} — React / JSX Component
// Include stylesheets or paste the CSS block below into your global/module CSS:
// <link rel="stylesheet" href="${PAGES_BASE}/dropdowns.css" />
// <link rel="stylesheet" href="${PAGES_BASE}/skins.css" />

import React, { useEffect, useRef, useState } from 'react';

const DEFAULT_ITEMS = ${itemsJson};

export function ${compName}({
  label = ${JSON.stringify(item.triggerLabel)},
  items = DEFAULT_ITEMS,
  skin = ${JSON.stringify(item.skinCls)},
  accentColor = ${JSON.stringify((overrides && overrides.accentColor) || '')},
  onSelect,
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(label);
  const rootRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={\`dd ${item.cls} \${skin} \${open ? 'is-open' : ''} \${accentColor ? 'has-custom-accent' : ''}\`}
      style={accentColor ? { '--dd-custom-accent': accentColor } : undefined}
    >
      <button
        type="button"
        className="dd-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{selected}</span>
        <span className="dd-caret" aria-hidden="true">▾</span>
      </button>
      <div className="dd-menu" role="menu">
        {items.map((entry) => (
          <button
            key={entry.label}
            type="button"
            className="dd-item"
            role="menuitem"
            onClick={() => {
              setSelected(entry.label);
              setOpen(false);
              if (onSelect) onSelect(entry);
            }}
          >
            <span className="dd-item-main">
              {entry.icon && <span className="dd-item-icon">{entry.icon}</span>}
              <span>{entry.label}</span>
            </span>
            {entry.meta && <span className="dd-item-meta">{entry.meta}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}`;
    }

    if (tab === 'webcomponent') {
      const tagName = `eabhi-dd-${item.code}`;
      const className = `EabhiDropdown${item.code}`;
      const escapedCss = combinedCss.replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
      const escapedMarkup = cleanHtml.replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
      return `<!-- Self-Contained Shadow DOM Web Component: <${tagName}> -->
<${tagName}></${tagName}>

<script>
  class ${className} extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }
    connectedCallback() {
      this.shadowRoot.innerHTML = \`
        <style>
          :host { display: inline-block; position: relative; }
${escapedCss}
        </style>
        ${escapedMarkup}
      \`;
      const dd = this.shadowRoot.querySelector('.dd');
      const trigger = this.shadowRoot.querySelector('.dd-trigger');
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = dd.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(open));
      });
      this.shadowRoot.querySelectorAll('.dd-item').forEach((row) => {
        row.addEventListener('click', () => {
          const detail = { id: '${item.id}', label: row.dataset.label || row.textContent.trim() };
          this.dispatchEvent(new CustomEvent('add-select', { detail, bubbles: true, composed: true }));
          dd.classList.remove('is-open');
        });
      });
      this._onDocClick = () => dd.classList.remove('is-open');
      document.addEventListener('click', this._onDocClick);
    }
    disconnectedCallback() {
      document.removeEventListener('click', this._onDocClick);
    }
  }
  if (!customElements.get('${tagName}')) {
    customElements.define('${tagName}', ${className});
  }
</script>`;
    }

    // Tab 4: Agentic JSON + Ready-to-Paste AI Prompt
    const agentPrompt = buildAgentPromptForItem(item, 'React + TypeScript');
    const spec = {
      schema: 'add.component.v2',
      id: item.id,
      code: `#${item.code}`,
      name: item.name,
      archetype: item.archetype,
      skin: item.skin,
      skinClass: item.skinCls,
      category: item.category,
      useCase: item.useCase,
      motion: item.motion,
      triggerLabel: item.triggerLabel,
      items: item.items,
      tags: item.tags,
      cdn: {
        llmsTxt: `${PAGES_BASE}/llms.txt`,
        catalogJson: `${PAGES_BASE}/catalog.json`,
        archetypesCss: `${PAGES_BASE}/dropdowns.css`,
        skinsCss: `${PAGES_BASE}/skins.css`
      }
    };
    return `=== 1-CLICK AI AGENT PROMPT (Antigravity / Claude Code / Cursor) ===\n${agentPrompt}\n\n=== MACHINE-READABLE COMPONENT SPEC (JSON) ===\n${JSON.stringify(spec, null, 2)}`;
  }

  function buildCanvasExport(tab, sources) {
    const resolvedSlots = state.canvasItems
      .map((slot) => {
        const base = CATALOG_MAP.get(slot.itemId);
        if (!base) return null;
        return { slot, item: resolveItemWithOverrides(base, slot) };
      })
      .filter(Boolean);

    if (resolvedSlots.length === 0) {
      return '/* Your Drag & Drop Canvas is empty. Add one or more dropdowns to export. */';
    }

    const uniqueArchCodes = Array.from(new Set(resolvedSlots.map((x) => x.item.archetypeCode)));
    const uniqueSkinClasses = Array.from(new Set(resolvedSlots.map((x) => x.item.skinCls)));

    const archCss = uniqueArchCodes.map((c) => extractArchetypeCss(c, sources.dropdownsCss)).join('\n\n');
    const skinCss = uniqueSkinClasses.map((s) => extractSkinCss(s, sources.skinsCss)).join('\n\n');
    const toolbarCss = `.add-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 14px 18px;
  border-radius: 18px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.12);
}`;

    const fullCss = `${toolbarCss}\n\n${BASE_SNIPPET_CSS}\n\n${archCss}\n\n${skinCss}`;

    if (tab === 'html') {
      const innerHtml = resolvedSlots
        .map(({ item, slot }) => `  <!-- ${item.id} · ${item.name} -->\n  <div style="transform:scale(${Number(slot.scale || 1).toFixed(2)})">\n${buildDropdownMarkup(item, slot)}\n  </div>`)
        .join('\n\n');

      return `<!-- ADD Drag & Drop Studio Composition (${resolvedSlots.length} Dropdowns · Frame: ${state.activeFrame}) -->
<style>
${fullCss}
</style>

<nav class="add-toolbar" aria-label="Composed animated dropdown toolbar">
${innerHtml}
</nav>

<script>
  document.querySelectorAll('.add-toolbar .dd-trigger').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const dd = btn.closest('.dd');
      const willOpen = !dd.classList.contains('is-open');
      document.querySelectorAll('.add-toolbar .dd.is-open').forEach((other) => other.classList.remove('is-open'));
      dd.classList.toggle('is-open', willOpen);
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.add-toolbar .dd.is-open').forEach((d) => d.classList.remove('is-open'));
  });
</script>`;
    }

    if (tab === 'react') {
      const configJson = JSON.stringify(
        resolvedSlots.map(({ item, slot }) => ({
          id: item.id,
          cls: `${item.cls} ${item.skinCls}`,
          label: slot.triggerLabel,
          accentColor: slot.accentColor || '',
          scale: slot.scale || 1,
          items: item.items.map((x) => ({ label: x.label, icon: x.icon || '◈', meta: x.meta || '' }))
        })),
        null,
        2
      );
      return `// ADD Drag & Drop Studio Composed Toolbar (${resolvedSlots.length} Dropdowns)
// Stylesheets:
// <link rel="stylesheet" href="${PAGES_BASE}/dropdowns.css" />
// <link rel="stylesheet" href="${PAGES_BASE}/skins.css" />

import React, { useState } from 'react';

const TOOLBAR_DROPDOWNS = ${configJson};

export function AddComposedToolbar({ onSelect }) {
  const [openId, setOpenId] = useState(null);

  return (
    <nav className="add-toolbar" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      {TOOLBAR_DROPDOWNS.map((cfg) => {
        const isOpen = openId === cfg.id;
        return (
          <div
            key={cfg.id}
            style={{ transform: \`scale(\${cfg.scale})\` }}
          >
            <div
              className={\`dd \${cfg.cls} \${isOpen ? 'is-open' : ''} \${cfg.accentColor ? 'has-custom-accent' : ''}\`}
              style={cfg.accentColor ? { '--dd-custom-accent': cfg.accentColor } : undefined}
            >
              <button
                type="button"
                className="dd-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : cfg.id)}
              >
                <span>{cfg.label}</span>
                <span className="dd-caret">▾</span>
              </button>
              <div className="dd-menu" role="menu">
                {cfg.items.map((entry) => (
                  <button
                    key={entry.label}
                    type="button"
                    className="dd-item"
                    role="menuitem"
                    onClick={() => {
                      setOpenId(null);
                      if (onSelect) onSelect(cfg.id, entry);
                    }}
                  >
                    <span className="dd-item-main">
                      <span>{entry.icon}</span>
                      <span>{entry.label}</span>
                    </span>
                    <span className="dd-item-meta">{entry.meta}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}`;
    }

    if (tab === 'webcomponent') {
      const innerHtml = resolvedSlots
        .map(({ item, slot }) => `<div style="transform:scale(${Number(slot.scale || 1).toFixed(2)})">${buildDropdownMarkup(item, slot)}</div>`)
        .join('\n')
        .replace(/`/g, '\\`')
        .replace(/\$\{/g, '\\${');
      const escapedCss = fullCss.replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

      return `<!-- Self-Contained Shadow DOM Custom Element: <eabhi-dropdown-studio> -->
<eabhi-dropdown-studio></eabhi-dropdown-studio>

<script>
  class EabhiDropdownStudio extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }
    connectedCallback() {
      this.shadowRoot.innerHTML = \`
        <style>${escapedCss}</style>
        <nav class="add-toolbar">${innerHtml}</nav>
      \`;
      this.shadowRoot.querySelectorAll('.dd-trigger').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const dd = btn.closest('.dd');
          const willOpen = !dd.classList.contains('is-open');
          this.shadowRoot.querySelectorAll('.dd.is-open').forEach((o) => o.classList.remove('is-open'));
          dd.classList.toggle('is-open', willOpen);
        });
      });
      this.shadowRoot.querySelectorAll('.dd-item').forEach((row) => {
        row.addEventListener('click', () => {
          const dd = row.closest('.dd');
          this.dispatchEvent(new CustomEvent('add-canvas-select', {
            detail: { id: dd.dataset.ddId, label: row.dataset.label || row.textContent.trim() },
            bubbles: true,
            composed: true
          }));
          dd.classList.remove('is-open');
        });
      });
    }
  }
  if (!customElements.get('eabhi-dropdown-studio')) {
    customElements.define('eabhi-dropdown-studio', EabhiDropdownStudio);
  }
</script>`;
    }

    // Tab 4: Agentic Canvas JSON + Prompt Pack
    const idList = resolvedSlots.map((x) => `${x.item.id} (${x.item.name})`).join(', ');
    const prompt = `Build an interactive ${state.activeFrame} toolbar using these ${resolvedSlots.length} components from ${PAGES_BASE}/catalog.json (see integration docs at ${PAGES_BASE}/llms.txt):\n- ${resolvedSlots.map(({ item, slot }) => `${item.id}: "${slot.triggerLabel}" [.${item.cls} .${item.skinCls}, scale ${slot.scale}x, speed ${slot.speed}]`).join('\n- ')}\nLoad ${PAGES_BASE}/dropdowns.css and ${PAGES_BASE}/skins.css, preserve keyboard Escape and outside-click dismissal, and wire selection callbacks.`;

    const payload = {
      schema: 'add.canvas.v2',
      frame: state.activeFrame,
      count: resolvedSlots.length,
      sources: {
        llmsTxt: `${PAGES_BASE}/llms.txt`,
        catalogJson: `${PAGES_BASE}/catalog.json`,
        dropdownsCss: `${PAGES_BASE}/dropdowns.css`,
        skinsCss: `${PAGES_BASE}/skins.css`
      },
      summary: idList,
      components: resolvedSlots.map(({ item, slot }) => ({
        id: item.id,
        name: item.name,
        archetype: item.archetype,
        skin: slot.skin,
        skinClass: item.skinCls,
        useCase: item.useCase,
        triggerLabel: slot.triggerLabel,
        accentColor: slot.accentColor || null,
        scale: slot.scale || 1,
        speed: slot.speed || 'normal',
        items: item.items
      }))
    };

    return `=== 1-CLICK AI AGENT PROMPT PACK ===\n${prompt}\n\n=== CANVAS COMPOSITION SPEC (JSON) ===\n${JSON.stringify(payload, null, 2)}`;
  }

  function buildAgentPromptForItem(item, framework) {
    return `Drop animated dropdown component ${item.id} (#${item.code} "${item.name}") from ${PAGES_BASE}/catalog.json into my ${framework} app.
- Follow the integration guide at ${PAGES_BASE}/llms.txt
- Archetype motion class: .${item.cls} (from ${PAGES_BASE}/dropdowns.css)
- Design System Skin class: .${item.skinCls} (from ${PAGES_BASE}/skins.css)
- Domain preset: ${item.useCaseName} (${item.roleTitle} · Trigger: "${item.triggerLabel}")
- Preserve accessible aria-haspopup/aria-expanded state, Escape key dismissal, and dynamic z-index elevation.`;
  }

  let activeModalOverrides = null;

  async function openSingleExportModal(item, overrides) {
    state.modalMode = 'single';
    state.activeModalItem = item;
    activeModalOverrides = overrides || null;
    state.activeModalTab = 'html';

    const cat = CATEGORY_MAP.get(item.category);
    if (el.modalIdBadge) el.modalIdBadge.textContent = `#${item.code}`;
    if (el.modalTitle) el.modalTitle.textContent = item.name;
    if (el.modalCategoryBadge) el.modalCategoryBadge.textContent = cat ? cat.name : item.category;
    if (el.modalSkinBadge) {
      el.modalSkinBadge.style.display = 'inline-flex';
      el.modalSkinBadge.textContent = item.skinName;
    }
    if (el.modalUseCaseBadge) {
      el.modalUseCaseBadge.style.display = 'inline-flex';
      el.modalUseCaseBadge.textContent = item.useCaseName;
    }

    syncModalTabsUI();
    openModalShell();
    await refreshModalContent();
  }

  async function openCanvasExportModal() {
    state.modalMode = 'canvas';
    state.activeModalItem = null;
    activeModalOverrides = null;
    state.activeModalTab = 'html';

    if (el.modalIdBadge) el.modalIdBadge.textContent = `${state.canvasItems.length} ITEMS`;
    if (el.modalTitle) el.modalTitle.textContent = `Drag & Drop Canvas Export (${state.activeFrame})`;
    if (el.modalCategoryBadge) el.modalCategoryBadge.textContent = 'Composed Toolbar';
    if (el.modalSkinBadge) el.modalSkinBadge.style.display = 'none';
    if (el.modalUseCaseBadge) el.modalUseCaseBadge.style.display = 'none';

    syncModalTabsUI();
    openModalShell();
    await refreshModalContent();
  }

  function openModalShell() {
    if (el.modalCopyLabel) el.modalCopyLabel.textContent = 'Copy Code';
    if (el.codeModal) {
      el.codeModal.classList.add('is-open');
      el.codeModal.setAttribute('aria-hidden', 'false');
    }
  }

  function closeCodeModal() {
    state.activeModalItem = null;
    if (el.codeModal) {
      el.codeModal.classList.remove('is-open');
      el.codeModal.setAttribute('aria-hidden', 'true');
    }
  }

  function syncModalTabsUI() {
    el.modalTabs.forEach((tab) => {
      const active = tab.dataset.tab === state.activeModalTab;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    if (el.modalSecondaryCopyBtn) {
      el.modalSecondaryCopyBtn.style.display = state.activeModalTab === 'agentic' ? 'inline-flex' : 'none';
    }
  }

  async function refreshModalContent() {
    const sources = await ensureCssSourcesLoaded();
    if (!el.modalCodeContent) return;
    if (state.modalMode === 'canvas') {
      el.modalCodeContent.textContent = buildCanvasExport(state.activeModalTab, sources);
    } else if (state.activeModalItem) {
      el.modalCodeContent.textContent = buildSingleExport(
        state.activeModalItem,
        state.activeModalTab,
        sources,
        activeModalOverrides
      );
    }
  }

  /* ------------------------------------------------------------------------
     Agentic API / llms.txt View Helpers
     ------------------------------------------------------------------------ */
  async function loadLlmsPreview() {
    if (!el.llmsPreviewCode) return;
    if (state.llmsTxtContent !== null) {
      el.llmsPreviewCode.textContent = state.llmsTxtContent;
      return;
    }
    try {
      const resp = await fetch('llms.txt');
      if (resp.ok) {
        state.llmsTxtContent = await resp.text();
        el.llmsPreviewCode.textContent = state.llmsTxtContent;
        return;
      }
    } catch (e) {}
    state.llmsTxtContent = `# ADD — 1,000+ Animated Dropdown Menus & Agentic Selectors\n\nLive Studio: ${PAGES_BASE}/\nCatalog JSON: ${PAGES_BASE}/catalog.json\nArchetypes CSS: ${PAGES_BASE}/dropdowns.css\nDesign Skins CSS: ${PAGES_BASE}/skins.css`;
    el.llmsPreviewCode.textContent = state.llmsTxtContent;
  }

  function updateAgenticPrompt() {
    if (!el.agenticItemSelect || !el.agenticFrameworkSelect || !el.agenticPromptOutput) return;
    const item = CATALOG_MAP.get(el.agenticItemSelect.value) || CATALOG[0];
    const fw = el.agenticFrameworkSelect.value || 'React + TypeScript';
    if (!item) return;
    el.agenticPromptOutput.textContent = buildAgentPromptForItem(item, fw);
  }

  /* ------------------------------------------------------------------------
     Global Event Wiring & Initialization
     ------------------------------------------------------------------------ */
  function bindPaginationContainer(container) {
    if (!container) return;
    container.addEventListener('click', (e) => {
      const moreBtn = e.target.closest('[data-load-more]');
      if (moreBtn) {
        state.extraPagesLoaded += 1;
        renderGallery();
        return;
      }
      const pageBtn = e.target.closest('[data-page]');
      if (!pageBtn || pageBtn.disabled) return;
      const targetPage = parseInt(pageBtn.dataset.page, 10);
      if (!Number.isNaN(targetPage) && targetPage >= 1) {
        state.currentPage = targetPage;
        state.extraPagesLoaded = 0;
        renderGallery();
        if (el.galleryGrid) {
          el.galleryGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }

  function bindGlobalEvents() {
    // Brand home link
    if (el.brandHomeLink) {
      el.brandHomeLink.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('gallery');
      });
    }

    // View tabs
    el.viewTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        switchView(tab.dataset.viewTarget);
      });
    });

    // Hero CTA shortcuts
    if (el.heroOpenStudioBtn) {
      el.heroOpenStudioBtn.addEventListener('click', () => switchView('studio'));
    }
    if (el.heroFilterAiBtn) {
      el.heroFilterAiBtn.addEventListener('click', () => {
        state.activeUseCase = 'ai-agentic';
        state.currentPage = 1;
        state.extraPagesLoaded = 0;
        renderFilterFacets();
        renderGallery();
        if (el.galleryGrid) el.galleryGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        showToast('Filtered to 100 AI & Agentic dropdown selectors');
      });
    }
    if (el.heroOpenAgenticBtn) {
      el.heroOpenAgenticBtn.addEventListener('click', () => switchView('agentic'));
    }

    // Theme toggle
    if (el.themeToggleBtn) {
      el.themeToggleBtn.addEventListener('click', () => {
        applyTheme(state.theme === 'dark' ? 'light' : 'dark');
      });
    }

    // Open Mode toggle (Click / Hover)
    el.modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyOpenMode(btn.dataset.mode);
        showToast(`Open Mode switched to ${state.openMode === 'hover' ? 'Hover' : 'Click'}`);
      });
    });

    // Expand Page / Close Page
    if (el.toggleAllBtn) {
      el.toggleAllBtn.addEventListener('click', () => {
        state.allExpanded = !state.allExpanded;
        syncExpandAllButton();
        const scope = state.activeView === 'studio' ? el.canvasDropZone : el.galleryGrid;
        if (scope) {
          scope.querySelectorAll('.dd').forEach((dd) => setDropdownOpen(dd, state.allExpanded));
        }
      });
    }

    // Debounced Live Search
    const runSearch = debounce(() => {
      state.currentPage = 1;
      state.extraPagesLoaded = 0;
      if (state.activeView !== 'gallery') switchView('gallery');
      renderGallery();
    }, 80);

    if (el.searchInput) {
      el.searchInput.addEventListener('input', () => {
        state.searchQuery = el.searchInput.value;
        if (el.searchClearBtn) {
          el.searchClearBtn.classList.toggle('is-visible', state.searchQuery.length > 0);
        }
        runSearch();
      });
    }

    if (el.searchClearBtn) {
      el.searchClearBtn.addEventListener('click', () => {
        state.searchQuery = '';
        if (el.searchInput) {
          el.searchInput.value = '';
          el.searchInput.focus();
        }
        el.searchClearBtn.classList.remove('is-visible');
        state.currentPage = 1;
        state.extraPagesLoaded = 0;
        renderGallery();
      });
    }

    if (el.clearAllFiltersBtn) {
      el.clearAllFiltersBtn.addEventListener('click', resetAllFilters);
    }

    // 3-Facet Pill Filters
    if (el.useCasePills) {
      el.useCasePills.addEventListener('click', (e) => {
        const pill = e.target.closest('.filter-pill');
        if (!pill) return;
        state.activeUseCase = pill.dataset.usecase || 'all';
        state.currentPage = 1;
        state.extraPagesLoaded = 0;
        renderFilterFacets();
        renderGallery();
      });
    }

    if (el.skinPills) {
      el.skinPills.addEventListener('click', (e) => {
        const pill = e.target.closest('.filter-pill');
        if (!pill) return;
        state.activeSkin = pill.dataset.skin || 'all';
        state.currentPage = 1;
        state.extraPagesLoaded = 0;
        renderFilterFacets();
        renderGallery();
      });
    }

    if (el.categoryPills) {
      el.categoryPills.addEventListener('click', (e) => {
        const pill = e.target.closest('.filter-pill');
        if (!pill) return;
        state.activeCategory = pill.dataset.category || 'all';
        state.currentPage = 1;
        state.extraPagesLoaded = 0;
        renderFilterFacets();
        renderGallery();
      });
    }

    bindPaginationContainer(el.paginationTop);
    bindPaginationContainer(el.paginationBottom);

    // Sticky Bottom Drop Dock events
    if (el.dropDock) {
      el.dropDock.addEventListener('dragover', (e) => {
        e.preventDefault();
        el.dropDock.classList.add('is-drag-over');
      });
      el.dropDock.addEventListener('dragleave', (e) => {
        if (!el.dropDock.contains(e.relatedTarget)) {
          el.dropDock.classList.remove('is-drag-over');
        }
      });
      el.dropDock.addEventListener('drop', (e) => {
        e.preventDefault();
        el.dropDock.classList.remove('is-drag-over');
        const id =
          (e.dataTransfer && e.dataTransfer.getData('application/x-add-item')) ||
          (e.dataTransfer && e.dataTransfer.getData('text/plain'));
        if (id && CATALOG_MAP.has(id)) {
          addItemToCanvas(id);
        }
      });
    }

    if (el.dockChips) {
      el.dockChips.addEventListener('click', (e) => {
        const rm = e.target.closest('[data-dock-remove]');
        if (rm) removeSlotFromCanvas(rm.dataset.dockRemove);
      });
    }

    if (el.dockOpenStudioBtn) {
      el.dockOpenStudioBtn.addEventListener('click', () => switchView('studio'));
    }
    if (el.dockExportBtn) {
      el.dockExportBtn.addEventListener('click', openCanvasExportModal);
    }

    // Studio Workbench Controls
    el.presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => loadPreset(btn.dataset.preset));
    });

    if (el.studioClearBtn) {
      el.studioClearBtn.addEventListener('click', () => {
        state.canvasItems = [];
        state.selectedSlotUid = null;
        saveCanvasState();
        syncCanvasBadges();
        renderDock();
        renderCanvas();
        renderInspector();
        showToast('Canvas cleared');
      });
    }

    if (el.studioExportBtn) {
      el.studioExportBtn.addEventListener('click', openCanvasExportModal);
    }

    if (el.frameSwitcher) {
      el.frameSwitcher.addEventListener('click', (e) => {
        const tab = e.target.closest('.frame-tab');
        if (tab && tab.dataset.frame) applyStudioFrame(tab.dataset.frame);
      });
    }

    if (el.paletteSearchInput) {
      el.paletteSearchInput.addEventListener(
        'input',
        debounce(() => {
          state.paletteSearch = el.paletteSearchInput.value;
          state.paletteLimit = PALETTE_STEP;
          renderPalette();
        }, 80)
      );
    }
    if (el.paletteUseCaseSelect) {
      el.paletteUseCaseSelect.addEventListener('change', () => {
        state.paletteUseCase = el.paletteUseCaseSelect.value;
        state.paletteLimit = PALETTE_STEP;
        renderPalette();
      });
    }
    if (el.paletteSkinSelect) {
      el.paletteSkinSelect.addEventListener('change', () => {
        state.paletteSkin = el.paletteSkinSelect.value;
        state.paletteLimit = PALETTE_STEP;
        renderPalette();
      });
    }
    if (el.paletteMoreBtn) {
      el.paletteMoreBtn.addEventListener('click', () => {
        state.paletteLimit += PALETTE_STEP;
        renderPalette();
      });
    }
    if (el.paletteList) {
      el.paletteList.addEventListener('click', (e) => {
        const addBtn = e.target.closest('[data-palette-add]');
        if (addBtn) addItemToCanvas(addBtn.dataset.paletteAdd);
      });
    }

    // Studio Drop Zone (accepts drags from Palette AND delegates slot controls)
    if (el.canvasDropZone) {
      el.canvasDropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (!state.dragSourceSlotUid) {
          el.canvasDropZone.classList.add('is-drag-over');
        }
      });
      el.canvasDropZone.addEventListener('dragleave', (e) => {
        if (!el.canvasDropZone.contains(e.relatedTarget)) {
          el.canvasDropZone.classList.remove('is-drag-over');
        }
      });
      el.canvasDropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        el.canvasDropZone.classList.remove('is-drag-over');
        const id =
          (e.dataTransfer && e.dataTransfer.getData('application/x-add-item')) ||
          (e.dataTransfer && e.dataTransfer.getData('text/plain'));
        if (id && CATALOG_MAP.has(id)) {
          addItemToCanvas(id);
        }
      });

      el.canvasDropZone.addEventListener('click', (e) => {
        const sel = e.target.closest('[data-slot-select]');
        if (sel) {
          state.selectedSlotUid = sel.dataset.slotSelect;
          renderCanvas();
          renderInspector();
          return;
        }
        const left = e.target.closest('[data-slot-left]');
        if (left && !left.disabled) {
          moveCanvasSlot(left.dataset.slotLeft, -1);
          return;
        }
        const right = e.target.closest('[data-slot-right]');
        if (right && !right.disabled) {
          moveCanvasSlot(right.dataset.slotRight, 1);
          return;
        }
        const rm = e.target.closest('[data-slot-remove]');
        if (rm) {
          removeSlotFromCanvas(rm.dataset.slotRemove);
        }
      });
    }

    // Agentic View interactions
    if (el.agenticItemSelect) {
      el.agenticItemSelect.addEventListener('change', updateAgenticPrompt);
    }
    if (el.agenticFrameworkSelect) {
      el.agenticFrameworkSelect.addEventListener('change', updateAgenticPrompt);
    }
    if (el.copyAgenticPromptBtn) {
      el.copyAgenticPromptBtn.addEventListener('click', async () => {
        const ok = await copyTextToClipboard(el.agenticPromptOutput ? el.agenticPromptOutput.textContent : '');
        if (ok) showToast('Copied AI Agent prompt to clipboard!');
      });
    }
    if (el.copyLlmsTxtBtn) {
      el.copyLlmsTxtBtn.addEventListener('click', async () => {
        const ok = await copyTextToClipboard(el.llmsPreviewCode ? el.llmsPreviewCode.textContent : '');
        if (ok) showToast('Copied llms.txt content to clipboard!');
      });
    }

    // Generic data-copy-text buttons
    document.querySelectorAll('[data-copy-text]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const ok = await copyTextToClipboard(btn.dataset.copyText || '');
        if (ok) showToast('Copied to clipboard!');
      });
    });

    // Export Modal controls
    if (el.modalCloseBtn) el.modalCloseBtn.addEventListener('click', closeCodeModal);
    if (el.codeModal) {
      el.codeModal.addEventListener('click', (e) => {
        if (e.target === el.codeModal) closeCodeModal();
      });
    }

    el.modalTabs.forEach((tab) => {
      tab.addEventListener('click', async () => {
        state.activeModalTab = tab.dataset.tab || 'html';
        syncModalTabsUI();
        await refreshModalContent();
      });
    });

    if (el.modalCopyBtn) {
      el.modalCopyBtn.addEventListener('click', async () => {
        const text = el.modalCodeContent ? el.modalCodeContent.textContent : '';
        const ok = await copyTextToClipboard(text);
        if (ok && el.modalCopyLabel) {
          el.modalCopyLabel.textContent = '✓ Copied!';
          showToast(`Copied ${state.activeModalTab.toUpperCase()} export`);
          window.setTimeout(() => {
            if (el.modalCopyLabel) el.modalCopyLabel.textContent = 'Copy Code';
          }, 1800);
        }
      });
    }

    if (el.modalSecondaryCopyBtn) {
      el.modalSecondaryCopyBtn.addEventListener('click', async () => {
        const full = el.modalCodeContent ? el.modalCodeContent.textContent : '';
        const splitIdx = full.indexOf('\n\n===');
        const promptOnly = splitIdx !== -1 ? full.slice(full.indexOf('\n') + 1, splitIdx).trim() : full;
        const ok = await copyTextToClipboard(promptOnly);
        if (ok) showToast('Copied 1-Click AI Agent Prompt!');
      });
    }

    // Outside click closes open dropdowns
    document.addEventListener('click', (e) => {
      if (state.allExpanded) return;
      if (!e.target.closest('.dd')) {
        closeAllDropdowns();
      }
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (el.codeModal && el.codeModal.classList.contains('is-open')) {
          closeCodeModal();
          return;
        }
        closeAllDropdowns();
      } else if (
        e.key === '/' &&
        document.activeElement &&
        document.activeElement.tagName !== 'INPUT' &&
        document.activeElement.tagName !== 'TEXTAREA' &&
        document.activeElement.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        if (el.searchInput) el.searchInput.focus();
      }
    });
  }

  function init() {
    applyTheme(state.theme);
    try {
      const savedMode = localStorage.getItem('add-open-mode');
      applyOpenMode(savedMode === 'hover' ? 'hover' : 'click');
    } catch (e) {
      applyOpenMode('click');
    }

    if (el.totalCountBadge) {
      el.totalCountBadge.textContent = `${CATALOG.length.toLocaleString()} Styles`;
    }

    populateStudioSelects();
    restoreCanvasState();
    applyStudioFrame(state.activeFrame);
    renderFilterFacets();
    renderGallery();
    bindGlobalEvents();
    // Warm CSS cache in background for instant Export Modal opening
    ensureCssSourcesLoaded();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
