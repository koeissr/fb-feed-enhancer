const HOVER_OPEN_MIN_DELAY = 400;
const HOVER_OPEN_MAX_DELAY = 1200;
const HOVER_OPEN_DEFAULT_DELAY = 800;
const MV_TOOLBAR_ZINDEX = 10050;
const MV_ZOOM_BTN_ZINDEX = 10025;
const MV_UPPER_LAYER_SEL = [
  '[role="menu"]',
  '[role="listbox"]',
  '[role="tooltip"]',
  '[role="alertdialog"]',
  '[aria-label*="聊天室"]',
  '[aria-label*="Messenger"]',
  '[aria-label*="通知"]',
  '[aria-label*="Notifications"]',
  ".ww-rail",
  ".ffe-drawer",
  "#ffe-settings-modal",
  "#ffe-mv-toolbar",
  "#ffe-img-zoom-btn",
].join(", ");

const mvState = {
  hoverTimer: 0,
  hoverCandidate: null,
  lastPointerX: 0,
  lastPointerY: 0,
  lastTriggeredAt: 0,
  lastTriggeredTarget: null,
  exitCooldownUntil: 0,
  swallowClicksUntil: 0,
  exitAnchorX: -1,
  exitAnchorY: -1,
  requirePointerMoveAfterExit: false,
  toolbar: null,
  counterEl: null,
  autoPlayBtn: null,
  secBtn: null,
  scaleEl: null,
  rotateBtn: null,
  resetBtn: null,
  vidControlsEl: null,
  vidPlayPauseBtn: null,
  vidVolLabelEl: null,
  vidSpeedLabelEl: null,
  vidLoopBtn: null,
  commentsBtn: null,
  pipBtn: null,
  downloadBtn: null,
  closeBtn: null,
  bottomNavEl: null,
  bottomPrevBtn: null,
  bottomNextBtn: null,
  zoomBtn: null,
  zoomBtnTarget: null,
  photoAutoActive: false,
  photoAutoTimer: 0,
  endExitTimer: 0,
  slideCheckTimer: 0,
  pendingAdvancePrevIndex: 0,
  pendingAdvanceSeen: null,
  videoAdvancedHref: "",
  clickDelayTimer: 0,
  scale: 1,
  rotation: 0,
  tx: 0,
  ty: 0,
  dragging: false,
  dragMoved: false,
  dragStartX: 0,
  dragStartY: 0,
  originTx: 0,
  originTy: 0,
  transformedImg: null,
  lastRouteHref: "",
  lastAutoCommentReelId: "",
  autoCommentTimer: 0,
  lastWheelNavAt: 0,
  syncTimer: 0,
  layoutObserver: null,
  layoutFrame: 0,
  openedByHover: false,
  pendingEntryHint: false,
  albumSetKey: "",
  albumIds: [],
  albumTotal: 0,
  albumIndex: 0,
  visitedMediaKeys: new Set(),
  slideshowVisitedKeys: new Set(),
};

function clampHoverTriggerDelay(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return HOVER_OPEN_DEFAULT_DELAY;
  const snapped = Math.round(n / 100) * 100;
  return Math.max(HOVER_OPEN_MIN_DELAY, Math.min(HOVER_OPEN_MAX_DELAY, snapped));
}

function getGlobalHoverDelayMs() {
  return clampHoverTriggerDelay(state.settings.imageLightboxDelay);
}

function getNativeMediaRouteKind(p = window.location.pathname) {
  if (/^\/photo(?:\.php|\/|$)/i.test(p) || /\/photos\//i.test(p)) return "photo";
  if (/^\/reels?\/\d+/i.test(p)) return "reel";
  if (/\/videos\//i.test(p) || /^\/watch(?:\/|$)/i.test(p)) return "video";
  return null;
}

function getCurrentReelId() {
  const m = (window.location.pathname || "").match(/^\/reels?\/(\d+)/i);
  return m ? m[1] : "";
}

function isSettingsOrDrawerBlocking() {
  if (resources.settingsModal && resources.settingsModal.style.display === "flex") return true;
  if (resources.activeDrawer) return true;
  return false;
}

function clearHoverTriggerTimer() {
  if (mvState.hoverTimer) {
    clearTimeout(mvState.hoverTimer);
    mvState.hoverTimer = 0;
  }
  mvState.hoverCandidate = null;
}

function clearPhotoAutoTimer() {
  if (mvState.photoAutoTimer) {
    clearTimeout(mvState.photoAutoTimer);
    mvState.photoAutoTimer = 0;
  }
}

function clearEndExitTimer() {
  if (mvState.endExitTimer) {
    clearTimeout(mvState.endExitTimer);
    mvState.endExitTimer = 0;
  }
}

function getStageHorizontalCenter(kind) {
  const vw = window.innerWidth || 1440;
  // 偵測右側白色留言欄左邊界（photo / video / 已開留言的 reel）
  let stageRight = vw;
  const commentBox = document.querySelector('[contenteditable="true"][role="textbox"], [aria-label*="公開留言"], [aria-label*="留言……"], [aria-label*="Write a comment"]');
  if (commentBox && commentBox.isConnected) {
    let panel = commentBox;
    for (let i = 0; i < 10 && panel && panel.parentElement && panel.parentElement !== document.body; i++) {
      const pr = panel.getBoundingClientRect();
      if (pr.width >= 300 && pr.width <= 520 && pr.height >= window.innerHeight * 0.5 && pr.left > vw * 0.55) {
        stageRight = Math.min(stageRight, pr.left);
        break;
      }
      panel = panel.parentElement;
    }
    if (stageRight === vw) {
      const cr = commentBox.getBoundingClientRect();
      if (cr.width > 80 && cr.left > vw * 0.55) {
        stageRight = Math.max(vw * 0.65, cr.left - 28);
      }
    }
  }
  const stageCenter = stageRight * 0.5;
  const media = kind === "photo" ? findPrimaryNativePhoto() : findPrimaryNativeVideo();
  if (media && media.isConnected) {
    const r = media.getBoundingClientRect();
    if (r.width >= 180 && r.height >= 140) {
      const mediaCenter = r.left + r.width * 0.5;
      // 僅在媒體中心落於舞台合理中軸（±12% 內）時採納，否則強制回歸左側黑色舞台正中央
      if (Math.abs(mediaCenter - stageCenter) <= stageRight * 0.12) {
        return Math.round(mediaCenter);
      }
    }
  }
  return Math.round(stageCenter);
}

function getPrimaryMediaCenterPoint() {
  const kind = getNativeMediaRouteKind();
  if (!kind) return null;
  const vh = window.innerHeight || 900;
  return { x: getStageHorizontalCenter(kind), y: Math.round(vh * 0.5) };
}

function showBottomRightEntryHint(onDone = null) {
  if (!state.buttons.mediaCenterToast || typeof showFfeMiniToast !== "function") {
    if (typeof onDone === "function") onDone();
    return;
  }
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
  const msg = isZh
    ? "💡 圖片/影片內單擊啟動輪播，圖片/影片內雙擊返回上一頁"
    : "💡 Single-click media to toggle slideshow, double-click media to exit";
  showFfeMiniToast(msg, "entry-hint", 3000, onDone);
}

function extractMediaKeyFromHref(href) {
  if (!href) return "";
  const fbid = (href.match(/[?&]fbid=(\d+)/i) || [])[1];
  if (fbid) return `p:${fbid}`;
  const watch = href.match(/[?&]v=(\d+)/);
  if (watch) return `v:${watch[1]}`;
  const vid = (href.match(/\/videos\/(?:[^/]+\/)?(\d+)/i) || [])[1];
  if (vid) return `v:${vid}`;
  const reel = (href.match(/\/reels?\/(\d+)/i) || [])[1];
  if (reel) return `r:${reel}`;
  return href.split("#")[0];
}

function extractAlbumSetKey(href) {
  if (!href) return "";
  const setM = (href.match(/[?&]set=([^&]+)/i) || [])[1];
  if (setM) return new URLSearchParams(href.split("?")[1]).get("set");
  const pcbM = (href.match(/\/videos\/(pcb\.\d+)\//i) || [])[1];
  if (pcbM) return pcbM;
  return "";
}

// 只以同一貼文的附件作為輪播依據。一般相簿或全站的上一張／下一張無法證明貼文有多件。
function seedAlbumFromTriggerCard(mediaEl) {
  const selector = '[role="article"], [aria-posinset], [role="dialog"]';
  const card = mediaEl?.closest(selector);
  const ids = new Set();
  let badgeTotal = 0;
  if (card) {
    for (const link of card.querySelectorAll('a[href*="fbid="], a[href*="/videos/"], a[href*="/watch"]')) {
      if (link.closest(selector) !== card || link.origin !== location.origin) continue;
      const media = link.querySelector("img,video");
      if (!media || (media.tagName === "IMG" && isLikelyAvatarOrIcon(media))) continue;
      const key = extractMediaKeyFromHref(link.href);
      if (!/^[pv]:\d+$/.test(key)) continue;
      ids.add(key);
      const badge = link.textContent.trim().match(/^\+(\d{1,3})$/);
      // 「剩下 N 個項目」包含角標所在格，只加上前面的相異附件。
      if (badge) badgeTotal = Math.max(badgeTotal, ids.size - 1 + Number(badge[1]));
    }
  }
  mvState.albumIds = [...ids];
  mvState.albumTotal = Math.max(ids.size, badgeTotal);
  mvState.albumSetKey = "";
  mvState.visitedMediaKeys.clear();
}

function syncAlbumPageCounter() {
  const href = location.href;
  const key = extractMediaKeyFromHref(href);
  const set = extractAlbumSetKey(href);
  const ids = mvState.albumIds;
  const sameGroup = set && set === mvState.albumSetKey;
  if (!ids.includes(key) && sameGroup && ids.length < mvState.albumTotal && /^pcb\./.test(set)) ids.push(key);
  if (!ids.includes(key) || (mvState.albumSetKey && !sameGroup)) {
    seedAlbumFromTriggerCard(null);
  }
  mvState.albumSetKey = set;
  mvState.albumIndex = mvState.albumIds.indexOf(key) + 1;
  mvState.visitedMediaKeys.add(key);
  if (isSingleMediaView()) mvState.photoAutoActive = false;
}

function isSingleMediaView(kind = getNativeMediaRouteKind()) {
  return (kind !== "photo" && kind !== "video") ||
    mvState.albumTotal < 2 || mvState.albumIndex < 1 ||
    mvState.albumIds[mvState.albumIndex - 1] !== extractMediaKeyFromHref(location.href);
}

const primaryPhotoCache = { href: "", t: -1e9, el: null };
const primaryVideoCache = { href: "", t: -1e9, el: null };
function invalidatePrimaryMediaCache() {
  primaryPhotoCache.href = "";
  primaryPhotoCache.t = -1e9;
  primaryPhotoCache.el = null;
  primaryVideoCache.href = "";
  primaryVideoCache.t = -1e9;
  primaryVideoCache.el = null;
}

function findPrimaryNativePhoto() {
  if (getNativeMediaRouteKind() !== "photo") return null;
  const now = performance.now();
  const href = location.href;
  if (
    primaryPhotoCache.href === href &&
    now - primaryPhotoCache.t < CONFIG.MEDIA_PRIMARY_CACHE_TTL_MS &&
    (!primaryPhotoCache.el || primaryPhotoCache.el.isConnected)
  ) {
    return primaryPhotoCache.el;
  }
  const scoped = document.querySelectorAll('[data-pagelet*="MediaViewer"] img, [role="dialog"] img, [role="main"] img');
  const imgs = scoped.length ? scoped : document.querySelectorAll("img");
  let best = null;
  let bestArea = 0;
  const vw = window.innerWidth || 1440;
  const vh = window.innerHeight || 900;
  for (let i = 0; i < imgs.length; i++) {
    const img = imgs[i];
    if (!img.isConnected) continue;
    // 先以零重排屬性快速過濾頭像與小圖示
    if (img.complete && img.naturalWidth > 0 && (img.naturalWidth < 180 || img.naturalHeight < 140)) continue;
    const src = img.currentSrc || img.src || "";
    if (!src || src.startsWith("data:") || src.includes("emoji.php") || src.includes("/rsrc.php/")) continue;
    if (img.closest('[role="feed"], [role="article"]')) continue;
    let r;
    try {
      r = img.getBoundingClientRect();
    } catch {
      continue;
    }
    if (r.width < 220 || r.height < 200) continue;
    if (r.left > vw * 0.62 || r.bottom <= 0 || r.top >= vh) continue;
    // 驗證該圖確實位於最上層可見區域，未被官方媒體頁黑底遮擋
    const cx = Math.max(0, Math.min(vw - 1, r.left + r.width * 0.5));
    const cy = Math.max(0, Math.min(vh - 1, r.top + r.height * 0.5));
    if (typeof document.elementFromPoint === "function") {
      const topEl = document.elementFromPoint(cx, cy);
      if (topEl && topEl !== img && !topEl.contains(img) && !img.contains(topEl) && !topEl.closest("#ffe-mv-toolbar, #ffe-mv-bottom-nav, #ffe-mini-toast")) {
        const topIsMediaOverlay = topEl.closest('[data-pagelet*="MediaViewer"], [role="dialog"], [role="main"]');
        if (!topIsMediaOverlay) continue;
      }
    }
    const area = r.width * r.height;
    if (area > bestArea) {
      bestArea = area;
      best = img;
    }
  }
  primaryPhotoCache.href = href;
  primaryPhotoCache.t = now;
  primaryPhotoCache.el = best;
  return best;
}

// 尋找目前官方媒體頁的主影片（排除底層動態牆 [role="feed"]）
function findPrimaryNativeVideo() {
  const kind = getNativeMediaRouteKind();
  if (!kind) return null;
  const now = performance.now();
  const href = location.href;
  if (
    primaryVideoCache.href === href &&
    now - primaryVideoCache.t < CONFIG.MEDIA_PRIMARY_CACHE_TTL_MS &&
    (!primaryVideoCache.el || primaryVideoCache.el.isConnected)
  ) {
    return primaryVideoCache.el;
  }
  const vids = document.querySelectorAll("video");
  let best = null;
  let bestArea = 0;
  const vw = window.innerWidth || 1440;
  const vh = window.innerHeight || 900;
  for (let i = 0; i < vids.length; i++) {
    const v = vids[i];
    if (!v.isConnected) continue;
    if (v.closest('[role="feed"], [aria-hidden="true"], [inert]')) continue;
    let r;
    try {
      r = v.getBoundingClientRect();
    } catch {
      continue;
    }
    if (r.width < 180 || r.height < 160) continue;
    if (r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw * 0.72) continue;
    if (isBlockedOrHiddenVideo(v)) continue;
    const left = Math.max(0, r.left);
    const top = Math.max(0, r.top);
    const width = Math.min(vw, r.right) - left;
    const height = Math.min(vh, r.bottom) - top;
    const hit = document.elementFromPoint(left + width / 2, top + height / 2);
    if (!hit || hit.closest('[role="dialog"]') !== v.closest('[role="dialog"]')) continue;
    if (hit.tagName === "VIDEO" && hit !== v) continue;
    const area = width * height;
    if (area > bestArea) {
      bestArea = area;
      best = v;
    }
  }
  primaryVideoCache.href = href;
  primaryVideoCache.t = now;
  primaryVideoCache.el = best;
  return best;
}
