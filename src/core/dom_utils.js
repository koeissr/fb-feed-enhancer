function cachedQuery(key, selector, ttl = CONFIG.CACHE_TTL_MS) {
  const c = domCache[key];
  const now = performance.now();
  if (c.els && now - c.t < ttl) return c.els;
  c.els = document.querySelectorAll(selector);
  c.t = now;
  return c.els;
}
const activeDialogsCache = { t: -1e9, list: null };
function invalidateCache() {
  domCache.seeMore.els = null;
  domCache.seeMoreSemantic.els = null;
  domCache.autoExpand.els = null;
  domCache.commentAction.els = null;
  domCache.likeAll.els = null;
  activeDialogsCache.t = -1e9;
  activeDialogsCache.list = null;
  if (typeof invalidatePrimaryMediaCache === "function") invalidatePrimaryMediaCache();
}
function invalidateRects() {
  rects = new WeakMap();
  containers = new WeakMap();
}
function isAllowedPage() {
  try {
    const rawPath = window.location.pathname;
    const path = typeof rawPath === "string" && rawPath.length > 0 ? rawPath : "/";
    for (let i = 0; i < CONFIG.EXCLUDED_PATHS.length; i++) {
      if (CONFIG.EXCLUDED_PATHS[i].test(path)) return false;
    }
    return true;
  } catch {
    return true;
  }
}
function inCommentScope(el) {
  return !!(el && el.closest(CONFIG.COMMENT_LIKE_SELECTOR));
}
function isPostLike(el) {
  return !!el && el.nodeType === 1 && el.matches(CONFIG.POST_LIKE_SELECTOR) && !inCommentScope(el);
}
function isPostBoundary(el) {
  return (
    el.matches(CONFIG.POST_ARTICLE_SELECTOR) ||
    el.matches(CONFIG.POST_DATA_STORE_ID) ||
    el.matches(CONFIG.POST_CARD_SELECTOR) ||
    el.matches(CONFIG.FLEX_ITEM_SELECTOR)
  );
}
function isHiddenOrInert(el) {
  if (!el || el.nodeType !== 1) return true;
  return !!el.closest('[aria-hidden="true"], [inert]');
}
function isNavigationLinkElement(el) {
  if (!el || el.nodeType !== 1) return false;
  if (el.tagName === "A" || el.getAttribute("role") === "link") return true;
  return !!(el.closest("a[href]") || el.querySelector("a[href]"));
}
const NON_MODAL_DIALOG_ARIA_RE = /(通知|Notifications|Messenger|聊天|Chat|功能表|Menu|帳號|Account|搜尋|Search|建立|Create)/i;
function getActiveFbDialogs() {
  const now = performance.now();
  if (activeDialogsCache.list && now - activeDialogsCache.t < CONFIG.DIALOG_CACHE_TTL_MS) {
    let allConnected = true;
    for (let i = 0; i < activeDialogsCache.list.length; i++) {
      if (!activeDialogsCache.list[i].isConnected) {
        allConnected = false;
        break;
      }
    }
    if (allConnected) return activeDialogsCache.list;
  }
  const dialogs = document.querySelectorAll('[role="dialog"]');
  const active = [];
  for (let i = 0; i < dialogs.length; i++) {
    const d = dialogs[i];
    if (!d.isConnected || d.id === "ffe-settings-modal" || d.hasAttribute("data-ffe-ui")) continue;
    if (d.hasAttribute("data-ffe-login-wall") || d.getAttribute("aria-hidden") === "true") continue;
    if (d.closest('[aria-hidden="true"], [inert]')) continue;
    const st = window.getComputedStyle(d);
    if (st.display === "none" || st.visibility === "hidden" || st.pointerEvents === "none") continue;
    if (parseFloat(st.opacity) === 0) continue;
    const aria = (d.getAttribute("aria-label") || "").trim();
    const isModal = d.getAttribute("aria-modal") === "true";
    // 排除 Messenger 聊天浮窗、通知下拉選單等非全螢幕模態浮層
    if (!isModal && aria && NON_MODAL_DIALOG_ARIA_RE.test(aria)) continue;
    const rect = d.getBoundingClientRect();
    // 若在真實瀏覽器中有排版幾何（非 jsdom 全 0 環境），過濾極小或不在畫面的殘留 dialog
    const hasLayout = (window.innerWidth || 0) > 0 && (rect.width > 0 || rect.height > 0);
    if (hasLayout) {
      if (rect.width <= 1 || rect.height <= 1) continue;
      if (rect.bottom <= 0 || rect.top >= window.innerHeight || rect.right <= 0 || rect.left >= window.innerWidth) continue;
      // 右下角貼底且高度偏低的聊天視窗排除
      if (!isModal && rect.left > window.innerWidth * 0.55 && rect.height < window.innerHeight * 0.65) continue;
    } else if (!isModal && d.querySelectorAll("div[role='article'], form, [data-ad-rendering-role='story_message'], [role='button']").length === 0) {
      continue;
    }
    active.push(d);
  }
  activeDialogsCache.t = now;
  activeDialogsCache.list = active;
  return active;
}
function isBackgroundFeedElement(el) {
  if (!el || el.nodeType !== 1) return true;
  if (isHiddenOrInert(el)) return true;
  if (el.closest('[role="dialog"]')) return false;
  if (getActiveFbDialogs().length > 0) return true;
  if (el.closest('[role="feed"]')) return true;
  if (el.closest("[aria-posinset]") && document.querySelectorAll("[aria-posinset]").length > 1) return true;
  return false;
}
const SEE_MORE_TEXT_RE = /^(?:[….·\s]*)(查看更多|顯示更多|展开更多|显示更多|閱讀更多|阅读更多|See more|Show more)(?:[….·\s]*)$/i;
function isSeeMoreRoleCandidate(el) {
  if (!el || el.nodeType !== 1) return false;
  if (el.matches(CONFIG.SEE_MORE_SELECTOR)) return true;
  if (el.getAttribute("role") === "button" && (el.tagName === "DIV" || el.tagName === "SPAN")) return true;
  return false;
}
function isPostSeeMore(el) {
  if (!isSeeMoreRoleCandidate(el)) return false;
  if (isHiddenOrInert(el) || isNavigationLinkElement(el)) return false;
  if (inCommentScope(el)) return false;
  if (el.closest(CONFIG.POST_HEADER_SELECTOR)) return false;
  if (el.closest(".ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-mv-toolbar, #ffe-mv-bottom-nav, #ffe-img-zoom-btn")) return false;
  const txt = (el.textContent || "").trim();
  if (!txt || txt.length > 20 || !SEE_MORE_TEXT_RE.test(txt)) return false;
  if (el.closest(CONFIG.STORY_MSG_SELECTOR)) return true;
  const cached = seeScopeCache.get(el);
  if (cached !== undefined) return cached;
  let node = el.parentElement;
  let level = 0;
  let result = true;
  while (node && node !== document.body && level < CONFIG.SEE_SCOPE_LEVELS) {
    if (isPostBoundary(node) || node.querySelector(CONFIG.POST_LIKE_SELECTOR)) {
      result = true;
      break;
    }
    if (node.querySelector(CONFIG.COMMENT_LIKE_SELECTOR)) {
      result = false;
      break;
    }
    node = node.parentElement;
    level++;
  }
  seeScopeCache.set(el, result);
  return result;
}
function commentActionKind(el) {
  if (el.querySelector(CONFIG.REPLY_CHEVRON_SELECTOR)) return CAT_REPLY;
  if (!el.querySelector("svg")) return CAT_MORE;
  return 0;
}
function getPostRoot(el) {
  if (!el || el.nodeType !== 1) return null;
  const t = performance.now();
  const cached = rootCache.get(el);
  if (cached && (cached.root ? cached.root.isConnected : t - cached.t < CONFIG.ROOT_CACHE_TTL)) return cached.root;
  let root =
    el.closest(CONFIG.POST_CARD_SELECTOR) ||
    el.closest(CONFIG.POST_DATA_STORE_ID) ||
    el.closest(CONFIG.POST_ARTICLE_SELECTOR) ||
    el.closest(CONFIG.FLEX_ITEM_SELECTOR) ||
    el.closest(CONFIG.POST_VIRTUAL_SELECTOR) ||
    null;
  if (!root) {
    let node = el.parentElement;
    let level = 0;
    while (node && node !== document.body && level < CONFIG.ROOT_FALLBACK_LEVELS) {
      if (isPostBoundary(node) || node.querySelector(CONFIG.POST_HEADER_SELECTOR)) {
        root = node;
        break;
      }
      node = node.parentElement;
      level++;
    }
    if (root && !isPostBoundary(root)) {
      let up = root.parentElement;
      let n = 0;
      while (up && up !== document.body && n < CONFIG.ROOT_CLIMB_LEVELS) {
        if (up.querySelectorAll(CONFIG.POST_HEADER_SELECTOR).length > 1) break;
        root = up;
        if (isPostBoundary(up)) break;
        up = up.parentElement;
        n++;
      }
    }
  }
  rootCache.set(el, { root, t });
  return root;
}
function postSignature(root) {
  if (!root) return null;
  const cached = postSigCache.get(root);
  if (cached !== undefined) return cached;
  let sig = null;
  const author = root.querySelector(CONFIG.AUTHOR_LINK_SELECTOR);
  const path = author ? (author.getAttribute("href") || "").split("?")[0] : "";
  const link = root.querySelector(CONFIG.PERMALINK_SELECTOR);
  let frag = "";
  if (link) {
    const href = link.getAttribute("href") || "";
    const i = href.indexOf("#?");
    if (i >= 0) frag = href.slice(i + 2);
  }
  if (frag) {
    sig = `p:${path}#${frag}`;
  } else {
    const vid = root.querySelector("[data-video-id]")?.getAttribute("data-video-id");
    if (path && vid) sig = `v:${path}|${vid}`;
  }
  postSigCache.set(root, sig);
  return sig;
}
function postKeyOf(el) {
  const root = getPostRoot(el);
  if (!root) return null;
  const known = postKeys.get(root);
  if (known) return known;
  const sig = postSignature(root);
  const store = root.getAttribute("data-store-id") || root.querySelector(CONFIG.POST_DATA_STORE_ID)?.getAttribute("data-store-id");
  const labelled = root.getAttribute("aria-labelledby");
  const key = sig || (store ? `s:${store}` : labelled ? `l:${labelled}` : `e:${++postSeq}`);
  postKeys.set(root, key);
  return key;
}
function postLikeOf(root) {
  if (!root || !root.isConnected) return null;
  const cached = postLikeCache.get(root);
  if (cached && cached.isConnected && root.contains(cached)) return cached;
  const list = root.querySelectorAll(CONFIG.POST_LIKE_SELECTOR);
  for (let i = 0; i < list.length; i++) {
    if (isPostLike(list[i])) {
      postLikeCache.set(root, list[i]);
      return list[i];
    }
  }
  return null;
}
const CLOSE_DIALOG_ARIA_RE = /^(關閉|关闭|Close)$/i;
function findHideButton(root) {
  if (!root) return null;
  const cached = hideCache.get(root);
  if (cached && cached.isConnected && root.contains(cached)) return cached;
  const icons = root.querySelectorAll(CONFIG.HIDE_ICON_SELECTOR);
  for (let i = 0; i < icons.length; i++) {
    const host = icons[i].closest(CONFIG.HIDE_HOST_SELECTOR);
    if (host && root.contains(host)) {
      const aria = (host.getAttribute("aria-label") || "").trim();
      if (aria && CLOSE_DIALOG_ARIA_RE.test(aria)) continue;
      hideCache.set(root, host);
      return host;
    }
  }
  return null;
}
function hasOrganicTime(root) {
  const time = root.querySelector(CONFIG.TIME_LINK_SELECTOR);
  if (!time) return false;
  const msg = root.querySelector(CONFIG.STORY_MSG_SELECTOR);
  if (!msg) return true;
  return !!(time.compareDocumentPosition(msg) & Node.DOCUMENT_POSITION_FOLLOWING);
}
function hasIndexedAdRole(root) {
  const list = root.querySelectorAll(CONFIG.AD_ROLE_SELECTOR);
  for (let i = 0; i < list.length; i++) {
    const role = list[i].getAttribute("data-ad-rendering-role") || "";
    if (CONFIG.AD_ROLE_PATTERN.test(role)) return true;
  }
  return false;
}
function hasSponsorChip(root) {
  const meta = root.querySelector(CONFIG.META_ROW_SELECTOR);
  if (!meta) return false;
  if (!meta.querySelector(CONFIG.LABEL_CHIP_SELECTOR)) return false;
  return !!findHideButton(root);
}
const SPONSORED_TEXT_RE = /^(?:贊助|赞助|赞助内容|Sponsored|Publicidad|Sponsorisé|Gesponsert|広告|Patrocinado)$/i;
const SUGGESTED_HEADER_RE = /^(?:為你推薦|为你推荐|Suggested for you|為你推薦的貼文|为你推荐的帖子|推薦給你的內容|你可能也會喜歡|You might also like)$/i;
const SUGGESTED_FOLLOW_RE = /^(?:追蹤|追踪|Follow|加入|Join)$/i;

function isObfuscatedHiddenNode(el) {
  if (!el || el.nodeType !== 1) return false;
  const inline = el.getAttribute("style") || "";
  if (inline && /display\s*:\s*none|font-size\s*:\s*0|opacity\s*:\s*0|top\s*:\s*-\d{3,}|left\s*:\s*-\d{3,}/i.test(inline)) return true;
  const st = window.getComputedStyle(el);
  if (st.display === "none" || st.visibility === "hidden") return true;
  if (parseFloat(st.opacity) === 0) return true;
  const fs = parseFloat(st.fontSize);
  if (!Number.isNaN(fs) && fs === 0) return true;
  if (st.position === "absolute" && (st.top === "-9999px" || st.left === "-9999px" || st.overflow === "hidden")) {
    const r = el.getBoundingClientRect();
    if ((r.width > 0 || r.height > 0) && (r.width <= 1 || r.height <= 1)) return true;
  }
  return false;
}

function extractVisibleText(el, depth = 0) {
  if (!el || depth > 8) return "";
  if (el.nodeType === 3) return el.nodeValue || "";
  if (el.nodeType !== 1) return "";
  if (isObfuscatedHiddenNode(el)) return "";
  // 若有子元素，逐一收集非隱藏子節點文字（破除 FB 拆字干擾 span）
  let out = "";
  const children = el.childNodes;
  for (let i = 0; i < children.length; i++) {
    out += extractVisibleText(children[i], depth + 1);
  }
  return out;
}

function hasVisibleSponsoredLabel(root, organic = false) {
  if (!root || !root.isConnected) return false;
  // 1. 直接檢查 aria-label
  const ariaNodes = root.querySelectorAll('a[aria-label], span[aria-label], div[role="button"][aria-label]');
  for (let i = 0; i < ariaNodes.length && i < 24; i++) {
    const lbl = (ariaNodes[i].getAttribute("aria-label") || "").trim();
    if (lbl && lbl.length <= 24 && SPONSORED_TEXT_RE.test(lbl)) return true;
  }
  // 2. 檢查貼文標頭／Meta 區域中的可視文字（支援 FB 拆字干擾 span 還原）
  const scopes = [];
  const meta = root.querySelector(CONFIG.META_ROW_SELECTOR);
  if (meta) scopes.push(meta);
  const headers = root.querySelectorAll('a[role="link"], a[href], span[dir="auto"], div[role="button"]');
  const limit = Math.min(headers.length, 32);
  for (let i = 0; i < limit; i++) {
    const el = headers[i];
    if (el.closest(CONFIG.STORY_MSG_SELECTOR)) continue;
    if (inCommentScope(el)) continue;
    const raw = (el.textContent || "").trim();
    if (!raw || raw.length > 64) continue;
    if (SPONSORED_TEXT_RE.test(raw)) return true;
    // 有機貼文跳過遞迴 getComputedStyle 掃描，避免對正常貼文造成強制重排風暴
    if (!organic && el.querySelector("span, b")) {
      const visible = extractVisibleText(el).replace(/[\s\u200B-\u200D\uFEFF·•]+/g, "");
      if (visible && visible.length <= 20 && SPONSORED_TEXT_RE.test(visible)) return true;
    }
  }
  if (!organic) {
    for (let i = 0; i < scopes.length; i++) {
      const visible = extractVisibleText(scopes[i]).replace(/[\s\u200B-\u200D\uFEFF·•]+/g, "");
      if (visible && visible.length <= 24 && SPONSORED_TEXT_RE.test(visible)) return true;
    }
  }
  return false;
}

function evalSponsored(root) {
  if (!root || !root.isConnected) return false;
  if (root.querySelector(CONFIG.AD_HARD_SELECTOR)) return true;
  const organic = hasOrganicTime(root);
  if (hasVisibleSponsoredLabel(root, organic)) return true;
  if (!organic) {
    if (hasIndexedAdRole(root)) return true;
    if (hasSponsorChip(root)) return true;
    if (CONFIG.HIDE_UNLABELED && root.querySelector(CONFIG.CLIPPED_LABEL_SELECTOR) && findHideButton(root)) return true;
  }
  return false;
}

function evalSuggested(root) {
  if (!root || !root.isConnected) return false;
  if (root.querySelector(CONFIG.SUGGEST_ITEM_SELECTOR)) return true;
  // 1. 檢查貼文頂部「為你推薦 / Suggested for you」標頭文字
  const headerTexts = root.querySelectorAll('span[dir="auto"], div[dir="auto"]');
  const limit = Math.min(headerTexts.length, 16);
  for (let i = 0; i < limit; i++) {
    const el = headerTexts[i];
    if (el.closest(CONFIG.STORY_MSG_SELECTOR) || inCommentScope(el)) continue;
    const txt = (el.textContent || "").trim();
    if (txt && txt.length <= 28 && SUGGESTED_HEADER_RE.test(txt)) return true;
  }
  // 2. 檢查作者標題欄旁的「追蹤 / 加入」按鈕（僅限標頭區，避免誤殺內文）
  const headerArea = root.querySelector(CONFIG.POST_HEADER_SELECTOR);
  if (headerArea) {
    const headerRow = headerArea.parentElement || headerArea;
    const actionBtns = headerRow.querySelectorAll('div[role="button"], span[role="button"], a[role="link"]');
    for (let i = 0; i < actionBtns.length && i < 8; i++) {
      const txt = (actionBtns[i].textContent || "").trim();
      if (txt && txt.length <= 12 && SUGGESTED_FOLLOW_RE.test(txt)) return true;
    }
  }
  return false;
}

function adInfo(root) {
  const t = performance.now();
  let info = adCache.get(root);
  if (!info) {
    info = { first: t, t: -1e9, v: false, checks: 0, cc: -1 };
    adCache.set(root, info);
  }
  const cc = root.childElementCount;
  const settled = info.checks >= 2 && t - info.first >= CONFIG.AD_SETTLE_MS && info.cc === cc;
  const ttl = settled ? CONFIG.AD_STABLE_CACHE_TTL : CONFIG.AD_CACHE_TTL;
  if (!info.v && t - info.t >= ttl) {
    info.v = evalSponsored(root);
    info.t = t;
    info.checks++;
    info.cc = cc;
  }
  return info;
}

function suggestedInfo(root) {
  const t = performance.now();
  let info = suggestedCache.get(root);
  if (!info) {
    info = { first: t, t: -1e9, v: false, checks: 0, cc: -1 };
    suggestedCache.set(root, info);
  }
  const cc = root.childElementCount;
  const settled = info.checks >= 2 && t - info.first >= CONFIG.AD_SETTLE_MS && info.cc === cc;
  const ttl = settled ? CONFIG.AD_STABLE_CACHE_TTL : CONFIG.AD_CACHE_TTL;
  if (!info.v && t - info.t >= ttl) {
    info.v = evalSuggested(root);
    info.t = t;
    info.checks++;
    info.cc = cc;
  }
  return info;
}

function isAdRoot(root) {
  if (!root) return false;
  return adInfo(root).v;
}

function isSuggestedRoot(root) {
  if (!root) return false;
  return suggestedInfo(root).v;
}
function isOrganicReady(root) {
  if (!root || !root.isConnected) return false;
  const info = adInfo(root);
  if (info.v) return false;
  if (performance.now() - info.first < CONFIG.AD_SETTLE_MS) return false;
  if (!root.querySelector(CONFIG.POST_HEADER_SELECTOR) && !findHideButton(root)) return false;
  return true;
}
function isHashtagLink(el) {
  if (!el || el.nodeType !== 1) return false;
  if (el.tagName !== "A" && el.getAttribute("role") !== "link") return false;
  const txt = (el.textContent || "").trim();
  return txt.length > 0 && txt.charAt(0) === "#";
}
function safeClick(el) {
  if (el && el.isConnected) el.click();
}
function markScroll(e) {
  state.scrollT = performance.now();
  state.scrolling = true;
  const target = e ? e.target : null;
  if (!target || target === document || target === document.documentElement || target === document.body) {
    pageScroll.x = window.scrollX;
    pageScroll.y = window.scrollY;
    return;
  }
  if (target.nodeType !== 1) return;
  let rec = scrollOffsets.get(target);
  if (!rec) {
    rec = { x: 0, y: 0 };
    scrollOffsets.set(target, rec);
  }
  rec.x = target.scrollLeft;
  rec.y = target.scrollTop;
}
function markScrollEnd(e) {
  markScroll(e);
  state.scrolling = false;
  pump(false);
}
function isScrolling(t) {
  return state.scrolling && t - state.scrollT < CONFIG.SCROLL_GATE_MS;
}
function containerOf(el) {
  if (containers.has(el)) return containers.get(el);
  const c = state.buttons.columns ? el.closest(CONFIG.FLEX_ITEM_SELECTOR) : null;
  containers.set(el, c);
  return c;
}
function storeRect(el, b, t) {
  let r = rects.get(el);
  if (!r) {
    r = { left: 0, top: 0, w: 0, h: 0, px: 0, py: 0, cx: 0, cy: 0, ts: -1, req: 0 };
    rects.set(el, r);
  }
  const cont = containerOf(el);
  const s = cont ? scrollOffsets.get(cont) : null;
  r.left = b.left;
  r.top = b.top;
  r.w = b.width;
  r.h = b.height;
  r.px = pageScroll.x;
  r.py = pageScroll.y;
  r.cx = s ? s.x : 0;
  r.cy = s ? s.y : 0;
  r.ts = t;
}
function requestRect(el, t) {
  const io = resources.observers.interactive;
  if (!io || !el.isConnected) return;
  const r = rects.get(el);
  if (r && t - r.req < CONFIG.RECT_REQUEST_MS) return;
  io.unobserve(el);
  io.observe(el);
  if (r) {
    r.req = t;
    return;
  }
  rects.set(el, { left: 0, top: 0, w: 0, h: 0, px: 0, py: 0, cx: 0, cy: 0, ts: -1, req: t });
}
function pointerDistanceSq(el, x, y, t) {
  const r = rects.get(el);
  if (!r || r.ts < 0) {
    requestRect(el, t);
    return Infinity;
  }
  if (t - r.ts > CONFIG.RECT_REFRESH_MS) requestRect(el, t);
  if (r.w <= 0 || r.h <= 0) return Infinity;
  let dx = pageScroll.x - r.px;
  let dy = pageScroll.y - r.py;
  const cont = containerOf(el);
  if (cont) {
    const s = scrollOffsets.get(cont);
    if (s) {
      dx += s.x - r.cx;
      dy += s.y - r.cy;
    }
  }
  const left = r.left - dx;
  const top = r.top - dy;
  const ox = Math.max(left - x, 0, x - (left + r.w));
  const oy = Math.max(top - y, 0, y - (top + r.h));
  return ox * ox + oy * oy;
}
function occupiedByControl(target) {
  let node = target;
  let level = 0;
  while (node && node.nodeType === 1 && level <= 2) {
    if (node.matches(CONTROL_GUARD)) return true;
    node = node.parentElement;
    level++;
  }
  return false;
}
