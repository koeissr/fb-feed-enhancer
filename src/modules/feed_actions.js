  function getLikeButtonId(button) {
    if (!button) return null;
    const rawKey = postKeyOf(button);
    const key = rawKey ? rawKey : "p";
    if (button.matches(CONFIG.COMMENT_LIKE_SELECTOR) || inCommentScope(button)) {
      const cc = button.closest(".x1rg5ohu");
      const parent = cc?.parentElement;
      const idx = parent && cc ? Array.prototype.indexOf.call(parent.children, cc) : 0;
      return `c:${key}:${idx}`;
    }
    return `p:${key}`;
  }
  function isLiked(button) {
    if (!button) return false;
    if (button.matches(CONFIG.COMMENT_LIKE_SELECTOR)) {
      const container = button.closest(".x1rg5ohu");
      const icon = container?.querySelector(CONFIG.POST_LIKE_ICON_SELECTOR);
      if (icon) return icon.classList.contains(CONFIG.LIKED_POST_CLASS);
      return button.getAttribute("aria-pressed") === "true";
    }
    const host = button.matches(CONFIG.POST_LIKE_SELECTOR) ? button : button.closest(CONFIG.POST_LIKE_SELECTOR);
    const scope = host || button;
    if (scope.querySelector(`.${CONFIG.LIKED_POST_CLASS}`)) return true;
    const icon = scope.querySelector(CONFIG.POST_LIKE_ICON_SELECTOR);
    if (icon) {
      if (icon.classList.contains(CONFIG.UNLIKED_ICON_CLASS)) return false;
      return scope.getAttribute("aria-pressed") === "true" || scope.parentElement?.getAttribute("aria-pressed") === "true";
    }
    return scope.getAttribute("aria-pressed") === "true" || scope.parentElement?.getAttribute("aria-pressed") === "true";
  }
  const SEE_MORE_MAX_ATTEMPTS = 3;
  const SEE_MORE_RETRY_GAP_MS = 600;
  function trySeeMore(el) {
    if (!el || !el.isConnected) return false;
    if (/^\/reel\//i.test(window.location.pathname) || el.closest('[data-pagelet*="Reel"]')) return false;
    if (isHashtagLink(el)) return false;
    if (el.getAttribute("aria-expanded") === "true") {
      expandedSeeMore.add(el);
      return false;
    }
    const root = getPostRoot(el);
    if (root && root.hasAttribute("data-ffe-filtered")) return false;
    const t = performance.now();
    let rec = seeAttempts.get(el);
    if (!rec) {
      rec = { n: 0, t: -1e9 };
      seeAttempts.set(el, rec);
    }
    if (rec.n >= SEE_MORE_MAX_ATTEMPTS) {
      expandedSeeMore.add(el);
      return false;
    }
    if (t - rec.t < SEE_MORE_RETRY_GAP_MS) return false;
    rec.n++;
    rec.t = t;
    if (rec.n >= SEE_MORE_MAX_ATTEMPTS) {
      expandedSeeMore.add(el);
    }
    safeClick(el);
    return true;
  }
  const SEMANTIC_SEE_MORE_SELECTOR =
    '[data-ad-rendering-role="story_message"] [role="button"], div[role="article"] [dir="auto"] [role="button"]';
  function collectSeeMoreCandidates(activeDialogs) {
    const out = new Set();
    if (activeDialogs && activeDialogs.length > 0) {
      for (let d = 0; d < activeDialogs.length; d++) {
        const dlg = activeDialogs[d];
        const dlgList = dlg.querySelectorAll(`${CONFIG.SEE_MORE_SELECTOR}, ${SEMANTIC_SEE_MORE_SELECTOR}`);
        for (let i = 0; i < dlgList.length; i++) {
          if (dlgList[i].isConnected) out.add(dlgList[i]);
        }
      }
      return out;
    }
    if (resources.observers.interactive) {
      for (const el of visibleSeeMore) {
        if (el && el.isConnected) out.add(el);
      }
    }
    const queried = cachedQuery("seeMore", CONFIG.SEE_MORE_SELECTOR);
    for (let i = 0; i < queried.length; i++) {
      if (queried[i].isConnected) out.add(queried[i]);
    }
    // 語義保底掃描走長週期快取，避免每 120ms 無快取掃描全頁
    const semantic = cachedQuery("seeMoreSemantic", SEMANTIC_SEE_MORE_SELECTOR, CONFIG.SEMANTIC_CACHE_TTL_MS);
    for (let i = 0; i < semantic.length; i++) {
      if (semantic[i].isConnected) out.add(semantic[i]);
    }
    return out;
  }
  function expandNextPost() {
    if (typeof getNativeMediaRouteKind === "function" && getNativeMediaRouteKind()) return 0;
    const activeDialogs = getActiveFbDialogs();
    const list = collectSeeMoreCandidates(activeDialogs);
    const hasActiveDialog = activeDialogs.length > 0;
    let n = 0;
    for (const el of list) {
      if (hasActiveDialog && !el.closest('[role="dialog"]')) continue;
      if (!isPostSeeMore(el)) continue;
      const root = getPostRoot(el);
      if (root && (root.hasAttribute("data-ffe-filtered") || isAdRoot(root))) continue;
      if (!trySeeMore(el)) continue;
      if (++n >= CONFIG.EXPAND_BATCH) break;
    }
    return n;
  }

  function isSinglePostOrDialog(el) {
    if (!el || !el.isConnected) return false;
    if (isHiddenOrInert(el)) return false;
    const dlg = el.closest('[role="dialog"]');
    if (dlg) {
      if (dlg.id === "ffe-settings-modal" || dlg.hasAttribute("data-ffe-login-wall")) return false;
      return true;
    }
    if (getActiveFbDialogs().length > 0) return false;
    if (isBackgroundFeedElement(el)) return false;
    const p = window.location.pathname;
    return (
      /^\/[^/]+\/posts\//.test(p) ||
      /^\/permalink\.php$/.test(p) ||
      /^\/photo/.test(p) ||
      /^\/groups\/\d+\/(?:posts|permalink)\//.test(p)
    );
  }
  function expandComments() {
    const t = performance.now();
    const list = resources.observers.interactive ? visibleAutoExpand : cachedQuery("autoExpand", CONFIG.AUTO_EXPAND_SELECTOR);
    let n = 0;
    for (const btn of list) {
      if (!btn.isConnected) continue;
      if (!isSinglePostOrDialog(btn)) continue;
      if (isNavigationLinkElement(btn)) continue;
      if (btn.getAttribute("aria-expanded") === "true") continue;
      if (isHashtagLink(btn)) continue;
      if (isAdRoot(getPostRoot(btn))) continue;
      const cnt = commentExpandCount.get(btn) || 0;
      if (cnt >= COMMENT_EXPAND_MAX) continue;
      const last = commentExpandAt.get(btn);
      if (last !== undefined && t - last < CONFIG.COMMENT_EXPAND_COOLDOWN) continue;
      commentExpandAt.set(btn, t);
      commentExpandCount.set(btn, cnt + 1);
      safeClick(btn);
      if (++n >= CONFIG.EXPAND_BATCH) break;
    }
    return n;
  }
  function expandReplies() {
    const list = resources.observers.interactive ? visibleReplies : cachedQuery("commentAction", CONFIG.COMMENT_ACTION_SELECTOR);
    let n = 0;
    for (const el of list) {
      if (!el.isConnected || replyExpanded.has(el)) continue;
      if (!isSinglePostOrDialog(el)) continue;
      if (isNavigationLinkElement(el)) continue;
      if (!el.querySelector(CONFIG.REPLY_CHEVRON_SELECTOR)) continue;
      if (isAdRoot(getPostRoot(el))) continue;
      replyExpanded.add(el);
      safeClick(el);
      if (++n >= CONFIG.EXPAND_BATCH) break;
    }
    return n;
  }
  function expandMoreComments() {
    const t = performance.now();
    const list = resources.observers.interactive ? visibleMore : cachedQuery("commentAction", CONFIG.COMMENT_ACTION_SELECTOR);
    let n = 0;
    for (const el of list) {
      if (!el.isConnected) continue;
      if (!isSinglePostOrDialog(el)) continue;
      if (isNavigationLinkElement(el)) continue;
      if (el.querySelector("svg")) continue;
      const txt = (el.textContent || "").trim();
      if (!txt || !MORE_COMMENT_TEXT_RE.test(txt)) continue;
      if (isAdRoot(getPostRoot(el))) continue;
      let rec = moreClicks.get(el);
      if (!rec) {
        rec = { n: 0, t: -1e9 };
        moreClicks.set(el, rec);
      }
      if (rec.n >= CONFIG.MORE_COMMENT_MAX) continue;
      if (t - rec.t < CONFIG.MORE_COMMENT_COOLDOWN) continue;
      rec.n++;
      rec.t = t;
      safeClick(el);
      if (++n >= CONFIG.EXPAND_BATCH) break;
    }
    return n;
  }
  function likeEligible(el) {
    if (!el || !el.isConnected || isLiked(el)) return false;
    const aria = (el.getAttribute("aria-label") || el.parentElement?.getAttribute("aria-label") || "").trim();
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
    for (let d = 0; d < 4 && cur && cur !== document.body; d++, cur = cur.parentElement) {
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
