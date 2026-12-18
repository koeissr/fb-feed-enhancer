// 使用 media_viewer_enhancer.js 的檢視狀態與原生入口。
function hideZoomTriggerButton() {
  if (mvState.zoomBtn) mvState.zoomBtn.style.display = "none";
  mvState.zoomBtnTarget = null;
}

function isOpaqueBgColor(bg) {
  if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") return false;
  const m = bg.match(/rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+(?:\s*,\s*([\d.]+))?\s*\)/i);
  if (!m) return false;
  return m[1] === undefined ? true : parseFloat(m[1]) >= 0.85;
}

function isInsideNativeMainStage(el) {
  if (!getNativeMediaRouteKind() || !el) return false;
  const pImg = el.tagName === "IMG" ? findPrimaryNativePhoto() : null;
  if (pImg && (el === pImg || el.contains(pImg) || pImg.contains(el))) return true;
  const pVid = el.tagName === "VIDEO" ? findPrimaryNativeVideo() : null;
  if (pVid && (el === pVid || el.contains(pVid) || pVid.contains(el))) return true;
  return false;
}

function isLikelyAvatarOrIcon(img) {
  if (!img || img.tagName !== "IMG") return true;
  const src = img.currentSrc || img.src || "";
  if (!src || src.startsWith("data:") || src.includes("emoji.php") || src.includes("/rsrc.php/")) return true;
  let r;
  try {
    r = img.getBoundingClientRect();
  } catch {
    return true;
  }
  if (r.width < 72 || r.height < 72) return true;
  const cs = window.getComputedStyle(img);
  if (cs.borderRadius && (cs.borderRadius.includes("50%") || parseFloat(cs.borderRadius) >= Math.min(r.width, r.height) * 0.45)) {
    return true;
  }
  return false;
}

// 解析某圖片／影片對應的官方檢視頁點擊入口（支援動態牆、貼文留言對話窗、官方媒體頁右側留言串）
const PLAYER_BOUNDARY = '[role="article"], [aria-posinset], [role="dialog"], [role="feed"]';

function videoLink(el) {
  const link = el?.closest("a[href]");
  if (!link || (link.origin !== location.origin && !/^https:\/\/(www|web)\.facebook\.com$/.test(link.origin))) return null;
  return /\/(?:videos|reels?)\/|^\/watch(?:\/|$)/i.test(link.pathname) ? link : null;
}

function coversVideo(el, rect) {
  const box = el.getBoundingClientRect();
  const width = Math.min(box.right, rect.right) - Math.max(box.left, rect.left);
  const height = Math.min(box.bottom, rect.bottom) - Math.max(box.top, rect.top);
  return width >= rect.width * 0.7 && height >= rect.height * 0.7 &&
    box.width <= rect.width * 1.4 && box.height <= rect.height * 1.4;
}

function commonPlayerRoot(video, layer) {
  for (let node = video.parentElement; node && node !== document.body; node = node.parentElement) {
    if (node.contains(layer)) return node.querySelectorAll("video").length === 1 ? node : null;
    if (node.matches(PLAYER_BOUNDARY)) break;
  }
  return null;
}

// pointer-events:none 的 video 不在命中堆疊內，僅搜尋游標所在的小範圍容器。
function videoUnderLayer(layer, x, y) {
  if (layer.offsetWidth < 120 || layer.offsetHeight < 100) return null;
  let node = layer;
  for (let depth = 0; node && depth < 5 && node !== document.body; depth++, node = node.parentElement) {
    if (node.matches(PLAYER_BOUNDARY)) break;
    const video = node.querySelector("video");
    if (!video) continue;
    const r = video.getBoundingClientRect();
    if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom && isVideoVisuallyVisible(video)) return video;
    break;
  }
  return null;
}

function isBlockedByActiveDialog(el) {
  if (!el || getNativeMediaRouteKind()) return false;
  const dialogs = typeof getActiveFbDialogs === "function" ? getActiveFbDialogs() : [];
  if (!dialogs.length) return false;
  for (let i = 0; i < dialogs.length; i++) {
    if (dialogs[i].contains(el)) return false;
  }
  return true;
}

function findClickableMediaEntry(mediaEl, overlay = null) {
  if (!mediaEl || !mediaEl.isConnected) return null;
  if (mediaEl.closest(MV_UPPER_LAYER_SEL)) return null;
  if (isBlockedByActiveDialog(mediaEl)) return null;
  if (isInsideNativeMainStage(mediaEl)) return null;

  if (mediaEl.tagName === "IMG") {
    if (isLikelyAvatarOrIcon(mediaEl)) return null;
    const link = mediaEl.closest('a[href]');
    if (link) {
      const href = link.getAttribute("href") || "";
      if (/\/photo(?:\.php|\?|\/)|\/photos\/|\/videos\/|\/reel\/|\/watch/i.test(href)) {
        return link;
      }
    }
    // 留言區或相簿縮圖有時包在 role="button" 內
    const btnWrap = mediaEl.closest('[role="button"]');
    if (btnWrap && btnWrap.querySelector("img") === mediaEl) {
      const label = (btnWrap.getAttribute("aria-label") || "").toLowerCase();
      if (!/sticker|貼圖|gif|emoji|表情|頭像|profile/i.test(label)) {
        return btnWrap;
      }
    }
    return null;
  }

  if (mediaEl.tagName === "VIDEO") {
    if (typeof isBlockedAdOrFilteredVideo === "function" && isBlockedAdOrFilteredVideo(mediaEl)) return null;
    let r;
    try {
      r = mediaEl.getBoundingClientRect();
    } catch {
      return null;
    }
    if (r.width < 120 || r.height < 100) return null;
    const directLink = videoLink(mediaEl);
    if (directLink) return directLink;

    // Facebook 將播放器和可點擊層放在不同分支。只採用同一區塊且覆蓋本片的入口。
    const layer = videoLink(overlay) ?? overlay?.closest('[role="button"], [role="link"]') ?? overlay;
    if (layer && layer !== mediaEl && !layer.matches('button, input, [data-ffe-ui]') &&
        !layer.closest(MV_UPPER_LAYER_SEL) && coversVideo(layer, r)) {
      const group = commonPlayerRoot(mediaEl, layer);
      if (group && (videoLink(layer) || layer.matches('[role="button"], [role="link"], div:not([aria-label])'))) return layer;
    }
    const wrapper = mediaEl.closest('[role="button"], [role="link"], [tabindex="0"]');
    if (wrapper && coversVideo(wrapper, r) && commonPlayerRoot(mediaEl, wrapper)) return wrapper;
    return mediaEl;
  }
  return null;
}

function mediaIdentity(mediaEl, entry) {
  return JSON.stringify([location.href, entry.getAttribute("href"), mediaEl.getAttribute("src"),
    mediaEl.getAttribute("poster"), mediaEl.currentSrc]);
}

const pointerStacks = new WeakMap();
function mediaPointerStack(event) {
  if (!pointerStacks.has(event)) {
    pointerStacks.set(event, document.elementsFromPoint(event.clientX, event.clientY));
  }
  return pointerStacks.get(event);
}

function findHoverableMediaAt(x, y, stack = document.elementsFromPoint(x, y)) {
  const top = stack[0];
  if (!top || top.closest(MV_UPPER_LAYER_SEL)) return null;
  const link = videoLink(top);
  const layer = link ?? top.closest('[role="button"], [role="link"]');
  if (layer && !stack.some(el => el.tagName === "VIDEO" || el.tagName === "IMG")) {
    const video = videoUnderLayer(layer, x, y);
    if (video) {
      const entry = findClickableMediaEntry(video, layer);
      if (entry && entry !== video) return {mediaEl: video, entry};
    }
  }
  for (let i = 0; i < stack.length; i++) {
    const el = stack[i];
    if (!el || el === document.body || el === document.documentElement) break;
    if (el.id === "ffe-img-zoom-btn") continue;
    if (el.tagName === "IMG" || el.tagName === "VIDEO") {
      const entry = findClickableMediaEntry(el, stack[0]);
      return entry ? { mediaEl: el, entry } : null;
    }
    if (el.closest && el.closest(MV_UPPER_LAYER_SEL)) return null;
    const cs = window.getComputedStyle(el);
    if (!link && cs.pointerEvents !== "none" && isOpaqueBgColor(cs.backgroundColor)) return null;
  }
  return null;
}

function triggerOpenNativeMedia(mediaEl, entry) {
  if (!entry || !entry.isConnected) return false;
  const now = performance.now();
  if (now < mvState.exitCooldownUntil) return false;
  if (entry === mvState.lastTriggeredTarget?.deref() && now - mvState.lastTriggeredAt < 1500) return false;
  mvState.lastTriggeredTarget = new WeakRef(entry);
  mvState.lastTriggeredAt = now;
  mvState.openedByHover = true;
  seedAlbumFromTriggerCard(mediaEl);
  clearHoverTriggerTimer();
  hideZoomTriggerButton();
  try {
    // 讓原生入口處理播放，避免延遲導航期間二次切換。
    entry.click();
    return true;
  } catch {
    return false;
  }
}

// 按鈕模式沿用同一套媒體身分檢查。
function ensureZoomTriggerButton() {
  if (mvState.zoomBtn && mvState.zoomBtn.isConnected) return mvState.zoomBtn;
  if (!document.body) return null;
  const btn = document.createElement("button");
  btn.id = "ffe-img-zoom-btn";
  btn.type = "button";
  btn.setAttribute("data-ffe-ui", "1");
  btn.textContent = "🔍";
  btn.title = isZhLocale() ? "開啟官方媒體檢視" : "Open media viewer";
  Object.assign(btn.style, {
    position: "fixed",
    left: "0px",
    top: "0px",
    width: "30px",
    height: "30px",
    borderRadius: "8px",
    border: "1px solid #CBD5E0",
    background: "rgba(247, 248, 250, 0.92)",
    color: "#2D3748",
    fontSize: "14px",
    cursor: "pointer",
    display: "none",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 8px rgba(30, 41, 59, 0.2)",
    zIndex: String(MV_ZOOM_BTN_ZINDEX),
    padding: "0",
  });
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const target = mvState.zoomBtnTarget;
    hideZoomTriggerButton();
    if (target && target.mediaEl.isConnected && target.key === mediaIdentity(target.mediaEl, target.entry) && findClickableMediaEntry(target.mediaEl, target.entry) === target.entry) {
      triggerOpenNativeMedia(target.mediaEl, target.entry);
    }
  });
  document.body.appendChild(btn);
  mvState.zoomBtn = btn;
  return btn;
}

let lastMvPointerMoveAt = 0;
// === 全域事件處理：Hover 800ms 進入官方頁 + 官方頁滾輪/單擊/雙擊 ===
function handleMediaViewerPointerMove(e) {
  if (!state.isActivePage || !state.buttons.imageLightbox) return;
  const now = performance.now();
  if (document.pictureInPictureElement || isSettingsOrDrawerBlocking() || isScrolling(now)) {
    return handleMediaViewerScroll();
  }
  const x = e.clientX;
  const y = e.clientY;
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  mvState.lastPointerX = x;
  mvState.lastPointerY = y;

  // 剛由官方媒體頁退回動態牆時，啟動 1.4 秒防閃進冷卻，且須明確移動游標（>24px）才重新啟用懸浮觸發
  if (now < mvState.exitCooldownUntil) {
    clearHoverTriggerTimer();
    hideZoomTriggerButton();
    return;
  }
  if (mvState.requirePointerMoveAfterExit) {
    if (mvState.exitAnchorX >= 0 && Math.hypot(x - mvState.exitAnchorX, y - mvState.exitAnchorY) <= 24) {
      clearHoverTriggerTimer();
      hideZoomTriggerButton();
      return;
    }
    mvState.requirePointerMoveAfterExit = false;
  }

  if (mvState.dragging && mvState.transformedImg) {
    const dx = x - mvState.dragStartX;
    const dy = y - mvState.dragStartY;
    if (Math.hypot(dx, dy) > 3) mvState.dragMoved = true;
    mvState.tx = mvState.originTx + dx;
    mvState.ty = mvState.originTy + dy;
    applyNativePhotoTransform(mvState.transformedImg);
    return;
  }

  if (mvState.zoomBtn && (e.target === mvState.zoomBtn || mvState.zoomBtn.contains(e.target))) return;

  // 50ms 節流，避免每移動 1px 就執行 elementsFromPoint + getComputedStyle 造成掉幀
  if (now - lastMvPointerMoveAt < CONFIG.POINTER_MOVE_THROTTLE_MS) return;
  lastMvPointerMoveAt = now;

  const hit = findHoverableMediaAt(x, y, mediaPointerStack(e));
  if (!hit) {
    clearHoverTriggerTimer();
    hideZoomTriggerButton();
    return;
  }

  hit.key = mediaIdentity(hit.mediaEl, hit.entry);
  const mode = state.settings.imageLightboxMode;
  if (mode === "button") {
    const btn = ensureZoomTriggerButton();
    if (btn) {
      const r = hit.mediaEl.getBoundingClientRect();
      btn.style.left = `${Math.round(Math.max(6, r.right - 36))}px`;
      btn.style.top = `${Math.round(Math.max(6, r.top + 6))}px`;
      btn.style.display = "flex";
      mvState.zoomBtnTarget = hit;
    }
    return;
  }

  hideZoomTriggerButton();
  if (mode === "shift" && !e.shiftKey) {
    clearHoverTriggerTimer();
    return;
  }

  if (
    mvState.hoverCandidate &&
    mvState.hoverCandidate.mediaEl === hit.mediaEl &&
    mvState.hoverTimer &&
    mvState.hoverCandidate.entry === hit.entry && mvState.hoverCandidate.key === hit.key
  ) {
    return;
  }

  const delayMs = mode === "shift" ? 180 : clampHoverTriggerDelay(state.settings.imageLightboxDelay);
  clearHoverTriggerTimer();
  mvState.hoverCandidate = hit;
  mvState.hoverTimer = setTimeout(() => {
    mvState.hoverTimer = 0;
    const cand = mvState.hoverCandidate;
    mvState.hoverCandidate = null;
    if (!cand || !cand.mediaEl?.isConnected || !cand.entry?.isConnected) return;
    if (!state.isActivePage || isDocumentTrulyHidden() || isScrolling(performance.now()) || isSettingsOrDrawerBlocking() || document.pictureInPictureElement || !state.buttons.imageLightbox) return;
    const r = cand.mediaEl.getBoundingClientRect();
    const px = mvState.lastPointerX;
    const py = mvState.lastPointerY;
    if (px < r.left || px > r.right || py < r.top || py > r.bottom) return;
    const live = findHoverableMediaAt(px, py);
    if (live?.mediaEl !== cand.mediaEl || live.entry !== cand.entry) return;
    if (cand.key !== mediaIdentity(live.mediaEl, live.entry)) return;
    triggerOpenNativeMedia(cand.mediaEl, cand.entry);
  }, delayMs);
}
