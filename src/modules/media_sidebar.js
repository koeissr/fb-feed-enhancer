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

function isMediaCommentsSidebarOpenPref() {
  return !!state.settings.mediaCommentsSidebarOpen;
}

function setMediaCommentsSidebarOpen(open, opts = {}) {
  const next = !!open;
  state.settings.mediaCommentsSidebarOpen = next;
  if (opts.persist !== false) {
    GM_setValue("mediaCommentsSidebarOpen", next);
    GM_setValue("reelsAutoOpenCommentsEnabled", next);
  }
  if (!opts.fromReelNative) {
    const kind = getNativeMediaRouteKind();
    if (kind === "reel" && next) {
      mvState.lastAutoCommentReelId = "";
    }
    syncMediaCommentsSidebarVisibility(kind);
  }
  if (typeof updateToolbarIndicators === "function") updateToolbarIndicators();
}

function toggleMediaCommentsSidebar() {
  setMediaCommentsSidebarOpen(!isMediaCommentsSidebarOpenPref(), { persist: true });
}

function findReelNativeCloseCommentsButton() {
  const sidebar = findRightMediaCommentsSidebar();
  if (!sidebar) return null;
  const btns = sidebar.querySelectorAll('[role="button"][aria-label], button[aria-label]');
  for (let i = 0; i < btns.length; i++) {
    const btn = btns[i];
    if (!btn.isConnected) continue;
    const label = (btn.getAttribute("aria-label") || "").trim();
    if (/^(?:關閉|关闭|Close|隱藏留言|Hide comments)$/i.test(label)) {
      const r = btn.getBoundingClientRect();
      if (r.width >= 16 && r.height >= 16) return btn;
    }
  }
  return null;
}

function syncMediaCommentsSidebarVisibility(kind) {
  const k = kind || getNativeMediaRouteKind();
  if (!k) {
    document.documentElement?.removeAttribute("data-ffe-media-view");
    restoreHiddenMediaCommentsPanels();
    return;
  }
  document.documentElement?.setAttribute("data-ffe-media-view", "1");
  if (isMediaCommentsSidebarOpenPref()) {
    restoreHiddenMediaCommentsPanels();
    if (k === "reel") {
      maybeAutoOpenReelComments();
    } else {
      recenterViewerChrome(k);
      setTimeout(() => recenterViewerChrome(k), 140);
    }
    return;
  }
  // 關閉狀態：Photo / Video / Reel 一律收合右側留言欄並置中舞台
  if (mvState.autoCommentTimer) {
    clearTimeout(mvState.autoCommentTimer);
    mvState.autoCommentTimer = 0;
  }
  if (k === "reel") {
    const primaryVid = findPrimaryNativeVideo();
    if (isReelCommentsPanelOpen(primaryVid)) {
      const closeBtn = findReelNativeCloseCommentsButton();
      if (closeBtn) {
        mvState.lastAutoCommentReelId = getCurrentReelId();
        try {
          closeBtn.click();
        } catch { }
        setTimeout(() => recenterViewerChrome("reel"), 240);
        return;
      }
    }
  }
  const sidebar = findRightMediaCommentsSidebar();
  if (sidebar && sidebar.getAttribute("data-ffe-media-comments-hidden") !== "1") {
    sidebar.setAttribute("data-ffe-media-comments-hidden", "1");
    recenterViewerChrome(k);
    setTimeout(() => recenterViewerChrome(k), 140);
  }
}

function handleReelNativeCommentsClick(e) {
  if (!e || e.isTrusted === false || !state.isActivePage) return;
  if (getNativeMediaRouteKind() !== "reel") return;
  const t = e.target;
  if (!t || (t.closest && t.closest("#ffe-mv-toolbar, #ffe-mv-bottom-nav, .ww-rail, .ffe-drawer, #ffe-settings-modal"))) return;
  const btn = t.closest ? t.closest('[role="button"][aria-label], button[aria-label]') : null;
  if (!btn) return;
  const label = (btn.getAttribute("aria-label") || "").trim();
  const isToggleBtn = /(?:留言|评论|Comment)/i.test(label) && !/(?:撰寫|輸入|Write|Sort|排序|讚|Like|回覆|Reply)/i.test(label);
  const inRightPanel = !!findRightMediaCommentsSidebar()?.contains(btn);
  const isCloseBtn = inRightPanel && /^(?:關閉|关闭|Close|隱藏留言|Hide comments)$/i.test(label);
  if (!isToggleBtn && !isCloseBtn) return;
  const reelId = getCurrentReelId();
  setTimeout(() => {
    if (getNativeMediaRouteKind() !== "reel" || getCurrentReelId() !== reelId) return;
    const actualOpen = isReelCommentsPanelOpen(findPrimaryNativeVideo());
    if (!actualOpen) mvState.lastAutoCommentReelId = reelId;
    if (actualOpen !== isMediaCommentsSidebarOpenPref()) {
      setMediaCommentsSidebarOpen(actualOpen, { persist: true, fromReelNative: true });
    }
    recenterViewerChrome("reel");
  }, 360);
}

// === M4：Reels 進入時預設自動展開右側留言串（三重防重複收合 + 展開後自動同步工具列位置） ===
function maybeAutoOpenReelComments(attempt = 0) {
  if (!isMediaCommentsSidebarOpenPref()) return;
  if (getNativeMediaRouteKind() !== "reel") return;
  const reelId = getCurrentReelId();
  if (!reelId || reelId === mvState.lastAutoCommentReelId) return;
  if (mvState.autoCommentTimer) {
    clearTimeout(mvState.autoCommentTimer);
    mvState.autoCommentTimer = 0;
  }
  mvState.autoCommentTimer = setTimeout(() => {
    mvState.autoCommentTimer = 0;
    if (!isMediaCommentsSidebarOpenPref() || getNativeMediaRouteKind() !== "reel") return;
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
