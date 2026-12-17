// ==UserScript==
// @name               Facebook All-in-One Cleaner & Enhancer | Ad-Free, Multi-Column, All Comments & Reels
// @name:en            Facebook All-in-One Cleaner & Enhancer | Ad-Free, Multi-Column, All Comments & Reels
// @name:zh-CN         Facebook 全能净化与多栏增强器｜去广告・全部评论・防自动刷新・Reels 净化・去登录墙
// @name:zh            Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-Hant       Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-HK         Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-TW         Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @namespace          https://github.com/koeissr/fb-feed-enhancer
// @version            3.0.2
// @description        All-in-one Facebook userscript with 10+ upgrades: multi-column scroll fix, hover-to-open native media viewer with centered toolbar (zoom, rotate, slideshow, one-click photo/video download, Reels auto-open comments), block tab auto-refresh, All/Newest comments, media suite (seek bar/speed/PiP/no-loop), UI cleaner, guest login-wall bypass, link sanitizer & Ad/Meta AI/keyword filter. Local-only (download connects only to fbcdn/facebook). Based on Dxzy's Worker's Wisdom DX (MIT).
// @description:en     All-in-one Facebook userscript with 10+ upgrades: multi-column scroll fix, hover-to-open native media viewer with centered toolbar (zoom, rotate, slideshow, one-click photo/video download, Reels auto-open comments), block tab auto-refresh, All/Newest comments, media suite (seek bar/speed/PiP/no-loop), UI cleaner, guest login-wall bypass, link sanitizer & Ad/Meta AI/keyword filter. Local-only (download connects only to fbcdn/facebook). Based on Dxzy's Worker's Wisdom DX (MIT).
// @description:zh-CN  1 个本地脚本整合 10+ 项 FB 核心增强：多栏排版防回滚、贴文/评论图影悬停自动进入官方媒体页并挂载顶部操控列（滚轮缩放/旋转/自动轮播/一键下载图影/Reels 自动展开评论）、防切标签页自动刷新、默认切换全部/最新评论、完整视频强化（可点进度条/倍速/PiP/防重播）、界面净化、去登录墙、外链净化与广告/Meta AI/关键词黑名单。下载仅直连 fbcdn/facebook，零第三方外传。改编自 Worker's Wisdom DX (MIT)。
// @description:zh     1 支本地腳本整合 10+ 項 FB 核心增強：多欄排版防回捲、貼文/留言圖影懸停自動進入官方媒體頁並掛載頂部操控列（滾輪縮放/旋轉/自動輪播/一鍵下載圖影/Reels 自動展留言）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（可點進度條/倍速/PiP/防重播）、介面淨化、去登入牆、外連淨化與廣告/Meta AI/關鍵字黑名單。下載僅直連 fbcdn/facebook，零第三方外傳。改編自 Worker's Wisdom DX (MIT)。
// @description:zh-Hant 1 支本地腳本整合 10+ 項 FB 核心增強：多欄排版防回捲、貼文/留言圖影懸停自動進入官方媒體頁並掛載頂部操控列（滾輪縮放/旋轉/自動輪播/一鍵下載圖影/Reels 自動展留言）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（可點進度條/倍速/PiP/防重播）、介面淨化、去登入牆、外連淨化與廣告/Meta AI/關鍵字黑名單。下載僅直連 fbcdn/facebook，零第三方外傳。改編自 Worker's Wisdom DX (MIT)。
// @description:zh-HK  1 支本地腳本整合 10+ 項 FB 核心增強：多欄排版防回捲、貼文/留言圖影懸停自動進入官方媒體頁並掛載頂部操控列（滾輪縮放/旋轉/自動輪播/一鍵下載圖影/Reels 自動展留言）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（可點進度條/倍速/PiP/防重播）、介面淨化、去登入牆、外連淨化與廣告/Meta AI/關鍵字黑名單。下載僅直連 fbcdn/facebook，零第三方外傳。改編自 Worker's Wisdom DX (MIT)。
// @description:zh-TW  1 支本地腳本整合 10+ 項 FB 核心增強：多欄排版防回捲、貼文/留言圖影懸停自動進入官方媒體頁並掛載頂部操控列（滾輪縮放/旋轉/自動輪播/一鍵下載圖影/Reels 自動展留言）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（可點進度條/倍速/PiP/防重播）、介面淨化、去登入牆、外連淨化與廣告/Meta AI/關鍵字黑名單。下載僅直連 fbcdn/facebook，零第三方外傳。改編自 Worker's Wisdom DX (MIT)。
// @author             koeissr (based on Dxzy)
// @icon               https://www.google.com/s2/favicons?sz=64&domain=facebook.com
// @match              https://www.facebook.com/*
// @match              https://web.facebook.com/*
// @grant              GM_setValue
// @grant              GM_getValue
// @grant              GM_download
// @grant              GM_xmlhttpRequest
// @grant              unsafeWindow
// @connect            fbcdn.net
// @connect            facebook.com
// @run-at             document-start
// @license            MIT
// @homepageURL        https://github.com/koeissr/fb-feed-enhancer
// @supportURL         https://github.com/koeissr/fb-feed-enhancer/issues
// @downloadURL        https://raw.githubusercontent.com/koeissr/fb-feed-enhancer/main/fb-feed-enhancer.user.js
// @updateURL          https://raw.githubusercontent.com/koeissr/fb-feed-enhancer/main/fb-feed-enhancer.user.js
// ==/UserScript==
(function () {
  "use strict";

  /* === MODULE: src/core/config.js === */
const CONFIG = {
  EXCLUDED_PATHS: [
    /^\/messages(?:\/|$)/i,
    /^\/login(?:\/|\.php|$)/i,
    /^\/checkpoint(?:\/|$)/i,
    /^\/settings(?:\/|$)/i,
    /^\/recover(?:\/|$)/i,
    /^\/two_step_verification(?:\/|$)/i,
    /^\/help(?:\/|$)/i,
    /^\/privacy(?:\/|$)/i,
    /^\/policies(?:\/|$)/i,
    /^\/adsmanager(?:\/|$)/i,
    /^\/business(?:\/|$)/i,
    /^\/dialog(?:\/|$)/i,
    /^\/sharer(?:\/|\.php|$)/i,
  ],
  AUTO_EXPAND_SELECTOR: ".x1qjc9v5.x71s49j.x1a2a7pz .xeuugli.xbelrpt",
  SEE_MORE_SELECTOR: 'div[role="button"].x1i10hfl.xzsf02u.x1sur9pj,.x126k92a div[role="button"].x1i10hfl.xzsf02u,[data-ad-rendering-role="story_message"] div[role="button"],[data-ad-rendering-role="story_message"] span[role="button"]',
  COMMENT_ACTION_SELECTOR: 'div[role="button"].x1i10hfl.x6s0dn4.xi81zsa.x1q0g3np.x1iyjqo2.xs83m0k.x1icxu4v',
  REPLY_CHEVRON_SELECTOR: 'svg path[d^="M6.94 10.354"]',
  POST_LIKE_SELECTOR: ".x5ve5x3 > .x9f619",
  COMMENT_LIKE_SELECTOR: '.x1rg5ohu .x5ve5x3[role="button"]',
  POST_LIKE_ICON_SELECTOR: 'i[data-visualcompletion="css-img"]',
  POST_DATA_STORE_ID: "[data-store-id]",
  POST_ARTICLE_SELECTOR: 'div[role="article"]',
  POST_CARD_SELECTOR: "[aria-posinset]",
  POST_VIRTUAL_SELECTOR: "[data-virtualized]",
  POST_HEADER_SELECTOR: '[data-ad-rendering-role="profile_name"],h2,h3',
  AUTHOR_LINK_SELECTOR: '[data-ad-rendering-role="profile_name"] a[href],h2 a[role="link"],h3 a[role="link"]',
  PERMALINK_SELECTOR: 'a[href*="#?"]',
  META_ROW_SELECTOR: ".x6s0dn4.x17zd0t2.x78zum5.x1q0g3np.x1a02dak",
  LABEL_CHIP_SELECTOR: 'div[role="button"].x1i10hfl.x1heor9g.xkrqix3.x1sur9pj',
  FLEX_ITEM_SELECTOR: ".x6o7n8i.x1unhpq9.x1hc1fzr>div>div>*,.x1xwk8fm.x193iq5w>div",
  AD_HARD_SELECTOR: 'a[href*="/ads/about"],a[href*="utm_medium=paid"],a[href*="utm_medium%3Dpaid"]',
  AD_ROLE_SELECTOR: '[data-ad-rendering-role^="image-"],[data-ad-rendering-role^="title-"],[data-ad-rendering-role^="cta-"]',
  AD_ROLE_PATTERN: /^(image|title|cta)-\d+$/,
  SUGGEST_ITEM_SELECTOR: '.x1120s5i.xyamay9 [role="listitem"]',
  TIME_LINK_SELECTOR: 'a[aria-describedby][target="_blank"],a[aria-labelledby][target="_blank"]',
  CLIPPED_LABEL_SELECTOR: 'a[style*="margin-right: -"],a[style*="margin-right:-"]',
  STORY_MSG_SELECTOR: '[data-ad-rendering-role="story_message"],[data-ad-comet-preview="message"],[data-ad-preview="message"]',
  HIDE_UNLABELED: true,
  HIDE_ICON_SELECTOR: 'svg path[d^="M15.543 3.043"]',
  HIDE_HOST_SELECTOR: 'a[role="link"],div[role="button"]',
  LIKED_POST_CLASS: "xq8hly8",
  UNLIKED_ICON_CLASS: "x1d69dk1",
  CYCLE_MS: 4000,
  AD_CACHE_TTL: 700,
  AD_STABLE_CACHE_TTL: 15000,
  AD_SETTLE_MS: 1500,
  ROOT_CACHE_TTL: 3000,
  ROOT_FALLBACK_LEVELS: 12,
  ROOT_CLIMB_LEVELS: 6,
  SEE_SCOPE_LEVELS: 10,
  EXPAND_BATCH: 6,
  COMMENT_EXPAND_COOLDOWN: 1500,
  MORE_COMMENT_COOLDOWN: 1200,
  MORE_COMMENT_MAX: 60,
  LIKE_COOLDOWN: 1000,
  PUMP_MIN_INTERVAL_MS: 120,
  SCROLL_GATE_MS: 120,
  UNLIKE_SETTLE_MS: 160,
  PRUNE_INTERVAL_MS: 2000,
  CACHE_TTL_MS: 600,
  SEMANTIC_CACHE_TTL_MS: 1200,
  DIALOG_CACHE_TTL_MS: 150,
  MEDIA_PRIMARY_CACHE_TTL_MS: 80,
  POINTER_MOVE_THROTTLE_MS: 50,
  FULL_SEED_COOLDOWN_MS: 3000,
  DRAIN_BUDGET_MS: 8,
  SCAN_TTL_MS: 500,
  DEFAULT_VOLUME: 0.2,
  DEFAULT_MAX_HEIGHT: 80,
  DEFAULT_HOVER_PAD: 20,
  HOVER_PAD_STEP: 20,
  HOVER_PAD_MAX: 200,
  HOVER_PAD_NEAR: 40,
  HOVER_PAD_MID: 100,
  HOVER_CANDIDATE_LIMIT: 24,
  RECT_REFRESH_MS: 250,
  RECT_REQUEST_MS: 200,
  HEIGHT_STEP: 10,
  HEIGHT_MIN: 10,
  HEIGHT_MAX: 300,
  COLUMN_COUNT: 4,
  COLUMN_GAP: 15,
  MAX_ID_CACHE: 500,
  MAX_PENDING_ROOTS: 600,
  MAX_POST_ROOTS: 400,
  MAX_UNLIKE_PENDING: 40,
  DRAIN_CHUNK: 80,
  UNLIKE_BATCH_SIZE: 20,
};
const INTERACTIVE_SELECTOR = `${CONFIG.POST_LIKE_SELECTOR},${CONFIG.COMMENT_LIKE_SELECTOR},${CONFIG.SEE_MORE_SELECTOR},${CONFIG.AUTO_EXPAND_SELECTOR},${CONFIG.COMMENT_ACTION_SELECTOR}`;
const LIKE_SELECTOR = `${CONFIG.POST_LIKE_SELECTOR},${CONFIG.COMMENT_LIKE_SELECTOR}`;
const SCAN_WITH_VIDEO = `${INTERACTIVE_SELECTOR},video`;
const CONTROL_GUARD = 'a,button,input,textarea,select,[role="button"],[role="link"],[contenteditable="true"]';
const CAT_POST_LIKE = 1;
const CAT_SEE = 2;
const CAT_AUTO = 4;
const CAT_COMMENT_LIKE = 8;
const CAT_POST_ROOT = 16;
const CAT_REPLY = 32;
const CAT_MORE = 64;
const HAS_IO = typeof IntersectionObserver === "function";
const HAS_SCROLL_END = "onscrollend" in window;

  /* === MODULE: src/core/state.js === */
  function migrateLegacySettings() {
    const legacyVolume = GM_getValue("DEFAULT_VOLUME", null);
    if (legacyVolume !== null && GM_getValue("volume", null) === null) GM_setValue("volume", legacyVolume);
    const legacyColumns = GM_getValue("COLUMN_COUNT", null);
    if (legacyColumns !== null && GM_getValue("columnCount", null) === null) GM_setValue("columnCount", legacyColumns);
    const legacyPad = GM_getValue("hoverPad", null);
    if (legacyPad !== null) {
      let pad = Math.round(legacyPad / CONFIG.HOVER_PAD_STEP) * CONFIG.HOVER_PAD_STEP;
      if (legacyPad > 0 && pad === 0) pad = CONFIG.HOVER_PAD_STEP;
      pad = Math.max(0, Math.min(CONFIG.HOVER_PAD_MAX, pad));
      if (pad !== legacyPad) GM_setValue("hoverPad", pad);
    }
    const legacyHeight = GM_getValue("maxHeight", null);
    if (legacyHeight !== null) {
      const clamped = Math.max(CONFIG.HEIGHT_MIN, Math.min(CONFIG.HEIGHT_MAX, legacyHeight));
      if (clamped !== legacyHeight) GM_setValue("maxHeight", clamped);
    }
  }
  migrateLegacySettings();
  const pageWindow = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
  const state = {
    buttons: {
      sidebar: GM_getValue("sidebarEnabled", true),
      like: GM_getValue("likeEnabled", false),
      autoLikePost: GM_getValue("autoLikePostEnabled", false),
      postExpand: GM_getValue("postExpandEnabled", false),
      adHide: GM_getValue("adHideEnabled", false),
      hideSuggested: GM_getValue("hideSuggestedEnabled", false),
      otherExpand: GM_getValue("otherExpandEnabled", false),
      preventRefresh: GM_getValue("preventRefreshEnabled", true),
      allComments: GM_getValue("allCommentsEnabled", true),
      volume: GM_getValue("volumeEnabled", false),
      speed: GM_getValue("speedEnabled", false),
      videoHotkeys: GM_getValue("videoHotkeysEnabled", true),
      videoSeekBar: GM_getValue("videoSeekBarEnabled", true),
      imageLightbox: GM_getValue("imageLightboxEnabled", true),
      reelsAutoOpenComments: GM_getValue("reelsAutoOpenCommentsEnabled", true),
      mediaCenterToast: GM_getValue("mediaCenterToastEnabled", true),
      reelPauseOnEnd: GM_getValue("reelPauseOnEndEnabled", false),
      columns: GM_getValue("columnsEnabled", false),
      height: GM_getValue("heightEnabled", false),
      hoverPad: GM_getValue("hoverPadEnabled", true),
      reelsTitleHide: GM_getValue("reelsTitleHideEnabled", true),
      expandVirtualBuffer: GM_getValue("expandVirtualBufferEnabled", true),
      cleanRightRail: GM_getValue("cleanRightRailEnabled", false),
      cleanMarketplaceTab: GM_getValue("cleanMarketplaceTabEnabled", false),
      cleanLeftFooter: GM_getValue("cleanLeftFooterEnabled", true),
      hideStoriesReels: GM_getValue("hideStoriesReelsEnabled", false),
      removeLoginWall: GM_getValue("removeLoginWallEnabled", true),
      sanitizeLinks: GM_getValue("sanitizeLinksEnabled", true),
      hideMetaAI: GM_getValue("hideMetaAIEnabled", false),
      hidePYMK: GM_getValue("hidePYMKEnabled", false),
      keywordFilter: GM_getValue("keywordFilterEnabled", false),
    },
    settings: {
      volume: GM_getValue("volume", CONFIG.DEFAULT_VOLUME),
      playbackRate: GM_getValue("playbackRate", 1.0),
      columns: GM_getValue("columnCount", CONFIG.COLUMN_COUNT),
      maxHeight: GM_getValue("maxHeight", CONFIG.DEFAULT_MAX_HEIGHT),
      hoverPad: GM_getValue("hoverPad", CONFIG.DEFAULT_HOVER_PAD),
      commentSortMode: GM_getValue("commentSortMode", "all"),
      imageLightboxMode: GM_getValue("imageLightboxMode", "hover"),
      imageLightboxDelay: GM_getValue("imageLightboxDelay", 800),
      lightboxVideoLoop: GM_getValue("lightboxVideoLoop", false),
      lightboxPhotoAutoSec: GM_getValue("lightboxPhotoAutoSec", 2),
      keywordBlacklist: GM_getValue("keywordBlacklist", ""),
    },
    initialized: false,
    isActivePage: false,
    lastHref: "",
    lastPath: "",
    panelCreated: false,
    styleInjected: false,
    likeReadyAt: 0,
    pendingLike: null,
    lastPumpTime: 0,
    lastHeavyFilterTime: -1e9,
    lastPruneTime: 0,
    lastFullSeedTime: -1e9,
    adPrimed: false,
    scrollT: -1e9,
    scrolling: false,
    fullSeedPending: false,
  };
  const resources = {
    styleTag: null,
    uiStyleTag: null,
    cleanerStyleTag: null,
    observers: { dom: null, interactive: null, nav: null },
    historyHooks: [],
    eventHandlers: [],
    cycleTimer: 0,
    panel: null,
    activeDrawer: null,
    drawerContainers: {},
    drawerTriggers: {},
    settingsModal: null,
    settingsBtn: null,
    padBtn: null,
    padLabel: null,
    colLabel: null,
    heightLabel: null,
    volLabel: null,
    speedLabel: null,
    lightboxLabel: null,
    likeBtn: null,
    expandBtn: null,
  };
  const domCache = {
    seeMore: { els: null, t: 0 },
    seeMoreSemantic: { els: null, t: 0 },
    autoExpand: { els: null, t: 0 },
    commentAction: { els: null, t: 0 },
    likeAll: { els: null, t: 0 },
  };
  const autoClickedLikeIds = new Set();
  const userUnlikedIds = new Set();
  const recentlyClicked = new WeakSet();
  const expandedSeeMore = new WeakSet();
  const replyExpanded = new WeakSet();
  const moreClicks = new WeakMap();
  const commentExpandAt = new WeakMap();
  let rootedEls = new WeakSet();
  const seeScopeCache = new WeakMap();
  const rootCache = new WeakMap();
  const postSigCache = new WeakMap();
  const pendingRoots = new Set();
  const pendingUnlike = new Map();
  const observedInteractives = new Set();
  const postRoots = new Set();
  const visiblePosts = new Set();
  const categories = new WeakMap();
  const postLikeCache = new WeakMap();
  const hideCache = new WeakMap();
  const visibleLikes = new Set();
  const visiblePostLikes = new Set();
  const visibleSeeMore = new Set();
  const visibleAutoExpand = new Set();
  const visibleReplies = new Set();
  const visibleMore = new Set();
  const scrollOffsets = new WeakMap();
  const scanCache = new WeakMap();
  const postKeys = new WeakMap();
  const adCache = new WeakMap();
  const pageScroll = { x: 0, y: 0 };
  const seeAttempts = new WeakMap();
  const suggestedCache = new WeakMap();
  let rects = new WeakMap();
  let containers = new WeakMap();
  let postSeq = 0;
  function trimSet(set, max) {
    if (set.size <= max) return;
    let excess = set.size - max;
    for (const value of set.values()) {
      set.delete(value);
      if (--excess <= 0) break;
    }
  }
  function trimMap(map, max) {
    if (map.size <= max) return;
    let excess = map.size - max;
    for (const key of map.keys()) {
      map.delete(key);
      if (--excess <= 0) break;
    }
  }

  function registerEventListener(element, type, handler, options = undefined) {
    element?.addEventListener?.(type, handler, options);
    resources.eventHandlers.push({ element, type, handler, options });
  }

  /* === MODULE: src/core/dom_utils.js === */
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

  /* === MODULE: src/modules/scroll_recovery.js === */
  let ioHookInstalled = false;
  let internalIOCreating = false;
  let lastRecoveryScrollY = 0;
  let lastWakeAt = -1e9;
  let wakeTimer = 0;

  function parseVerticalMarginPx(rootMargin) {
    if (!rootMargin || typeof rootMargin !== "string") return 0;
    const parts = rootMargin.trim().split(/\s+/);
    const first = parts.length > 0 ? parts[0] : "";
    if (!first) return 0;
    const match = /^(-?\d+(?:\.\d+)?)px$/i.exec(first);
    return match ? parseFloat(match[1]) : 0;
  }

  function installVirtualBufferHook() {
    if (ioHookInstalled || !state.buttons.expandVirtualBuffer) return;
    const targetWin = pageWindow || window;
    const NativeIO = targetWin.IntersectionObserver;
    if (typeof NativeIO !== "function") return;
    ioHookInstalled = true;

    const BUFFER_PX = 1800;
    const WrappedIO = function (callback, options) {
      if (!internalIOCreating && state.buttons.expandVirtualBuffer && state.buttons.columns && (!options || !options.root)) {
        const nextOpts = options ? Object.assign({}, options) : {};
        const curVertical = parseVerticalMarginPx(nextOpts.rootMargin);
        if (curVertical < BUFFER_PX) {
          nextOpts.rootMargin = `${BUFFER_PX}px 0px ${BUFFER_PX}px 0px`;
        }
        return new NativeIO(callback, nextOpts);
      }
      return new NativeIO(callback, options);
    };
    WrappedIO.prototype = NativeIO.prototype;
    try {
      Object.defineProperty(WrappedIO, "__ffeWrapped", { value: true });
      targetWin.IntersectionObserver = WrappedIO;
      if (window !== targetWin) window.IntersectionObserver = WrappedIO;
    } catch {}
  }

  function hasBlankVirtualizedCardInViewport() {
    if (!state.isActivePage || !state.buttons.columns || !document.body) return false;
    const items = document.querySelectorAll(CONFIG.FLEX_ITEM_SELECTOR);
    const vh = window.innerHeight || 900;
    for (let i = 0; i < items.length; i++) {
      const el = items[i];
      if (!el.isConnected || el.hasAttribute("data-ffe-filtered")) continue;
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= vh) continue;
      // 位於視口內但內容為空且無媒體（疑似被 FB 虛擬化卸載未重繪）
      const txtLen = (el.textContent || "").trim().length;
      if (txtLen === 0 && !el.querySelector("img, video, svg")) {
        return true;
      }
    }
    // 同步偵測動態牆頂部殘留的虛擬化空白 Spacer（大塊高度無內容）
    const spacers = document.querySelectorAll('[data-virtualized], [role="feed"] > div');
    for (let i = 0; i < spacers.length; i++) {
      const sp = spacers[i];
      if (!sp.isConnected || sp.hasAttribute("data-ffe-filtered")) continue;
      const r = sp.getBoundingClientRect();
      if (r.height < 180 || r.bottom <= 0 || r.top >= vh) continue;
      const txtLen = (sp.textContent || "").trim().length;
      if (txtLen === 0 && !sp.querySelector("img, video, svg")) {
        return true;
      }
    }
    return false;
  }

  function wakeVirtualizedFeed() {
    if (!state.isActivePage || !state.buttons.columns || isDocumentTrulyHidden()) return false;
    const now = performance.now();
    if (now - lastWakeAt < 650) return false;
    if (!hasBlankVirtualizedCardInViewport()) return false;
    lastWakeAt = now;
    try {
      window.dispatchEvent(new Event("resize"));
      // 執行 1px 無感真實位移回彈，強制觸發原生 IntersectionObserver 與 React 虛擬化重新掛載
      const prevY = window.scrollY;
      const nudge = prevY > 2 ? -1 : 1;
      window.scrollBy(0, nudge);
      requestAnimationFrame(() => {
        try {
          window.scrollBy(0, -nudge);
          window.dispatchEvent(new Event("scroll"));
        } catch {}
      });
    } catch {}
    return true;
  }

  function clearScrollRecoveryTimer() {
    if (wakeTimer) {
      clearTimeout(wakeTimer);
      wakeTimer = 0;
    }
  }

  function handleScrollUpRecovery() {
    if (!state.isActivePage || !state.buttons.columns) return;
    const curY = window.scrollY;
    const isScrollingUp = curY < lastRecoveryScrollY - 120;
    lastRecoveryScrollY = curY;
    if (!isScrollingUp) return;
    if (wakeTimer) clearTimeout(wakeTimer);
    wakeTimer = setTimeout(() => {
      wakeTimer = 0;
      wakeVirtualizedFeed();
    }, 260);
  }

  /* === MODULE: src/modules/ui_cleaner.js === */
  function generateCleanerCSS() {
    const rules = [];
    // 非破壞式內容過濾隱藏規則（保護 FB 虛擬捲動結構）
    rules.push('[data-ffe-filtered="1"]{display:none !important}');
    // 官方媒體頁（Photo / Video / Reel）關閉自動展開右側留言欄時之非破壞式隱藏
    rules.push('[data-ffe-media-comments-hidden="1"]{display:none !important}');
    // Reels 播放時自動隱藏底部標題與文字遮罩（滑鼠懸停底部或暫停時恢復；不設 pointer-events:none 以確保 :hover 可恢復）
    rules.push(
      '[data-ffe-reel-playing="1"] [data-ffe-reel-overlay="1"]{opacity:0 !important;transition:opacity .25s ease !important}',
      '[data-ffe-reel-playing="1"] [data-ffe-reel-overlay="1"]:hover{opacity:1 !important}'
    );
    // 隱藏右側欄（贊助廣告、聯絡人、群聊）
    if (state.buttons.cleanRightRail) {
      rules.push(
        'div[role="complementary"]{display:none !important}'
      );
    }
    // 隱藏頂部導覽列「商店 / Marketplace」頁籤
    if (state.buttons.cleanMarketplaceTab) {
      rules.push(
        'div[role="banner"] a[href*="/marketplace"]{display:none !important}',
        'div[role="navigation"] a[href*="/marketplace"][aria-label]{display:none !important}'
      );
    }
    // 隱藏左側欄頁尾服務條款與隱私權資訊
    if (state.buttons.cleanLeftFooter) {
      rules.push(
        'div[role="navigation"] footer, footer[role="contentinfo"]{display:none !important}'
      );
    }
    // 隱藏首頁限時動態與 Reels 推薦區塊
    if (state.buttons.hideStoriesReels) {
      rules.push(
        'div[aria-label="限時動態"],div[aria-label="Stories"],div[aria-label="快拍"]{display:none !important}',
        '[data-ffe-stories-reels="1"]{display:none !important}'
      );
    }
    return rules.join("\n");
  }

  function initCleanerStyleTag() {
    if (resources.cleanerStyleTag && resources.cleanerStyleTag.isConnected) return;
    const style = document.createElement("style");
    style.id = "fb-feed-enhancer-cleaner";
    style.textContent = "";
    (document.head || document.documentElement).appendChild(style);
    resources.cleanerStyleTag = style;
  }

  function applyCleanerCSS() {
    initCleanerStyleTag();
    const css = generateCleanerCSS();
    if (resources.cleanerStyleTag.textContent !== css) {
      resources.cleanerStyleTag.textContent = css;
    }
    markStoriesReelsBlocks();
  }

  const STORIES_REELS_HEADING_RE = /^(Reels 與短片|連續短片|Reels and short videos|Reels|限時動態|Stories)$/i;
  function markStoriesReelsBlocks() {
    if (!document.body) return;
    const prevMarked = document.querySelectorAll('[data-ffe-stories-reels="1"]');
    if (!state.buttons.hideStoriesReels) {
      for (let i = 0; i < prevMarked.length; i++) {
        prevMarked[i].removeAttribute("data-ffe-stories-reels");
      }
      return;
    }
    const headings = document.querySelectorAll('div[role="main"] h3, div[role="main"] h4');
    for (let i = 0; i < headings.length; i++) {
      const el = headings[i];
      const txt = (el.textContent || "").trim();
      if (!txt || txt.length > 32 || !STORIES_REELS_HEADING_RE.test(txt)) continue;
      const container = el.closest('[aria-posinset]') || el.closest('div[role="region"]');
      if (container && !container.closest('[role="dialog"]')) {
        container.setAttribute("data-ffe-stories-reels", "1");
        if (typeof silenceBlockedVideosIn === "function") silenceBlockedVideosIn(container);
      }
    }
  }

  /* === MODULE: src/modules/login_wall.js === */
  const LOGIN_WALL_TEXT_RE = /(登入 Facebook|登录 Facebook|Log in to Facebook|建立新帳號|新建帐户|Create new account|查看 Facebook 上的更多內容|See more on Facebook)/i;

  function isGuestMode() {
    if (!document.body) return false;
    if (document.querySelector('div[role="banner"] a[href*="/me"], div[role="banner"] [aria-label*="帳號"], div[role="banner"] [aria-label*="Account"], div[role="banner"] [aria-label*="你的個人檔案"], div[role="banner"] [aria-label*="Your profile"]')) {
      return false;
    }
    return !!document.querySelector('form[action*="login"], input[name="email"][type="text"], a[href*="/login/"]');
  }

  function isSafeOverlayContainer(node) {
    if (!node || node.nodeType !== 1) return false;
    if (node === document.body || node === document.documentElement) return false;
    if (node.id === "ffe-settings-modal" || node === resources.panel) return false;
    if (node.id && node.id.startsWith("mount_")) return false;
    if (node.querySelector('div[role="main"], div[role="banner"], video, #ffe-settings-modal, .ww-rail')) return false;
    return true;
  }

  function isFullViewportBackdrop(node) {
    if (!isSafeOverlayContainer(node)) return false;
    let cs;
    try {
      cs = window.getComputedStyle(node);
    } catch {
      return false;
    }
    if (!cs || cs.display === "none") return false;
    const rect = node.getBoundingClientRect();
    return rect.width >= window.innerWidth * 0.85 && rect.height >= window.innerHeight * 0.85;
  }

  function hideLoginNode(node) {
    if (!node || node.getAttribute("data-ffe-filtered") === "1") return 0;
    node.setAttribute("data-ffe-filtered", "1");
    node.setAttribute("data-ffe-login-wall", "1");
    return 1;
  }

  function applyLoginWallRemoval() {
    if (!state.buttons.removeLoginWall || !document.body) return 0;
    if (!isGuestMode()) return 0;
    let removedCount = 0;
    let foundLoginWall = false;

    // 1. 偵測登入彈窗與註冊橫幅，並向上追溯隱藏專屬外層白霧與透明 Portal 遮罩（含 position: static 全螢幕外殼）
    const dialogs = document.querySelectorAll('[role="dialog"], [data-nosnippet], #login_popup_cta_form');
    for (let i = 0; i < dialogs.length; i++) {
      const el = dialogs[i];
      if (!el.isConnected || el.id === "ffe-settings-modal") continue;
      if (!isSafeOverlayContainer(el)) continue;
      const hasLoginForm = !!el.querySelector('input[name="email"], input[name="pass"], a[href*="/login"], a[href*="/r.php"]');
      const txt = (el.textContent || "").slice(0, 300);
      if (!hasLoginForm && !LOGIN_WALL_TEXT_RE.test(txt)) continue;

      foundLoginWall = true;
      let hideTarget = el;
      let cur = el;
      for (let depth = 0; depth < 12; depth++) {
        const parent = cur.parentElement;
        if (!parent || !isSafeOverlayContainer(parent)) break;
        // 同步隱藏同層的無文字全螢幕遮罩兄弟節點
        const siblings = parent.children;
        for (let s = 0; s < siblings.length; s++) {
          const sib = siblings[s];
          if (sib === cur) continue;
          if ((sib.textContent || "").trim().length === 0 && isFullViewportBackdrop(sib)) {
            removedCount += hideLoginNode(sib);
          }
        }
        if (isFullViewportBackdrop(parent)) {
          hideTarget = parent;
        }
        cur = parent;
      }
      removedCount += hideLoginNode(hideTarget);
      if (hideTarget !== el) {
        removedCount += hideLoginNode(el);
      }
    }

    // 2. 解除底層主容器可能被附加的 aria-hidden / inert 互動鎖定
    if (foundLoginWall || document.querySelector('[data-ffe-login-wall="1"]')) {
      const lockedNodes = document.querySelectorAll('[aria-hidden="true"], [inert]');
      for (let i = 0; i < lockedNodes.length; i++) {
        const ln = lockedNodes[i];
        if (ln.querySelector('div[role="main"], video')) {
          if (ln.getAttribute("aria-hidden") === "true") ln.removeAttribute("aria-hidden");
          if (ln.hasAttribute("inert")) ln.removeAttribute("inert");
          removedCount++;
        }
      }
    }

    // 3. 解鎖訪客模式常見的捲動鎖定（overflow: hidden）
    const htmlEl = document.documentElement;
    if (htmlEl && (htmlEl.style.overflow === "hidden" || htmlEl.style.overflowY === "hidden")) {
      htmlEl.style.overflow = "auto";
      htmlEl.style.overflowY = "auto";
      removedCount++;
    }
    if (document.body.style.overflow === "hidden" || document.body.style.overflowY === "hidden") {
      document.body.style.overflow = "auto";
      document.body.style.overflowY = "auto";
      removedCount++;
    }
    return removedCount;
  }

  /* === MODULE: src/modules/link_sanitizer.js === */
  const INTERNAL_TRACKING_PARAMS = new Set([
    "fbclid",
    "mibextid",
    "__tn__",
    "__cft__",
    "__xts__",
    "__eep__",
    "comment_tracking",
    "refsrc",
  ]);
  const EXTERNAL_TRACKING_PARAMS = new Set([
    "fbclid",
    "mibextid",
    "igshid",
    "__tn__",
    "__cft__",
    "__xts__",
    "__eep__",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
    "refsrc",
    "comment_tracking",
  ]);
  const REDIRECT_HOST_RE = /^(?:l|lm)\.facebook\.com$|^l\.messenger\.com$/i;
  const ARRAY_TRACKING_KEY_RE = /^(__cft__|__xts__|c)\[\d*\]$/;

  function cleanFacebookUrl(rawHref) {
    if (!rawHref || typeof rawHref !== "string") return rawHref;
    let urlObj;
    try {
      urlObj = new URL(rawHref, window.location.origin);
    } catch {
      return rawHref;
    }

    // 1. 解開 Facebook / Messenger 外連跳轉包裝 (l.facebook.com / lm.facebook.com / l.messenger.com)
    let unwrapped = false;
    if (REDIRECT_HOST_RE.test(urlObj.hostname) && urlObj.pathname === "/l.php") {
      const target = urlObj.searchParams.get("u");
      if (target) {
        try {
          urlObj = new URL(target);
          unwrapped = true;
        } catch {
          return rawHref;
        }
      }
    }

    // 2. 依站內／站外差異化清除追蹤參數（站外保留 ?h=/?ref=/?acontext=，站內保留 ?id=/?v= 避免破壞功能）
    const isInternal = /(^|\.)facebook\.com$/i.test(urlObj.hostname);
    const paramSet = isInternal ? INTERNAL_TRACKING_PARAMS : EXTERNAL_TRACKING_PARAMS;
    let mutated = unwrapped;
    const keysToDelete = [];
    for (const key of urlObj.searchParams.keys()) {
      if (paramSet.has(key) || ARRAY_TRACKING_KEY_RE.test(key)) {
        keysToDelete.push(key);
      }
    }
    for (let i = 0; i < keysToDelete.length; i++) {
      urlObj.searchParams.delete(keysToDelete[i]);
      mutated = true;
    }

    if (!mutated) return rawHref;
    const cleaned = urlObj.toString();
    return cleaned !== rawHref ? cleaned : rawHref;
  }

  function sanitizeLinkElement(a) {
    if (!state.buttons.sanitizeLinks || !a || a.tagName !== "A") return false;
    const raw = a.getAttribute("href");
    if (!raw || raw.startsWith("#") || raw.startsWith("javascript:")) return false;
    if (a.getAttribute("data-ffe-cleaned-href") === raw) return false;
    const cleaned = cleanFacebookUrl(raw);
    if (cleaned && cleaned !== raw) {
      a.setAttribute("href", cleaned);
      a.setAttribute("data-ffe-sanitized", "1");
      a.setAttribute("data-ffe-cleaned-href", cleaned);
      if (a.hasAttribute("data-lynx-uri")) a.removeAttribute("data-lynx-uri");
      if (a.hasAttribute("onmouseover")) a.removeAttribute("onmouseover");
      if (a.hasAttribute("onclick")) a.removeAttribute("onclick");
      return true;
    }
    a.setAttribute("data-ffe-cleaned-href", raw);
    return false;
  }

  function sanitizeLinksInRoot(root) {
    if (!state.buttons.sanitizeLinks || !root || !root.querySelectorAll) return 0;
    const links = root.querySelectorAll(
      'a[href*="l.facebook.com"], a[href*="lm.facebook.com"], a[href*="l.messenger.com"], a[href*="fbclid="], a[href*="__cft__"], a[href*="__xts__"], a[href*="mibextid="], a[href*="utm_"], a[href*="gclid="], a[href*="igshid="]',
    );
    let count = 0;
    for (let i = 0; i < links.length; i++) {
      if (sanitizeLinkElement(links[i])) count++;
    }
    return count;
  }

  function handleLinkClickSanitize(e) {
    if (!state.buttons.sanitizeLinks) return;
    const a = e.target?.closest?.("a[href]");
    if (a) sanitizeLinkElement(a);
  }

  /* === MODULE: src/modules/reels_title_hide.js === */
  function isReelContext(video) {
    if (!video) return false;
    if (/^\/reel\//i.test(window.location.pathname)) return true;
    return !!video.closest('[data-pagelet*="Reel"], [aria-label*="Reels"], [aria-label*="連續短片"]');
  }

  function findReelContainer(video) {
    if (!video) return null;
    return (
      video.closest('[data-pagelet*="Reel"]') ||
      video.closest('div[role="dialog"]') ||
      video.closest('div[role="main"]') ||
      video.parentElement
    );
  }

  function markReelTitleOverlay(container, video) {
    if (!container || !video) return;
    const vr = video.getBoundingClientRect();
    const candidates = container.querySelectorAll('[data-ad-rendering-role="story_message"], h2, [dir="auto"]');
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (!el.isConnected || el.contains(video)) continue;
      if (el.closest('div[role="button"], button, input, textarea, form, [role="complementary"], [role="article"]')) continue;
      // 嚴格限定僅標記疊加於影片範圍內的標題文案，避免在 /reel/ 頁面誤隱藏右側留言欄文字
      if (vr.width > 80 && vr.height > 80) {
        const er = el.getBoundingClientRect();
        if (er.width > 0 && (er.left > vr.right + 16 || er.right < vr.left - 16)) continue;
      }
      const overlayBox = el.closest('[data-ad-rendering-role="story_message"]') || el.parentElement;
      if (overlayBox && !overlayBox.contains(video) && overlayBox !== container) {
        overlayBox.setAttribute("data-ffe-reel-overlay", "1");
      }
    }
  }

  function syncReelPlayingState(video, isPlaying) {
    if (!video || !isReelContext(video)) return;
    const container = findReelContainer(video);
    if (!container) return;
    if (!state.buttons.reelsTitleHide || !isPlaying) {
      container.removeAttribute("data-ffe-reel-playing");
      return;
    }
    markReelTitleOverlay(container, video);
    container.setAttribute("data-ffe-reel-playing", "1");
  }

  function clearAllReelPlayingStates() {
    if (!document.body) return;
    const active = document.querySelectorAll('[data-ffe-reel-playing="1"]');
    for (let i = 0; i < active.length; i++) {
      active[i].removeAttribute("data-ffe-reel-playing");
    }
  }

  function handleReelVideoEvent(e) {
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    if (e.type === "play") {
      syncReelPlayingState(v, true);
    } else if (e.type === "pause" || e.type === "ended") {
      syncReelPlayingState(v, false);
    }
  }

  /* === MODULE: src/modules/video_guard.js === */
  let endedPausedVideos = new WeakSet();
  let lastScrollPauseAt = 0;
  let activeToastEl = null;
  let activeToastTimer = 0;

  function showFfeMiniToast(text, kind = "info", durationMs = 2000, onDone = null) {
    if (!document.body) {
      if (typeof onDone === "function") {
        try {
          onDone();
        } catch {}
      }
      return;
    }
    const mediaCenter = typeof getPrimaryMediaCenterPoint === "function" ? getPrimaryMediaCenterPoint() : null;
    const useCenterOverlay = !!(mediaCenter && state.buttons.mediaCenterToast);
    // 若使用者關閉「媒體頁中央提示膠囊」，進場與輪播提示直接略過且不占用倒數秒數
    if (mediaCenter && !state.buttons.mediaCenterToast && (kind === "entry-hint" || kind === "autoplay")) {
      if (typeof onDone === "function") {
        try {
          onDone();
        } catch {}
      }
      return;
    }
    if (activeToastEl) {
      try {
        activeToastEl.remove();
      } catch {}
      activeToastEl = null;
    }
    if (activeToastTimer) {
      clearTimeout(activeToastTimer);
      activeToastTimer = 0;
    }
    const toast = document.createElement("div");
    toast.id = "ffe-mini-toast";
    toast.setAttribute("data-ffe-toast-kind", kind);
    toast.textContent = text;

    if (useCenterOverlay) {
      // 官方媒體頁：80% 透明（rgba 0.2）膠囊大字體，固定於圖片／影片正中央，預設 3 秒消失
      Object.assign(toast.style, {
        position: "fixed",
        left: `${Math.round(mediaCenter.x)}px`,
        top: `${Math.round(mediaCenter.y)}px`,
        transform: "translate(-50%, -50%)",
        zIndex: "10065",
        padding: "14px 28px",
        borderRadius: "999px",
        backgroundColor: "rgba(247, 248, 250, 0.2)",
        color: "#FFFFFF",
        border: "1px solid rgba(255, 255, 255, 0.38)",
        boxShadow: "0 8px 28px rgba(15, 23, 42, 0.24)",
        backdropFilter: "blur(6px)",
        fontSize: "19px",
        fontWeight: "700",
        lineHeight: "1.4",
        letterSpacing: "0.02em",
        textShadow: "0 2px 8px rgba(0, 0, 0, 0.88), 0 0 2px rgba(0, 0, 0, 0.95)",
        maxWidth: "80vw",
        textAlign: "center",
        pointerEvents: "none",
        fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif",
        transition: "opacity 0.22s ease",
        opacity: "1",
      });
    } else {
      Object.assign(toast.style, {
        position: "fixed",
        left: "66px",
        bottom: "24px",
        zIndex: "10060",
        padding: "8px 14px",
        borderRadius: "10px",
        backgroundColor: "#F7F8FA",
        color: "#2D3748",
        border: "1px solid #CBD5E0",
        boxShadow: "0 8px 24px rgba(45,55,72,0.14)",
        fontSize: "12.5px",
        fontWeight: "600",
        lineHeight: "1.4",
        pointerEvents: "none",
        fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif",
        transition: "opacity 0.25s ease",
        opacity: "1",
      });
    }
    document.body.appendChild(toast);
    activeToastEl = toast;
    const ms = Math.max(400, Number(durationMs) || 2000);
    activeToastTimer = setTimeout(() => {
      activeToastTimer = 0;
      if (activeToastEl === toast) {
        toast.style.opacity = "0";
        setTimeout(() => {
          if (toast.isConnected) toast.remove();
          if (activeToastEl === toast) activeToastEl = null;
        }, 240);
      }
      if (typeof onDone === "function") {
        try {
          onDone();
        } catch {}
      }
    }, ms);
  }

  function isVideoInViewport(v) {
    if (!v || !v.isConnected) return false;
    let r;
    try {
      r = v.getBoundingClientRect();
    } catch {
      return false;
    }
    if (!r || r.width <= 40 || r.height <= 40) return false;
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    return r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  }

  function isPiPVideo(v) {
    return !!(v && document.pictureInPictureElement && document.pictureInPictureElement === v);
  }

  function isVideoVisuallyVisible(v) {
    if (!v || !v.isConnected) return false;
    let r;
    try {
      r = v.getBoundingClientRect();
    } catch {
      return false;
    }
    if (!r || r.width <= 20 || r.height <= 20) return false;
    try {
      const cs = window.getComputedStyle(v);
      if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) <= 0.05) {
        return false;
      }
    } catch {}
    return true;
  }

  function isBlockedAdOrFilteredVideo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return false;
    if (isPiPVideo(v)) return false;
    if (v.closest('[data-ffe-ad-hidden="1"]')) return true;
    if (v.closest('[data-ffe-filtered="1"], [data-ffe-stories-reels="1"]')) return true;
    if (state.buttons.adHide && typeof isAdRoot === "function") {
      const card = v.closest('[role="article"], [aria-posinset]');
      if (card && isAdRoot(card)) return true;
    }
    return false;
  }

  function isBlockedOrHiddenVideo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return true;
    if (isPiPVideo(v)) return false;
    if (isBlockedAdOrFilteredVideo(v)) return true;
    if (!isVideoVisuallyVisible(v)) return true;
    return false;
  }

  function silenceVideoElement(v) {
    if (!v || v.tagName !== "VIDEO") return;
    if (isPiPVideo(v)) return;
    try {
      v.autoplay = false;
    } catch {}
    try {
      v.loop = false;
    } catch {}
    try {
      v.muted = true;
    } catch {}
    try {
      v.volume = 0;
    } catch {}
    if (!v.paused) {
      try {
        v.pause();
      } catch {}
    }
  }

  function silenceBlockedVideosIn(container) {
    if (!container || container.nodeType !== 1) return;
    if (container.tagName === "VIDEO") {
      silenceVideoElement(container);
      return;
    }
    const vids = container.querySelectorAll ? container.querySelectorAll("video") : null;
    if (!vids || !vids.length) return;
    for (let i = 0; i < vids.length; i++) {
      silenceVideoElement(vids[i]);
    }
  }

  function pauseAllVideos(exceptVideo = null) {
    const videos = document.querySelectorAll("video");
    for (let i = 0; i < videos.length; i++) {
      const v = videos[i];
      if (v === exceptVideo || isPiPVideo(v)) continue;
      if (!v.paused) {
        try {
          v.pause();
        } catch {}
      }
    }
  }

  function pauseOutOfViewportVideos() {
    const videos = document.querySelectorAll("video");
    for (let i = 0; i < videos.length; i++) {
      const v = videos[i];
      if (isPiPVideo(v)) continue;
      if (isBlockedAdOrFilteredVideo(v)) {
        silenceVideoElement(v);
        continue;
      }
      if (!v.paused && !isVideoInViewport(v)) {
        try {
          v.pause();
        } catch {}
      }
    }
  }

  function handleVideoGuardScroll(e) {
    if (!state.isActivePage) return;
    const target = e ? e.target : null;
    const isMainScroll = !target || target === document || target === document.documentElement || target === document.body || target === window;
    if (!isMainScroll) return;
    const now = performance.now();
    if (now - lastScrollPauseAt < 120) return;
    lastScrollPauseAt = now;
    pauseOutOfViewportVideos();
  }

  function handleVideoGuardPlay(e) {
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    if (isPiPVideo(v)) return;
    // 第一防線：被屏蔽廣告或隱藏貼文之影片一律強制消音停播
    if (isBlockedAdOrFilteredVideo(v)) {
      silenceVideoElement(v);
      return;
    }
    // 第二防線：防循環播畢後防止 FB JS 強制重播
    if (state.buttons.reelPauseOnEnd && endedPausedVideos.has(v)) {
      try {
        v.pause();
      } catch {}
      return;
    }
    // 第三防線：僅當新起播的影片為視口內實際可見影片時，執行單一播放互斥
    if (isVideoInViewport(v) && isVideoVisuallyVisible(v)) {
      pauseAllVideos(v);
    }
  }

  function handleGlobalStopKeydown(e) {
    if (!e || e.key !== "Escape") return;
    // 若目前處於子母畫面 (PiP)，優先按 ESC 退出回到母畫面且不關閉官方媒體頁、不暫停播放
    if (document.pictureInPictureElement && typeof document.exitPictureInPicture === "function") {
      try {
        const p = document.exitPictureInPicture();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {}
      e.preventDefault();
      if (typeof e.stopPropagation === "function") e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      return;
    }
    pauseAllVideos(null);
  }

  /* === MODULE: src/modules/media_controls.js === */
  const SPEED_MIN = 0.5;
  const SPEED_MAX = 3.0;
  const SPEED_STEP = 0.25;
  const SEEK_SECONDS = 5;
  const guardingSpeed = new WeakSet();
  const reelPausedAtEnd = new WeakMap();

  function clampSpeed(val) {
    const stepped = Math.round(val / SPEED_STEP) * SPEED_STEP;
    return Math.max(SPEED_MIN, Math.min(SPEED_MAX, Number(stepped.toFixed(2))));
  }

  function applySpeedTo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return;
    if (guardingSpeed.has(v)) return;
    const target = state.buttons.speed ? clampSpeed(state.settings.playbackRate) : 1.0;
    if (Math.abs(v.playbackRate - target) > 0.01) {
      guardingSpeed.add(v);
      try {
        v.playbackRate = target;
      } catch {
      } finally {
        guardingSpeed.delete(v);
      }
    }
  }

  function applySpeedToAllVideos() {
    if (!document.body) return;
    const list = document.querySelectorAll("video");
    for (let i = 0; i < list.length; i++) {
      applySpeedTo(list[i]);
    }
  }

  function adjustPlaybackSpeed(delta) {
    state.settings.playbackRate = clampSpeed(state.settings.playbackRate + delta);
    GM_setValue("playbackRate", state.settings.playbackRate);
    if (!state.buttons.speed) {
      state.buttons.speed = true;
      GM_setValue("speedEnabled", true);
      const speedBtn = document.getElementById("ffe-btn-speed");
      if (speedBtn) updateButtonStyle(speedBtn, true);
      updateCategoryDots();
    }
    applySpeedToAllVideos();
    updateNumericLabels();
  }

  function findPrimaryVideo() {
    if (!document.body) return null;
    // 1. 最優先：目前正在子母畫面 (PiP) 的影片
    if (document.pictureInPictureElement && document.pictureInPictureElement.tagName === "VIDEO") {
      return document.pictureInPictureElement;
    }
    const kind = getNativeMediaRouteKind();
    if (kind === "photo") return null;
    if (kind) return findPrimaryNativeVideo();
    return selectVisibleVideo(v => !isBlockedOrHiddenVideo(v), true);
  }

  // 播放中以視口中心為準，只有一般快捷鍵可退回可見的暫停影片。
  function selectVisibleVideo(eligible, allowPaused = false) {
    let playing = null, paused = null;
    let distance = Infinity, area = 0;
    for (const v of document.querySelectorAll("video")) {
      if (v.paused && !allowPaused) continue;
      const r = v.getBoundingClientRect();
      if (r.width <= 40 || r.height <= 40 || r.bottom <= 0 || r.top >= innerHeight ||
          r.right <= 0 || r.left >= innerWidth || !eligible(v)) continue;
      if (v.paused) {
        if (r.width * r.height > area) {
          area = r.width * r.height;
          paused = v;
        }
      } else {
        const d = Math.hypot(r.left + r.right - innerWidth, r.top + r.bottom - innerHeight);
        if (d < distance) {
          distance = d;
          playing = v;
        }
      }
    }
    return playing ?? paused;
  }

  function isPiPAllowedContext() {
    const p = window.location.pathname || "";
    if (/^\/(reel|watch|photo|permalink\.php|[^/]+\/(posts|videos))\b/i.test(p)) return true;
    if (typeof getActiveFbDialogs === "function" && getActiveFbDialogs().length > 0) return true;
    return false;
  }

  function togglePictureInPicture() {
    if (typeof document.exitPictureInPicture === "function" && document.pictureInPictureElement) {
      try {
        const p = document.exitPictureInPicture();
        if (p && typeof p.catch === "function") p.catch(() => {});
        return true;
      } catch {
        return false;
      }
    }
    if (!isPiPAllowedContext()) {
      if (typeof showFfeMiniToast === "function") {
        showFfeMiniToast("🖼️ 請先進入貼文或 Reels 後再切換子母畫面（支援 P 鍵切換、ESC 回母畫面）", "pip-hint", 3500);
      }
      return false;
    }
    const v = findPrimaryVideo();
    if (!v || typeof v.requestPictureInPicture !== "function") return false;
    try {
      if (v.disablePictureInPicture) v.disablePictureInPicture = false;
      const ensurePiPPlaying = () => {
        if (!v || !v.isConnected) return;
        endedPausedVideos.delete(v);
        if (state.buttons.volume) {
          applyVolumeTo(v);
          unmuteVideoViaNativeButton(v);
        }
        if (v.paused) {
          try {
            const playRes = v.play();
            if (playRes && typeof playRes.catch === "function") playRes.catch(() => {});
          } catch {}
        }
      };
      const p = v.requestPictureInPicture();
      if (p && typeof p.then === "function") {
        p.then(ensurePiPPlaying).catch(() => {});
      } else {
        ensurePiPPlaying();
      }
      return true;
    } catch {
      return false;
    }
  }

  function applyReelLoopPolicyTo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return;
    if (typeof isNativeVideoAutoControlActive === "function" && isNativeVideoAutoControlActive(v)) return;
    if (isBlockedOrHiddenVideo(v)) return;
    // 防循環設定統一對齊工作列開關，全面適用動態牆所有影片、Reels 與 Watch
    if (state.buttons.reelPauseOnEnd) {
      if (v.loop) v.loop = false;
    } else {
      endedPausedVideos.delete(v);
    }
  }

  function handleVideoEndedForPause(e) {
    if (!state.buttons.reelPauseOnEnd) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    // 禮讓官方媒體頁的循環或自動輪播控制，避免與頂部工具列互搶
    if (typeof isNativeVideoAutoControlActive === "function" && isNativeVideoAutoControlActive(v)) return;
    if (v.loop) v.loop = false;
    endedPausedVideos.add(v);
    reelPausedAtEnd.set(v, getVideoSrcKey(v));
    if (!v.paused) {
      try {
        v.pause();
      } catch {}
    }
  }

  function getVideoSrcKey(v) {
    if (v && typeof v.currentSrc === "string" && v.currentSrc.length > 0) return v.currentSrc;
    if (v && typeof v.src === "string" && v.src.length > 0) return v.src;
    return "__active_reel__";
  }

  function handleReelTimeUpdateForPause(e) {
    if (!state.buttons.reelPauseOnEnd) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    if (typeof isNativeVideoAutoControlActive === "function" && isNativeVideoAutoControlActive(v)) return;
    if (isBlockedOrHiddenVideo(v)) return;
    if (v.loop) v.loop = false;
    const srcKey = getVideoSrcKey(v);
    // 若已正常回到開頭重播，解除結尾暫停標記
    if (v.currentTime < 0.5 && reelPausedAtEnd.get(v) === srcKey) {
      reelPausedAtEnd.delete(v);
    }
    // 動態結尾提前暫停區間（對抗長時運行瀏覽器 timeupdate 降頻）
    if (Number.isFinite(v.duration) && v.duration > 1) {
      const margin = Math.min(0.4, Math.max(0.25, v.duration * 0.02));
      if (v.currentTime >= v.duration - margin && !v.paused && reelPausedAtEnd.get(v) !== srcKey) {
        reelPausedAtEnd.set(v, srcKey);
        endedPausedVideos.add(v);
        try {
          v.pause();
        } catch {}
      }
    }
  }

  function handleMediaPlayEvent(e) {
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    if (typeof isBlockedOrHiddenVideo === "function" && isBlockedOrHiddenVideo(v)) return;
    // 若使用者在影片播完暫停後手動重播，自動歸零避免立即被結尾區間再次鎖死
    if (state.buttons.reelPauseOnEnd) {
      const srcKey = getVideoSrcKey(v);
      if (reelPausedAtEnd.get(v) === srcKey && Number.isFinite(v.duration) && v.duration > 1 && v.currentTime >= v.duration - 0.5) {
        reelPausedAtEnd.delete(v);
        try {
          v.currentTime = 0;
        } catch {}
      }
    }
    adoptVideo(v);
  }

  function handleMediaRateGuard(e) {
    if (!state.isActivePage || !state.buttons.speed) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    applySpeedTo(v);
  }

  function toggleFullscreenForPrimaryVideo() {
    if (document.fullscreenElement && typeof document.exitFullscreen === "function") {
      try {
        const p = document.exitFullscreen();
        if (p && typeof p.catch === "function") p.catch(() => {});
        return true;
      } catch {
        return false;
      }
    }
    const v = findPrimaryVideo();
    if (!v || typeof v.requestFullscreen !== "function") return false;
    try {
      const p = v.requestFullscreen();
      if (p && typeof p.catch === "function") p.catch(() => {});
      return true;
    } catch {
      return false;
    }
  }

  function handleMediaHotkeys(e) {
    if (!state.buttons.videoHotkeys) return;
    if (!e || e.ctrlKey || e.altKey || e.metaKey) return;
    const active = document.activeElement;
    if (active) {
      const tag = active.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || active.isContentEditable) return;
    }
    if (e.key === "p" || e.key === "P") {
      if (document.pictureInPictureElement || isPiPAllowedContext()) {
        if (togglePictureInPicture()) {
          e.preventDefault();
          if (typeof e.stopPropagation === "function") e.stopPropagation();
          if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
        }
      }
      return;
    }
    if (e.key === "f" || e.key === "F") {
      if (isPiPAllowedContext() && toggleFullscreenForPrimaryVideo()) {
        e.preventDefault();
        if (typeof e.stopPropagation === "function") e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      }
      return;
    }
    if (e.key === "[" || e.key === "]") {
      adjustPlaybackSpeed(e.key === "]" ? SPEED_STEP : -SPEED_STEP);
      e.preventDefault();
      if (typeof e.stopPropagation === "function") e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      return;
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      if (typeof getNativeMediaRouteKind === "function" && getNativeMediaRouteKind() === "photo") return;
      const v = findPrimaryVideo();
      if (!v) return;
      const delta = e.key === "ArrowRight" ? SEEK_SECONDS : -SEEK_SECONDS;
      const dur = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : Infinity;
      const nextTime = Math.max(0, Math.min(dur, (v.currentTime || 0) + delta));
      try {
        v.currentTime = nextTime;
      } catch {}
      e.preventDefault();
      if (typeof e.stopPropagation === "function") e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
    }
  }

  /* === MODULE: src/modules/media_seekbar.js === */
  /* === 影片／Reels 底部可點擊與拖曳進度條 (v2.5.0) === */
  const SEEKBAR_ZINDEX = "2147483000";
  const seekBarState = {
    el: null,
    track: null,
    fill: null,
    tip: null,
    targetVideo: null,
    hoveredVideo: null,
    hoveringBar: false,
    dragging: false,
    rafId: 0,
    lastTick: 0,
  };

  function formatSeekTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function isSeekBarEligibleVideo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return false;
    if (document.pictureInPictureElement === v) return false;
    if (typeof isBlockedOrHiddenVideo === "function" && isBlockedOrHiddenVideo(v)) return false;
    if (v.closest?.('[data-type="hscroll-child"]')) return false;
    if (!Number.isFinite(v.duration) || v.duration <= 0.5) return false;
    const dialogs = typeof getActiveFbDialogs === "function" ? getActiveFbDialogs() : [];
    if (dialogs.length > 0) {
      let insideDialog = false;
      for (let i = 0; i < dialogs.length; i++) {
        if (dialogs[i].contains(v)) {
          insideDialog = true;
          break;
        }
      }
      if (!insideDialog) return false;
    }
    const r = v.getBoundingClientRect();
    if (r.width < 120 || r.height < 80) return false;
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    if (r.bottom - 6 <= 0 || r.bottom > vh + 4 || r.right <= 0 || r.left >= vw) return false;
    return true;
  }

  function resolveSeekBarVideo() {
    if (seekBarState.dragging && seekBarState.targetVideo && seekBarState.targetVideo.isConnected) {
      return seekBarState.targetVideo;
    }
    if (seekBarState.hoveringBar && seekBarState.targetVideo && isSeekBarEligibleVideo(seekBarState.targetVideo)) {
      return seekBarState.targetVideo;
    }
    if (seekBarState.hoveredVideo && isSeekBarEligibleVideo(seekBarState.hoveredVideo)) {
      return seekBarState.hoveredVideo;
    }
    const current = seekBarState.targetVideo;
    if (current && !current.paused && isSeekBarEligibleVideo(current)) return current;
    return selectVisibleVideo(isSeekBarEligibleVideo);
  }

  function seekVideoByClientX(v, clientX, barRect) {
    if (!v || !Number.isFinite(v.duration) || v.duration <= 0 || !barRect || barRect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (clientX - barRect.left) / barRect.width));
    const nextTime = Math.min(Math.max(0, v.duration - 0.05), v.duration * ratio);
    if (typeof endedPausedVideos !== "undefined") endedPausedVideos.delete(v);
    if (typeof reelPausedAtEnd !== "undefined") reelPausedAtEnd.delete(v);
    try {
      v.currentTime = nextTime;
    } catch {}
    if (seekBarState.fill) seekBarState.fill.style.width = `${(ratio * 100).toFixed(2)}%`;
    if (seekBarState.tip) {
      seekBarState.tip.textContent = `${formatSeekTime(nextTime)} / ${formatSeekTime(v.duration)}`;
      seekBarState.tip.style.left = `${Math.min(Math.max(28, clientX - barRect.left), Math.max(28, barRect.width - 28))}px`;
      seekBarState.tip.style.display = "block";
    }
  }

  function ensureSeekBarElement() {
    if (seekBarState.el && seekBarState.el.isConnected) return seekBarState.el;
    if (!document.body) return null;
    const wrap = document.createElement("div");
    wrap.id = "ffe-video-seekbar";
    wrap.setAttribute("data-ffe-seekbar", "1");
    Object.assign(wrap.style, {
      position: "fixed",
      left: "0px",
      top: "0px",
      width: "0px",
      height: "12px",
      display: "none",
      alignItems: "flex-end",
      cursor: "pointer",
      zIndex: SEEKBAR_ZINDEX,
      pointerEvents: "auto",
      userSelect: "none",
      background: "transparent",
    });

    const track = document.createElement("div");
    Object.assign(track.style, {
      width: "100%",
      height: "4px",
      background: "rgba(45, 55, 72, 0.42)",
      borderRadius: "2px",
      overflow: "hidden",
      transition: "height 0.12s ease",
      pointerEvents: "none",
    });

    const fill = document.createElement("div");
    Object.assign(fill.style, {
      width: "0%",
      height: "100%",
      background: "#C86D5B",
      pointerEvents: "none",
    });

    const tip = document.createElement("div");
    Object.assign(tip.style, {
      position: "absolute",
      bottom: "14px",
      left: "0px",
      transform: "translateX(-50%)",
      padding: "2px 6px",
      borderRadius: "4px",
      background: "rgba(45, 55, 72, 0.9)",
      color: "#FFFFFF",
      fontSize: "11px",
      fontFamily: "ui-monospace, monospace",
      lineHeight: "1.3",
      whiteSpace: "nowrap",
      pointerEvents: "none",
      display: "none",
    });

    track.appendChild(fill);
    wrap.appendChild(track);
    wrap.appendChild(tip);
    document.body.appendChild(wrap);

    const stopBubble = (e) => {
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
    };

    wrap.addEventListener("pointerenter", () => {
      seekBarState.hoveringBar = true;
      track.style.height = "7px";
    });
    wrap.addEventListener("pointerleave", () => {
      seekBarState.hoveringBar = false;
      if (!seekBarState.dragging) {
        track.style.height = "4px";
        tip.style.display = "none";
      }
    });
    wrap.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        stopBubble(e);
        const v = seekBarState.targetVideo;
        if (!v || !v.isConnected) return;
        seekBarState.dragging = true;
        track.style.height = "7px";
        try {
          wrap.setPointerCapture?.(e.pointerId);
        } catch {}
        seekVideoByClientX(v, e.clientX, wrap.getBoundingClientRect());
      },
      true,
    );
    wrap.addEventListener(
      "pointermove",
      (e) => {
        const v = seekBarState.targetVideo;
        if (!v || !v.isConnected || !Number.isFinite(v.duration) || v.duration <= 0) return;
        const barRect = wrap.getBoundingClientRect();
        if (seekBarState.dragging) {
          e.preventDefault();
          stopBubble(e);
          seekVideoByClientX(v, e.clientX, barRect);
        } else if (barRect.width > 0) {
          const ratio = Math.min(1, Math.max(0, (e.clientX - barRect.left) / barRect.width));
          tip.textContent = `${formatSeekTime(v.duration * ratio)} / ${formatSeekTime(v.duration)}`;
          tip.style.left = `${Math.min(Math.max(28, e.clientX - barRect.left), Math.max(28, barRect.width - 28))}px`;
          tip.style.display = "block";
        }
      },
      true,
    );
    const finishDrag = (e) => {
      if (seekBarState.dragging) {
        seekBarState.dragging = false;
        try {
          wrap.releasePointerCapture?.(e.pointerId);
        } catch {}
        if (!seekBarState.hoveringBar) {
          track.style.height = "4px";
          tip.style.display = "none";
        }
      }
      stopBubble(e);
    };
    wrap.addEventListener("pointerup", finishDrag, true);
    wrap.addEventListener("pointercancel", finishDrag, true);
    wrap.addEventListener("mousedown", stopBubble, true);
    wrap.addEventListener("mouseup", stopBubble, true);
    wrap.addEventListener("click", (e) => {
      e.preventDefault();
      stopBubble(e);
    }, true);

    seekBarState.el = wrap;
    seekBarState.track = track;
    seekBarState.fill = fill;
    seekBarState.tip = tip;
    return wrap;
  }

  function hideVideoSeekBar() {
    seekBarState.targetVideo = null;
    seekBarState.dragging = false;
    seekBarState.hoveringBar = false;
    if (seekBarState.rafId) {
      cancelAnimationFrame(seekBarState.rafId);
      seekBarState.rafId = 0;
    }
    if (seekBarState.el) seekBarState.el.style.display = "none";
    if (seekBarState.tip) seekBarState.tip.style.display = "none";
  }

  function teardownVideoSeekBar() {
    hideVideoSeekBar();
    seekBarState.hoveredVideo = null;
    if (seekBarState.el?.isConnected) seekBarState.el.remove();
    seekBarState.el = null;
    seekBarState.track = null;
    seekBarState.fill = null;
    seekBarState.tip = null;
  }

  function renderVideoSeekBarTick(ts) {
    seekBarState.rafId = 0;
    if (!state.isActivePage || !state.buttons.videoSeekBar || isDocumentTrulyHidden()) {
      hideVideoSeekBar();
      return;
    }
    if (ts && ts - seekBarState.lastTick < 65 && !seekBarState.dragging) {
      seekBarState.rafId = requestAnimationFrame(renderVideoSeekBarTick);
      return;
    }
    seekBarState.lastTick = ts || performance.now();
    const v = resolveSeekBarVideo();
    if (!v) {
      hideVideoSeekBar();
      return;
    }
    const el = ensureSeekBarElement();
    if (!el) return;
    seekBarState.targetVideo = v;
    const r = v.getBoundingClientRect();
    el.style.left = `${Math.round(r.left)}px`;
    el.style.top = `${Math.round(r.bottom - 12)}px`;
    el.style.width = `${Math.round(r.width)}px`;
    el.style.display = "flex";
    if (!seekBarState.dragging && Number.isFinite(v.duration) && v.duration > 0 && seekBarState.fill) {
      const pct = Math.min(100, Math.max(0, (v.currentTime / v.duration) * 100));
      seekBarState.fill.style.width = `${pct.toFixed(2)}%`;
    }
    if (!v.paused || seekBarState.hoveringBar || seekBarState.dragging || seekBarState.hoveredVideo === v) {
      seekBarState.rafId = requestAnimationFrame(renderVideoSeekBarTick);
    }
  }

  function syncVideoSeekBar() {
    if (!state.isActivePage || !state.buttons.videoSeekBar) {
      hideVideoSeekBar();
      return;
    }
    if (!seekBarState.rafId) {
      seekBarState.rafId = requestAnimationFrame(renderVideoSeekBarTick);
    }
  }

  let lastSeekPointerMoveAt = 0;
  function handleSeekBarPointerMove(e) {
    if (!state.isActivePage || !state.buttons.videoSeekBar || seekBarState.dragging) return;
    if (seekBarState.el && (e.target === seekBarState.el || seekBarState.el.contains(e.target))) return;
    const now = performance.now();
    if (now - lastSeekPointerMoveAt < CONFIG.POINTER_MOVE_THROTTLE_MS) return;
    lastSeekPointerMoveAt = now;
    const x = e.clientX;
    const y = e.clientY;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    const found = mediaPointerStack(e).find(el => el.tagName === "VIDEO");
    if (found && isSeekBarEligibleVideo(found)) {
      seekBarState.hoveredVideo = found;
      syncVideoSeekBar();
    } else if (seekBarState.hoveredVideo && !seekBarState.hoveringBar) {
      seekBarState.hoveredVideo = null;
      syncVideoSeekBar();
    }
  }

  function handleSeekBarVideoEvent(e) {
    if (!state.isActivePage || !state.buttons.videoSeekBar) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    if (e.type === "play" || e.type === "playing" || e.type === "timeupdate") {
      if (isSeekBarEligibleVideo(v)) syncVideoSeekBar();
    } else if (e.type === "pause" || e.type === "ended") {
      if (seekBarState.targetVideo === v && seekBarState.fill && Number.isFinite(v.duration) && v.duration > 0) {
        const pct = Math.min(100, Math.max(0, (v.currentTime / v.duration) * 100));
        seekBarState.fill.style.width = `${pct.toFixed(2)}%`;
      }
    }
  }

  /* === MODULE: src/modules/media_viewer_enhancer.js === */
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
  layoutObserver: null,
  layoutFrame: 0,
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

function getNativeMediaRouteKind(p = window.location.pathname) {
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
  const watch = href.match(/[?&]v=(\d+)/);
  if (watch) return `v:${watch[1]}`;
  const vid = (href.match(/\/videos\/(?:[^/]+\/)?(\d+)/i) || [])[1];
  if (vid) return `v:${vid}`;
  const reel = (href.match(/\/reels?\/(\d+)/i) || [])[1];
  if (reel) return `r:${reel}`;
  return href.split("#")[0];
}

function extractAlbumSetKey(href) {
  if (!href) return "";
  const setM = (href.match(/[?&]set=([^&]+)/i) || [])[1];
  if (setM) return new URLSearchParams(href.split("?")[1]).get("set");
  const pcbM = (href.match(/\/videos\/(pcb\.\d+)\//i) || [])[1];
  if (pcbM) return pcbM;
  return "";
}

// 只以同一貼文的附件作為輪播依據。一般相簿或全站的上一張／下一張無法證明貼文有多件。
function seedAlbumFromTriggerCard(mediaEl) {
  const selector = '[role="article"], [aria-posinset], [role="dialog"]';
  const card = mediaEl?.closest(selector);
  const ids = new Set();
  let extra = 0;
  if (card) {
    for (const link of card.querySelectorAll('a[href*="fbid="], a[href*="/videos/"], a[href*="/watch"]')) {
      if (link.closest(selector) !== card || link.origin !== location.origin) continue;
      const media = link.querySelector("img,video");
      if (!media || (media.tagName === "IMG" && isLikelyAvatarOrIcon(media))) continue;
      const key = extractMediaKeyFromHref(link.href);
      if (!/^[pv]:\d+$/.test(key)) continue;
      ids.add(key);
      const badge = link.textContent.trim().match(/^\+(\d{1,3})$/);
      if (badge) extra = Math.max(extra, Number(badge[1]));
    }
  }
  mvState.albumIds = [...ids];
  mvState.albumTotal = ids.size + extra;
  mvState.albumSetKey = "";
  mvState.visitedMediaKeys.clear();
}

function syncAlbumPageCounter() {
  const href = location.href;
  const key = extractMediaKeyFromHref(href);
  const set = extractAlbumSetKey(href);
  const ids = mvState.albumIds;
  const sameGroup = set && set === mvState.albumSetKey;
  if (!ids.includes(key) && sameGroup && ids.length < mvState.albumTotal && /^pcb\./.test(set)) ids.push(key);
  if (!ids.includes(key) || (mvState.albumSetKey && !sameGroup)) {
    seedAlbumFromTriggerCard(null);
  }
  mvState.albumSetKey = set;
  mvState.albumIndex = mvState.albumIds.indexOf(key) + 1;
  mvState.visitedMediaKeys.add(key);
  if (isSingleMediaView()) mvState.photoAutoActive = false;
}

function isSingleMediaView(kind = getNativeMediaRouteKind()) {
  return (kind !== "photo" && kind !== "video") ||
    mvState.albumTotal < 2 || mvState.albumIndex < 1 ||
    mvState.albumIds[mvState.albumIndex - 1] !== extractMediaKeyFromHref(location.href);
}

const primaryPhotoCache = { href: "", t: -1e9, el: null };
const primaryVideoCache = { href: "", t: -1e9, el: null };
function invalidatePrimaryMediaCache() {
  primaryPhotoCache.href = "";
  primaryPhotoCache.t = -1e9;
  primaryPhotoCache.el = null;
  primaryVideoCache.href = "";
  primaryVideoCache.t = -1e9;
  primaryVideoCache.el = null;
}

function findPrimaryNativePhoto() {
  if (getNativeMediaRouteKind() !== "photo") return null;
  const now = performance.now();
  const href = location.href;
  if (
    primaryPhotoCache.href === href &&
    now - primaryPhotoCache.t < CONFIG.MEDIA_PRIMARY_CACHE_TTL_MS &&
    (!primaryPhotoCache.el || primaryPhotoCache.el.isConnected)
  ) {
    return primaryPhotoCache.el;
  }
  const scoped = document.querySelectorAll('[data-pagelet*="MediaViewer"] img, [role="dialog"] img, [role="main"] img');
  const imgs = scoped.length ? scoped : document.querySelectorAll("img");
  let best = null;
  let bestArea = 0;
  const vw = window.innerWidth || 1440;
  const vh = window.innerHeight || 900;
  for (let i = 0; i < imgs.length; i++) {
    const img = imgs[i];
    if (!img.isConnected) continue;
    // 先以零重排屬性快速過濾頭像與小圖示
    if (img.complete && img.naturalWidth > 0 && (img.naturalWidth < 180 || img.naturalHeight < 140)) continue;
    const src = img.currentSrc || img.src || "";
    if (!src || src.startsWith("data:") || src.includes("emoji.php") || src.includes("/rsrc.php/")) continue;
    if (img.closest('[role="feed"], [role="article"]')) continue;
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
  primaryPhotoCache.href = href;
  primaryPhotoCache.t = now;
  primaryPhotoCache.el = best;
  return best;
}

// 尋找目前官方媒體頁的主影片（排除底層動態牆 [role="feed"]）
function findPrimaryNativeVideo() {
  const kind = getNativeMediaRouteKind();
  if (!kind) return null;
  const now = performance.now();
  const href = location.href;
  if (
    primaryVideoCache.href === href &&
    now - primaryVideoCache.t < CONFIG.MEDIA_PRIMARY_CACHE_TTL_MS &&
    (!primaryVideoCache.el || primaryVideoCache.el.isConnected)
  ) {
    return primaryVideoCache.el;
  }
  const vids = document.querySelectorAll("video");
  let best = null;
  let bestArea = 0;
  const vw = window.innerWidth || 1440;
  const vh = window.innerHeight || 900;
  for (let i = 0; i < vids.length; i++) {
    const v = vids[i];
    if (!v.isConnected) continue;
    if (v.closest('[role="feed"], [aria-hidden="true"], [inert]')) continue;
    let r;
    try {
      r = v.getBoundingClientRect();
    } catch {
      continue;
    }
    if (r.width < 180 || r.height < 160) continue;
    if (r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw * 0.72) continue;
    if (isBlockedOrHiddenVideo(v)) continue;
    const left = Math.max(0, r.left);
    const top = Math.max(0, r.top);
    const width = Math.min(vw, r.right) - left;
    const height = Math.min(vh, r.bottom) - top;
    const hit = document.elementFromPoint(left + width / 2, top + height / 2);
    if (!hit || hit.closest('[role="dialog"]') !== v.closest('[role="dialog"]')) continue;
    if (hit.tagName === "VIDEO" && hit !== v) continue;
    const area = width * height;
    if (area > bestArea) {
      bestArea = area;
      best = v;
    }
  }
  primaryVideoCache.href = href;
  primaryVideoCache.t = now;
  primaryVideoCache.el = best;
  return best;
}

  /* === MODULE: src/modules/media_slideshow.js === */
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
  if (isSingleMediaView()) return;
  clearPhotoAutoTimer();
  clearEndExitTimer();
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
  updateToolbarIndicators();
}

function advanceSlideInAutoplay() {
  const kind = getNativeMediaRouteKind();
  if (kind !== "photo" && kind !== "video") return;
  // 僅在確定已知相簿總頁數且已達最後一頁時直接延長 3 秒退出
  if (isSingleMediaView(kind)) return;
  if (mvState.albumIndex >= mvState.albumTotal) {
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
  if (isSingleMediaView(kind)) return;
  const isZh = isZhLocale();
  if (mvState.photoAutoActive) {
    stopPhotoAutoplay();
    showFfeMiniToast(isZh ? "⏸️ 已暫停輪播" : "⏸️ Slideshow paused", "autoplay", 3000);
    return;
  }

  const href = location.href;
  mvState.photoAutoActive = true;
  clearEndExitTimer();
  const sec = Number(state.settings.lightboxPhotoAutoSec) === 5 ? 5 : 2;
  const video = kind === "video" ? findPrimaryNativeVideo() : null;
  const ended = video && (video.ended || (Number.isFinite(video.duration) &&
    video.duration > 0 && video.duration - video.currentTime < 0.35));
  if (video?.paused && !ended) ensureNativeVideoAutoPlay();

  const message = kind === "photo"
    ? (isZh ? `▶️ 已啟動輪播（每 ${sec} 秒切換）` : `▶️ Slideshow started (${sec}s)`)
    : (isZh ? "▶️ 已啟動輪播（播畢跳下一頁）" : "▶️ Slideshow started (next on end)");
  showFfeMiniToast(message, "autoplay", 3000, () => {
    if (!mvState.photoAutoActive || location.href !== href || isSingleMediaView()) return;
    if (kind === "photo") scheduleNextPhotoStep();
    else if (ended) advanceSlideInAutoplay();
  });
  updateToolbarIndicators();
}

  /* === MODULE: src/modules/media_download.js === */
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

  /* === MODULE: src/modules/media_sidebar.js === */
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

  /* === MODULE: src/modules/media_toolbar.js === */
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

function updateToolbarIndicators() {
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
  const kind = getNativeMediaRouteKind();
  const isPhoto = kind === "photo";
  const isVideo = kind === "video" || kind === "reel";
  const isSingle = isSingleMediaView(kind);

  if (mvState.counterEl) {
    const showCounter = !isSingle && (isPhoto || kind === "video") && mvState.albumTotal > 0;
    mvState.counterEl.style.display = showCounter ? "inline-flex" : "none";
    mvState.counterEl.textContent = showCounter ? `${mvState.albumIndex} / ${mvState.albumTotal}` : "";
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
    mvState.vidVolLabelEl.textContent = `${Math.round(state.settings.volume * 100)}%`;
  }
  if (mvState.vidSpeedLabelEl) {
    const rate = Number(state.settings.playbackRate) || 1;
    mvState.vidSpeedLabelEl.textContent = `${rate.toFixed(2).replace(/\.00$/, ".0").replace(/(\.\d)0$/, "$1")}x`;
  }
  if (mvState.vidLoopBtn) {
    mvState.vidLoopBtn.style.display = isSingle ? "none" : "inline-flex";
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

  function makeAdjustment(text, title, adjust) {
    return createMvButton(text, title, () => {
      adjust();
      updateToolbarIndicators();
    });
  }

  function makeIndicator() {
    const label = document.createElement("span");
    Object.assign(label.style, {
      fontSize: "11.5px", fontWeight: "700", color: "#6B8E9F",
      fontFamily: "ui-monospace,monospace", minWidth: "34px", textAlign: "center",
    });
    return label;
  }

  function changeVolume(delta) {
    adjustVolume(delta);
    if (state.settings.volume > 0) unmuteVideoViaNativeButton(findPrimaryNativeVideo());
  }

  const volDownBtn = makeAdjustment("🔊−", isZh ? "降低音量" : "Volume down", () => changeVolume(-0.1));
  const volUpBtn = makeAdjustment("+", isZh ? "提高音量" : "Volume up", () => changeVolume(0.1));
  const spdDownBtn = makeAdjustment("⏩−", isZh ? "降低倍速" : "Speed down", () => adjustPlaybackSpeed(-SPEED_STEP));
  const spdUpBtn = makeAdjustment("+", isZh ? "提高倍速" : "Speed up", () => adjustPlaybackSpeed(SPEED_STEP));
  const vidVolLabelEl = makeIndicator();
  const vidSpeedLabelEl = makeIndicator();

  const vidLoopBtn = createMvButton(
    isZh ? "⏭️ 單次" : "⏭️ Once",
    isZh ? "切換影片循環播放" : "Toggle video loop",
    () => {
      if (isSingleMediaView()) return;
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

  /* === MODULE: src/modules/media_playback.js === */
let playbackGeneration = 0;
function ensureNativeVideoAutoPlay(attempt = 0, generation = playbackGeneration) {
  if (isSingleMediaView() || generation !== playbackGeneration || !state.isActivePage || isDocumentTrulyHidden()) return;
  const kind = getNativeMediaRouteKind();
  if (kind !== "video" && kind !== "reel") return;
  const v = findPrimaryNativeVideo();
  if (!v) {
    if (attempt < 5) {
      setTimeout(() => ensureNativeVideoAutoPlay(attempt + 1, generation), 220);
    }
    return;
  }
  const source = v.currentSrc;
  const stillCurrent = () => generation === playbackGeneration && state.isActivePage &&
    !isDocumentTrulyHidden() && v.isConnected && v.currentSrc === source && findPrimaryNativeVideo() === v;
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
      if (!stillCurrent()) return;
      if (typeof applyVolumeTo === "function") applyVolumeTo(v);
      if (v.muted && typeof unmuteVideoViaNativeButton === "function") {
        unmuteVideoViaNativeButton(v);
      }
    }, 320);
  }
  if (!v.paused) return;
  // 優先嘗試點擊官方大播放鈕（相簿 /videos/pcb.../ 頁面常見），再直接呼叫 v.play()
  const playOverlayBtn = v.parentElement?.querySelector('[role="button"][aria-label="播放影片"], [role="button"][aria-label="Play video"], [role="button"][aria-label="播放视频"], [role="button"][aria-label="播放"]');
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
        p.catch(error => {
          if (error.name !== "NotAllowedError" || !v.paused || !stillCurrent()) return;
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
      if (v.paused && !v.played.length && stillCurrent()) {
        ensureNativeVideoAutoPlay(attempt + 1, generation);
      }
    }, 420);
  }
}

function isNativeVideoAutoControlActive(v) {
  const kind = getNativeMediaRouteKind();
  if (kind !== "video" && kind !== "reel") return false;
  if (!state.settings.lightboxVideoLoop && !(kind === "video" && mvState.photoAutoActive)) return false;
  if (isSingleMediaView(kind)) return false;
  const primary = findPrimaryNativeVideo();
  return !primary || v === primary;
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
  if (kind !== "video" || isSingleMediaView(kind)) return;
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

const hiddenArrows = new Map();
function clearViewerTransitions() {
  for (const [arrow, [opacity, pointerEvents]] of hiddenArrows) {
    arrow.style.opacity = opacity;
    arrow.style.pointerEvents = pointerEvents;
  }
  hiddenArrows.clear();
  clearTimeout(mvState.clickDelayTimer);
  mvState.clickDelayTimer = 0;
  if (activeToastEl?.matches('[data-ffe-toast-kind="entry-hint"], [data-ffe-toast-kind="autoplay"]')) {
    clearTimeout(activeToastTimer);
    activeToastEl.remove();
    activeToastEl = null;
  }
}

function syncNativeSideArrowsAndBottomNav(kind, centerLeft) {
  if (isSingleMediaView(kind)) {
    if (mvState.bottomNavEl) mvState.bottomNavEl.style.display = "none";
    return;
  }
  const prevNative = findNativeNavButton("prev");
  const nextNative = findNativeNavButton("next");
  const hasMulti = !!(prevNative || nextNative);
  // 隱藏極左／極右原始箭頭視覺（保留 DOM 可點擊供中央下方按鈕代理）
  for (const arrow of [prevNative, nextNative]) {
    if (!arrow || hiddenArrows.has(arrow)) continue;
    hiddenArrows.set(arrow, [arrow.style.opacity, arrow.style.pointerEvents]);
    arrow.style.opacity = "0";
    arrow.style.pointerEvents = "none";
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

function scheduleViewerLayout() {
  if (!mvState.layoutObserver || mvState.layoutFrame) return;
  mvState.layoutFrame = requestAnimationFrame(() => {
    mvState.layoutFrame = 0;
    const kind = getNativeMediaRouteKind();
    if (!kind || !state.isActivePage || isDocumentTrulyHidden()) return;
    if (!state.buttons.reelsAutoOpenComments) syncMediaCommentsSidebarVisibility(kind);
    recenterViewerChrome(kind);
  });
}

function startRecenterWatcher(media) {
  stopRecenterWatcher();
  const observer = new ResizeObserver(scheduleViewerLayout);
  mvState.layoutObserver = observer;
  observer.observe(document.documentElement);
  if (media) {
    observer.observe(media);
    if (media.parentElement) observer.observe(media.parentElement);
  }
}

function stopRecenterWatcher() {
  mvState.layoutObserver?.disconnect();
  mvState.layoutObserver = null;
  cancelAnimationFrame(mvState.layoutFrame);
  mvState.layoutFrame = 0;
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
  if ((!ready || nextStable < 2) && attempt < 20) {
    const nextDelay = attempt < 4 ? 120 : attempt < 12 ? 180 : 260;
    mvState.syncTimer = setTimeout(() => {
      mvState.syncTimer = 0;
      revealToolbarAtMediaCenter(kind, expectedHref, attempt + 1, curCx, nextStable);
    }, nextDelay);
    return;
  }
  const bar = ensureNativeToolbarDom();
  const centerLeft = `${getStageHorizontalCenter(kind)}px`;
  if (bar) {
    bar.style.left = centerLeft;
    bar.style.display = "flex";
    updateToolbarIndicators();
  }
  syncNativeSideArrowsAndBottomNav(kind, centerLeft);
  startRecenterWatcher(ready?.media);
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

function hideNativeMediaViewerImmediate() {
  if (mvState.syncTimer) {
    clearTimeout(mvState.syncTimer);
    mvState.syncTimer = 0;
  }
  stopRecenterWatcher();
  if (mvState.toolbar) mvState.toolbar.style.display = "none";
  if (mvState.bottomNavEl) mvState.bottomNavEl.style.display = "none";
}

function syncNativeMediaViewerToolbar() {
  const kind = getNativeMediaRouteKind();
  const href = window.location.href;
  const prevWasViewer = mvState.lastRouteHref && getNativeMediaRouteKind(new URL(mvState.lastRouteHref).pathname);
  const routeChanged = href !== mvState.lastRouteHref;
  if (routeChanged) {
    playbackGeneration++;
    clearViewerTransitions();
    if (kind) syncAlbumPageCounter();
    if (isSingleMediaView(kind) && mvState.bottomNavEl) mvState.bottomNavEl.style.display = "none";
    handleMediaViewerScroll();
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
    updateToolbarIndicators();
    recenterViewerChrome(kind);
  }
  if (kind === "video" && !isSingleMediaView(kind)) {
    if (routeChanged) {
      const generation = playbackGeneration;
      requestAnimationFrame(() => ensureNativeVideoAutoPlay(0, generation));
    }
  }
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
    const link = e.target?.closest?.('a[href*="fbid="], a[href*="/videos/"], a[href*="/watch"]');
    if (link) seedAlbumFromTriggerCard(link);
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
  playbackGeneration++;
  clearViewerTransitions();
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

  /* === MODULE: src/modules/media_hover.js === */
// 使用 media_viewer_enhancer.js 的檢視狀態與原生入口。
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

function isInsideNativeMainStage(el) {
  if (!getNativeMediaRouteKind() || !el) return false;
  const pImg = el.tagName === "IMG" ? findPrimaryNativePhoto() : null;
  if (pImg && (el === pImg || el.contains(pImg) || pImg.contains(el))) return true;
  const pVid = el.tagName === "VIDEO" ? findPrimaryNativeVideo() : null;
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
const PLAYER_BOUNDARY = '[role="article"], [aria-posinset], [role="dialog"], [role="feed"]';

function videoLink(el) {
  const link = el?.closest("a[href]");
  if (!link || (link.origin !== location.origin && !/^https:\/\/(www|web)\.facebook\.com$/.test(link.origin))) return null;
  return /\/(?:videos|reels?)\/|^\/watch(?:\/|$)/i.test(link.pathname) ? link : null;
}

function coversVideo(el, rect) {
  const box = el.getBoundingClientRect();
  const width = Math.min(box.right, rect.right) - Math.max(box.left, rect.left);
  const height = Math.min(box.bottom, rect.bottom) - Math.max(box.top, rect.top);
  return width >= rect.width * 0.7 && height >= rect.height * 0.7 &&
    box.width <= rect.width * 1.4 && box.height <= rect.height * 1.4;
}

function commonPlayerRoot(video, layer) {
  for (let node = video.parentElement; node && node !== document.body; node = node.parentElement) {
    if (node.contains(layer)) return node.querySelectorAll("video").length === 1 ? node : null;
    if (node.matches(PLAYER_BOUNDARY)) break;
  }
  return null;
}

// pointer-events:none 的 video 不在命中堆疊內，僅搜尋游標所在的小範圍容器。
function videoUnderLayer(layer, x, y) {
  if (layer.offsetWidth < 120 || layer.offsetHeight < 100) return null;
  let node = layer;
  for (let depth = 0; node && depth < 5 && node !== document.body; depth++, node = node.parentElement) {
    if (node.matches(PLAYER_BOUNDARY)) break;
    const video = node.querySelector("video");
    if (!video) continue;
    const r = video.getBoundingClientRect();
    if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom && isVideoVisuallyVisible(video)) return video;
    break;
  }
  return null;
}

function findClickableMediaEntry(mediaEl, overlay = null) {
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
    const directLink = videoLink(mediaEl);
    if (directLink) return directLink;

    // Facebook 將播放器和可點擊層放在不同分支。只採用同一區塊且覆蓋本片的入口。
    const layer = videoLink(overlay) ?? overlay?.closest('[role="button"], [role="link"]') ?? overlay;
    if (layer && layer !== mediaEl && !layer.matches('button, input, [data-ffe-ui]') &&
        !layer.closest(MV_UPPER_LAYER_SEL) && coversVideo(layer, r)) {
      const group = commonPlayerRoot(mediaEl, layer);
      if (group && (videoLink(layer) || layer.matches('[role="button"], [role="link"], div:not([aria-label])'))) return layer;
    }
    const wrapper = mediaEl.closest('[role="button"], [role="link"], [tabindex="0"]');
    if (wrapper && coversVideo(wrapper, r) && commonPlayerRoot(mediaEl, wrapper)) return wrapper;
    return mediaEl;
  }
  return null;
}

function mediaIdentity(mediaEl, entry) {
  return JSON.stringify([location.href, entry.getAttribute("href"), mediaEl.getAttribute("src"),
    mediaEl.getAttribute("poster"), mediaEl.currentSrc]);
}

const pointerStacks = new WeakMap();
function mediaPointerStack(event) {
  if (!pointerStacks.has(event)) {
    pointerStacks.set(event, document.elementsFromPoint(event.clientX, event.clientY));
  }
  return pointerStacks.get(event);
}

function findHoverableMediaAt(x, y, stack = document.elementsFromPoint(x, y)) {
  const top = stack[0];
  if (!top || top.closest(MV_UPPER_LAYER_SEL)) return null;
  const link = videoLink(top);
  const layer = link ?? top.closest('[role="button"], [role="link"]');
  if (layer && !stack.some(el => el.tagName === "VIDEO" || el.tagName === "IMG")) {
    const video = videoUnderLayer(layer, x, y);
    if (video) {
      const entry = findClickableMediaEntry(video, layer);
      if (entry && entry !== video) return {mediaEl: video, entry};
    }
  }
  for (let i = 0; i < stack.length; i++) {
    const el = stack[i];
    if (!el || el === document.body || el === document.documentElement) break;
    if (el.id === "ffe-img-zoom-btn") continue;
    if (el.tagName === "IMG" || el.tagName === "VIDEO") {
      const entry = findClickableMediaEntry(el, stack[0]);
      return entry ? { mediaEl: el, entry } : null;
    }
    if (el.closest && el.closest(MV_UPPER_LAYER_SEL)) return null;
    const cs = window.getComputedStyle(el);
    if (!link && cs.pointerEvents !== "none" && isOpaqueBgColor(cs.backgroundColor)) return null;
  }
  return null;
}

function triggerOpenNativeMedia(mediaEl, entry) {
  if (!entry || !entry.isConnected) return false;
  const now = performance.now();
  if (now < mvState.exitCooldownUntil) return false;
  if (entry === mvState.lastTriggeredTarget?.deref() && now - mvState.lastTriggeredAt < 1500) return false;
  mvState.lastTriggeredTarget = new WeakRef(entry);
  mvState.lastTriggeredAt = now;
  mvState.openedByHover = true;
  seedAlbumFromTriggerCard(mediaEl);
  clearHoverTriggerTimer();
  hideZoomTriggerButton();
  try {
    // 讓原生入口處理播放，避免延遲導航期間二次切換。
    entry.click();
    return true;
  } catch {
    return false;
  }
}

// 按鈕模式沿用同一套媒體身分檢查。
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
    if (target && target.mediaEl.isConnected && target.key === mediaIdentity(target.mediaEl, target.entry) && findClickableMediaEntry(target.mediaEl, target.entry) === target.entry) {
      triggerOpenNativeMedia(target.mediaEl, target.entry);
    }
  });
  document.body.appendChild(btn);
  mvState.zoomBtn = btn;
  return btn;
}

let lastMvPointerMoveAt = 0;
// === 全域事件處理：Hover 800ms 進入官方頁 + 官方頁滾輪/單擊/雙擊 ===
function handleMediaViewerPointerMove(e) {
  if (!state.isActivePage || !state.buttons.imageLightbox) return;
  const now = performance.now();
  if (document.pictureInPictureElement || isSettingsOrDrawerBlocking() || isScrolling(now)) {
    return handleMediaViewerScroll();
  }
  const x = e.clientX;
  const y = e.clientY;
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  mvState.lastPointerX = x;
  mvState.lastPointerY = y;

  // 剛由官方媒體頁退回動態牆時，啟動 1.4 秒防閃進冷卻，且須明確移動游標（>24px）才重新啟用懸浮觸發
  if (now < mvState.exitCooldownUntil) {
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

  // 50ms 節流，避免每移動 1px 就執行 elementsFromPoint + getComputedStyle 造成掉幀
  if (now - lastMvPointerMoveAt < CONFIG.POINTER_MOVE_THROTTLE_MS) return;
  lastMvPointerMoveAt = now;

  const hit = findHoverableMediaAt(x, y, mediaPointerStack(e));
  if (!hit) {
    clearHoverTriggerTimer();
    hideZoomTriggerButton();
    return;
  }

  hit.key = mediaIdentity(hit.mediaEl, hit.entry);
  const mode = state.settings.imageLightboxMode;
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
    mvState.hoverCandidate.entry === hit.entry && mvState.hoverCandidate.key === hit.key
  ) {
    return;
  }

  const delayMs = mode === "shift" ? 180 : clampHoverTriggerDelay(state.settings.imageLightboxDelay);
  clearHoverTriggerTimer();
  mvState.hoverCandidate = hit;
  mvState.hoverTimer = setTimeout(() => {
    mvState.hoverTimer = 0;
    const cand = mvState.hoverCandidate;
    mvState.hoverCandidate = null;
    if (!cand || !cand.mediaEl?.isConnected || !cand.entry?.isConnected) return;
    if (!state.isActivePage || isDocumentTrulyHidden() || isScrolling(performance.now()) || isSettingsOrDrawerBlocking() || document.pictureInPictureElement || !state.buttons.imageLightbox) return;
    const r = cand.mediaEl.getBoundingClientRect();
    const px = mvState.lastPointerX;
    const py = mvState.lastPointerY;
    if (px < r.left || px > r.right || py < r.top || py > r.bottom) return;
    const live = findHoverableMediaAt(px, py);
    if (live?.mediaEl !== cand.mediaEl || live.entry !== cand.entry) return;
    if (cand.key !== mediaIdentity(live.mediaEl, live.entry)) return;
    triggerOpenNativeMedia(cand.mediaEl, cand.entry);
  }, delayMs);
}

  /* === MODULE: src/modules/content_filter.js === */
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

  /* === MODULE: src/modules/comments_control.js === */
const commentExpandCount = new WeakMap();
const COMMENT_EXPAND_MAX = 3;
const switchedCommentScopes = new WeakSet();
const switchedCommentPaths = new Set();
const COMMENT_SORT_TRIGGER_RE = /^(最相關|最相關留言|熱門留言|最相关|最相关评论|热门评论|所有留言|全部留言|最新留言|由新到舊|Most relevant|Most relevant comments|Top comments|All comments|Newest|Most recent)$/i;
const COMMENT_SORT_DEFAULT_RE = /^(最相關|最相關留言|熱門留言|最相关|最相关评论|热门评论|Most relevant|Most relevant comments|Top comments)$/i;
const ALL_COMMENTS_OPTION_RE = /^(所有留言|全部留言|全部评论|所有评论|All comments)$/i;
const NEWEST_COMMENTS_OPTION_RE = /^(最新留言|由新到舊|最新评论|由新到旧|Newest|Most recent)$/i;
const MORE_COMMENT_TEXT_RE = /(查看更多留言|查看先前的留言|檢視更多留言|查看全部|檢視全部|則回覆|查看更多评论|查看之前的评论|条回复|View more comments|View previous comments|View all \d+ comments|more replies|View \d+ more)/i;
const LIKE_ARIA_ALLOW_RE = /(讚|赞|Like)/i;
const LIKE_ARIA_DENY_RE = /(取消|移除|Unlike|Remove)/i;
let allCommentsLastAt = -1e9;
let allCommentsHoldUntil = -1e9;
let preventRefreshBound = false;
const nativeHiddenDesc = Object.getOwnPropertyDescriptor(Document.prototype, "hidden");
const nativeVisStateDesc = Object.getOwnPropertyDescriptor(Document.prototype, "visibilityState");

function isDocumentTrulyHidden() {
  try {
    if (nativeHiddenDesc && typeof nativeHiddenDesc.get === "function") {
      return !!nativeHiddenDesc.get.call(document);
    }
  } catch {}
  return !!document.hidden;
}

// 只有從首頁進入媒體檢視時延續防護，直接開影片不改變焦點語意。
let viewingFromHome = false;
function isHomeFeedPath(p = window.location.pathname) {
  return p === "/" || p === "" || p === "/home.php";
}

function protectHomeFeed() {
  return state.buttons.preventRefresh && (isHomeFeedPath() || (viewingFromHome && !!getNativeMediaRouteKind()));
}

function setupPreventRefresh() {
  if (preventRefreshBound) return;
  preventRefreshBound = true;
  // 僅取消網站程式要求的同址重載。保留重新整理鍵、上一頁、一般連結及站內路由。
  pageWindow.navigation?.addEventListener("navigate", (event) => {
    if (event.navigationType !== "reload" || event.userInitiated !== false || !event.cancelable) return;
    if (protectHomeFeed() && event.destination.url === pageWindow.location.href) event.preventDefault();
  });

  // 覆寫 document.hidden / visibilityState 防止 FB 定時器輪詢閒置後強制 reload
  try {
    if (nativeHiddenDesc && nativeHiddenDesc.configurable) {
      Object.defineProperty(document, "hidden", {
        configurable: true,
        get() {
          if (protectHomeFeed()) return false;
          return nativeHiddenDesc.get ? nativeHiddenDesc.get.call(document) : false;
        },
      });
    }
    if (nativeVisStateDesc && nativeVisStateDesc.configurable) {
      Object.defineProperty(document, "visibilityState", {
        configurable: true,
        get() {
          if (protectHomeFeed()) return "visible";
          return nativeVisStateDesc.get ? nativeVisStateDesc.get.call(document) : "visible";
        },
      });
    }
  } catch {}

  const blockVisibility = (e) => {
    if (!protectHomeFeed()) return;
    e.stopImmediatePropagation();
    if (state.initialized) {
      onVisibility();
    }
  };
  // 提前至 window 捕獲階段攔截，比 document 更早阻斷 FB 監聽器
  window.addEventListener("visibilitychange", blockVisibility, true);
  window.addEventListener("webkitvisibilitychange", blockVisibility, true);

  const blockWindowFocusBlur = (e) => {
    if (e.target !== window) return;
    if (!protectHomeFeed()) return;
    e.stopImmediatePropagation();
  };
  window.addEventListener("blur", blockWindowFocusBlur, true);
  window.addEventListener("focus", blockWindowFocusBlur, true);
}

function switchToAllComments(forceMode = null) {
  const isForced = forceMode === "all" || forceMode === "newest";
  if (!isForced && !state.buttons.allComments) return 0;
  const targetMode = isForced ? forceMode : (state.settings.commentSortMode === "newest" ? "newest" : "all");
  const targetOptionRe = targetMode === "newest" ? NEWEST_COMMENTS_OPTION_RE : ALL_COMMENTS_OPTION_RE;
  const triggerRe = isForced ? COMMENT_SORT_TRIGGER_RE : COMMENT_SORT_DEFAULT_RE;

  const t = performance.now();
  if (!isForced && t - allCommentsLastAt < 1200) return 0;
  const scopes = [];
  const dialogs = getActiveFbDialogs();
  for (let i = 0; i < dialogs.length; i++) {
    if (isForced || !switchedCommentScopes.has(dialogs[i])) {
      scopes.push({ el: dialogs[i], path: null });
    }
  }
  const curPath = window.location.pathname + window.location.search;
  if (!scopes.length && dialogs.length === 0 && isSinglePostOrDialog(document.body)) {
    if (isForced || !switchedCommentPaths.has(curPath)) {
      scopes.push({ el: document.body, path: curPath });
    }
  }
  for (let s = 0; s < scopes.length; s++) {
    const { el: scope, path } = scopes[s];
    const buttons = scope.querySelectorAll('div[role="button"]');
    for (let i = 0; i < buttons.length; i++) {
      const btn = buttons[i];
      if (!btn.isConnected) continue;
      // 先以純文字快篩（0 DOM 查詢），命中後才驗證可見性與導航連結，跳過 99%+ 無關按鈕
      const txt = (btn.textContent || "").trim();
      if (!txt || txt.length > 24 || !triggerRe.test(txt)) continue;
      if (isHiddenOrInert(btn) || isNavigationLinkElement(btn)) continue;
      if (path && isBackgroundFeedElement(btn)) continue;
      if (path) {
        switchedCommentPaths.add(path);
        trimSet(switchedCommentPaths, 200);
      } else {
        switchedCommentScopes.add(scope);
      }
      allCommentsLastAt = t;
      allCommentsHoldUntil = t + 350;
      safeClick(btn);
      setTimeout(() => {
        const menuItems = document.querySelectorAll('[role="menuitem"],[role="menuitemradio"]');
        for (let j = 0; j < menuItems.length; j++) {
          const item = menuItems[j];
          if (!item.isConnected) continue;
          const firstLine = ((item.innerText || item.textContent || "").split("\n")[0] || "").trim();
          if (targetOptionRe.test(firstLine)) {
            safeClick(item);
            break;
          }
        }
      }, 180);
      return 1;
    }
  }
  return 0;
}

function handleCommentSortHotkey(e) {
  if (!e || e.key !== "Insert") return;
  const activeTag = document.activeElement?.tagName;
  if (activeTag === "INPUT" || activeTag === "TEXTAREA" || document.activeElement?.isContentEditable) return;
  const baseMode = state.settings.commentSortMode === "newest" ? "newest" : "all";
  const targetMode = e.ctrlKey ? (baseMode === "all" ? "newest" : "all") : baseMode;
  if (switchToAllComments(targetMode)) {
    e.preventDefault();
  }
}

  /* === MODULE: src/modules/feed_observer.js === */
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

  /* === MODULE: src/modules/video_volume.js === */
  const NATIVE_UNMUTE_RE = /(取消靜音|取消静音|開啟聲音|开启声音|打開聲音|打开声音|開啟音效|开启音效|打開音效|打开音效|已靜音|已静音|Audio is muted|Click to unmute|Unmute)/i;
  const NATIVE_MUTE_RE = /^(靜音|静音|關閉聲音|关闭声音|關閉音效|关闭音效|Mute)$/i;

  let suppressDrawerAutoClose = false;

  function syncNativeMuteButton(wantUnmute, scope = null) {
    if (!document.body) return false;
    const root = scope && scope.querySelectorAll ? scope : document;
    const re = wantUnmute ? NATIVE_UNMUTE_RE : NATIVE_MUTE_RE;
    const candidates = root.querySelectorAll('[role="button"][aria-label], button[aria-label]');
    let clicked = false;
    for (let i = 0; i < candidates.length; i++) {
      const btn = candidates[i];
      if (!btn.isConnected || btn.closest(".ww-rail") || btn.closest("#ffe-settings-modal")) continue;
      const lbl = (btn.getAttribute("aria-label") || "").trim();
      if (!lbl || !re.test(lbl)) continue;
      if (wantUnmute && NATIVE_MUTE_RE.test(lbl)) continue;
      const r = btn.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      if (!scope && (r.bottom < 0 || r.top > window.innerHeight || r.right < 0 || r.left > window.innerWidth)) continue;
      try {
        suppressDrawerAutoClose = true;
        btn.click();
        clicked = true;
        break;
      } catch {
      } finally {
        suppressDrawerAutoClose = false;
      }
    }
    return clicked;
  }

  function unmuteVideoViaNativeButton(v) {
    if (!v || !v.isConnected || !v.muted) return false;
    const scope =
      v.closest('[data-pagelet*="Reel"], [role="article"], [aria-posinset], [role="dialog"]') ||
      v.parentElement?.parentElement ||
      v.parentElement;
    if (!scope) return false;
    return syncNativeMuteButton(true, scope);
  }

  const guardingVolume = new WeakSet();
  function applyVolumeTo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return;
    if (typeof isBlockedAdOrFilteredVideo === "function" && isBlockedAdOrFilteredVideo(v)) {
      if (typeof silenceVideoElement === "function") silenceVideoElement(v);
      return;
    }
    const vol = state.settings.volume;
    if (Math.abs(v.volume - vol) > 0.01) {
      guardingVolume.add(v);
      try {
        v.volume = vol;
      } catch {
      } finally {
        guardingVolume.delete(v);
      }
    }
  }
  function adoptVideo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return;
    if (state.buttons.volume) applyVolumeTo(v);
    if (typeof applySpeedTo === "function" && state.buttons.speed) applySpeedTo(v);
    if (typeof applyReelLoopPolicyTo === "function" && state.buttons.reelPauseOnEnd) applyReelLoopPolicyTo(v);
  }
  function refreshVideoList() {
    if (!state.isActivePage || !document.body) return;
    const list = document.querySelectorAll("video");
    for (let i = 0; i < list.length; i++) adoptVideo(list[i]);
  }
  function processAllVideos() {
    document.querySelectorAll("video").forEach(applyVolumeTo);
  }
  function handleVideoReady({target}) {
    adoptVideo(target);
  }
  function handleVolumeChange({target}) {
    if (state.buttons.volume && !guardingVolume.has(target)) applyVolumeTo(target);
  }

  /* === MODULE: src/modules/feed_actions.js === */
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

  /* === MODULE: src/modules/feed_engine.js === */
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

  /* === MODULE: src/modules/styles_layout.js === */
  function initStyleTag() {
    if (state.styleInjected) return;
    const style = document.createElement("style");
    style.id = "fb-worker-wisdom-multicolumn";
    style.textContent = "";
    (document.head || document.documentElement).appendChild(style);
    resources.styleTag = style;
    const ui = document.createElement("style");
    ui.id = "fb-worker-wisdom-ui";
    ui.textContent = [
      ".ww-rail{scrollbar-width:thin;scrollbar-color:#6B8E9F #EAEBED}",
      ".ww-rail::-webkit-scrollbar{width:6px}",
      ".ww-rail::-webkit-scrollbar-track{background:#EAEBED;border-radius:3px}",
      ".ww-rail::-webkit-scrollbar-thumb{background:#6B8E9F;border-radius:3px}",
      ".ww-rail::-webkit-scrollbar-thumb:hover{background:#5A7C8D}",
      ".ffe-cat-wrap{position:relative;display:flex;align-items:center}",
      ".ffe-cat-btn{position:relative;padding:8px 0;width:40px;height:38px;border:1px solid #E2E8F0;border-radius:8px;cursor:pointer;font-size:17px;line-height:1;display:flex;align-items:center;justify-content:center;background:#FFFFFF;color:#2D3748;transition:background .15s ease,border-color .15s ease}",
      ".ffe-cat-btn:hover{background:#F2F4F7;border-color:#CBD5E0}",
      ".ffe-cat-btn.ffe-cat-active{background:#6B8E9F;color:#FFFFFF;border-color:#5A7C8D}",
      ".ffe-cat-dot{position:absolute;top:4px;right:4px;width:7px;height:7px;border-radius:50%;background:#7D9D8B;display:none}",
      ".ffe-cat-btn.ffe-cat-has-on .ffe-cat-dot{display:block}",
      ".ffe-cat-btn.ffe-cat-active .ffe-cat-dot{background:#FFFFFF}",
      ".ffe-drawer{position:fixed;left:64px;z-index:10000;display:none;flex-direction:row;align-items:center;gap:8px;padding:8px 12px;background:rgba(247,248,250,0.97);border:1px solid #CBD5E0;border-radius:12px;box-shadow:0 10px 28px rgba(45,55,72,0.16);backdrop-filter:blur(8px);max-width:calc(100vw - 84px);overflow-x:auto;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif}",
      ".ffe-drawer.ffe-drawer-open{display:flex}",
      ".ffe-drawer-title{font-size:11.5px;font-weight:700;color:#6B8E9F;white-space:nowrap;padding-right:8px;border-right:1px solid #E2E8F0;margin-right:2px}",
      ".ffe-drawer-cell{display:flex;flex-direction:column;align-items:center;gap:4px;flex:0 0 auto}",
      ".ffe-modal-backdrop{position:fixed;inset:0;z-index:10050;background:rgba(234,235,237,0.74);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif}",
      ".ffe-modal-card{width:100%;max-width:560px;max-height:86vh;background:#F7F8FA;color:#2D3748;border:1px solid #E2E8F0;border-radius:14px;box-shadow:0 14px 36px rgba(45,55,72,0.14);display:flex;flex-direction:column;overflow:hidden}",
      ".ffe-modal-header{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;background:#FFFFFF;border-bottom:1px solid #E2E8F0}",
      ".ffe-modal-title{margin:0;font-size:16px;font-weight:700;color:#2D3748}",
      ".ffe-modal-subtitle{margin-top:3px;font-size:12px;color:#718096}",
      ".ffe-btn-icon{background:#F2F4F7;color:#2D3748;border:1px solid #E2E8F0;border-radius:8px;width:32px;height:32px;cursor:pointer;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center}",
      ".ffe-btn-icon:hover{background:#E2E8F0}",
      ".ffe-modal-body{padding:16px 20px;overflow-y:auto;display:flex;flex-direction:column;gap:14px}",
      ".ffe-section{background:#FFFFFF;border:1px solid #E2E8F0;border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;gap:10px}",
      ".ffe-section-title{font-size:13px;font-weight:700;color:#6B8E9F;border-bottom:1px solid #F2F4F7;padding-bottom:6px}",
      ".ffe-setting-row{display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer}",
      ".ffe-setting-info{display:flex;flex-direction:column;gap:2px;flex:1}",
      ".ffe-setting-label{font-size:13px;font-weight:600;color:#2D3748}",
      ".ffe-setting-desc{font-size:11.5px;color:#718096;line-height:1.4}",
      ".ffe-checkbox{width:18px;height:18px;accent-color:#7D9D8B;cursor:pointer;flex:0 0 auto}",
      ".ffe-select{background:#F7F8FA;color:#2D3748;border:1px solid #CBD5E0;border-radius:6px;padding:6px 10px;font-size:12.5px;font-weight:600;cursor:pointer}",
      ".ffe-textarea{width:100%;box-sizing:border-box;background:#F7F8FA;color:#2D3748;border:1px solid #CBD5E0;border-radius:8px;padding:8px 10px;font-size:12.5px;resize:vertical;font-family:inherit}",
      ".ffe-inline-actions{display:flex;align-items:center;justify-content:space-between;gap:10px}",
      ".ffe-status-badge{font-size:12px;color:#718096;background:#F2F4F7;padding:4px 8px;border-radius:6px}",
      ".ffe-modal-footer{display:flex;align-items:center;justify-content:space-between;padding:12px 20px;background:#FFFFFF;border-top:1px solid #E2E8F0}",
      ".ffe-btn-primary{background:#6B8E9F;color:#FFFFFF;border:none;border-radius:8px;padding:7px 14px;font-size:13px;font-weight:600;cursor:pointer}",
      ".ffe-btn-primary:hover{background:#5A7C8D}",
      ".ffe-btn-secondary{background:#F2F4F7;color:#2D3748;border:1px solid #CBD5E0;border-radius:8px;padding:7px 14px;font-size:13px;font-weight:600;cursor:pointer}",
      ".ffe-btn-secondary:hover{background:#E2E8F0}",
    ].join("");
    (document.head || document.documentElement).appendChild(ui);
    resources.uiStyleTag = ui;
    state.styleInjected = true;
  }
  function generateMultiColumnCSS() {
    const sidebarActiveCSS =
      ".xxzkxad.x9e5oc1,.xh78kpn.xcoz2nd.x2bj2ny,.x1vjfegm.x2lah0s.xeuugli{max-width:var(--sidebar-width);min-width:var(--sidebar-width);position:absolute;z-index:1}" +
      ".x1v0nzow.x1ceravr.x17zi3g0.xvue9z.x193iq5w,.x1xwk8fm.x193iq5w,.xsfy40s.x1miatn0.x9f619{width:calc(110% - var(--sidebar-width));margin-right:-60px}";
    const sidebarInactiveCSS =
      ".xxzkxad.x9e5oc1,.xh78kpn.xcoz2nd.x2bj2ny,.x1vjfegm.x2lah0s.xeuugli{max-width:none;min-width:0;position:static;z-index:auto}" +
      ".x1v0nzow.x1ceravr.x17zi3g0.xvue9z.x193iq5w,.x1xwk8fm.x193iq5w,.xsfy40s.x1miatn0.x9f619{width:auto;margin-right:0}";
    const sidebarCSS = state.buttons.sidebar ? sidebarActiveCSS : sidebarInactiveCSS;
    const heightVal = state.buttons.height ? state.settings.maxHeight : CONFIG.DEFAULT_MAX_HEIGHT;
    const root = `:root{--column-count:${state.settings.columns};--column-gap:${CONFIG.COLUMN_GAP}px;--max-post-height:${heightVal}vh;--sidebar-width:60px}`;
    const containerMaxWidth =
      ".xornbnt.x1t2pt76.xylbxtu.x1q0g3np.xozqiw3.x1cy8zhl.x1qughib.xeuugli.xs83m0k.x1iyjqo2.x1r8uery.x1n2onr6.x78zum5.x1ja2u2z.x9f619," +
      ".x1t2pt76.x78zum5.xs83m0k.x1iyjqo2.x1r8uery.xeuugli.x193iq5w.xdt5ytf.x1ja2u2z.x1n2onr6.x9f619{max-width:100%}";
    const flexContainer =
      ".x6o7n8i.x1unhpq9.x1hc1fzr>div>div,.x1xwk8fm.x193iq5w{display:flex;flex-wrap:wrap;gap:var(--column-gap);justify-content:flex-start;align-content:flex-start;overflow-anchor:auto}";
    const flexItem = `${CONFIG.FLEX_ITEM_SELECTOR}{width:calc((100% - (var(--column-gap)*(var(--column-count) - 1)))/var(--column-count));max-height:var(--max-post-height);overflow-y:auto;overflow-x:hidden;overflow-anchor:auto;scrollbar-width:thin;scrollbar-color:#1877f2 rgba(120,130,150,.25)}`;
    const hideElements =
      ".x1daaz14.x1t2pt76,.xwib8y2.x1y1aw1k.xwya9rg,.xq1tmr.xvue9z>.x1yztbdb{display:none}";
    return root + sidebarCSS + containerMaxWidth + flexContainer + flexItem + hideElements;
  }
  function applyMultiColumnCSS() {
    initStyleTag();
    if (state.isActivePage && state.buttons.columns) {
      resources.styleTag.disabled = false;
      const css = generateMultiColumnCSS();
      if (resources.styleTag.textContent !== css) resources.styleTag.textContent = css;
    } else {
      resources.styleTag.disabled = true;
    }
    invalidateRects();
  }

  /* === MODULE: src/ui/settings_modal.js === */
  function isZhLocale() {
    const docLang = (document.documentElement?.lang || "").toLowerCase();
    if (docLang) return docLang.startsWith("zh");
    const navLang = (navigator.language || "").toLowerCase();
    return navLang.startsWith("zh");
  }

  function getSettingsI18n() {
    if (isZhLocale()) {
      return {
        ariaLabel: "Facebook 全能淨化與多欄增強器 進階設定",
        title: "⚙️ Facebook 全能淨化與多欄增強器 — 進階設定",
        subtitle: "v3.0.1 控制中心｜所有設定即時生效並自動儲存",
        closeTitle: "關閉設定視窗",
        lightboxModeLabel: "媒體檢視觸發方式（貼文／留言區）",
        lightboxModeDesc: "自游標靜止起算觸發進入官方媒體頁（預設 800ms，媒體抽屜可調 400~1200ms）；雙擊或按 ESC 關閉",
        optHover: "游標靜止自動開啟（預設 800ms，抽屜可調）",
        optShift: "按住 Shift + 懸停展開",
        optButton: "僅點擊右上角 🔍 按鈕",
        commentSectionTitle: "留言排序偏好與快捷鍵",
        commentSortLabel: "預設留言排序目標",
        commentSortDesc: "燈箱內按 Insert 觸發偏好排序，Ctrl+Insert 反轉切換（所有留言 ↔ 最新留言）",
        optAll: "所有留言 (All)",
        optNewest: "最新留言 (Newest)",
        kwSectionTitle: "關鍵字黑名單（以逗號或換行分隔）",
        kwPlaceholder: "例如：抽獎, 限時優惠, 業配文（輸入後點擊下方套用）",
        kwCount: (n) => `目前規則：${n} 筆`,
        kwApplied: (n, h) => `已套用：${n} 筆規則（已過濾 ${h} 則）`,
        kwApplyBtn: "套用關鍵字",
        resetBtn: "重置進階設定",
        resetDone: "已重置為預設值",
        doneBtn: "完成並關閉",
        sections: [
          {
            title: "介面淨化與播放體驗",
            items: [
              { key: "expandVirtualBuffer", label: "擴大 4 欄虛擬捲動緩衝區（延緩回捲空白）", desc: "延緩 FB 卸載已滑過的貼文（深度瀏覽仍受限於 FB 原生虛擬化回收，切換後重新整理生效）" },
              { key: "videoSeekBar", label: "影片／Reels 底部可點擊進度條", desc: "於播放或懸浮中的影片底部顯示可點擊／拖曳進度條與時間預覽（點擊不觸發暫停）" },
              { key: "reelsAutoOpenComments", label: "Photo／Video／Reel 預設自動展開右側留言串", desc: "開啟時自動展開右側留言欄（預設）；關閉時三種媒體檢視頁一律隱藏右側留言欄" },
              { key: "mediaCenterToast", label: "Photo／Video／Reel 頁面中央浮現 3 秒提示膠囊", desc: "進入媒體頁或切換輪播時於畫面中央顯示大字提示；取消勾選後不顯示且不占用倒數秒數" },
              { key: "reelsTitleHide", label: "Reels 播放時自動隱藏標題遮罩", desc: "播放 Reels 時淡出標題文字，暫停或移入滑鼠時恢復" },
              { key: "cleanRightRail", label: "隱藏右側欄（贊助／聯絡人／群聊）", desc: "移除右側欄區塊，釋放橫向瀏覽空間" },
              { key: "cleanMarketplaceTab", label: "隱藏頂部「商店」頁籤", desc: "隱藏頂部導覽列的 Marketplace 入口" },
              { key: "cleanLeftFooter", label: "隱藏左側欄頁尾條款", desc: "移除側邊欄底部服務條款與隱私連結" },
              { key: "hideStoriesReels", label: "隱藏首頁限時動態與 Reels 推薦區塊", desc: "隱藏動態牆中的限時動態與短片推薦橫列" },
            ],
          },
          {
            title: "訪客防護與網址淨化",
            items: [
              { key: "removeLoginWall", label: "訪客模式去登入牆與捲動解鎖", desc: "未登入瀏覽公開貼文時隱藏登入彈窗並恢復捲動" },
              { key: "sanitizeLinks", label: "外連網址淨化（去跳轉與追蹤碼）", desc: "自動展開 l.facebook.com 跳轉並移除 fbclid 追蹤參數" },
            ],
          },
          {
            title: "內容淨化與黑名單過濾",
            items: [
              { key: "hideMetaAI", label: "隱藏 Meta AI 提示與 AI 標記卡片", desc: "以非破壞方式隱藏 Meta AI 推薦與詢問卡片" },
              { key: "hidePYMK", label: "隱藏「你可能認識的人」區塊", desc: "過濾動態牆中的好友推薦卡片" },
              { key: "keywordFilter", label: "啟用自訂關鍵字黑名單過濾", desc: "命中下方關鍵字之貼文自動隱藏（不破壞捲動）" },
            ],
          },
        ],
      };
    }
    return {
      ariaLabel: "FB Feed Enhancer Advanced Settings",
      title: "⚙️ Facebook All-in-One Cleaner & Enhancer — Settings",
      subtitle: "v3.0.1 Control Center | Changes apply immediately and auto-save",
      closeTitle: "Close settings",
      lightboxModeLabel: "Media Viewer Trigger Mode (Posts & Comments)",
      lightboxModeDesc: "Opens native media page after pointer rests still (default 800ms, 400-1200ms in Media drawer); double-click or press ESC to close",
      optHover: "Still-hover auto-open (Default 800ms)",
      optShift: "Hold Shift + Hover",
      optButton: "Click top-right 🔍 button only",
      commentSectionTitle: "Comment Sorting & Hotkeys",
      commentSortLabel: "Default comment sort target",
      commentSortDesc: "Press Insert inside a post dialog to trigger preferred sort, or Ctrl+Insert to toggle (All ↔ Newest)",
      optAll: "All comments",
      optNewest: "Newest comments",
      kwSectionTitle: "Keyword Blacklist (comma or newline separated)",
      kwPlaceholder: "e.g. giveaway, sponsored, promo (click Apply below)",
      kwCount: (n) => `Active rules: ${n}`,
      kwApplied: (n, h) => `Applied: ${n} rules (${h} hidden)`,
      kwApplyBtn: "Apply Keywords",
      resetBtn: "Reset Advanced Settings",
      resetDone: "Reset to defaults",
      doneBtn: "Done & Close",
      sections: [
        {
          title: "UI Cleaner & Playback",
          items: [
            { key: "expandVirtualBuffer", label: "Expand virtual scroll buffer (mitigate blank scrollback)", desc: "Delays Facebook unloading scrolled posts in multi-column mode (deep scrollback still subject to FB virtualization; reload to apply)" },
            { key: "videoSeekBar", label: "Clickable bottom seek bar for Videos & Reels", desc: "Shows a clickable & draggable progress bar with time preview at the bottom of playing/hovered videos" },
            { key: "reelsAutoOpenComments", label: "Auto-expand right comments sidebar on Photo/Video/Reel", desc: "Shows/auto-opens the right comments sidebar when enabled (default); hides it on all three media views when disabled" },
            { key: "mediaCenterToast", label: "Show centered 3s hint capsule on Photo/Video/Reel", desc: "Displays large centered hints on media pages; uncheck to skip hints and start autoplay countdown immediately" },
            { key: "reelsTitleHide", label: "Auto-hide Reels title overlay during playback", desc: "Fades out Reels caption text while playing; restores on pause or hover" },
            { key: "cleanRightRail", label: "Hide Right Rail (Sponsored / Contacts / Chats)", desc: "Removes the right sidebar to maximize feed width" },
            { key: "cleanMarketplaceTab", label: "Hide top Marketplace tab", desc: "Hides the Marketplace shortcut in the top navigation bar" },
            { key: "cleanLeftFooter", label: "Hide left sidebar legal footer", desc: "Removes Privacy / Terms footer links in the left sidebar" },
            { key: "hideStoriesReels", label: "Hide Home Stories & Reels shelves", desc: "Hides Stories and Reels recommendation shelves on the home feed" },
          ],
        },
        {
          title: "Guest Protection & Link Sanitizer",
          items: [
            { key: "removeLoginWall", label: "Guest login-wall bypass & scroll unlock", desc: "Hides forced login popups and restores scrolling when logged out" },
            { key: "sanitizeLinks", label: "Sanitize external links (unwrap & strip trackers)", desc: "Unwraps l.facebook.com redirects and strips fbclid / tracking params" },
          ],
        },
        {
          title: "Content Filters & Keyword Blacklist",
          items: [
            { key: "hideMetaAI", label: "Hide Meta AI prompts & AI-labeled cards", desc: "Non-destructively hides Meta AI suggestion and prompt cards" },
            { key: "hidePYMK", label: 'Hide "People you may know" cards', desc: "Filters friend suggestion cards from the feed" },
            { key: "keywordFilter", label: "Enable custom keyword blacklist filter", desc: "Hides posts matching the keywords below without breaking scroll" },
          ],
        },
      ],
    };
  }

  function applySettingsChange(key) {
    if (key === "cleanRightRail" || key === "cleanMarketplaceTab" || key === "cleanLeftFooter" || key === "hideStoriesReels") {
      applyCleanerCSS();
    } else if (key === "reelsTitleHide") {
      if (!state.buttons.reelsTitleHide) clearAllReelPlayingStates();
    } else if (key === "reelsAutoOpenComments") {
      if (typeof syncNativeMediaViewerToolbar === "function") {
        syncNativeMediaViewerToolbar();
      }
    } else if (key === "videoSeekBar") {
      if (typeof syncVideoSeekBar === "function") syncVideoSeekBar();
    } else if (key === "removeLoginWall") {
      if (state.buttons.removeLoginWall) applyLoginWallRemoval();
    } else if (key === "sanitizeLinks") {
      if (state.buttons.sanitizeLinks && document.body) sanitizeLinksInRoot(document.body);
    } else if (key === "hideMetaAI" || key === "hidePYMK" || key === "keywordFilter") {
      applyExtraContentFilters();
    }
  }

  function resetAdvancedSettings() {
    const defaults = {
      expandVirtualBuffer: true,
      videoSeekBar: true,
      reelsAutoOpenComments: true,
      mediaCenterToast: true,
      reelsTitleHide: true,
      cleanRightRail: false,
      cleanMarketplaceTab: false,
      cleanLeftFooter: true,
      hideStoriesReels: false,
      removeLoginWall: true,
      sanitizeLinks: true,
      hideMetaAI: false,
      hidePYMK: false,
      keywordFilter: false,
    };
    for (const [k, v] of Object.entries(defaults)) {
      state.buttons[k] = v;
      GM_setValue(`${k}Enabled`, v);
    }
    state.settings.commentSortMode = "all";
    GM_setValue("commentSortMode", "all");
    state.settings.imageLightboxMode = "hover";
    GM_setValue("imageLightboxMode", "hover");
    state.settings.imageLightboxDelay = 800;
    GM_setValue("imageLightboxDelay", 800);
    state.settings.lightboxVideoLoop = false;
    GM_setValue("lightboxVideoLoop", false);
    state.settings.lightboxPhotoAutoSec = 2;
    GM_setValue("lightboxPhotoAutoSec", 2);
    state.settings.keywordBlacklist = "";
    GM_setValue("keywordBlacklist", "");

    applyCleanerCSS();
    if (!state.buttons.reelsTitleHide) clearAllReelPlayingStates();
    if (typeof syncVideoSeekBar === "function") syncVideoSeekBar();
    if (typeof syncNativeMediaViewerToolbar === "function") syncNativeMediaViewerToolbar();
    applyExtraContentFilters();
    if (state.buttons.sanitizeLinks && document.body) sanitizeLinksInRoot(document.body);
    syncSettingsModalValues();
    updateNumericLabels();
  }

  function syncSettingsModalValues() {
    const modal = resources.settingsModal;
    if (!modal || !modal.isConnected) return;
    const toggles = modal.querySelectorAll('input[type="checkbox"][data-ffe-key]');
    for (let i = 0; i < toggles.length; i++) {
      const key = toggles[i].getAttribute("data-ffe-key");
      if (key && key in state.buttons) {
        toggles[i].checked = !!state.buttons[key];
      }
    }
    const sortSelect = modal.querySelector("#ffe-comment-sort-mode");
    if (sortSelect) {
      sortSelect.value = state.settings.commentSortMode === "newest" ? "newest" : "all";
    }
    const lbSelect = modal.querySelector("#ffe-image-lightbox-mode");
    if (lbSelect) {
      const m = state.settings.imageLightboxMode;
      lbSelect.value = (m === "shift" || m === "button") ? m : "hover";
    }
    const kwTextarea = modal.querySelector("#ffe-keyword-blacklist");
    if (kwTextarea) {
      kwTextarea.value = typeof state.settings.keywordBlacklist === "string" ? state.settings.keywordBlacklist : "";
    }
  }

  function createSettingsModal() {
    const currentLang = isZhLocale() ? "zh" : "en";
    if (resources.settingsModal && resources.settingsModal.isConnected) {
      if (resources.settingsModal.getAttribute("data-ffe-lang") === currentLang) {
        return resources.settingsModal;
      }
      resources.settingsModal.remove();
      resources.settingsModal = null;
    }
    if (!document.body) return null;

    const t = getSettingsI18n();
    const backdrop = document.createElement("div");
    backdrop.id = "ffe-settings-modal";
    backdrop.className = "ffe-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", t.ariaLabel);
    backdrop.setAttribute("data-ffe-lang", currentLang);
    backdrop.style.display = "none";

    const card = document.createElement("div");
    card.className = "ffe-modal-card";

    // Header
    const header = document.createElement("div");
    header.className = "ffe-modal-header";
    const titleWrap = document.createElement("div");
    const h2 = document.createElement("h2");
    h2.className = "ffe-modal-title";
    h2.textContent = t.title;
    const sub = document.createElement("div");
    sub.className = "ffe-modal-subtitle";
    sub.textContent = t.subtitle;
    titleWrap.appendChild(h2);
    titleWrap.appendChild(sub);

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.id = "ffe-settings-close";
    closeBtn.className = "ffe-btn-icon";
    closeBtn.textContent = "✕";
    closeBtn.title = t.closeTitle;
    registerEventListener(closeBtn, "click", () => toggleSettingsModal(false));

    header.appendChild(titleWrap);
    header.appendChild(closeBtn);
    card.appendChild(header);

    // Body
    const body = document.createElement("div");
    body.className = "ffe-modal-body";

    for (let s = 0; s < t.sections.length; s++) {
      const sec = t.sections[s];
      const sectionEl = document.createElement("div");
      sectionEl.className = "ffe-section";
      const secTitle = document.createElement("div");
      secTitle.className = "ffe-section-title";
      secTitle.textContent = sec.title;
      sectionEl.appendChild(secTitle);

      for (let i = 0; i < sec.items.length; i++) {
        const item = sec.items[i];
        const row = document.createElement("label");
        row.className = "ffe-setting-row";

        const info = document.createElement("div");
        info.className = "ffe-setting-info";
        const nameEl = document.createElement("div");
        nameEl.className = "ffe-setting-label";
        nameEl.textContent = item.label;
        const descEl = document.createElement("div");
        descEl.className = "ffe-setting-desc";
        descEl.textContent = item.desc;
        info.appendChild(nameEl);
        info.appendChild(descEl);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "ffe-checkbox";
        checkbox.setAttribute("data-ffe-key", item.key);
        checkbox.checked = !!state.buttons[item.key];
        registerEventListener(checkbox, "change", () => {
          state.buttons[item.key] = checkbox.checked;
          GM_setValue(`${item.key}Enabled`, checkbox.checked);
          applySettingsChange(item.key);
        });

        row.appendChild(info);
        row.appendChild(checkbox);
        sectionEl.appendChild(row);
      }
      body.appendChild(sectionEl);
    }

    // 留言排序偏好區塊
    const commentSec = document.createElement("div");
    commentSec.className = "ffe-section";
    const commentTitle = document.createElement("div");
    commentTitle.className = "ffe-section-title";
    commentTitle.textContent = t.commentSectionTitle;
    commentSec.appendChild(commentTitle);

    const sortRow = document.createElement("div");
    sortRow.className = "ffe-setting-row";
    const sortInfo = document.createElement("div");
    sortInfo.className = "ffe-setting-info";
    const sortLabel = document.createElement("div");
    sortLabel.className = "ffe-setting-label";
    sortLabel.textContent = t.commentSortLabel;
    const sortDesc = document.createElement("div");
    sortDesc.className = "ffe-setting-desc";
    sortDesc.textContent = t.commentSortDesc;
    sortInfo.appendChild(sortLabel);
    sortInfo.appendChild(sortDesc);

    const sortSelect = document.createElement("select");
    sortSelect.id = "ffe-comment-sort-mode";
    sortSelect.className = "ffe-select";
    const optAll = document.createElement("option");
    optAll.value = "all";
    optAll.textContent = t.optAll;
    const optNewest = document.createElement("option");
    optNewest.value = "newest";
    optNewest.textContent = t.optNewest;
    sortSelect.appendChild(optAll);
    sortSelect.appendChild(optNewest);
    sortSelect.value = state.settings.commentSortMode === "newest" ? "newest" : "all";
    registerEventListener(sortSelect, "change", () => {
      const val = sortSelect.value === "newest" ? "newest" : "all";
      state.settings.commentSortMode = val;
      GM_setValue("commentSortMode", val);
    });

    sortRow.appendChild(sortInfo);
    sortRow.appendChild(sortSelect);
    commentSec.appendChild(sortRow);

    // 圖片幻燈片觸發模式下拉
    const lbRow = document.createElement("div");
    lbRow.className = "ffe-setting-row";
    const lbInfo = document.createElement("div");
    lbInfo.className = "ffe-setting-info";
    const lbLabel = document.createElement("div");
    lbLabel.className = "ffe-setting-label";
    lbLabel.textContent = t.lightboxModeLabel;
    const lbDesc = document.createElement("div");
    lbDesc.className = "ffe-setting-desc";
    lbDesc.textContent = t.lightboxModeDesc;
    lbInfo.appendChild(lbLabel);
    lbInfo.appendChild(lbDesc);

    const lbSelect = document.createElement("select");
    lbSelect.id = "ffe-image-lightbox-mode";
    lbSelect.className = "ffe-select";
    const lbOpts = [
      ["hover", t.optHover],
      ["shift", t.optShift],
      ["button", t.optButton],
    ];
    for (let i = 0; i < lbOpts.length; i++) {
      const opt = document.createElement("option");
      opt.value = lbOpts[i][0];
      opt.textContent = lbOpts[i][1];
      lbSelect.appendChild(opt);
    }
    const curLbMode = state.settings.imageLightboxMode;
    lbSelect.value = (curLbMode === "shift" || curLbMode === "button") ? curLbMode : "hover";
    registerEventListener(lbSelect, "change", () => {
      const v = lbSelect.value;
      const safe = (v === "shift" || v === "button") ? v : "hover";
      state.settings.imageLightboxMode = safe;
      GM_setValue("imageLightboxMode", safe);
      if (typeof hideZoomTriggerButton === "function") hideZoomTriggerButton();
      if (typeof clearHoverTriggerTimer === "function") clearHoverTriggerTimer();
      updateNumericLabels();
    });
    lbRow.appendChild(lbInfo);
    lbRow.appendChild(lbSelect);
    commentSec.appendChild(lbRow);

    body.appendChild(commentSec);

    // 關鍵字黑名單輸入區
    const kwSec = document.createElement("div");
    kwSec.className = "ffe-section";
    const kwTitle = document.createElement("div");
    kwTitle.className = "ffe-section-title";
    kwTitle.textContent = t.kwSectionTitle;
    kwSec.appendChild(kwTitle);

    const kwArea = document.createElement("textarea");
    kwArea.id = "ffe-keyword-blacklist";
    kwArea.className = "ffe-textarea";
    kwArea.rows = 3;
    kwArea.placeholder = t.kwPlaceholder;
    kwArea.value = typeof state.settings.keywordBlacklist === "string" ? state.settings.keywordBlacklist : "";

    const kwActions = document.createElement("div");
    kwActions.className = "ffe-inline-actions";
    const kwStatus = document.createElement("span");
    kwStatus.id = "ffe-kw-status";
    kwStatus.className = "ffe-status-badge";
    kwStatus.textContent = t.kwCount(parseKeywordBlacklist().length);

    const applyKwBtn = document.createElement("button");
    applyKwBtn.type = "button";
    applyKwBtn.id = "ffe-apply-keywords";
    applyKwBtn.className = "ffe-btn-primary";
    applyKwBtn.textContent = t.kwApplyBtn;
    registerEventListener(applyKwBtn, "click", () => {
      state.settings.keywordBlacklist = kwArea.value;
      GM_setValue("keywordBlacklist", kwArea.value);
      const count = parseKeywordBlacklist().length;
      const hidden = applyExtraContentFilters();
      kwStatus.textContent = t.kwApplied(count, hidden);
    });

    kwActions.appendChild(kwStatus);
    kwActions.appendChild(applyKwBtn);
    kwSec.appendChild(kwArea);
    kwSec.appendChild(kwActions);
    body.appendChild(kwSec);

    card.appendChild(body);

    // Footer
    const footer = document.createElement("div");
    footer.className = "ffe-modal-footer";
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.id = "ffe-reset-settings";
    resetBtn.className = "ffe-btn-secondary";
    resetBtn.textContent = t.resetBtn;
    registerEventListener(resetBtn, "click", () => {
      resetAdvancedSettings();
      kwStatus.textContent = t.resetDone;
    });

    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.id = "ffe-settings-done";
    doneBtn.className = "ffe-btn-primary";
    doneBtn.textContent = t.doneBtn;
    registerEventListener(doneBtn, "click", () => toggleSettingsModal(false));

    footer.appendChild(resetBtn);
    footer.appendChild(doneBtn);
    card.appendChild(footer);

    backdrop.appendChild(card);
    registerEventListener(backdrop, "click", (e) => {
      if (e.target === backdrop) toggleSettingsModal(false);
    });

    document.body.appendChild(backdrop);
    resources.settingsModal = backdrop;
    return backdrop;
  }

  function toggleSettingsModal(forceOpen = null) {
    const modal = createSettingsModal();
    if (!modal) return false;
    const isCurrentlyOpen = modal.style.display === "flex";
    const nextOpen = typeof forceOpen === "boolean" ? forceOpen : !isCurrentlyOpen;
    if (nextOpen) {
      syncSettingsModalValues();
      modal.style.display = "flex";
      modal.classList.add("ffe-modal-open");
    } else {
      modal.style.display = "none";
      modal.classList.remove("ffe-modal-open");
    }
    if (resources.settingsBtn) {
      updateButtonStyle(resources.settingsBtn, nextOpen);
    }
    return nextOpen;
  }

  /* === MODULE: src/ui/control_panel.js === */
  function updateButtonStyle(btn, isActive) {
    btn.style.backgroundColor = isActive ? "#7D9D8B" : "#E5E7EB";
    btn.style.color = isActive ? "#FFFFFF" : "#2D3748";
  }
  function createValueLabel(id) {
    const el = document.createElement("div");
    if (id) el.id = id;
    Object.assign(el.style, {
      width: "40px",
      textAlign: "center",
      fontSize: "10px",
      lineHeight: "1.1",
      fontFamily: "ui-monospace,monospace",
      fontWeight: "bold",
      color: "#6B8E9F",
      whiteSpace: "nowrap",
    });
    return el;
  }
  function updateNumericLabels() {
    const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
    if (resources.colLabel?.isConnected) {
      resources.colLabel.textContent = isZh ? `${state.settings.columns}欄` : `${state.settings.columns}col`;
      resources.colLabel.style.color = state.buttons.columns ? "#6B8E9F" : "#718096";
    }
    if (resources.heightLabel?.isConnected) {
      resources.heightLabel.textContent = `${state.settings.maxHeight}vh`;
      resources.heightLabel.style.color = state.buttons.height ? "#6B8E9F" : "#718096";
    }
    if (resources.volLabel?.isConnected) {
      resources.volLabel.textContent = `${Math.round(state.settings.volume * 100)}%`;
      resources.volLabel.style.color = state.buttons.volume ? "#6B8E9F" : "#718096";
    }
    if (resources.speedLabel?.isConnected) {
      resources.speedLabel.textContent = `${Number(state.settings.playbackRate).toFixed(2).replace(/\.00$/, ".0").replace(/(\.\d)0$/, "$1")}x`;
      resources.speedLabel.style.color = state.buttons.speed ? "#6B8E9F" : "#718096";
    }
    if (resources.lightboxLabel?.isConnected) {
      const m = state.settings.imageLightboxMode;
      const d = typeof clampHoverTriggerDelay === "function" ? clampHoverTriggerDelay(state.settings.imageLightboxDelay) : 800;
      resources.lightboxLabel.textContent = !state.buttons.imageLightbox
        ? "off"
        : m === "shift"
          ? "Shift"
          : m === "button"
            ? "🔍"
            : `${d}ms`;
      resources.lightboxLabel.style.color = state.buttons.imageLightbox ? "#6B8E9F" : "#718096";
    }
  }
  function updatePadLabel() {
    if (resources.padBtn?.isConnected) {
      resources.padBtn.title = `游標觸發範圍 ${state.settings.hoverPad}px（僅貼文）/ Post-only hover pad`;
    }
    if (resources.padLabel?.isConnected) {
      resources.padLabel.textContent = state.buttons.hoverPad ? `${state.settings.hoverPad}px` : "off";
      resources.padLabel.style.color = state.buttons.hoverPad ? "#6B8E9F" : "#718096";
    }
  }
  function updateModeLabels() {
    if (resources.likeBtn?.isConnected) {
      resources.likeBtn.title = state.buttons.autoLikePost
        ? "游標自動點讚（僅留言）/ Hover like (comments only)"
        : "游標自動點讚 / Hover auto-like";
    }
    if (resources.expandBtn?.isConnected) {
      resources.expandBtn.title = state.buttons.postExpand
        ? "自動展開留言／回覆／更多留言（游標展開已停用）/ Comments, replies and more-comments auto-expand"
        : "自動展開留言／回覆／更多留言 / Comments, replies and more-comments auto-expand";
    }
    updateNumericLabels();
    updateCategoryDots();
  }
  function updateCategoryDots() {
    const map = {
      layout: state.buttons.sidebar || state.buttons.columns || state.buttons.height,
      feed: state.buttons.preventRefresh || state.buttons.allComments || state.buttons.postExpand || state.buttons.otherExpand || state.buttons.adHide || state.buttons.hideSuggested || state.buttons.like || state.buttons.autoLikePost || state.buttons.hoverPad,
      media: state.buttons.volume || state.buttons.speed || state.buttons.imageLightbox || state.buttons.videoHotkeys || state.buttons.reelPauseOnEnd,
    };
    for (const [cat, hasOn] of Object.entries(map)) {
      const btn = resources.drawerTriggers?.[cat];
      if (btn?.isConnected) {
        btn.classList.toggle("ffe-cat-has-on", !!hasOn);
      }
    }
  }
  function closeAllDrawers() {
    resources.activeDrawer = null;
    for (const [cat, drawer] of Object.entries(resources.drawerContainers || {})) {
      if (drawer?.isConnected) {
        drawer.classList.remove("ffe-drawer-open");
        drawer.style.display = "none";
      }
      const trig = resources.drawerTriggers?.[cat];
      if (trig?.isConnected) trig.classList.remove("ffe-cat-active");
    }
  }
  function toggleDrawer(cat) {
    const drawer = resources.drawerContainers?.[cat];
    const trig = resources.drawerTriggers?.[cat];
    if (!drawer || !trig) return false;
    const willOpen = resources.activeDrawer !== cat;
    closeAllDrawers();
    if (willOpen) {
      const r = trig.getBoundingClientRect();
      const topPos = Math.max(12, Math.min(window.innerHeight - 96, r.top - 10));
      drawer.style.top = `${Math.round(topPos)}px`;
      drawer.style.display = "flex";
      drawer.classList.add("ffe-drawer-open");
      trig.classList.add("ffe-cat-active");
      resources.activeDrawer = cat;
    }
    return willOpen;
  }
  function createSmallButton(text, action) {
    const btn = document.createElement("button");
    Object.assign(btn.style, {
      padding: "2px 0",
      border: "1px solid #CBD5E0",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "12px",
      width: "19px",
      textAlign: "center",
      backgroundColor: "#F2F4F7",
      color: "#2D3748",
      lineHeight: "1",
    });
    btn.textContent = text;
    registerEventListener(btn, "click", action);
    return btn;
  }
  function createControlGroup(buttons) {
    const group = document.createElement("div");
    Object.assign(group.style, {
      display: "flex",
      justifyContent: "space-between",
      width: "40px",
      gap: "2px",
    });
    for (let i = 0; i < buttons.length; i++) group.append(buttons[i]);
    return group;
  }
  function createDrawerCell(elements) {
    const cell = document.createElement("div");
    cell.className = "ffe-drawer-cell";
    for (let i = 0; i < elements.length; i++) cell.appendChild(elements[i]);
    return cell;
  }
  let outsideDrawerListenerBound = false;
  function createControlPanel() {
    if (!state.isActivePage || !document.body) return;
    if (state.panelCreated && resources.panel?.isConnected) return;
    if (resources.panel && !resources.panel.isConnected) {
      for (const drawer of Object.values(resources.drawerContainers || {})) {
        if (drawer?.isConnected) drawer.remove();
      }
      resources.panel = null;
      resources.drawerContainers = {};
      resources.drawerTriggers = {};
      resources.activeDrawer = null;
      resources.padBtn = null;
      resources.padLabel = null;
      resources.colLabel = null;
      resources.heightLabel = null;
      resources.volLabel = null;
      resources.speedLabel = null;
      resources.lightboxLabel = null;
      resources.likeBtn = null;
      resources.expandBtn = null;
      resources.settingsBtn = null;
      state.panelCreated = false;
    }

    const panel = document.createElement("div");
    panel.className = "ww-rail";
    panel.id = "ffe-dock";
    Object.assign(panel.style, {
      position: "fixed",
      left: "8px",
      bottom: "36px",
      zIndex: "9999",
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      backgroundColor: "rgba(247,248,250,0.95)",
      border: "1px solid #CBD5E0",
      boxShadow: "0 6px 20px rgba(45,55,72,0.14)",
      backdropFilter: "blur(6px)",
      padding: "8px",
      borderRadius: "12px",
    });

    const createIconButton = (icon, key, action, title = "", id = "") => {
      const btn = document.createElement("button");
      if (id) btn.id = id;
      Object.assign(btn.style, {
        padding: "8px 0",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "bold",
        width: "40px",
        textAlign: "center",
        fontSize: "16px",
        lineHeight: "1",
        flex: "0 0 auto",
      });
      btn.textContent = icon;
      btn.title = title;
      btn.setAttribute("data-ffe-btn", key);
      const handler = () => {
        state.buttons[key] = !state.buttons[key];
        GM_setValue(`${key}Enabled`, state.buttons[key]);
        updateButtonStyle(btn, state.buttons[key]);
        action?.();
        updateModeLabels();
      };
      registerEventListener(btn, "click", handler);
      updateButtonStyle(btn, state.buttons[key]);
      return btn;
    };

    // === 1. 版面與排版抽屜元件（精簡移除無感 ↔️，新增即時數值標籤） ===
    const sidebarBtn = createIconButton("📐", "sidebar", applyMultiColumnCSS, "側欄收縮 / Toggle sidebar");
    const columnBtn = createIconButton("🗂️", "columns", applyMultiColumnCSS, "多欄佈局 / Multi-column layout");
    const columnControlGroup = createControlGroup([
      createSmallButton("−", () => adjustColumnCount(-1)),
      createSmallButton("+", () => adjustColumnCount(1)),
    ]);
    const colLabel = createValueLabel("ffe-label-columns");
    resources.colLabel = colLabel;

    const heightBtn = createIconButton("↕️", "height", applyMultiColumnCSS, `高度控制（${CONFIG.HEIGHT_MIN}～${CONFIG.HEIGHT_MAX}vh，每次${CONFIG.HEIGHT_STEP}）/ Height control`);
    const heightControlGroup = createControlGroup([
      createSmallButton("−", () => adjustMaxHeight(-CONFIG.HEIGHT_STEP)),
      createSmallButton("+", () => adjustMaxHeight(CONFIG.HEIGHT_STEP)),
    ]);
    const heightLabel = createValueLabel("ffe-label-height");
    resources.heightLabel = heightLabel;

    // === 2. 自動互動與淨化抽屜元件 ===
    const preventRefreshBtn = createIconButton("🔒", "preventRefresh", null, "防止切換分頁自動重新整理 / Prevent auto-refresh on tab switch");
    const allCommentsBtn = createIconButton("📋", "allComments", () => { if (state.buttons.allComments) pump(true); }, "預設切換所有／最新留言（燈箱內按 Insert / Ctrl+Insert）/ Auto comment sort");
    const postExpandBtn = createIconButton("📖", "postExpand", () => { if (state.buttons.postExpand) { seedInteractives(); pump(true); } }, "貼文自動展開查看更多 / Auto-expand post See More");
    const expandBtn = createIconButton("💬", "otherExpand", () => { if (state.buttons.otherExpand) { seedInteractives(); pump(true); } }, "安全版自動展開留言（僅燈箱與單一貼文頁）/ Safe comment auto-expand");
    resources.expandBtn = expandBtn;
    const adHideBtn = createIconButton("🚫", "adHide", () => {
      seedInteractives();
      applyExtraContentFilters();
      syncCycleTimer(false);
      pump(true);
    }, "隱藏贊助文（0ms 直接過濾）/ Hide Sponsored posts (instant CSS)", "ffe-btn-ad-hide");
    const hideSuggestedBtn = createIconButton("🧭", "hideSuggested", () => {
      seedInteractives();
      applyExtraContentFilters();
      syncCycleTimer(false);
      pump(true);
    }, "隱藏推薦貼文（為你推薦／追蹤／加入）/ Hide Suggested posts (Follow/Join)", "ffe-btn-hide-suggested");
    const likeBtn = createIconButton("❤️", "like", () => { if (!state.buttons.like) state.pendingLike = null; }, "游標自動點讚 / Hover auto-like");
    resources.likeBtn = likeBtn;
    const autoLikePostBtn = createIconButton("👍", "autoLikePost", () => {
      state.pendingLike = null;
      seedInteractives();
      syncCycleTimer(true);
      pump(true);
    }, "貼文自動點讚（每4秒，排除留言與廣告）/ Auto-like posts every 4s");
    const hoverBtn = createIconButton("🎯", "hoverPad", updatePadLabel, "游標觸發範圍（僅貼文）/ Post-only hover pad");
    resources.padBtn = hoverBtn;
    const hoverControlGroup = createControlGroup([
      createSmallButton("−", () => adjustHoverPad(-CONFIG.HOVER_PAD_STEP)),
      createSmallButton("+", () => adjustHoverPad(CONFIG.HOVER_PAD_STEP)),
    ]);
    const padLabel = createValueLabel("ffe-label-pad");
    resources.padLabel = padLabel;

    // === 3. 影片與媒體抽屜元件（音量聯動、統一倍速、懸浮播放、PiP、快捷鍵、Reels 播完暫停） ===
    const volumeBtn = createIconButton(
      "🔊",
      "volume",
      () => {
        if (state.buttons.volume) {
          refreshVideoList();
          syncNativeMuteButton(true);
        } else {
          syncNativeMuteButton(false);
        }
      },
      "音量控制與靜音聯動 / Volume control & mute sync",
      "ffe-btn-volume",
    );
    const volumeControlGroup = createControlGroup([
      createSmallButton("−", () => adjustVolume(-0.1)),
      createSmallButton("+", () => adjustVolume(0.1)),
    ]);
    const volLabel = createValueLabel("ffe-label-volume");
    resources.volLabel = volLabel;

    const speedBtn = createIconButton(
      "⏩",
      "speed",
      () => {
        applySpeedToAllVideos();
      },
      "統一倍速控制（0.5x～3.0x，跨 Reels/Watch/Feed 記憶套用）/ Unified playback speed",
      "ffe-btn-speed",
    );
    const speedControlGroup = createControlGroup([
      createSmallButton("−", () => adjustPlaybackSpeed(-SPEED_STEP)),
      createSmallButton("+", () => adjustPlaybackSpeed(SPEED_STEP)),
    ]);
    const speedLabel = createValueLabel("ffe-label-speed");
    resources.speedLabel = speedLabel;

    const adjustLightboxDelay = (delta) => {
      const next = typeof clampHoverTriggerDelay === "function"
        ? clampHoverTriggerDelay((state.settings.imageLightboxDelay || 800) + delta)
        : 800;
      state.settings.imageLightboxDelay = next;
      GM_setValue("imageLightboxDelay", next);
      if (state.settings.imageLightboxMode !== "hover") {
        state.settings.imageLightboxMode = "hover";
        GM_setValue("imageLightboxMode", "hover");
      }
      if (!state.buttons.imageLightbox) {
        state.buttons.imageLightbox = true;
        GM_setValue("imageLightboxEnabled", true);
        const lbBtnEl = document.getElementById("ffe-btn-lightbox");
        if (lbBtnEl) updateButtonStyle(lbBtnEl, true);
      }
      updateNumericLabels();
      updateCategoryDots();
      syncSettingsModalValues();
    };

    const lightboxBtn = createIconButton(
      "🎞️",
      "imageLightbox",
      () => {
        if (!state.buttons.imageLightbox && typeof teardownMediaViewerEnhancer === "function") {
          teardownMediaViewerEnhancer();
        } else if (typeof syncNativeMediaViewerToolbar === "function") {
          syncNativeMediaViewerToolbar();
        }
        updateNumericLabels();
        syncSettingsModalValues();
      },
      "圖片／影片懸浮自動開啟官方檢視頁（預設靜止 800ms，含頂部操控列與一鍵下載）/ Hover to open native media viewer",
      "ffe-btn-lightbox",
    );
    const lightboxControlGroup = createControlGroup([
      createSmallButton("−", () => adjustLightboxDelay(-200)),
      createSmallButton("+", () => adjustLightboxDelay(200)),
    ]);
    const lightboxLabel = createValueLabel("ffe-label-lightbox");
    resources.lightboxLabel = lightboxLabel;

    const hotkeysBtn = createIconButton(
      "⌨️",
      "videoHotkeys",
      null,
      "影片快捷鍵（←/→ 快退快進 5 秒、[/] 調整倍速、P 子母畫面、F 全螢幕）/ Video hotkeys (←/→ 5s, [/] speed, P PiP, F fullscreen)",
      "ffe-btn-hotkeys",
    );

    const reelPauseBtn = createIconButton(
      "🔁",
      "reelPauseOnEnd",
      () => {
        const list = document.querySelectorAll("video");
        for (let i = 0; i < list.length; i++) applyReelLoopPolicyTo(list[i]);
      },
      "所有影片播完自動暫停（開啟＝播完暫停不循環；關閉＝原生循環）/ Pause all videos at end instead of looping",
      "ffe-btn-reel-pause",
    );

    const buildDrawer = (cat, titleText, cells) => {
      const drawer = document.createElement("div");
      drawer.id = `ffe-drawer-${cat}`;
      drawer.className = "ffe-drawer";
      const titleEl = document.createElement("div");
      titleEl.className = "ffe-drawer-title";
      titleEl.textContent = titleText;
      drawer.appendChild(titleEl);
      for (let i = 0; i < cells.length; i++) drawer.appendChild(cells[i]);
      document.body.appendChild(drawer);
      resources.drawerContainers[cat] = drawer;
      return drawer;
    };

    const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
    buildDrawer("layout", isZh ? "版面排版" : "Layout", [
      createDrawerCell([sidebarBtn]),
      createDrawerCell([columnBtn, columnControlGroup, colLabel]),
      createDrawerCell([heightBtn, heightControlGroup, heightLabel]),
    ]);
    buildDrawer("feed", isZh ? "互動淨化" : "Feed & Auto", [
      createDrawerCell([preventRefreshBtn]),
      createDrawerCell([allCommentsBtn]),
      createDrawerCell([postExpandBtn]),
      createDrawerCell([expandBtn]),
      createDrawerCell([adHideBtn]),
      createDrawerCell([hideSuggestedBtn]),
      createDrawerCell([likeBtn]),
      createDrawerCell([autoLikePostBtn]),
      createDrawerCell([hoverBtn, hoverControlGroup, padLabel]),
    ]);
    buildDrawer("media", isZh ? "影片媒體" : "Media", [
      createDrawerCell([volumeBtn, volumeControlGroup, volLabel]),
      createDrawerCell([speedBtn, speedControlGroup, speedLabel]),
      createDrawerCell([lightboxBtn, lightboxControlGroup, lightboxLabel]),
      createDrawerCell([hotkeysBtn]),
      createDrawerCell([reelPauseBtn]),
    ]);

    const createCategoryTrigger = (cat, icon, titleText) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = `ffe-cat-${cat}`;
      btn.className = "ffe-cat-btn";
      btn.title = titleText;
      btn.textContent = icon;
      const dot = document.createElement("span");
      dot.className = "ffe-cat-dot";
      btn.appendChild(dot);
      registerEventListener(btn, "click", (e) => {
        e.stopPropagation();
        toggleDrawer(cat);
      });
      resources.drawerTriggers[cat] = btn;
      return btn;
    };

    const layoutCatBtn = createCategoryTrigger("layout", "🗂️", "版面與多欄排版 / Layout & Columns");
    const feedCatBtn = createCategoryTrigger("feed", "⚡", "自動互動與廣告淨化 / Feed & Auto Controls");
    const mediaCatBtn = createCategoryTrigger("media", "🎬", "影片音量、倍速、PiP 與播放控制 / Video & Media");

    const settingsBtn = document.createElement("button");
    settingsBtn.type = "button";
    settingsBtn.id = "ffe-settings-btn";
    settingsBtn.className = "ffe-cat-btn";
    settingsBtn.textContent = "⚙️";
    settingsBtn.title = "進階設定（介面淨化／Reels／登入牆／外連淨化／黑名單）/ Advanced settings";
    registerEventListener(settingsBtn, "click", (e) => {
      e.stopPropagation();
      closeAllDrawers();
      toggleSettingsModal();
    });
    resources.settingsBtn = settingsBtn;

    panel.appendChild(layoutCatBtn);
    panel.appendChild(feedCatBtn);
    panel.appendChild(mediaCatBtn);
    panel.appendChild(settingsBtn);

    // 僅在使用者真實點擊工具列與抽屜外部區域時才收合抽屜（徹底忽略腳本自動點擊與非人類事件；全域僅綁定一次）
    if (!outsideDrawerListenerBound) {
      outsideDrawerListenerBound = true;
      const handleOutsideDrawerPointer = (e) => {
        if (!resources.activeDrawer || suppressDrawerAutoClose) return;
        if (e && e.isTrusted === false) return;
        const path = typeof e.composedPath === "function" ? e.composedPath() : [];
        const target = e.target;
        const curPanel = resources.panel;
        if (curPanel && (path.includes(curPanel) || (target && curPanel.contains(target)))) return;
        const activeEl = resources.drawerContainers?.[resources.activeDrawer];
        if (activeEl && (path.includes(activeEl) || (target && activeEl.contains(target)))) return;
        closeAllDrawers();
      };
      registerEventListener(document, "pointerdown", handleOutsideDrawerPointer, { capture: true, passive: true });
    }

    document.body.appendChild(panel);
    resources.panel = panel;
    state.panelCreated = true;
    updatePadLabel();
    updateModeLabels();
  }
  function setPanelVisibility(visible) {
    if (!resources.panel?.isConnected) return;
    resources.panel.style.display = visible ? "flex" : "none";
    if (!visible) closeAllDrawers();
  }
  function adjustColumnCount(change) {
    state.settings.columns = Math.max(1, state.settings.columns + change);
    GM_setValue("columnCount", state.settings.columns);
    if (state.buttons.columns) applyMultiColumnCSS();
    updateNumericLabels();
  }
  function adjustMaxHeight(change) {
    state.settings.maxHeight = Math.max(CONFIG.HEIGHT_MIN, Math.min(CONFIG.HEIGHT_MAX, state.settings.maxHeight + change));
    GM_setValue("maxHeight", state.settings.maxHeight);
    if (state.buttons.height) applyMultiColumnCSS();
    updateNumericLabels();
  }
  function adjustHoverPad(change) {
    state.settings.hoverPad = Math.max(0, Math.min(CONFIG.HOVER_PAD_MAX, state.settings.hoverPad + change));
    GM_setValue("hoverPad", state.settings.hoverPad);
    updatePadLabel();
  }
  function adjustVolume(change) {
    state.settings.volume = Math.max(0, Math.min(1, Math.round((state.settings.volume + change) * 10) / 10));
    GM_setValue("volume", state.settings.volume);
    if (state.buttons.volume) processAllVideos();
    updateNumericLabels();
  }

  /* === MODULE: src/main.js === */
  function hookHistory() {
    if (resources.historyHooks.length) return;
    const methods = ["pushState", "replaceState"];
    for (let i = 0; i < methods.length; i++) {
      const method = methods[i];
      const original = pageWindow.history?.[method];
      if (typeof original !== "function") continue;
      const wrapped = function (...args) {
        const result = original.apply(this, args);
        handleNavigation();
        return result;
      };
      try {
        pageWindow.history[method] = wrapped;
        resources.historyHooks.push({ method, original });
      } catch { }
    }
  }
  function restoreHistory() {
    for (let i = 0; i < resources.historyHooks.length; i++) {
      const { method, original } = resources.historyHooks[i];
      try {
        pageWindow.history[method] = original;
      } catch { }
    }
    resources.historyHooks.length = 0;
  }

  const IGNORED_MUTATION_TAGS = new Set(["STYLE", "SCRIPT", "LINK", "META", "BR", "PATH", "CIRCLE", "RECT", "G", "DEFS", "SYMBOL"]);
  let lastLayoutMutAt = 0;
  function hasPendingAncestor(node) {
    let p = node.parentElement;
    for (let d = 0; d < 3 && p && p !== document.body; d++, p = p.parentElement) {
      if (pendingRoots.has(p)) return true;
    }
    return false;
  }
  function onMutations(mutations) {
    if (window.location.href !== state.lastHref) {
      handleNavigation();
      return;
    }
    if (!state.isActivePage || isDocumentTrulyHidden()) return;
    let shouldScheduleLayout = false;
    const watchLayout = !!mvState.layoutObserver;
    for (let i = 0; i < mutations.length; i++) {
      const added = mutations[i].addedNodes;
      for (let j = 0; j < added.length; j++) {
        const node = added[j];
        if (node.nodeType !== 1) continue;
        const tag = node.tagName;
        if (IGNORED_MUTATION_TAGS.has(tag)) continue;
        if (node.hasAttribute("data-ffe-ui") || (node.id && node.id.startsWith("ffe-"))) continue;
        if (watchLayout && !shouldScheduleLayout) {
          if (tag === "VIDEO" || tag === "IMG" || node.matches('[role="complementary"], [role="dialog"], [role="textbox"]')) {
            shouldScheduleLayout = true;
          }
        }
        if (tag === "VIDEO") {
          adoptVideo(node);
          continue;
        }
        if (!hasPendingAncestor(node)) {
          pendingRoots.add(node);
        }
      }
    }
    if (shouldScheduleLayout) {
      const now = performance.now();
      if (now - lastLayoutMutAt >= 200) {
        lastLayoutMutAt = now;
        scheduleViewerLayout();
      }
    }
    if (pendingRoots.size > CONFIG.MAX_PENDING_ROOTS) {
      pendingRoots.clear();
      const dialogs = getActiveFbDialogs();
      if (dialogs.length > 0) {
        for (let i = 0; i < dialogs.length; i++) pendingRoots.add(dialogs[i]);
      } else {
        const mainEl = document.querySelector('div[role="main"]');
        if (mainEl) pendingRoots.add(mainEl);
        else state.fullSeedPending = true;
      }
    }
    pump(false);
  }
  function setupObservers() {
    if (!document.body) return;
    resources.observers.dom?.disconnect?.();
    resources.observers.dom = new MutationObserver(onMutations);
    resources.observers.dom.observe(document.body, { childList: true, subtree: true });
    setupInteractiveObserver();
  }
  function onHeadMutation() {
    if (window.location.href !== state.lastHref) handleNavigation();
  }
  function setupNavObserver() {
    if (resources.observers.nav || !document.head) return;
    resources.observers.nav = new MutationObserver(onHeadMutation);
    resources.observers.nav.observe(document.head, { childList: true, subtree: true, characterData: true });
  }
  function setupNavigationHandler() {
    registerEventListener(window, "popstate", handleNavigation);
    registerEventListener(window, "hashchange", handleNavigation);
    registerEventListener(window, "facebook:navigate", handleNavigation);
  }
  function teardownActivePage() {
    if (resources.cycleTimer) {
      clearInterval(resources.cycleTimer);
      resources.cycleTimer = 0;
    }
    if (navPumpTimer) {
      clearTimeout(navPumpTimer);
      navPumpTimer = 0;
    }
    if (navMediaRaf) {
      cancelAnimationFrame(navMediaRaf);
      navMediaRaf = 0;
    }
    resources.observers.dom?.disconnect?.();
    resources.observers.dom = null;
    resources.observers.interactive?.disconnect?.();
    resources.observers.interactive = null;
    clearTimeout(drainTimer);
    drainTimer = 0;
    rootedEls = new WeakSet();
    observedInteractives.clear();
    postRoots.clear();
    visiblePosts.clear();
    visibleLikes.clear();
    visiblePostLikes.clear();
    visibleSeeMore.clear();
    visibleAutoExpand.clear();
    visibleReplies.clear();
    visibleMore.clear();
    pendingRoots.clear();
    pendingUnlike.clear();
    state.fullSeedPending = false;
    state.pendingLike = null;
    state.scrolling = false;
    state.adPrimed = false;
    invalidateRects();
    if (resources.styleTag) resources.styleTag.disabled = true;
    if (typeof teardownVideoSeekBar === "function") teardownVideoSeekBar();
    if (typeof teardownMediaViewerEnhancer === "function") teardownMediaViewerEnhancer();
    setPanelVisibility(false);
    invalidateCache();
  }
  let navPumpTimer = 0;
  let navMediaRaf = 0;
  let coveredFeed = null;
  function isOverlayPostRoute(path) {
    return /^\/(?:[^/]+\/(?:posts|videos)|groups\/[^/]+\/permalink|permalink\.php|photo)\b/i.test(path || "");
  }
  function handleNavigation() {
    if (!document.body) return;
    const href = window.location.href;
    if (href === state.lastHref) return;
    const previousPath = state.lastPath;
    const fromHome = !!state.lastHref && isHomeFeedPath(previousPath);
    const mediaRoute = getNativeMediaRouteKind();
    viewingFromHome = !!mediaRoute && (fromHome || viewingFromHome);
    state.lastHref = href;
    // 同步階段零強制重排：不在此呼叫 findPrimaryNativeVideo / querySelectorAll("img")，以免阻塞 FB pushState 渲染
    if (typeof hideVideoSeekBar === "function") hideVideoSeekBar();
    if (!mediaRoute && typeof hideNativeMediaViewerImmediate === "function") {
      hideNativeMediaViewerImmediate();
    }
    const path = window.location.pathname;
    const pathChanged = path !== state.lastPath;
    state.lastPath = path;
    const wasActive = state.isActivePage;
    state.isActivePage = isAllowedPage();
    invalidateCache();
    state.pendingLike = null;
    state.scrolling = false;
    state.adPrimed = false;
    if (navPumpTimer) {
      clearTimeout(navPumpTimer);
      navPumpTimer = 0;
    }
    if (navMediaRaf) {
      cancelAnimationFrame(navMediaRaf);
      navMediaRaf = 0;
    }
    if (state.isActivePage) {
      if (!wasActive) setupObservers();
      createControlPanel();
      setPanelVisibility(true);
      const overlay = mediaRoute || isOverlayPostRoute(path);
      const feed = wasActive ? document.querySelector('[role="feed"]') : null;
      const sameFeed = !!feed && coveredFeed?.deref() === feed;
      if (fromHome && overlay && feed) coveredFeed = new WeakRef(feed);
      if (!overlay) coveredFeed = null;
      const isModalNav = !!(overlay && feed && (fromHome || sameFeed)) || (sameFeed && isHomeFeedPath());
      if (!isModalNav) {
        invalidateRects();
        applyMultiColumnCSS();
        applyCleanerCSS();
        clearAllReelPlayingStates();
        if (!wasActive || pathChanged) state.fullSeedPending = true;
        if (!wasActive) refreshVideoList();
      }
      syncCycleTimer(false);
      // 讓出主執行緒一個畫面幀後再處理影片互斥與媒體頁工具列，避免卡住 FB 路由轉場
      navMediaRaf = requestAnimationFrame(() => {
        navMediaRaf = 0;
        if (!state.isActivePage || window.location.href !== href) return;
        const curMediaRoute = getNativeMediaRouteKind();
        pauseAllVideos(curMediaRoute === "video" || curMediaRoute === "reel" ? findPrimaryNativeVideo() : null);
        if (typeof syncNativeMediaViewerToolbar === "function") syncNativeMediaViewerToolbar();
      });
      // 延後補掃互動元素，讓 Facebook React 先完成貼文燈箱／媒體頁首幀掛載
      navPumpTimer = setTimeout(() => {
        navPumpTimer = 0;
        if (state.isActivePage && !isDocumentTrulyHidden()) {
          if (!isModalNav) applyLoginWallRemoval();
          pump(!isModalNav);
          if (typeof syncNativeMediaViewerToolbar === "function") syncNativeMediaViewerToolbar();
        }
      }, isModalNav ? 200 : 100);
    } else if (wasActive) {
      teardownActivePage();
    }
  }
  function onVisibility() {
    if (isDocumentTrulyHidden()) {
      handleMediaViewerScroll();
      if (typeof pauseAllVideos === "function") pauseAllVideos(null);
      return;
    }
    if (window.location.href !== state.lastHref) {
      handleNavigation();
      return;
    }
    scheduleViewerLayout();
    pump(false);
    syncCycleTimer(false);
  }
  function cleanupResources() {
    teardownActivePage();
    for (let i = 0; i < resources.eventHandlers.length; i++) {
      const { element, type, handler, options } = resources.eventHandlers[i];
      try {
        element?.removeEventListener?.(type, handler, options);
      } catch { }
    }
    resources.eventHandlers.length = 0;
    restoreHistory();
    resources.observers.nav?.disconnect?.();
    resources.observers.nav = null;
    if (resources.panel?.isConnected) resources.panel.remove();
    resources.panel = null;
    for (const drawer of Object.values(resources.drawerContainers || {})) {
      if (drawer?.isConnected) drawer.remove();
    }
    resources.drawerContainers = {};
    resources.drawerTriggers = {};
    resources.activeDrawer = null;
    if (resources.settingsModal?.isConnected) resources.settingsModal.remove();
    resources.settingsModal = null;
    resources.settingsBtn = null;
    resources.padBtn = null;
    resources.padLabel = null;
    resources.colLabel = null;
    resources.heightLabel = null;
    resources.volLabel = null;
    resources.speedLabel = null;
    resources.lightboxLabel = null;
    resources.likeBtn = null;
    resources.expandBtn = null;
    if (resources.styleTag?.isConnected) resources.styleTag.remove();
    if (resources.uiStyleTag?.isConnected) resources.uiStyleTag.remove();
    if (resources.cleanerStyleTag?.isConnected) resources.cleanerStyleTag.remove();
    resources.styleTag = null;
    resources.uiStyleTag = null;
    resources.cleanerStyleTag = null;
    state.styleInjected = false;
    outsideDrawerListenerBound = false;
    if (typeof clearScrollRecoveryTimer === "function") clearScrollRecoveryTimer();
    state.panelCreated = false;
    state.isActivePage = false;
    state.lastHref = "";
    state.lastPath = "";
    userUnlikedIds.clear();
    autoClickedLikeIds.clear();
  }
  function handlePageHide(event) {
    if (!event.persisted) cleanupResources();
  }
  function handlePageShow(event) {
    if (!event.persisted) return;
    pageScroll.x = window.scrollX;
    pageScroll.y = window.scrollY;
    state.lastHref = "";
    state.scrolling = false;
    setupNavObserver();
    handleNavigation();
    if (state.isActivePage) {
      setupObservers();
      state.fullSeedPending = true;
      syncCycleTimer(false);
      pump(true);
    }
  }
  function init() {
    if (state.initialized) return;
    state.initialized = true;
    pageScroll.x = window.scrollX;
    pageScroll.y = window.scrollY;
    initStyleTag();
    applyCleanerCSS();
    setupNavigationHandler();
    setupNavObserver();
    registerEventListener(window, "scroll", markScroll, { passive: true, capture: true });
    registerEventListener(window, "scroll", handleScrollUpRecovery, { passive: true, capture: true });
    registerEventListener(window, "scroll", handleVideoGuardScroll, { passive: true, capture: true });
    registerEventListener(window, "scroll", handleMediaViewerScroll, { passive: true, capture: true });
    if (HAS_SCROLL_END) {
      registerEventListener(window, "scrollend", markScrollEnd, { passive: true, capture: true });
      registerEventListener(window, "scrollend", handleVideoGuardScroll, { passive: true, capture: true });
    }
    registerEventListener(document, "mouseover", handleMouseOver, { passive: true });
    registerEventListener(document, "pointerleave", handleMediaViewerScroll, { passive: true });
    registerEventListener(document, "pointercancel", handleMediaViewerScroll, { passive: true });
    registerEventListener(document, "pointermove", handleSeekBarPointerMove, { passive: true });
    registerEventListener(document, "pointermove", handleMediaViewerPointerMove, { passive: true });
    registerEventListener(document, "pointerdown", handleMediaViewerPointerDown, { capture: true });
    registerEventListener(document, "pointerup", handleMediaViewerPointerUp, { passive: true });
    registerEventListener(document, "wheel", handleMediaViewerWheel, { passive: false, capture: true });
    registerEventListener(document, "click", onClick, { passive: true });
    registerEventListener(document, "click", handleMediaViewerClick, { capture: true });
    registerEventListener(document, "dblclick", handleMediaViewerDblClick, { capture: true });
    registerEventListener(document, "click", handleLinkClickSanitize, { capture: true });
    registerEventListener(document, "mousedown", handleLinkClickSanitize, { passive: true, capture: true });
    registerEventListener(document, "focusin", handleLinkClickSanitize, { passive: true, capture: true });
    registerEventListener(document, "keydown", handleCommentSortHotkey);
    registerEventListener(window, "keydown", handleGlobalStopKeydown, { capture: true });
    registerEventListener(window, "keydown", handleMediaViewerKeydown, { capture: true });
    registerEventListener(window, "keydown", handleMediaHotkeys, { capture: true });
    // 每個媒體事件只註冊一次，保留原本的處理順序。
    for (const [type, handlers] of Object.entries({
      play: [handleMediaPlayEvent, handleVideoGuardPlay, handleReelVideoEvent, handleSeekBarVideoEvent],
      playing: [handleVideoReady, handleSeekBarVideoEvent],
      loadedmetadata: [handleVideoReady],
      volumechange: [handleVolumeChange],
      ratechange: [handleMediaRateGuard],
      timeupdate: [handleReelTimeUpdateForPause, handleNativeVideoTimeUpdate, handleSeekBarVideoEvent],
      pause: [handleReelVideoEvent, handleSeekBarVideoEvent],
      ended: [handleVideoEndedForPause, handleNativeVideoEnded, handleReelVideoEvent, handleSeekBarVideoEvent],
    })) {
      registerEventListener(document, type, event => {
        if (!state.isActivePage || event.target?.tagName !== "VIDEO") return;
        for (const handler of handlers) {
          try { handler(event); } catch (error) { console.error("[FFE]", type, error); }
        }
      }, { passive: true, capture: true });
    }
    registerEventListener(document, "visibilitychange", onVisibility);
    registerEventListener(window, "pagehide", handlePageHide);
    registerEventListener(window, "pageshow", handlePageShow);
    state.lastHref = "";
    handleNavigation();
  }
  installVirtualBufferHook();
  setupPreventRefresh();
  hookHistory();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
