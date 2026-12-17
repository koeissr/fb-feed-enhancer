  function hookHistory() {
    if (resources.historyHooks.length) return;
    const methods = ["pushState", "replaceState"];
    for (let i = 0; i < methods.length; i++) {
      const method = methods[i];
      const original = pageWindow.history?.[method];
      if (typeof original !== "function") continue;
      const wrapped = function (...args) {
        const result = original.apply(this, args);
        handleNavigation();
        return result;
      };
      try {
        pageWindow.history[method] = wrapped;
        resources.historyHooks.push({ method, original });
      } catch { }
    }
  }
  function restoreHistory() {
    for (let i = 0; i < resources.historyHooks.length; i++) {
      const { method, original } = resources.historyHooks[i];
      try {
        pageWindow.history[method] = original;
      } catch { }
    }
    resources.historyHooks.length = 0;
  }

  function onMutations(mutations) {
    if (window.location.href !== state.lastHref) {
      handleNavigation();
      return;
    }
    if (!state.isActivePage || isDocumentTrulyHidden()) return;
    for (let i = 0; i < mutations.length; i++) {
      const added = mutations[i].addedNodes;
      for (let j = 0; j < added.length; j++) {
        const node = added[j];
        if (node.nodeType !== 1) continue;
        if (node.tagName === "VIDEO") {
          adoptVideo(node);
          continue;
        }
        pendingRoots.add(node);
      }
    }
    if (pendingRoots.size > CONFIG.MAX_PENDING_ROOTS) {
      pendingRoots.clear();
      state.fullSeedPending = true;
    }
    pump(false);
  }
  function setupObservers() {
    if (!document.body) return;
    resources.observers.dom?.disconnect?.();
    resources.observers.dom = new MutationObserver(onMutations);
    resources.observers.dom.observe(document.body, { childList: true, subtree: true });
    setupInteractiveObserver();
  }
  function onHeadMutation() {
    if (window.location.href !== state.lastHref) handleNavigation();
  }
  function setupNavObserver() {
    if (resources.observers.nav || !document.head) return;
    resources.observers.nav = new MutationObserver(onHeadMutation);
    resources.observers.nav.observe(document.head, { childList: true, subtree: true, characterData: true });
  }
  function setupNavigationHandler() {
    registerEventListener(window, "popstate", handleNavigation);
    registerEventListener(window, "hashchange", handleNavigation);
    registerEventListener(window, "facebook:navigate", handleNavigation);
  }
  function teardownActivePage() {
    if (resources.cycleTimer) {
      clearInterval(resources.cycleTimer);
      resources.cycleTimer = 0;
    }
    if (navPumpTimer) {
      clearTimeout(navPumpTimer);
      navPumpTimer = 0;
    }
    resources.observers.dom?.disconnect?.();
    resources.observers.dom = null;
    resources.observers.interactive?.disconnect?.();
    resources.observers.interactive = null;
    observedInteractives.clear();
    postRoots.clear();
    visiblePosts.clear();
    visibleLikes.clear();
    visiblePostLikes.clear();
    visibleSeeMore.clear();
    visibleAutoExpand.clear();
    visibleReplies.clear();
    visibleMore.clear();
    pendingRoots.clear();
    pendingUnlike.clear();
    state.fullSeedPending = false;
    state.pendingLike = null;
    state.scrolling = false;
    state.adPrimed = false;
    state.lastAdHideAt = -1e9;
    invalidateRects();
    if (resources.styleTag) resources.styleTag.disabled = true;
    if (typeof teardownVideoSeekBar === "function") teardownVideoSeekBar();
    if (typeof teardownMediaViewerEnhancer === "function") teardownMediaViewerEnhancer();
    setPanelVisibility(false);
    invalidateCache();
  }
  let navPumpTimer = 0;
  function isOverlayPostRoute(path) {
    return /^\/(?:[^/]+\/(?:posts|videos)|groups\/[^/]+\/permalink|permalink\.php|photo)\b/i.test(path || "");
  }
  function handleNavigation() {
    if (!document.body) return;
    const href = window.location.href;
    if (href === state.lastHref) return;
    state.lastHref = href;
    // 路由切換或由影片頁返回動態牆時，強制全域停播所有非 PiP 影片
    if (typeof pauseAllVideos === "function") pauseAllVideos(null);
    if (typeof hideVideoSeekBar === "function") hideVideoSeekBar();
    if (typeof syncNativeMediaViewerToolbar === "function") syncNativeMediaViewerToolbar();
    const path = window.location.pathname;
    const pathChanged = path !== state.lastPath;
    state.lastPath = path;
    const wasActive = state.isActivePage;
    state.isActivePage = isAllowedPage();
    invalidateCache();
    state.pendingLike = null;
    state.scrolling = false;
    state.adPrimed = false;
    state.lastAdHideAt = -1e9;
    if (navPumpTimer) {
      clearTimeout(navPumpTimer);
      navPumpTimer = 0;
    }
    if (state.isActivePage) {
      if (!wasActive) setupObservers();
      createControlPanel();
      setPanelVisibility(true);
      const isModalNav = wasActive && pathChanged && isOverlayPostRoute(path) && !!document.querySelector('[role="feed"]');
      if (!isModalNav) {
        invalidateRects();
        applyMultiColumnCSS();
        applyCleanerCSS();
        clearAllReelPlayingStates();
        applyLoginWallRemoval();
        if (!wasActive || pathChanged) state.fullSeedPending = true;
        if (!wasActive) refreshVideoList();
      }
      syncCycleTimer(false);
      // 讓出主執行緒，避免在 Facebook history.pushState 堆疊內同步重掃卡死貼文燈箱渲染
      navPumpTimer = setTimeout(() => {
        navPumpTimer = 0;
        if (state.isActivePage && !isDocumentTrulyHidden()) {
          pump(!isModalNav);
          if (typeof syncNativeMediaViewerToolbar === "function") syncNativeMediaViewerToolbar();
        }
      }, isModalNav ? 180 : 80);
    } else if (wasActive) {
      teardownActivePage();
    }
  }
  function onVisibility() {
    if (isDocumentTrulyHidden()) {
      if (typeof pauseAllVideos === "function") pauseAllVideos(null);
      return;
    }
    if (window.location.href !== state.lastHref) {
      handleNavigation();
      return;
    }
    pump(true);
    syncCycleTimer(false);
  }
  function cleanupResources() {
    teardownActivePage();
    for (let i = 0; i < resources.eventHandlers.length; i++) {
      const { element, type, handler, options } = resources.eventHandlers[i];
      try {
        element?.removeEventListener?.(type, handler, options);
      } catch { }
    }
    resources.eventHandlers.length = 0;
    restoreHistory();
    resources.observers.nav?.disconnect?.();
    resources.observers.nav = null;
    if (resources.panel?.isConnected) resources.panel.remove();
    resources.panel = null;
    for (const drawer of Object.values(resources.drawerContainers || {})) {
      if (drawer?.isConnected) drawer.remove();
    }
    resources.drawerContainers = {};
    resources.drawerTriggers = {};
    resources.activeDrawer = null;
    if (resources.settingsModal?.isConnected) resources.settingsModal.remove();
    resources.settingsModal = null;
    resources.settingsBtn = null;
    resources.padBtn = null;
    resources.padLabel = null;
    resources.colLabel = null;
    resources.heightLabel = null;
    resources.volLabel = null;
    resources.speedLabel = null;
    resources.lightboxLabel = null;
    resources.likeBtn = null;
    resources.expandBtn = null;
    if (resources.styleTag?.isConnected) resources.styleTag.remove();
    if (resources.uiStyleTag?.isConnected) resources.uiStyleTag.remove();
    if (resources.cleanerStyleTag?.isConnected) resources.cleanerStyleTag.remove();
    resources.styleTag = null;
    resources.uiStyleTag = null;
    resources.cleanerStyleTag = null;
    state.styleInjected = false;
    outsideDrawerListenerBound = false;
    if (typeof clearScrollRecoveryTimer === "function") clearScrollRecoveryTimer();
    state.panelCreated = false;
    state.isActivePage = false;
    state.lastHref = "";
    state.lastPath = "";
    userUnlikedIds.clear();
    autoClickedLikeIds.clear();
    resources.videos.clear();
  }
  function handlePageHide(event) {
    if (!event.persisted) cleanupResources();
  }
  function handlePageShow(event) {
    if (!event.persisted) return;
    pageScroll.x = window.scrollX;
    pageScroll.y = window.scrollY;
    state.lastHref = "";
    state.scrolling = false;
    setupNavObserver();
    handleNavigation();
    if (state.isActivePage) {
      setupObservers();
      state.fullSeedPending = true;
      refreshVideoList();
      syncCycleTimer(false);
      pump(true);
    }
  }
  function init() {
    if (state.initialized) return;
    state.initialized = true;
    pageScroll.x = window.scrollX;
    pageScroll.y = window.scrollY;
    initStyleTag();
    applyCleanerCSS();
    setupNavigationHandler();
    setupNavObserver();
    registerEventListener(window, "scroll", markScroll, { passive: true, capture: true });
    registerEventListener(window, "scroll", handleScrollUpRecovery, { passive: true, capture: true });
    registerEventListener(window, "scroll", handleVideoGuardScroll, { passive: true, capture: true });
    registerEventListener(window, "scroll", handleMediaViewerScroll, { passive: true, capture: true });
    if (HAS_SCROLL_END) {
      registerEventListener(window, "scrollend", markScrollEnd, { passive: true, capture: true });
      registerEventListener(window, "scrollend", handleVideoGuardScroll, { passive: true, capture: true });
    }
    registerEventListener(document, "mouseover", handleMouseOver, { passive: true });
    registerEventListener(document, "pointermove", handleSeekBarPointerMove, { passive: true });
    registerEventListener(document, "pointermove", handleMediaViewerPointerMove, { passive: true });
    registerEventListener(document, "pointerdown", handleMediaViewerPointerDown, { capture: true });
    registerEventListener(document, "pointerup", handleMediaViewerPointerUp, { passive: true });
    registerEventListener(document, "wheel", handleMediaViewerWheel, { passive: false, capture: true });
    registerEventListener(document, "click", onClick, { passive: true });
    registerEventListener(document, "click", handleMediaViewerClick, { capture: true });
    registerEventListener(document, "dblclick", handleMediaViewerDblClick, { capture: true });
    registerEventListener(document, "click", handleLinkClickSanitize, { capture: true });
    registerEventListener(document, "mouseover", handleLinkClickSanitize, { passive: true, capture: true });
    registerEventListener(document, "mousedown", handleLinkClickSanitize, { passive: true, capture: true });
    registerEventListener(document, "focusin", handleLinkClickSanitize, { passive: true, capture: true });
    registerEventListener(document, "keydown", handleCommentSortHotkey);
    registerEventListener(window, "keydown", handleGlobalStopKeydown, { capture: true });
    registerEventListener(window, "keydown", handleMediaViewerKeydown, { capture: true });
    registerEventListener(window, "keydown", handleMediaHotkeys, { capture: true });
    registerEventListener(document, "play", handleVideoPlay, { passive: true, capture: true });
    registerEventListener(document, "playing", handleVideoPlay, { passive: true, capture: true });
    registerEventListener(document, "loadedmetadata", handleVideoPlay, { passive: true, capture: true });
    registerEventListener(document, "volumechange", handleVideoPlay, { passive: true, capture: true });
    registerEventListener(document, "play", handleMediaPlayEvent, { passive: true, capture: true });
    registerEventListener(document, "playing", handleMediaRateGuard, { passive: true, capture: true });
    registerEventListener(document, "loadedmetadata", handleMediaRateGuard, { passive: true, capture: true });
    registerEventListener(document, "ratechange", handleMediaRateGuard, { passive: true, capture: true });
    registerEventListener(document, "play", handleVideoGuardPlay, { capture: true });
    registerEventListener(document, "play", handleReelVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "timeupdate", handleReelTimeUpdateForPause, { passive: true, capture: true });
    registerEventListener(document, "timeupdate", handleNativeVideoTimeUpdate, { passive: true, capture: true });
    registerEventListener(document, "pause", handleReelVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "ended", handleVideoEndedForPause, { passive: true, capture: true });
    registerEventListener(document, "ended", handleNativeVideoEnded, { passive: true, capture: true });
    registerEventListener(document, "ended", handleReelVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "play", handleSeekBarVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "playing", handleSeekBarVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "timeupdate", handleSeekBarVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "pause", handleSeekBarVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "ended", handleSeekBarVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "visibilitychange", onVisibility);
    registerEventListener(window, "pagehide", handlePageHide);
    registerEventListener(window, "pageshow", handlePageShow);
    state.lastHref = "";
    handleNavigation();
  }
  installVirtualBufferHook();
  setupPreventRefresh();
  hookHistory();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
