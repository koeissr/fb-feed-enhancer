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
