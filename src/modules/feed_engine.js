  function runCycle() {
    if (!state.isActivePage || isDocumentTrulyHidden()) return;
    const t = performance.now();
    pump(false);
    if (state.buttons.autoLikePost) likeNextPost(t);
  }
  function syncCycleTimer(runNow) {
    const need = state.isActivePage && (state.buttons.autoLikePost || state.buttons.adHide || state.buttons.hideSuggested);
    if (need) {
      if (!resources.cycleTimer) resources.cycleTimer = setInterval(runCycle, CONFIG.CYCLE_MS);
      if (runNow) runCycle();
    } else if (resources.cycleTimer) {
      clearInterval(resources.cycleTimer);
      resources.cycleTimer = 0;
    }
  }
  function onClick(e) {
    if (!state.isActivePage) return;
    const target = e.target;
    if (!target || target.nodeType !== 1) return;
    const btn = target.closest(LIKE_SELECTOR);
    if (!btn || recentlyClicked.has(btn)) return;
    pendingUnlike.set(btn, performance.now());
    trimMap(pendingUnlike, CONFIG.MAX_UNLIKE_PENDING);
  }
  function resolveUnlikeChecks(t) {
    if (!pendingUnlike.size) return;
    let n = 0;
    for (const btn of pendingUnlike.keys()) {
      const stamp = pendingUnlike.get(btn);
      if (t - stamp < CONFIG.UNLIKE_SETTLE_MS) continue;
      pendingUnlike.delete(btn);
      if (btn.isConnected && !isLiked(btn)) {
        const id = getLikeButtonId(btn);
        if (id) {
          userUnlikedIds.add(id);
          trimSet(userUnlikedIds, CONFIG.MAX_ID_CACHE);
        }
      }
      if (++n >= CONFIG.UNLIKE_BATCH_SIZE) break;
    }
  }
  function proximityHit(e, t, wantSee, wantLike) {
    if (!state.buttons.hoverPad) return false;
    const pad = state.settings.hoverPad;
    if (pad <= 0 || !resources.observers.interactive) return false;
    if (!wantSee && !wantLike) return false;
    const target = e.target;
    if (!target || target.nodeType !== 1) return false;
    if (inCommentScope(target)) return false;
    if (occupiedByControl(target)) return false;
    const levels = pad <= CONFIG.HOVER_PAD_NEAR ? 2 : pad <= CONFIG.HOVER_PAD_MID ? 3 : 4;
    const maxChildren = pad <= CONFIG.HOVER_PAD_NEAR ? 6 : pad <= CONFIG.HOVER_PAD_MID ? 10 : 16;
    const padSq = pad * pad;
    const x = e.clientX;
    const y = e.clientY;
    let bestSee = null;
    let bestSeeD = Infinity;
    let bestLike = null;
    let bestLikeD = Infinity;
    let node = target.parentElement;
    let level = 0;
    while (node && node !== document.body && level < levels) {
      level++;
      const boundary = isPostBoundary(node);
      if (boundary || node.childElementCount <= maxChildren) {
        const bucket = scanBucket(node, t, wantSee, wantLike);
        if (boundary || !bucket.comment) {
          if (wantSee && bucket.sees) {
            const max = Math.min(bucket.sees.length, CONFIG.HOVER_CANDIDATE_LIMIT);
            for (let i = 0; i < max; i++) {
              const el = bucket.sees[i];
              if (!visibleSeeMore.has(el) || !isPostSeeMore(el)) continue;
              if (expandedSeeMore.has(el) || isHashtagLink(el)) continue;
              if (isAdRoot(getPostRoot(el))) continue;
              const d = pointerDistanceSq(el, x, y, t);
              if (d <= padSq && d < bestSeeD) {
                bestSeeD = d;
                bestSee = el;
              }
            }
          }
          if (wantLike && bucket.likes) {
            const max = Math.min(bucket.likes.length, CONFIG.HOVER_CANDIDATE_LIMIT);
            for (let i = 0; i < max; i++) {
              const el = bucket.likes[i];
              if (!visiblePostLikes.has(el) || !isPostLike(el) || !likeEligible(el)) continue;
              const d = pointerDistanceSq(el, x, y, t);
              if (d <= padSq && d < bestLikeD) {
                bestLikeD = d;
                bestLike = el;
              }
            }
          }
        }
      }
      if (boundary) break;
      node = node.parentElement;
    }
    if (bestSee && bestSeeD <= bestLikeD) {
      if (trySeeMore(bestSee)) return true;
      if (bestLike) return tryLike(bestLike, t);
      return false;
    }
    if (bestLike) return tryLike(bestLike, t);
    return false;
  }
  function hoverAct(e, t) {
    const wantSee = state.buttons.otherExpand && !state.buttons.postExpand;
    const wantLike = state.buttons.like;
    const wantPostLike = wantLike && !state.buttons.autoLikePost;
    const path = e.composedPath();
    const len = path.length;
    if (wantSee) {
      for (let i = 0; i < len; i++) {
        const el = path[i];
        if (el.nodeType === 1 && isPostSeeMore(el)) {
          if (!isAdRoot(getPostRoot(el))) trySeeMore(el);
          return;
        }
      }
    }
    if (wantLike) {
      for (let i = 0; i < len; i++) {
        const el = path[i];
        if (el.nodeType !== 1) continue;
        if (el.matches(CONFIG.COMMENT_LIKE_SELECTOR)) {
          tryLike(el, t);
          return;
        }
        if (el.matches(CONFIG.POST_LIKE_SELECTOR)) {
          if (wantPostLike) tryLike(el, t);
          return;
        }
        // 支援官方媒體頁右側欄與新版緊湊按讚鈕（僅有圖示與數字，無舊版 .x5ve5x3 class）
        if (el.getAttribute("role") === "button" || el.tagName === "BUTTON") {
          const aria = (el.getAttribute("aria-label") || "").trim();
          if (/^(?:讚|赞|Like)$/i.test(aria) && el.getAttribute("aria-pressed") !== "true") {
            if (wantPostLike || !isPostLike(el)) tryLike(el, t);
            return;
          }
        }
      }
    }
    proximityHit(e, t, wantSee, wantPostLike);
  }
  function handleMouseOver(e) {
    if (!state.isActivePage || isDocumentTrulyHidden()) return;
    const t = performance.now();
    if ((state.buttons.like || state.buttons.otherExpand) && !isScrolling(t)) hoverAct(e, t);
    if (t - state.lastPumpTime >= CONFIG.PUMP_MIN_INTERVAL_MS) pump(false);
  }
  // 最後一批 DOM 變更若落在節流窗內，仍要排程處理；全頁只保留一個待辦計時器。
  let drainTimer = 0;
  function scheduleDrain(delay) {
    if (drainTimer || !(state.fullSeedPending || pendingRoots.size)) return;
    drainTimer = setTimeout(() => {
      drainTimer = 0;
      pump(false);
    }, Math.max(1, Math.ceil(delay)));
  }
  function pump(force) {
    if (!state.isActivePage || isDocumentTrulyHidden()) return;
    const t = performance.now();
    const delay = CONFIG.PUMP_MIN_INTERVAL_MS - (t - state.lastPumpTime);
    if (!force && delay > 0) {
      scheduleDrain(delay);
      return;
    }
    state.lastPumpTime = t;
    if (state.fullSeedPending || pendingRoots.size) {
      drainRoots();
      scheduleDrain(CONFIG.PUMP_MIN_INTERVAL_MS);
    }
    const hasActiveDialog = !!getNativeMediaRouteKind() || getActiveFbDialogs().length > 0;
    // 開啟貼文燈箱時凍結背景首頁重掃，並對高耗時全頁操作施加獨立長週期節流
    if (force || (!hasActiveDialog && t - state.lastHeavyFilterTime >= 1200)) {
      state.lastHeavyFilterTime = t;
      applyLoginWallRemoval();
      applyExtraContentFilters();
      markStoriesReelsBlocks();
      if (state.buttons.adHide || state.buttons.hideSuggested) {
        state.adPrimed = true;
      }
    }
    resolveUnlikeChecks(t);
    if (!isScrolling(t)) {
      flushPendingLike(t);
      if (state.buttons.allComments) switchToAllComments();
      if (state.buttons.postExpand) expandNextPost();
      if (state.buttons.otherExpand && t >= allCommentsHoldUntil) {
        expandComments();
        expandReplies();
        expandMoreComments();
      }
    }
    maybePrune(t);
  }
