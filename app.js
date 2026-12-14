/* ==========================================================================
   ADD — 100+ Unique Animated Dropdown Menus Studio Application
   Pure ES6 JavaScript · Zero Dependencies
   ========================================================================== */

(function () {
  'use strict';

  const CATEGORIES = window.DROPDOWN_CATEGORIES || [];
  const ITEMS = window.DROPDOWN_ITEMS || [];
  const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));

  const state = {
    theme: document.documentElement.getAttribute('data-theme') || 'dark',
    openMode: 'click',
    activeCategory: 'all',
    searchQuery: '',
    allExpanded: false,
    topZ: 220,
    activeModalItem: null,
    activeModalTab: 'full',
    dropdownsCssText: null
  };

  // DOM References
  const el = {
    galleryGrid: document.getElementById('galleryGrid'),
    categoryPills: document.getElementById('categoryPills'),
    resultsCountText: document.getElementById('resultsCountText'),
    totalCountBadge: document.getElementById('totalCountBadge'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    modeButtons: document.querySelectorAll('.mode-btn'),
    toggleAllBtn: document.getElementById('toggleAllBtn'),
    toggleAllIcon: document.getElementById('toggleAllIcon'),
    toggleAllLabel: document.getElementById('toggleAllLabel'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIcon: document.getElementById('themeIcon'),
    codeModal: document.getElementById('codeModal'),
    modalIdBadge: document.getElementById('modalIdBadge'),
    modalTitle: document.getElementById('modalTitle'),
    modalCategoryBadge: document.getElementById('modalCategoryBadge'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalTabs: document.querySelectorAll('.modal-tab'),
    modalCopyBtn: document.getElementById('modalCopyBtn'),
    modalCopyLabel: document.getElementById('modalCopyLabel'),
    modalCodeContent: document.getElementById('modalCodeContent'),
    toastStack: document.getElementById('toastStack')
  };

  /* ------------------------------------------------------------------------
     Utilities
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

    // Keep max 3 stacked toasts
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

  /* ------------------------------------------------------------------------
     Theme & Open Mode Persistence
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

  /* ------------------------------------------------------------------------
     Dropdown Open / Close & Z-Index Management
     ------------------------------------------------------------------------ */
  function setDropdownOpen(ddEl, isOpen) {
    if (!ddEl) return;
    const card = ddEl.closest('.dd-card');
    const trigger = ddEl.querySelector('.dd-trigger');

    if (isOpen) {
      ddEl.classList.add('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
      if (card) {
        state.topZ += 1;
        card.classList.add('has-open-dd');
        card.style.zIndex = String(state.topZ);
      }
    } else {
      ddEl.classList.remove('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (card) {
        card.classList.remove('has-open-dd');
        card.style.zIndex = '';
      }
      // Also collapse any open nested submenu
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
      el.toggleAllLabel.textContent = state.allExpanded ? 'Close All' : 'Expand All';
    }
  }

  /* ------------------------------------------------------------------------
     Dropdown HTML Builders (Standard + Rich Interactive #081–#090)
     ------------------------------------------------------------------------ */
  function buildDropdownMarkup(item) {
    const caretHtml = `<span class="dd-caret" aria-hidden="true">${item.cls === 'dd-063' ? '' : '▾'}</span>`;

    // #081 Searchable Filter Menu
    if (item.interactive === 'search') {
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item" role="menuitem" data-label="${escapeHtml(entry.label)}">
            <span class="dd-item-main">
              <span class="dd-item-icon">${escapeHtml(entry.icon)}</span>
              <span>${escapeHtml(entry.label)}</span>
            </span>
            <span class="dd-item-meta">${escapeHtml(entry.meta)}</span>
          </button>`
        )
        .join('');
      return `
        <div class="dd ${item.cls}" data-dd-id="${item.id}">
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
            <span class="dd-item-meta">${escapeHtml(entry.meta)}</span>
          </button>`
        )
        .join('');
      return `
        <div class="dd ${item.cls}" data-dd-id="${item.id}">
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span class="dd-multi-label">Labels (${checkedCount})</span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">${rows}</div>
        </div>`;
    }

    // #083 User Profile Card Menu
    if (item.interactive === 'profile') {
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item ${entry.danger ? 'is-danger' : ''}" role="menuitem" data-label="${escapeHtml(entry.label)}">
            <span class="dd-item-main">
              <span class="dd-item-icon">${escapeHtml(entry.icon)}</span>
              <span>${escapeHtml(entry.label)}</span>
            </span>
            <span class="dd-item-meta">${escapeHtml(entry.meta)}</span>
          </button>`
        )
        .join('');
      return `
        <div class="dd ${item.cls}" data-dd-id="${item.id}">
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
                <div class="dd-profile-mail">abhinav@studio.dev</div>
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
              <span class="dd-item-icon">${escapeHtml(entry.icon)}</span>
              <span class="dd-item-text">
                <span>${escapeHtml(entry.label)}</span>
                <span class="dd-item-sub">${escapeHtml(entry.sub)}</span>
              </span>
            </span>
          </button>`
        )
        .join('');
      return `
        <div class="dd ${item.cls}" data-dd-id="${item.id}">
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span class="dd-item-main">
              <span>${escapeHtml(item.triggerLabel)}</span>
              <span class="dd-badge">${unreadCount}</span>
            </span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">
            <div class="dd-notif-head">
              <span>Notifications</span>
              <button type="button" class="dd-mark-read">Mark all read</button>
            </div>
            ${rows}
          </div>
        </div>`;
    }

    // #085 Theme Swatch Picker
    if (item.interactive === 'swatch') {
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item" role="menuitem" data-label="${escapeHtml(entry.label)}" data-color="${escapeHtml(entry.color)}">
            <span class="dd-item-main">
              <span class="dd-swatch-dot" style="background:${escapeHtml(entry.color)}"></span>
              <span>${escapeHtml(entry.label)}</span>
            </span>
            <span class="dd-item-meta">${escapeHtml(entry.meta)}</span>
          </button>`
        )
        .join('');
      return `
        <div class="dd ${item.cls}" data-dd-id="${item.id}">
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span class="dd-item-main">
              <span class="dd-swatch-chip" aria-hidden="true"></span>
              <span class="dd-swatch-label">${escapeHtml(item.triggerLabel)}</span>
            </span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">${rows}</div>
        </div>`;
    }

    // #086 Workspace Switcher
    if (item.interactive === 'workspace') {
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item ${entry.active ? 'is-active' : ''}" role="menuitem" data-label="${escapeHtml(entry.label)}" data-badge="${escapeHtml(entry.icon)}">
            <span class="dd-item-main">
              <span class="dd-ws-badge">${escapeHtml(entry.icon)}</span>
              <span class="dd-item-text">
                <span>${escapeHtml(entry.label)}</span>
                <span class="dd-item-sub">${escapeHtml(entry.sub)}</span>
              </span>
            </span>
            <span class="dd-item-meta">${entry.active ? '✓' : ''}</span>
          </button>`
        )
        .join('');
      return `
        <div class="dd ${item.cls}" data-dd-id="${item.id}">
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span class="dd-item-main">
              <span class="dd-ws-badge dd-ws-current">A</span>
              <span class="dd-ws-label">${escapeHtml(item.triggerLabel)}</span>
            </span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">${rows}</div>
        </div>`;
    }

    // #087 Status Dot Selector
    if (item.interactive === 'status') {
      const rows = item.items
        .map(
          (entry) => `
          <button type="button" class="dd-item" role="menuitem" data-label="${escapeHtml(entry.label)}" data-color="${escapeHtml(entry.color)}">
            <span class="dd-item-main">
              <span class="dd-status-dot" style="background:${escapeHtml(entry.color)};box-shadow:0 0 8px ${escapeHtml(entry.color)}"></span>
              <span>${escapeHtml(entry.label)}</span>
            </span>
            <span class="dd-item-meta">${escapeHtml(entry.meta)}</span>
          </button>`
        )
        .join('');
      return `
        <div class="dd ${item.cls}" data-dd-id="${item.id}">
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span class="dd-item-main">
              <span class="dd-status-dot dd-status-current" aria-hidden="true"></span>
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
          const kbds = (entry.keys || []).map((k) => `<kbd>${escapeHtml(k)}</kbd>`).join('');
          return `
            <button type="button" class="dd-item" role="menuitem" data-label="${escapeHtml(entry.label)}">
              <span class="dd-item-main">
                <span class="dd-item-icon">${escapeHtml(entry.icon)}</span>
                <span>${escapeHtml(entry.label)}</span>
              </span>
              <span class="dd-kbd-group">${kbds}</span>
            </button>`;
        })
        .join('');
      return `
        <div class="dd ${item.cls}" data-dd-id="${item.id}">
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
              <span class="dd-item-icon">${escapeHtml(entry.icon)}</span>
              <span>${escapeHtml(entry.label)}</span>
            </span>
            <span class="dd-item-meta">${escapeHtml(entry.meta)}</span>
          </button>`
        )
        .join('');
      return `
        <div class="dd ${item.cls}" data-dd-id="${item.id}">
          <div class="dd-split-wrap">
            <button type="button" class="dd-split-primary">${escapeHtml(item.triggerLabel)}</button>
            <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false" aria-label="More deploy options">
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
                  <span class="dd-item-meta">${escapeHtml(sub.meta)}</span>
                </button>`
              )
              .join('');
            return `
              <div class="dd-has-sub">
                <button type="button" class="dd-item dd-sub-trigger" aria-haspopup="menu">
                  <span class="dd-item-main">
                    <span class="dd-item-icon">${escapeHtml(entry.icon)}</span>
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
                <span class="dd-item-icon">${escapeHtml(entry.icon)}</span>
                <span>${escapeHtml(entry.label)}</span>
              </span>
              <span class="dd-item-meta">${escapeHtml(entry.meta)}</span>
            </button>`;
        })
        .join('');
      return `
        <div class="dd ${item.cls}" data-dd-id="${item.id}">
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
            <span>${escapeHtml(item.triggerLabel)}</span>
            ${caretHtml}
          </button>
          <div class="dd-menu" role="menu">${rows}</div>
        </div>`;
    }

    // Standard Dropdown Template (all remaining 90 styles)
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
      <div class="dd ${item.cls}" data-dd-id="${item.id}">
        <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false">
          <span>${escapeHtml(item.triggerLabel)}</span>
          ${caretHtml}
        </button>
        <div class="dd-menu" role="menu">${rows}</div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Rendering Category Pills & Gallery Cards
     ------------------------------------------------------------------------ */
  function getFilteredItems() {
    const q = state.searchQuery.trim().toLowerCase();
    return ITEMS.filter((item) => {
      if (state.activeCategory !== 'all' && item.category !== state.activeCategory) {
        return false;
      }
      if (!q) return true;
      const cat = CATEGORY_MAP.get(item.category);
      const haystack = [
        `#${item.code}`,
        item.code,
        item.cls,
        item.name,
        item.desc,
        item.motion,
        cat ? cat.name : ''
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderCategoryPills() {
    if (!el.categoryPills) return;
    const allCount = ITEMS.length;
    const counts = new Map();
    ITEMS.forEach((item) => {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    });

    const pills = [
      `<button type="button" class="filter-pill ${state.activeCategory === 'all' ? 'is-active' : ''}" data-category="all" role="tab" aria-selected="${state.activeCategory === 'all'}">
        <span>All Styles</span>
        <span class="pill-count">${allCount}</span>
      </button>`
    ];

    CATEGORIES.forEach((cat) => {
      const active = state.activeCategory === cat.id;
      pills.push(`
        <button type="button" class="filter-pill ${active ? 'is-active' : ''}" data-category="${cat.id}" role="tab" aria-selected="${active}">
          <span class="pill-dot" style="background:${cat.accent}" aria-hidden="true"></span>
          <span>${escapeHtml(cat.name)}</span>
          <span class="pill-count">${counts.get(cat.id) || 0}</span>
        </button>
      `);
    });

    el.categoryPills.innerHTML = pills.join('');
  }

  function renderGallery() {
    if (!el.galleryGrid) return;
    const filtered = getFilteredItems();

    if (el.resultsCountText) {
      const catObj = CATEGORY_MAP.get(state.activeCategory);
      const suffix = catObj ? ` in ${catObj.name}` : '';
      el.resultsCountText.textContent = `Showing ${filtered.length} of ${ITEMS.length} animated dropdown styles${suffix}`;
    }

    if (filtered.length === 0) {
      el.galleryGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching dropdown styles found</h3>
          <p>Try searching for "Origami", "Glass", "Spring", "Clip", "Cyber", or clear your filter.</p>
          <button type="button" class="studio-btn is-active" id="resetFiltersBtn">Reset Filters</button>
        </div>`;
      const resetBtn = document.getElementById('resetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.activeCategory = 'all';
          state.searchQuery = '';
          if (el.searchInput) el.searchInput.value = '';
          if (el.searchClearBtn) el.searchClearBtn.classList.remove('is-visible');
          renderCategoryPills();
          renderGallery();
        });
      }
      return;
    }

    const fragment = document.createDocumentFragment();
    filtered.forEach((item) => {
      const cat = CATEGORY_MAP.get(item.category);
      const card = document.createElement('article');
      card.className = 'dd-card';
      card.dataset.id = String(item.id);

      card.innerHTML = `
        <div class="card-head">
          <div class="card-meta">
            <div class="card-title-row">
              <span class="card-id">#${item.code}</span>
              <h3 class="card-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</h3>
            </div>
            <div class="card-cat-row">
              <span class="pill-dot" style="background:${cat ? cat.accent : '#818cf8'}" aria-hidden="true"></span>
              <span class="card-cat-tag">${escapeHtml(cat ? cat.name : item.category)}</span>
            </div>
          </div>
          <button type="button" class="copy-code-btn" data-copy-id="${item.id}" aria-label="Copy HTML and CSS for ${escapeHtml(item.name)}">
            &lt;/&gt; Code
          </button>
        </div>
        <div class="card-stage" data-stage="${escapeHtml(item.stageTheme || 'default')}">
          ${buildDropdownMarkup(item)}
        </div>
        <div class="card-foot">
          <p class="card-desc">${escapeHtml(item.desc)}</p>
          <div class="card-motion-row">
            <span class="motion-badge">${escapeHtml(item.motion)}</span>
            <span class="card-class-name">.${item.cls}</span>
          </div>
        </div>
      `;

      attachDropdownBehavior(card, item);
      if (state.allExpanded) {
        const ddEl = card.querySelector('.dd');
        setDropdownOpen(ddEl, true);
      }
      fragment.appendChild(card);
    });

    el.galleryGrid.innerHTML = '';
    el.galleryGrid.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     Per-Dropdown Interactive Behavior Wiring
     ------------------------------------------------------------------------ */
  function attachDropdownBehavior(card, item) {
    const ddEl = card.querySelector('.dd');
    const trigger = card.querySelector('.dd-trigger');
    if (!ddEl || !trigger) return;

    let hoverCloseTimer = null;

    // Trigger click works in both Click and Hover modes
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

    // Hover mode support with gentle close grace delay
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
      }, 150);
    });

    // #081 Live Search Filter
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
          if (emptyMsg) {
            emptyMsg.style.display = visible === 0 ? 'block' : 'none';
          }
        });
      }
    }

    // #084 Notification Drawer "Mark all read"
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
          showToast(`#${item.code} ${item.name} → All notifications marked read`);
        });
      }
    }

    // #089 Split Action Primary Button
    if (item.interactive === 'split') {
      const primaryBtn = ddEl.querySelector('.dd-split-primary');
      if (primaryBtn) {
        primaryBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          showToast(`#${item.code} ${item.name} → Primary action: ${item.triggerLabel}`);
        });
      }
    }

    // #090 Nested Submenu click fallback (for touch/mobile)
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

    // Menu Item Selection Handling
    ddEl.querySelectorAll('.dd-item:not(.dd-sub-trigger)').forEach((row) => {
      row.addEventListener('click', (e) => {
        e.stopPropagation();
        const label = row.dataset.label || row.textContent.trim();

        // Multi-Select (#082) stays open and updates badge count
        if (item.interactive === 'multiselect') {
          const checked = !row.classList.contains('is-checked');
          row.classList.toggle('is-checked', checked);
          row.setAttribute('aria-checked', String(checked));
          const box = row.querySelector('.dd-check');
          if (box) box.textContent = checked ? '✓' : '';
          const totalChecked = ddEl.querySelectorAll('.dd-item.is-checked').length;
          const lbl = ddEl.querySelector('.dd-multi-label');
          if (lbl) lbl.textContent = `Labels (${totalChecked})`;
          showToast(`#${item.code} ${item.name} → ${checked ? 'Checked' : 'Unchecked'} "${label}"`);
          return;
        }

        // Theme Swatch Picker (#085) updates trigger chip
        if (item.interactive === 'swatch') {
          const color = row.dataset.color || '#6366f1';
          const chip = ddEl.querySelector('.dd-swatch-chip');
          const lbl = ddEl.querySelector('.dd-swatch-label');
          if (chip) chip.style.background = color;
          if (lbl) lbl.textContent = label;
        }

        // Workspace Switcher (#086) updates active workspace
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

        // Status Dot Selector (#087) updates live status indicator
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

        showToast(`#${item.code} ${item.name} → Selected "${label}"`);
        if (!state.allExpanded) {
          setDropdownOpen(ddEl, false);
        }
      });
    });

    // Copy Code button on card
    const copyBtn = card.querySelector('.copy-code-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openCodeModal(item);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Standalone Code Extractor & Modal
     ------------------------------------------------------------------------ */
  const BASE_SNIPPET_CSS = `/* Minimal Base Dropdown Primitives */
.dd {
  --dd-bg: #161b26;
  --dd-bg-hover: rgba(129, 140, 248, 0.14);
  --dd-border: rgba(255, 255, 255, 0.14);
  --dd-text: #f1f5f9;
  --dd-muted: #94a3b8;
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
.dd.is-open .dd-menu {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}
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

  async function ensureCssSourceLoaded() {
    if (state.dropdownsCssText !== null) return state.dropdownsCssText;
    try {
      const resp = await fetch('dropdowns.css');
      if (resp.ok) {
        state.dropdownsCssText = await resp.text();
        return state.dropdownsCssText;
      }
    } catch (e) {}

    // Fallback: inspect loaded stylesheets
    try {
      for (const sheet of Array.from(document.styleSheets)) {
        if (sheet.href && sheet.href.includes('dropdowns.css')) {
          const rules = Array.from(sheet.cssRules || []).map((r) => r.cssText);
          state.dropdownsCssText = rules.join('\n');
          return state.dropdownsCssText;
        }
      }
    } catch (e) {}

    state.dropdownsCssText = '';
    return '';
  }

  function extractCssForItem(item, cssSource) {
    if (cssSource) {
      const marker = `/* === #${item.code} `;
      const start = cssSource.indexOf(marker);
      if (start !== -1) {
        const afterStart = cssSource.slice(start);
        const nextIdx = afterStart.indexOf('\n/* ===', 8);
        const nextCat = afterStart.indexOf('\n/* ====', 8);
        let end = afterStart.length;
        if (nextIdx !== -1 && nextIdx < end) end = nextIdx;
        if (nextCat !== -1 && nextCat < end) end = nextCat;
        return `${BASE_SNIPPET_CSS}\n\n${afterStart.slice(0, end).trim()}`;
      }
    }
    return `${BASE_SNIPPET_CSS}\n\n/* See dropdowns.css for .${item.cls} rules */`;
  }

  function formatCleanHtml(item) {
    return buildDropdownMarkup(item)
      .replace(/ data-dd-id="\d+"/g, '')
      .replace(/^\s+/gm, (m) => (m.length > 6 ? '  '.repeat(Math.min(4, Math.floor(m.length / 4))) : m))
      .trim();
  }

  function getModalCodeForTab(item, tab, cssSource) {
    const html = formatCleanHtml(item);
    const css = extractCssForItem(item, cssSource);
    const js = `<script>
  document.querySelectorAll('.dd-trigger').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.closest('.dd').classList.toggle('is-open');
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.dd.is-open').forEach((d) => d.classList.remove('is-open'));
  });
</script>`;

    if (tab === 'html') return html;
    if (tab === 'css') return css;
    return `<!-- #${item.code} ${item.name} — Standalone HTML + CSS + JS -->\n<style>\n${css}\n</style>\n\n${html}\n\n${js}`;
  }

  async function openCodeModal(item) {
    state.activeModalItem = item;
    state.activeModalTab = 'full';
    const cat = CATEGORY_MAP.get(item.category);

    if (el.modalIdBadge) el.modalIdBadge.textContent = `#${item.code}`;
    if (el.modalTitle) el.modalTitle.textContent = item.name;
    if (el.modalCategoryBadge) el.modalCategoryBadge.textContent = cat ? cat.name : item.category;

    el.modalTabs.forEach((tab) => {
      const active = tab.dataset.tab === 'full';
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (el.modalCopyLabel) el.modalCopyLabel.textContent = 'Copy Code';
    if (el.codeModal) {
      el.codeModal.classList.add('is-open');
      el.codeModal.setAttribute('aria-hidden', 'false');
    }

    const cssSource = await ensureCssSourceLoaded();
    if (el.modalCodeContent && state.activeModalItem === item) {
      el.modalCodeContent.textContent = getModalCodeForTab(item, state.activeModalTab, cssSource);
    }
  }

  function closeCodeModal() {
    state.activeModalItem = null;
    if (el.codeModal) {
      el.codeModal.classList.remove('is-open');
      el.codeModal.setAttribute('aria-hidden', 'true');
    }
  }

  async function copyModalCode() {
    const text = el.modalCodeContent ? el.modalCodeContent.textContent : '';
    if (!text) return;
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch (e) {}

    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        copied = true;
      } catch (e) {}
      document.body.removeChild(ta);
    }

    if (copied && el.modalCopyLabel) {
      el.modalCopyLabel.textContent = '✓ Copied!';
      const name = state.activeModalItem ? `#${state.activeModalItem.code} ${state.activeModalItem.name}` : 'Snippet';
      showToast(`Copied standalone ${state.activeModalTab.toUpperCase()} for ${name}`);
      window.setTimeout(() => {
        if (el.modalCopyLabel) el.modalCopyLabel.textContent = 'Copy Code';
      }, 1800);
    }
  }

  /* ------------------------------------------------------------------------
     Global Event Listeners & Initialization
     ------------------------------------------------------------------------ */
  function bindGlobalEvents() {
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

    // Expand All / Close All
    if (el.toggleAllBtn) {
      el.toggleAllBtn.addEventListener('click', () => {
        state.allExpanded = !state.allExpanded;
        syncExpandAllButton();
        document.querySelectorAll('.dd').forEach((dd) => {
          setDropdownOpen(dd, state.allExpanded);
        });
      });
    }

    // Live Search
    if (el.searchInput) {
      el.searchInput.addEventListener('input', () => {
        state.searchQuery = el.searchInput.value;
        if (el.searchClearBtn) {
          el.searchClearBtn.classList.toggle('is-visible', state.searchQuery.length > 0);
        }
        renderGallery();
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
        renderGallery();
      });
    }

    // Category Filter Pills
    if (el.categoryPills) {
      el.categoryPills.addEventListener('click', (e) => {
        const pill = e.target.closest('.filter-pill');
        if (!pill) return;
        state.activeCategory = pill.dataset.category || 'all';
        renderCategoryPills();
        renderGallery();
      });
    }

    // Modal controls
    if (el.modalCloseBtn) el.modalCloseBtn.addEventListener('click', closeCodeModal);
    if (el.codeModal) {
      el.codeModal.addEventListener('click', (e) => {
        if (e.target === el.codeModal) closeCodeModal();
      });
    }
    if (el.modalCopyBtn) el.modalCopyBtn.addEventListener('click', copyModalCode);

    el.modalTabs.forEach((tab) => {
      tab.addEventListener('click', async () => {
        if (!state.activeModalItem) return;
        state.activeModalTab = tab.dataset.tab || 'full';
        el.modalTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        const cssSource = await ensureCssSourceLoaded();
        if (el.modalCodeContent) {
          el.modalCodeContent.textContent = getModalCodeForTab(
            state.activeModalItem,
            state.activeModalTab,
            cssSource
          );
        }
      });
    });

    // Outside click closes open dropdowns
    document.addEventListener('click', (e) => {
      if (state.allExpanded) return;
      if (!e.target.closest('.dd')) {
        closeAllDropdowns();
      }
    });

    // Keyboard shortcuts: Escape closes modal/dropdowns, '/' focuses search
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
        document.activeElement.tagName !== 'TEXTAREA'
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
      if (savedMode === 'hover' || savedMode === 'click') {
        applyOpenMode(savedMode);
      } else {
        applyOpenMode('click');
      }
    } catch (e) {
      applyOpenMode('click');
    }

    if (el.totalCountBadge) {
      el.totalCountBadge.textContent = `${ITEMS.length} Styles`;
    }

    renderCategoryPills();
    renderGallery();
    bindGlobalEvents();
    // Warm CSS cache in background for instant Code Modal opens
    ensureCssSourceLoaded();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
