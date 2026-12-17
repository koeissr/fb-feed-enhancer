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
  stillAnchorX: 0,
  stillAnchorY: 0,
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
  vidVolLabelEl: null,
  vidSpeedLabelEl: null,
  vidLoopBtn: null,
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
  syncTimer: 0,
  recenterInterval: 0,
  openedByHover: false,
  pendingEntryHint: false,
  albumSetKey: "",
  albumIds: [],
  albumTotal: 0,
  albumIndex: 0,
  visitedMediaKeys: new Set(),
};

function clampHoverTriggerDelay(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return HOVER_OPEN_DEFAULT_DELAY;
  const snapped = Math.round(n / 100) * 100;
  return Math.max(HOVER_OPEN_MIN_DELAY, Math.min(HOVER_OPEN_MAX_DELAY, snapped));
}

function getNativeMediaRouteKind() {
  const p = window.location.pathname || "";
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
  const vid = (href.match(/\/videos\/(?:[^/]+\/)?(\d+)/i) || [])[1];
  if (vid) return `v:${vid}`;
  const reel = (href.match(/\/reels?\/(\d+)/i) || [])[1];
  if (reel) return `r:${reel}`;
  return href.split("#")[0];
}

function extractAlbumSetKey(href) {
  if (!href) return "";
  const setM = (href.match(/[?&]set=([^&]+)/i) || [])[1];
  if (setM) return decodeURIComponent(setM);
  const pcbM = (href.match(/\/videos\/(pcb\.\d+)\//i) || [])[1];
  if (pcbM) return pcbM;
  return "";
}

function seedAlbumFromTriggerCard(mediaEl) {
  mvState.albumIds = [];
  mvState.albumTotal = 0;
  mvState.albumIndex = 0;
  mvState.visitedMediaKeys = new Set();
  if (!mediaEl || !mediaEl.isConnected) return;
  const card = mediaEl.closest('[role="article"], [aria-posinset], [role="dialog"]');
  if (!card) return;
  const links = card.querySelectorAll('a[href*="fbid="], a[href*="/videos/pcb."]');
  const ids = [];
  for (let i = 0; i < links.length; i++) {
    const href = links[i].getAttribute("href") || "";
    const key = extractMediaKeyFromHref(href);
    if (key && !ids.includes(key)) ids.push(key);
  }
  // 偵測貼文多圖縮圖上的「+N」隱藏張數徽章
  let extraCount = 0;
  const spans = card.querySelectorAll("span, div");
  for (let i = 0; i < spans.length; i++) {
    if (spans[i].children.length > 0) continue;
    const t = (spans[i].textContent || "").trim();
    const m = t.match(/^\+(\d{1,3})$/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n > extraCount) extraCount = n;
    }
  }
  if (ids.length > 0) {
    mvState.albumIds = ids;
    mvState.albumTotal = ids.length + extraCount;
  }
}

function syncAlbumPageCounter() {
  const kind = getNativeMediaRouteKind();
  if (kind !== "photo" && kind !== "video") {
    mvState.albumIndex = 0;
    mvState.albumTotal = 0;
    return;
  }
  const href = window.location.href;
  const setKey = extractAlbumSetKey(href);
  const curKey = extractMediaKeyFromHref(href);
  if (setKey && setKey !== mvState.albumSetKey) {
    mvState.albumSetKey = setKey;
    if (mvState.albumIds.length && !mvState.albumIds.includes(curKey)) {
      mvState.albumIds = [];
      mvState.albumTotal = 0;
    }
    mvState.visitedMediaKeys = new Set();
  } else if (!setKey && mvState.albumSetKey) {
    mvState.albumSetKey = "";
    mvState.albumIds = [];
    mvState.albumTotal = 0;
    mvState.visitedMediaKeys = new Set();
  }
  if (curKey) {
    mvState.visitedMediaKeys.add(curKey);
    if (!mvState.albumIds.includes(curKey)) {
      mvState.albumIds.push(curKey);
    }
  }
  // 嘗試從頁面 JSON 補齊真實相簿總數（含 +N 未顯示在卡片的張數）
  if (setKey) {
    const scripts = document.querySelectorAll('script[type="application/json"], script:not([src])');
    for (let i = 0; i < scripts.length; i++) {
      const txt = scripts[i].textContent || "";
      if (!txt || !txt.includes(setKey)) continue;
      const cntM = txt.match(/"all_subattachments"\s*:\s*\{\s*"count"\s*:\s*(\d+)/);
      if (cntM) {
        const total = parseInt(cntM[1], 10);
        if (total > mvState.albumTotal) mvState.albumTotal = total;
        break;
      }
    }
  }
  const idx = curKey ? mvState.albumIds.indexOf(curKey) + 1 : 1;
  const hasNav = !!(findNativeNavButton("prev") || findNativeNavButton("next"));
  mvState.albumIndex = Math.max(1, idx);
  mvState.albumTotalKnown = mvState.albumTotal >= Math.max(2, mvState.albumIds.length) || !hasNav;
  mvState.albumTotal = Math.max(mvState.albumTotal, mvState.albumIds.length, 1);
}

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

function isOccludedByUpperLayer(x, y, targetEl) {
  if (typeof document.elementsFromPoint !== "function") return false;
  const stack = document.elementsFromPoint(x, y);
  for (let i = 0; i < stack.length; i++) {
    const el = stack[i];
    if (!el || el === document.body || el === document.documentElement) break;
    if (el === targetEl || el.contains(targetEl) || targetEl.contains(el)) return false;
    if (el.id === "ffe-img-zoom-btn") continue;
    if (el.closest && el.closest(MV_UPPER_LAYER_SEL)) return true;
    const cs = window.getComputedStyle(el);
    if (cs.pointerEvents !== "none" && isOpaqueBgColor(cs.backgroundColor)) return true;
  }
  return false;
}

// 尋找目前官方媒體頁的主圖片（嚴格排除底層動態牆 [role="feed"] 與右側留言縮圖）
function findPrimaryNativePhoto() {
  if (getNativeMediaRouteKind() !== "photo") return null;
  const imgs = document.querySelectorAll("img");
  let best = null;
  let bestArea = 0;
  const vw = window.innerWidth || 1440;
  const vh = window.innerHeight || 900;
  for (let i = 0; i < imgs.length; i++) {
    const img = imgs[i];
    if (!img.isConnected) continue;
    if (img.closest('[role="feed"], [role="article"]')) continue;
    const src = img.currentSrc || img.src || "";
    if (!src || src.startsWith("data:") || src.includes("emoji.php") || src.includes("/rsrc.php/")) continue;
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
  return best;
}

// 尋找目前官方媒體頁的主影片（排除底層動態牆 [role="feed"]）
function findPrimaryNativeVideo() {
  const kind = getNativeMediaRouteKind();
  if (!kind) return null;
  const vids = document.querySelectorAll("video");
  let best = null;
  let bestArea = 0;
  const vw = window.innerWidth || 1440;
  const vh = window.innerHeight || 900;
  for (let i = 0; i < vids.length; i++) {
    const v = vids[i];
    if (!v.isConnected) continue;
    if (v.closest('[role="feed"]')) continue;
    let r;
    try {
      r = v.getBoundingClientRect();
    } catch {
      continue;
    }
    if (r.width < 180 || r.height < 160) continue;
    if (r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw * 0.72) continue;
    const area = r.width * r.height;
    if (area > bestArea) {
      bestArea = area;
      best = v;
    }
  }
  return best;
}

function isInsideNativeMainStage(el) {
  if (!getNativeMediaRouteKind() || !el) return false;
  const pImg = findPrimaryNativePhoto();
  if (pImg && (el === pImg || el.contains(pImg) || pImg.contains(el))) return true;
  const pVid = findPrimaryNativeVideo();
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
function findClickableMediaEntry(mediaEl) {
  if (!mediaEl || !mediaEl.isConnected) return null;
  if (mediaEl.closest(MV_UPPER_LAYER_SEL)) return null;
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
    const directLink = mediaEl.closest('a[href*="/videos/"], a[href*="/reel/"], a[href*="/reels/"], a[href*="/watch"]');
    if (directLink) return directLink;
    const card = mediaEl.closest('[role="article"], [aria-posinset], [role="dialog"]');
    if (card) {
      const links = card.querySelectorAll('a[href*="/videos/"], a[href*="/reel/"], a[href*="/reels/"], a[href*="/watch/?v="], a[href*="/watch?v="]');
      for (let i = 0; i < links.length; i++) {
        const lnk = links[i];
        if (!lnk.isConnected) continue;
        // 排除巢狀留言區塊中的連結，確保命中貼文主影片
        const nestedArticle = lnk.closest('[role="article"]');
        if (nestedArticle && nestedArticle !== card && card.contains(nestedArticle)) continue;
        return lnk;
      }
    }
    // 單一 Reel 貼文常無 <a> 連結，而是由影片外層互動容器（role="button" / tabindex="0"）或影片點擊事件導航至 /reel/
    let cur = mediaEl.parentElement;
    for (let depth = 0; depth < 6 && cur && cur !== card && cur !== document.body; depth++, cur = cur.parentElement) {
      const role = cur.getAttribute("role") || "";
      const tabIdx = cur.getAttribute("tabindex");
      if (role === "button" || tabIdx === "0") {
        const cr = cur.getBoundingClientRect();
        if (cr.width >= r.width * 0.7 && cr.height >= r.height * 0.7) {
          return cur;
        }
      }
    }
    // 備援：回傳影片元素本身，由 triggerOpenNativeMedia 點擊其畫面中心互動層
    return mediaEl;
  }
  return null;
}

function findHoverableMediaAt(x, y, rawTarget) {
  if (rawTarget && (rawTarget.tagName === "IMG" || rawTarget.tagName === "VIDEO")) {
    const entry = findClickableMediaEntry(rawTarget);
    if (entry && !isOccludedByUpperLayer(x, y, rawTarget)) return { mediaEl: rawTarget, entry };
  }
  if (typeof document.elementsFromPoint !== "function") return null;
  const stack = document.elementsFromPoint(x, y);
  for (let i = 0; i < stack.length; i++) {
    const el = stack[i];
    if (!el || el === document.body || el === document.documentElement) break;
    if (el.id === "ffe-img-zoom-btn") continue;
    if (el.tagName === "IMG" || el.tagName === "VIDEO") {
      const entry = findClickableMediaEntry(el);
      if (entry && !isOccludedByUpperLayer(x, y, el)) return { mediaEl: el, entry };
    }
    if (el.closest && el.closest(MV_UPPER_LAYER_SEL)) return null;
    const cs = window.getComputedStyle(el);
    if (cs.pointerEvents !== "none" && isOpaqueBgColor(cs.backgroundColor)) return null;
  }
  return null;
}

function triggerOpenNativeMedia(mediaEl, entry) {
  if (!entry || !entry.isConnected) return false;
  const now = performance.now();
  if (now < mvState.exitCooldownUntil) return false;
  if (entry === mvState.lastTriggeredTarget && now - mvState.lastTriggeredAt < 1500) return false;
  mvState.lastTriggeredTarget = entry;
  mvState.lastTriggeredAt = now;
  mvState.openedByHover = true;
  seedAlbumFromTriggerCard(mediaEl);
  clearHoverTriggerTimer();
  hideZoomTriggerButton();
  const beforeHref = window.location.href;
  const isVideoTrigger = !!(mediaEl && mediaEl.tagName === "VIDEO");
  if (isVideoTrigger && !mediaEl.paused && !isPiPVideo(mediaEl)) {
    try {
      mediaEl.pause();
    } catch { }
  }
  const resolveVideoClickTarget = (fallbackEl) => {
    if (fallbackEl && fallbackEl.tagName === "A" && fallbackEl.isConnected) return fallbackEl;
    if (isVideoTrigger && mediaEl.isConnected && typeof document.elementFromPoint === "function") {
      const r = mediaEl.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.45;
      const topEl = document.elementFromPoint(cx, cy);
      if (topEl && topEl.isConnected && !topEl.closest(MV_UPPER_LAYER_SEL)) {
        return topEl;
      }
    }
    return fallbackEl;
  };
  try {
    const clickTarget = entry === mediaEl ? resolveVideoClickTarget(entry) : entry;
    clickTarget.click();
    // 動態牆未播影片第一次點擊常僅啟動「就地播放」而未切頁；340ms 後若仍在原頁且游標仍在影片上，自動補點第二次直接進入官方頁
    if (isVideoTrigger && !getNativeMediaRouteKind()) {
      setTimeout(() => {
        if (!state.isActivePage || window.location.href !== beforeHref || getNativeMediaRouteKind()) return;
        if (!mediaEl.isConnected || performance.now() < mvState.exitCooldownUntil) return;
        const r = mediaEl.getBoundingClientRect();
        const px = mvState.lastPointerX;
        const py = mvState.lastPointerY;
        if (px < r.left || px > r.right || py < r.top || py > r.bottom) return;
        const refreshedEntry = findClickableMediaEntry(mediaEl);
        const secondTarget = refreshedEntry && refreshedEntry.tagName === "A"
          ? refreshedEntry
          : resolveVideoClickTarget(refreshedEntry || entry);
        if (secondTarget && secondTarget.isConnected) {
          try {
            secondTarget.click();
          } catch { }
        }
      }, 340);
    }
    return true;
  } catch {
    return false;
  }
}

// === 官方媒體頁互動：滾輪縮放、旋轉、單擊播放/暫停、雙擊 = ESC ===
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
    stopRecenterWatcher();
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

function scheduleEndAutoExit() {
  clearPhotoAutoTimer();
  clearEndExitTimer();
  stopRecenterWatcher();
  mvState.photoAutoActive = false;
  updateToolbarIndicators();
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
  if (typeof showFfeMiniToast === "function") {
    showFfeMiniToast(isZh ? "🏁 已播至最後一頁，3 秒後自動退出…" : "🏁 Reached last slide, exiting in 3s…", "autoplay", 2900);
  }
  mvState.endExitTimer = setTimeout(() => {
    mvState.endExitTimer = 0;
    if (getNativeMediaRouteKind()) {
      closeNativeMediaViewer();
    }
  }, 3000);
}

function stopPhotoAutoplay() {
  mvState.photoAutoActive = false;
  clearPhotoAutoTimer();
  clearEndExitTimer();
  stopRecenterWatcher();
  updateToolbarIndicators();
}

function advanceSlideInAutoplay() {
  const kind = getNativeMediaRouteKind();
  if (kind !== "photo" && kind !== "video") return;
  // 僅在確定已知相簿總頁數且已達最後一頁時直接延長 3 秒退出
  if (mvState.albumTotalKnown && mvState.albumTotal > 0 && mvState.albumIndex >= mvState.albumTotal) {
    scheduleEndAutoExit();
    return;
  }
  const prevHref = window.location.href;
  const seenBeforeClick = new Set(mvState.visitedMediaKeys);
  const clicked = clickNativeNextMediaButton();
  if (!clicked) {
    scheduleEndAutoExit();
    return;
  }
  setTimeout(() => {
    if (!mvState.photoAutoActive) return;
    const nextHref = window.location.href;
    const nextKey = extractMediaKeyFromHref(nextHref);
    if (nextHref === prevHref || (nextKey && seenBeforeClick.has(nextKey))) {
      scheduleEndAutoExit();
      return;
    }
    if (getNativeMediaRouteKind() === "photo") {
      scheduleNextPhotoStep();
    }
  }, 380);
}

function scheduleNextPhotoStep() {
  clearPhotoAutoTimer();
  clearEndExitTimer();
  stopRecenterWatcher();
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
  if (kind !== "photo" && kind !== "video") return;
  mvState.photoAutoActive = !mvState.photoAutoActive;
  clearPhotoAutoTimer();
  clearEndExitTimer();
  stopRecenterWatcher();
  if (mvState.photoAutoActive) {
    const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
    const startHref = window.location.href;
    if (kind === "photo") {
      const sec = Number(state.settings.lightboxPhotoAutoSec) === 5 ? 5 : 2;
      const msg = isZh ? `▶️ 已啟動輪播（每 ${sec} 秒切換）` : `▶️ Slideshow started (${sec}s)`;
      const afterToast = () => {
        if (!mvState.photoAutoActive || window.location.href !== startHref) return;
        scheduleNextPhotoStep();
      };
      if (state.buttons.mediaCenterToast && typeof showFfeMiniToast === "function") {
        // 先顯示正中央提示膠囊 3 秒，消失後才開始計時 2 秒或 5 秒進入下一頁
        showFfeMiniToast(msg, "autoplay", 3000, afterToast);
      } else {
        afterToast();
      }
    } else if (kind === "video") {
      const v = findPrimaryNativeVideo();
      const isAtEnd = !!(v && (v.ended || (Number.isFinite(v.duration) && v.duration > 0 && v.duration - v.currentTime < 0.35)));
      const msg = isZh ? "▶️ 已啟動輪播（播畢跳下一頁）" : "▶️ Slideshow started (next on end)";
      const afterToast = () => {
        if (!mvState.photoAutoActive || window.location.href !== startHref) return;
        if (isAtEnd) {
          advanceSlideInAutoplay();
        } else if (v && v.paused) {
          ensureNativeVideoAutoPlay(0);
        }
      };
      if (!isAtEnd && v && v.paused) ensureNativeVideoAutoPlay(0);
      if (state.buttons.mediaCenterToast && typeof showFfeMiniToast === "function") {
        showFfeMiniToast(msg, "autoplay", 3000, afterToast);
      } else {
        afterToast();
      }
    }
  } else {
    if (state.buttons.mediaCenterToast && typeof showFfeMiniToast === "function") {
      showFfeMiniToast(isZhLocale() ? "⏸️ 已暫停輪播" : "⏸️ Slideshow paused", "autoplay", 3000);
    }
  }
  updateToolbarIndicators();
}

// === D2 一鍵下載（圖片＋影片） ===
function sanitizeDownloadUrl(raw) {
  if (!raw || typeof raw !== "string") return "";
  return raw
    .replace(/\\u0026/gi, "&")
    .replace(/\\\//g, "/")
    .replace(/&amp;/g, "&")
    .trim();
}

function isAudioOnlyFbUrl(url) {
  if (!url || typeof url !== "string") return false;
  if (/audio/i.test(url)) return true;
  try {
    const m = url.match(/[?&]efg=([^&]+)/i);
    if (m && m[1]) {
      const b64 = decodeURIComponent(m[1]).replace(/-/g, "+").replace(/_/g, "/");
      const decoded = atob(b64);
      if (/audio|heaac|opus|aac/i.test(decoded) && !/video|avc|vp9|av01|h264|h265/i.test(decoded)) {
        return true;
      }
    }
  } catch { }
  return false;
}

function isProgressiveFbUrl(url) {
  if (!url || typeof url !== "string" || isAudioOnlyFbUrl(url)) return false;
  try {
    const m = url.match(/[?&]efg=([^&]+)/i);
    if (m && m[1]) {
      const b64 = decodeURIComponent(m[1]).replace(/-/g, "+").replace(/_/g, "/");
      const decoded = atob(b64);
      if (/progressive/i.test(decoded)) return true;
    }
  } catch { }
  return false;
}

function collectUrlsFromObject(rootObj, maxNodes = 400) {
  const progressive = [];
  const dashVideo = [];
  if (!rootObj || typeof rootObj !== "object") return { progressive, dashVideo };
  const seen = new WeakSet();
  const queue = [rootObj];
  let visited = 0;
  const progKeys = ["browser_native_hd_url", "playable_url_quality_hd", "browser_native_sd_url", "playable_url", "progressive_url", "hd_src", "sd_src"];
  while (queue.length && visited < maxNodes) {
    const cur = queue.shift();
    if (!cur || typeof cur !== "object" || seen.has(cur)) continue;
    seen.add(cur);
    visited++;
    if (Array.isArray(cur)) {
      for (let i = 0; i < cur.length && i < 40; i++) {
        if (cur[i] && typeof cur[i] === "object") queue.push(cur[i]);
      }
      continue;
    }
    for (let i = 0; i < progKeys.length; i++) {
      const val = cur[progKeys[i]];
      if (typeof val === "string" && /^https?:\/\//i.test(val) && !isAudioOnlyFbUrl(val)) {
        progressive.push(sanitizeDownloadUrl(val));
      }
    }
    if (typeof cur.dash_manifest === "string" && cur.dash_manifest.includes("BaseURL")) {
      const parsed = parseDashManifestVideoUrl(cur.dash_manifest);
      if (parsed) dashVideo.push(parsed);
    }
    const keys = Object.keys(cur);
    for (let i = 0; i < keys.length && i < 50; i++) {
      const k = keys[i];
      if (k === "return" || k === "_owner" || k === "stateNode" || k === "sibling") continue;
      const v = cur[k];
      if (v && typeof v === "object") queue.push(v);
    }
  }
  return { progressive, dashVideo };
}

function parseDashManifestVideoUrl(manifest) {
  if (!manifest || typeof manifest !== "string") return "";
  const xml = sanitizeDownloadUrl(manifest).replace(/\\n/g, "\n").replace(/\\"/g, '"');
  // 只取 mimeType="video/..." 的 AdaptationSet 內之高解析度 Representation BaseURL，絕不碰 audio/mp4
  const videoSets = xml.match(/<AdaptationSet[^>]*mimeType=["']video\/[^"']*["'][\s\S]*?<\/AdaptationSet>/gi) || [];
  let bestUrl = "";
  let bestBw = -1;
  for (let i = 0; i < videoSets.length; i++) {
    const reps = videoSets[i].match(/<Representation[\s\S]*?<\/Representation>/gi) || [];
    for (let j = 0; j < reps.length; j++) {
      const bwM = reps[j].match(/bandwidth=["'](\d+)["']/i);
      const bw = bwM ? parseInt(bwM[1], 10) : 0;
      const urlM = reps[j].match(/<BaseURL[^>]*>(https?:[^<]+)<\/BaseURL>/i);
      if (urlM && urlM[1]) {
        const clean = sanitizeDownloadUrl(urlM[1]);
        if (clean && !isAudioOnlyFbUrl(clean) && bw >= bestBw) {
          bestBw = bw;
          bestUrl = clean;
        }
      }
    }
  }
  return bestUrl;
}

function extractFromVideoReactFiber(videoEl) {
  if (!videoEl) return { url: "", isDashOnly: false };
  let node = videoEl;
  for (let depth = 0; depth < 14 && node; depth++, node = node.parentElement) {
    const keys = Object.keys(node);
    for (let i = 0; i < keys.length; i++) {
      if (!keys[i].startsWith("__reactFiber$") && !keys[i].startsWith("__reactProps$")) continue;
      let fiber = node[keys[i]];
      for (let step = 0; step < 18 && fiber; step++, fiber = fiber.return) {
        const props = fiber.memoizedProps || fiber.pendingProps || fiber;
        if (!props || typeof props !== "object") continue;
        const res = collectUrlsFromObject(props, 260);
        if (res.progressive.length) return { url: res.progressive[0], isDashOnly: false };
        if (res.dashVideo.length) return { url: res.dashVideo[0], isDashOnly: true };
      }
    }
  }
  return { url: "", isDashOnly: false };
}

function parseVideoUrlFromText(txt, targetId = "") {
  if (!txt || typeof txt !== "string") return { url: "", isDashOnly: false };
  const urlKeys = [
    /"browser_native_hd_url"\s*:\s*"(https:[^"]+)"/g,
    /"playable_url_quality_hd"\s*:\s*"(https:[^"]+)"/g,
    /"progressive_url"\s*:\s*"(https:[^"]+)"/g,
    /"browser_native_sd_url"\s*:\s*"(https:[^"]+)"/g,
    /"playable_url"\s*:\s*"(https:[^"]+)"/g,
  ];
  let firstMatch = "";
  for (let k = 0; k < urlKeys.length; k++) {
    urlKeys[k].lastIndex = 0;
    let m;
    while ((m = urlKeys[k].exec(txt)) !== null) {
      const clean = sanitizeDownloadUrl(m[1]);
      if (!clean || isAudioOnlyFbUrl(clean)) continue;
      if (!firstMatch) firstMatch = clean;
      if (!targetId) return { url: clean, isDashOnly: false };
      const start = Math.max(0, m.index - 2500);
      const end = Math.min(txt.length, m.index + 2500);
      if (txt.slice(start, end).includes(targetId)) {
        return { url: clean, isDashOnly: false };
      }
    }
  }
  if (firstMatch) return { url: firstMatch, isDashOnly: false };
  // 次級備援：從 DASH XML manifest 嚴格提取 video/mp4 視訊軌（絕不抓 audio/mp4）
  const manifestRe = /"dash_manifest"\s*:\s*"((?:\\.|[^"\\])+)"/g;
  let mm;
  while ((mm = manifestRe.exec(txt)) !== null) {
    if (targetId) {
      const start = Math.max(0, mm.index - 3000);
      const end = Math.min(txt.length, mm.index + 3000);
      if (!txt.slice(start, end).includes(targetId)) continue;
    }
    const parsed = parseDashManifestVideoUrl(mm[1]);
    if (parsed) return { url: parsed, isDashOnly: true };
  }
  return { url: "", isDashOnly: false };
}

async function extractNativeVideoDownloadUrl() {
  const v = findPrimaryNativeVideo();
  if (v) {
    const direct = v.currentSrc || v.src || "";
    if (direct && /^https?:\/\//i.test(direct) && !direct.startsWith("blob:") && !isAudioOnlyFbUrl(direct)) {
      return { url: direct, isDashOnly: false };
    }
    // 1) 最優先：直接從當前播放中 <video> 的 React Fiber 樹讀取該支影片真實資料（0ms、SPA 切換也精準命中）
    const fromFiber = extractFromVideoReactFiber(v);
    if (fromFiber.url) return fromFiber;
  }
  const idMatch = (window.location.pathname || "").match(/(?:reels?|videos)\/(?:[^/]+\/)?(\d+)/i) || (window.location.search || "").match(/[?&]v=(\d+)/i);
  const targetId = idMatch ? idMatch[1] : "";

  // 2) 掃描頁面現有 <script>
  const scripts = document.querySelectorAll('script[type="application/json"], script:not([src])');
  for (let i = 0; i < scripts.length; i++) {
    const txt = scripts[i].textContent || "";
    if (!txt || (!txt.includes("browser_native_") && !txt.includes("playable_url") && !txt.includes("progressive_url") && !txt.includes("dash_manifest"))) continue;
    if (targetId && !txt.includes(targetId)) continue;
    const found = parseVideoUrlFromText(txt, targetId);
    if (found.url) return found;
  }

  // 3) SPA 切入時以同源 fetch 取得當前頁 SSR HTML（帶 text/html 標頭）
  try {
    const resp = await fetch(window.location.href, {
      credentials: "include",
      headers: { Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8" },
    });
    if (resp && resp.ok) {
      const html = await resp.text();
      const fromHtml = parseVideoUrlFromText(html, targetId);
      if (fromHtml.url) return fromHtml;
    }
  } catch { }

  // 4) 最後備援：從 Performance Resource 尋找非純音軌之 fbcdn 視訊流
  try {
    const entries = performance.getEntriesByType("resource") || [];
    for (let i = entries.length - 1; i >= 0; i--) {
      const name = entries[i].name || "";
      if (/fbcdn\.net.*\.mp4/i.test(name) && !isAudioOnlyFbUrl(name)) {
        const clean = name.replace(/&bytestart=\d+&byteend=\d+/i, "");
        return { url: clean, isDashOnly: !isProgressiveFbUrl(clean) };
      }
    }
  } catch { }
  return { url: "", isDashOnly: false };
}

function triggerDownloadUrl(url, filename) {
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
  const notify = (msg) => {
    if (typeof showFfeMiniToast === "function") showFfeMiniToast(msg, "download", 3200);
  };
  const fallbackXhr = () => {
    if (typeof GM_xmlhttpRequest === "function") {
      GM_xmlhttpRequest({
        method: "GET",
        url,
        responseType: "blob",
        onload: (res) => {
          if (res.status >= 200 && res.status < 300 && res.response) {
            const objUrl = URL.createObjectURL(res.response);
            const a = document.createElement("a");
            a.href = objUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
            notify(isZh ? `✅ 下載完成：${filename}` : `✅ Downloaded: ${filename}`);
          } else {
            window.open(url, "_blank", "noopener,noreferrer");
            notify(isZh ? "⚠️ 直接下載受限，已改於新分頁開啟原檔" : "⚠️ Opened media in new tab");
          }
        },
        onerror: () => {
          window.open(url, "_blank", "noopener,noreferrer");
          notify(isZh ? "⚠️ 網路攔截，已改於新分頁開啟原檔" : "⚠️ Opened media in new tab");
        },
      });
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
      notify(isZh ? "⚠️ 測試殼未授權 GM_download／GM_xmlhttpRequest，已開新分頁" : "⚠️ Opened media in new tab");
    }
  };

  notify(isZh ? `⬇️ 開始下載：${filename}` : `⬇️ Downloading: ${filename}`);
  if (typeof GM_download === "function") {
    try {
      GM_download({
        url,
        name: filename,
        saveAs: false,
        onload: () => notify(isZh ? `✅ 下載完成：${filename}` : `✅ Downloaded: ${filename}`),
        onerror: () => fallbackXhr(),
      });
      return;
    } catch { }
  }
  fallbackXhr();
}

async function handleOneClickDownload() {
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
  const kind = getNativeMediaRouteKind();
  const stamp = Date.now();
  if (kind === "photo") {
    const img = findPrimaryNativePhoto();
    const src = img ? (img.currentSrc || img.src || "") : "";
    if (!src) {
      if (typeof showFfeMiniToast === "function") {
        showFfeMiniToast(isZh ? "⚠️ 找不到可下載的主圖片" : "⚠️ No primary photo found", "download", 2500);
      }
      return;
    }
    const fbid = (window.location.search.match(/[?&]fbid=(\d+)/i) || [])[1] || stamp;
    const ext = /\.png(?:\?|$)/i.test(src) ? "png" : /\.webp(?:\?|$)/i.test(src) ? "webp" : "jpg";
    triggerDownloadUrl(src, `fb_photo_${fbid}.${ext}`);
    return;
  }
  if (kind === "video" || kind === "reel") {
    if (typeof showFfeMiniToast === "function") {
      showFfeMiniToast(isZh ? "🔎 正在解析影片真實下載網址…" : "🔎 Resolving video download URL…", "download", 2000);
    }
    const result = await extractNativeVideoDownloadUrl();
    if (!result || !result.url) {
      if (typeof showFfeMiniToast === "function") {
        showFfeMiniToast(isZh ? "⚠️ 此影片無法取得直連 MP4（可能受限或純分段串流）" : "⚠️ Direct MP4 URL unavailable", "download", 3500);
      }
      return;
    }
    const id = getCurrentReelId() || stamp;
    const suffix = result.isDashOnly ? "_video_only" : "";
    if (result.isDashOnly && typeof showFfeMiniToast === "function") {
      showFfeMiniToast(isZh ? "ℹ️ FB 僅提供 DASH 分離流，已下載最高畫質視訊軌（不含音軌）" : "ℹ️ DASH-only stream: downloading HD video track", "download", 3500);
    }
    triggerDownloadUrl(result.url, `fb_${kind}_${id}${suffix}.mp4`);
  }
}

function isReelCommentsPanelOpen(primaryVid) {
  const vw = window.innerWidth || 1440;
  const vh = window.innerHeight || 900;
  // 1) 右側已有留言輸入框
  const existingBox = document.querySelector('[contenteditable="true"][role="textbox"], [aria-label*="留言……"], [aria-label*="公開留言"], [aria-label*="Write a comment"]');
  if (existingBox && existingBox.isConnected) {
    const r = existingBox.getBoundingClientRect();
    if (r.width > 80 && r.left > vw * 0.5) return true;
  }
  // 2) 主影片中軸已經被右側留言欄擠至左側（< 46% 視窗寬度）
  if (primaryVid && primaryVid.isConnected) {
    const vr = primaryVid.getBoundingClientRect();
    if (vr.width >= 180 && vr.left + vr.width * 0.5 < vw * 0.46) return true;
  }
  // 3) 右側已存在開啟的留言側欄（含「所有留言 / 最相關 / 留言」容器）
  const rightPanels = document.querySelectorAll('[role="complementary"], [aria-label*="留言"], [aria-label*="Comments"]');
  for (let i = 0; i < rightPanels.length; i++) {
    const p = rightPanels[i];
    if (!p.isConnected) continue;
    const pr = p.getBoundingClientRect();
    if (pr.left > vw * 0.55 && pr.width >= 260 && pr.height >= vh * 0.4) return true;
  }
  return false;
}

function restoreHiddenMediaCommentsPanels() {
  if (!document.body) return;
  const hidden = document.querySelectorAll('[data-ffe-media-comments-hidden="1"]');
  for (let i = 0; i < hidden.length; i++) {
    hidden[i].removeAttribute("data-ffe-media-comments-hidden");
  }
}

function findRightMediaCommentsSidebar() {
  const vw = window.innerWidth || 1440;
  const vh = window.innerHeight || 900;
  const primaryImg = findPrimaryNativePhoto();
  const primaryVid = findPrimaryNativeVideo();
  const isSafeSidebar = (el) => {
    if (!el || !el.isConnected || el === document.body || el === document.documentElement) return false;
    if (primaryImg && (el === primaryImg || el.contains(primaryImg))) return false;
    if (primaryVid && (el === primaryVid || el.contains(primaryVid))) return false;
    if (el.closest("#ffe-mv-toolbar, #ffe-mv-bottom-nav, .ww-rail, .ffe-drawer, #ffe-settings-modal")) return false;
    return true;
  };
  // 1. 從右側留言輸入框向上尋找右側留言欄容器
  const commentBox = document.querySelector('[contenteditable="true"][role="textbox"], [aria-label*="公開留言"], [aria-label*="留言……"], [aria-label*="Write a comment"]');
  if (commentBox && commentBox.isConnected) {
    let cur = commentBox;
    let candidate = null;
    for (let i = 0; i < 14 && cur && cur.parentElement && cur.parentElement !== document.body; i++) {
      if (!isSafeSidebar(cur)) break;
      const pr = cur.getBoundingClientRect();
      if (pr.width >= 260 && pr.width <= 540 && pr.height >= vh * 0.45 && pr.left > vw * 0.5) {
        candidate = cur;
      }
      cur = cur.parentElement;
    }
    if (candidate) return candidate;
  }
  // 2. 備援：右側 complementary / 留言容器
  const rightPanels = document.querySelectorAll('[role="complementary"], [aria-label*="留言"], [aria-label*="Comments"]');
  for (let i = 0; i < rightPanels.length; i++) {
    const p = rightPanels[i];
    if (!isSafeSidebar(p)) continue;
    const pr = p.getBoundingClientRect();
    if (pr.left > vw * 0.52 && pr.width >= 260 && pr.width <= 540 && pr.height >= vh * 0.4) {
      return p;
    }
  }
  return null;
}

function syncMediaCommentsSidebarVisibility(kind) {
  const k = kind || getNativeMediaRouteKind();
  if (!k) {
    restoreHiddenMediaCommentsPanels();
    return;
  }
  if (state.buttons.reelsAutoOpenComments) {
    restoreHiddenMediaCommentsPanels();
    if (k === "reel") {
      maybeAutoOpenReelComments();
    }
    return;
  }
  // 關閉狀態：Photo / Video / Reel 一律不展開右側留言欄（若已展開則非破壞式隱藏並置中舞台）
  if (mvState.autoCommentTimer) {
    clearTimeout(mvState.autoCommentTimer);
    mvState.autoCommentTimer = 0;
  }
  const sidebar = findRightMediaCommentsSidebar();
  if (sidebar && sidebar.getAttribute("data-ffe-media-comments-hidden") !== "1") {
    sidebar.setAttribute("data-ffe-media-comments-hidden", "1");
    recenterViewerChrome(k);
  }
}

// === M4：Reels 進入時預設自動展開右側留言串（三重防重複收合 + 展開後自動同步工具列位置） ===
function maybeAutoOpenReelComments(attempt = 0) {
  if (!state.buttons.reelsAutoOpenComments) return;
  if (getNativeMediaRouteKind() !== "reel") return;
  const reelId = getCurrentReelId();
  if (!reelId || reelId === mvState.lastAutoCommentReelId) return;
  if (mvState.autoCommentTimer) {
    clearTimeout(mvState.autoCommentTimer);
    mvState.autoCommentTimer = 0;
  }
  mvState.autoCommentTimer = setTimeout(() => {
    mvState.autoCommentTimer = 0;
    if (!state.buttons.reelsAutoOpenComments || getNativeMediaRouteKind() !== "reel") return;
    if (getCurrentReelId() !== reelId) return;
    const primaryVid = findPrimaryNativeVideo();
    // 三重防呆：若右側留言欄已展開（含下捲到第 2 則繼承展開狀態），絕不誤點導致收起！
    if (isReelCommentsPanelOpen(primaryVid)) {
      mvState.lastAutoCommentReelId = reelId;
      recenterViewerChrome("reel");
      return;
    }
    const vr = primaryVid ? primaryVid.getBoundingClientRect() : null;
    const btns = document.querySelectorAll('[role="button"][aria-label], button[aria-label]');
    let candidate = null;
    for (let i = 0; i < btns.length; i++) {
      const btn = btns[i];
      if (!btn.isConnected) continue;
      if (btn.getAttribute("aria-pressed") === "true" || btn.getAttribute("aria-expanded") === "true") {
        mvState.lastAutoCommentReelId = reelId;
        return;
      }
      const label = (btn.getAttribute("aria-label") || "").trim();
      if (!/(?:留言|评论|Comment)/i.test(label)) continue;
      if (/(?:撰寫|輸入|關閉|隱藏|收合|Write|Close|Hide|Sort|排序)/i.test(label)) continue;
      const r = btn.getBoundingClientRect();
      if (r.width < 20 || r.height < 20 || r.width > 120 || r.top < 120) continue;
      if (vr && r.left >= vr.right - 24 && r.left <= vr.right + 160) {
        candidate = btn;
        break;
      }
      if (!candidate && r.left > window.innerWidth * 0.45 && r.left < window.innerWidth * 0.85) {
        candidate = btn;
      }
    }
    if (candidate) {
      mvState.lastAutoCommentReelId = reelId;
      try {
        candidate.click();
      } catch { }
      // 點開留言欄後影片會往左移動，延遲同步工具列跟著平滑居中
      setTimeout(() => recenterViewerChrome("reel"), 260);
      setTimeout(() => recenterViewerChrome("reel"), 620);
      return;
    }
    if (attempt < 8) {
      maybeAutoOpenReelComments(attempt + 1);
    }
  }, attempt === 0 ? 450 : 400);
}

// === 官方媒體頁頂部工具列 ===
function createMvButton(text, title, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = text;
  btn.title = title;
  Object.assign(btn.style, {
    padding: "4px 9px",
    borderRadius: "8px",
    border: "1px solid #CBD5E0",
    background: "#F7F8FA",
    color: "#2D3748",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    lineHeight: "1.2",
    whiteSpace: "nowrap",
    display: "inline-flex",
    alignItems: "center",
    gap: "3px",
  });
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    onClick(e);
  });
  return btn;
}

function isSingleMediaView(kind) {
  const k = kind || getNativeMediaRouteKind();
  if (!k) return true;
  if (k === "reel") return true;
  if (mvState.albumTotalKnown && mvState.albumTotal <= 1) return true;
  const hasNav = !!(findNativeNavButton("prev") || findNativeNavButton("next"));
  return !hasNav && mvState.albumTotal <= 1;
}

function updateToolbarIndicators() {
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
  const kind = getNativeMediaRouteKind();
  const isPhoto = kind === "photo";
  const isVideo = kind === "video" || kind === "reel";
  const isSingle = isSingleMediaView(kind);

  if (mvState.counterEl) {
    const showCounter = !isSingle && (isPhoto || kind === "video") && mvState.albumTotal > 0;
    mvState.counterEl.style.display = showCounter ? "inline-flex" : "none";
    if (showCounter) {
      const totalLabel = mvState.albumTotalKnown ? String(mvState.albumTotal) : "?";
      mvState.counterEl.textContent = `${mvState.albumIndex} / ${totalLabel}`;
    }
  }
  if (mvState.autoPlayBtn) {
    mvState.autoPlayBtn.style.display = (!isSingle && (isPhoto || kind === "video")) ? "inline-flex" : "none";
    mvState.autoPlayBtn.textContent = mvState.photoAutoActive ? (isZh ? "⏸️ 暫停" : "⏸️ Pause") : (isZh ? "▶️ 播放" : "▶️ Play");
    mvState.autoPlayBtn.style.background = mvState.photoAutoActive ? "#7D9D8B" : "#F7F8FA";
    mvState.autoPlayBtn.style.color = mvState.photoAutoActive ? "#FFFFFF" : "#2D3748";
    mvState.autoPlayBtn.style.borderColor = mvState.photoAutoActive ? "#7D9D8B" : "#CBD5E0";
  }
  if (mvState.secBtn) {
    mvState.secBtn.style.display = (!isSingle && isPhoto) ? "inline-flex" : "none";
    const sec = Number(state.settings.lightboxPhotoAutoSec) === 5 ? 5 : 2;
    mvState.secBtn.textContent = isZh ? `⏱️ ${sec}秒` : `⏱️ ${sec}s`;
  }
  if (mvState.scaleEl) {
    mvState.scaleEl.style.display = isPhoto ? "inline-flex" : "none";
    mvState.scaleEl.textContent = `${Math.round(mvState.scale * 100)}%`;
  }
  if (mvState.rotateBtn) mvState.rotateBtn.style.display = isPhoto ? "inline-flex" : "none";
  if (mvState.resetBtn) mvState.resetBtn.style.display = isPhoto ? "inline-flex" : "none";
  if (mvState.vidControlsEl) mvState.vidControlsEl.style.display = isVideo ? "inline-flex" : "none";
  if (mvState.vidVolLabelEl) {
    mvState.vidVolLabelEl.textContent = `${Math.round((Number(state.settings.volume) || 0.8) * 100)}%`;
  }
  if (mvState.vidSpeedLabelEl) {
    const rate = Number(state.settings.playbackRate) || 1;
    mvState.vidSpeedLabelEl.textContent = `${rate.toFixed(2).replace(/\.00$/, ".0").replace(/(\.\d)0$/, "$1")}x`;
  }
  if (mvState.vidLoopBtn) {
    const loopOn = !!state.settings.lightboxVideoLoop;
    mvState.vidLoopBtn.textContent = loopOn ? (isZh ? "🔁 循環" : "🔁 Loop") : (isZh ? "⏭️ 單次" : "⏭️ Once");
    mvState.vidLoopBtn.style.background = loopOn ? "#7D9D8B" : "#F7F8FA";
    mvState.vidLoopBtn.style.color = loopOn ? "#FFFFFF" : "#2D3748";
    mvState.vidLoopBtn.style.borderColor = loopOn ? "#7D9D8B" : "#CBD5E0";
  }
  if (mvState.pipBtn) mvState.pipBtn.style.display = isVideo ? "inline-flex" : "none";
}

function ensureNativeToolbarDom() {
  if (mvState.toolbar && mvState.toolbar.isConnected) return mvState.toolbar;
  if (!document.body) return null;
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;

  const bar = document.createElement("div");
  bar.id = "ffe-mv-toolbar";
  bar.setAttribute("data-ffe-ui", "1");
  Object.assign(bar.style, {
    position: "fixed",
    top: "12px",
    left: "38%",
    transform: "translateX(-50%)",
    zIndex: String(MV_TOOLBAR_ZINDEX),
    display: "none",
    alignItems: "center",
    gap: "6px",
    padding: "6px 10px",
    borderRadius: "999px",
    background: "rgba(247, 248, 250, 0.94)",
    border: "1px solid #CBD5E0",
    boxShadow: "0 6px 20px rgba(45, 55, 72, 0.22)",
    backdropFilter: "blur(6px)",
    transition: "left 0.16s ease-out",
    fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif",
  });

  const counterEl = document.createElement("span");
  counterEl.id = "ffe-mv-counter";
  Object.assign(counterEl.style, {
    fontSize: "12px",
    fontWeight: "700",
    color: "#2D3748",
    background: "#EDF2F7",
    border: "1px solid #CBD5E0",
    borderRadius: "6px",
    padding: "2px 7px",
    fontFamily: "ui-monospace,monospace",
    display: "none",
    alignItems: "center",
    whiteSpace: "nowrap",
  });

  const autoPlayBtn = createMvButton(
    isZh ? "▶️ 播放" : "▶️ Play",
    isZh ? "點擊圖片亦可切換自動播放／暫停（預設暫停）" : "Toggle photo autoplay (click photo also toggles)",
    () => togglePhotoAutoplay(),
  );

  const secBtn = createMvButton(
    isZh ? "⏱️ 2秒" : "⏱️ 2s",
    isZh ? "切換自動播放間隔：2秒 ↔ 5秒" : "Switch autoplay interval: 2s ↔ 5s",
    () => {
      const next = Number(state.settings.lightboxPhotoAutoSec) === 5 ? 2 : 5;
      state.settings.lightboxPhotoAutoSec = next;
      GM_setValue("lightboxPhotoAutoSec", next);
      if (mvState.photoAutoActive) scheduleNextPhotoStep();
      updateToolbarIndicators();
    },
  );

  const scaleEl = document.createElement("span");
  Object.assign(scaleEl.style, {
    fontSize: "11.5px",
    fontWeight: "700",
    color: "#6B8E9F",
    fontFamily: "ui-monospace,monospace",
    minWidth: "40px",
    textAlign: "center",
  });

  const rotateBtn = createMvButton(
    isZh ? "↻ 旋轉" : "↻ Rotate",
    isZh ? "順時針旋轉 90°" : "Rotate 90°",
    () => {
      mvState.rotation = (mvState.rotation + 90) % 360;
      applyNativePhotoTransform();
    },
  );

  const resetBtn = createMvButton(
    isZh ? "↺ 重置" : "↺ Reset",
    isZh ? "還原縮放與角度" : "Reset zoom & rotation",
    () => resetNativePhotoTransform(),
  );

  // 影片控制群組
  const vidControlsEl = document.createElement("div");
  Object.assign(vidControlsEl.style, { display: "none", alignItems: "center", gap: "4px" });

  const volDownBtn = createMvButton("🔊−", isZh ? "降低音量" : "Volume down", () => {
    if (typeof adjustVolume === "function") adjustVolume(-0.1);
    const v = findPrimaryNativeVideo();
    if (v && state.settings.volume > 0 && v.muted && typeof unmuteVideoViaNativeButton === "function") {
      unmuteVideoViaNativeButton(v);
    }
    updateToolbarIndicators();
  });
  const vidVolLabelEl = document.createElement("span");
  Object.assign(vidVolLabelEl.style, { fontSize: "11.5px", fontWeight: "700", color: "#6B8E9F", fontFamily: "ui-monospace,monospace", minWidth: "34px", textAlign: "center" });
  const volUpBtn = createMvButton("+", isZh ? "提高音量" : "Volume up", () => {
    if (typeof adjustVolume === "function") adjustVolume(0.1);
    const v = findPrimaryNativeVideo();
    if (v && v.muted && typeof unmuteVideoViaNativeButton === "function") {
      unmuteVideoViaNativeButton(v);
    }
    updateToolbarIndicators();
  });

  const spdDownBtn = createMvButton("⏩−", isZh ? "降低倍速" : "Speed down", () => {
    if (typeof adjustPlaybackSpeed === "function") adjustPlaybackSpeed(-SPEED_STEP);
    updateToolbarIndicators();
  });
  const vidSpeedLabelEl = document.createElement("span");
  Object.assign(vidSpeedLabelEl.style, { fontSize: "11.5px", fontWeight: "700", color: "#6B8E9F", fontFamily: "ui-monospace,monospace", minWidth: "34px", textAlign: "center" });
  const spdUpBtn = createMvButton("+", isZh ? "提高倍速" : "Speed up", () => {
    if (typeof adjustPlaybackSpeed === "function") adjustPlaybackSpeed(SPEED_STEP);
    updateToolbarIndicators();
  });

  const vidLoopBtn = createMvButton(
    isZh ? "⏭️ 單次" : "⏭️ Once",
    isZh ? "切換影片循環播放" : "Toggle video loop",
    () => {
      state.settings.lightboxVideoLoop = !state.settings.lightboxVideoLoop;
      GM_setValue("lightboxVideoLoop", state.settings.lightboxVideoLoop);
      const v = findPrimaryNativeVideo();
      if (v) v.loop = !!state.settings.lightboxVideoLoop;
      updateToolbarIndicators();
    },
  );

  vidControlsEl.append(volDownBtn, vidVolLabelEl, volUpBtn, spdDownBtn, vidSpeedLabelEl, spdUpBtn, vidLoopBtn);

  const pipBtn = createMvButton(
    isZh ? "🖼️ 子母畫面" : "🖼️ PiP",
    isZh ? "切換子母畫面（PiP）" : "Toggle Picture-in-Picture",
    () => {
      if (typeof togglePictureInPicture === "function") {
        togglePictureInPicture();
      }
    },
  );

  const downloadBtn = createMvButton(
    isZh ? "⬇️ 下載" : "⬇️ Download",
    isZh ? "一鍵下載目前圖片／影片" : "One-click download media",
    () => handleOneClickDownload(),
  );

  const closeBtn = createMvButton(
    "✕",
    isZh ? "關閉檢視（或雙擊背景／按 ESC）" : "Close viewer (or double-click / ESC)",
    () => closeNativeMediaViewer(),
  );

  bar.append(counterEl, autoPlayBtn, secBtn, scaleEl, rotateBtn, resetBtn, vidControlsEl, pipBtn, downloadBtn, closeBtn);
  document.body.appendChild(bar);

  // 圖片／影片中央下方導覽列（將左右兩側 < / > 移至中央下方）
  const bottomNavEl = document.createElement("div");
  bottomNavEl.id = "ffe-mv-bottom-nav";
  bottomNavEl.setAttribute("data-ffe-ui", "1");
  Object.assign(bottomNavEl.style, {
    position: "fixed",
    bottom: "18px",
    left: "38%",
    transform: "translateX(-50%)",
    zIndex: String(MV_TOOLBAR_ZINDEX),
    display: "none",
    alignItems: "center",
    gap: "12px",
    padding: "5px 12px",
    borderRadius: "999px",
    background: "rgba(247, 248, 250, 0.92)",
    border: "1px solid #CBD5E0",
    boxShadow: "0 6px 18px rgba(45, 55, 72, 0.22)",
    backdropFilter: "blur(6px)",
  });
  const bottomPrevBtn = createMvButton(
    "‹",
    isZh ? "上一張（←）" : "Previous (←)",
    () => clickNativePrevMediaButton(),
  );
  const bottomNextBtn = createMvButton(
    "›",
    isZh ? "下一張（→）" : "Next (→)",
    () => {
      clearEndExitTimer();
      stopRecenterWatcher();
      clickNativeNextMediaButton();
    },
  );
  Object.assign(bottomPrevBtn.style, { fontSize: "18px", padding: "2px 14px", fontWeight: "700" });
  Object.assign(bottomNextBtn.style, { fontSize: "18px", padding: "2px 14px", fontWeight: "700" });
  bottomNavEl.append(bottomPrevBtn, bottomNextBtn);
  document.body.appendChild(bottomNavEl);

  mvState.toolbar = bar;
  mvState.counterEl = counterEl;
  mvState.autoPlayBtn = autoPlayBtn;
  mvState.secBtn = secBtn;
  mvState.scaleEl = scaleEl;
  mvState.rotateBtn = rotateBtn;
  mvState.resetBtn = resetBtn;
  mvState.vidControlsEl = vidControlsEl;
  mvState.vidVolLabelEl = vidVolLabelEl;
  mvState.vidSpeedLabelEl = vidSpeedLabelEl;
  mvState.vidLoopBtn = vidLoopBtn;
  mvState.pipBtn = pipBtn;
  mvState.downloadBtn = downloadBtn;
  mvState.closeBtn = closeBtn;
  mvState.bottomNavEl = bottomNavEl;
  mvState.bottomPrevBtn = bottomPrevBtn;
  mvState.bottomNextBtn = bottomNextBtn;
  return bar;
}

function ensureNativeVideoAutoPlay(attempt = 0) {
  const kind = getNativeMediaRouteKind();
  if (kind !== "video" && kind !== "reel") return;
  const v = findPrimaryNativeVideo();
  if (!v) {
    if (attempt < 5) {
      setTimeout(() => ensureNativeVideoAutoPlay(attempt + 1), 220);
    }
    return;
  }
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
      if (!v.isConnected || getNativeMediaRouteKind() !== kind) return;
      if (typeof applyVolumeTo === "function") applyVolumeTo(v);
      if (v.muted && typeof unmuteVideoViaNativeButton === "function") {
        unmuteVideoViaNativeButton(v);
      }
    }, 320);
  }
  if (!v.paused) return;
  // 優先嘗試點擊官方大播放鈕（相簿 /videos/pcb.../ 頁面常見），再直接呼叫 v.play()
  const playOverlayBtn = document.querySelector('[role="button"][aria-label="播放影片"], [role="button"][aria-label="Play video"], [role="button"][aria-label="播放视频"], [role="button"][aria-label="播放"]');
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
        p.catch(() => {
          if (!v.isConnected || !v.paused) return;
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
      if (v.isConnected && v.paused && getNativeMediaRouteKind() === kind) {
        ensureNativeVideoAutoPlay(attempt + 1);
      }
    }, 420);
  }
}

function isNativeVideoAutoControlActive(v) {
  const kind = getNativeMediaRouteKind();
  if (kind !== "video" && kind !== "reel") return false;
  const primary = findPrimaryNativeVideo();
  if (primary && v !== primary) return false;
  return !!(state.settings.lightboxVideoLoop || (kind === "video" && mvState.photoAutoActive));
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
  if (kind !== "video") return;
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

function syncNativeSideArrowsAndBottomNav(kind, centerLeft) {
  const prevNative = findNativeNavButton("prev");
  const nextNative = findNativeNavButton("next");
  const hasMulti = !!(prevNative || nextNative);
  // 隱藏極左／極右原始箭頭視覺（保留 DOM 可點擊供中央下方按鈕代理）
  if (prevNative) {
    prevNative.style.opacity = "0";
    prevNative.style.pointerEvents = "none";
  }
  if (nextNative) {
    nextNative.style.opacity = "0";
    nextNative.style.pointerEvents = "none";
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

function startRecenterWatcher() {
  if (mvState.recenterInterval) return;
  mvState.recenterInterval = setInterval(() => {
    const kind = getNativeMediaRouteKind();
    if (!kind || !state.isActivePage) {
      stopRecenterWatcher();
      return;
    }
    recenterViewerChrome(kind);
    if (!state.buttons.reelsAutoOpenComments) {
      syncMediaCommentsSidebarVisibility(kind);
    }
  }, 450);
}

function stopRecenterWatcher() {
  if (mvState.recenterInterval) {
    clearInterval(mvState.recenterInterval);
    mvState.recenterInterval = 0;
  }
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
  if ((!ready || nextStable < 2) && attempt < 28) {
    mvState.syncTimer = setTimeout(() => {
      mvState.syncTimer = 0;
      revealToolbarAtMediaCenter(kind, expectedHref, attempt + 1, curCx, nextStable);
    }, 110);
    return;
  }
  const bar = ensureNativeToolbarDom();
  syncAlbumPageCounter();
  const centerLeft = `${getStageHorizontalCenter(kind)}px`;
  if (bar) {
    bar.style.left = centerLeft;
    bar.style.display = "flex";
    updateToolbarIndicators();
  }
  syncNativeSideArrowsAndBottomNav(kind, centerLeft);
  startRecenterWatcher();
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

function syncNativeMediaViewerToolbar() {
  const kind = getNativeMediaRouteKind();
  const href = window.location.href;
  const prevWasViewer = !!mvState.lastRouteHref && /^\/(?:photo|reels?\/|watch|[^/]+\/videos\/)/i.test(new URL(mvState.lastRouteHref, window.location.origin).pathname);
  const routeChanged = href !== mvState.lastRouteHref;
  if (routeChanged) {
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
    syncAlbumPageCounter();
    updateToolbarIndicators();
    recenterViewerChrome(kind);
  }
  if (kind === "video" || kind === "reel") {
    if (routeChanged) {
      setTimeout(() => ensureNativeVideoAutoPlay(0), 220);
    }
  }
}

function ensureZoomTriggerButton() {
  if (mvState.zoomBtn && mvState.zoomBtn.isConnected) return mvState.zoomBtn;
  if (!document.body) return null;
  const btn = document.createElement("button");
  btn.id = "ffe-img-zoom-btn";
  btn.type = "button";
  btn.setAttribute("data-ffe-ui", "1");
  btn.textContent = "🔍";
  btn.title = "開啟官方媒體檢視 / Open media viewer";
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
    if (target && target.entry && target.entry.isConnected) {
      triggerOpenNativeMedia(target.mediaEl, target.entry);
    }
  });
  document.body.appendChild(btn);
  mvState.zoomBtn = btn;
  return btn;
}

// === 全域事件處理：Hover 800ms 進入官方頁 + 官方頁滾輪/單擊/雙擊 ===
function handleMediaViewerPointerMove(e) {
  if (!state.isActivePage || !state.buttons.imageLightbox) return;
  // M2：PiP 子母畫面播放中絕不穿透觸發下層懸浮開啟
  if (document.pictureInPictureElement) {
    clearHoverTriggerTimer();
    hideZoomTriggerButton();
    return;
  }
  if (isSettingsOrDrawerBlocking() || state.scrolling || performance.now() - state.scrollT < 250) {
    clearHoverTriggerTimer();
    hideZoomTriggerButton();
    return;
  }
  const x = e.clientX;
  const y = e.clientY;
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  mvState.lastPointerX = x;
  mvState.lastPointerY = y;

  // 剛由官方媒體頁退回動態牆時，啟動 1.4 秒防閃進冷卻，且須明確移動游標（>24px）才重新啟用懸浮觸發
  if (performance.now() < mvState.exitCooldownUntil) {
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

  const hit = findHoverableMediaAt(x, y, e.target);
  if (!hit) {
    clearHoverTriggerTimer();
    hideZoomTriggerButton();
    return;
  }

  const mode = state.settings.imageLightboxMode || "hover";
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
    Math.hypot(x - mvState.stillAnchorX, y - mvState.stillAnchorY) <= 3
  ) {
    return;
  }

  const delayMs = mode === "shift" ? 180 : clampHoverTriggerDelay(state.settings.imageLightboxDelay);
  clearHoverTriggerTimer();
  mvState.hoverCandidate = hit;
  mvState.stillAnchorX = x;
  mvState.stillAnchorY = y;
  mvState.hoverTimer = setTimeout(() => {
    mvState.hoverTimer = 0;
    const cand = mvState.hoverCandidate;
    mvState.hoverCandidate = null;
    if (!cand || !cand.mediaEl?.isConnected || !cand.entry?.isConnected) return;
    if (state.scrolling || isSettingsOrDrawerBlocking() || document.pictureInPictureElement || !state.buttons.imageLightbox) return;
    const r = cand.mediaEl.getBoundingClientRect();
    const px = mvState.lastPointerX;
    const py = mvState.lastPointerY;
    if (px < r.left || px > r.right || py < r.top || py > r.bottom) return;
    if (isOccludedByUpperLayer(px, py, cand.mediaEl)) return;
    triggerOpenNativeMedia(cand.mediaEl, cand.entry);
  }, delayMs);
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
