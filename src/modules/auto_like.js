  // === 全域統一「游標自動點讚」模組（跨 Feed／貼文對話窗／Photo／Video／Reel 右側留言串） ===
  const EXACT_LIKE_LABEL_RE = /^(?:讚|赞|Like)$/i;
  const REACTION_DOCK_EXCLUDE_RE = /(?:心情|Reactions|表達心情|Express|大心|加油|哈|哇|嗚|怒|Love|Care|Haha|Wow|Sad|Angry)/i;
  const commentLikeUidMap = new WeakMap();
  let commentLikeUidSeq = 0;

  function isInsideReactionDock(el) {
    if (!el || el.nodeType !== 1) return false;
    const dock = el.closest('[role="toolbar"], [role="dialog"], [role="menu"]');
    if (!dock) return false;
    const aria = (dock.getAttribute("aria-label") || "").trim();
    if (aria && REACTION_DOCK_EXCLUDE_RE.test(aria)) return true;
    // FB 心情浮層內通常同時含大心/哈/哇等多個反應按鈕
    if (dock.getAttribute("role") === "toolbar" && dock.querySelector('[aria-label="大心"], [aria-label="Love"], [aria-label="哈"], [aria-label="Haha"]')) {
      return true;
    }
    return false;
  }

  function isCommentLikeTarget(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.matches(CONFIG.COMMENT_LIKE_SELECTOR) || inCommentScope(el)) return true;
    if (el.matches(CONFIG.POST_LIKE_SELECTOR)) return false;
    // 位於右側留言欄或留言清單內的純文字「讚 / Like」按鈕
    const article = el.closest('[role="article"]');
    if (article) {
      const aria = (article.getAttribute("aria-label") || "").trim();
      if (/(?:留言|回覆|评论|回复|Comment|Reply)/i.test(aria)) return true;
    }
    if (typeof findRightMediaCommentsSidebar === "function") {
      const sidebar = findRightMediaCommentsSidebar();
      if (sidebar && sidebar.contains(el)) {
        const txt = (el.textContent || "").trim();
        if (EXACT_LIKE_LABEL_RE.test(txt) && !el.querySelector(CONFIG.POST_LIKE_ICON_SELECTOR)) return true;
      }
    }
    return false;
  }

  function resolveLikeTarget(startEl) {
    if (!startEl || startEl.nodeType !== 1) return null;
    if (startEl.closest("[data-ffe-ui], .ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-mv-toolbar, #ffe-mv-bottom-nav")) {
      return null;
    }
    let cur = startEl;
    for (let d = 0; d < 6 && cur && cur !== document.body && cur !== document.documentElement; d++, cur = cur.parentElement) {
      if (cur.nodeType !== 1) break;
      if (cur.matches(CONFIG.COMMENT_LIKE_SELECTOR)) {
        return isInsideReactionDock(cur) ? null : cur;
      }
      if (cur.matches(CONFIG.POST_LIKE_SELECTOR)) {
        return isInsideReactionDock(cur) ? null : cur;
      }
      if (cur.getAttribute("role") === "button" || cur.tagName === "BUTTON") {
        if (cur.closest("a[href]") || cur.closest(CONFIG.STORY_MSG_SELECTOR) || isInsideReactionDock(cur)) {
          return null;
        }
        const aria = (cur.getAttribute("aria-label") || "").trim();
        if (aria) {
          if (EXACT_LIKE_LABEL_RE.test(aria) && !LIKE_ARIA_DENY_RE.test(aria)) {
            return cur;
          }
          // 若已讚鈕的 aria-label 為「取消讚 / 移除讚」，仍辨識為按讚鈕以便阻斷 Reaction 選單彈出
          if (LIKE_ARIA_ALLOW_RE.test(aria) && LIKE_ARIA_DENY_RE.test(aria)) {
            return cur;
          }
          continue;
        }
        const txt = (cur.textContent || "").trim();
        if (txt && txt.length <= 8 && EXACT_LIKE_LABEL_RE.test(txt)) {
          if (cur.querySelectorAll("div, span").length <= 6) {
            return cur;
          }
        }
      }
    }
    return null;
  }

  function getLikeButtonId(button) {
    if (!button) return null;
    const rawKey = postKeyOf(button);
    const key = rawKey ? rawKey : "p";
    if (isCommentLikeTarget(button)) {
      const cc = button.closest(".x1rg5ohu");
      const parent = cc?.parentElement;
      if (parent && cc) {
        const idx = Array.prototype.indexOf.call(parent.children, cc);
        return `c:${key}:${idx}`;
      }
      let uid = commentLikeUidMap.get(button);
      if (!uid) {
        uid = ++commentLikeUidSeq;
        commentLikeUidMap.set(button, uid);
      }
      return `c:${key}:u${uid}`;
    }
    return `p:${key}`;
  }

  function getLikeAriaLabel(button) {
    if (!button) return "";
    const selfAria = (button.getAttribute("aria-label") || "").trim();
    if (selfAria) return selfAria;
    if (button.matches(CONFIG.POST_LIKE_SELECTOR)) {
      return (button.parentElement?.getAttribute("aria-label") || "").trim();
    }
    return "";
  }

  function isLiked(button) {
    if (!button) return false;
    const aria = getLikeAriaLabel(button);
    if (aria && LIKE_ARIA_DENY_RE.test(aria)) return true;
    if (button.getAttribute("aria-pressed") === "true" || (button.matches(CONFIG.POST_LIKE_SELECTOR) && button.parentElement?.getAttribute("aria-pressed") === "true")) {
      return true;
    }
    if (button.matches(CONFIG.COMMENT_LIKE_SELECTOR)) {
      const container = button.closest(".x1rg5ohu");
      const icon = container?.querySelector(CONFIG.POST_LIKE_ICON_SELECTOR);
      if (icon) return icon.classList.contains(CONFIG.LIKED_POST_CLASS);
      return false;
    }
    const host = button.matches(CONFIG.POST_LIKE_SELECTOR) ? button : button.closest(CONFIG.POST_LIKE_SELECTOR);
    const scope = host || button;
    if (scope.querySelector(`.${CONFIG.LIKED_POST_CLASS}`)) return true;
    const icon = scope.querySelector(CONFIG.POST_LIKE_ICON_SELECTOR);
    if (icon && icon.classList.contains(CONFIG.UNLIKED_ICON_CLASS)) return false;
    return false;
  }

  function likeEligible(el) {
    if (!el || !el.isConnected || isLiked(el)) return false;
    const aria = getLikeAriaLabel(el);
    if (aria && (!LIKE_ARIA_ALLOW_RE.test(aria) || LIKE_ARIA_DENY_RE.test(aria))) return false;
    const id = getLikeButtonId(el);
    if (userUnlikedIds.has(id) || autoClickedLikeIds.has(id) || recentlyClicked.has(el)) return false;
    if (isPostLike(el) && !isOrganicReady(getPostRoot(el))) return false;
    return true;
  }

  function dismissReactionDock(button) {
    if (!button || !button.isConnected) return;
    const targets = [];
    let cur = button;
    for (let d = 0; d < 5 && cur && cur !== document.body; d++, cur = cur.parentElement) {
      targets.push(cur);
    }
    const evTypes = [
      ["pointerout", PointerEvent, true],
      ["mouseout", MouseEvent, true],
      ["pointerleave", PointerEvent, false],
      ["mouseleave", MouseEvent, false],
    ];
    for (let i = 0; i < targets.length; i++) {
      const t = targets[i];
      for (let j = 0; j < evTypes.length; j++) {
        const [type, Ctor, bubbles] = evTypes[j];
        try {
          t.dispatchEvent(new Ctor(type, { bubbles, cancelable: false, relatedTarget: document.body }));
        } catch {}
      }
    }
  }

  function executeLike(button, id, t) {
    if (!button.isConnected || !state.isActivePage) return;
    recentlyClicked.add(button);
    dismissReactionDock(button);
    safeClick(button);
    dismissReactionDock(button);
    setTimeout(() => dismissReactionDock(button), 80);
    if (id) {
      autoClickedLikeIds.add(id);
      trimSet(autoClickedLikeIds, CONFIG.MAX_ID_CACHE);
    }
    state.likeReadyAt = t + CONFIG.LIKE_COOLDOWN;
    state.pendingLike = null;
  }

  function tryLike(el, t) {
    if (!likeEligible(el)) return false;
    const id = getLikeButtonId(el);
    if (t < state.likeReadyAt) {
      state.pendingLike = { button: el, id };
      return true;
    }
    executeLike(el, id, t);
    return true;
  }

  function flushPendingLike(t) {
    const p = state.pendingLike;
    if (!p) return;
    if (t < state.likeReadyAt) return;
    state.pendingLike = null;
    const btn = p.button;
    if (!likeEligible(btn)) return;
    if (state.buttons.autoLikePost && isPostLike(btn)) return;
    executeLike(btn, p.id, t);
  }

  function likeNextPost(t) {
    if (state.buttons.adHide && !state.adPrimed) return false;
    for (const root of visiblePosts) {
      if (!root.isConnected) continue;
      if (!isOrganicReady(root)) continue;
      const btn = postLikeOf(root);
      if (!btn || !likeEligible(btn)) continue;
      executeLike(btn, getLikeButtonId(btn), t);
      return true;
    }
    for (const btn of visiblePostLikes) {
      if (!likeEligible(btn)) continue;
      executeLike(btn, getLikeButtonId(btn), t);
      return true;
    }
    return false;
  }

  const autoLikeHoverState = {
    timer: 0,
    target: null,
    pad: 0,
    lastX: -1,
    lastY: -1,
  };

  function clearAutoLikeHoverTimer() {
    if (autoLikeHoverState.timer) {
      clearTimeout(autoLikeHoverState.timer);
      autoLikeHoverState.timer = 0;
    }
    autoLikeHoverState.target = null;
    autoLikeHoverState.pad = 0;
    state.pendingLike = null;
  }

  function isPointerWithinLikeTarget(btn, pad = 0) {
    if (!btn || !btn.isConnected) return false;
    const x = autoLikeHoverState.lastX;
    const y = autoLikeHoverState.lastY;
    if (x < 0 || y < 0) return true;
    const r = btn.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    return x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;
  }

  function scheduleAutoLikeHover(btn, pad = 0) {
    if (!btn || !btn.isConnected || !state.isActivePage || !state.buttons.like || isDocumentTrulyHidden()) return false;
    if (!likeEligible(btn)) return false;
    if (autoLikeHoverState.target === btn && autoLikeHoverState.timer) {
      autoLikeHoverState.pad = Math.max(autoLikeHoverState.pad, pad);
      return true;
    }
    clearAutoLikeHoverTimer();
    autoLikeHoverState.target = btn;
    autoLikeHoverState.pad = pad;
    const delayMs = typeof getGlobalHoverDelayMs === "function" ? getGlobalHoverDelayMs() : 800;
    autoLikeHoverState.timer = setTimeout(() => {
      autoLikeHoverState.timer = 0;
      const cand = autoLikeHoverState.target;
      const candPad = autoLikeHoverState.pad;
      autoLikeHoverState.target = null;
      autoLikeHoverState.pad = 0;
      if (!cand || !cand.isConnected || !state.isActivePage || !state.buttons.like || isDocumentTrulyHidden()) return;
      const now = performance.now();
      if (isScrolling(now)) return;
      if (!isPointerWithinLikeTarget(cand, candPad)) return;
      tryLike(cand, now);
    }, delayMs);
    return true;
  }

  function handleAutoLikePointerMove(e) {
    if (!e || !Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
    autoLikeHoverState.lastX = e.clientX;
    autoLikeHoverState.lastY = e.clientY;
    if (autoLikeHoverState.target && !isPointerWithinLikeTarget(autoLikeHoverState.target, autoLikeHoverState.pad)) {
      clearAutoLikeHoverTimer();
    }
  }

  function handleAutoLikeHoverOut(e) {
    if (!autoLikeHoverState.target || !e) return;
    if (autoLikeHoverState.pad > 0 && isPointerWithinLikeTarget(autoLikeHoverState.target, autoLikeHoverState.pad)) {
      return;
    }
    const rel = e.relatedTarget;
    if (rel && rel.nodeType === 1 && (rel === autoLikeHoverState.target || autoLikeHoverState.target.contains(rel))) {
      return;
    }
    clearAutoLikeHoverTimer();
  }

  // Capture 層級統一攔截：所有頁面（動態牆／貼文燈箱／Photo／Video／Reel 右側留言串）0ms 阻斷 Reaction 選單彈出，並依全域懸停延遲（預設 800ms）計時點讚
  function handleAutoLikeHoverCapture(e) {
    if (!state.isActivePage || !state.buttons.like || isDocumentTrulyHidden()) return;
    if (!e || !e.target || e.target.nodeType !== 1) return;
    if (Number.isFinite(e.clientX) && Number.isFinite(e.clientY) && (e.clientX > 0 || e.clientY > 0)) {
      autoLikeHoverState.lastX = e.clientX;
      autoLikeHoverState.lastY = e.clientY;
    }
    const btn = resolveLikeTarget(e.target);
    if (!btn) return;
    // 源頭攔截：立即阻止 hover 事件傳遞給 Facebook React，徹底杜絕按讚表情選單彈出
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
    if (e.type !== "pointerover" && e.type !== "mouseover") return;
    const t = performance.now();
    if (isScrolling(t)) {
      clearAutoLikeHoverTimer();
      return;
    }
    const wantPostLike = !state.buttons.autoLikePost;
    if (!(wantPostLike || isCommentLikeTarget(btn) || !isPostLike(btn))) return;
    scheduleAutoLikeHover(btn, 0);
  }
