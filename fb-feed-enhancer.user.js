// ==UserScript==
// @name                 Facebook All-in-One Cleaner & Enhancer | Ad-Free, Multi-Column, All Comments & Reels
// @name:en              Facebook All-in-One Cleaner & Enhancer | Ad-Free, Multi-Column, All Comments & Reels
// @name:zh-CN           Facebook 全能净化与多栏增强器｜去广告・全部评论・防自动刷新・Reels 净化・去登录墙
// @name:zh              Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-Hant         Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-HK           Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-TW           Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @namespace          https://github.com/koeissr/fb-feed-enhancer
// @version            3.5.0
// @description        All-in-one Facebook userscript with 10+ upgrades: multi-column scroll fix, hover-to-open native media viewer with centered toolbar (zoom, rotate, slideshow, one-click photo/video download, Reels auto-open comments), block tab auto-refresh, All/Newest comments, media suite (seek bar/speed/PiP/no-loop), UI cleaner, guest login-wall bypass, link sanitizer & Ad/Meta AI/keyword filter. Local-only (download connects only to fbcdn/facebook). Based on Dxzy's Worker's Wisdom DX (MIT).
// @description:en     All-in-one Facebook userscript with 10+ upgrades: multi-column scroll fix, hover-to-open native media viewer with centered toolbar (zoom, rotate, slideshow, one-click photo/video download, Reels auto-open comments), block tab auto-refresh, All/Newest comments, media suite (seek bar/speed/PiP/no-loop), UI cleaner, guest login-wall bypass, link sanitizer & Ad/Meta AI/keyword filter. Local-only (download connects only to fbcdn/facebook). Based on Dxzy's Worker's Wisdom DX (MIT).
// @description:zh-CN  1 个本地脚本整合 10+ 项 FB 核心增强：多栏排版防回滚、贴文/评论图影悬停自动进入官方媒体页并挂载顶部操控列（滚轮缩放/旋转/自动轮播/一键下载图影/Reels 自动展开评论）、防切标签页自动刷新、默认切换全部/最新评论、完整视频强化（可点进度条/倍速/PiP/防重播）、界面净化、去登录墙、外链净化与广告/Meta AI/关键词黑名单。下载仅直连 fbcdn/facebook，零第三方外传。改编自 Worker's Wisdom DX (MIT)。
// @description:zh     1 支本地腳本整合 10+ 項 FB 核心增強：多欄排版防回捲、貼文/留言圖影懸停自動進入官方媒體頁並掛載頂部操控列（滾輪縮放/旋轉/自動輪播/一鍵下載圖影/Reels 自動展留言）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（可點進度條/倍速/PiP/防重播）、介面淨化、去登入牆、外連淨化與廣告/Meta AI/關鍵字黑名單。下載僅直連 fbcdn/facebook，零第三方外傳。改編自 Worker's Wisdom DX (MIT)。
// @description:zh-Hant 1 支本地腳本整合 10+ 項 FB 核心增強：多欄排版防回捲、貼文/留言圖影懸停自動進入官方媒體頁並掛載頂部操控列（滾輪縮放/旋轉/自動輪播/一鍵下載圖影/Reels 自動展留言）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（可點進度條/倍速/PiP/防重播）、介面淨化、去登入牆、外連淨化與廣告/Meta AI/關鍵字黑名單。下載僅直連 fbcdn/facebook，零第三方外傳。改編自 Worker's Wisdom DX (MIT)。
// @description:zh-HK  1 支本地腳本整合 10+ 項 FB 核心增強：多欄排版防回捲、貼文/留言圖影懸停自動進入官方媒體頁並掛載頂部操控列（滾輪縮放/旋轉/自動輪播/一鍵下載圖影/Reels 自動展留言）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（可點進度條/倍速/PiP/防重播）、介面淨化、去登入牆、外連淨化與廣告/Meta AI/關鍵字黑名單。下載僅直連 fbcdn/facebook，零第三方外傳。改編自 Worker's Wisdom DX (MIT)。
// @description:zh-TW  1 支本地腳本整合 10+ 項 FB 核心增強：多欄排版防回捲、貼文/留言圖影懸停自動進入官方媒體頁並掛載頂部操控列（滾輪縮放/旋轉/自動輪播/一鍵下載圖影/Reels 自動展留言）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（可點進度條/倍速/PiP/防重播）、介面淨化、去登入牆、外連淨化與廣告/Meta AI/關鍵字黑名單。下載僅直連 fbcdn/facebook，零第三方外傳。改編自 Worker's Wisdom DX (MIT)。
// @author             koeissr (based on Dxzy)
// @icon               data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20x%3D%222%22%20y%3D%222%22%20width%3D%2260%22%20height%3D%2260%22%20rx%3D%2212%22%20fill%3D%22%23F8F5F0%22%20stroke%3D%22%23769181%22%20stroke-width%3D%222.5%22%2F%3E%3Cpath%20d%3D%22M32%207L52%2014.5V31.5C52%2044.5%2043.2%2052.8%2032%2057.5C20.8%2052.8%2012%2044.5%2012%2031.5V14.5Z%22%20fill%3D%22%23769181%22%2F%3E%3Cpath%20d%3D%22M32%2010.6L48.8%2016.9V31.2C48.8%2042.3%2041.3%2049.4%2032%2053.6C22.7%2049.4%2015.2%2042.3%2015.2%2031.2V16.9Z%22%20fill%3D%22none%22%20stroke%3D%22%23F2ECE4%22%20stroke-width%3D%222.2%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M24.2%2046.8C25.2%2043.8%2025.5%2040.2%2025.5%2036.2V24.5C25.5%2021.4%2027.6%2019.6%2031%2019.6H40.5C40.2%2022.8%2038.4%2024.4%2035.6%2024.4H30.2V31.6C33.4%2028%2038.4%2026.2%2044.2%2025.4C44.2%2033.2%2039.8%2038.8%2031.8%2040.2C29.8%2040.5%2028.8%2042.4%2027.2%2045.6C26.2%2047.4%2025%2047.6%2024.2%2046.8Z%22%20fill%3D%22%23F2ECE4%22%2F%3E%3Cpath%20d%3D%22M29.8%2037.8C32.6%2033.2%2036.8%2030.6%2041.2%2029.2%22%20fill%3D%22none%22%20stroke%3D%22%23769181%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M32%2043.6L46.2%2029.4M32%2048.2L46.2%2034M34.8%2050.2L45.6%2039.4%22%20fill%3D%22none%22%20stroke%3D%22%23E7DFD3%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E
// @match              https://www.facebook.com/*
// @match              https://web.facebook.com/*
// @grant              GM_setValue
// @grant              GM_getValue
// @grant              GM_setClipboard
// @grant              GM_download
// @grant              GM_xmlhttpRequest
// @grant              unsafeWindow
// @connect            fbcdn.net
// @connect            facebook.com
// @run-at             document-start
// @license            MIT
// @homepageURL        https://github.com/koeissr/fb-omni-enhancer
// @supportURL         https://github.com/koeissr/fb-omni-enhancer/issues
// @downloadURL        https://raw.githubusercontent.com/koeissr/fb-omni-enhancer/main/fb-feed-enhancer.user.js
// @updateURL          https://raw.githubusercontent.com/koeissr/fb-omni-enhancer/main/fb-feed-enhancer.user.js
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
      hoverCommentDialog: GM_getValue("hoverCommentDialogEnabled", true),
      hoverShareCopy: GM_getValue("hoverShareCopyEnabled", false),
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
      mediaCommentsSidebarOpen: GM_getValue("mediaCommentsSidebarOpen", GM_getValue("reelsAutoOpenCommentsEnabled", true)),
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
    // 靜默自動複製貼文連結期間將分享對話窗降至 0.01 肉眼隱形（不可設 0，避免 FB 延遲階段 2 短網址 GraphQL 請求）
    rules.push('html[data-ffe-silent-share="1"] div[role="dialog"]{opacity:0.01 !important;transition:none !important}');
    // Reels 播放時自動隱藏底部標題與文字遮罩（滑鼠懸停底部或暫停時恢復；不設 pointer-events:none 以確保 :hover 可恢復）
    rules.push(
      '[data-ffe-reel-playing="1"] [data-ffe-reel-overlay="1"]{opacity:0 !important;transition:opacity .25s ease !important}',
      '[data-ffe-reel-playing="1"] [data-ffe-reel-overlay="1"]:hover{opacity:1 !important}'
    );
    // 隱藏右側欄（贊助廣告、聯絡人、群聊；進入 Photo/Video/Reel 媒體頁時自動讓位給留言側邊欄開關）
    if (state.buttons.cleanRightRail) {
      rules.push(
        'html:not([data-ffe-media-view="1"]) div[role="complementary"]{display:none !important}'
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

  function shortenFacebookPostUrl(rawHref) {
    if (!rawHref || typeof rawHref !== "string") return rawHref;
    const cleaned = cleanFacebookUrl(rawHref);
    let u;
    try {
      u = new URL(cleaned, window.location.origin);
    } catch {
      return cleaned;
    }
    if (!/(^|\.)facebook\.com$/i.test(u.hostname)) return u.toString();
    const origin = u.origin;
    const p = u.pathname || "/";
    // 1. /photo or /photo.php?fbid=XXX
    const fbid = u.searchParams.get("fbid");
    if ((/^\/photo(?:\.php|\/|$)/i.test(p) || /\/photos\//i.test(p)) && fbid) {
      return `${origin}/photo/?fbid=${encodeURIComponent(fbid)}`;
    }
    // 2. /permalink.php?story_fbid=XXX&id=YYY
    if (/^\/permalink\.php$/i.test(p)) {
      const s = u.searchParams.get("story_fbid");
      const id = u.searchParams.get("id");
      if (s && id) return `${origin}/permalink.php?story_fbid=${encodeURIComponent(s)}&id=${encodeURIComponent(id)}`;
    }
    // 3. /watch/?v=XXX
    const vidQ = u.searchParams.get("v");
    if (/^\/watch(?:\/|$)/i.test(p) && vidQ) {
      return `${origin}/watch/?v=${encodeURIComponent(vidQ)}`;
    }
    // 4. /reel/<id> or /reels/<id>
    const reelM = p.match(/^\/reels?\/(\d+)/i);
    if (reelM) return `${origin}/reel/${reelM[1]}`;
    // 5. /groups/<gid>/(posts|permalink)/<pid>
    const grpM = p.match(/^(\/groups\/[^/]+\/(?:posts|permalink)\/[^/]+)/i);
    if (grpM) return `${origin}${grpM[1]}`;
    // 6. /<user>/posts/<pid> or /<user>/videos/<vid>
    const postM = p.match(/^(\/[^/]+\/(?:posts|videos)\/[^/]+)/i);
    if (postM) return `${origin}${postM[1]}`;
    // 7. /share/(p|v|r)/<token>
    const shareM = p.match(/^(\/share\/[pvr]\/[^/]+)/i);
    if (shareM) return `${origin}${shareM[1]}`;
    // 8. 通用最簡化：移除 hash 與非必要參數
    const keepKeys = ["fbid", "story_fbid", "id", "v"];
    const kept = new URLSearchParams();
    for (let i = 0; i < keepKeys.length; i++) {
      const k = keepKeys[i];
      if (u.searchParams.has(k)) kept.set(k, u.searchParams.get(k));
    }
    const qs = kept.toString();
    const cleanPath = p.length > 1 ? p.replace(/\/+$/, "") : p;
    return `${origin}${cleanPath}${qs ? `?${qs}` : ""}`;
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
    // 若使用者關閉「媒體頁提示彈窗」，進場與輪播提示直接略過且不占用倒數秒數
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

    // 全域統一對齊 Facebook 官方左下角大片白字黑底上升彈窗（避開左側工具列）
    Object.assign(toast.style, {
      position: "fixed",
      left: "68px",
      bottom: "20px",
      zIndex: "10065",
      minWidth: "280px",
      maxWidth: "min(460px, calc(100vw - 92px))",
      padding: "16px 22px",
      borderRadius: "10px",
      backgroundColor: "#242526",
      color: "#F2F4F7",
      border: "1px solid rgba(255, 255, 255, 0.12)",
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.42)",
      fontSize: "15.5px",
      fontWeight: "600",
      lineHeight: "1.45",
      letterSpacing: "0.01em",
      textAlign: "left",
      pointerEvents: "none",
      fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif",
      transition: "opacity 0.22s ease, transform 0.22s ease",
      opacity: "0",
      transform: "translateY(18px)",
    });
    document.body.appendChild(toast);
    activeToastEl = toast;
    requestAnimationFrame(() => {
      if (activeToastEl === toast && toast.isConnected) {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
      }
    });
    const ms = Math.max(400, Number(durationMs) || 2000);
    activeToastTimer = setTimeout(() => {
      activeToastTimer = 0;
      if (activeToastEl === toast) {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(12px)";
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
        showFfeMiniToast(isZhLocale()
          ? "🖼️ 請先進入貼文或 Reels 後再切換子母畫面（支援 P 鍵切換、ESC 回母畫面）"
          : "🖼️ Open a post or Reel first to use Picture-in-Picture (P to toggle, Esc to exit)", "pip-hint", 3500);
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
  vidPlayPauseBtn: null,
  vidVolLabelEl: null,
  vidSpeedLabelEl: null,
  vidLoopBtn: null,
  commentsBtn: null,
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
  slideCheckTimer: 0,
  pendingAdvancePrevIndex: 0,
  pendingAdvanceSeen: null,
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
  lastWheelNavAt: 0,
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
  slideshowVisitedKeys: new Set(),
};

function clampHoverTriggerDelay(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return HOVER_OPEN_DEFAULT_DELAY;
  const snapped = Math.round(n / 100) * 100;
  return Math.max(HOVER_OPEN_MIN_DELAY, Math.min(HOVER_OPEN_MAX_DELAY, snapped));
}

function getGlobalHoverDelayMs() {
  return clampHoverTriggerDelay(state.settings.imageLightboxDelay);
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
  let badgeTotal = 0;
  if (card) {
    for (const link of card.querySelectorAll('a[href*="fbid="], a[href*="/videos/"], a[href*="/watch"]')) {
      if (link.closest(selector) !== card || link.origin !== location.origin) continue;
      const media = link.querySelector("img,video");
      if (!media || (media.tagName === "IMG" && isLikelyAvatarOrIcon(media))) continue;
      const key = extractMediaKeyFromHref(link.href);
      if (!/^[pv]:\d+$/.test(key)) continue;
      ids.add(key);
      const badge = link.textContent.trim().match(/^\+(\d{1,3})$/);
      // 「剩下 N 個項目」包含角標所在格，只加上前面的相異附件。
      if (badge) badgeTotal = Math.max(badgeTotal, ids.size - 1 + Number(badge[1]));
    }
  }
  mvState.albumIds = [...ids];
  mvState.albumTotal = Math.max(ids.size, badgeTotal);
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

function clearSlideCheckTimer() {
  if (mvState.slideCheckTimer) {
    clearTimeout(mvState.slideCheckTimer);
    mvState.slideCheckTimer = 0;
  }
  mvState.pendingAdvancePrevIndex = 0;
  mvState.pendingAdvanceSeen = null;
}

function exitSlideshowAtEnd() {
  if (isSingleMediaView()) return;
  clearPhotoAutoTimer();
  clearEndExitTimer();
  clearSlideCheckTimer();
  mvState.photoAutoActive = false;
  updateToolbarIndicators();
  if (getNativeMediaRouteKind()) {
    closeNativeMediaViewer();
  }
}

function stopPhotoAutoplay() {
  mvState.photoAutoActive = false;
  clearPhotoAutoTimer();
  clearEndExitTimer();
  clearSlideCheckTimer();
  mvState.slideshowVisitedKeys.clear();
  updateToolbarIndicators();
}

function advanceSlideInAutoplay() {
  const kind = getNativeMediaRouteKind();
  if (kind !== "photo" && kind !== "video") return;
  if (isSingleMediaView(kind)) return;
  const prevIndex = mvState.albumIndex;
  // 已於最後一頁完整停留設定秒數（2秒／5秒）或影片播畢後，立即退出
  if (mvState.albumTotal >= 2 && prevIndex >= mvState.albumTotal) {
    exitSlideshowAtEnd();
    return;
  }
  const prevHref = window.location.href;
  const curKey = extractMediaKeyFromHref(prevHref);
  if (curKey) mvState.slideshowVisitedKeys.add(curKey);
  const seenBeforeClick = new Set(mvState.slideshowVisitedKeys);
  clearSlideCheckTimer();
  mvState.pendingAdvancePrevIndex = prevIndex;
  mvState.pendingAdvanceSeen = seenBeforeClick;
  const clicked = clickNativeNextMediaButton();
  if (!clicked) {
    exitSlideshowAtEnd();
    return;
  }
  // 僅作為「2.5 秒後仍未切頁」之逾時保底；正常切頁後改由 revealToolbarAtMediaCenter 在圖片載入顯示完成後才起算完整 2秒／5秒停留
  mvState.slideCheckTimer = setTimeout(() => {
    mvState.slideCheckTimer = 0;
    if (!mvState.photoAutoActive) {
      clearSlideCheckTimer();
      return;
    }
    const nextHref = window.location.href;
    const nextKey = extractMediaKeyFromHref(nextHref);
    const nextIndex = mvState.albumIndex;
    const wrappedToEarlier = prevIndex > 0 && nextIndex > 0 && nextIndex < prevIndex;
    const movedForward = prevIndex > 0 && nextIndex > prevIndex;
    clearSlideCheckTimer();
    if (nextHref === prevHref || wrappedToEarlier || (!movedForward && nextKey && seenBeforeClick.has(nextKey))) {
      exitSlideshowAtEnd();
      return;
    }
    if (nextKey) mvState.slideshowVisitedKeys.add(nextKey);
    // 若切頁成功但尚未排程下一輪（例如圖檔特殊狀態），補排程一次完整停留
    if (getNativeMediaRouteKind() === "photo" && !mvState.photoAutoTimer) {
      scheduleNextPhotoStep();
    }
  }, 2500);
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
  mvState.slideshowVisitedKeys = new Set();
  const startKey = extractMediaKeyFromHref(href);
  if (startKey) mvState.slideshowVisitedKeys.add(startKey);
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
  for (const btn of mvState.toolbar?.querySelectorAll("[data-ffe-media-setting]") || []) {
    const key = btn.dataset.ffeMediaSetting;
    const active = !!state.buttons[key];
    btn.setAttribute("aria-pressed", String(active));
    btn.style.background = active ? "#769181" : "#F7F8FA";
    btn.style.color = active ? "#FFFFFF" : "#2D3748";
    btn.style.display = key === "imageLightbox" || isVideo ? "inline-flex" : "none";
  }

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
  if (mvState.vidPlayPauseBtn && isVideo) {
    const v = findPrimaryNativeVideo();
    const isPlaying = !!(v && !v.paused && !v.ended);
    const isAtEnd = !!(v && (v.ended || (Number.isFinite(v.duration) && v.duration > 1 && v.currentTime >= v.duration - 0.5) || (typeof endedPausedVideos !== "undefined" && endedPausedVideos.has(v))));
    if (isPlaying) {
      mvState.vidPlayPauseBtn.textContent = isZh ? "⏸️ 暫停" : "⏸️ Pause";
      mvState.vidPlayPauseBtn.style.background = "#F7F8FA";
      mvState.vidPlayPauseBtn.style.color = "#2D3748";
      mvState.vidPlayPauseBtn.style.borderColor = "#CBD5E0";
    } else if (isAtEnd) {
      mvState.vidPlayPauseBtn.textContent = isZh ? "🔄 重播" : "🔄 Replay";
      mvState.vidPlayPauseBtn.style.background = "#7D9D8B";
      mvState.vidPlayPauseBtn.style.color = "#FFFFFF";
      mvState.vidPlayPauseBtn.style.borderColor = "#7D9D8B";
    } else {
      mvState.vidPlayPauseBtn.textContent = isZh ? "▶️ 播放" : "▶️ Play";
      mvState.vidPlayPauseBtn.style.background = "#7D9D8B";
      mvState.vidPlayPauseBtn.style.color = "#FFFFFF";
      mvState.vidPlayPauseBtn.style.borderColor = "#7D9D8B";
    }
  }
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
  if (mvState.commentsBtn) {
    const showComments = isPhoto || kind === "video";
    mvState.commentsBtn.style.display = showComments ? "inline-flex" : "none";
    const sidebarOpen = typeof isMediaCommentsSidebarOpenPref === "function" ? isMediaCommentsSidebarOpenPref() : true;
    mvState.commentsBtn.setAttribute("aria-pressed", sidebarOpen ? "true" : "false");
    mvState.commentsBtn.style.background = sidebarOpen ? "#7D9D8B" : "#F7F8FA";
    mvState.commentsBtn.style.color = sidebarOpen ? "#FFFFFF" : "#2D3748";
    mvState.commentsBtn.style.borderColor = sidebarOpen ? "#7D9D8B" : "#CBD5E0";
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

  const vidPlayPauseBtn = createMvButton(
    isZh ? "▶️ 播放" : "▶️ Play",
    isZh ? "播放／暫停／重播目前影片" : "Play / Pause / Replay current video",
    () => {
      if (typeof togglePrimaryNativeVideoPlayback === "function") {
        togglePrimaryNativeVideoPlayback();
      }
    },
  );
  vidPlayPauseBtn.id = "ffe-mv-vid-play-pause";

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

  // 全域開關沿用原設定鍵，與目前影片的數值調整、檢視器循環分開顯示。
  function makeGlobalToggle(text, key, title, apply = null) {
    const btn = createMvButton(text, title, () => {
      state.buttons[key] = !state.buttons[key];
      GM_setValue(key + "Enabled", state.buttons[key]);
      apply?.();
      syncSettingsModalValues();
      updateToolbarIndicators();
    });
    btn.dataset.ffeMediaSetting = key;
    return btn;
  }
  const volumeToggle = makeGlobalToggle(
    isZh ? "🔊 統一音量" : "🔊 Global volume", "volume",
    isZh ? "啟用／停用全域音量控制與靜音聯動" : "Toggle global volume control",
    () => {
      if (state.buttons.volume) refreshVideoList();
      syncNativeMuteButton(!!state.buttons.volume);
    },
  );
  const speedToggle = makeGlobalToggle(
    isZh ? "⏩ 統一倍速" : "⏩ Global speed", "speed",
    isZh ? "啟用／停用全域倍速控制" : "Toggle global playback speed",
    () => applySpeedToAllVideos(),
  );
  const hotkeysToggle = makeGlobalToggle(
    isZh ? "⌨️ 快捷鍵" : "⌨️ Hotkeys", "videoHotkeys",
    isZh ? "影片快捷鍵開關（←/→ 快退快進 5 秒、[/] 倍速、P 子母畫面、F 全螢幕）" : "Toggle video hotkeys (arrows, brackets, P, F)",
  );
  hotkeysToggle.id = "ffe-mv-hotkeys";
  const pauseEndToggle = makeGlobalToggle(
    isZh ? "⏹ 播完暫停" : "⏹ Pause at end", "reelPauseOnEnd",
    isZh ? "所有影片播完自動暫停，停用時恢復原生循環政策" : "Pause all videos at end",
    () => {
      for (const video of document.querySelectorAll("video")) applyReelLoopPolicyTo(video);
    },
  );
  const hoverToggle = makeGlobalToggle(
    isZh ? "🎞️ 懸停開啟" : "🎞️ Hover viewer", "imageLightbox",
    isZh ? "啟用／停用懸停開啟媒體檢視器，觸發模式與毫秒延遲請至進階設定" : "Toggle hover viewer. Configure delay in advanced settings",
    () => {
      clearHoverTriggerTimer();
      hideZoomTriggerButton();
    },
  );
  vidControlsEl.append(vidPlayPauseBtn, volumeToggle, volDownBtn, vidVolLabelEl, volUpBtn, speedToggle, spdDownBtn, vidSpeedLabelEl, spdUpBtn, hotkeysToggle, pauseEndToggle, vidLoopBtn);

  const commentsBtn = createMvButton(
    isZh ? "💬 留言" : "💬 Comments",
    isZh ? "開關右側留言側邊欄（與 Reel 同步）" : "Toggle comments sidebar (synced with Reels)",
    () => {
      if (typeof toggleMediaCommentsSidebar === "function") {
        toggleMediaCommentsSidebar();
      }
    },
  );
  commentsBtn.id = "ffe-mv-comments-btn";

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

  bar.append(counterEl, autoPlayBtn, secBtn, scaleEl, rotateBtn, resetBtn, vidControlsEl, hoverToggle, commentsBtn, pipBtn, downloadBtn, closeBtn);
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
  mvState.vidPlayPauseBtn = vidPlayPauseBtn;
  mvState.vidVolLabelEl = vidVolLabelEl;
  mvState.vidSpeedLabelEl = vidSpeedLabelEl;
  mvState.vidLoopBtn = vidLoopBtn;
  mvState.commentsBtn = commentsBtn;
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
const userPausedGuard = new WeakMap();

function findNativePausePlayButton(video, wantPause) {
  if (!video || !video.isConnected) return null;
  const vr = video.getBoundingClientRect();
  const labels = wantPause
    ? /^(?:暫停|暂停|Pause|暫停影片|暂停视频|Pause video)$/i
    : /^(?:播放|Play|播放影片|播放视频|Play video)$/i;
  let root = video.parentElement;
  for (let d = 0; d < 8 && root && root !== document.body; d++, root = root.parentElement) {
    if (root.matches('[role="feed"], [role="main"]')) break;
    const btns = root.querySelectorAll('[role="button"][aria-label], button[aria-label]');
    for (let i = 0; i < btns.length; i++) {
      const btn = btns[i];
      if (!btn.isConnected || btn.closest("#ffe-mv-toolbar, #ffe-mv-bottom-nav, [data-ffe-ui]")) continue;
      const aria = (btn.getAttribute("aria-label") || "").trim();
      if (!labels.test(aria)) continue;
      const br = btn.getBoundingClientRect();
      if (br.width >= 16 && br.height >= 16 && br.right >= vr.left - 40 && br.left <= vr.right + 40 && br.bottom >= vr.top - 40 && br.top <= vr.bottom + 80) {
        return btn;
      }
    }
  }
  return null;
}

function isUserPauseGuarded(v) {
  if (!v) return false;
  const until = userPausedGuard.get(v) || 0;
  return until > 0 && performance.now() < until;
}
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

function togglePrimaryNativeVideoPlayback() {
  const kind = getNativeMediaRouteKind();
  if (kind !== "video" && kind !== "reel") return false;
  if (typeof invalidatePrimaryMediaCache === "function") invalidatePrimaryMediaCache();
  const v = findPrimaryNativeVideo();
  if (!v || !v.isConnected) return false;
  if (!v.paused && !v.ended) {
    // 立即中止任何殘留的自動播放重試，並啟動 700ms 防 FB 自動播回彈護盾
    playbackGeneration++;
    userPausedGuard.set(v, performance.now() + 700);
    const nativePauseBtn = findNativePausePlayButton(v, true);
    if (nativePauseBtn) {
      try {
        nativePauseBtn.click();
      } catch { }
    }
    if (!v.paused) {
      try {
        v.pause();
      } catch { }
    }
    setTimeout(() => {
      if (v.isConnected && isUserPauseGuarded(v) && !v.paused) {
        try {
          v.pause();
        } catch { }
        updateToolbarIndicators();
      }
    }, 80);
    updateToolbarIndicators();
    return true;
  }
  // 續播或播畢重播：解除防回彈暫停鎖與防循環結尾暫停鎖定
  userPausedGuard.delete(v);
  if (typeof endedPausedVideos !== "undefined") endedPausedVideos.delete(v);
  if (typeof reelPausedAtEnd !== "undefined") reelPausedAtEnd.delete(v);
  const atEnd = v.ended || (Number.isFinite(v.duration) && v.duration > 1 && v.currentTime >= v.duration - 0.5);
  if (atEnd) {
    try {
      v.currentTime = 0;
    } catch { }
  }
  if (state.buttons.volume) {
    if (typeof applyVolumeTo === "function") applyVolumeTo(v);
    if (state.settings.volume > 0 && typeof unmuteVideoViaNativeButton === "function") {
      unmuteVideoViaNativeButton(v);
    }
  }
  if (state.buttons.speed && typeof applySpeedTo === "function") applySpeedTo(v);
  const nativePlayBtn = !atEnd ? findNativePausePlayButton(v, false) : null;
  if (nativePlayBtn) {
    try {
      nativePlayBtn.click();
    } catch { }
  }
  if (v.paused) {
    try {
      const p = v.play();
      if (p && typeof p.catch === "function") {
        p.catch((error) => {
          if (error && error.name === "NotAllowedError" && v.paused && v.isConnected) {
            try {
              v.muted = true;
              const p2 = v.play();
              if (p2 && typeof p2.catch === "function") p2.catch(() => { });
            } catch { }
          }
        });
      }
    } catch { }
  }
  updateToolbarIndicators();
  return true;
}

function handleToolbarVideoStateEvent(e) {
  const kind = getNativeMediaRouteKind();
  if (kind !== "video" && kind !== "reel") return;
  const v = e && e.target;
  if (!v || v.tagName !== "VIDEO") return;
  // 若在使用者按下暫停後的防回彈視窗內，FB React 試圖自動重播，立即攔截壓回暫停
  if (e.type === "play" && isUserPauseGuarded(v)) {
    try {
      v.pause();
    } catch { }
    updateToolbarIndicators();
    return;
  }
  const primary = findPrimaryNativeVideo();
  if (primary && v !== primary) return;
  updateToolbarIndicators();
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
    if (!isMediaCommentsSidebarOpenPref()) syncMediaCommentsSidebarVisibility(kind);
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
  if (tutorialUI.root && tutorialUI.href !== window.location.href) closeTutorial();
  queueTutorial();
  // 媒體教學由獨立模組依情境顯示，輪播計時不再等待舊入場提示。
  if (mvState.pendingEntryHint) {
    mvState.pendingEntryHint = false;
    if (!isSingleMediaView(kind) && kind === "photo" && mvState.photoAutoActive) scheduleNextPhotoStep();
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
    // 自動輪播切頁完成後即時偵測是否由最後一頁循環繞回前面頁碼（避免重播第 1、2 頁），正常前進則交由下方圖片載入完成後完整停留 2秒／5秒
    if (kind && mvState.photoAutoActive && mvState.slideCheckTimer) {
      const prevIdx = mvState.pendingAdvancePrevIndex;
      const seenSet = mvState.pendingAdvanceSeen;
      const curKey = extractMediaKeyFromHref(href);
      const wrapped = prevIdx > 0 && mvState.albumIndex > 0 && mvState.albumIndex < prevIdx;
      const movedForward = prevIdx > 0 && mvState.albumIndex > prevIdx;
      clearSlideCheckTimer();
      if (wrapped || (!movedForward && curKey && seenSet && seenSet.has(curKey))) {
        exitSlideshowAtEnd();
        return;
      }
      if (curKey) mvState.slideshowVisitedKeys.add(curKey);
    }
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
    document.documentElement?.removeAttribute("data-ffe-media-view");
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

function isWheelOverCommentsSidebar(e) {
  const t = e.target;
  if (t && t.closest) {
    if (t.closest('[role="complementary"], [role="textbox"], [contenteditable="true"], #ffe-mv-toolbar, #ffe-mv-bottom-nav, .ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-tutorial')) {
      return true;
    }
  }
  const sidebar = typeof findRightMediaCommentsSidebar === "function" ? findRightMediaCommentsSidebar() : null;
  if (sidebar && sidebar.isConnected && sidebar.getAttribute("data-ffe-media-comments-hidden") !== "1") {
    if (t && sidebar.contains(t)) return true;
    try {
      const sr = sidebar.getBoundingClientRect();
      if (sr.width > 40 && sr.height > 40 && e.clientX >= sr.left && e.clientX <= sr.right && e.clientY >= sr.top && e.clientY <= sr.bottom) {
        return true;
      }
    } catch { }
  }
  return false;
}

function handleMediaViewerWheel(e) {
  if (!state.isActivePage) return;
  const kind = getNativeMediaRouteKind();
  if (kind !== "photo" && kind !== "video") return;
  if (isWheelOverCommentsSidebar(e)) return;

  const media = kind === "photo" ? findPrimaryNativePhoto() : findPrimaryNativeVideo();
  let insideMedia = false;
  if (media && media.isConnected) {
    const r = media.getBoundingClientRect();
    insideMedia = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  }

  if (insideMedia) {
    if (kind === "photo") {
      e.preventDefault();
      e.stopPropagation();
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      zoomNativePhotoBy(factor);
    }
    return;
  }

  // Photo / Video 模式：滑鼠在圖影物件外（非留言側邊欄）滾輪觸發上一頁／下一頁
  if (!Number.isFinite(e.deltaY) || Math.abs(e.deltaY) < 4) return;
  const dir = e.deltaY > 0 ? "next" : "prev";
  if (!findNativeNavButton(dir)) return;
  e.preventDefault();
  e.stopPropagation();
  const now = performance.now();
  if (now - mvState.lastWheelNavAt < 280) return;
  mvState.lastWheelNavAt = now;
  if (dir === "next") {
    clearEndExitTimer();
    clickNativeNextMediaButton();
  } else {
    clickNativePrevMediaButton();
  }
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

function isBlockedByActiveDialog(el) {
  if (!el || getNativeMediaRouteKind()) return false;
  const dialogs = typeof getActiveFbDialogs === "function" ? getActiveFbDialogs() : [];
  if (!dialogs.length) return false;
  for (let i = 0; i < dialogs.length; i++) {
    if (dialogs[i].contains(el)) return false;
  }
  return true;
}

function findClickableMediaEntry(mediaEl, overlay = null) {
  if (!mediaEl || !mediaEl.isConnected) return null;
  if (mediaEl.closest(MV_UPPER_LAYER_SEL)) return null;
  if (isBlockedByActiveDialog(mediaEl)) return null;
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
  btn.title = isZhLocale() ? "開啟官方媒體檢視" : "Open media viewer";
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

  /* === MODULE: src/modules/auto_like.js === */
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

  /* === MODULE: src/modules/feed_actions.js === */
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

  /* === MODULE: src/modules/feed_hover_actions.js === */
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
    const btn = typeof resolveLikeTarget === "function" ? resolveLikeTarget(target) : target.closest(LIKE_SELECTOR);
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
      if (bestLike) return typeof scheduleAutoLikeHover === "function" ? scheduleAutoLikeHover(bestLike, pad) : false;
      return false;
    }
    if (bestLike) return typeof scheduleAutoLikeHover === "function" ? scheduleAutoLikeHover(bestLike, pad) : false;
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
      const btn = typeof resolveLikeTarget === "function" ? resolveLikeTarget(e.target) : null;
      if (btn) return;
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
    ".ffe-tutorial{position:fixed;right:20px;top:76px;z-index:10040;width:390px;max-width:calc(100vw - 24px);max-height:65dvh;overflow:auto;box-sizing:border-box;padding:18px;background:#F4F1EC;color:#3F5148;border:1px solid #8BA294;border-radius:14px;box-shadow:0 10px 30px #4a3e3430;font:13px/1.65 system-ui,sans-serif}",
    ".ffe-tutorial h2{margin:0 0 12px;font-size:16px}.ffe-tutorial h3{font-size:14px}.ffe-tutorial p{margin:10px 0 14px}",
    ".ffe-tutorial button{padding:7px 10px;margin:4px 5px 4px 0;border:1px solid #8BA294;border-radius:7px;background:#E7EEE8;color:#3F594A;font:inherit;cursor:pointer}.ffe-tutorial button:disabled{opacity:.45;cursor:default}.ffe-tutorial button[aria-pressed=true]{background:#769181;color:white}",
    ".ffe-tutorial :focus-visible,.ffe-tutorial:focus-visible{outline:2px solid #769181;outline-offset:2px}",
    ".ffe-tutorial-target{outline:3px solid #91AA99 !important;outline-offset:3px !important}",
    "@media(max-width:520px){.ffe-tutorial{right:12px !important;top:68px;max-height:55dvh}}",
    ".ww-rail.ffe-brand-panel{position:relative;display:flex;align-items:center;flex:0 0 auto;margin:0 8px 0 0;padding:0;border:0;background:transparent;opacity:1 !important;z-index:9999;font-family:system-ui,sans-serif}",
    ".ww-rail.ffe-brand-fallback{position:fixed;right:204px;top:8px;margin:0}",
    ".ffe-brand-panel #ffe-settings-btn{display:flex;align-items:center;justify-content:center;gap:7px;width:auto;height:40px;min-width:40px;padding:0 12px 0 0;border:1px solid #8BA294 !important;border-radius:22px;overflow:hidden;cursor:pointer;background:#E7EEE8;color:#3F594A;font-size:13px;font-weight:700;white-space:nowrap}",
    ".ffe-brand-panel #ffe-settings-btn[aria-expanded=true]{box-shadow:0 0 0 2px #76918155}",
    ".ffe-brand-panel #ffe-settings-btn img{flex-shrink:0}",
    ".ffe-brand-chevron{font-size:12px}",
    "@media(max-width:1100px){.ffe-brand-panel #ffe-settings-btn{width:40px;padding:0;border-radius:50%}.ffe-brand-name,.ffe-brand-chevron{display:none}}",
    ".ffe-brand-menu{position:absolute;top:calc(100% + 10px);right:0;width:360px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 80px);overflow:auto;box-sizing:border-box;padding:14px;background:#F4F1EC;color:#4A3F35;border:1px solid #C8BCB0;border-radius:14px;box-shadow:0 10px 28px #4a3e3430}",
    ".ffe-brand-menu[hidden]{display:none !important}",
    ".ffe-brand-tabs{display:flex;gap:8px;margin-bottom:12px}",
    ".ffe-brand-tabs .ffe-cat-btn{flex:1;width:auto;padding:9px 12px;background:#E5E5DD;border:1px solid #C8BCB0;border-radius:8px;color:#4A3F35;font-size:13px;cursor:pointer}",
    ".ffe-brand-tabs [aria-selected=true]{background:#769181;color:#FFF}",
    ".ffe-brand-page{display:none;gap:8px}",
    ".ffe-brand-page .ffe-drawer-title{border:0;padding:0;margin:0 0 3px;font-size:13px}",
    ".ffe-brand-page .ffe-drawer-cell{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px;padding:8px;background:#FFFDF9;border:1px solid #E1D9CF;border-radius:8px}",
    ".ffe-brand-control-label{flex:1;min-width:110px;font-size:12px;line-height:1.5}",
    ".ffe-brand-advanced{display:block;width:100%;margin-top:12px;padding:10px;background:#E5E5DD;color:#4A3F35;border:1px solid #C8BCB0;border-radius:8px;cursor:pointer;font-weight:600}",
    ".ffe-brand-panel button:focus-visible{outline:2px solid #769181;outline-offset:3px}",
    "@media(max-width:520px){.ffe-brand-menu{position:fixed;top:58px;right:12px}.ww-rail.ffe-brand-fallback{right:184px}}",
    ".ww-rail{scrollbar-width:thin;scrollbar-color:#8A6D5D #DDD5CC;opacity:0.6 !important;transition:opacity .18s ease !important}",
    ".ww-rail:hover,.ww-rail:focus-within,.ffe-drawer:hover,.ffe-drawer:focus-within,body:has(.ww-rail:hover,.ww-rail:focus-within,.ffe-drawer:hover,.ffe-drawer:focus-within) .ww-rail,body:has(.ww-rail:hover,.ww-rail:focus-within,.ffe-drawer:hover,.ffe-drawer:focus-within) .ffe-drawer{opacity:1 !important}",
    ".ffe-rail-expandable{display:flex;flex-direction:column;gap:6px;max-height:0;opacity:0;overflow:hidden;margin-bottom:0;transform:translateY(10px);pointer-events:none;transition:max-height .16s ease-out,opacity .14s ease-out,transform .16s ease-out,margin-bottom .16s ease-out}",
    ".ww-rail:hover .ffe-rail-expandable,.ww-rail:focus-within .ffe-rail-expandable,.ww-rail.ffe-rail-pinned .ffe-rail-expandable,body:has(.ffe-drawer.ffe-drawer-open) .ww-rail .ffe-rail-expandable{max-height:150px;opacity:1;margin-bottom:6px;transform:translateY(0);pointer-events:auto}",
    ".ww-rail::-webkit-scrollbar{width:6px}",
    ".ww-rail::-webkit-scrollbar-track{background:#DDD5CC;border-radius:3px}",
    ".ww-rail::-webkit-scrollbar-thumb{background:#8A6D5D;border-radius:3px}",
    ".ww-rail::-webkit-scrollbar-thumb:hover{background:#72584A}",
    ".ffe-cat-wrap{position:relative;display:flex;align-items:center}",
    ".ffe-cat-btn{position:relative;padding:8px 0;width:40px;height:38px;border:1px solid #C8BCB0;border-radius:8px;cursor:pointer;font-size:17px;line-height:1;display:flex;align-items:center;justify-content:center;background:#EFEAE4;color:#4A3F35;transition:background .15s ease,border-color .15s ease,transform .15s ease}",
    ".ffe-cat-btn:hover{background:#E4DBD1;border-color:#B2A293}",
    ".ffe-cat-btn.ffe-cat-active{background:#A67B6B;color:#FFFFFF;border-color:#8F6758}",
    ".ffe-cat-btn.ffe-logo-btn{padding:3px;width:40px;height:40px;background:#F7F3ED;border:1.5px solid #96AB9E}",
    ".ffe-cat-btn.ffe-logo-btn:hover{background:#EFE8DF;border-color:#769181}",
    ".ffe-cat-dot{position:absolute;top:4px;right:4px;width:7px;height:7px;border-radius:50%;background:#769181;display:none}",
    ".ffe-cat-btn.ffe-cat-has-on .ffe-cat-dot{display:block}",
    ".ffe-cat-btn.ffe-cat-active .ffe-cat-dot{background:#FFFFFF}",
    ".ffe-drawer{position:fixed;left:64px;z-index:10000;display:none;flex-direction:row;align-items:center;gap:8px;padding:8px 12px;background:rgba(221,213,204,0.97);border:1.5px solid #B6A89A;border-radius:12px;box-shadow:0 10px 28px rgba(74,62,52,0.22);backdrop-filter:blur(8px);max-width:calc(100vw - 84px);overflow-x:auto;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif;opacity:0.6 !important;transition:opacity .18s ease !important}",
    ".ffe-drawer.ffe-drawer-open{display:flex}",
    ".ffe-drawer-title{font-size:11.5px;font-weight:700;color:#5C5046;white-space:nowrap;padding-right:8px;border-right:1px solid #C0B3A6;margin-right:2px}",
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
    const docLang = (document.documentElement?.lang || "").trim().toLowerCase();
    if (docLang) return docLang.startsWith("zh");
    const navLang = (navigator.language || "").toLowerCase();
    return navLang.startsWith("zh");
  }
  // 舊控制項保存中英對照，顯示時只選目前頁面語言。
  function getControlText(text) {
    const divider = text.lastIndexOf(" / ");
    if (divider < 0) return text;
    return isZhLocale() ? text.slice(0, divider) : text.slice(divider + 3);
  }

  function getSettingsI18n() {
    if (isZhLocale()) {
      return {
        ariaLabel: "Facebook 全能增強器 進階設定",
        title: "⚙️ Facebook 全能增強器 — 進階設定",
        subtitle: "v3.5.0 控制中心｜所有設定即時生效並自動儲存",
        closeTitle: "關閉設定視窗",
        lightboxModeLabel: "全域滑鼠懸停觸發方式與延遲（媒體頁／點讚／留言窗／分享）",
        lightboxModeDesc: "統一控管圖片影片開啟官方媒體頁、游標自動點讚、懸浮留言開關對話窗與懸浮分享複製連結之懸停觸發延遲（預設 800ms）",
        hoverDelayLabel: "全域滑鼠懸停觸發延遲（400～1200ms）",
        hoverDelayDesc: "游標靜止滿此毫秒數才觸發（左下角工具列與抽屜不受此限，維持即時展開）",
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
              { key: "hoverCommentDialog", label: "懸浮 🗨️ 留言鈕自動開啟貼文對話窗（移出窗外自動退出）", desc: "依下方全域懸停延遲（預設 800ms）自動展開貼文對話窗；移至對話窗外空白區域滿相同秒數自動關閉" },
              { key: "hoverShareCopy", label: "懸浮「分享」鈕自動觸發複製貼文連結", desc: "依下方全域懸停延遲（預設 800ms）靜默點開分享視窗並點擊官方「複製連結」（預設不啟用）" },
              { key: "mediaCenterToast", label: "Photo／Video／Reel 頁面左下角浮現 3 秒提示彈窗", desc: "進入媒體頁或切換輪播時於左下角顯示白字黑底上升提示；取消勾選後不顯示且不占用倒數秒數" },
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
      ariaLabel: "FB Omni Enhancer Advanced Settings",
      title: "⚙️ FB Omni Enhancer — Settings",
      subtitle: "v3.5.0 Control Center | Changes apply immediately and auto-save",
      closeTitle: "Close settings",
      lightboxModeLabel: "Global Hover Trigger Mode & Delay (Media / Like / Dialog / Share)",
      lightboxModeDesc: "Unified hover delay (default 800ms) for media viewer, hover auto-like, comment dialog, and share link copy",
      hoverDelayLabel: "Global hover trigger delay (400–1200ms)",
      hoverDelayDesc: "Pointer must rest for this duration before triggering (enhancer menu opens instantly on click)",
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
            { key: "hoverCommentDialog", label: "Hover 🗨️ Comment to open post dialog (hover outside to close)", desc: "Uses the global hover delay below (default 800ms) to open and close the post dialog" },
            { key: "hoverShareCopy", label: "Hover Share to auto-copy official post link", desc: "Uses the global hover delay below (default 800ms) to silently trigger Facebook's Copy link button (disabled by default)" },
            { key: "mediaCenterToast", label: "Show bottom-left 3s toast popup on Photo/Video/Reel", desc: "Displays a dark bottom-left slide-up toast on media pages; uncheck to skip hints and start autoplay countdown immediately" },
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
    } else if (key === "hoverCommentDialog" || key === "hoverShareCopy") {
      if (typeof clearAllFeedHoverActions === "function") clearAllFeedHoverActions();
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
      hoverCommentDialog: true,
      hoverShareCopy: false,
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
    const delaySelect = modal.querySelector("#ffe-global-hover-delay");
    if (delaySelect) {
      const d = typeof getGlobalHoverDelayMs === "function" ? getGlobalHoverDelayMs() : 800;
      delaySelect.value = String(d);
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

    // 全域滑鼠懸停觸發延遲（400~1200ms）
    const delayRow = document.createElement("div");
    delayRow.className = "ffe-setting-row";
    const delayInfo = document.createElement("div");
    delayInfo.className = "ffe-setting-info";
    const delayLabel = document.createElement("div");
    delayLabel.className = "ffe-setting-label";
    delayLabel.textContent = t.hoverDelayLabel;
    const delayDesc = document.createElement("div");
    delayDesc.className = "ffe-setting-desc";
    delayDesc.textContent = t.hoverDelayDesc;
    delayInfo.appendChild(delayLabel);
    delayInfo.appendChild(delayDesc);

    const delaySelect = document.createElement("select");
    delaySelect.id = "ffe-global-hover-delay";
    delaySelect.className = "ffe-select";
    for (let ms = 400; ms <= 1200; ms += 100) {
      const opt = document.createElement("option");
      opt.value = String(ms);
      opt.textContent = `${ms} ms`;
      delaySelect.appendChild(opt);
    }
    const curDelay = typeof getGlobalHoverDelayMs === "function" ? getGlobalHoverDelayMs() : 800;
    delaySelect.value = String(curDelay);
    registerEventListener(delaySelect, "change", () => {
      const safeDelay = typeof clampHoverTriggerDelay === "function" ? clampHoverTriggerDelay(delaySelect.value) : 800;
      state.settings.imageLightboxDelay = safeDelay;
      GM_setValue("imageLightboxDelay", safeDelay);
      updateNumericLabels();
    });
    delayRow.appendChild(delayInfo);
    delayRow.appendChild(delaySelect);
    commentSec.appendChild(delayRow);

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

  /* === MODULE: src/ui/tutorial.js === */
// 分層教學內容與狀態獨立於呈現，供本地單元測試使用。
const TUTORIAL_VERSION = 1;
const tutorialUI = { root: null, timer: 0, watch: 0, target: null, restore: null, href: "", locale: "", keyHandler: null };
function tutorialText(zh, en) { return isZhLocale() ? zh : en; }
function getTutorialContext() {
  const kind = getNativeMediaRouteKind();
  return {
    kind: kind || "feed",
    single: kind ? isSingleMediaView(kind) : false,
    nav: !!(kind && (findNativeNavButton("next") || findNativeNavButton("prev"))),
    delay: clampHoverTriggerDelay(state.settings.imageLightboxDelay),
    hover: !!state.buttons.imageLightbox,
    mode: state.settings.imageLightboxMode,
    comments: !!state.buttons.hoverCommentDialog,
    share: !!state.buttons.hoverShareCopy,
    sec: Number(state.settings.lightboxPhotoAutoSec) === 5 ? 5 : 2,
  };
}
function tutorialContextKey(ctx) {
  return ctx.kind === "feed" || ctx.kind === "reel" ? ctx.kind : ctx.kind + (ctx.single ? "-single" : "-album");
}
function tutorialStorageKey(ctx) { return "ffeTutorialV" + TUTORIAL_VERSION + ":" + tutorialContextKey(ctx); }
function tutorialWasSeen(ctx) { return !!GM_getValue(tutorialStorageKey(ctx), false); }
function saveTutorialProgress(ctx, result) {
  if (result === "completed" || result === "skipped") GM_setValue(tutorialStorageKey(ctx), result);
}
function getTutorialSteps(ctx, zh = isZhLocale()) {
  const t = (a, b) => zh ? a : b;
  const step = (title, body, target) => ({ title, body, target });
  const enabled = value => value ? t("已啟用", "Enabled") : t("未啟用", "Disabled");
  if (ctx.kind === "feed") return [
    step(t("先從增強器開始", "Start with Enhancer"),
      t("點擊右上角增強器，在「版面排版」調整欄數與卡片高度。隨時可從這裡開啟操作指南。",
        "Click Enhancer at the top right. Use Layout & Columns to adjust columns and card height. The operation guide is always available here."), "brand"),
    step(t("懸停開啟圖片與影片", "Open photos and videos"),
      t("媒體檢視器：" + enabled(ctx.hover) + "。觸發方式：" + (ctx.mode === "shift" ? "Shift＋懸停" : ctx.mode === "button" ? "點擊放大鏡" : "靜止懸停") + "。目前延遲 " + ctx.delay + "ms，可到進階設定調整。",
        "Media viewer: " + enabled(ctx.hover) + ". Trigger: " + (ctx.mode === "shift" ? "Shift + hover" : ctx.mode === "button" ? "click the magnifier" : "still hover") + ". Current delay: " + ctx.delay + "ms. Change it in Advanced settings."), "brand"),
    step(t("留言與分享的懸停功能", "Hover actions for comments and sharing"),
      t("留言對話窗：" + enabled(ctx.comments) + "；分享複製連結：" + enabled(ctx.share) + "（預設關閉）。啟用後依 " + ctx.delay + "ms 懸停觸發，可在進階設定切換。教學不會代你複製或點讚。",
        "Comment dialog: " + enabled(ctx.comments) + "; copy share link: " + enabled(ctx.share) + " (off by default). Enabled actions use the " + ctx.delay + "ms hover delay. Change them in Advanced settings. This tutorial never copies links or likes posts for you."), "brand"),
  ];
  const steps = [step(t("先學會返回", "Know how to exit"),
    ctx.single
      ? t("單張照片、單一影片或 Reel：在媒體主體單擊即可返回上一頁。避開影片底部原生播放控制列。也可使用頂部關閉按鈕。",
          "Single photo, single video or Reel: click the media itself to return to the previous page. Avoid the video's native controls at the bottom. You can also use Close in the top toolbar.")
      : t("多圖／多影音貼文：在媒體主體雙擊返回上一頁，或使用頂部關閉按鈕。單擊會啟動或暫停輪播。",
          "Multi-item post: double-click the media itself to return to the previous page, or use Close in the top toolbar. A single click starts or pauses the slideshow."), "media")];
  if (ctx.kind === "photo") steps.push(step(t("圖片內縮放，空白區切頁", "Zoom inside, navigate outside"),
    t("游標在圖片內時，滾輪縮放，放大後可拖曳平移。" + (ctx.nav ? "移到圖片外空白區，向下滾切下一張、向上滾切上一張。" : "目前沒有可用的上／下一張導覽。") + "留言欄仍保留正常捲動。",
      "Use the wheel inside the photo to zoom, then drag to pan." + (ctx.nav ? " In the empty area outside the photo, scroll down for next and up for previous." : " No previous/next navigation is currently available.") + " The comments sidebar keeps normal scrolling."), "media"));
  else if (ctx.kind === "video" && ctx.nav) steps.push(step(t("影片外空白區切頁", "Navigate outside the video"),
    t("游標移到影片外空白區，向下滾切下一項、向上滾切上一項。影片內不提供圖片縮放；留言欄與播放控制列保留原操作。",
      "In the empty area outside the video, scroll down for next and up for previous. Video does not use photo zoom. Comments and native playback controls retain their own behavior."), "media"));
  steps.push(step(t("認識頂部工具列", "Explore the top toolbar"),
    ctx.kind === "photo"
      ? t("可旋轉、還原及下載照片。" + (!ctx.single ? "單擊圖片切換輪播；目前每張停留 " + ctx.sec + " 秒，可切換 2 秒／5 秒，末張停滿後退出。" : ""),
          "Rotate, reset and download photos." + (!ctx.single ? " Click the photo to toggle the slideshow. Current interval: " + ctx.sec + "s. Choose 2s or 5s; the last photo stays for the full interval before exiting." : ""))
      : t("可播放／暫停、調整全域音量與倍速、切換子母畫面及下載。全域播完暫停與檢視器循環為不同開關，快捷鍵需先啟用。",
          "Play or pause, adjust global volume and speed, use Picture-in-Picture and download. Global pause-at-end and viewer looping are separate switches. Enable video hotkeys before using them."), "toolbar"));
  return steps;
}
function createTutorialSession(steps, finish) {
  let index = 0, closed = false;
  return {
    get index() { return index; },
    get current() { return steps[index]; },
    get closed() { return closed; },
    next() {
      if (closed) return;
      if (index < steps.length - 1) index++;
      else { closed = true; finish("completed"); }
    },
    back() { if (!closed) index = Math.max(0, index - 1); },
    skip() { if (!closed) { closed = true; finish("skipped"); } },
  };
}
function closeTutorial() {
  clearTimeout(tutorialUI.timer);
  clearInterval(tutorialUI.watch);
  tutorialUI.timer = tutorialUI.watch = 0;
  if (tutorialUI.keyHandler) document.removeEventListener("keydown", tutorialUI.keyHandler, true);
  tutorialUI.keyHandler = null;
  tutorialUI.target?.classList.remove("ffe-tutorial-target");
  tutorialUI.target = null;
  const focused = tutorialUI.root?.contains(document.activeElement);
  tutorialUI.root?.remove();
  tutorialUI.root = null;
  if (focused && tutorialUI.restore?.isConnected) tutorialUI.restore.focus();
}
function tutorialTarget(name, ctx) {
  if (name === "brand") return resources.settingsBtn;
  if (name === "toolbar") return mvState.toolbar;
  return ctx.kind === "photo" ? findPrimaryNativePhoto() : findPrimaryNativeVideo();
}
function canShowTutorial(ctx) {
  if (!state.isActivePage || document.hidden || document.getElementById("ffe-tutorial")) return false;
  if (ctx.kind !== getTutorialContext().kind) return false;
  const target = tutorialTarget(ctx.kind === "feed" ? "brand" : "media", ctx);
  if (!target?.isConnected || !target.getBoundingClientRect().width) return false;
  if (ctx.kind === "feed" && resources.panel?.classList.contains("ffe-brand-fallback")) return false;
  return ![...document.querySelectorAll('[role="dialog"],[aria-modal="true"],.ffe-modal-backdrop')]
    .some(el => !el.contains(target) && el.getBoundingClientRect().width > 0);
}
function createTutorialCard(manual) {
  closeTutorial();
  const root = document.createElement("section");
  root.id = "ffe-tutorial";
  root.className = "ffe-tutorial";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-label", tutorialText("Facebook 全能增強器操作指南", "FB Omni Enhancer operation guide"));
  tutorialUI.root = root;
  tutorialUI.restore = document.activeElement;
  tutorialUI.href = location.href;
  tutorialUI.locale = isZhLocale();
  document.body.append(root);
  tutorialUI.watch = setInterval(() => {
    if (!state.isActivePage || location.href !== tutorialUI.href || isZhLocale() !== tutorialUI.locale) {
      closeTutorial();
      if (state.isActivePage) queueTutorial();
    }
  }, 500);
  tutorialUI.keyHandler = e => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopImmediatePropagation();
      root.ffeOnEscape?.();
    }
  };
  document.addEventListener("keydown", tutorialUI.keyHandler, true);
  if (manual) root.tabIndex = -1;
  return root;
}
function tutorialButton(text, action) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = text;
  registerEventListener(btn, "click", action);
  return btn;
}
function showTutorial(ctx = getTutorialContext(), manual = false) {
  if (manual) closeAllDrawers();
  const steps = getTutorialSteps(ctx);
  const root = createTutorialCard(manual);
  if (ctx.kind !== "feed") {
    root.style.right = Math.max(12, window.innerWidth - getStageHorizontalCenter(ctx.kind) - 195) + "px";
  }
  const session = createTutorialSession(steps, result => {
    saveTutorialProgress(ctx, result);
    closeTutorial();
  });
  root.ffeOnEscape = () => session.skip();
  const render = () => {
    tutorialUI.target?.classList.remove("ffe-tutorial-target");
    const current = session.current;
    const heading = document.createElement("h2");
    heading.textContent = current.title + " (" + (session.index + 1) + "/" + steps.length + ")";
    const body = document.createElement("p");
    body.textContent = current.body;
    const actions = document.createElement("div");
    const back = tutorialButton(tutorialText("上一步", "Back"), () => { session.back(); render(); });
    back.disabled = session.index === 0;
    actions.append(back,
      tutorialButton(tutorialText("略過教學", "Skip tutorial"), () => session.skip()),
      tutorialButton(session.index === steps.length - 1 ? tutorialText("完成", "Done") : tutorialText("下一步", "Next"),
        () => { session.next(); if (!session.closed) render(); }));
    root.replaceChildren(heading, body, actions);
    const target = tutorialTarget(current.target, ctx);
    if (target?.isConnected) { target.classList.add("ffe-tutorial-target"); tutorialUI.target = target; }
  };
  render();
  registerEventListener(root, "keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); session.skip(); }
  });
  if (manual) root.focus();
}
function queueTutorial() {
  const ctx = getTutorialContext();
  if (tutorialUI.timer || tutorialUI.root || tutorialWasSeen(ctx)) return;
  tutorialUI.timer = setTimeout(() => {
    tutorialUI.timer = 0;
    if (tutorialContextKey(ctx) !== tutorialContextKey(getTutorialContext()) || !state.isActivePage) return;
    if (canShowTutorial(ctx)) showTutorial(getTutorialContext());
    else queueTutorial();
  }, 1500);
}
function openOperationGuide() {
  closeAllDrawers();
  const root = createTutorialCard(true);
  root.ffeOnEscape = closeTutorial;
  let tab = getTutorialContext().kind;
  const render = () => {
    const heading = document.createElement("h2");
    heading.textContent = tutorialText("操作指南", "Operation guide");
    const tabs = document.createElement("div");
    tabs.setAttribute("role", "group");
    tabs.setAttribute("aria-label", tutorialText("指南分類", "Guide categories"));
    for (const [key, zh, en] of [["feed", "動態牆", "Feed"], ["photo", "照片", "Photos"], ["video", "影片", "Video"], ["reel", "Reels", "Reels"], ["keys", "快捷鍵", "Hotkeys"]]) {
      const btn = tutorialButton(tutorialText(zh, en), () => { tab = key; render(); });
      btn.setAttribute("aria-pressed", String(tab === key));
      tabs.append(btn);
    }
    const content = document.createElement("div");
    if (tab === "keys") {
      const p = document.createElement("p");
      p.textContent = tutorialText("影片快捷鍵啟用後：←／→ 快退／快進 5 秒、[／] 調倍速、P 子母畫面、F 全螢幕。照片頁可按 R 旋轉、0 還原。輸入文字時不觸發這些快捷鍵。",
        "With video hotkeys enabled: arrows seek 5s, brackets change speed, P toggles PiP and F fullscreen. On photos, R rotates and 0 resets. These shortcuts do not run while typing.");
      content.append(p);
    } else {
      for (const single of tab === "photo" || tab === "video" ? [true, false] : [true]) {
        const ctx = { ...getTutorialContext(), kind: tab, single, nav: !single };
        if (tab === "photo" || tab === "video") {
          const h = document.createElement("h3");
          h.textContent = single ? tutorialText("單件媒體", "Single item") : tutorialText("多件貼文（有切頁按鈕時）", "Multi-item post (when navigation is available)");
          content.append(h);
        }
        for (const step of getTutorialSteps(ctx)) {
          const p = document.createElement("p");
          const strong = document.createElement("strong");
          strong.textContent = step.title + " — ";
          p.append(strong, document.createTextNode(step.body));
          content.append(p);
        }
      }
    }
    const footer = document.createElement("div");
    footer.append(tutorialButton(tutorialText("重播目前頁面教學", "Replay tutorial for this page"), () => showTutorial(getTutorialContext(), true)),
      tutorialButton(tutorialText("關閉", "Close"), closeTutorial));
    root.replaceChildren(heading, tabs, content, footer);
  };
  render();
  registerEventListener(root, "keydown", e => {
    if (e.key === "Escape") { e.stopPropagation(); closeTutorial(); }
  });
  root.focus();
}

  /* === MODULE: src/ui/control_panel.js === */
  function updateButtonStyle(btn, isActive) {
    btn.style.backgroundColor = isActive ? "#769181" : "#EFEAE4";
    btn.style.color = isActive ? "#FFFFFF" : "#4A3F35";
    btn.style.border = isActive ? "1px solid #657F70" : "1px solid #C8BCB0";
  }
  function createBrandLogoSvg() {
    const img = document.createElement("img");
    img.src = "data:image/png;base64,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";
    img.alt = "";
    img.width = 40;
    img.height = 40;
    img.style.cssText = "display:block;width:40px;height:40px;border-radius:50%;object-fit:cover";
    return img;
  }
  function mountBrandPanel() {
    const panel = resources.panel;
    if (!panel || !state.isActivePage) return;
    const nav = document.querySelector('[role="navigation"][aria-label="帳號控制項和設定"],[role="navigation"][aria-label="Account controls and settings"],[role="navigation"][aria-label="帐号控制项和设置"]');
    if (nav) {
      if (panel.parentElement !== nav) nav.prepend(panel);
      panel.classList.remove("ffe-brand-fallback");
    } else {
      if (!panel.isConnected) document.body.append(panel);
      panel.classList.add("ffe-brand-fallback");
    }
    queueTutorial();
  }
  let brandMountObserver = null;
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
      color: "#8A6D5D",
      whiteSpace: "nowrap",
    });
    return el;
  }
  function updateNumericLabels() {
    const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
    if (resources.colLabel?.isConnected) {
      resources.colLabel.textContent = isZh ? `${state.settings.columns}欄` : `${state.settings.columns}col`;
      resources.colLabel.style.color = state.buttons.columns ? "#8A6D5D" : "#8D8176";
    }
    if (resources.heightLabel?.isConnected) {
      resources.heightLabel.textContent = `${state.settings.maxHeight}vh`;
      resources.heightLabel.style.color = state.buttons.height ? "#8A6D5D" : "#8D8176";
    }
    if (resources.volLabel?.isConnected) {
      resources.volLabel.textContent = `${Math.round(state.settings.volume * 100)}%`;
      resources.volLabel.style.color = state.buttons.volume ? "#8A6D5D" : "#8D8176";
    }
    if (resources.speedLabel?.isConnected) {
      resources.speedLabel.textContent = `${Number(state.settings.playbackRate).toFixed(2).replace(/\.00$/, ".0").replace(/(\.\d)0$/, "$1")}x`;
      resources.speedLabel.style.color = state.buttons.speed ? "#8A6D5D" : "#8D8176";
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
      resources.lightboxLabel.style.color = state.buttons.imageLightbox ? "#8A6D5D" : "#8D8176";
    }
  }
  function updatePadLabel() {
    if (resources.padBtn?.isConnected) {
      resources.padBtn.title = getControlText(`游標觸發範圍 ${state.settings.hoverPad}px（僅貼文） / Post-only hover pad (${state.settings.hoverPad}px)`);
    }
    if (resources.padLabel?.isConnected) {
      resources.padLabel.textContent = state.buttons.hoverPad ? `${state.settings.hoverPad}px` : "off";
      resources.padLabel.style.color = state.buttons.hoverPad ? "#8A6D5D" : "#8D8176";
    }
  }
  function updateModeLabels() {
    if (resources.likeBtn?.isConnected) {
      resources.likeBtn.title = getControlText(state.buttons.autoLikePost
        ? "游標自動點讚（僅留言） / Hover like (comments only)"
        : "游標自動點讚 / Hover auto-like");
    }
    if (resources.expandBtn?.isConnected) {
      resources.expandBtn.title = getControlText(state.buttons.postExpand
        ? "自動展開留言／回覆／更多留言（游標展開已停用） / Comments, replies and more-comments auto-expand"
        : "自動展開留言／回覆／更多留言 / Comments, replies and more-comments auto-expand");
    }
    for (const cell of resources.panel?.querySelectorAll(".ffe-drawer-cell") || []) {
      const label = cell.querySelector(".ffe-brand-control-label");
      if (label) label.textContent = cell.querySelector("[data-ffe-btn]")?.title || "";
    }
    updateNumericLabels();
    updateCategoryDots();
  }
  function updateCategoryDots() {
    const map = {
      layout: state.buttons.sidebar || state.buttons.columns || state.buttons.height,
      feed: state.buttons.preventRefresh || state.buttons.allComments || state.buttons.postExpand || state.buttons.otherExpand || state.buttons.adHide || state.buttons.hideSuggested || state.buttons.like || state.buttons.autoLikePost || state.buttons.hoverPad,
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
    if (resources.panel?.isConnected) {
      resources.panel.querySelector(".ffe-brand-menu")?.setAttribute("hidden", "");
      resources.settingsBtn?.setAttribute("aria-expanded", "false");
    }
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
    for (const [key, page] of Object.entries(resources.drawerContainers)) {
      page.style.display = key === cat ? "grid" : "none";
      resources.drawerTriggers[key]?.setAttribute("aria-selected", String(key === cat));
      if (resources.drawerTriggers[key]) resources.drawerTriggers[key].tabIndex = key === cat ? 0 : -1;
    }
    resources.panel.querySelector(".ffe-brand-menu").removeAttribute("hidden");
    resources.settingsBtn.setAttribute("aria-expanded", "true");
    resources.activeDrawer = cat;
    return true;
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
      backgroundColor: "#EFEAE4",
      color: "#4A3F35",
      border: "1px solid #C8BCB0",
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
    const label = document.createElement("span");
    label.className = "ffe-brand-control-label";
    label.textContent = elements[0]?.title || "";
    cell.append(label);
    return cell;
  }
  let outsideDrawerListenerBound = false;
  function createControlPanel() {
    if (!state.isActivePage || !document.body) return;
    if (state.panelCreated && resources.panel) { mountBrandPanel(); return; }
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
    panel.classList.add("ffe-brand-panel");
    const menu = document.createElement("div");
    menu.className = "ffe-brand-menu";
    menu.id = "ffe-brand-menu";
    menu.hidden = true;
    menu.setAttribute("role", "dialog");
    menu.setAttribute("aria-label", "FB Omni Enhancer");
    const tabs = document.createElement("div");
    tabs.className = "ffe-brand-tabs";
    tabs.setAttribute("role", "tablist");
    menu.append(tabs);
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
      btn.title = getControlText(title);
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

    const heightBtn = createIconButton("↕️", "height", applyMultiColumnCSS, `高度控制（${CONFIG.HEIGHT_MIN}～${CONFIG.HEIGHT_MAX}vh，每次${CONFIG.HEIGHT_STEP}） / Height control (${CONFIG.HEIGHT_MIN}–${CONFIG.HEIGHT_MAX}vh, step ${CONFIG.HEIGHT_STEP})`);
    const heightControlGroup = createControlGroup([
      createSmallButton("−", () => adjustMaxHeight(-CONFIG.HEIGHT_STEP)),
      createSmallButton("+", () => adjustMaxHeight(CONFIG.HEIGHT_STEP)),
    ]);
    const heightLabel = createValueLabel("ffe-label-height");
    resources.heightLabel = heightLabel;

    // === 2. 自動互動與淨化抽屜元件 ===
    const preventRefreshBtn = createIconButton("🔒", "preventRefresh", null, "防止切換分頁自動重新整理 / Prevent auto-refresh on tab switch");
    const allCommentsBtn = createIconButton("📋", "allComments", () => { if (state.buttons.allComments) pump(true); }, "預設切換所有／最新留言（燈箱內按 Insert／Ctrl+Insert） / Default All or Newest comments (Insert or Ctrl+Insert)");
    const postExpandBtn = createIconButton("📖", "postExpand", () => { if (state.buttons.postExpand) { seedInteractives(); pump(true); } }, "貼文自動展開查看更多 / Auto-expand post See More");
    const expandBtn = createIconButton("💬", "otherExpand", () => { if (state.buttons.otherExpand) { seedInteractives(); pump(true); } }, "安全版自動展開留言（僅燈箱與單一貼文頁） / Auto-expand comments in post dialogs and single-post pages");
    resources.expandBtn = expandBtn;
    const adHideBtn = createIconButton("🚫", "adHide", () => {
      seedInteractives();
      applyExtraContentFilters();
      syncCycleTimer(false);
      pump(true);
    }, "隱藏贊助文（0ms 直接過濾） / Hide Sponsored posts (instant CSS)", "ffe-btn-ad-hide");
    const hideSuggestedBtn = createIconButton("🧭", "hideSuggested", () => {
      seedInteractives();
      applyExtraContentFilters();
      syncCycleTimer(false);
      pump(true);
    }, "隱藏推薦貼文（為你推薦／追蹤／加入） / Hide Suggested posts (Follow/Join)", "ffe-btn-hide-suggested");
    const likeBtn = createIconButton("❤️", "like", () => { if (!state.buttons.like) state.pendingLike = null; }, "游標自動點讚 / Hover auto-like");
    resources.likeBtn = likeBtn;
    const autoLikePostBtn = createIconButton("👍", "autoLikePost", () => {
      state.pendingLike = null;
      seedInteractives();
      syncCycleTimer(true);
      pump(true);
    }, "貼文自動點讚（每4秒，排除留言與廣告） / Auto-like posts every 4s (excluding comments and ads)");
    const hoverBtn = createIconButton("🎯", "hoverPad", updatePadLabel, "游標觸發範圍（僅貼文） / Post-only hover pad");
    resources.padBtn = hoverBtn;
    const hoverControlGroup = createControlGroup([
      createSmallButton("−", () => adjustHoverPad(-CONFIG.HOVER_PAD_STEP)),
      createSmallButton("+", () => adjustHoverPad(CONFIG.HOVER_PAD_STEP)),
    ]);
    const padLabel = createValueLabel("ffe-label-pad");
    resources.padLabel = padLabel;

    // === 3. 影片與媒體抽屜元件（音量聯動、統一倍速、懸浮播放、PiP、快捷鍵、Reels 播完暫停） ===
    const buildDrawer = (cat, titleText, cells) => {
      const drawer = document.createElement("div");
      drawer.id = `ffe-drawer-${cat}`;
      drawer.className = "ffe-brand-page";
      drawer.setAttribute("role", "tabpanel");
      drawer.setAttribute("aria-labelledby", "ffe-cat-" + cat);
      const titleEl = document.createElement("div");
      titleEl.className = "ffe-drawer-title";
      titleEl.textContent = titleText;
      drawer.appendChild(titleEl);
      for (let i = 0; i < cells.length; i++) drawer.appendChild(cells[i]);
      menu.appendChild(drawer);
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
    const createCategoryTrigger = (cat, icon, titleText) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = `ffe-cat-${cat}`;
      btn.className = "ffe-cat-btn";
      btn.title = getControlText(titleText);
      btn.textContent = getControlText(titleText);
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-controls", "ffe-drawer-" + cat);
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

    const settingsBtn = document.createElement("button");
    settingsBtn.type = "button";
    settingsBtn.id = "ffe-settings-btn";
    settingsBtn.className = "ffe-cat-btn ffe-logo-btn";
    settingsBtn.appendChild(createBrandLogoSvg());
    const brandName = document.createElement("span");
    brandName.className = "ffe-brand-name";
    brandName.textContent = isZh ? "增強器" : "Enhancer";
    const chevron = document.createElement("span");
    chevron.className = "ffe-brand-chevron";
    chevron.textContent = "▾";
    chevron.setAttribute("aria-hidden", "true");
    settingsBtn.append(brandName, chevron);
    settingsBtn.title = "FB Omni Enhancer";
    settingsBtn.setAttribute("aria-label", isZh ? "增強器選單" : "Enhancer menu");
    settingsBtn.setAttribute("aria-expanded", "false");
    settingsBtn.setAttribute("aria-controls", menu.id);
    registerEventListener(settingsBtn, "click", (e) => {
      e.stopPropagation();
      if (menu.hidden) toggleDrawer(resources.activeDrawer || "layout");
      else closeAllDrawers();
    });
    resources.settingsBtn = settingsBtn;

    tabs.append(layoutCatBtn, feedCatBtn);
    const advanced = document.createElement("button");
    advanced.type = "button";
    advanced.className = "ffe-brand-advanced";
    advanced.textContent = isZh ? "⚙️ 進階設定" : "⚙️ Advanced settings";
    registerEventListener(advanced, "click", () => {
      closeAllDrawers();
      toggleSettingsModal();
    });
    const guide = document.createElement("button");
    guide.type = "button";
    guide.className = "ffe-brand-advanced";
    guide.textContent = isZh ? "❔ 操作指南／重新播放教學" : "❔ Operation guide / Replay tutorial";
    registerEventListener(guide, "click", openOperationGuide);
    const quick = document.createElement("button");
    quick.type = "button";
    quick.className = "ffe-brand-advanced";
    quick.textContent = isZh ? "快速上手" : "Quick start";
    registerEventListener(quick, "click", () => showTutorial(getTutorialContext(), true));
    menu.append(quick, guide, advanced);
    panel.append(settingsBtn, menu);
    registerEventListener(panel, "keydown", e => {
      if (e.key === "Escape") {
        e.stopPropagation();
        closeAllDrawers();
        settingsBtn.focus();
      } else if (e.target.getAttribute("role") === "tab" && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        const cat = resources.activeDrawer === "layout" ? "feed" : "layout";
        toggleDrawer(cat);
        resources.drawerTriggers[cat].focus();
      }
    });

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

    resources.panel = panel;
    mountBrandPanel();
    if (!brandMountObserver) {
      brandMountObserver = new MutationObserver(() => {
        if (resources.panel && !resources.panel.isConnected) mountBrandPanel();
        else if (resources.panel?.classList.contains("ffe-brand-fallback")) mountBrandPanel();
      });
      brandMountObserver.observe(document.body, {childList:true, subtree:true});
    }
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
  if (typeof clearAllFeedHoverActions === "function") clearAllFeedHoverActions();
  if (typeof clearAutoLikeHoverTimer === "function") clearAutoLikeHoverTimer();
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
  if (typeof clearAllFeedHoverActions === "function") clearAllFeedHoverActions();
  if (typeof clearAutoLikeHoverTimer === "function") clearAutoLikeHoverTimer();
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
  registerEventListener(window, "scroll", clearAllFeedHoverActions, { passive: true, capture: true });
  registerEventListener(window, "scroll", clearAutoLikeHoverTimer, { passive: true, capture: true });
  if (HAS_SCROLL_END) {
    registerEventListener(window, "scrollend", markScrollEnd, { passive: true, capture: true });
    registerEventListener(window, "scrollend", handleVideoGuardScroll, { passive: true, capture: true });
  }
  registerEventListener(document, "pointerover", handleAutoLikeHoverCapture, { capture: true });
  registerEventListener(document, "mouseover", handleAutoLikeHoverCapture, { capture: true });
  registerEventListener(document, "pointerenter", handleAutoLikeHoverCapture, { capture: true });
  registerEventListener(document, "mouseenter", handleAutoLikeHoverCapture, { capture: true });
  registerEventListener(document, "pointerout", handleAutoLikeHoverOut, { passive: true, capture: true });
  registerEventListener(document, "mouseout", handleAutoLikeHoverOut, { passive: true, capture: true });
  registerEventListener(document, "mouseover", handleMouseOver, { passive: true });
  registerEventListener(document, "pointerleave", handleMediaViewerScroll, { passive: true });
  registerEventListener(document, "pointerleave", clearAllFeedHoverActions, { passive: true });
  registerEventListener(document, "pointercancel", handleMediaViewerScroll, { passive: true });
  registerEventListener(document, "pointercancel", clearAllFeedHoverActions, { passive: true });
  registerEventListener(document, "pointermove", handleSeekBarPointerMove, { passive: true });
  registerEventListener(document, "pointermove", handleMediaViewerPointerMove, { passive: true });
  registerEventListener(document, "pointermove", handleFeedHoverActionsPointerMove, { passive: true });
  registerEventListener(document, "pointermove", handleAutoLikePointerMove, { passive: true });
  registerEventListener(document, "pointerdown", handleMediaViewerPointerDown, { capture: true });
  registerEventListener(document, "pointerup", handleMediaViewerPointerUp, { passive: true });
  registerEventListener(document, "wheel", handleMediaViewerWheel, { passive: false, capture: true });
  registerEventListener(document, "click", onClick, { passive: true });
  registerEventListener(document, "click", handleMediaViewerClick, { capture: true });
  registerEventListener(document, "click", handleReelNativeCommentsClick, { capture: true });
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
    play: [handleMediaPlayEvent, handleVideoGuardPlay, handleReelVideoEvent, handleSeekBarVideoEvent, handleToolbarVideoStateEvent],
    playing: [handleVideoReady, handleSeekBarVideoEvent, handleToolbarVideoStateEvent],
    loadedmetadata: [handleVideoReady],
    volumechange: [handleVolumeChange],
    ratechange: [handleMediaRateGuard],
    timeupdate: [handleReelTimeUpdateForPause, handleNativeVideoTimeUpdate, handleSeekBarVideoEvent],
    pause: [handleReelVideoEvent, handleSeekBarVideoEvent, handleToolbarVideoStateEvent],
    ended: [handleVideoEndedForPause, handleNativeVideoEnded, handleReelVideoEvent, handleSeekBarVideoEvent, handleToolbarVideoStateEvent],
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
