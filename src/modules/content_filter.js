  const META_AI_RE = /(Meta AI|由 AI 生成|AI 資訊|AI info|向 Meta AI 提問|Ask Meta AI|試用 Meta AI|Try Meta AI)/i;
  const PYMK_RE = /^(你可能認識的人|你可能认识的人|People you may know)$/i;

  function parseKeywordBlacklist() {
    const raw = typeof state.settings.keywordBlacklist === "string" ? state.settings.keywordBlacklist : "";
    if (!raw.trim()) return [];
    const tokens = raw
      .split(/[\n,，;；]+/)
      .map((s) => s.trim().toLowerCase())
      .filter((s) => s.length > 0);
    return Array.from(new Set(tokens));
  }

  function resolveFilterCardRoot(node) {
    if (!node || !node.isConnected) return null;
    if (node.closest('[role="dialog"]')) return null;
    const flexItem = node.closest(CONFIG.FLEX_ITEM_SELECTOR);
    if (
      flexItem &&
      flexItem !== document.body &&
      flexItem.getAttribute("role") !== "feed" &&
      flexItem.getAttribute("role") !== "main" &&
      flexItem.querySelectorAll("[aria-posinset]").length <= 1
    ) {
      return flexItem;
    }
    const card =
      node.closest("[aria-posinset]") ||
      node.closest('div[role="feed"] > div') ||
      node;
    if (!card || card === document.body || card.getAttribute("role") === "feed" || card.getAttribute("role") === "main") {
      return node;
    }
    return card;
  }

  function matchExtraContentFilter(root, keywords) {
    if (!root || !root.isConnected) return null;
    if (root.closest('[role="dialog"]')) return null;

    // 0a. 贊助文獨立過濾（方案 A：0ms CSS 直接隱藏）
    if (state.buttons.adHide && isAdRoot(root)) {
      return "sponsored";
    }

    // 0b. 推薦貼文獨立過濾（為你推薦 / 追蹤 / 加入，方案 A：0ms CSS 直接隱藏）
    if (state.buttons.hideSuggested && isSuggestedRoot(root)) {
      return "suggested";
    }

    // 1. Meta AI 提示卡片或 AI 標記推薦
    if (state.buttons.hideMetaAI) {
      const aiNode = root.querySelector('a[href*="meta.ai"], [aria-label*="Meta AI"]');
      if (aiNode) return "meta_ai";
      const headerTxt = (root.textContent || "").slice(0, 260);
      if (META_AI_RE.test(headerTxt)) return "meta_ai";
    }

    // 2. 你可能認識的人 (PYMK)
    if (state.buttons.hidePYMK) {
      const headings = root.querySelectorAll("h3, h4, span[dir='auto']");
      for (let i = 0; i < headings.length; i++) {
        const txt = (headings[i].textContent || "").trim();
        if (txt && txt.length <= 24 && PYMK_RE.test(txt)) return "pymk";
      }
    }

    // 3. 自訂關鍵字黑名單
    if (state.buttons.keywordFilter && keywords.length > 0) {
      const bodyText = (root.textContent || "").toLowerCase();
      for (let i = 0; i < keywords.length; i++) {
        if (bodyText.includes(keywords[i])) return `keyword:${keywords[i]}`;
      }
    }

    return null;
  }

  function applyExtraContentFilters() {
    if (!document.body) return 0;
    const anyEnabled =
      state.buttons.adHide ||
      state.buttons.hideSuggested ||
      state.buttons.hideMetaAI ||
      state.buttons.hidePYMK ||
      state.buttons.keywordFilter;
    const keywords = state.buttons.keywordFilter ? parseKeywordBlacklist() : [];
    const hasEffectiveFilter =
      state.buttons.adHide ||
      state.buttons.hideSuggested ||
      state.buttons.hideMetaAI ||
      state.buttons.hidePYMK ||
      (state.buttons.keywordFilter && keywords.length > 0);

    // 若全部過濾皆關閉，還原先前被標記的貼文
    if (!anyEnabled || !hasEffectiveFilter) {
      const marked = document.querySelectorAll('[data-ffe-filtered="1"][data-ffe-filter-reason]');
      for (let i = 0; i < marked.length; i++) {
        marked[i].removeAttribute("data-ffe-filtered");
        marked[i].removeAttribute("data-ffe-filter-reason");
      }
      return 0;
    }

    let hiddenCount = 0;
    const candidates = new Set();
    for (const r of postRoots) {
      const card = resolveFilterCardRoot(r);
      if (card) candidates.add(card);
    }
    const articles = document.querySelectorAll(
      'div[role="main"] [aria-posinset], div[role="main"] div[role="article"], div[role="feed"] > div',
    );
    for (let i = 0; i < articles.length; i++) {
      const card = resolveFilterCardRoot(articles[i]);
      if (card) candidates.add(card);
    }

    // 讀寫分離：先全量判定，後批次寫入屬性，消除 Read-Write-Read-Write Layout Thrashing
    const toMark = [];
    const toUnmark = [];
    for (const root of candidates) {
      if (!root || !root.isConnected) continue;
      // 跳過極小或純空容器（避免誤標載入骨架）
      if (root.childElementCount === 0 && !(root.textContent || "").trim()) continue;
      const reason = matchExtraContentFilter(root, keywords);
      if (reason) {
        toMark.push([root, reason]);
      } else if (root.hasAttribute("data-ffe-filter-reason")) {
        toUnmark.push(root);
      }
    }
    for (let i = 0; i < toMark.length; i++) {
      const [root, reason] = toMark[i];
      if (root.getAttribute("data-ffe-filtered") !== "1" || root.getAttribute("data-ffe-filter-reason") !== reason) {
        root.setAttribute("data-ffe-filtered", "1");
        root.setAttribute("data-ffe-filter-reason", reason);
      }
      if (typeof silenceBlockedVideosIn === "function") silenceBlockedVideosIn(root);
      hiddenCount++;
    }
    for (let i = 0; i < toUnmark.length; i++) {
      toUnmark[i].removeAttribute("data-ffe-filtered");
      toUnmark[i].removeAttribute("data-ffe-filter-reason");
    }
    return hiddenCount;
  }
