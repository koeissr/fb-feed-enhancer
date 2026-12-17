let playbackGeneration = 0;
function ensureNativeVideoAutoPlay(attempt = 0, generation = playbackGeneration) {
  if (isSingleMediaView() || generation !== playbackGeneration || !state.isActivePage || isDocumentTrulyHidden()) return;
  const kind = getNativeMediaRouteKind();
  if (kind !== "video" && kind !== "reel") return;
  const v = findPrimaryNativeVideo();
  if (!v) {
    if (attempt < 5) {
      setTimeout(() => ensureNativeVideoAutoPlay(attempt + 1, generation), 220);
    }
    return;
  }
  const source = v.currentSrc;
  const stillCurrent = () => generation === playbackGeneration && state.isActivePage &&
    !isDocumentTrulyHidden() && v.isConnected && v.currentSrc === source && findPrimaryNativeVideo() === v;
  if (typeof endedPausedVideos !== "undefined") endedPausedVideos.delete(v);
  if (state.buttons.volume) {
    if (typeof applyVolumeTo === "function") applyVolumeTo(v);
    if (state.settings.volume > 0 && typeof unmuteVideoViaNativeButton === "function") {
      unmuteVideoViaNativeButton(v);
    }
  }
  if (typeof applySpeedTo === "function" && state.buttons.speed) applySpeedTo(v);
  v.loop = !!state.settings.lightboxVideoLoop;
  // FB 播放器常在開播後 200~400ms 才渲染原生靜音鈕或重置 muted，延遲補檢強制同步取消靜音
  if (state.buttons.volume && state.settings.volume > 0) {
    setTimeout(() => {
      if (!stillCurrent()) return;
      if (typeof applyVolumeTo === "function") applyVolumeTo(v);
      if (v.muted && typeof unmuteVideoViaNativeButton === "function") {
        unmuteVideoViaNativeButton(v);
      }
    }, 320);
  }
  if (!v.paused) return;
  // 優先嘗試點擊官方大播放鈕（相簿 /videos/pcb.../ 頁面常見），再直接呼叫 v.play()
  const playOverlayBtn = v.parentElement?.querySelector('[role="button"][aria-label="播放影片"], [role="button"][aria-label="Play video"], [role="button"][aria-label="播放视频"], [role="button"][aria-label="播放"]');
  if (playOverlayBtn && playOverlayBtn.isConnected) {
    const pr = playOverlayBtn.getBoundingClientRect();
    const vr = v.getBoundingClientRect();
    if (pr.width >= 20 && pr.left >= vr.left - 20 && pr.right <= vr.right + 20 && pr.top >= vr.top - 20 && pr.bottom <= vr.bottom + 20) {
      try {
        playOverlayBtn.click();
      } catch { }
    }
  }
  if (v.paused) {
    try {
      const p = v.play();
      if (p && typeof p.catch === "function") {
        p.catch(error => {
          if (error.name !== "NotAllowedError" || !v.paused || !stillCurrent()) return;
          try {
            v.muted = true;
            const p2 = v.play();
            if (p2 && typeof p2.catch === "function") p2.catch(() => { });
          } catch { }
        });
      }
    } catch { }
  }
  if (attempt < 2) {
    setTimeout(() => {
      if (v.paused && !v.played.length && stillCurrent()) {
        ensureNativeVideoAutoPlay(attempt + 1, generation);
      }
    }, 420);
  }
}

function isNativeVideoAutoControlActive(v) {
  const kind = getNativeMediaRouteKind();
  if (kind !== "video" && kind !== "reel") return false;
  if (!state.settings.lightboxVideoLoop && !(kind === "video" && mvState.photoAutoActive)) return false;
  if (isSingleMediaView(kind)) return false;
  const primary = findPrimaryNativeVideo();
  return !primary || v === primary;
}

function triggerVideoAutoNextOnce() {
  const curHref = window.location.href;
  if (mvState.videoAdvancedHref === curHref) return;
  mvState.videoAdvancedHref = curHref;
  setTimeout(() => {
    if (getNativeMediaRouteKind() !== "video" || !mvState.photoAutoActive) return;
    if (window.location.href !== curHref) return;
    advanceSlideInAutoplay();
  }, 220);
}

function handleNativeVideoTimeUpdate(e) {
  const v = e && e.target;
  if (!v || v.tagName !== "VIDEO") return;
  if (getNativeMediaRouteKind() !== "video" || !mvState.photoAutoActive || state.settings.lightboxVideoLoop) return;
  const primary = findPrimaryNativeVideo();
  if (primary && v !== primary) return;
  if (Number.isFinite(v.duration) && v.duration > 1 && v.currentTime >= v.duration - 0.25) {
    triggerVideoAutoNextOnce();
  }
}

function handleNativeVideoEnded(e) {
  const v = e && e.target;
  if (!v || v.tagName !== "VIDEO") return;
  const kind = getNativeMediaRouteKind();
  if (kind !== "video" || isSingleMediaView(kind)) return;
  const primary = findPrimaryNativeVideo();
  if (primary && v !== primary) return;
  if (state.settings.lightboxVideoLoop) {
    if (typeof endedPausedVideos !== "undefined") endedPausedVideos.delete(v);
    try {
      v.currentTime = 0;
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => { });
    } catch { }
    return;
  }
  // 僅在使用者已啟動輪播模式時，影片播畢才自動跳下一頁（否則預設暫停不自動切頁）
  if (!mvState.photoAutoActive) return;
  triggerVideoAutoNextOnce();
}

const hiddenArrows = new Map();
function clearViewerTransitions() {
  for (const [arrow, [opacity, pointerEvents]] of hiddenArrows) {
    arrow.style.opacity = opacity;
    arrow.style.pointerEvents = pointerEvents;
  }
  hiddenArrows.clear();
  clearTimeout(mvState.clickDelayTimer);
  mvState.clickDelayTimer = 0;
  if (activeToastEl?.matches('[data-ffe-toast-kind="entry-hint"], [data-ffe-toast-kind="autoplay"]')) {
    clearTimeout(activeToastTimer);
    activeToastEl.remove();
    activeToastEl = null;
  }
}

function syncNativeSideArrowsAndBottomNav(kind, centerLeft) {
  if (isSingleMediaView(kind)) {
    if (mvState.bottomNavEl) mvState.bottomNavEl.style.display = "none";
    return;
  }
  const prevNative = findNativeNavButton("prev");
  const nextNative = findNativeNavButton("next");
  const hasMulti = !!(prevNative || nextNative);
  // 隱藏極左／極右原始箭頭視覺（保留 DOM 可點擊供中央下方按鈕代理）
  for (const arrow of [prevNative, nextNative]) {
    if (!arrow || hiddenArrows.has(arrow)) continue;
    hiddenArrows.set(arrow, [arrow.style.opacity, arrow.style.pointerEvents]);
    arrow.style.opacity = "0";
    arrow.style.pointerEvents = "none";
  }
  if (mvState.bottomNavEl) {
    const showBottom = (kind === "photo" || kind === "video") && hasMulti;
    mvState.bottomNavEl.style.display = showBottom ? "flex" : "none";
    mvState.bottomNavEl.style.left = centerLeft;
    if (mvState.bottomPrevBtn) mvState.bottomPrevBtn.style.display = prevNative ? "inline-flex" : "none";
    if (mvState.bottomNextBtn) mvState.bottomNextBtn.style.display = nextNative ? "inline-flex" : "none";
  }
}

function isPrimaryMediaReadyForLayout(kind) {
  if (kind === "photo") {
    const img = findPrimaryNativePhoto();
    if (!img || !img.complete || !(img.naturalWidth > 0)) return null;
    const r = img.getBoundingClientRect();
    return r.width >= 180 && r.height >= 140 ? { media: img, rect: r } : null;
  }
  if (kind === "video" || kind === "reel") {
    const vid = findPrimaryNativeVideo();
    if (!vid || vid.readyState < 1) return null;
    const r = vid.getBoundingClientRect();
    return r.width >= 180 && r.height >= 140 ? { media: vid, rect: r } : null;
  }
  return null;
}

function recenterViewerChrome(expectedKind = null) {
  const kind = getNativeMediaRouteKind();
  if (!kind || (expectedKind && kind !== expectedKind)) return;
  if (!mvState.toolbar || mvState.toolbar.style.display === "none") return;
  const nextPx = getStageHorizontalCenter(kind);
  const centerLeft = `${nextPx}px`;
  const curPx = parseFloat(mvState.toolbar.style.left) || 0;
  if (Math.abs(nextPx - curPx) > 4) {
    mvState.toolbar.style.left = centerLeft;
    if (mvState.bottomNavEl) mvState.bottomNavEl.style.left = centerLeft;
  }
  // 同步還提示膠囊公道：若中央提示膠囊正在顯示中，一起平滑對齊最新舞台正中央
  const activeToast = document.getElementById("ffe-mini-toast");
  if (activeToast && activeToast.style.transform && activeToast.style.transform.includes("-50%")) {
    const toastPx = parseFloat(activeToast.style.left) || 0;
    if (Math.abs(nextPx - toastPx) > 4) {
      activeToast.style.transition = "left 0.16s ease-out, opacity 0.22s ease";
      activeToast.style.left = centerLeft;
    }
  }
}

function scheduleViewerLayout() {
  if (!mvState.layoutObserver || mvState.layoutFrame) return;
  mvState.layoutFrame = requestAnimationFrame(() => {
    mvState.layoutFrame = 0;
    const kind = getNativeMediaRouteKind();
    if (!kind || !state.isActivePage || isDocumentTrulyHidden()) return;
    if (!state.buttons.reelsAutoOpenComments) syncMediaCommentsSidebarVisibility(kind);
    recenterViewerChrome(kind);
  });
}

function startRecenterWatcher(media) {
  stopRecenterWatcher();
  const observer = new ResizeObserver(scheduleViewerLayout);
  mvState.layoutObserver = observer;
  observer.observe(document.documentElement);
  if (media) {
    observer.observe(media);
    if (media.parentElement) observer.observe(media.parentElement);
  }
}

function stopRecenterWatcher() {
  mvState.layoutObserver?.disconnect();
  mvState.layoutObserver = null;
  cancelAnimationFrame(mvState.layoutFrame);
  mvState.layoutFrame = 0;
}

function revealToolbarAtMediaCenter(kind, expectedHref, attempt = 0, lastCx = -1, stableHits = 0) {
  if (mvState.syncTimer) {
    clearTimeout(mvState.syncTimer);
    mvState.syncTimer = 0;
  }
  if (!state.isActivePage || window.location.href !== expectedHref || getNativeMediaRouteKind() !== kind) return;
  const ready = isPrimaryMediaReadyForLayout(kind);
  const curCx = ready ? Math.round(ready.rect.left + ready.rect.width * 0.5) : -1;
  const nextStable = ready && lastCx >= 0 && Math.abs(curCx - lastCx) <= 3 ? stableHits + 1 : 0;

  // 必須等到主圖片／主影片完全載入且中心座標連續 2 幀穩定（避免 FB 右側留言欄剛撐開前抓到偏移座標）
  if ((!ready || nextStable < 2) && attempt < 20) {
    const nextDelay = attempt < 4 ? 120 : attempt < 12 ? 180 : 260;
    mvState.syncTimer = setTimeout(() => {
      mvState.syncTimer = 0;
      revealToolbarAtMediaCenter(kind, expectedHref, attempt + 1, curCx, nextStable);
    }, nextDelay);
    return;
  }
  const bar = ensureNativeToolbarDom();
  const centerLeft = `${getStageHorizontalCenter(kind)}px`;
  if (bar) {
    bar.style.left = centerLeft;
    bar.style.display = "flex";
    updateToolbarIndicators();
  }
  syncNativeSideArrowsAndBottomNav(kind, centerLeft);
  startRecenterWatcher(ready?.media);
  // 僅在多圖／多影音貼文才顯示「單擊啟動輪播、雙擊返回」提示；單一圖片／影片／Reel 不顯示輪播提示
  if (mvState.pendingEntryHint) {
    mvState.pendingEntryHint = false;
    if (!isSingleMediaView(kind)) {
      showBottomRightEntryHint(() => {
        if (window.location.href === expectedHref && kind === "photo" && mvState.photoAutoActive) {
          scheduleNextPhotoStep();
        }
      });
    }
  } else if (kind === "photo" && mvState.photoAutoActive && !isSingleMediaView(kind)) {
    scheduleNextPhotoStep();
  }
}

function hideNativeMediaViewerImmediate() {
  if (mvState.syncTimer) {
    clearTimeout(mvState.syncTimer);
    mvState.syncTimer = 0;
  }
  stopRecenterWatcher();
  if (mvState.toolbar) mvState.toolbar.style.display = "none";
  if (mvState.bottomNavEl) mvState.bottomNavEl.style.display = "none";
}

function syncNativeMediaViewerToolbar() {
  const kind = getNativeMediaRouteKind();
  const href = window.location.href;
  const prevWasViewer = mvState.lastRouteHref && getNativeMediaRouteKind(new URL(mvState.lastRouteHref).pathname);
  const routeChanged = href !== mvState.lastRouteHref;
  if (routeChanged) {
    playbackGeneration++;
    clearViewerTransitions();
    if (kind) syncAlbumPageCounter();
    if (isSingleMediaView(kind) && mvState.bottomNavEl) mvState.bottomNavEl.style.display = "none";
    handleMediaViewerScroll();
    mvState.lastRouteHref = href;
    mvState.videoAdvancedHref = "";
    resetNativePhotoTransform();
    clearEndExitTimer();
    stopRecenterWatcher();
    clearPhotoAutoTimer();
    if (mvState.syncTimer) {
      clearTimeout(mvState.syncTimer);
      mvState.syncTimer = 0;
    }
    if (!kind) {
      if (prevWasViewer) armPostExitCooldown();
      stopPhotoAutoplay();
      mvState.openedByHover = false;
      mvState.pendingEntryHint = false;
      mvState.albumSetKey = "";
      mvState.albumIds = [];
      mvState.albumTotal = 0;
      mvState.albumIndex = 0;
      mvState.visitedMediaKeys = new Set();
    } else if (!prevWasViewer) {
      // 初次進入官方媒體頁一律強制預設暫停自動輪播，並先隱藏工具列待主媒體完全載入後才定點顯示
      stopPhotoAutoplay();
      if (mvState.openedByHover) {
        mvState.openedByHover = false;
        mvState.pendingEntryHint = true;
      }
      if (mvState.toolbar) mvState.toolbar.style.display = "none";
      if (mvState.bottomNavEl) mvState.bottomNavEl.style.display = "none";
    }
  }
  if (!kind || !state.isActivePage) {
    stopRecenterWatcher();
    restoreHiddenMediaCommentsPanels();
    if (mvState.toolbar) mvState.toolbar.style.display = "none";
    if (mvState.bottomNavEl) mvState.bottomNavEl.style.display = "none";
    stopPhotoAutoplay();
    return;
  }

  syncMediaCommentsSidebarVisibility(kind);
  if (routeChanged || !mvState.toolbar || mvState.toolbar.style.display === "none") {
    revealToolbarAtMediaCenter(kind, href, 0);
  } else {
    updateToolbarIndicators();
    recenterViewerChrome(kind);
  }
  if (kind === "video" && !isSingleMediaView(kind)) {
    if (routeChanged) {
      const generation = playbackGeneration;
      requestAnimationFrame(() => ensureNativeVideoAutoPlay(0, generation));
    }
  }
}

function handleMediaViewerWheel(e) {
  if (!state.isActivePage || getNativeMediaRouteKind() !== "photo") return;
  const img = findPrimaryNativePhoto();
  if (!img) return;
  const r = img.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
  e.preventDefault();
  e.stopPropagation();
  const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
  zoomNativePhotoBy(factor);
}

function handleMediaViewerPointerDown(e) {
  if (e.button !== 0 || getNativeMediaRouteKind() !== "photo" || mvState.scale <= 1.02) return;
  const img = findPrimaryNativePhoto();
  if (!img || (e.target !== img && !img.contains(e.target))) return;
  mvState.dragging = true;
  mvState.dragMoved = false;
  mvState.dragStartX = e.clientX;
  mvState.dragStartY = e.clientY;
  mvState.originTx = mvState.tx;
  mvState.originTy = mvState.ty;
  mvState.transformedImg = img;
  e.preventDefault();
}

function handleMediaViewerPointerUp() {
  if (!mvState.dragging) return;
  mvState.dragging = false;
  applyNativePhotoTransform();
}

function handleMediaPrimarySingleClick(isSingle, e) {
  e.preventDefault();
  e.stopPropagation();
  // 單張圖片／單一影片／Reel：直接單擊即退出返回上一頁
  if (isSingle) {
    closeNativeMediaViewer();
    return;
  }
  if (mvState.clickDelayTimer) {
    clearTimeout(mvState.clickDelayTimer);
    mvState.clickDelayTimer = 0;
  }
  mvState.clickDelayTimer = setTimeout(() => {
    mvState.clickDelayTimer = 0;
    togglePhotoAutoplay();
  }, 220);
}

function shouldSwallowResidualExitClick(e) {
  if (!e || e.isTrusted === false) return false;
  if (performance.now() >= mvState.swallowClicksUntil) return false;
  if (mvState.exitAnchorX < 0 || mvState.exitAnchorY < 0) return true;
  return Math.hypot(e.clientX - mvState.exitAnchorX, e.clientY - mvState.exitAnchorY) <= 48;
}

function handleMediaViewerClick(e) {
  // 嚴格僅回應真實人類點擊
  if (!e || e.isTrusted === false) return;
  if (!state.isActivePage) return;
  const kind = getNativeMediaRouteKind();
  if (!kind) {
    const link = e.target?.closest?.('a[href*="fbid="], a[href*="/videos/"], a[href*="/watch"]');
    if (link) seedAlbumFromTriggerCard(link);
    if (shouldSwallowResidualExitClick(e)) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
    }
    return;
  }
  const t = e.target;
  if (!t || (t.closest && t.closest("#ffe-mv-toolbar, #ffe-mv-bottom-nav, .ww-rail, .ffe-drawer, #ffe-settings-modal"))) return;

  const isSingle = isSingleMediaView(kind);

  if (kind === "photo") {
    const img = findPrimaryNativePhoto();
    if (!img || (t !== img && !img.contains(t))) return;
    if (mvState.dragMoved) {
      mvState.dragMoved = false;
      return;
    }
    handleMediaPrimarySingleClick(isSingle, e);
    return;
  }

  // video / reel 模式：限定點擊影片主畫面（排除底部 54px 控制列與任何按鈕）
  const vid = findPrimaryNativeVideo();
  if (!vid) return;
  const vr = vid.getBoundingClientRect();
  const insideVideoFrame = e.clientX >= vr.left && e.clientX <= vr.right && e.clientY >= vr.top && e.clientY <= vr.bottom - 54;
  if (!insideVideoFrame) return;
  if (t.closest && t.closest('button, [role="button"], [role="slider"], a, input')) return;
  handleMediaPrimarySingleClick(isSingle, e);
}

function handleMediaViewerDblClick(e) {
  if (!e || e.isTrusted === false) return;
  if (!state.isActivePage) return;
  const kind = getNativeMediaRouteKind();
  if (!kind) {
    if (shouldSwallowResidualExitClick(e)) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
    }
    return;
  }
  const t = e.target;
  if (!t || (t.closest && t.closest("#ffe-mv-toolbar, #ffe-mv-bottom-nav, .ww-rail, .ffe-drawer, #ffe-settings-modal, button, [role='button'], [role='slider'], a, [role='article'], [contenteditable='true'], input, textarea"))) {
    return;
  }
  // 嚴格限定在圖片／影片主體範圍內雙擊才觸發退出（避開影片底部 54px 控制列）
  const media = kind === "photo" ? findPrimaryNativePhoto() : findPrimaryNativeVideo();
  if (!media) return;
  const mr = media.getBoundingClientRect();
  const bottomLimit = kind === "photo" ? mr.bottom : mr.bottom - 54;
  const insideMedia = e.clientX >= mr.left && e.clientX <= mr.right && e.clientY >= mr.top && e.clientY <= bottomLimit;
  if (!insideMedia) return;
  if (mvState.clickDelayTimer) {
    clearTimeout(mvState.clickDelayTimer);
    mvState.clickDelayTimer = 0;
  }
  e.preventDefault();
  e.stopPropagation();
  closeNativeMediaViewer();
}

function handleMediaViewerScroll() {
  clearHoverTriggerTimer();
  hideZoomTriggerButton();
}

function handleMediaViewerKeydown(e) {
  if (!state.isActivePage || !getNativeMediaRouteKind()) return;
  if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable)) return;
  if (e.key === "Escape") {
    stopPhotoAutoplay();
    resetNativePhotoTransform();
  } else if (e.key === "r" || e.key === "R") {
    if (getNativeMediaRouteKind() === "photo") {
      mvState.rotation = (mvState.rotation + 90) % 360;
      applyNativePhotoTransform();
    }
  } else if (e.key === "0") {
    if (getNativeMediaRouteKind() === "photo") resetNativePhotoTransform();
  }
}

function teardownMediaViewerEnhancer() {
  playbackGeneration++;
  clearViewerTransitions();
  clearHoverTriggerTimer();
  stopPhotoAutoplay();
  resetNativePhotoTransform();
  hideZoomTriggerButton();
  if (mvState.autoCommentTimer) {
    clearTimeout(mvState.autoCommentTimer);
    mvState.autoCommentTimer = 0;
  }
  if (mvState.syncTimer) {
    clearTimeout(mvState.syncTimer);
    mvState.syncTimer = 0;
  }
  if (mvState.clickDelayTimer) {
    clearTimeout(mvState.clickDelayTimer);
    mvState.clickDelayTimer = 0;
  }
  clearEndExitTimer();
  stopRecenterWatcher();
  restoreHiddenMediaCommentsPanels();
  if (mvState.toolbar && mvState.toolbar.isConnected) mvState.toolbar.remove();
  if (mvState.bottomNavEl && mvState.bottomNavEl.isConnected) mvState.bottomNavEl.remove();
  if (mvState.zoomBtn && mvState.zoomBtn.isConnected) mvState.zoomBtn.remove();
  mvState.toolbar = null;
  mvState.bottomNavEl = null;
  mvState.zoomBtn = null;
  mvState.zoomBtnTarget = null;
  mvState.lastRouteHref = "";
}
