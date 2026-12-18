function resetNativePhotoTransform() {
  if (mvState.transformedImg && mvState.transformedImg.isConnected) {
    mvState.transformedImg.style.transform = "";
    mvState.transformedImg.style.transformOrigin = "";
    mvState.transformedImg.style.cursor = "";
  }
  mvState.transformedImg = null;
  mvState.scale = 1;
  mvState.rotation = 0;
  mvState.tx = 0;
  mvState.ty = 0;
  mvState.dragging = false;
  updateToolbarIndicators();
}

function applyNativePhotoTransform(img) {
  const target = img || mvState.transformedImg || findPrimaryNativePhoto();
  if (!target || !target.isConnected) return;
  mvState.transformedImg = target;
  target.style.transformOrigin = "center center";
  target.style.transition = mvState.dragging ? "none" : "transform 0.08s ease-out";
  target.style.transform = `translate(${Math.round(mvState.tx)}px, ${Math.round(mvState.ty)}px) scale(${mvState.scale.toFixed(3)}) rotate(${mvState.rotation}deg)`;
  target.style.cursor = mvState.scale > 1.02 ? (mvState.dragging ? "grabbing" : "grab") : "pointer";
  updateToolbarIndicators();
}

function zoomNativePhotoBy(factor) {
  const img = findPrimaryNativePhoto();
  if (!img) return;
  const next = Math.max(1, Math.min(5, mvState.scale * factor));
  mvState.scale = next;
  if (next <= 1.02) {
    mvState.scale = 1;
    mvState.tx = 0;
    mvState.ty = 0;
  }
  applyNativePhotoTransform(img);
}

function armPostExitCooldown() {
  clearHoverTriggerTimer();
  hideZoomTriggerButton();
  const now = performance.now();
  mvState.exitCooldownUntil = now + 1400;
  // 單一圖片／影片／Reel 單擊即退時，若使用者習慣性「雙擊」，第 2 擊會在關閉後 ~100ms 穿透打中下層動態牆貼文；於 450ms 內原位吞噬殘留點擊
  mvState.swallowClicksUntil = now + 450;
  mvState.exitAnchorX = mvState.lastPointerX;
  mvState.exitAnchorY = mvState.lastPointerY;
  mvState.requirePointerMoveAfterExit = true;
}

function closeNativeMediaViewer() {
  armPostExitCooldown();
  stopPhotoAutoplay();
  resetNativePhotoTransform();
  const closeSelectors = [
    'div[role="button"][aria-label="關閉"]',
    'div[role="button"][aria-label="Close"]',
    'div[role="button"][aria-label="关闭"]',
    'a[aria-label="關閉"]',
    'a[aria-label="Close"]',
  ];
  for (let i = 0; i < closeSelectors.length; i++) {
    const btn = document.querySelector(closeSelectors[i]);
    if (btn && btn.isConnected) {
      const r = btn.getBoundingClientRect();
      if (r.width > 12 && r.height > 12 && r.top < 120 && r.left < 160) {
        btn.click();
        return true;
      }
    }
  }
  try {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, bubbles: true, cancelable: true }));
  } catch { }
  return true;
}

function findNativeNavButton(dir) {
  const selectors = dir === "prev"
    ? [
      '[role="button"][aria-label="上一張相片"]',
      '[role="button"][aria-label="Previous photo"]',
      '[role="button"][aria-label="上一张照片"]',
      '[role="button"][aria-label="上一個"]',
      '[role="button"][aria-label="Previous"]',
    ]
    : [
      '[role="button"][aria-label="下一張相片"]',
      '[role="button"][aria-label="Next photo"]',
      '[role="button"][aria-label="下一张照片"]',
      '[role="button"][aria-label="下一個"]',
      '[role="button"][aria-label="Next"]',
    ];
  for (let i = 0; i < selectors.length; i++) {
    const btns = document.querySelectorAll(selectors[i]);
    for (let j = 0; j < btns.length; j++) {
      const btn = btns[j];
      if (!btn || !btn.isConnected) continue;
      // 嚴格排除底層動態牆、右側欄、隱藏或惰性節點與本腳本 UI，杜絕單圖貼文誤抓背景「下一個」鈕
      if (btn.closest('[role="feed"], [role="complementary"], [aria-hidden="true"], [inert], #ffe-mv-toolbar, #ffe-mv-bottom-nav, .ww-rail, .ffe-drawer, #ffe-settings-modal')) {
        continue;
      }
      const r = btn.getBoundingClientRect();
      if (r.width > 12 && r.height > 12 && r.bottom > 0 && r.top < (window.innerHeight || 900)) {
        return btn;
      }
    }
  }
  return null;
}

function clickNativePrevMediaButton() {
  const btn = findNativeNavButton("prev");
  if (btn) {
    clearEndExitTimer();
    btn.click();
    return true;
  }
  return false;
}

function clickNativeNextMediaButton() {
  const btn = findNativeNavButton("next");
  if (btn) {
    btn.click();
    return true;
  }
  return false;
}

function clearSlideCheckTimer() {
  if (mvState.slideCheckTimer) {
    clearTimeout(mvState.slideCheckTimer);
    mvState.slideCheckTimer = 0;
  }
  mvState.pendingAdvancePrevIndex = 0;
  mvState.pendingAdvanceSeen = null;
}

function exitSlideshowAtEnd() {
  if (isSingleMediaView()) return;
  clearPhotoAutoTimer();
  clearEndExitTimer();
  clearSlideCheckTimer();
  mvState.photoAutoActive = false;
  updateToolbarIndicators();
  if (getNativeMediaRouteKind()) {
    closeNativeMediaViewer();
  }
}

function stopPhotoAutoplay() {
  mvState.photoAutoActive = false;
  clearPhotoAutoTimer();
  clearEndExitTimer();
  clearSlideCheckTimer();
  mvState.slideshowVisitedKeys.clear();
  updateToolbarIndicators();
}

function advanceSlideInAutoplay() {
  const kind = getNativeMediaRouteKind();
  if (kind !== "photo" && kind !== "video") return;
  if (isSingleMediaView(kind)) return;
  const prevIndex = mvState.albumIndex;
  // 已於最後一頁完整停留設定秒數（2秒／5秒）或影片播畢後，立即退出
  if (mvState.albumTotal >= 2 && prevIndex >= mvState.albumTotal) {
    exitSlideshowAtEnd();
    return;
  }
  const prevHref = window.location.href;
  const curKey = extractMediaKeyFromHref(prevHref);
  if (curKey) mvState.slideshowVisitedKeys.add(curKey);
  const seenBeforeClick = new Set(mvState.slideshowVisitedKeys);
  clearSlideCheckTimer();
  mvState.pendingAdvancePrevIndex = prevIndex;
  mvState.pendingAdvanceSeen = seenBeforeClick;
  const clicked = clickNativeNextMediaButton();
  if (!clicked) {
    exitSlideshowAtEnd();
    return;
  }
  // 僅作為「2.5 秒後仍未切頁」之逾時保底；正常切頁後改由 revealToolbarAtMediaCenter 在圖片載入顯示完成後才起算完整 2秒／5秒停留
  mvState.slideCheckTimer = setTimeout(() => {
    mvState.slideCheckTimer = 0;
    if (!mvState.photoAutoActive) {
      clearSlideCheckTimer();
      return;
    }
    const nextHref = window.location.href;
    const nextKey = extractMediaKeyFromHref(nextHref);
    const nextIndex = mvState.albumIndex;
    const wrappedToEarlier = prevIndex > 0 && nextIndex > 0 && nextIndex < prevIndex;
    const movedForward = prevIndex > 0 && nextIndex > prevIndex;
    clearSlideCheckTimer();
    if (nextHref === prevHref || wrappedToEarlier || (!movedForward && nextKey && seenBeforeClick.has(nextKey))) {
      exitSlideshowAtEnd();
      return;
    }
    if (nextKey) mvState.slideshowVisitedKeys.add(nextKey);
    // 若切頁成功但尚未排程下一輪（例如圖檔特殊狀態），補排程一次完整停留
    if (getNativeMediaRouteKind() === "photo" && !mvState.photoAutoTimer) {
      scheduleNextPhotoStep();
    }
  }, 2500);
}

function scheduleNextPhotoStep() {
  clearPhotoAutoTimer();
  clearEndExitTimer();
  if (!mvState.photoAutoActive || getNativeMediaRouteKind() !== "photo") return;
  const sec = Number(state.settings.lightboxPhotoAutoSec) === 5 ? 5 : 2;
  mvState.photoAutoTimer = setTimeout(() => {
    mvState.photoAutoTimer = 0;
    if (!mvState.photoAutoActive || getNativeMediaRouteKind() !== "photo") return;
    advanceSlideInAutoplay();
  }, sec * 1000);
}

function togglePhotoAutoplay() {
  const kind = getNativeMediaRouteKind();
  if (isSingleMediaView(kind)) return;
  const isZh = isZhLocale();
  if (mvState.photoAutoActive) {
    stopPhotoAutoplay();
    showFfeMiniToast(isZh ? "⏸️ 已暫停輪播" : "⏸️ Slideshow paused", "autoplay", 3000);
    return;
  }

  const href = location.href;
  mvState.photoAutoActive = true;
  mvState.slideshowVisitedKeys = new Set();
  const startKey = extractMediaKeyFromHref(href);
  if (startKey) mvState.slideshowVisitedKeys.add(startKey);
  clearEndExitTimer();
  const sec = Number(state.settings.lightboxPhotoAutoSec) === 5 ? 5 : 2;
  const video = kind === "video" ? findPrimaryNativeVideo() : null;
  const ended = video && (video.ended || (Number.isFinite(video.duration) &&
    video.duration > 0 && video.duration - video.currentTime < 0.35));
  if (video?.paused && !ended) ensureNativeVideoAutoPlay();

  const message = kind === "photo"
    ? (isZh ? `▶️ 已啟動輪播（每 ${sec} 秒切換）` : `▶️ Slideshow started (${sec}s)`)
    : (isZh ? "▶️ 已啟動輪播（播畢跳下一頁）" : "▶️ Slideshow started (next on end)");
  showFfeMiniToast(message, "autoplay", 3000, () => {
    if (!mvState.photoAutoActive || location.href !== href || isSingleMediaView()) return;
    if (kind === "photo") scheduleNextPhotoStep();
    else if (ended) advanceSlideInAutoplay();
  });
  updateToolbarIndicators();
}
