  function updateButtonStyle(btn, isActive) {
    btn.style.backgroundColor = isActive ? "#769181" : "#EFEAE4";
    btn.style.color = isActive ? "#FFFFFF" : "#4A3F35";
    btn.style.border = isActive ? "1px solid #657F70" : "1px solid #C8BCB0";
  }
  function createBrandLogoSvg() {
    const img = document.createElement("img");
    img.src = "__FFE_BRAND_LOGO_DATA_URL__";
    img.alt = "";
    img.width = 40;
    img.height = 40;
    img.style.cssText = "display:block;width:40px;height:40px;border-radius:50%;object-fit:cover";
    return img;
  }
  function mountBrandPanel() {
    const panel = resources.panel;
    if (!panel || !state.isActivePage) return;
    const nav = document.querySelector('[role="navigation"][aria-label="帳號控制項和設定"],[role="navigation"][aria-label="Account controls and settings"],[role="navigation"][aria-label="帐号控制项和设置"]');
    if (nav) {
      if (panel.parentElement !== nav) nav.prepend(panel);
      panel.classList.remove("ffe-brand-fallback");
    } else {
      if (!panel.isConnected) document.body.append(panel);
      panel.classList.add("ffe-brand-fallback");
    }
    queueBrandIntro();
  }
  let brandMountObserver = null;
  let brandIntroTimer = 0;
  const BRAND_INTRO_KEY = "brandMenuIntroV1Seen";
  function dismissBrandIntro() {
    GM_setValue(BRAND_INTRO_KEY, true);
    clearTimeout(brandIntroTimer);
    brandIntroTimer = 0;
    resources.panel?.querySelector(".ffe-brand-intro")?.remove();
  }
  function queueBrandIntro() {
    if (brandIntroTimer || GM_getValue(BRAND_INTRO_KEY, false)) return;
    brandIntroTimer = setTimeout(() => {
      brandIntroTimer = 0;
      const panel = resources.panel;
      if (!panel || !state.isActivePage || GM_getValue(BRAND_INTRO_KEY, false)) return;
      if (panel.querySelector(".ffe-brand-intro")) return;
      const blocked = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"],.ffe-modal-backdrop')]
        .some(el => !panel.contains(el) && el.getBoundingClientRect().width > 0);
      if (!panel.isConnected || panel.classList.contains("ffe-brand-fallback") ||
          !panel.getBoundingClientRect().width || document.hidden || blocked || getNativeMediaRouteKind()) {
        queueBrandIntro();
        return;
      }
      const zh = isZhLocale();
      const hint = document.createElement("div");
      hint.className = "ffe-brand-intro";
      hint.setAttribute("role", "region");
      hint.setAttribute("aria-label", zh ? "增強器使用提示" : "Enhancer introduction");
      const message = document.createElement("p");
      message.textContent = zh ? "增強器已啟用，從這裡調整排版與功能。" : "Enhancer is enabled. Adjust your layout and features here.";
      const open = document.createElement("button");
      open.type = "button";
      open.textContent = zh ? "開啟選單" : "Open menu";
      registerEventListener(open, "click", () => toggleDrawer("layout"));
      const dismiss = document.createElement("button");
      dismiss.type = "button";
      dismiss.textContent = zh ? "知道了" : "Got it";
      registerEventListener(dismiss, "click", dismissBrandIntro);
      hint.append(message, open, dismiss);
      panel.append(hint);
    }, 1500);
  }
  function createValueLabel(id) {
    const el = document.createElement("div");
    if (id) el.id = id;
    Object.assign(el.style, {
      width: "40px",
      textAlign: "center",
      fontSize: "10px",
      lineHeight: "1.1",
      fontFamily: "ui-monospace,monospace",
      fontWeight: "bold",
      color: "#8A6D5D",
      whiteSpace: "nowrap",
    });
    return el;
  }
  function updateNumericLabels() {
    const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
    if (resources.colLabel?.isConnected) {
      resources.colLabel.textContent = isZh ? `${state.settings.columns}欄` : `${state.settings.columns}col`;
      resources.colLabel.style.color = state.buttons.columns ? "#8A6D5D" : "#8D8176";
    }
    if (resources.heightLabel?.isConnected) {
      resources.heightLabel.textContent = `${state.settings.maxHeight}vh`;
      resources.heightLabel.style.color = state.buttons.height ? "#8A6D5D" : "#8D8176";
    }
    if (resources.volLabel?.isConnected) {
      resources.volLabel.textContent = `${Math.round(state.settings.volume * 100)}%`;
      resources.volLabel.style.color = state.buttons.volume ? "#8A6D5D" : "#8D8176";
    }
    if (resources.speedLabel?.isConnected) {
      resources.speedLabel.textContent = `${Number(state.settings.playbackRate).toFixed(2).replace(/\.00$/, ".0").replace(/(\.\d)0$/, "$1")}x`;
      resources.speedLabel.style.color = state.buttons.speed ? "#8A6D5D" : "#8D8176";
    }
    if (resources.lightboxLabel?.isConnected) {
      const m = state.settings.imageLightboxMode;
      const d = typeof clampHoverTriggerDelay === "function" ? clampHoverTriggerDelay(state.settings.imageLightboxDelay) : 800;
      resources.lightboxLabel.textContent = !state.buttons.imageLightbox
        ? "off"
        : m === "shift"
          ? "Shift"
          : m === "button"
            ? "🔍"
            : `${d}ms`;
      resources.lightboxLabel.style.color = state.buttons.imageLightbox ? "#8A6D5D" : "#8D8176";
    }
  }
  function updatePadLabel() {
    if (resources.padBtn?.isConnected) {
      resources.padBtn.title = `游標觸發範圍 ${state.settings.hoverPad}px（僅貼文）/ Post-only hover pad`;
    }
    if (resources.padLabel?.isConnected) {
      resources.padLabel.textContent = state.buttons.hoverPad ? `${state.settings.hoverPad}px` : "off";
      resources.padLabel.style.color = state.buttons.hoverPad ? "#8A6D5D" : "#8D8176";
    }
  }
  function updateModeLabels() {
    if (resources.likeBtn?.isConnected) {
      resources.likeBtn.title = state.buttons.autoLikePost
        ? "游標自動點讚（僅留言）/ Hover like (comments only)"
        : "游標自動點讚 / Hover auto-like";
    }
    if (resources.expandBtn?.isConnected) {
      resources.expandBtn.title = state.buttons.postExpand
        ? "自動展開留言／回覆／更多留言（游標展開已停用）/ Comments, replies and more-comments auto-expand"
        : "自動展開留言／回覆／更多留言 / Comments, replies and more-comments auto-expand";
    }
    updateNumericLabels();
    updateCategoryDots();
  }
  function updateCategoryDots() {
    const map = {
      layout: state.buttons.sidebar || state.buttons.columns || state.buttons.height,
      feed: state.buttons.preventRefresh || state.buttons.allComments || state.buttons.postExpand || state.buttons.otherExpand || state.buttons.adHide || state.buttons.hideSuggested || state.buttons.like || state.buttons.autoLikePost || state.buttons.hoverPad,
    };
    for (const [cat, hasOn] of Object.entries(map)) {
      const btn = resources.drawerTriggers?.[cat];
      if (btn?.isConnected) {
        btn.classList.toggle("ffe-cat-has-on", !!hasOn);
      }
    }
  }
  function closeAllDrawers() {
    resources.activeDrawer = null;
    if (resources.panel?.isConnected) {
      resources.panel.querySelector(".ffe-brand-menu")?.setAttribute("hidden", "");
      resources.settingsBtn?.setAttribute("aria-expanded", "false");
    }
    for (const [cat, drawer] of Object.entries(resources.drawerContainers || {})) {
      if (drawer?.isConnected) {
        drawer.classList.remove("ffe-drawer-open");
        drawer.style.display = "none";
      }
      const trig = resources.drawerTriggers?.[cat];
      if (trig?.isConnected) trig.classList.remove("ffe-cat-active");
    }
  }
  function toggleDrawer(cat) {
    const drawer = resources.drawerContainers?.[cat];
    const trig = resources.drawerTriggers?.[cat];
    if (!drawer || !trig) return false;
    dismissBrandIntro();
    for (const [key, page] of Object.entries(resources.drawerContainers)) {
      page.style.display = key === cat ? "grid" : "none";
      resources.drawerTriggers[key]?.setAttribute("aria-selected", String(key === cat));
      if (resources.drawerTriggers[key]) resources.drawerTriggers[key].tabIndex = key === cat ? 0 : -1;
    }
    resources.panel.querySelector(".ffe-brand-menu").removeAttribute("hidden");
    resources.settingsBtn.setAttribute("aria-expanded", "true");
    resources.activeDrawer = cat;
    return true;
  }
  function createSmallButton(text, action) {
    const btn = document.createElement("button");
    Object.assign(btn.style, {
      padding: "2px 0",
      border: "1px solid #CBD5E0",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "12px",
      width: "19px",
      textAlign: "center",
      backgroundColor: "#EFEAE4",
      color: "#4A3F35",
      border: "1px solid #C8BCB0",
      lineHeight: "1",
    });
    btn.textContent = text;
    registerEventListener(btn, "click", action);
    return btn;
  }
  function createControlGroup(buttons) {
    const group = document.createElement("div");
    Object.assign(group.style, {
      display: "flex",
      justifyContent: "space-between",
      width: "40px",
      gap: "2px",
    });
    for (let i = 0; i < buttons.length; i++) group.append(buttons[i]);
    return group;
  }
  function createDrawerCell(elements) {
    const cell = document.createElement("div");
    cell.className = "ffe-drawer-cell";
    for (let i = 0; i < elements.length; i++) cell.appendChild(elements[i]);
    const label = document.createElement("span");
    label.className = "ffe-brand-control-label";
    label.textContent = elements[0]?.title.split(" / ")[0] || "";
    cell.append(label);
    return cell;
  }
  let outsideDrawerListenerBound = false;
  function createControlPanel() {
    if (!state.isActivePage || !document.body) return;
    if (state.panelCreated && resources.panel) { mountBrandPanel(); return; }
    if (resources.panel && !resources.panel.isConnected) {
      for (const drawer of Object.values(resources.drawerContainers || {})) {
        if (drawer?.isConnected) drawer.remove();
      }
      resources.panel = null;
      resources.drawerContainers = {};
      resources.drawerTriggers = {};
      resources.activeDrawer = null;
      resources.padBtn = null;
      resources.padLabel = null;
      resources.colLabel = null;
      resources.heightLabel = null;
      resources.volLabel = null;
      resources.speedLabel = null;
      resources.lightboxLabel = null;
      resources.likeBtn = null;
      resources.expandBtn = null;
      resources.settingsBtn = null;
      state.panelCreated = false;
    }

    const panel = document.createElement("div");
    panel.className = "ww-rail";
    panel.id = "ffe-dock";
    panel.classList.add("ffe-brand-panel");
    const menu = document.createElement("div");
    menu.className = "ffe-brand-menu";
    menu.id = "ffe-brand-menu";
    menu.hidden = true;
    menu.setAttribute("role", "dialog");
    menu.setAttribute("aria-label", "FB Omni Enhancer");
    const tabs = document.createElement("div");
    tabs.className = "ffe-brand-tabs";
    tabs.setAttribute("role", "tablist");
    menu.append(tabs);
    const createIconButton = (icon, key, action, title = "", id = "") => {
      const btn = document.createElement("button");
      if (id) btn.id = id;
      Object.assign(btn.style, {
        padding: "8px 0",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "bold",
        width: "40px",
        textAlign: "center",
        fontSize: "16px",
        lineHeight: "1",
        flex: "0 0 auto",
      });
      btn.textContent = icon;
      btn.title = title;
      btn.setAttribute("data-ffe-btn", key);
      const handler = () => {
        state.buttons[key] = !state.buttons[key];
        GM_setValue(`${key}Enabled`, state.buttons[key]);
        updateButtonStyle(btn, state.buttons[key]);
        action?.();
        updateModeLabels();
      };
      registerEventListener(btn, "click", handler);
      updateButtonStyle(btn, state.buttons[key]);
      return btn;
    };

    // === 1. 版面與排版抽屜元件（精簡移除無感 ↔️，新增即時數值標籤） ===
    const sidebarBtn = createIconButton("📐", "sidebar", applyMultiColumnCSS, "側欄收縮 / Toggle sidebar");
    const columnBtn = createIconButton("🗂️", "columns", applyMultiColumnCSS, "多欄佈局 / Multi-column layout");
    const columnControlGroup = createControlGroup([
      createSmallButton("−", () => adjustColumnCount(-1)),
      createSmallButton("+", () => adjustColumnCount(1)),
    ]);
    const colLabel = createValueLabel("ffe-label-columns");
    resources.colLabel = colLabel;

    const heightBtn = createIconButton("↕️", "height", applyMultiColumnCSS, `高度控制（${CONFIG.HEIGHT_MIN}～${CONFIG.HEIGHT_MAX}vh，每次${CONFIG.HEIGHT_STEP}）/ Height control`);
    const heightControlGroup = createControlGroup([
      createSmallButton("−", () => adjustMaxHeight(-CONFIG.HEIGHT_STEP)),
      createSmallButton("+", () => adjustMaxHeight(CONFIG.HEIGHT_STEP)),
    ]);
    const heightLabel = createValueLabel("ffe-label-height");
    resources.heightLabel = heightLabel;

    // === 2. 自動互動與淨化抽屜元件 ===
    const preventRefreshBtn = createIconButton("🔒", "preventRefresh", null, "防止切換分頁自動重新整理 / Prevent auto-refresh on tab switch");
    const allCommentsBtn = createIconButton("📋", "allComments", () => { if (state.buttons.allComments) pump(true); }, "預設切換所有／最新留言（燈箱內按 Insert / Ctrl+Insert）/ Auto comment sort");
    const postExpandBtn = createIconButton("📖", "postExpand", () => { if (state.buttons.postExpand) { seedInteractives(); pump(true); } }, "貼文自動展開查看更多 / Auto-expand post See More");
    const expandBtn = createIconButton("💬", "otherExpand", () => { if (state.buttons.otherExpand) { seedInteractives(); pump(true); } }, "安全版自動展開留言（僅燈箱與單一貼文頁）/ Safe comment auto-expand");
    resources.expandBtn = expandBtn;
    const adHideBtn = createIconButton("🚫", "adHide", () => {
      seedInteractives();
      applyExtraContentFilters();
      syncCycleTimer(false);
      pump(true);
    }, "隱藏贊助文（0ms 直接過濾）/ Hide Sponsored posts (instant CSS)", "ffe-btn-ad-hide");
    const hideSuggestedBtn = createIconButton("🧭", "hideSuggested", () => {
      seedInteractives();
      applyExtraContentFilters();
      syncCycleTimer(false);
      pump(true);
    }, "隱藏推薦貼文（為你推薦／追蹤／加入）/ Hide Suggested posts (Follow/Join)", "ffe-btn-hide-suggested");
    const likeBtn = createIconButton("❤️", "like", () => { if (!state.buttons.like) state.pendingLike = null; }, "游標自動點讚 / Hover auto-like");
    resources.likeBtn = likeBtn;
    const autoLikePostBtn = createIconButton("👍", "autoLikePost", () => {
      state.pendingLike = null;
      seedInteractives();
      syncCycleTimer(true);
      pump(true);
    }, "貼文自動點讚（每4秒，排除留言與廣告）/ Auto-like posts every 4s");
    const hoverBtn = createIconButton("🎯", "hoverPad", updatePadLabel, "游標觸發範圍（僅貼文）/ Post-only hover pad");
    resources.padBtn = hoverBtn;
    const hoverControlGroup = createControlGroup([
      createSmallButton("−", () => adjustHoverPad(-CONFIG.HOVER_PAD_STEP)),
      createSmallButton("+", () => adjustHoverPad(CONFIG.HOVER_PAD_STEP)),
    ]);
    const padLabel = createValueLabel("ffe-label-pad");
    resources.padLabel = padLabel;

    // === 3. 影片與媒體抽屜元件（音量聯動、統一倍速、懸浮播放、PiP、快捷鍵、Reels 播完暫停） ===
    const buildDrawer = (cat, titleText, cells) => {
      const drawer = document.createElement("div");
      drawer.id = `ffe-drawer-${cat}`;
      drawer.className = "ffe-brand-page";
      drawer.setAttribute("role", "tabpanel");
      drawer.setAttribute("aria-labelledby", "ffe-cat-" + cat);
      const titleEl = document.createElement("div");
      titleEl.className = "ffe-drawer-title";
      titleEl.textContent = titleText;
      drawer.appendChild(titleEl);
      for (let i = 0; i < cells.length; i++) drawer.appendChild(cells[i]);
      menu.appendChild(drawer);
      resources.drawerContainers[cat] = drawer;
      return drawer;
    };

    const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
    buildDrawer("layout", isZh ? "版面排版" : "Layout", [
      createDrawerCell([sidebarBtn]),
      createDrawerCell([columnBtn, columnControlGroup, colLabel]),
      createDrawerCell([heightBtn, heightControlGroup, heightLabel]),
    ]);
    buildDrawer("feed", isZh ? "互動淨化" : "Feed & Auto", [
      createDrawerCell([preventRefreshBtn]),
      createDrawerCell([allCommentsBtn]),
      createDrawerCell([postExpandBtn]),
      createDrawerCell([expandBtn]),
      createDrawerCell([adHideBtn]),
      createDrawerCell([hideSuggestedBtn]),
      createDrawerCell([likeBtn]),
      createDrawerCell([autoLikePostBtn]),
      createDrawerCell([hoverBtn, hoverControlGroup, padLabel]),
    ]);
    const createCategoryTrigger = (cat, icon, titleText) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = `ffe-cat-${cat}`;
      btn.className = "ffe-cat-btn";
      btn.title = titleText;
      btn.textContent = titleText.split(" / ")[0];
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-controls", "ffe-drawer-" + cat);
      const dot = document.createElement("span");
      dot.className = "ffe-cat-dot";
      btn.appendChild(dot);
      registerEventListener(btn, "click", (e) => {
        e.stopPropagation();
        toggleDrawer(cat);
      });
      resources.drawerTriggers[cat] = btn;
      return btn;
    };

    const layoutCatBtn = createCategoryTrigger("layout", "🗂️", "版面與多欄排版 / Layout & Columns");
    const feedCatBtn = createCategoryTrigger("feed", "⚡", "自動互動與廣告淨化 / Feed & Auto Controls");

    const settingsBtn = document.createElement("button");
    settingsBtn.type = "button";
    settingsBtn.id = "ffe-settings-btn";
    settingsBtn.className = "ffe-cat-btn ffe-logo-btn";
    settingsBtn.appendChild(createBrandLogoSvg());
    const brandName = document.createElement("span");
    brandName.className = "ffe-brand-name";
    brandName.textContent = isZh ? "增強器" : "Enhancer";
    const chevron = document.createElement("span");
    chevron.className = "ffe-brand-chevron";
    chevron.textContent = "▾";
    chevron.setAttribute("aria-hidden", "true");
    settingsBtn.append(brandName, chevron);
    settingsBtn.title = "FB Omni Enhancer";
    settingsBtn.setAttribute("aria-label", isZh ? "增強器選單" : "Enhancer menu");
    settingsBtn.setAttribute("aria-expanded", "false");
    settingsBtn.setAttribute("aria-controls", menu.id);
    registerEventListener(settingsBtn, "click", (e) => {
      e.stopPropagation();
      if (menu.hidden) toggleDrawer(resources.activeDrawer || "layout");
      else closeAllDrawers();
    });
    resources.settingsBtn = settingsBtn;

    tabs.append(layoutCatBtn, feedCatBtn);
    const advanced = document.createElement("button");
    advanced.type = "button";
    advanced.className = "ffe-brand-advanced";
    advanced.textContent = isZh ? "⚙️ 進階設定" : "⚙️ Advanced settings";
    registerEventListener(advanced, "click", () => {
      closeAllDrawers();
      toggleSettingsModal();
    });
    menu.append(advanced);
    panel.append(settingsBtn, menu);
    registerEventListener(panel, "keydown", e => {
      if (e.key === "Escape") {
        if (panel.querySelector(".ffe-brand-intro")) dismissBrandIntro();
        e.stopPropagation();
        closeAllDrawers();
        settingsBtn.focus();
      } else if (e.target.getAttribute("role") === "tab" && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        const cat = resources.activeDrawer === "layout" ? "feed" : "layout";
        toggleDrawer(cat);
        resources.drawerTriggers[cat].focus();
      }
    });

    // 僅在使用者真實點擊工具列與抽屜外部區域時才收合抽屜（徹底忽略腳本自動點擊與非人類事件；全域僅綁定一次）
    if (!outsideDrawerListenerBound) {
      outsideDrawerListenerBound = true;
      const handleOutsideDrawerPointer = (e) => {
        if (!resources.activeDrawer || suppressDrawerAutoClose) return;
        if (e && e.isTrusted === false) return;
        const path = typeof e.composedPath === "function" ? e.composedPath() : [];
        const target = e.target;
        const curPanel = resources.panel;
        if (curPanel && (path.includes(curPanel) || (target && curPanel.contains(target)))) return;
        const activeEl = resources.drawerContainers?.[resources.activeDrawer];
        if (activeEl && (path.includes(activeEl) || (target && activeEl.contains(target)))) return;
        closeAllDrawers();
      };
      registerEventListener(document, "pointerdown", handleOutsideDrawerPointer, { capture: true, passive: true });
    }

    resources.panel = panel;
    mountBrandPanel();
    if (!brandMountObserver) {
      brandMountObserver = new MutationObserver(() => {
        if (resources.panel && !resources.panel.isConnected) mountBrandPanel();
        else if (resources.panel?.classList.contains("ffe-brand-fallback")) mountBrandPanel();
      });
      brandMountObserver.observe(document.body, {childList:true, subtree:true});
    }
    state.panelCreated = true;
    updatePadLabel();
    updateModeLabels();
  }
  function setPanelVisibility(visible) {
    if (!resources.panel?.isConnected) return;
    resources.panel.style.display = visible ? "flex" : "none";
    if (!visible) closeAllDrawers();
  }
  function adjustColumnCount(change) {
    state.settings.columns = Math.max(1, state.settings.columns + change);
    GM_setValue("columnCount", state.settings.columns);
    if (state.buttons.columns) applyMultiColumnCSS();
    updateNumericLabels();
  }
  function adjustMaxHeight(change) {
    state.settings.maxHeight = Math.max(CONFIG.HEIGHT_MIN, Math.min(CONFIG.HEIGHT_MAX, state.settings.maxHeight + change));
    GM_setValue("maxHeight", state.settings.maxHeight);
    if (state.buttons.height) applyMultiColumnCSS();
    updateNumericLabels();
  }
  function adjustHoverPad(change) {
    state.settings.hoverPad = Math.max(0, Math.min(CONFIG.HOVER_PAD_MAX, state.settings.hoverPad + change));
    GM_setValue("hoverPad", state.settings.hoverPad);
    updatePadLabel();
  }
  function adjustVolume(change) {
    state.settings.volume = Math.max(0, Math.min(1, Math.round((state.settings.volume + change) * 10) / 10));
    GM_setValue("volume", state.settings.volume);
    if (state.buttons.volume) processAllVideos();
    updateNumericLabels();
  }
