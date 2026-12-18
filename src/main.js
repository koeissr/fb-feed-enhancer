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

const IGNORED_MUTATION_TAGS = new Set(["STYLE", "SCRIPT", "LINK", "META", "BR", "PATH", "CIRCLE", "RECT", "G", "DEFS", "SYMBOL"]);
let lastLayoutMutAt = 0;
function hasPendingAncestor(node) {
  let p = node.parentElement;
  for (let d = 0; d < 3 && p && p !== document.body; d++, p = p.parentElement) {
    if (pendingRoots.has(p)) return true;
  }
  return false;
}
function onMutations(mutations) {
  if (window.location.href !== state.lastHref) {
    handleNavigation();
    return;
  }
  if (!state.isActivePage || isDocumentTrulyHidden()) return;
  let shouldScheduleLayout = false;
  const watchLayout = !!mvState.layoutObserver;
  for (let i = 0; i < mutations.length; i++) {
    const added = mutations[i].addedNodes;
    for (let j = 0; j < added.length; j++) {
      const node = added[j];
      if (node.nodeType !== 1) continue;
      const tag = node.tagName;
      if (IGNORED_MUTATION_TAGS.has(tag)) continue;
      if (node.hasAttribute("data-ffe-ui") || (node.id && node.id.startsWith("ffe-"))) continue;
      if (watchLayout && !shouldScheduleLayout) {
        if (tag === "VIDEO" || tag === "IMG" || node.matches('[role="complementary"], [role="dialog"], [role="textbox"]')) {
          shouldScheduleLayout = true;
        }
      }
      if (tag === "VIDEO") {
        adoptVideo(node);
        continue;
      }
      if (!hasPendingAncestor(node)) {
        pendingRoots.add(node);
      }
    }
  }
  if (shouldScheduleLayout) {
    const now = performance.now();
    if (now - lastLayoutMutAt >= 200) {
      lastLayoutMutAt = now;
      scheduleViewerLayout();
    }
  }
  if (pendingRoots.size > CONFIG.MAX_PENDING_ROOTS) {
    pendingRoots.clear();
    const dialogs = getActiveFbDialogs();
    if (dialogs.length > 0) {
      for (let i = 0; i < dialogs.length; i++) pendingRoots.add(dialogs[i]);
    } else {
      const mainEl = document.querySelector('div[role="main"]');
      if (mainEl) pendingRoots.add(mainEl);
      else state.fullSeedPending = true;
    }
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
  if (navMediaRaf) {
    cancelAnimationFrame(navMediaRaf);
    navMediaRaf = 0;
  }
  resources.observers.dom?.disconnect?.();
  resources.observers.dom = null;
  resources.observers.interactive?.disconnect?.();
  resources.observers.interactive = null;
  clearTimeout(drainTimer);
  drainTimer = 0;
  rootedEls = new WeakSet();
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
  invalidateRects();
  if (resources.styleTag) resources.styleTag.disabled = true;
  if (typeof teardownVideoSeekBar === "function") teardownVideoSeekBar();
  if (typeof teardownMediaViewerEnhancer === "function") teardownMediaViewerEnhancer();
  if (typeof clearAllFeedHoverActions === "function") clearAllFeedHoverActions();
  if (typeof clearAutoLikeHoverTimer === "function") clearAutoLikeHoverTimer();
  setPanelVisibility(false);
  invalidateCache();
}
let navPumpTimer = 0;
let navMediaRaf = 0;
let coveredFeed = null;
function isOverlayPostRoute(path) {
  return /^\/(?:[^/]+\/(?:posts|videos)|groups\/[^/]+\/permalink|permalink\.php|photo)\b/i.test(path || "");
}
function handleNavigation() {
  if (!document.body) return;
  const href = window.location.href;
  if (href === state.lastHref) return;
  const previousPath = state.lastPath;
  const fromHome = !!state.lastHref && isHomeFeedPath(previousPath);
  const mediaRoute = getNativeMediaRouteKind();
  viewingFromHome = !!mediaRoute && (fromHome || viewingFromHome);
  state.lastHref = href;
  // 同步階段零強制重排：不在此呼叫 findPrimaryNativeVideo / querySelectorAll("img")，以免阻塞 FB pushState 渲染
  if (typeof hideVideoSeekBar === "function") hideVideoSeekBar();
  if (typeof clearAllFeedHoverActions === "function") clearAllFeedHoverActions();
  if (typeof clearAutoLikeHoverTimer === "function") clearAutoLikeHoverTimer();
  if (!mediaRoute && typeof hideNativeMediaViewerImmediate === "function") {
    hideNativeMediaViewerImmediate();
  }
  const path = window.location.pathname;
  const pathChanged = path !== state.lastPath;
  state.lastPath = path;
  const wasActive = state.isActivePage;
  state.isActivePage = isAllowedPage();
  invalidateCache();
  state.pendingLike = null;
  state.scrolling = false;
  state.adPrimed = false;
  if (navPumpTimer) {
    clearTimeout(navPumpTimer);
    navPumpTimer = 0;
  }
  if (navMediaRaf) {
    cancelAnimationFrame(navMediaRaf);
    navMediaRaf = 0;
  }
  if (state.isActivePage) {
    if (!wasActive) setupObservers();
    createControlPanel();
    setPanelVisibility(true);
    const overlay = mediaRoute || isOverlayPostRoute(path);
    const feed = wasActive ? document.querySelector('[role="feed"]') : null;
    const sameFeed = !!feed && coveredFeed?.deref() === feed;
    if (fromHome && overlay && feed) coveredFeed = new WeakRef(feed);
    if (!overlay) coveredFeed = null;
    const isModalNav = !!(overlay && feed && (fromHome || sameFeed)) || (sameFeed && isHomeFeedPath());
    if (!isModalNav) {
      invalidateRects();
      applyMultiColumnCSS();
      applyCleanerCSS();
      clearAllReelPlayingStates();
      if (!wasActive || pathChanged) state.fullSeedPending = true;
      if (!wasActive) refreshVideoList();
    }
    syncCycleTimer(false);
    // 讓出主執行緒一個畫面幀後再處理影片互斥與媒體頁工具列，避免卡住 FB 路由轉場
    navMediaRaf = requestAnimationFrame(() => {
      navMediaRaf = 0;
      if (!state.isActivePage || window.location.href !== href) return;
      const curMediaRoute = getNativeMediaRouteKind();
      pauseAllVideos(curMediaRoute === "video" || curMediaRoute === "reel" ? findPrimaryNativeVideo() : null);
      if (typeof syncNativeMediaViewerToolbar === "function") syncNativeMediaViewerToolbar();
    });
    // 延後補掃互動元素，讓 Facebook React 先完成貼文燈箱／媒體頁首幀掛載
    navPumpTimer = setTimeout(() => {
      navPumpTimer = 0;
      if (state.isActivePage && !isDocumentTrulyHidden()) {
        if (!isModalNav) applyLoginWallRemoval();
        pump(!isModalNav);
        if (typeof syncNativeMediaViewerToolbar === "function") syncNativeMediaViewerToolbar();
      }
    }, isModalNav ? 200 : 100);
  } else if (wasActive) {
    teardownActivePage();
  }
}
function onVisibility() {
  if (isDocumentTrulyHidden()) {
    handleMediaViewerScroll();
    if (typeof pauseAllVideos === "function") pauseAllVideos(null);
    return;
  }
  if (window.location.href !== state.lastHref) {
    handleNavigation();
    return;
  }
  scheduleViewerLayout();
  pump(false);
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
  registerEventListener(window, "scroll", clearAllFeedHoverActions, { passive: true, capture: true });
  registerEventListener(window, "scroll", clearAutoLikeHoverTimer, { passive: true, capture: true });
  if (HAS_SCROLL_END) {
    registerEventListener(window, "scrollend", markScrollEnd, { passive: true, capture: true });
    registerEventListener(window, "scrollend", handleVideoGuardScroll, { passive: true, capture: true });
  }
  registerEventListener(document, "pointerover", handleAutoLikeHoverCapture, { capture: true });
  registerEventListener(document, "mouseover", handleAutoLikeHoverCapture, { capture: true });
  registerEventListener(document, "pointerenter", handleAutoLikeHoverCapture, { capture: true });
  registerEventListener(document, "mouseenter", handleAutoLikeHoverCapture, { capture: true });
  registerEventListener(document, "pointerout", handleAutoLikeHoverOut, { passive: true, capture: true });
  registerEventListener(document, "mouseout", handleAutoLikeHoverOut, { passive: true, capture: true });
  registerEventListener(document, "mouseover", handleMouseOver, { passive: true });
  registerEventListener(document, "pointerleave", handleMediaViewerScroll, { passive: true });
  registerEventListener(document, "pointerleave", clearAllFeedHoverActions, { passive: true });
  registerEventListener(document, "pointercancel", handleMediaViewerScroll, { passive: true });
  registerEventListener(document, "pointercancel", clearAllFeedHoverActions, { passive: true });
  registerEventListener(document, "pointermove", handleSeekBarPointerMove, { passive: true });
  registerEventListener(document, "pointermove", handleMediaViewerPointerMove, { passive: true });
  registerEventListener(document, "pointermove", handleFeedHoverActionsPointerMove, { passive: true });
  registerEventListener(document, "pointermove", handleAutoLikePointerMove, { passive: true });
  registerEventListener(document, "pointerdown", handleMediaViewerPointerDown, { capture: true });
  registerEventListener(document, "pointerup", handleMediaViewerPointerUp, { passive: true });
  registerEventListener(document, "wheel", handleMediaViewerWheel, { passive: false, capture: true });
  registerEventListener(document, "click", onClick, { passive: true });
  registerEventListener(document, "click", handleMediaViewerClick, { capture: true });
  registerEventListener(document, "click", handleReelNativeCommentsClick, { capture: true });
  registerEventListener(document, "dblclick", handleMediaViewerDblClick, { capture: true });
  registerEventListener(document, "click", handleLinkClickSanitize, { capture: true });
  registerEventListener(document, "mousedown", handleLinkClickSanitize, { passive: true, capture: true });
  registerEventListener(document, "focusin", handleLinkClickSanitize, { passive: true, capture: true });
  registerEventListener(document, "keydown", handleCommentSortHotkey);
  registerEventListener(window, "keydown", handleGlobalStopKeydown, { capture: true });
  registerEventListener(window, "keydown", handleMediaViewerKeydown, { capture: true });
  registerEventListener(window, "keydown", handleMediaHotkeys, { capture: true });
  // 每個媒體事件只註冊一次，保留原本的處理順序。
  for (const [type, handlers] of Object.entries({
    play: [handleMediaPlayEvent, handleVideoGuardPlay, handleReelVideoEvent, handleSeekBarVideoEvent, handleToolbarVideoStateEvent],
    playing: [handleVideoReady, handleSeekBarVideoEvent, handleToolbarVideoStateEvent],
    loadedmetadata: [handleVideoReady],
    volumechange: [handleVolumeChange],
    ratechange: [handleMediaRateGuard],
    timeupdate: [handleReelTimeUpdateForPause, handleNativeVideoTimeUpdate, handleSeekBarVideoEvent],
    pause: [handleReelVideoEvent, handleSeekBarVideoEvent, handleToolbarVideoStateEvent],
    ended: [handleVideoEndedForPause, handleNativeVideoEnded, handleReelVideoEvent, handleSeekBarVideoEvent, handleToolbarVideoStateEvent],
  })) {
    registerEventListener(document, type, event => {
      if (!state.isActivePage || event.target?.tagName !== "VIDEO") return;
      for (const handler of handlers) {
        try { handler(event); } catch (error) { console.error("[FFE]", type, error); }
      }
    }, { passive: true, capture: true });
  }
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
