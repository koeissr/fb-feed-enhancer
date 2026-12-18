// === 懸浮快捷互動模組：懸浮留言開關貼文對話窗（800ms）＋ 懸浮分享複製最短連結（800ms） ===
function getHoverActionDelayMs() {
  return typeof getGlobalHoverDelayMs === "function" ? getGlobalHoverDelayMs() : 800;
}
const COMMENT_BTN_ARIA_RE = /(?:留言|评论|Comment)/i;
const COMMENT_BTN_DENY_RE = /(?:關閉|关闭|Close|隱藏|隐藏|Hide|排序|Sort|全部|所有|All|最相關|Relevant|最新|Newest|撰寫|輸入|Write|回覆|Reply|讚|Like)/i;
const COMMENT_BTN_TEXT_RE = /^(?:留言|评论|Comment|\d[\d,.萬万KkMm]*\s*(?:則留言|条评论|comments?))$/i;
const SHARE_BTN_ARIA_RE = /(?:分享|Share|傳送給朋友|传送给朋友|發佈到你的|发布到你的|Send this to friends)/i;
const SHARE_BTN_DENY_RE = /(?:關閉|关闭|Close|隱藏|隐藏|Hide|取消|Cancel|複製連結|复制链接|Copy link)/i;
const SHARE_BTN_TEXT_RE = /^(?:分享|Share|\d[\d,.萬万KkMm]*\s*(?:次分享|shares?))$/i;

const hoverActionState = {
  commentTimer: 0,
  commentTarget: null,
  lastCommentTriggerAt: -1e9,
  outsideTimer: 0,
  outsideDialog: null,
  dialogOpenedAt: -1e9,
  lastDialogCloseAt: -1e9,
  shareTimer: 0,
  shareTarget: null,
  lastShareCopyAt: -1e9,
  lastShareBtn: null,
  lastX: -1,
  lastY: -1,
};

function clearCommentHoverTimer() {
  if (hoverActionState.commentTimer) {
    clearTimeout(hoverActionState.commentTimer);
    hoverActionState.commentTimer = 0;
  }
  hoverActionState.commentTarget = null;
}

function clearOutsideDialogTimer() {
  if (hoverActionState.outsideTimer) {
    clearTimeout(hoverActionState.outsideTimer);
    hoverActionState.outsideTimer = 0;
  }
  hoverActionState.outsideDialog = null;
}

function clearShareHoverTimer() {
  if (hoverActionState.shareTimer) {
    clearTimeout(hoverActionState.shareTimer);
    hoverActionState.shareTimer = 0;
  }
  hoverActionState.shareTarget = null;
}

function clearAllFeedHoverActions() {
  clearCommentHoverTimer();
  clearOutsideDialogTimer();
  clearShareHoverTimer();
}

function isPointInsideRect(x, y, r) {
  return !!r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

function getButtonSemanticAria(btn) {
  if (!btn) return "";
  const direct = (btn.getAttribute("aria-label") || "").trim();
  if (direct) return direct;
  const child = btn.querySelector("[aria-label]");
  return child ? (child.getAttribute("aria-label") || "").trim() : "";
}

function findActionBarSiblings(btn) {
  let cur = btn.parentElement;
  for (let d = 0; d < 3 && cur && cur !== document.body; d++, cur = cur.parentElement) {
    const btns = cur.querySelectorAll('[role="button"], button');
    if (btns.length >= 2 && btns.length <= 4) {
      return Array.from(btns);
    }
  }
  return null;
}

function findHoverCommentButton(target) {
  if (!target || target.nodeType !== 1) return null;
  if (target.closest("[data-ffe-ui], .ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-mv-toolbar, #ffe-mv-bottom-nav, [role='dialog'], [role='menu']")) {
    return null;
  }
  const btn = target.closest('[role="button"], button');
  if (!btn || !btn.isConnected || btn.closest("[data-ffe-ui], [role='dialog'], [role='menu']")) return null;
  if (btn.closest(CONFIG.STORY_MSG_SELECTOR) || inCommentScope(btn)) return null;
  if (btn.getAttribute("data-ad-rendering-role") === "comment_button" || btn.querySelector('[data-ad-rendering-role="comment_button"]')) {
    return btn;
  }
  const aria = getButtonSemanticAria(btn);
  if (aria && COMMENT_BTN_ARIA_RE.test(aria) && !COMMENT_BTN_DENY_RE.test(aria)) return btn;
  const txt = (btn.textContent || "").trim();
  if (txt && txt.length <= 18 && COMMENT_BTN_TEXT_RE.test(txt)) {
    return btn;
  }
  return null;
}

function findHoverShareButton(target) {
  if (!target || target.nodeType !== 1) return null;
  if (target.closest("[data-ffe-ui], .ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-mv-toolbar, #ffe-mv-bottom-nav, [role='menu']")) {
    return null;
  }
  const btn = target.closest('[role="button"], button');
  if (!btn || !btn.isConnected || btn.closest("[data-ffe-ui], [role='menu']")) return null;
  if (btn.closest(CONFIG.STORY_MSG_SELECTOR) || inCommentScope(btn)) return null;
  // 1. Facebook 2025/2026 語意屬性
  if (btn.getAttribute("data-ad-rendering-role") === "share_button" || btn.querySelector('[data-ad-rendering-role="share_button"]')) {
    return btn;
  }
  // 2. 自身或內部子元素 aria-label
  const aria = getButtonSemanticAria(btn);
  if (aria && SHARE_BTN_ARIA_RE.test(aria) && !SHARE_BTN_DENY_RE.test(aria)) return btn;
  // 3. 按鈕文字
  const txt = (btn.textContent || "").trim();
  if (txt && txt.length <= 14 && SHARE_BTN_TEXT_RE.test(txt)) return btn;
  // 4. 緊湊純圖示操作列結構推斷：[讚] [留言] [分享] 並列三鍵的最右側按鈕
  if (txt.length <= 8 && !btn.querySelector("img")) {
    const siblings = findActionBarSiblings(btn);
    if (siblings && siblings.length === 3 && siblings[2] === btn) {
      const firstAria = getButtonSemanticAria(siblings[0]);
      const firstTxt = (siblings[0].textContent || "").trim();
      const secondAria = getButtonSemanticAria(siblings[1]);
      const hasLikeFirst = /(?:讚|赞|Like)/i.test(firstAria) || /(?:讚|赞|Like)/i.test(firstTxt) || siblings[0].matches(CONFIG.POST_LIKE_SELECTOR) || !!siblings[0].querySelector(CONFIG.POST_LIKE_SELECTOR);
      const hasCommentSecond = COMMENT_BTN_ARIA_RE.test(secondAria) || siblings[1].getAttribute("data-ad-rendering-role") === "comment_button" || !!siblings[1].querySelector('[data-ad-rendering-role="comment_button"]');
      if (hasLikeFirst || hasCommentSecond) return btn;
    }
  }
  return null;
}

function getPostDialogCardRect(dlg) {
  if (!dlg || !dlg.isConnected) return null;
  const vw = window.innerWidth || 1440;
  const vh = window.innerHeight || 900;
  const dr = dlg.getBoundingClientRect();
  if (dr.width <= 10 || dr.height <= 10) return null;
  // 若 [role="dialog"] 本身已是卡片寬度（非全螢幕遮罩容器），直接回傳其矩形
  if (dr.width < vw * 0.92) return dr;
  // 若 [role="dialog"] 滿版，向下尋找居中的實際對話窗卡片容器
  let best = null;
  let bestArea = 0;
  const candidates = dlg.querySelectorAll(":scope > div, :scope > div > div, :scope > div > div > div");
  for (let i = 0; i < candidates.length; i++) {
    const el = candidates[i];
    if (!el.isConnected) continue;
    const r = el.getBoundingClientRect();
    if (r.width >= 300 && r.width <= vw * 0.88 && r.height >= 200 && r.height <= vh) {
      const area = r.width * r.height;
      if (area > bestArea) {
        bestArea = area;
        best = r;
      }
    }
  }
  return best || dr;
}

function closeActivePostDialog(dlg) {
  hoverActionState.lastDialogCloseAt = performance.now();
  if (typeof mvState !== "undefined") {
    mvState.exitCooldownUntil = Math.max(mvState.exitCooldownUntil || 0, performance.now() + 900);
  }
  clearAllFeedHoverActions();
  if (dlg && dlg.isConnected) {
    const closeBtns = dlg.querySelectorAll('[role="button"][aria-label], button[aria-label]');
    for (let i = 0; i < closeBtns.length; i++) {
      const b = closeBtns[i];
      if (!b.isConnected) continue;
      const label = (b.getAttribute("aria-label") || "").trim();
      if (/^(?:關閉|关闭|Close)$/i.test(label)) {
        try {
          b.click();
          return true;
        } catch { }
      }
    }
  }
  try {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, bubbles: true, cancelable: true }));
  } catch { }
  return true;
}

let silentShareRunning = false;

function findShareDialogCopyLinkButton() {
  const dialogs = document.querySelectorAll('div[role="dialog"]');
  for (let d = dialogs.length - 1; d >= 0; d--) {
    const dlg = dialogs[d];
    if (!dlg.isConnected || dlg.id === "ffe-settings-modal" || dlg.hasAttribute("data-ffe-ui")) continue;
    if (dlg.querySelector('[role="progressbar"]')) continue;
    const btns = dlg.querySelectorAll('[role="button"], button');
    for (let i = 0; i < btns.length; i++) {
      const b = btns[i];
      if (!b.isConnected) continue;
      if (b.getAttribute("aria-disabled") === "true" || b.disabled) continue;
      const aria = (b.getAttribute("aria-label") || "").trim();
      const txt = (b.textContent || "").trim();
      if (/^(?:複製連結|复制链接|Copy link)$/i.test(aria) || /^(?:複製連結|复制链接|Copy link)$/i.test(txt)) {
        return { dialog: dlg, copyBtn: b };
      }
    }
  }
  return null;
}

function closeShareDialogIfStillOpen(dlg) {
  if (!dlg || !dlg.isConnected) return;
  const btns = dlg.querySelectorAll('[role="button"][aria-label], button[aria-label]');
  for (let i = 0; i < btns.length; i++) {
    const b = btns[i];
    if (!b.isConnected) continue;
    const label = (b.getAttribute("aria-label") || "").trim();
    if (/^(?:關閉|关闭|Close)$/i.test(label)) {
      try {
        b.click();
        return;
      } catch { }
    }
  }
  try {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, bubbles: true, cancelable: true }));
  } catch { }
}

function installSilentClipboardBridge() {
  const restored = [];
  let captured = "";
  const writeWithPrivilege = (rawText) => {
    if (typeof rawText !== "string" || !rawText.trim()) return false;
    const text = typeof cleanFacebookUrl === "function" ? cleanFacebookUrl(rawText.trim()) : rawText.trim();
    captured = text;
    try {
      if (typeof GM_setClipboard === "function") {
        GM_setClipboard(text, "text");
        return true;
      }
    } catch { }
    return false;
  };

  const clipboards = new Set();
  if (typeof pageWindow !== "undefined" && pageWindow?.navigator?.clipboard) clipboards.add(pageWindow.navigator.clipboard);
  if (window.navigator?.clipboard) clipboards.add(window.navigator.clipboard);

  for (const cb of clipboards) {
    const origWriteText = cb.writeText;
    if (typeof origWriteText !== "function") continue;
    const patched = function (text) {
      if (writeWithPrivilege(text)) {
        return Promise.resolve();
      }
      return origWriteText.apply(this, arguments);
    };
    try {
      Object.defineProperty(cb, "writeText", { value: patched, configurable: true, writable: true });
      restored.push(() => {
        try {
          Object.defineProperty(cb, "writeText", { value: origWriteText, configurable: true, writable: true });
        } catch { }
      });
    } catch {
      try {
        cb.writeText = patched;
        restored.push(() => {
          try {
            cb.writeText = origWriteText;
          } catch { }
        });
      } catch { }
    }
  }

  const docs = new Set([document]);
  if (typeof pageWindow !== "undefined" && pageWindow?.document) docs.add(pageWindow.document);
  for (const doc of docs) {
    const origExec = doc.execCommand;
    if (typeof origExec !== "function") continue;
    const patchedExec = function (cmd) {
      if (String(cmd || "").toLowerCase() === "copy") {
        let sel = "";
        try {
          const ae = doc.activeElement;
          if (ae && (ae.tagName === "TEXTAREA" || ae.tagName === "INPUT") && typeof ae.value === "string") {
            sel = ae.value;
          } else {
            sel = (doc.getSelection?.()?.toString() || "").trim();
          }
        } catch { }
        if (sel && writeWithPrivilege(sel)) return true;
      }
      return origExec.apply(this, arguments);
    };
    try {
      doc.execCommand = patchedExec;
      restored.push(() => {
        try {
          doc.execCommand = origExec;
        } catch { }
      });
    } catch { }
  }

  return {
    getCaptured: () => captured,
    restore: () => {
      for (let i = 0; i < restored.length; i++) restored[i]();
      restored.length = 0;
    },
  };
}

function extractOfficialShareUrlFromDialog(dlg) {
  if (!dlg || !dlg.isConnected) return "";
  const links = dlg.querySelectorAll('a[href*="wa.me"], a[href*="wa.me%2F"], a[href*="facebook.com/share/"], a[href*="facebook.com%2Fshare%2F"]');
  for (let i = 0; i < links.length; i++) {
    const rawHref = links[i].getAttribute("href") || links[i].href || "";
    if (!rawHref) continue;
    // 先展開 l.facebook.com/l.php?u=...
    let unwrapped = rawHref;
    try {
      const u1 = new URL(rawHref, window.location.origin);
      if (/^(?:l|lm)\.facebook\.com$/i.test(u1.hostname) && u1.pathname === "/l.php") {
        const inner = u1.searchParams.get("u");
        if (inner) unwrapped = inner;
      }
    } catch { }
    // 若為 wa.me/?text=<encoded_fb_url>
    try {
      const u2 = new URL(unwrapped, window.location.origin);
      if (/(^|\.)wa\.me$/i.test(u2.hostname) || /(^|\.)whatsapp\.com$/i.test(u2.hostname)) {
        const txt = u2.searchParams.get("text") || "";
        const m = txt.match(/https?:\/\/(?:www\.|web\.|m\.)?facebook\.com\/[^\s]+/i);
        if (m) {
          const clean = typeof cleanFacebookUrl === "function" ? cleanFacebookUrl(m[0]) : m[0];
          if (/\/share\/[pvr]\//i.test(clean) || /\/(?:posts|permalink|reel|videos|photo|watch)/i.test(clean)) {
            return clean;
          }
        }
      }
    } catch { }
    // 直接符合 /share/p|r|v/...
    const directM = unwrapped.match(/https?:\/\/(?:www\.|web\.|m\.)?facebook\.com\/share\/[pvr]\/[^?&#\s]+/i);
    if (directM) return directM[0];
  }
  return "";
}

function hasOfficialCopiedAlert() {
  const alerts = document.querySelectorAll('[role="alert"]');
  for (let i = 0; i < alerts.length; i++) {
    const txt = (alerts[i].textContent || "").trim();
    if (/(?:已複製連結|已复制链接|Link copied)/i.test(txt)) return true;
  }
  return false;
}

async function triggerShareCopyForButton(btn) {
  if (!btn || !btn.isConnected || silentShareRunning) return false;
  silentShareRunning = true;
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
  const htmlEl = document.documentElement;
  // 1. 以 opacity:0.01 肉眼隱形分享對話窗（不可用 opacity:0，以免拖延 FB 階段 2 短網址 GraphQL）
  if (htmlEl) htmlEl.setAttribute("data-ffe-silent-share", "1");
  clearOutsideDialogTimer();
  const bridge = installSilentClipboardBridge();
  let openedDialog = null;
  let officialUrl = "";
  let copyBtnRef = null;
  try {
    // 2. 步驟一：模擬點擊「分享」按鈕打開原生分享對話窗
    btn.click();
    // 3. 步驟二：輪詢等待階段 2 GraphQL（useLinkSharingCreateWrappedUrlMutation）完成，以 dialog 內 wa.me 短網址出現為精確就緒訊號（最多 3.5 秒）
    const deadline = performance.now() + 3500;
    while (performance.now() < deadline) {
      const hit = findShareDialogCopyLinkButton();
      if (hit && hit.dialog && hit.dialog.isConnected) {
        openedDialog = hit.dialog;
        copyBtnRef = hit.copyBtn;
        const url = extractOfficialShareUrlFromDialog(hit.dialog);
        if (url) {
          officialUrl = url;
          break;
        }
      }
      await new Promise((r) => setTimeout(r, 60));
    }

    // 4. 若成功取得官方短網址：以油猴特權 GM_setClipboard 確實寫入，再點擊「複製連結」（透過 Clipboard Bridge 回傳成功促使 FB 官方自行彈出原生「已複製連結」並關窗）
    let wroteByGM = false;
    if (officialUrl) {
      if (typeof GM_setClipboard === "function") {
        try {
          GM_setClipboard(officialUrl, "text");
          wroteByGM = true;
        } catch {
          wroteByGM = false;
        }
      }
      if (copyBtnRef && copyBtnRef.isConnected) {
        try {
          copyBtnRef.click();
        } catch { }
      }
      if (openedDialog) {
        const closeWaitEnd = performance.now() + 800;
        while (openedDialog.isConnected && performance.now() < closeWaitEnd) {
          await new Promise((r) => setTimeout(r, 50));
        }
        if (openedDialog.isConnected) {
          closeShareDialogIfStillOpen(openedDialog);
        }
      }
    } else {
      // 真正逾時抓不到官方短網址（= null）：關閉分享對話窗
      const targetDlg = openedDialog || Array.from(document.querySelectorAll('div[role="dialog"]')).pop();
      if (targetDlg && targetDlg.id !== "ffe-settings-modal" && !targetDlg.hasAttribute("data-ffe-ui")) {
        closeShareDialogIfStillOpen(targetDlg);
      }
    }
  } catch {
    officialUrl = "";
  } finally {
    bridge.restore();
    if (htmlEl) htmlEl.removeAttribute("data-ffe-silent-share");
    hoverActionState.lastDialogCloseAt = performance.now();
    silentShareRunning = false;
  }

  const finalUrl = officialUrl || bridge.getCaptured();
  const hasGMPrivilege = typeof GM_setClipboard === "function";
  if (finalUrl && hasGMPrivilege) {
    // 成功時絕不偽造我方成功彈窗，統一交由 Facebook 官方原生「已複製連結」提示呈現
    return true;
  }
  if (finalUrl && !hasGMPrivilege) {
    // 若油猴載入器缺少 @grant GM_setClipboard 且 220ms 後官方也沒彈出「已複製連結」，明確報錯告知原因
    setTimeout(() => {
      if (!hasOfficialCopiedAlert() && typeof showFfeMiniToast === "function") {
        showFfeMiniToast(
          isZh ? "⚠️ 複製失敗：請於油猴腳本標頭補上 @grant GM_setClipboard" : "⚠️ Copy failed: missing @grant GM_setClipboard",
          "share-copy",
          3500,
        );
      }
    }, 220);
    return false;
  }
  if (typeof showFfeMiniToast === "function") {
    showFfeMiniToast(isZh ? "⚠️ 複製貼文連結失敗（無法取得官方連結）" : "⚠️ Failed to copy post link", "share-copy", 2600);
  }
  return false;
}

function handleFeedHoverActionsPointerMove(e) {
  if (!state.isActivePage || isDocumentTrulyHidden()) return;
  if (!state.buttons.hoverCommentDialog && !state.buttons.hoverShareCopy) return;
  const now = performance.now();
  if (isScrolling(now) || (typeof isSettingsOrDrawerBlocking === "function" && isSettingsOrDrawerBlocking())) {
    clearAllFeedHoverActions();
    return;
  }
  const x = e.clientX;
  const y = e.clientY;
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  hoverActionState.lastX = x;
  hoverActionState.lastY = y;

  const target = e.target;
  const inNativeMedia = typeof getNativeMediaRouteKind === "function" && !!getNativeMediaRouteKind();

  // === 1. 懸浮分享鈕 800ms 自動複製最短乾淨貼文連結 ===
  if (state.buttons.hoverShareCopy) {
    const shareBtn = findHoverShareButton(target);
    if (shareBtn) {
      if (
        hoverActionState.shareTarget !== shareBtn &&
        !(shareBtn === hoverActionState.lastShareBtn && now - hoverActionState.lastShareCopyAt < 2500)
      ) {
        clearShareHoverTimer();
        hoverActionState.shareTarget = shareBtn;
        hoverActionState.shareTimer = setTimeout(() => {
          hoverActionState.shareTimer = 0;
          const cand = hoverActionState.shareTarget;
          hoverActionState.shareTarget = null;
          if (!cand || !cand.isConnected || !state.buttons.hoverShareCopy || !state.isActivePage) return;
          if (isScrolling(performance.now())) return;
          if (!isPointInsideRect(hoverActionState.lastX, hoverActionState.lastY, cand.getBoundingClientRect())) return;
          hoverActionState.lastShareCopyAt = performance.now();
          hoverActionState.lastShareBtn = cand;
          triggerShareCopyForButton(cand);
        }, getHoverActionDelayMs());
      }
    } else {
      clearShareHoverTimer();
    }
  } else {
    clearShareHoverTimer();
  }

  // === 2. 懸浮留言鈕 800ms 自動開啟貼文對話窗 / 懸浮對話窗外 800ms 自動退出 ===
  if (!state.buttons.hoverCommentDialog || inNativeMedia) {
    clearCommentHoverTimer();
    clearOutsideDialogTimer();
    return;
  }

  const activeDialogs = getActiveFbDialogs();
  if (activeDialogs.length > 0) {
    clearCommentHoverTimer();
    // 若游標位於本腳本 UI 或上層選單／浮窗，不觸發自動關閉
    if (
      target &&
      target.nodeType === 1 &&
      target.closest('[data-ffe-ui], .ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-mini-toast, [role="menu"], [role="listbox"], [role="tooltip"], [role="alertdialog"]')
    ) {
      clearOutsideDialogTimer();
      return;
    }
    if (now - hoverActionState.dialogOpenedAt < 600) {
      clearOutsideDialogTimer();
      return;
    }
    const topDlg = activeDialogs[activeDialogs.length - 1];
    const cardRect = getPostDialogCardRect(topDlg);
    if (cardRect && !isPointInsideRect(x, y, cardRect)) {
      if (!hoverActionState.outsideTimer || hoverActionState.outsideDialog !== topDlg) {
        clearOutsideDialogTimer();
        hoverActionState.outsideDialog = topDlg;
        hoverActionState.outsideTimer = setTimeout(() => {
          hoverActionState.outsideTimer = 0;
          const dlg = hoverActionState.outsideDialog;
          hoverActionState.outsideDialog = null;
          if (!dlg || !dlg.isConnected || !state.buttons.hoverCommentDialog || !state.isActivePage) return;
          if (isScrolling(performance.now()) || (typeof isSettingsOrDrawerBlocking === "function" && isSettingsOrDrawerBlocking())) return;
          if (document.querySelector('[role="menu"], [role="listbox"]')) return;
          const liveRect = getPostDialogCardRect(dlg);
          if (!liveRect || isPointInsideRect(hoverActionState.lastX, hoverActionState.lastY, liveRect)) return;
          closeActivePostDialog(dlg);
        }, getHoverActionDelayMs());
      }
    } else {
      clearOutsideDialogTimer();
    }
    return;
  }

  clearOutsideDialogTimer();
  if (now - hoverActionState.lastDialogCloseAt < 1000) {
    clearCommentHoverTimer();
    return;
  }
  const commentBtn = findHoverCommentButton(target);
  if (commentBtn) {
    if (hoverActionState.commentTarget !== commentBtn && now - hoverActionState.lastCommentTriggerAt >= 1200) {
      clearCommentHoverTimer();
      hoverActionState.commentTarget = commentBtn;
      hoverActionState.commentTimer = setTimeout(() => {
        hoverActionState.commentTimer = 0;
        const cand = hoverActionState.commentTarget;
        hoverActionState.commentTarget = null;
        if (!cand || !cand.isConnected || !state.buttons.hoverCommentDialog || !state.isActivePage) return;
        if (getActiveFbDialogs().length > 0 || isScrolling(performance.now())) return;
        if (!isPointInsideRect(hoverActionState.lastX, hoverActionState.lastY, cand.getBoundingClientRect())) return;
        hoverActionState.lastCommentTriggerAt = performance.now();
        hoverActionState.dialogOpenedAt = performance.now();
        try {
          cand.click();
        } catch { }
      }, getHoverActionDelayMs());
    }
  } else {
    clearCommentHoverTimer();
  }
}
