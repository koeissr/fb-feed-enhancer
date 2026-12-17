  function scanBucket(node, t, wantSee, wantLike) {
    let b = scanCache.get(node);
    if (!b) {
      b = { lt: -1, st: -1, ct: -1, likes: null, sees: null, comment: false };
      scanCache.set(node, b);
    }
    if (wantLike && t - b.lt > CONFIG.SCAN_TTL_MS) {
      b.likes = node.querySelectorAll(CONFIG.POST_LIKE_SELECTOR);
      b.lt = t;
    }
    if (wantSee && t - b.st > CONFIG.SCAN_TTL_MS) {
      b.sees = node.querySelectorAll(CONFIG.SEE_MORE_SELECTOR);
      b.st = t;
    }
    if (t - b.ct > CONFIG.SCAN_TTL_MS) {
      b.comment = !!node.querySelector(CONFIG.COMMENT_LIKE_SELECTOR);
      b.ct = t;
    }
    return b;
  }
  function registerPostRoot(el) {
    if (rootedEls.has(el)) return;
    rootedEls.add(el);
    const io = resources.observers.interactive;
    if (!io) return;
    const root = getPostRoot(el);
    if (!root || postRoots.has(root)) return;
    postRoots.add(root);
    trimSet(postRoots, CONFIG.MAX_POST_ROOTS);
    categories.set(root, (categories.get(root) || 0) | CAT_POST_ROOT);
    observedInteractives.add(root);
    io.observe(root);
  }
  function categoryOf(el) {
    let c = 0;
    const comment = inCommentScope(el);
    if (!comment && el.matches(CONFIG.POST_LIKE_SELECTOR)) c |= CAT_POST_LIKE;
    if (el.matches(CONFIG.COMMENT_LIKE_SELECTOR)) c |= CAT_COMMENT_LIKE;
    if (!comment && el.matches(CONFIG.SEE_MORE_SELECTOR)) c |= CAT_SEE;
    if (el.matches(CONFIG.AUTO_EXPAND_SELECTOR)) c |= CAT_AUTO;
    if (el.matches(CONFIG.COMMENT_ACTION_SELECTOR)) c |= commentActionKind(el);
    return c;
  }
  function observeInteractive(el) {
    const io = resources.observers.interactive;
    if (!io || !el || !el.isConnected) return;
    registerPostRoot(el);
    if (observedInteractives.has(el)) return;
    const c = categoryOf(el);
    if (!c) return;
    categories.set(el, c);
    observedInteractives.add(el);
    io.observe(el);
  }
  function onIntersect(entries) {
    const t = performance.now();
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      const el = entry.target;
      const c = categories.get(el) || 0;
      const on = entry.isIntersecting;
      storeRect(el, entry.boundingClientRect, t);
      if (c & CAT_POST_ROOT) {
        if (on) visiblePosts.add(el);
        else visiblePosts.delete(el);
      }
      if (c & (CAT_POST_LIKE | CAT_COMMENT_LIKE)) {
        if (on) visibleLikes.add(el);
        else visibleLikes.delete(el);
      }
      if (c & CAT_POST_LIKE) {
        if (on) visiblePostLikes.add(el);
        else visiblePostLikes.delete(el);
      }
      if (c & CAT_SEE) {
        if (on) visibleSeeMore.add(el);
        else visibleSeeMore.delete(el);
      }
      if (c & CAT_AUTO) {
        if (on) visibleAutoExpand.add(el);
        else visibleAutoExpand.delete(el);
      }
      if (c & CAT_REPLY) {
        if (on) visibleReplies.add(el);
        else visibleReplies.delete(el);
      }
      if (c & CAT_MORE) {
        if (on) visibleMore.add(el);
        else visibleMore.delete(el);
      }
    }
    pump(false);
  }
  function setupInteractiveObserver() {
    if (!HAS_IO || resources.observers.interactive) return;
    internalIOCreating = true;
    try {
      resources.observers.interactive = new IntersectionObserver(onIntersect, {
        root: null,
        rootMargin: "150px",
        threshold: 0,
      });
    } finally {
      internalIOCreating = false;
    }
  }
  function handleScanHit(el) {
    if (el.tagName === "VIDEO") {
      adoptVideo(el);
      return;
    }
    observeInteractive(el);
  }
  function registerRoot(root) {
    if (!root || root.nodeType !== 1 || !root.isConnected) return;
    if (state.buttons.sanitizeLinks) {
      if (root.tagName === "A") sanitizeLinkElement(root);
      else if (root.childElementCount) sanitizeLinksInRoot(root);
    }
    const selector = SCAN_WITH_VIDEO;
    if (root.matches(selector)) handleScanHit(root);
    const list = root.querySelectorAll(selector);
    for (let i = 0; i < list.length; i++) handleScanHit(list[i]);
    const anc = root.closest(INTERACTIVE_SELECTOR);
    if (anc) observeInteractive(anc);
  }
  function seedInteractives() {
    if (!state.isActivePage) return;
    setupInteractiveObserver();
    if (state.buttons.sanitizeLinks) sanitizeLinksInRoot(document.body);
    const list = document.querySelectorAll(SCAN_WITH_VIDEO);
    for (let i = 0; i < list.length; i++) handleScanHit(list[i]);
  }
  function drainRoots() {
    if (state.fullSeedPending) {
      state.fullSeedPending = false;
      const now = performance.now();
      if (state.lastFullSeedTime < 0 || now - state.lastFullSeedTime >= CONFIG.FULL_SEED_COOLDOWN_MS) {
        state.lastFullSeedTime = now;
        pendingRoots.clear();
        seedInteractives();
        return;
      }
    }
    const deadline = performance.now() + CONFIG.DRAIN_BUDGET_MS;
    let n = 0;
    for (const root of pendingRoots) {
      pendingRoots.delete(root);
      if (!root || !root.isConnected) continue;
      registerRoot(root);
      if (++n >= CONFIG.DRAIN_CHUNK) break;
      if ((n & 7) === 0 && performance.now() >= deadline) break;
    }
  }
  function maybePrune(t) {
    // 強制遵守時間間隔節流，避免長時運行 observedInteractives 超過門檻時每次 pump() 都全表掃描拖垮主執行緒
    if (t - state.lastPruneTime < CONFIG.PRUNE_INTERVAL_MS) return;
    state.lastPruneTime = t;
    const io = resources.observers.interactive;
    for (const el of observedInteractives) {
      if (el.isConnected) continue;
      io?.unobserve(el);
      observedInteractives.delete(el);
      rootedEls.delete(el);
      visibleLikes.delete(el);
      visiblePostLikes.delete(el);
      visibleSeeMore.delete(el);
      visibleAutoExpand.delete(el);
      visibleReplies.delete(el);
      visibleMore.delete(el);
      visiblePosts.delete(el);
      postRoots.delete(el);
      pendingUnlike.delete(el);
    }
    for (const root of postRoots) {
      if (!root.isConnected) {
        postRoots.delete(root);
        visiblePosts.delete(root);
      }
    }
    trimSet(postRoots, CONFIG.MAX_POST_ROOTS);
  }
