// ==UserScript==
// @name               Facebook All-in-One Cleaner & Enhancer | Ad-Free, Multi-Column, All Comments & Reels
// @name:en            Facebook All-in-One Cleaner & Enhancer | Ad-Free, Multi-Column, All Comments & Reels
// @name:zh-CN         Facebook 全能净化与多栏增强器｜去广告・全部评论・防自动刷新・Reels 净化・去登录墙
// @name:zh            Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-Hant       Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-HK         Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-TW         Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @namespace          https://github.com/koeissr/fb-feed-enhancer
// @version            2.9.0
// @description        One zero-network-permission userscript with 9+ Facebook upgrades: multi-column scroll fix, hover fullscreen image lightbox (zoom & multi-photo switch), block tab auto-refresh, All/Newest comments, full media suite (hover play/seek bar/speed/PiP/Reels no-loop & title hide), deep UI cleaner, guest login-wall bypass, link sanitizer & Ad/Meta AI/keyword filter. Based on Dxzy's Worker's Wisdom DX (MIT).
// @description:en     One zero-network-permission userscript with 9+ Facebook upgrades: multi-column scroll fix, hover fullscreen image lightbox (zoom & multi-photo switch), block tab auto-refresh, All/Newest comments, full media suite (hover play/seek bar/speed/PiP/Reels no-loop & title hide), deep UI cleaner, guest login-wall bypass, link sanitizer & Ad/Meta AI/keyword filter. Based on Dxzy's Worker's Wisdom DX (MIT).
// @description:zh-CN  1 个零联网权限脚本整合 9+ 项 FB 核心增强：多栏排版防回滚、贴文图片悬停全屏幻灯片（滚轮缩放／左右切图）、防切标签页自动刷新、默认切换全部/最新评论、完整视频强化（悬停播放／可点进度条／倍速／PiP／Reels 防重播与隐藏标题）、界面深度净化、访客去登录墙、外链净化、广告／Meta AI／关键词黑名单，搭配 4 分类抽屉与双语设置弹窗。改编自 Dxzy 之 Worker's Wisdom DX (MIT)。
// @description:zh     1 支零聯網權限腳本整合 9+ 項 FB 核心增強：多欄排版防回捲、貼文圖片懸浮全畫面幻燈片（滾輪縮放／左右切圖）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（懸浮播放／可點進度條／倍速／PiP／Reels 防重播與隱藏標題）、介面深度淨化、訪客去登入牆、外連淨化、廣告／Meta AI／關鍵字黑名單，搭配 4 分類抽屜與雙語設定彈窗。改編自 Dxzy 之 Worker's Wisdom DX (MIT)。
// @description:zh-Hant 1 支零聯網權限腳本整合 9+ 項 FB 核心增強：多欄排版防回捲、貼文圖片懸浮全畫面幻燈片（滾輪縮放／左右切圖）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（懸浮播放／可點進度條／倍速／PiP／Reels 防重播與隱藏標題）、介面深度淨化、訪客去登入牆、外連淨化、廣告／Meta AI／關鍵字黑名單，搭配 4 分類抽屜與雙語設定彈窗。改編自 Dxzy 之 Worker's Wisdom DX (MIT)。
// @description:zh-HK  1 支零聯網權限腳本整合 9+ 項 FB 核心增強：多欄排版防回捲、貼文圖片懸浮全畫面幻燈片（滾輪縮放／左右切圖）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（懸浮播放／可點進度條／倍速／PiP／Reels 防重播與隱藏標題）、介面深度淨化、訪客去登入牆、外連淨化、廣告／Meta AI／關鍵字黑名單，搭配 4 分類抽屜與雙語設定彈窗。改編自 Dxzy 之 Worker's Wisdom DX (MIT)。
// @description:zh-TW  1 支零聯網權限腳本整合 9+ 項 FB 核心增強：多欄排版防回捲、貼文圖片懸浮全畫面幻燈片（滾輪縮放／左右切圖）、防切分頁自動重整、預設切換所有/最新留言、完整影音強化（懸浮播放／可點進度條／倍速／PiP／Reels 防重播與隱藏標題）、介面深度淨化、訪客去登入牆、外連淨化、廣告／Meta AI／關鍵字黑名單，搭配 4 分類抽屜與雙語設定彈窗。改編自 Dxzy 之 Worker's Wisdom DX (MIT)。
// @author             koeissr (based on Dxzy)
// @icon               https://www.google.com/s2/favicons?sz=64&domain=facebook.com
// @match              https://www.facebook.com/*
// @match              https://web.facebook.com/*
// @grant              GM_setValue
// @grant              GM_getValue
// @grant              unsafeWindow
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
  HIDE_SUGGESTED: true,
  HIDE_UNLABELED: true,
  HIDE_ICON_SELECTOR: 'svg path[d^="M15.543 3.043"]',
  HIDE_HOST_SELECTOR: 'a[role="link"],div[role="button"]',
  LIKED_POST_CLASS: "xq8hly8",
  UNLIKED_ICON_CLASS: "x1d69dk1",
  CYCLE_MS: 4000,
  AD_RETRY_MS: 8000,
  AD_CACHE_TTL: 700,
  AD_SETTLE_MS: 1500,
  ROOT_CACHE_TTL: 3000,
  ROOT_FALLBACK_LEVELS: 12,
  ROOT_CLIMB_LEVELS: 6,
  SEE_SCOPE_LEVELS: 10,
  SEE_ID_LEVELS: 6,
  SEE_RETRY_MS: 4000,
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
  MAX_PENDING_ROOTS: 200,
  MAX_OBSERVED: 2200,
  MAX_POST_ROOTS: 400,
  MAX_VIDEO_CACHE: 60,
  MAX_UNLIKE_PENDING: 40,
  MAX_EXPANDED_KEYS: 2000,
  DRAIN_CHUNK: 80,
  UNLIKE_BATCH_SIZE: 20,
  PAGE_SMOOTH_ENABLED: false,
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
      lightboxAutoExit: GM_getValue("lightboxAutoExitEnabled", false),
      reelPauseOnEnd: GM_getValue("reelPauseOnEndEnabled", false),
      columns: GM_getValue("columnsEnabled", false),
      height: GM_getValue("heightEnabled", false),
      hoverPad: GM_getValue("hoverPadEnabled", true),
      reelsTitleHide: GM_getValue("reelsTitleHideEnabled", true),
      hoverPlayVideo: GM_getValue("hoverPlayVideoEnabled", false),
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
      imageLightboxDelay: GM_getValue("imageLightboxDelay", 600),
      lightboxVideoLoop: GM_getValue("lightboxVideoLoop", false),
      lightboxPhotoAutoSec: GM_getValue("lightboxPhotoAutoSec", 0),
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
    lastSanitizeTime: -1e9,
    lastPruneTime: 0,
    lastAdHideAt: -1e9,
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
    videos: new Set(),
  };
  const domCache = {
    seeMore: { els: null, t: 0 },
    autoExpand: { els: null, t: 0 },
    commentAction: { els: null, t: 0 },
    likeAll: { els: null, t: 0 },
  };
  const autoClickedLikeIds = new Set();
  const userUnlikedIds = new Set();
  const expandedPostKeys = new Set();
  const recentlyClicked = new WeakSet();
  const expandedSeeMore = new WeakSet();
  const replyExpanded = new WeakSet();
  const moreClicks = new WeakMap();
  const commentExpandAt = new WeakMap();
  const rootedEls = new WeakSet();
  const seeScopeCache = new WeakMap();
  const rootCache = new WeakMap();
  const postSigCache = new WeakMap();
  const seeClickAt = new WeakMap();
  const pendingRoots = new Set();
  const pendingUnlike = new Map();
  const observedInteractives = new Set();
  const postRoots = new Set();
  const visiblePosts = new Set();
  const categories = new WeakMap();
  const postLikeCache = new WeakMap();
  const hideCache = new WeakMap();
  const adAttempts = new WeakMap();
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
  const lastPointer = { x: -1, y: -1 };
  const seeAttempts = new WeakMap();
  const suggestedCache = new WeakMap();
  let expandedRoots = new WeakSet();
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
function cachedQuery(key, selector) {
  const c = domCache[key];
  const now = performance.now();
  if (c.els && now - c.t < CONFIG.CACHE_TTL_MS) return c.els;
  c.els = document.querySelectorAll(selector);
  c.t = now;
  return c.els;
}
function invalidateCache() {
  domCache.seeMore.els = null;
  domCache.autoExpand.els = null;
  domCache.commentAction.els = null;
  domCache.likeAll.els = null;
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
  const dialogs = document.querySelectorAll('[role="dialog"]');
  const active = [];
  for (let i = 0; i < dialogs.length; i++) {
    const d = dialogs[i];
    if (!d.isConnected || d.id === "ffe-settings-modal" || d.id === "ffe-image-lightbox" || d.hasAttribute("data-ffe-ui")) continue;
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
  if (el.closest(".ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-image-lightbox, #ffe-img-zoom-btn")) return false;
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
function seeLockKeys(el, root) {
  const keys = [];
  const sig = postSignature(root);
  if (sig) keys.push(sig);
  let node = el;
  let level = 0;
  while (node && node.nodeType === 1 && level < CONFIG.SEE_ID_LEVELS) {
    const id = node.getAttribute("id");
    if (id) {
      if (node.querySelectorAll(CONFIG.POST_HEADER_SELECTOR).length <= 1) keys.push(`i:${id}`);
      break;
    }
    node = node.parentElement;
    level++;
  }
  return keys;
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
  const st = window.getComputedStyle(el);
  if (st.display === "none" || st.visibility === "hidden") return true;
  if (parseFloat(st.opacity) === 0) return true;
  const fs = parseFloat(st.fontSize);
  if (!Number.isNaN(fs) && fs === 0) return true;
  if (st.position === "absolute" && (st.top === "-9999px" || st.left === "-9999px" || st.overflow === "hidden")) {
    const r = el.getBoundingClientRect();
    if ((r.width > 0 || r.height > 0) && (r.width <= 1 || r.height <= 1)) return true;
    const inline = el.getAttribute("style") || "";
    if (/display\s*:\s*none|font-size\s*:\s*0|opacity\s*:\s*0|top\s*:\s*-\d{3,}|left\s*:\s*-\d{3,}/i.test(inline)) return true;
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

function hasVisibleSponsoredLabel(root) {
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
    // 僅對含多層子 span 或特定混淆結構的短標籤做可視文字還原，節省計算
    if (el.querySelector("span, b")) {
      const visible = extractVisibleText(el).replace(/[\s\u200B-\u200D\uFEFF·•]+/g, "");
      if (visible && visible.length <= 20 && SPONSORED_TEXT_RE.test(visible)) return true;
    }
  }
  for (let i = 0; i < scopes.length; i++) {
    const visible = extractVisibleText(scopes[i]).replace(/[\s\u200B-\u200D\uFEFF·•]+/g, "");
    if (visible && visible.length <= 24 && SPONSORED_TEXT_RE.test(visible)) return true;
  }
  return false;
}

function evalSponsored(root) {
  if (!root || !root.isConnected) return false;
  if (root.querySelector(CONFIG.AD_HARD_SELECTOR)) return true;
  if (hasVisibleSponsoredLabel(root)) return true;
  if (!hasOrganicTime(root)) {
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

function evalAd(root) {
  return evalSponsored(root);
}

function adInfo(root) {
  const t = performance.now();
  let info = adCache.get(root);
  if (!info) {
    info = { first: t, t: -1e9, v: false };
    adCache.set(root, info);
  }
  if (!info.v && t - info.t >= CONFIG.AD_CACHE_TTL) {
    info.v = evalSponsored(root);
    info.t = t;
  }
  return info;
}

function suggestedInfo(root) {
  const t = performance.now();
  let info = suggestedCache.get(root);
  if (!info) {
    info = { first: t, t: -1e9, v: false };
    suggestedCache.set(root, info);
  }
  if (!info.v && t - info.t >= CONFIG.AD_CACHE_TTL) {
    info.v = evalSuggested(root);
    info.t = t;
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
  pump(true);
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
      if (!internalIOCreating && state.buttons.expandVirtualBuffer && (!options || !options.root)) {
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
    // Reels 播放時自動隱藏底部標題與文字遮罩（滑鼠懸停底部或暫停時恢復）
    rules.push(
      '[data-ffe-reel-playing="1"] [data-ffe-reel-overlay="1"]{opacity:0 !important;transition:opacity .25s ease !important;pointer-events:none !important}',
      '[data-ffe-reel-playing="1"]:hover [data-ffe-reel-overlay="1"]:hover{opacity:1 !important;pointer-events:auto !important}'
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
      video.closest('div[role="main"]') ||
      video.closest('div[role="dialog"]') ||
      video.parentElement
    );
  }

  function markReelTitleOverlay(container, video) {
    if (!container || !video) return;
    const candidates = container.querySelectorAll('[data-ad-rendering-role="story_message"], h2, [dir="auto"]');
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (!el.isConnected || el.contains(video)) continue;
      if (el.closest('div[role="button"], button, input, textarea')) continue;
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

  /* === MODULE: src/modules/hover_video.js === */
  let hoveredVideos = new WeakSet();
  let manualPlayingVideos = new WeakSet();
  let endedPausedVideos = new WeakSet();
  const VIDEO_CONTROL_EXCLUDE = 'button, [role="button"], [role="slider"], [role="menuitem"], a, input, textarea';
  let activeHoverVideo = null;
  let lastScrollPauseAt = 0;
  let userHasInteracted = false;
  let audioUnlockHintShown = false;
  let activeToastEl = null;
  let activeToastTimer = 0;

  function markUserInteracted() {
    userHasInteracted = true;
    if (activeToastEl && activeToastEl.getAttribute("data-ffe-toast-kind") === "audio-unlock") {
      activeToastEl.remove();
      activeToastEl = null;
      if (activeToastTimer) {
        clearTimeout(activeToastTimer);
        activeToastTimer = 0;
      }
    }
  }

  function showFfeMiniToast(text, kind = "info", durationMs = 4500) {
    if (!document.body) return;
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
    document.body.appendChild(toast);
    activeToastEl = toast;
    activeToastTimer = setTimeout(() => {
      if (activeToastEl === toast) {
        toast.style.opacity = "0";
        setTimeout(() => {
          if (toast.isConnected) toast.remove();
          if (activeToastEl === toast) activeToastEl = null;
        }, 260);
      }
    }, durationMs);
  }

  function maybeShowAudioUnlockHint() {
    if (audioUnlockHintShown || userHasInteracted) return;
    if (navigator.userActivation && navigator.userActivation.hasBeenActive) {
      userHasInteracted = true;
      return;
    }
    if (!state.buttons.hoverPlayVideo || !state.buttons.volume) return;
    audioUnlockHintShown = true;
    showFfeMiniToast("🔇 瀏覽器限制：點擊頁面任意處一次即可解鎖懸浮有聲播放", "audio-unlock", 5000);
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
    if (v.getAttribute("data-ffe-blocked-video") === "1") return true;
    if (v.closest('[data-ffe-filtered="1"], [data-ffe-stories-reels="1"], [data-ffe-ad-hidden="1"]')) return true;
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

  function silenceVideoElement(v, markBlocked = true) {
    if (!v || v.tagName !== "VIDEO") return;
    if (isPiPVideo(v)) return;
    if (markBlocked) {
      try {
        v.setAttribute("data-ffe-blocked-video", "1");
      } catch {}
    }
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
    hoveredVideos.delete(v);
    manualPlayingVideos.delete(v);
    if (activeHoverVideo === v) activeHoverVideo = null;
  }

  function silenceBlockedVideosIn(container) {
    if (!container || container.nodeType !== 1) return;
    if (container.tagName === "VIDEO") {
      silenceVideoElement(container, true);
      return;
    }
    const vids = container.querySelectorAll ? container.querySelectorAll("video") : null;
    if (!vids || !vids.length) return;
    for (let i = 0; i < vids.length; i++) {
      silenceVideoElement(vids[i], true);
    }
  }

  function isFeedHoverVideoTarget(v) {
    if (!state.buttons.hoverPlayVideo || !v || v.tagName !== "VIDEO" || !v.isConnected) return false;
    if (isPiPVideo(v)) return false;
    if (isBlockedOrHiddenVideo(v)) return false;
    // 僅排除獨立全頁 Reels/Watch 與貼文燈箱；動態牆內的 Reels 與 Watch 卡片全面適用
    if (/^\/(reel|watch)\//i.test(window.location.pathname)) return false;
    if (v.closest('[role="dialog"]')) return false;
    return true;
  }

  function findVideoAtPointer(target, clientX, clientY) {
    if (!target || target.nodeType !== 1) return null;
    const hasCoords =
      typeof clientX === "number" && typeof clientY === "number" && Number.isFinite(clientX) && Number.isFinite(clientY);
    if (!hasCoords) {
      if (target.tagName === "VIDEO" && !isBlockedOrHiddenVideo(target)) return target;
      return null;
    }

    // 1. 優先使用 elementsFromPoint 穿透多層透明覆蓋層直達 video
    if (typeof document.elementsFromPoint === "function" && clientX >= 0 && clientY >= 0) {
      try {
        const stack = document.elementsFromPoint(clientX, clientY);
        for (let i = 0; i < stack.length; i++) {
          const el = stack[i];
          if (el && el.tagName === "VIDEO" && !isBlockedOrHiddenVideo(el)) {
            return el;
          }
        }
      } catch {}
    }

    // 2. 退回貼文範圍內候選 video 之嚴格幾何矩形座標驗證
    let candidates = null;
    if (target.tagName === "VIDEO") {
      candidates = [target];
    } else {
      const scope =
        target.closest('[role="article"], [aria-posinset], [data-pagelet*="Reel"], [role="dialog"]') ||
        (() => {
          let n = target;
          for (let i = 0; i < 6 && n && n.parentElement && n.parentElement !== document.body; i++) {
            n = n.parentElement;
          }
          return n;
        })();
      if (!scope || !scope.querySelectorAll) return null;
      candidates = scope.querySelectorAll("video");
    }

    if (!candidates || !candidates.length) return null;

    let best = null;
    let bestArea = Infinity;
    for (let i = 0; i < candidates.length; i++) {
      const v = candidates[i];
      if (!v || !v.isConnected) continue;
      if (isBlockedOrHiddenVideo(v)) continue;
      let r;
      try {
        r = v.getBoundingClientRect();
      } catch {
        continue;
      }
      if (r.width <= 20 || r.height <= 20) continue;
      if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
        const area = r.width * r.height;
        if (area < bestArea) {
          bestArea = area;
          best = v;
        }
      }
    }
    return best;
  }

  function pauseAllVideos(exceptVideo = null, clearManual = false) {
    if (clearManual) {
      manualPlayingVideos = new WeakSet();
      hoveredVideos = new WeakSet();
    }
    if (activeHoverVideo && activeHoverVideo !== exceptVideo && !isPiPVideo(activeHoverVideo)) {
      hoveredVideos.delete(activeHoverVideo);
      activeHoverVideo = null;
    }
    if (!document.body) return;
    const list = document.querySelectorAll("video");
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (!v || v === exceptVideo || isPiPVideo(v)) continue;
      hoveredVideos.delete(v);
      if (clearManual) manualPlayingVideos.delete(v);
      if (!v.paused) {
        try {
          v.pause();
        } catch {}
      }
    }
  }

  function pauseOutOfViewportVideos() {
    if (!document.body) return;
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    const list = document.querySelectorAll("video");
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (!v || v.paused || isPiPVideo(v)) continue;
      if (isBlockedAdOrFilteredVideo(v)) {
        silenceVideoElement(v, true);
        continue;
      }
      let r;
      try {
        r = v.getBoundingClientRect();
      } catch {
        continue;
      }
      const outOfView = r.width <= 20 || r.height <= 20 || r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw;
      if (outOfView) {
        hoveredVideos.delete(v);
        manualPlayingVideos.delete(v);
        if (activeHoverVideo === v) activeHoverVideo = null;
        try {
          v.pause();
        } catch {}
      }
    }
  }

  function handleHoverVideoScroll(e) {
    const target = e ? e.target : null;
    const isMainScroll =
      !target ||
      target === window ||
      target === document ||
      target === document.documentElement ||
      target === document.body;
    const containsActive = !!(activeHoverVideo && target && target.nodeType === 1 && target.contains(activeHoverVideo));
    if (!isMainScroll && !containsActive) return;
    const now = performance.now();
    if (now - lastScrollPauseAt < 120) return;
    lastScrollPauseAt = now;
    pauseOutOfViewportVideos();
  }

  function playHoverVideoWithAudio(v) {
    if (!v || !v.isConnected || isBlockedOrHiddenVideo(v)) return;
    // 單一播放互斥：開播前停掉其他非 PiP 影片
    pauseAllVideos(v, false);
    endedPausedVideos.delete(v);
    if (state.buttons.volume) {
      maybeShowAudioUnlockHint();
      if (typeof applyVolumeTo === "function") applyVolumeTo(v);
      if (typeof unmuteVideoViaNativeButton === "function") unmuteVideoViaNativeButton(v);
    }
    if (v.paused) {
      try {
        const p = v.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            if (!v.isConnected || isBlockedOrHiddenVideo(v)) return;
            if (!hoveredVideos.has(v)) return;
            try {
              v.muted = true;
              const p2 = v.play();
              if (p2 && typeof p2.catch === "function") p2.catch(() => {});
            } catch {}
          });
        }
      } catch {}
    }
    // 部分 FB 卡片的原生取消靜音按鈕在起播後 150~250ms 才掛載至 DOM，延遲補檢一次
    if (state.buttons.volume && typeof unmuteVideoViaNativeButton === "function") {
      setTimeout(() => {
        if (activeHoverVideo === v && v.isConnected && !v.paused && v.muted && !isBlockedOrHiddenVideo(v)) {
          unmuteVideoViaNativeButton(v);
        }
      }, 220);
    }
  }

  function handleHoverVideoPlay(e) {
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    if (isPiPVideo(v)) return;
    // 第一防線：被屏蔽廣告或隱藏貼文之影片一律強制消音停播
    if (isBlockedAdOrFilteredVideo(v)) {
      silenceVideoElement(v, true);
      return;
    }
    // 第二防線：防循環播畢後防止 FB JS 強制重播
    if (state.buttons.reelPauseOnEnd && endedPausedVideos.has(v)) {
      try {
        v.pause();
      } catch {}
      return;
    }
    // 第三防線：懸浮播放模式攔截非授權自動播放
    if (isFeedHoverVideoTarget(v) && !hoveredVideos.has(v) && !manualPlayingVideos.has(v)) {
      try {
        v.pause();
      } catch {}
      return;
    }
    // 第四防線：僅當新起播的影片為視口內實際可見影片時，才執行單一播放互斥（防止背景預載影片反殺主影片）
    if (isVideoInViewport(v) && isVideoVisuallyVisible(v)) {
      pauseAllVideos(v, false);
    }
  }

  function handleHoverVideoPointerMove(e) {
    if (!state.buttons.hoverPlayVideo || !state.isActivePage) return;
    const hitVideo = findVideoAtPointer(e.target, e.clientX, e.clientY);
    const validVideo = hitVideo && isFeedHoverVideoTarget(hitVideo) ? hitVideo : null;
    if (validVideo === activeHoverVideo) return;

    // 離開前一支懸浮影片
    if (activeHoverVideo) {
      hoveredVideos.delete(activeHoverVideo);
      if (!isPiPVideo(activeHoverVideo) && !manualPlayingVideos.has(activeHoverVideo) && !activeHoverVideo.paused) {
        try {
          activeHoverVideo.pause();
        } catch {}
      }
      activeHoverVideo = null;
    }

    // 進入新懸浮影片（僅限影片畫面矩形區塊）
    if (validVideo) {
      activeHoverVideo = validVideo;
      hoveredVideos.add(validVideo);
      playHoverVideoWithAudio(validVideo);
    }
  }

  function handleHoverVideoClick(e) {
    if (!state.isActivePage) return;
    if (e && e.isTrusted === false) return;
    if (typeof suppressDrawerAutoClose !== "undefined" && suppressDrawerAutoClose) return;
    const target = e.target;
    if (!target || target.nodeType !== 1) return;
    // 忽略點擊插件自身工具列與設定彈窗
    if (target.closest(".ww-rail, .ffe-drawer, #ffe-settings-modal")) return;

    const v = findVideoAtPointer(target, e.clientX, e.clientY);
    if (v && !isBlockedOrHiddenVideo(v)) {
      endedPausedVideos.delete(v);
      // 點擊影片上的靜音鈕、進度條、全螢幕、設定按鈕等不切換手動播放鎖定
      if (!target.closest(VIDEO_CONTROL_EXCLUDE) && isFeedHoverVideoTarget(v)) {
        if (manualPlayingVideos.has(v)) {
          manualPlayingVideos.delete(v);
        } else {
          manualPlayingVideos.add(v);
        }
      }
      pauseAllVideos(v, false);
      return;
    }

    // 點擊頁面非影片區域（且非燈箱內影片控制項）時，全域停播非 PiP 影片並解除手動鎖定
    if (!target.closest('[role="dialog"]')) {
      pauseAllVideos(null, true);
    }
  }

  function handleGlobalStopKeydown(e) {
    if (!e || e.key !== "Escape") return;
    // 若目前處於子母畫面 (PiP)，優先按 ESC 退出回到母畫面且不關閉貼文燈箱、不暫停播放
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
    pauseAllVideos(null, true);
  }

  function handleDocumentMouseLeave() {
    if (!activeHoverVideo || isPiPVideo(activeHoverVideo)) return;
    hoveredVideos.delete(activeHoverVideo);
    if (!manualPlayingVideos.has(activeHoverVideo) && !activeHoverVideo.paused) {
      try {
        activeHoverVideo.pause();
      } catch {}
    }
    activeHoverVideo = null;
  }

  function handleWindowBlurStop() {
    setTimeout(() => {
      if (document.pictureInPictureElement) return;
      pauseAllVideos(null, false);
    }, 60);
  }

  function syncHoverPlayVideos() {
    if (!document.body) return;
    if (!state.buttons.hoverPlayVideo) {
      activeHoverVideo = null;
      return;
    }
    const videos = document.querySelectorAll("video");
    for (let i = 0; i < videos.length; i++) {
      const v = videos[i];
      if (isPiPVideo(v)) continue;
      if (isBlockedAdOrFilteredVideo(v)) {
        silenceVideoElement(v, true);
        continue;
      }
      if (!isFeedHoverVideoTarget(v)) continue;
      if (!hoveredVideos.has(v) && !manualPlayingVideos.has(v) && !v.paused) {
        try {
          v.pause();
        } catch {}
      }
    }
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
    // 2. 次優先：目前滑鼠正懸浮於播放畫面的影片
    if (typeof activeHoverVideo !== "undefined" && activeHoverVideo && activeHoverVideo.isConnected) {
      if (typeof isBlockedOrHiddenVideo !== "function" || !isBlockedOrHiddenVideo(activeHoverVideo)) {
        return activeHoverVideo;
      }
    }
    const list = Array.from(document.querySelectorAll("video")).filter(
      (v) => v.isConnected && (typeof isBlockedOrHiddenVideo !== "function" || !isBlockedOrHiddenVideo(v)),
    );
    if (!list.length) return null;
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    const cx = vw / 2;
    const cy = vh / 2;
    // 3. 優先挑選視口內正在播放且最接近視口中心的影片
    let bestPlaying = null;
    let bestPlayingDist = Infinity;
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      const r = v.getBoundingClientRect();
      if (!v.paused && r.width > 40 && r.height > 40 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw) {
        const dist = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy);
        if (dist < bestPlayingDist) {
          bestPlayingDist = dist;
          bestPlaying = v;
        }
      }
    }
    if (bestPlaying) return bestPlaying;
    // 4. 退而求其次挑選視口內面積最大的可見影片
    let best = null;
    let bestArea = 0;
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      const r = v.getBoundingClientRect();
      if (r.width <= 40 || r.height <= 40 || r.bottom <= 0 || r.top >= vh) continue;
      const area = r.width * r.height;
      if (area > bestArea) {
        bestArea = area;
        best = v;
      }
    }
    return best || list[0];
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
        if (typeof endedPausedVideos !== "undefined") endedPausedVideos.delete(v);
        if (typeof manualPlayingVideos !== "undefined") manualPlayingVideos.add(v);
        if (state.buttons.volume) {
          if (typeof applyVolumeTo === "function") applyVolumeTo(v);
          if (typeof unmuteVideoViaNativeButton === "function") unmuteVideoViaNativeButton(v);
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
    if (v.getAttribute("data-ffe-lightbox-video") === "1") return;
    if (typeof isBlockedOrHiddenVideo === "function" && isBlockedOrHiddenVideo(v)) return;
    // 防循環設定統一對齊工作列開關，全面適用動態牆所有影片、Reels 與 Watch
    if (state.buttons.reelPauseOnEnd) {
      if (v.loop) v.loop = false;
    } else if (typeof endedPausedVideos !== "undefined") {
      endedPausedVideos.delete(v);
    }
  }

  function handleVideoEndedForPause(e) {
    if (!state.buttons.reelPauseOnEnd) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO" || v.getAttribute("data-ffe-lightbox-video") === "1") return;
    if (v.loop) v.loop = false;
    if (typeof endedPausedVideos !== "undefined") endedPausedVideos.add(v);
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
    if (!v || v.tagName !== "VIDEO" || v.getAttribute("data-ffe-lightbox-video") === "1") return;
    if (typeof isBlockedOrHiddenVideo === "function" && isBlockedOrHiddenVideo(v)) return;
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
        if (typeof endedPausedVideos !== "undefined") endedPausedVideos.add(v);
        try {
          v.pause();
        } catch {}
      }
    }
  }

  function handleReelEndedForPause(e) {
    if (!state.buttons.reelPauseOnEnd) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO" || v.getAttribute("data-ffe-lightbox-video") === "1" || !isReelContext(v)) return;
    if (v.loop) v.loop = false;
    reelPausedAtEnd.set(v, getVideoSrcKey(v));
    try {
      if (!v.paused) v.pause();
    } catch {}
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
    applySpeedTo(v);
    applyReelLoopPolicyTo(v);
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
    if (typeof activeHoverVideo !== "undefined" && activeHoverVideo && isSeekBarEligibleVideo(activeHoverVideo)) {
      return activeHoverVideo;
    }
    const list = document.querySelectorAll("video");
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    const cx = vw / 2;
    const cy = vh / 2;
    let best = null;
    let bestDist = Infinity;
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (v.paused || !isSeekBarEligibleVideo(v)) continue;
      const r = v.getBoundingClientRect();
      const dist = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy);
      if (dist < bestDist) {
        bestDist = dist;
        best = v;
      }
    }
    return best;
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

  function handleSeekBarPointerMove(e) {
    if (!state.isActivePage || !state.buttons.videoSeekBar || seekBarState.dragging) return;
    if (seekBarState.el && (e.target === seekBarState.el || seekBarState.el.contains(e.target))) return;
    const x = e.clientX;
    const y = e.clientY;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    let found = null;
    if (typeof document.elementsFromPoint === "function") {
      const stack = document.elementsFromPoint(x, y);
      for (let i = 0; i < stack.length; i++) {
        if (stack[i].tagName === "VIDEO") {
          found = stack[i];
          break;
        }
      }
    }
    if (!found) {
      const list = document.querySelectorAll("video");
      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        const r = v.getBoundingClientRect();
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom && isSeekBarEligibleVideo(v)) {
          found = v;
          break;
        }
      }
    }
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

  /* === MODULE: src/modules/image_lightbox.js === */
  /* === 貼文圖片／影片懸浮全畫面幻燈片預覽與縮放切換 (v2.7.0) === */
  const LIGHTBOX_ZINDEX = "2147483500";
  const ZOOM_BTN_ZINDEX = "2147483100";
  const LIGHTBOX_DELAY_MIN = 400;
  const LIGHTBOX_DELAY_MAX = 1200;
  const LIGHTBOX_DELAY_STEP = 200;
  const LIGHTBOX_DEFAULT_DELAY = 600;
  const LIGHTBOX_EXIT_DELAY = 600;
  const HIGHRES_MIN_WIDTH = 720;
  const HIGHRES_CACHE_MAX = 200;
  const SAME_ORIGIN_PHOTO_PATH_RE = /^\/(?:photo(?:\.php)?|[^/]+\/photos)(?:\/|$)/i;
  const highResUrlCache = new Map();
  const highResInflight = new Map();
  const UPPER_LAYER_SELECTOR = '[role="dialog"], [role="menu"], [role="banner"], [role="navigation"], [aria-label*="聊天"], [aria-label*="Messenger"], [aria-label*="通知"], [aria-label*="Notifications"], .ffe-drawer, .ww-rail, #ffe-settings-modal';
  const NATIVE_MEDIA_ROUTE_RE = /^\/(?:photo(?:\.php)?|photos|reel|reels|watch|[^/]+\/videos)(?:\/|$)/i;
  const NATIVE_MEDIA_CONTAINER_SELECTOR = '[data-pagelet*="MediaViewer"], [data-pagelet*="PhotoViewer"], [data-pagelet*="Reel"], [aria-label*="相片檢視器"], [aria-label*="Photo Viewer"]';

  function isNativeMediaViewerActive(el) {
    const p = window.location.pathname || "";
    if (NATIVE_MEDIA_ROUTE_RE.test(p)) return true;
    if (el && el.closest && el.closest(NATIVE_MEDIA_CONTAINER_SELECTOR)) return true;
    return false;
  }

  const lightboxState = {
    open: false,
    items: [],
    index: 0,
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
    hoverTimer: 0,
    hoverCandidate: null,
    exitTimer: 0,
    exitAnchorX: -1,
    exitAnchorY: -1,
    lastPointerX: 0,
    lastPointerY: 0,
    stillAnchorX: -1,
    stillAnchorY: -1,
    lastClosedAt: 0,
    lastClosedKey: "",
    openedAt: 0,
    renderToken: 0,
    seekHoldTimer: 0,
    seekHoldStart: 0,
    seekAccumSec: 0,
    seekBadgeTimer: 0,
    photoAutoTimer: 0,
    preloadTimer: 0,
    activeVideoPortal: null,
    backdrop: null,
    stageEl: null,
    imgEl: null,
    counterEl: null,
    scaleEl: null,
    hdBadgeEl: null,
    seekBadgeEl: null,
    vidControlsEl: null,
    vidVolLabelEl: null,
    vidSpeedLabelEl: null,
    vidLoopBtn: null,
    photoAutoBtn: null,
    bottomNavEl: null,
    prevBtn: null,
    nextBtn: null,
    rotateBtn: null,
    resetBtn: null,
    pipBtn: null,
    openLinkBtn: null,
    zoomBtn: null,
    zoomBtnTarget: null,
  };

  function isImageLightboxOpen() {
    return !!lightboxState.open;
  }

  function clampLightboxDelay(val) {
    const num = Number(val);
    if (!Number.isFinite(num)) return LIGHTBOX_DEFAULT_DELAY;
    const stepped = Math.round(num / LIGHTBOX_DELAY_STEP) * LIGHTBOX_DELAY_STEP;
    return Math.max(LIGHTBOX_DELAY_MIN, Math.min(LIGHTBOX_DELAY_MAX, stepped));
  }

  function clearLightboxHoverTimer() {
    if (lightboxState.hoverTimer) {
      clearTimeout(lightboxState.hoverTimer);
      lightboxState.hoverTimer = 0;
    }
    lightboxState.hoverCandidate = null;
  }

  function clearLightboxExitTimer() {
    if (lightboxState.exitTimer) {
      clearTimeout(lightboxState.exitTimer);
      lightboxState.exitTimer = 0;
    }
  }

  function stopSeekHold() {
    if (lightboxState.seekHoldTimer) {
      clearTimeout(lightboxState.seekHoldTimer);
      lightboxState.seekHoldTimer = 0;
    }
    lightboxState.seekHoldStart = 0;
    lightboxState.seekAccumSec = 0;
  }

  function clearPhotoAutoTimer() {
    if (lightboxState.photoAutoTimer) {
      clearTimeout(lightboxState.photoAutoTimer);
      lightboxState.photoAutoTimer = 0;
    }
  }

  function clearPreloadTimer() {
    if (lightboxState.preloadTimer) {
      clearTimeout(lightboxState.preloadTimer);
      lightboxState.preloadTimer = 0;
    }
  }

  function showSeekAccumBadge(totalSec) {
    const el = lightboxState.seekBadgeEl;
    if (!el) return;
    if (lightboxState.seekBadgeTimer) {
      clearTimeout(lightboxState.seekBadgeTimer);
      lightboxState.seekBadgeTimer = 0;
    }
    el.textContent = totalSec >= 0 ? `+${totalSec}s` : `${totalSec}s`;
    el.style.display = "inline-flex";
    lightboxState.seekBadgeTimer = setTimeout(() => {
      lightboxState.seekBadgeTimer = 0;
      if (lightboxState.seekBadgeEl) lightboxState.seekBadgeEl.style.display = "none";
    }, 750);
  }

  function seekActiveLightboxVideo(deltaSec) {
    const cur = lightboxState.items[lightboxState.index];
    const v = cur && cur.type === "video" ? cur.videoEl : null;
    if (!v || !v.isConnected) return false;
    const dur = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : Infinity;
    const next = Math.max(0, Math.min(dur, (v.currentTime || 0) + deltaSec));
    try {
      v.currentTime = next;
    } catch {}
    lightboxState.seekAccumSec += deltaSec;
    showSeekAccumBadge(lightboxState.seekAccumSec);
    return true;
  }

  function startSeekHold(deltaSec) {
    stopSeekHold();
    if (!seekActiveLightboxVideo(deltaSec)) return;
    lightboxState.seekHoldStart = performance.now();
    // 三段漸進加速：0.35s~1.2s 每 300ms、1.2s~2.4s 每 220ms、>2.4s 上限每 165ms（6次/秒）
    const tick = () => {
      lightboxState.seekHoldTimer = 0;
      if (!lightboxState.open || !lightboxState.seekHoldStart) return;
      if (!seekActiveLightboxVideo(deltaSec)) {
        stopSeekHold();
        return;
      }
      const elapsed = performance.now() - lightboxState.seekHoldStart;
      const nextInterval = elapsed < 1200 ? 300 : elapsed < 2400 ? 220 : 165;
      lightboxState.seekHoldTimer = setTimeout(tick, nextInterval);
    };
    lightboxState.seekHoldTimer = setTimeout(tick, 350);
  }

  function syncLightboxMediaLabels() {
    const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
    if (lightboxState.vidVolLabelEl) {
      lightboxState.vidVolLabelEl.textContent = `${Math.round(state.settings.volume * 100)}%`;
    }
    if (lightboxState.vidSpeedLabelEl) {
      const rateStr = Number(state.settings.playbackRate).toFixed(2).replace(/\.00$/, ".0").replace(/(\.\d)0$/, "$1");
      lightboxState.vidSpeedLabelEl.textContent = `${rateStr}x`;
    }
    if (lightboxState.vidLoopBtn) {
      const loopOn = !!state.settings.lightboxVideoLoop;
      lightboxState.vidLoopBtn.textContent = loopOn ? (isZh ? "🔁 循環" : "🔁 Loop") : (isZh ? "⏭️ 連播" : "⏭️ Next");
      lightboxState.vidLoopBtn.style.background = loopOn ? "#7D9D8B" : "#F7F8FA";
      lightboxState.vidLoopBtn.style.color = loopOn ? "#FFFFFF" : "#2D3748";
      lightboxState.vidLoopBtn.style.borderColor = loopOn ? "#7D9D8B" : "#CBD5E0";
    }
    if (lightboxState.photoAutoBtn) {
      const sec = Number(state.settings.lightboxPhotoAutoSec) || 0;
      const label = sec === 2 ? (isZh ? "⏱️ 2秒" : "⏱️ 2s") : sec === 5 ? (isZh ? "⏱️ 5秒" : "⏱️ 5s") : (isZh ? "⏸️ 手動" : "⏸️ Manual");
      lightboxState.photoAutoBtn.textContent = label;
      lightboxState.photoAutoBtn.style.background = sec > 0 ? "#6B8E9F" : "#F7F8FA";
      lightboxState.photoAutoBtn.style.color = sec > 0 ? "#FFFFFF" : "#2D3748";
      lightboxState.photoAutoBtn.style.borderColor = sec > 0 ? "#6B8E9F" : "#CBD5E0";
    }
  }

  function advanceOrCloseFromAutoplay() {
    if (!lightboxState.open) return;
    if (lightboxState.index + 1 < lightboxState.items.length) {
      lightboxState.index += 1;
      renderLightboxSlide();
    } else {
      closeImageLightbox(false);
    }
  }

  function schedulePhotoAutoAdvance() {
    clearPhotoAutoTimer();
    if (!lightboxState.open) return;
    const cur = lightboxState.items[lightboxState.index];
    if (!cur || cur.type !== "image") return;
    const sec = Number(state.settings.lightboxPhotoAutoSec) || 0;
    if (sec <= 0) return;
    if (lightboxState.scale > 1.05 || lightboxState.dragging) return;
    lightboxState.photoAutoTimer = setTimeout(() => {
      lightboxState.photoAutoTimer = 0;
      if (!lightboxState.open || lightboxState.scale > 1.05 || lightboxState.dragging) return;
      advanceOrCloseFromAutoplay();
    }, sec * 1000);
  }

  function preloadUpcomingHighRes() {
    clearPreloadTimer();
    if (!lightboxState.open || lightboxState.items.length <= 1) return;
    lightboxState.preloadTimer = setTimeout(() => {
      lightboxState.preloadTimer = 0;
      if (!lightboxState.open) return;
      const targets = [lightboxState.index + 1, lightboxState.index + 2];
      for (let i = 0; i < targets.length; i++) {
        const idx = targets[i];
        if (idx >= lightboxState.items.length) continue;
        const item = lightboxState.items[idx];
        if (!item || item.type !== "image" || item.highResDone || item.preloading || !item.link) continue;
        if (item.natW >= HIGHRES_MIN_WIDTH) {
          item.highResDone = true;
          continue;
        }
        if (!resolveSameOriginPhotoUrl(item.link)) continue;
        item.preloading = true;
        fetchSameOriginHighResUrl(item.link).then((hdUrl) => {
          item.preloading = false;
          if (!hdUrl || hdUrl === item.src) {
            item.highResDone = true;
            return;
          }
          const pre = new Image();
          pre.onload = () => {
            item.highResDone = true;
            if (pre.naturalWidth > item.natW) {
              item.src = hdUrl;
              item.natW = pre.naturalWidth;
              item.natH = pre.naturalHeight;
              item.upgraded = true;
            }
          };
          pre.onerror = () => {
            item.highResDone = true;
          };
          pre.src = hdUrl;
        });
      }
    }, 250);
  }

  function hideZoomTriggerButton() {
    lightboxState.zoomBtnTarget = null;
    if (lightboxState.zoomBtn) {
      lightboxState.zoomBtn.style.display = "none";
    }
  }

  function getImageSourceUrl(img) {
    if (!img || img.tagName !== "IMG") return "";
    const srcset = img.getAttribute("srcset");
    if (srcset && srcset.includes(",")) {
      let bestUrl = "";
      let bestScore = -1;
      const parts = srcset.split(",");
      for (let i = 0; i < parts.length; i++) {
        const seg = parts[i].trim().split(/\s+/);
        if (!seg[0]) continue;
        const desc = seg[1] ? seg[1].toLowerCase() : "1x";
        const num = parseFloat(desc);
        const score = Number.isFinite(num) ? (desc.endsWith("w") ? num : num * 1000) : 1000;
        if (score >= bestScore) {
          bestScore = score;
          bestUrl = seg[0];
        }
      }
      if (bestUrl) return bestUrl;
    }
    const cur = typeof img.currentSrc === "string" ? img.currentSrc.trim() : "";
    if (cur) return cur;
    const raw = img.getAttribute("src");
    return typeof raw === "string" ? raw.trim() : "";
  }

  function decodeHtmlAndJsonUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    return raw
      .replace(/\\\//g, "/")
      .replace(/\\u0026/gi, "&")
      .replace(/&amp;/gi, "&")
      .trim();
  }

  function extractHighResImageFromHtml(html) {
    if (!html || typeof html !== "string") return "";
    // 1. 最精準通道：FB CometPhotoRootContentQuery <link rel="preload" as="image">
    const preloadRe = /<link[^>]+href=["'](https:\/\/scontent[^"']+)["'][^>]+as=["']image["'][^>]+data-preloader=["'][^"']*CometPhoto[^"']*["']/i;
    const pm = preloadRe.exec(html);
    if (pm && pm[1]) {
      return decodeHtmlAndJsonUrl(pm[1]);
    }
    // 2. 全排列 JSON 物件通道：通吃 uri/width/height 任意順序，取面積最大且 width >= 400
    let bestUrl = "";
    let bestArea = 0;
    const objRe = /\{[^{}]{0,600}"uri"\s*:\s*"(https:(?:\\\/|\/){2}scontent[^"]+)"[^{}]{0,200}\}/g;
    let m;
    while ((m = objRe.exec(html)) !== null) {
      const chunk = m[0];
      const wm = /"width"\s*:\s*(\d+)/.exec(chunk);
      const hm = /"height"\s*:\s*(\d+)/.exec(chunk);
      if (!wm || !hm) continue;
      const w = parseInt(wm[1], 10) || 0;
      const h = parseInt(hm[1], 10) || 0;
      const area = w * h;
      if (w >= 400 && area > bestArea) {
        bestArea = area;
        bestUrl = decodeHtmlAndJsonUrl(m[1]);
      }
    }
    if (bestUrl) return bestUrl;
    // 3. 備援：extensions.prefetch_uris_v2
    const pfRe = /"prefetch_uris_v2"\s*:\s*\[\s*\{\s*"uri"\s*:\s*"(https:(?:\\\/|\/){2}scontent[^"]+)"/i;
    const pfm = pfRe.exec(html);
    if (pfm && pfm[1]) {
      return decodeHtmlAndJsonUrl(pfm[1]);
    }
    // 4. 備援：og:image
    const ogMatch = /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i.exec(html) ||
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i.exec(html);
    if (ogMatch && ogMatch[1]) {
      return decodeHtmlAndJsonUrl(ogMatch[1]);
    }
    return "";
  }

  function resolveSameOriginPhotoUrl(rawLink) {
    if (!rawLink || typeof rawLink !== "string") return null;
    let u;
    try {
      u = new URL(rawLink, window.location.origin);
    } catch {
      return null;
    }
    if (u.origin !== window.location.origin) return null;
    if (!SAME_ORIGIN_PHOTO_PATH_RE.test(u.pathname)) return null;
    const fbid = u.searchParams.get("fbid");
    const cacheKey = fbid ? `fbid:${fbid}` : u.pathname + u.search;
    return { url: u.toString(), cacheKey };
  }

  function fetchSameOriginHighResUrl(rawLink) {
    const info = resolveSameOriginPhotoUrl(rawLink);
    if (!info) return Promise.resolve("");
    if (highResUrlCache.has(info.cacheKey)) {
      return Promise.resolve(highResUrlCache.get(info.cacheKey));
    }
    if (highResInflight.has(info.cacheKey)) {
      return highResInflight.get(info.cacheKey);
    }
    const fetchFn = (pageWindow && typeof pageWindow.fetch === "function")
      ? pageWindow.fetch.bind(pageWindow)
      : (typeof window.fetch === "function" ? window.fetch.bind(window) : null);
    if (!fetchFn) return Promise.resolve("");

    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch {} }, 8000) : 0;
    const task = fetchFn(info.url, {
        method: "GET",
        credentials: "include",
        redirect: "follow",
        headers: {
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        },
        signal: ctrl ? ctrl.signal : undefined,
      })
      .then((resp) => (resp && resp.ok ? resp.text() : ""))
      .then((html) => {
        const url = extractHighResImageFromHtml(html);
        highResUrlCache.set(info.cacheKey, url);
        if (highResUrlCache.size > HIGHRES_CACHE_MAX) {
          const firstKey = highResUrlCache.keys().next().value;
          if (firstKey !== undefined) highResUrlCache.delete(firstKey);
        }
        return url;
      })
      .catch(() => "")
      .finally(() => {
        if (timer) clearTimeout(timer);
        highResInflight.delete(info.cacheKey);
      });
    highResInflight.set(info.cacheKey, task);
    return task;
  }

  function setLightboxHdBadge(mode) {
    const badge = lightboxState.hdBadgeEl;
    if (!badge) return;
    if (mode === "loading") {
      badge.textContent = "HD…";
      badge.style.display = "inline-flex";
      badge.style.background = "#EDF2F7";
      badge.style.color = "#6B8E9F";
    } else if (mode === "ready") {
      badge.textContent = "HD";
      badge.style.display = "inline-flex";
      badge.style.background = "#7D9D8B";
      badge.style.color = "#FFFFFF";
    } else {
      badge.style.display = "none";
    }
  }

  function maybeUpgradeSlideToHighRes(item, token) {
    if (!item || item.type !== "image" || !item.link) {
      setLightboxHdBadge("none");
      return;
    }
    if (item.highResDone) {
      setLightboxHdBadge(item.upgraded ? "ready" : "none");
      return;
    }
    const curW = (lightboxState.imgEl && lightboxState.imgEl.naturalWidth > 0) ? lightboxState.imgEl.naturalWidth : item.natW;
    if (curW >= HIGHRES_MIN_WIDTH) {
      item.highResDone = true;
      setLightboxHdBadge("none");
      return;
    }
    if (!resolveSameOriginPhotoUrl(item.link)) {
      setLightboxHdBadge("none");
      return;
    }
    setLightboxHdBadge("loading");
    fetchSameOriginHighResUrl(item.link).then((hdUrl) => {
      if (!hdUrl || hdUrl === item.src) {
        item.highResDone = true;
        if (lightboxState.open && lightboxState.renderToken === token) setLightboxHdBadge("none");
        return;
      }
      const pre = new Image();
      pre.onload = () => {
        item.highResDone = true;
        if (pre.naturalWidth > curW) {
          item.src = hdUrl;
          item.natW = pre.naturalWidth;
          item.natH = pre.naturalHeight;
          item.upgraded = true;
          if (lightboxState.open && lightboxState.renderToken === token && lightboxState.imgEl) {
            lightboxState.imgEl.src = hdUrl;
            applyLightboxNaturalSizing(item);
            applyLightboxTransform();
            setLightboxHdBadge("ready");
          }
        } else if (lightboxState.open && lightboxState.renderToken === token) {
          setLightboxHdBadge("none");
        }
      };
      pre.onerror = () => {
        item.highResDone = true;
        if (lightboxState.open && lightboxState.renderToken === token) setLightboxHdBadge("none");
      };
      pre.src = hdUrl;
    });
  }

  function isOpaqueBackgroundColor(bg) {
    if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") return false;
    const m = /^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*([0-9.]+))?\s*\)$/i.exec(bg.trim());
    if (!m) return false;
    if (m[1] === undefined) return true;
    return parseFloat(m[1]) > 0.08;
  }

  function isSettingsOrDrawerBlocking() {
    const modal = resources.settingsModal || document.getElementById("ffe-settings-modal");
    if (modal && modal.isConnected && modal.classList.contains("ffe-modal-open")) return true;
    return false;
  }

  function isOccludedByUpperLayer(x, y, targetEl) {
    if (isSettingsOrDrawerBlocking()) return true;
    if (typeof document.elementsFromPoint !== "function") return false;
    const stack = document.elementsFromPoint(x, y);
    for (let i = 0; i < stack.length; i++) {
      const el = stack[i];
      if (!el || el === document.body || el === document.documentElement) break;
      if (el === targetEl || el.contains(targetEl) || targetEl.contains(el)) break;
      if (el.id === "ffe-img-zoom-btn") continue;
      const upperHost = el.closest ? el.closest(UPPER_LAYER_SELECTOR) : null;
      if (upperHost && !upperHost.contains(targetEl)) return true;
      const cs = window.getComputedStyle(el);
      if (cs.pointerEvents !== "none" && isOpaqueBackgroundColor(cs.backgroundColor)) {
        return true;
      }
    }
    return false;
  }

  function isEligiblePostImage(img) {
    if (!img || img.tagName !== "IMG" || !img.isConnected) return false;
    const src = getImageSourceUrl(img);
    if (!src || src.startsWith("data:image/svg")) return false;
    if (img.closest(".ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-image-lightbox, #ffe-img-zoom-btn")) return false;
    if (img.closest('[data-ffe-filtered="1"], [aria-hidden="true"], [inert]')) return false;
    if (img.closest('[data-ad-rendering-role="profile_name"], h2, h3')) return false;
    if (img.closest("video")) return false;
    const st = window.getComputedStyle(img);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return false;
    const r = img.getBoundingClientRect();
    if (r.width < 120 || r.height < 90) return false;
    if (img.complete && img.naturalWidth > 0 && (img.naturalWidth < 140 || img.naturalHeight < 100)) return false;
    return true;
  }

  function isEligiblePostVideo(video) {
    if (!video || video.tagName !== "VIDEO" || !video.isConnected) return false;
    if (document.pictureInPictureElement === video) return false;
    if (typeof isBlockedOrHiddenVideo === "function" && isBlockedOrHiddenVideo(video)) return false;
    if (video.closest(".ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-image-lightbox, #ffe-img-zoom-btn")) return false;
    if (video.closest('[data-ffe-filtered="1"], [aria-hidden="true"], [inert]')) return false;
    if (video.closest("[data-commentid]")) return false;
    if (video.closest('[data-type="hscroll-child"]')) return false;
    const st = window.getComputedStyle(video);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return false;
    const r = video.getBoundingClientRect();
    if (r.width < 120 || r.height < 90) return false;
    return true;
  }

  function getMediaLinkForElement(el) {
    const a = el && el.closest ? el.closest("a[href]") : null;
    if (!a) return "";
    const raw = a.getAttribute("href");
    if (!raw || raw.startsWith("#") || raw.startsWith("javascript:")) return "";
    if (typeof cleanFacebookUrl === "function") {
      try {
        return cleanFacebookUrl(raw);
      } catch {
        return raw;
      }
    }
    return raw;
  }

  function collectPostMedia(targetEl) {
    const postRoot =
      targetEl.closest('[role="article"]') ||
      targetEl.closest("[aria-posinset]") ||
      targetEl.closest("[data-store-id]") ||
      targetEl.parentElement;
    const nodes = postRoot && postRoot.querySelectorAll ? postRoot.querySelectorAll("img, video") : [targetEl];
    const items = [];
    const seen = new Set();
    let activeIdx = 0;

    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (el.tagName === "IMG") {
        if (el !== targetEl && !isEligiblePostImage(el)) continue;
        const src = getImageSourceUrl(el);
        if (!src || seen.has(`img:${src}`)) continue;
        seen.add(`img:${src}`);
        if (el === targetEl) activeIdx = items.length;
        items.push({
          type: "image",
          key: `img:${src}`,
          src,
          link: getMediaLinkForElement(el),
          natW: el.naturalWidth > 0 ? el.naturalWidth : 0,
          natH: el.naturalHeight > 0 ? el.naturalHeight : 0,
          alt: el.getAttribute("alt") ? el.getAttribute("alt") : "",
        });
      } else if (el.tagName === "VIDEO") {
        if (el !== targetEl && !isEligiblePostVideo(el)) continue;
        if (seen.has(el)) continue;
        seen.add(el);
        if (el === targetEl) activeIdx = items.length;
        items.push({
          type: "video",
          key: el.currentSrc ? `vid:${el.currentSrc}` : `vid:${i}`,
          videoEl: el,
          link: getMediaLinkForElement(el),
        });
      }
    }

    if (!items.length) {
      if (targetEl.tagName === "VIDEO") {
        items.push({ type: "video", key: "vid:0", videoEl: targetEl, link: getMediaLinkForElement(targetEl) });
      } else {
        const src = getImageSourceUrl(targetEl);
        if (src) {
          items.push({
            type: "image",
            key: `img:${src}`,
            src,
            link: getMediaLinkForElement(targetEl),
            natW: targetEl.naturalWidth > 0 ? targetEl.naturalWidth : 0,
            natH: targetEl.naturalHeight > 0 ? targetEl.naturalHeight : 0,
            alt: targetEl.getAttribute("alt") ? targetEl.getAttribute("alt") : "",
          });
        }
      }
      activeIdx = 0;
    }
    return { items, activeIdx };
  }

  function restorePortalVideo(shouldPause) {
    const portal = lightboxState.activeVideoPortal;
    if (!portal) return;
    lightboxState.activeVideoPortal = null;
    const { video, placeholder, origStyle, origControls, origLoop, onEnded } = portal;
    try {
      if (video && onEnded) video.removeEventListener("ended", onEnded);
      if (video) video.removeAttribute("data-ffe-lightbox-video");
      if (shouldPause && video && !video.paused && document.pictureInPictureElement !== video) {
        video.pause();
      }
      if (typeof manualPlayingVideos !== "undefined" && video) {
        manualPlayingVideos.delete(video);
      }
      if (video) {
        video.style.cssText = origStyle;
        video.controls = origControls;
        video.loop = origLoop;
        if (placeholder && placeholder.parentNode) {
          placeholder.parentNode.insertBefore(video, placeholder);
        }
      }
    } catch {}
    try {
      if (placeholder && placeholder.parentNode) {
        placeholder.parentNode.removeChild(placeholder);
      }
    } catch {}
  }

  function mountPortalVideo(video) {
    if (!video || !video.isConnected || !lightboxState.stageEl) return;
    restorePortalVideo(true);
    const parent = video.parentNode;
    if (!parent) return;
    const rect = video.getBoundingClientRect();
    const placeholder = document.createElement("div");
    placeholder.setAttribute("data-ffe-video-placeholder", "1");
    placeholder.style.width = `${Math.max(1, Math.round(rect.width))}px`;
    placeholder.style.height = `${Math.max(1, Math.round(rect.height))}px`;
    placeholder.style.visibility = "hidden";
    placeholder.style.pointerEvents = "none";

    const origStyle = video.style.cssText;
    const origControls = !!video.controls;
    const origLoop = !!video.loop;
    parent.insertBefore(placeholder, video);

    const onEnded = () => {
      if (!lightboxState.open) return;
      if (state.settings.lightboxVideoLoop) {
        try {
          video.currentTime = 0;
          const p = video.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        } catch {}
        return;
      }
      advanceOrCloseFromAutoplay();
    };
    video.setAttribute("data-ffe-lightbox-video", "1");
    video.loop = !!state.settings.lightboxVideoLoop;
    video.addEventListener("ended", onEnded);

    lightboxState.activeVideoPortal = { video, placeholder, origStyle, origControls, origLoop, onEnded };
    Object.assign(video.style, {
      position: "static",
      maxWidth: "94vw",
      maxHeight: "82vh",
      width: "auto",
      height: "auto",
      objectFit: "contain",
      borderRadius: "6px",
      boxShadow: "0 12px 36px rgba(15, 23, 42, 0.35)",
      display: "block",
      background: "#1A202C",
    });
    video.controls = true;
    lightboxState.stageEl.appendChild(video);

    if (typeof manualPlayingVideos !== "undefined") manualPlayingVideos.add(video);
    if (typeof applyVolumeTo === "function" && state.buttons.volume) applyVolumeTo(video);
    if (typeof applySpeedTo === "function" && state.buttons.speed) applySpeedTo(video);
    if (typeof unmuteVideoViaNativeButton === "function" && state.buttons.volume) {
      unmuteVideoViaNativeButton(video);
    }
    try {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch {}
  }

  function applyLightboxTransform() {
    const img = lightboxState.imgEl;
    if (!img) return;
    img.style.transform = `translate3d(${Math.round(lightboxState.tx)}px, ${Math.round(lightboxState.ty)}px, 0) scale(${lightboxState.scale.toFixed(3)}) rotate(${lightboxState.rotation}deg)`;
    img.style.cursor = lightboxState.scale > 1.01 ? (lightboxState.dragging ? "grabbing" : "grab") : "zoom-in";
    if (lightboxState.scaleEl) {
      lightboxState.scaleEl.textContent = `${Math.round(lightboxState.scale * 100)}%`;
    }
  }

  function applyLightboxNaturalSizing(item) {
    const img = lightboxState.imgEl;
    if (!img) return;
    const natW = img.naturalWidth > 0 ? img.naturalWidth : item.natW;
    const natH = img.naturalHeight > 0 ? img.naturalHeight : item.natH;
    img.style.maxWidth = natW > 0 ? `min(94vw, ${natW}px)` : "94vw";
    img.style.maxHeight = natH > 0 ? `min(84vh, ${natH}px)` : "84vh";
    img.style.width = "auto";
    img.style.height = "auto";
  }

  function renderLightboxSlide() {
    const item = lightboxState.items[lightboxState.index];
    if (!item || !lightboxState.imgEl) return;
    stopSeekHold();
    clearPhotoAutoTimer();
    restorePortalVideo(true);
    clearLightboxExitTimer();
    lightboxState.scale = 1;
    lightboxState.rotation = 0;
    lightboxState.tx = 0;
    lightboxState.ty = 0;

    const isVideo = item.type === "video" && item.videoEl;
    const img = lightboxState.imgEl;
    const token = ++lightboxState.renderToken;
    if (isVideo) {
      img.style.display = "none";
      img.removeAttribute("src");
      setLightboxHdBadge("none");
      mountPortalVideo(item.videoEl);
    } else {
      img.style.display = "block";
      img.src = item.src;
      img.alt = item.alt;
      applyLightboxNaturalSizing(item);
      applyLightboxTransform();
      maybeUpgradeSlideToHighRes(item, token);
      schedulePhotoAutoAdvance();
    }

    const total = lightboxState.items.length;
    if (lightboxState.counterEl) {
      lightboxState.counterEl.textContent = `${lightboxState.index + 1} / ${total}`;
    }
    const multi = total > 1;
    if (lightboxState.bottomNavEl) lightboxState.bottomNavEl.style.display = multi ? "flex" : "none";
    if (lightboxState.scaleEl) lightboxState.scaleEl.style.display = isVideo ? "none" : "inline-block";
    if (lightboxState.rotateBtn) lightboxState.rotateBtn.style.display = isVideo ? "none" : "inline-flex";
    if (lightboxState.resetBtn) lightboxState.resetBtn.style.display = isVideo ? "none" : "inline-flex";
    if (lightboxState.photoAutoBtn) lightboxState.photoAutoBtn.style.display = isVideo ? "none" : "inline-flex";
    if (lightboxState.vidControlsEl) lightboxState.vidControlsEl.style.display = isVideo ? "inline-flex" : "none";
    if (lightboxState.pipBtn) lightboxState.pipBtn.style.display = isVideo ? "inline-flex" : "none";
    if (lightboxState.openLinkBtn) {
      lightboxState.openLinkBtn.style.display = item.link ? "inline-flex" : "none";
    }
    syncLightboxMediaLabels();
    preloadUpcomingHighRes();
  }

  function stepLightboxSlide(delta) {
    if (!lightboxState.open || lightboxState.items.length <= 1) return false;
    const len = lightboxState.items.length;
    lightboxState.index = (lightboxState.index + delta + len) % len;
    renderLightboxSlide();
    return true;
  }

  function zoomLightboxBy(factor) {
    if (!lightboxState.open) return;
    const cur = lightboxState.items[lightboxState.index];
    if (cur && cur.type === "video") return;
    const next = Math.max(0.5, Math.min(5.0, lightboxState.scale * factor));
    lightboxState.scale = Number(next.toFixed(3));
    if (lightboxState.scale <= 1.01) {
      lightboxState.tx = 0;
      lightboxState.ty = 0;
      schedulePhotoAutoAdvance();
    } else {
      clearPhotoAutoTimer();
    }
    applyLightboxTransform();
  }

  function resetLightboxView() {
    lightboxState.scale = 1;
    lightboxState.rotation = 0;
    lightboxState.tx = 0;
    lightboxState.ty = 0;
    applyLightboxTransform();
    schedulePhotoAutoAdvance();
  }

  function closeImageLightbox(keepVideoPlaying) {
    clearLightboxHoverTimer();
    clearLightboxExitTimer();
    stopSeekHold();
    clearPhotoAutoTimer();
    clearPreloadTimer();
    restorePortalVideo(!keepVideoPlaying);
    const currentItem = lightboxState.items[lightboxState.index];
    if (currentItem && currentItem.key) {
      lightboxState.lastClosedKey = currentItem.key;
      lightboxState.lastClosedAt = performance.now();
    }
    lightboxState.open = false;
    lightboxState.dragging = false;
    lightboxState.dragMoved = false;
    lightboxState.items = [];
    lightboxState.index = 0;
    if (lightboxState.backdrop) {
      lightboxState.backdrop.style.display = "none";
    }
    if (lightboxState.imgEl) {
      lightboxState.imgEl.removeAttribute("src");
    }
  }

  function createLightboxButton(text, title, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = text;
    btn.title = title;
    Object.assign(btn.style, {
      border: "1px solid #CBD5E0",
      borderRadius: "6px",
      background: "#F7F8FA",
      color: "#2D3748",
      fontSize: "12px",
      fontWeight: "600",
      padding: "4px 9px",
      cursor: "pointer",
      lineHeight: "1.2",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
    });
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick(e);
    });
    return btn;
  }

  function ensureLightboxDom() {
    if (lightboxState.backdrop && lightboxState.backdrop.isConnected) return lightboxState.backdrop;
    if (!document.body) return null;
    const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;

    const backdrop = document.createElement("div");
    backdrop.id = "ffe-image-lightbox";
    backdrop.setAttribute("data-ffe-ui", "1");
    backdrop.setAttribute("aria-modal", "true");
    Object.assign(backdrop.style, {
      position: "fixed",
      inset: "0",
      width: "100vw",
      height: "100vh",
      background: "rgba(38, 46, 58, 0.86)",
      backdropFilter: "blur(4px)",
      zIndex: LIGHTBOX_ZINDEX,
      display: "none",
      alignItems: "center",
      justifyContent: "center",
      userSelect: "none",
      overflow: "hidden",
    });

    const stageEl = document.createElement("div");
    stageEl.setAttribute("data-ffe-lightbox-stage", "1");
    Object.assign(stageEl.style, {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      maxWidth: "94vw",
      maxHeight: "84vh",
      position: "relative",
    });

    // 頂部淺色系控制膠囊列（含 PiP 整合）
    const toolbar = document.createElement("div");
    toolbar.setAttribute("data-ffe-lightbox-ui", "1");
    Object.assign(toolbar.style, {
      position: "fixed",
      top: "14px",
      left: "50%",
      transform: "translateX(-50%)",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      padding: "6px 10px",
      borderRadius: "10px",
      background: "rgba(247, 248, 250, 0.96)",
      border: "1px solid #CBD5E0",
      boxShadow: "0 6px 20px rgba(30, 41, 59, 0.22)",
      zIndex: "3",
      fontFamily: "system-ui, -apple-system, sans-serif",
    });

    const counterEl = document.createElement("span");
    Object.assign(counterEl.style, {
      fontSize: "12px",
      fontWeight: "700",
      color: "#2D3748",
      padding: "0 4px",
      fontFamily: "ui-monospace, monospace",
    });
    const scaleEl = document.createElement("span");
    Object.assign(scaleEl.style, {
      fontSize: "12px",
      fontWeight: "600",
      color: "#6B8E9F",
      minWidth: "40px",
      textAlign: "center",
      fontFamily: "ui-monospace, monospace",
    });
    const hdBadgeEl = document.createElement("span");
    hdBadgeEl.id = "ffe-lightbox-hd-badge";
    Object.assign(hdBadgeEl.style, {
      fontSize: "11px",
      fontWeight: "700",
      padding: "2px 6px",
      borderRadius: "4px",
      display: "none",
      alignItems: "center",
      fontFamily: "ui-monospace, monospace",
    });

    const rotateBtn = createLightboxButton("⟲", isZh ? "旋轉 90° (R)" : "Rotate 90° (R)", () => {
      lightboxState.rotation = (lightboxState.rotation + 90) % 360;
      applyLightboxTransform();
    });
    const resetBtn = createLightboxButton("1:1", isZh ? "重設縮放與角度 (0)" : "Reset zoom & rotation (0)", resetLightboxView);

    // 照片模式：單一按鈕三段循環自動播放（關閉 / 2秒 / 5秒）
    const photoAutoBtn = createLightboxButton(
      isZh ? "⏸️ 手動" : "⏸️ Manual",
      isZh ? "照片自動播放切換（手動 → 2秒 → 5秒；末張自動退出）" : "Photo auto-advance (Manual → 2s → 5s; auto-exits after last)",
      () => {
        const curSec = Number(state.settings.lightboxPhotoAutoSec) || 0;
        const nextSec = curSec === 0 ? 2 : curSec === 2 ? 5 : 0;
        state.settings.lightboxPhotoAutoSec = nextSec;
        GM_setValue("lightboxPhotoAutoSec", nextSec);
        syncLightboxMediaLabels();
        schedulePhotoAutoAdvance();
      },
    );
    photoAutoBtn.id = "ffe-lb-photo-auto";

    // 影片模式：整合快進/退5秒（長按三段漸進加速）、音量、倍速、循環/連播、全螢幕
    const vidControlsEl = document.createElement("div");
    vidControlsEl.id = "ffe-lightbox-vid-controls";
    Object.assign(vidControlsEl.style, {
      display: "none",
      alignItems: "center",
      gap: "4px",
    });

    const makeSeekHoldBtn = (id, text, title, deltaSec) => {
      const b = document.createElement("button");
      b.type = "button";
      b.id = id;
      b.textContent = text;
      b.title = title;
      Object.assign(b.style, {
        border: "1px solid #CBD5E0",
        borderRadius: "6px",
        background: "#F7F8FA",
        color: "#2D3748",
        fontSize: "12px",
        fontWeight: "600",
        padding: "4px 8px",
        cursor: "pointer",
        lineHeight: "1.2",
        display: "inline-flex",
        alignItems: "center",
      });
      b.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        startSeekHold(deltaSec);
      });
      b.addEventListener("pointerup", (e) => { e.stopPropagation(); stopSeekHold(); });
      b.addEventListener("pointercancel", () => stopSeekHold());
      b.addEventListener("pointerleave", () => stopSeekHold());
      b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); });
      return b;
    };

    const seekBackBtn = makeSeekHoldBtn("ffe-lb-seek-back", "⏪ -5s", isZh ? "快退 5 秒（按住漸進加速，上限 6 次/秒）" : "Rewind 5s (hold to accelerate up to 6x/s)", -5);
    const seekFwdBtn = makeSeekHoldBtn("ffe-lb-seek-fwd", "⏩ +5s", isZh ? "快進 5 秒（按住漸進加速，上限 6 次/秒）" : "Forward 5s (hold to accelerate up to 6x/s)", 5);
    const seekBadgeEl = document.createElement("span");
    seekBadgeEl.id = "ffe-lb-seek-badge";
    Object.assign(seekBadgeEl.style, {
      fontSize: "11px",
      fontWeight: "700",
      padding: "2px 6px",
      borderRadius: "4px",
      background: "#6B8E9F",
      color: "#FFFFFF",
      display: "none",
      fontFamily: "ui-monospace, monospace",
    });

    const makeMiniStepBtn = (text, title, onClick) => {
      const b = createLightboxButton(text, title, onClick);
      b.style.padding = "3px 6px";
      b.style.minWidth = "22px";
      return b;
    };
    const makeMiniVal = (id) => {
      const s = document.createElement("span");
      s.id = id;
      Object.assign(s.style, {
        fontSize: "11.5px",
        fontWeight: "700",
        color: "#6B8E9F",
        minWidth: "32px",
        textAlign: "center",
        fontFamily: "ui-monospace, monospace",
      });
      return s;
    };

    const vidVolDown = makeMiniStepBtn("🔊−", isZh ? "降低音量" : "Volume down", () => {
      if (typeof adjustVolume === "function") adjustVolume(-0.1);
      syncLightboxMediaLabels();
    });
    const vidVolLabelEl = makeMiniVal("ffe-lb-vol-label");
    const vidVolUp = makeMiniStepBtn("+", isZh ? "提高音量" : "Volume up", () => {
      if (typeof adjustVolume === "function") adjustVolume(0.1);
      syncLightboxMediaLabels();
    });

    const vidSpeedDown = makeMiniStepBtn("⏩−", isZh ? "降低倍速" : "Speed down", () => {
      if (typeof adjustPlaybackSpeed === "function") adjustPlaybackSpeed(-SPEED_STEP);
      syncLightboxMediaLabels();
    });
    const vidSpeedLabelEl = makeMiniVal("ffe-lb-speed-label");
    const vidSpeedUp = makeMiniStepBtn("+", isZh ? "提高倍速" : "Speed up", () => {
      if (typeof adjustPlaybackSpeed === "function") adjustPlaybackSpeed(SPEED_STEP);
      syncLightboxMediaLabels();
    });

    const vidLoopBtn = createLightboxButton(
      isZh ? "⏭️ 連播" : "⏭️ Next",
      isZh ? "切換影片循環播放／播完自動切下一項（無下項則退出）" : "Toggle video loop vs auto-next/exit",
      () => {
        const next = !state.settings.lightboxVideoLoop;
        state.settings.lightboxVideoLoop = next;
        GM_setValue("lightboxVideoLoop", next);
        const cur = lightboxState.items[lightboxState.index];
        if (cur && cur.type === "video" && cur.videoEl) {
          cur.videoEl.loop = next;
        }
        syncLightboxMediaLabels();
      },
    );
    vidLoopBtn.id = "ffe-lb-vid-loop";

    const fullscreenBtn = createLightboxButton(
      isZh ? "⛶ 全螢幕" : "⛶ Full",
      isZh ? "切換影片全螢幕" : "Toggle fullscreen",
      () => {
        if (document.fullscreenElement && typeof document.exitFullscreen === "function") {
          try {
            const p = document.exitFullscreen();
            if (p && typeof p.catch === "function") p.catch(() => {});
          } catch {}
          return;
        }
        const cur = lightboxState.items[lightboxState.index];
        const v = cur && cur.type === "video" ? cur.videoEl : null;
        if (v && typeof v.requestFullscreen === "function") {
          try {
            const p = v.requestFullscreen();
            if (p && typeof p.catch === "function") p.catch(() => {});
          } catch {}
        }
      },
    );
    fullscreenBtn.id = "ffe-lb-fullscreen";

    vidControlsEl.appendChild(seekBackBtn);
    vidControlsEl.appendChild(seekFwdBtn);
    vidControlsEl.appendChild(seekBadgeEl);
    vidControlsEl.appendChild(vidVolDown);
    vidControlsEl.appendChild(vidVolLabelEl);
    vidControlsEl.appendChild(vidVolUp);
    vidControlsEl.appendChild(vidSpeedDown);
    vidControlsEl.appendChild(vidSpeedLabelEl);
    vidControlsEl.appendChild(vidSpeedUp);
    vidControlsEl.appendChild(vidLoopBtn);
    vidControlsEl.appendChild(fullscreenBtn);

    const pipBtn = createLightboxButton(
      isZh ? "🖼️ 子母畫面" : "🖼️ PiP",
      isZh ? "切換子母畫面 (P)" : "Picture-in-Picture (P)",
      () => {
        const cur = lightboxState.items[lightboxState.index];
        const v = cur && cur.type === "video" ? cur.videoEl : null;
        if (!v || typeof v.requestPictureInPicture !== "function") return;
        try {
          if (v.disablePictureInPicture) v.disablePictureInPicture = false;
          const p = v.requestPictureInPicture();
          const onDone = () => {
            closeImageLightbox(true);
            if (v.paused) {
              try {
                const playRes = v.play();
                if (playRes && typeof playRes.catch === "function") playRes.catch(() => {});
              } catch {}
            }
          };
          if (p && typeof p.then === "function") p.then(onDone).catch(() => {});
          else onDone();
        } catch {}
      },
    );
    pipBtn.id = "ffe-lightbox-pip-btn";
    pipBtn.style.display = "none";

    const openLinkBtn = createLightboxButton(
      isZh ? "🔗 原頁面" : "🔗 Original",
      isZh ? "於新分頁開啟 FB 原貼文／相片頁" : "Open original Facebook post/photo page",
      () => {
        const cur = lightboxState.items[lightboxState.index];
        if (cur && cur.link) {
          window.open(cur.link, "_blank", "noopener,noreferrer");
        }
      },
    );
    const closeBtn = createLightboxButton("✕", isZh ? "關閉 (ESC)" : "Close (ESC)", () => closeImageLightbox(false));
    closeBtn.style.background = "#7D9D8B";
    closeBtn.style.color = "#FFFFFF";
    closeBtn.style.borderColor = "#7D9D8B";

    toolbar.appendChild(counterEl);
    toolbar.appendChild(scaleEl);
    toolbar.appendChild(hdBadgeEl);
    toolbar.appendChild(rotateBtn);
    toolbar.appendChild(resetBtn);
    toolbar.appendChild(photoAutoBtn);
    toolbar.appendChild(vidControlsEl);
    toolbar.appendChild(pipBtn);
    toolbar.appendChild(openLinkBtn);
    toolbar.appendChild(closeBtn);
    toolbar.addEventListener("click", (e) => e.stopPropagation());

    // 中央下方半透明左右切換膠囊列
    const bottomNavEl = document.createElement("div");
    bottomNavEl.id = "ffe-lightbox-bottom-nav";
    bottomNavEl.setAttribute("data-ffe-lightbox-ui", "1");
    Object.assign(bottomNavEl.style, {
      position: "fixed",
      bottom: "22px",
      left: "50%",
      transform: "translateX(-50%)",
      display: "none",
      alignItems: "center",
      gap: "14px",
      padding: "6px 14px",
      borderRadius: "999px",
      background: "rgba(247, 248, 250, 0.72)",
      border: "1px solid rgba(203, 213, 224, 0.85)",
      boxShadow: "0 4px 16px rgba(30, 41, 59, 0.22)",
      backdropFilter: "blur(6px)",
      zIndex: "3",
      transition: "background 0.15s ease",
    });
    bottomNavEl.addEventListener("pointerenter", () => {
      bottomNavEl.style.background = "rgba(247, 248, 250, 0.96)";
    });
    bottomNavEl.addEventListener("pointerleave", () => {
      bottomNavEl.style.background = "rgba(247, 248, 250, 0.72)";
    });
    bottomNavEl.addEventListener("click", (e) => e.stopPropagation());

    const makeNavBtn = (symbol, delta, label) => {
      const nav = document.createElement("button");
      nav.type = "button";
      nav.textContent = symbol;
      nav.title = label;
      Object.assign(nav.style, {
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        border: "1px solid #CBD5E0",
        background: "rgba(255, 255, 255, 0.88)",
        color: "#2D3748",
        fontSize: "18px",
        fontWeight: "700",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: "1",
      });
      nav.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        stepLightboxSlide(delta);
      });
      return nav;
    };
    const prevBtn = makeNavBtn("‹", -1, isZh ? "上一張 (←)" : "Previous (←)");
    const nextBtn = makeNavBtn("›", 1, isZh ? "下一張 (→)" : "Next (→)");
    bottomNavEl.appendChild(prevBtn);
    bottomNavEl.appendChild(nextBtn);

    const imgEl = document.createElement("img");
    imgEl.draggable = false;
    Object.assign(imgEl.style, {
      display: "block",
      objectFit: "contain",
      borderRadius: "4px",
      boxShadow: "0 12px 36px rgba(15, 23, 42, 0.35)",
      transition: "transform 0.08s ease-out",
      transformOrigin: "center center",
      cursor: "zoom-in",
    });

    imgEl.addEventListener("load", () => {
      const cur = lightboxState.items[lightboxState.index];
      if (cur && cur.type === "image") applyLightboxNaturalSizing(cur);
    });

    imgEl.addEventListener("dblclick", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (Math.abs(lightboxState.scale - 1) > 0.05 || lightboxState.rotation !== 0) {
        resetLightboxView();
      } else {
        zoomLightboxBy(2);
      }
    });

    imgEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      if (lightboxState.scale <= 1.01) return;
      e.preventDefault();
      lightboxState.dragging = true;
      lightboxState.dragMoved = false;
      lightboxState.dragStartX = e.clientX;
      lightboxState.dragStartY = e.clientY;
      lightboxState.originTx = lightboxState.tx;
      lightboxState.originTy = lightboxState.ty;
      try {
        imgEl.setPointerCapture?.(e.pointerId);
      } catch {}
      applyLightboxTransform();
    });

    imgEl.addEventListener("pointermove", (e) => {
      if (!lightboxState.dragging) return;
      e.preventDefault();
      e.stopPropagation();
      const dx = e.clientX - lightboxState.dragStartX;
      const dy = e.clientY - lightboxState.dragStartY;
      if (Math.hypot(dx, dy) > 3) lightboxState.dragMoved = true;
      lightboxState.tx = lightboxState.originTx + dx;
      lightboxState.ty = lightboxState.originTy + dy;
      applyLightboxTransform();
    });

    const endPan = (e) => {
      if (!lightboxState.dragging) return;
      lightboxState.dragging = false;
      try {
        imgEl.releasePointerCapture?.(e.pointerId);
      } catch {}
      applyLightboxTransform();
    };
    imgEl.addEventListener("pointerup", endPan);
    imgEl.addEventListener("pointercancel", endPan);
    imgEl.addEventListener("click", (e) => {
      e.stopPropagation();
      if (lightboxState.dragMoved) {
        lightboxState.dragMoved = false;
        return;
      }
      if (lightboxState.scale <= 1.01) {
        zoomLightboxBy(1.75);
      }
    });

    // 滾輪縮放（攔截避免背景動態牆捲動）
    backdrop.addEventListener(
      "wheel",
      (e) => {
        if (!lightboxState.open) return;
        e.preventDefault();
        e.stopPropagation();
        const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
        zoomLightboxBy(factor);
      },
      { passive: false },
    );

    // 幻燈片模式中：若開啟「圖外靜止自動退出」且已過 1200ms 保護期，游標停在空白區靜止 600ms 自動退出
    backdrop.addEventListener("pointermove", (e) => {
      if (!lightboxState.open || lightboxState.dragging || !state.buttons.lightboxAutoExit) {
        clearLightboxExitTimer();
        return;
      }
      if (performance.now() - lightboxState.openedAt < 1200) {
        clearLightboxExitTimer();
        return;
      }
      const onBlankArea = e.target === backdrop;
      if (!onBlankArea) {
        clearLightboxExitTimer();
        return;
      }
      const x = e.clientX;
      const y = e.clientY;
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      if (lightboxState.exitTimer && Math.hypot(x - lightboxState.exitAnchorX, y - lightboxState.exitAnchorY) <= 3) {
        return;
      }
      clearLightboxExitTimer();
      lightboxState.exitAnchorX = x;
      lightboxState.exitAnchorY = y;
      lightboxState.exitTimer = setTimeout(() => {
        lightboxState.exitTimer = 0;
        if (lightboxState.open && !lightboxState.dragging) {
          closeImageLightbox(false);
        }
      }, LIGHTBOX_EXIT_DELAY);
    });

    // 點擊照片外區域立即關閉返回貼文牆
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        e.preventDefault();
        e.stopPropagation();
        closeImageLightbox(false);
      }
    });

    stageEl.appendChild(imgEl);
    backdrop.appendChild(stageEl);
    backdrop.appendChild(toolbar);
    backdrop.appendChild(bottomNavEl);
    document.body.appendChild(backdrop);

    lightboxState.backdrop = backdrop;
    lightboxState.stageEl = stageEl;
    lightboxState.imgEl = imgEl;
    lightboxState.counterEl = counterEl;
    lightboxState.scaleEl = scaleEl;
    lightboxState.hdBadgeEl = hdBadgeEl;
    lightboxState.seekBadgeEl = seekBadgeEl;
    lightboxState.vidControlsEl = vidControlsEl;
    lightboxState.vidVolLabelEl = vidVolLabelEl;
    lightboxState.vidSpeedLabelEl = vidSpeedLabelEl;
    lightboxState.vidLoopBtn = vidLoopBtn;
    lightboxState.photoAutoBtn = photoAutoBtn;
    lightboxState.bottomNavEl = bottomNavEl;
    lightboxState.prevBtn = prevBtn;
    lightboxState.nextBtn = nextBtn;
    lightboxState.rotateBtn = rotateBtn;
    lightboxState.resetBtn = resetBtn;
    lightboxState.pipBtn = pipBtn;
    lightboxState.openLinkBtn = openLinkBtn;
    return backdrop;
  }

  function ensureZoomTriggerButton() {
    if (lightboxState.zoomBtn && lightboxState.zoomBtn.isConnected) return lightboxState.zoomBtn;
    if (!document.body) return null;
    const btn = document.createElement("button");
    btn.id = "ffe-img-zoom-btn";
    btn.type = "button";
    btn.setAttribute("data-ffe-ui", "1");
    btn.textContent = "🔍";
    btn.title = "全畫面檢視媒體 / Fullscreen media preview";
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
      zIndex: ZOOM_BTN_ZINDEX,
      padding: "0",
    });
    btn.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
        const target = lightboxState.zoomBtnTarget;
        hideZoomTriggerButton();
        if (target && target.isConnected) openImageLightboxFor(target);
      },
      true,
    );
    document.body.appendChild(btn);
    lightboxState.zoomBtn = btn;
    return btn;
  }

  function openImageLightboxFor(targetEl) {
    if (!state.isActivePage || !state.buttons.imageLightbox) return false;
    if (isNativeMediaViewerActive(targetEl)) return false;
    const isImg = targetEl && targetEl.tagName === "IMG" && isEligiblePostImage(targetEl);
    const isVid = targetEl && targetEl.tagName === "VIDEO" && isEligiblePostVideo(targetEl);
    if (!isImg && !isVid) return false;
    clearLightboxHoverTimer();
    clearLightboxExitTimer();
    hideZoomTriggerButton();
    if (typeof hideVideoSeekBar === "function") hideVideoSeekBar();
    const { items, activeIdx } = collectPostMedia(targetEl);
    if (!items.length) return false;
    const backdrop = ensureLightboxDom();
    if (!backdrop) return false;
    lightboxState.items = items;
    lightboxState.index = activeIdx;
    lightboxState.open = true;
    lightboxState.openedAt = performance.now();
    backdrop.style.display = "flex";
    renderLightboxSlide();
    return true;
  }

  function findTopEligibleMediaAt(x, y, rawTarget) {
    if (rawTarget && rawTarget.tagName === "IMG" && isEligiblePostImage(rawTarget)) {
      return isOccludedByUpperLayer(x, y, rawTarget) ? null : rawTarget;
    }
    if (rawTarget && rawTarget.tagName === "VIDEO" && isEligiblePostVideo(rawTarget)) {
      return isOccludedByUpperLayer(x, y, rawTarget) ? null : rawTarget;
    }
    if (typeof document.elementsFromPoint !== "function") return null;
    const stack = document.elementsFromPoint(x, y);
    for (let i = 0; i < stack.length; i++) {
      const el = stack[i];
      if (!el || el === document.body || el === document.documentElement) break;
      if (el.id === "ffe-img-zoom-btn") continue;
      if (el.tagName === "IMG" && isEligiblePostImage(el)) {
        return isOccludedByUpperLayer(x, y, el) ? null : el;
      }
      if (el.tagName === "VIDEO" && isEligiblePostVideo(el)) {
        return isOccludedByUpperLayer(x, y, el) ? null : el;
      }
      // 遇到上層彈窗／選單／聊天室／通知／實色面板，立即停止向下穿透
      if (el.closest && el.closest(UPPER_LAYER_SELECTOR)) {
        return null;
      }
      const cs = window.getComputedStyle(el);
      if (cs.pointerEvents !== "none" && isOpaqueBackgroundColor(cs.backgroundColor)) {
        return null;
      }
    }
    return null;
  }

  function handleImageLightboxPointerMove(e) {
    if (!state.isActivePage || !state.buttons.imageLightbox || lightboxState.open) return;
    if (isNativeMediaViewerActive(e.target) || isSettingsOrDrawerBlocking() || state.scrolling || performance.now() - state.scrollT < 250) {
      clearLightboxHoverTimer();
      hideZoomTriggerButton();
      return;
    }
    const mode = state.settings.imageLightboxMode ? state.settings.imageLightboxMode : "hover";
    const x = e.clientX;
    const y = e.clientY;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    lightboxState.lastPointerX = x;
    lightboxState.lastPointerY = y;

    if (lightboxState.zoomBtn && (e.target === lightboxState.zoomBtn || lightboxState.zoomBtn.contains(e.target))) {
      return;
    }

    const mediaEl = findTopEligibleMediaAt(x, y, e.target);
    if (!mediaEl) {
      clearLightboxHoverTimer();
      hideZoomTriggerButton();
      return;
    }

    const mediaKey = mediaEl.tagName === "IMG" ? `img:${getImageSourceUrl(mediaEl)}` : (mediaEl.currentSrc ? `vid:${mediaEl.currentSrc}` : "");
    if (mediaKey && mediaKey === lightboxState.lastClosedKey && performance.now() - lightboxState.lastClosedAt < 700) {
      return;
    }

    if (mode === "button") {
      const btn = ensureZoomTriggerButton();
      if (btn) {
        const r = mediaEl.getBoundingClientRect();
        btn.style.left = `${Math.round(Math.max(6, r.right - 36))}px`;
        btn.style.top = `${Math.round(Math.max(6, r.top + 6))}px`;
        btn.style.display = "flex";
        lightboxState.zoomBtnTarget = mediaEl;
      }
      return;
    }

    hideZoomTriggerButton();
    if (mode === "shift" && !e.shiftKey) {
      clearLightboxHoverTimer();
      return;
    }

    // 嚴格自「游標停止不動」起算（移動 > 3px 即重置計時器）
    if (
      lightboxState.hoverCandidate === mediaEl &&
      lightboxState.hoverTimer &&
      Math.hypot(x - lightboxState.stillAnchorX, y - lightboxState.stillAnchorY) <= 3
    ) {
      return;
    }

    const delayMs = mode === "shift" ? 150 : clampLightboxDelay(state.settings.imageLightboxDelay);
    clearLightboxHoverTimer();
    lightboxState.hoverCandidate = mediaEl;
    lightboxState.stillAnchorX = x;
    lightboxState.stillAnchorY = y;
    lightboxState.hoverTimer = setTimeout(() => {
      lightboxState.hoverTimer = 0;
      const cand = lightboxState.hoverCandidate;
      lightboxState.hoverCandidate = null;
      if (!cand || !cand.isConnected || state.scrolling || lightboxState.open || isSettingsOrDrawerBlocking()) return;
      if (!state.buttons.imageLightbox) return;
      const r = cand.getBoundingClientRect();
      const px = lightboxState.lastPointerX;
      const py = lightboxState.lastPointerY;
      if (px < r.left || px > r.right || py < r.top || py > r.bottom) return;
      if (isOccludedByUpperLayer(px, py, cand)) return;
      openImageLightboxFor(cand);
    }, delayMs);
  }

  function handleImageLightboxScroll() {
    if (!lightboxState.open) {
      clearLightboxHoverTimer();
      hideZoomTriggerButton();
    }
  }

  function handleImageLightboxKeydown(e) {
    if (!lightboxState.open) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      closeImageLightbox(false);
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      stepLightboxSlide(-1);
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      stepLightboxSlide(1);
      return;
    }
    if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      zoomLightboxBy(1.2);
      return;
    }
    if (e.key === "-" || e.key === "_") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      zoomLightboxBy(1 / 1.2);
      return;
    }
    if (e.key === "0") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      resetLightboxView();
      return;
    }
    if (e.key === "r" || e.key === "R") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      lightboxState.rotation = (lightboxState.rotation + 90) % 360;
      applyLightboxTransform();
    }
  }

  function teardownImageLightbox() {
    closeImageLightbox(false);
    hideZoomTriggerButton();
    if (lightboxState.backdrop && lightboxState.backdrop.isConnected) {
      lightboxState.backdrop.remove();
    }
    if (lightboxState.zoomBtn && lightboxState.zoomBtn.isConnected) {
      lightboxState.zoomBtn.remove();
    }
    lightboxState.backdrop = null;
    lightboxState.stageEl = null;
    lightboxState.imgEl = null;
    lightboxState.counterEl = null;
    lightboxState.scaleEl = null;
    lightboxState.hdBadgeEl = null;
    lightboxState.seekBadgeEl = null;
    lightboxState.vidControlsEl = null;
    lightboxState.vidVolLabelEl = null;
    lightboxState.vidSpeedLabelEl = null;
    lightboxState.vidLoopBtn = null;
    lightboxState.photoAutoBtn = null;
    lightboxState.bottomNavEl = null;
    lightboxState.prevBtn = null;
    lightboxState.nextBtn = null;
    lightboxState.rotateBtn = null;
    lightboxState.resetBtn = null;
    lightboxState.pipBtn = null;
    lightboxState.openLinkBtn = null;
    lightboxState.zoomBtn = null;
    lightboxState.zoomBtnTarget = null;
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

    for (const root of candidates) {
      if (!root || !root.isConnected) continue;
      // 跳過極小或純空容器（避免誤標載入骨架）
      if (root.childElementCount === 0 && !(root.textContent || "").trim()) continue;
      const reason = matchExtraContentFilter(root, keywords);
      if (reason) {
        root.setAttribute("data-ffe-filtered", "1");
        root.setAttribute("data-ffe-filter-reason", reason);
        if (typeof silenceBlockedVideosIn === "function") silenceBlockedVideosIn(root);
        hiddenCount++;
      } else if (root.hasAttribute("data-ffe-filter-reason")) {
        root.removeAttribute("data-ffe-filtered");
        root.removeAttribute("data-ffe-filter-reason");
      }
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

function isHomeFeedPath() {
  const p = window.location.pathname;
  return p === "/" || p === "" || p === "/home.php";
}

function setupPreventRefresh() {
  if (preventRefreshBound) return;
  preventRefreshBound = true;

  // 覆寫 document.hidden / visibilityState 防止 FB 定時器輪詢閒置後強制 reload
  try {
    if (nativeHiddenDesc && nativeHiddenDesc.configurable) {
      Object.defineProperty(document, "hidden", {
        configurable: true,
        get() {
          if (state.buttons.preventRefresh && isHomeFeedPath()) return false;
          return nativeHiddenDesc.get ? nativeHiddenDesc.get.call(document) : false;
        },
      });
    }
    if (nativeVisStateDesc && nativeVisStateDesc.configurable) {
      Object.defineProperty(document, "visibilityState", {
        configurable: true,
        get() {
          if (state.buttons.preventRefresh && isHomeFeedPath()) return "visible";
          return nativeVisStateDesc.get ? nativeVisStateDesc.get.call(document) : "visible";
        },
      });
    }
  } catch {}

  const blockVisibility = (e) => {
    if (!state.buttons.preventRefresh || !isHomeFeedPath()) return;
    e.stopImmediatePropagation();
    if (state.initialized) {
      onVisibility();
    }
  };
  // 提前至 window 捕獲階段攔截，比 document 更早阻斷 FB 監聽器
  window.addEventListener("visibilitychange", blockVisibility, true);
  window.addEventListener("webkitvisibilitychange", blockVisibility, true);
  document.addEventListener("visibilitychange", blockVisibility, true);
  document.addEventListener("webkitvisibilitychange", blockVisibility, true);

  const blockWindowFocusBlur = (e) => {
    if (e.target !== window) return;
    if (e.type === "blur" && typeof handleWindowBlurStop === "function") {
      handleWindowBlurStop();
    }
    if (!state.buttons.preventRefresh || !isHomeFeedPath()) return;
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
      if (!btn.isConnected || isHiddenOrInert(btn) || isNavigationLinkElement(btn)) continue;
      if (path && isBackgroundFeedElement(btn)) continue;
      const txt = (btn.textContent || "").trim();
      if (!txt || txt.length > 24 || !triggerRe.test(txt)) continue;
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

  /* === MODULE: src/modules/feed_engine.js === */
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
    const list = document.querySelectorAll(SCAN_WITH_VIDEO);
    for (let i = 0; i < list.length; i++) handleScanHit(list[i]);
  }
  function drainRoots() {
    if (state.fullSeedPending) {
      state.fullSeedPending = false;
      pendingRoots.clear();
      seedInteractives();
      return;
    }
    let n = 0;
    for (const root of pendingRoots) {
      pendingRoots.delete(root);
      registerRoot(root);
      if (++n >= CONFIG.DRAIN_CHUNK) break;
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
    for (const v of resources.videos) {
      if (!v.isConnected) resources.videos.delete(v);
    }
    trimSet(expandedPostKeys, CONFIG.MAX_EXPANDED_KEYS);
    trimSet(postRoots, CONFIG.MAX_POST_ROOTS);
  }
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
      if (typeof silenceVideoElement === "function") silenceVideoElement(v, true);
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
    resources.videos.add(v);
    if (resources.videos.size > CONFIG.MAX_VIDEO_CACHE) {
      for (const item of resources.videos) {
        if (!item.isConnected) resources.videos.delete(item);
      }
    }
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
    if (document.body) {
      const list = document.querySelectorAll("video");
      for (let i = 0; i < list.length; i++) {
        if (list[i].isConnected) {
          resources.videos.add(list[i]);
          applyVolumeTo(list[i]);
        }
      }
    }
    for (const v of resources.videos) {
      if (v.isConnected) applyVolumeTo(v);
      else resources.videos.delete(v);
    }
  }
  function handleVideoPlay(e) {
    if (!state.isActivePage) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    if (state.buttons.volume && !guardingVolume.has(v)) {
      adoptVideo(v);
    }
  }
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
      if (root) expandedRoots.add(root);
    }
    safeClick(el);
    return true;
  }
  function collectSeeMoreCandidates() {
    const out = new Set();
    if (resources.observers.interactive) {
      for (const el of visibleSeeMore) {
        if (el && el.isConnected) out.add(el);
      }
    }
    const queried = cachedQuery("seeMore", CONFIG.SEE_MORE_SELECTOR);
    for (let i = 0; i < queried.length; i++) {
      if (queried[i].isConnected) out.add(queried[i]);
    }
    // 語義保底掃描：避免 FB 微調混淆 class 導致漏抓「查看更多」
    const semantic = document.querySelectorAll(
      '[data-ad-rendering-role="story_message"] [role="button"], div[role="article"] [dir="auto"] [role="button"]',
    );
    for (let i = 0; i < semantic.length; i++) {
      if (semantic[i].isConnected) out.add(semantic[i]);
    }
    return out;
  }
  function expandNextPost() {
    const list = collectSeeMoreCandidates();
    const hasActiveDialog = getActiveFbDialogs().length > 0;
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
  function executeLike(button, id, t) {
    if (!button.isConnected || !state.isActivePage) return;
    recentlyClicked.add(button);
    safeClick(button);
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
  function hideNextAd() {
    // 方案 A：由 applyExtraContentFilters() 以 0ms CSS 直接隱藏贊助文與推薦貼文並消音殘留影片，不再模擬點擊 X 按鈕
    return applyExtraContentFilters() > 0;
  }
  function runCycle() {
    if (!state.isActivePage || isDocumentTrulyHidden()) return;
    const t = performance.now();
    if (state.buttons.adHide || state.buttons.hideSuggested) {
      state.adPrimed = true;
      if (hideNextAd()) state.lastAdHideAt = t;
    }
    if (state.buttons.autoLikePost) likeNextPost(t);
    pump(true);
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
  function pump(force) {
    if (!state.isActivePage || isDocumentTrulyHidden()) return;
    const t = performance.now();
    if (!force && t - state.lastPumpTime < CONFIG.PUMP_MIN_INTERVAL_MS) return;
    state.lastPumpTime = t;
    if (state.fullSeedPending || pendingRoots.size) drainRoots();
    const hasActiveDialog = getActiveFbDialogs().length > 0;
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
    if (state.buttons.sanitizeLinks && document.body && (force || (!hasActiveDialog && t - state.lastSanitizeTime >= 3000))) {
      state.lastSanitizeTime = t;
      sanitizeLinksInRoot(document.body);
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
    const pageSmoothCSS = CONFIG.PAGE_SMOOTH_ENABLED ? ":root{scroll-behavior:smooth}" : "";
    const containerMaxWidth =
      ".xornbnt.x1t2pt76.xylbxtu.x1q0g3np.xozqiw3.x1cy8zhl.x1qughib.xeuugli.xs83m0k.x1iyjqo2.x1r8uery.x1n2onr6.x78zum5.x1ja2u2z.x9f619," +
      ".x1t2pt76.x78zum5.xs83m0k.x1iyjqo2.x1r8uery.xeuugli.x193iq5w.xdt5ytf.x1ja2u2z.x1n2onr6.x9f619{max-width:100%}";
    const flexContainer =
      ".x6o7n8i.x1unhpq9.x1hc1fzr>div>div,.x1xwk8fm.x193iq5w{display:flex;flex-wrap:wrap;gap:var(--column-gap);justify-content:flex-start;align-content:flex-start;overflow-anchor:auto}";
    const flexItem = `${CONFIG.FLEX_ITEM_SELECTOR}{width:calc((100% - (var(--column-gap)*(var(--column-count) - 1)))/var(--column-count));max-height:var(--max-post-height);overflow-y:auto;overflow-x:hidden;overflow-anchor:auto;scrollbar-width:thin;scrollbar-color:#1877f2 rgba(120,130,150,.25)}`;
    const hideElements =
      ".x1daaz14.x1t2pt76,.xwib8y2.x1y1aw1k.xwya9rg,.xq1tmr.xvue9z>.x1yztbdb,footer{display:none}";
    return root + pageSmoothCSS + sidebarCSS + containerMaxWidth + flexContainer + flexItem + hideElements;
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
        subtitle: "v2.9.0 控制中心｜所有設定即時生效並自動儲存",
        closeTitle: "關閉設定視窗",
        lightboxModeLabel: "圖片／影片幻燈片觸發方式",
        lightboxModeDesc: "自游標完全靜止起算觸發（可於影片媒體抽屜微調 400~1200ms）；點擊圖外或按 ESC 關閉",
        optHover: "游標靜止自動展開（預設 600ms，抽屜可調）",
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
              { key: "hoverPlayVideo", label: "動態牆影片懸浮播放（僅限影片畫面區塊）", desc: "Feed 動態牆影片與內嵌 Reels/Watch 預設不自動播放，滑鼠移入影片畫面時有聲播放、移開暫停" },
              { key: "videoHotkeys", label: "影片進度與倍速快捷鍵", desc: "播放影片時按 ←/→ 快退/快進 5 秒、[/] 即時調整倍速（自動避開輸入框）" },
              { key: "videoSeekBar", label: "影片／Reels 底部可點擊進度條", desc: "於播放或懸浮中的影片底部顯示可點擊／拖曳進度條與時間預覽（點擊不觸發暫停）" },
              { key: "imageLightbox", label: "貼文圖片／影片懸浮全畫面幻燈片", desc: "游標靜止自動展開無裁切全畫面預覽（支援圖影混合、快進退漸進加速、連播自動退場、原圖靜默預載與頂部 PiP）" },
              { key: "lightboxAutoExit", label: "幻燈片圖外靜止 600ms 自動退出（預設關閉）", desc: "開啟後游標停留在媒體外空白處靜止 600ms 會自動退出（附 1200ms 展開防閃退保護）；關閉時僅點擊圖外或按 ESC 退出" },
              { key: "reelPauseOnEnd", label: "所有影片播完自動暫停（取消循環）", desc: "動態牆影片、Reels 與 Watch 播放至結尾時自動暫停，避免重複循環洗腦" },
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
              { key: "adHide", label: "隱藏動態牆「贊助文」（0ms 即時隱藏）", desc: "自動偵測贊助貼文（含拆字混淆標籤）並直接隱藏，無需模擬點擊 X" },
              { key: "hideSuggested", label: "隱藏動態牆「推薦貼文」（為你推薦／追蹤／加入）", desc: "獨立過濾系統推薦的非追蹤來源貼文，與贊助文開關互不干擾" },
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
      subtitle: "v2.9.0 Control Center | Changes apply immediately and auto-save",
      closeTitle: "Close settings",
      lightboxModeLabel: "Media Lightbox Trigger Mode",
      lightboxModeDesc: "Triggers after pointer rests still (400-1200ms adjustable in Media drawer); click outside or press ESC to close",
      optHover: "Still-hover auto-open (Default 600ms)",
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
            { key: "hoverPlayVideo", label: "Feed video hover-to-play (video frame only)", desc: "Prevents Feed & embedded Reels/Watch autoplay; plays with sound on video frame hover and pauses on leave" },
            { key: "videoHotkeys", label: "Video seek & speed hotkeys", desc: "Press ←/→ to seek 5s, [/] to adjust speed (ignores text inputs)" },
            { key: "videoSeekBar", label: "Clickable bottom seek bar for Videos & Reels", desc: "Shows a clickable & draggable progress bar with time preview at the bottom of playing/hovered videos" },
            { key: "imageLightbox", label: "Post image & video hover fullscreen lightbox", desc: "Still-hover uncropped preview for images & videos with full toolbar, auto-advance, HD preload & top PiP" },
            { key: "lightboxAutoExit", label: "Auto-exit lightbox after 600ms hover outside media (Default Off)", desc: "When enabled, resting pointer on blank backdrop exits after 600ms (with 1200ms open grace period); off requires click or ESC" },
            { key: "reelPauseOnEnd", label: "Pause all videos at end instead of looping", desc: "Automatically pauses Feed videos, Reels & Watch when reaching the end" },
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
            { key: "adHide", label: "Hide Sponsored posts (instant 0ms CSS filter)", desc: "Detects Sponsored ads (including split-span obfuscation) and hides immediately" },
            { key: "hideSuggested", label: "Hide Suggested posts (Suggested for you / Follow / Join)", desc: "Independently filters algorithmic suggested posts apart from Sponsored ads" },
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
    } else if (key === "hoverPlayVideo") {
      syncHoverPlayVideos();
      const btn = document.getElementById("ffe-btn-hover-play");
      if (btn) updateButtonStyle(btn, state.buttons.hoverPlayVideo);
      updateCategoryDots();
    } else if (key === "videoHotkeys") {
      const btn = document.getElementById("ffe-btn-hotkeys");
      if (btn) updateButtonStyle(btn, state.buttons.videoHotkeys);
      updateCategoryDots();
    } else if (key === "videoSeekBar") {
      if (typeof syncVideoSeekBar === "function") syncVideoSeekBar();
    } else if (key === "imageLightbox") {
      const btn = document.getElementById("ffe-btn-lightbox");
      if (btn) updateButtonStyle(btn, state.buttons.imageLightbox);
      if (!state.buttons.imageLightbox && typeof teardownImageLightbox === "function") teardownImageLightbox();
      updateNumericLabels();
      updateCategoryDots();
    } else if (key === "reelPauseOnEnd") {
      const btn = document.getElementById("ffe-btn-reel-pause");
      if (btn) updateButtonStyle(btn, state.buttons.reelPauseOnEnd);
      const list = document.querySelectorAll("video");
      for (let i = 0; i < list.length; i++) applyReelLoopPolicyTo(list[i]);
      updateCategoryDots();
    } else if (key === "removeLoginWall") {
      if (state.buttons.removeLoginWall) applyLoginWallRemoval();
    } else if (key === "sanitizeLinks") {
      if (state.buttons.sanitizeLinks && document.body) sanitizeLinksInRoot(document.body);
    } else if (key === "adHide" || key === "hideSuggested") {
      const btn = document.getElementById(key === "adHide" ? "ffe-btn-ad-hide" : "ffe-btn-hide-suggested");
      if (btn) updateButtonStyle(btn, state.buttons[key]);
      updateCategoryDots();
      applyExtraContentFilters();
    } else if (key === "hideMetaAI" || key === "hidePYMK" || key === "keywordFilter") {
      applyExtraContentFilters();
    }
  }

  function resetAdvancedSettings() {
    const defaults = {
      expandVirtualBuffer: true,
      hoverPlayVideo: false,
      videoHotkeys: true,
      videoSeekBar: true,
      imageLightbox: true,
      lightboxAutoExit: false,
      reelPauseOnEnd: false,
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
    state.settings.imageLightboxDelay = 600;
    GM_setValue("imageLightboxDelay", 600);
    state.settings.lightboxVideoLoop = false;
    GM_setValue("lightboxVideoLoop", false);
    state.settings.lightboxPhotoAutoSec = 0;
    GM_setValue("lightboxPhotoAutoSec", 0);
    state.settings.keywordBlacklist = "";
    GM_setValue("keywordBlacklist", "");

    applyCleanerCSS();
    if (!state.buttons.reelsTitleHide) clearAllReelPlayingStates();
    if (typeof syncVideoSeekBar === "function") syncVideoSeekBar();
    if (typeof closeImageLightbox === "function") closeImageLightbox();
    applyExtraContentFilters();
    if (state.buttons.sanitizeLinks && document.body) sanitizeLinksInRoot(document.body);
    syncSettingsModalValues();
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
      if (typeof clearLightboxHoverTimer === "function") clearLightboxHoverTimer();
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
      const d = typeof clampLightboxDelay === "function" ? clampLightboxDelay(state.settings.imageLightboxDelay) : 600;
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
      media: state.buttons.volume || state.buttons.speed || state.buttons.imageLightbox || state.buttons.hoverPlayVideo || state.buttons.videoHotkeys || state.buttons.reelPauseOnEnd,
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
  function createControlPanel() {
    if (!state.isActivePage || !document.body) return;
    if (state.panelCreated && resources.panel?.isConnected) return;
    if (resources.panel && !resources.panel.isConnected) {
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
      syncSettingsModalValues();
      syncCycleTimer(false);
      pump(true);
    }, "隱藏贊助文（0ms 直接過濾）/ Hide Sponsored posts (instant CSS)", "ffe-btn-ad-hide");
    const hideSuggestedBtn = createIconButton("🧭", "hideSuggested", () => {
      seedInteractives();
      applyExtraContentFilters();
      syncSettingsModalValues();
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

    const hoverPlayBtn = createIconButton(
      "▶️",
      "hoverPlayVideo",
      () => {
        syncHoverPlayVideos();
        syncSettingsModalValues();
      },
      "動態牆影片懸浮播放（僅限影片畫面區塊，含 Feed 內 Reels/Watch 有聲播放）/ Feed hover-to-play video",
      "ffe-btn-hover-play",
    );

    const adjustLightboxDelay = (delta) => {
      const next = typeof clampLightboxDelay === "function"
        ? clampLightboxDelay((state.settings.imageLightboxDelay || 600) + delta)
        : 600;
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
        if (!state.buttons.imageLightbox && typeof teardownImageLightbox === "function") {
          teardownImageLightbox();
        }
        updateNumericLabels();
        syncSettingsModalValues();
      },
      "貼文圖片／影片懸浮全畫面幻燈片（游標靜止起算，圖外靜止自動退出，頂部整合子母畫面 PiP）/ Media hover fullscreen lightbox",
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
      () => {
        syncSettingsModalValues();
      },
      "影片快捷鍵（←/→ 快退快進 5 秒、[/] 調整倍速、P 子母畫面、F 全螢幕）/ Video hotkeys (←/→ 5s, [/] speed, P PiP, F fullscreen)",
      "ffe-btn-hotkeys",
    );

    const reelPauseBtn = createIconButton(
      "🔁",
      "reelPauseOnEnd",
      () => {
        const list = document.querySelectorAll("video");
        for (let i = 0; i < list.length; i++) applyReelLoopPolicyTo(list[i]);
        syncSettingsModalValues();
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
      createDrawerCell([hoverPlayBtn]),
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

    // 僅在使用者真實點擊工具列與抽屜外部區域時才收合抽屜（徹底忽略腳本自動點擊與非人類事件）
    const handleOutsideDrawerPointer = (e) => {
      if (!resources.activeDrawer || suppressDrawerAutoClose) return;
      if (e && e.isTrusted === false) return;
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      const target = e.target;
      if (path.includes(panel) || (target && panel.contains(target))) return;
      const activeEl = resources.drawerContainers?.[resources.activeDrawer];
      if (activeEl && (path.includes(activeEl) || (target && activeEl.contains(target)))) return;
      closeAllDrawers();
    };
    registerEventListener(document, "pointerdown", handleOutsideDrawerPointer, { capture: true, passive: true });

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

  function onMutations(mutations) {
    if (window.location.href !== state.lastHref) {
      handleNavigation();
      return;
    }
    if (!state.isActivePage || isDocumentTrulyHidden()) return;
    for (let i = 0; i < mutations.length; i++) {
      const added = mutations[i].addedNodes;
      for (let j = 0; j < added.length; j++) {
        const node = added[j];
        if (node.nodeType !== 1) continue;
        if (node.tagName === "VIDEO") {
          adoptVideo(node);
          continue;
        }
        pendingRoots.add(node);
      }
    }
    if (pendingRoots.size > CONFIG.MAX_PENDING_ROOTS) {
      pendingRoots.clear();
      state.fullSeedPending = true;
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
    resources.observers.dom?.disconnect?.();
    resources.observers.dom = null;
    resources.observers.interactive?.disconnect?.();
    resources.observers.interactive = null;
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
    state.lastAdHideAt = -1e9;
    invalidateRects();
    if (resources.styleTag) resources.styleTag.disabled = true;
    if (typeof teardownVideoSeekBar === "function") teardownVideoSeekBar();
    if (typeof teardownImageLightbox === "function") teardownImageLightbox();
    setPanelVisibility(false);
    invalidateCache();
  }
  let navPumpTimer = 0;
  function isOverlayPostRoute(path) {
    return /^\/(?:[^/]+\/(?:posts|videos)|groups\/[^/]+\/permalink|permalink\.php|photo)\b/i.test(path || "");
  }
  function handleNavigation() {
    if (!document.body) return;
    const href = window.location.href;
    if (href === state.lastHref) return;
    state.lastHref = href;
    // 路由切換或由影片頁返回動態牆時，強制全域停播所有非 PiP 影片並清空手動鎖定
    if (typeof pauseAllVideos === "function") pauseAllVideos(null, true);
    if (typeof hideVideoSeekBar === "function") hideVideoSeekBar();
    if (typeof closeImageLightbox === "function") closeImageLightbox();
    const path = window.location.pathname;
    const pathChanged = path !== state.lastPath;
    state.lastPath = path;
    const wasActive = state.isActivePage;
    state.isActivePage = isAllowedPage();
    invalidateCache();
    state.pendingLike = null;
    state.scrolling = false;
    state.adPrimed = false;
    state.lastAdHideAt = -1e9;
    if (navPumpTimer) {
      clearTimeout(navPumpTimer);
      navPumpTimer = 0;
    }
    if (state.isActivePage) {
      if (!wasActive) setupObservers();
      createControlPanel();
      setPanelVisibility(true);
      const isModalNav = wasActive && pathChanged && isOverlayPostRoute(path) && !!document.querySelector('[role="feed"]');
      if (!isModalNav) {
        invalidateRects();
        applyMultiColumnCSS();
        applyCleanerCSS();
        clearAllReelPlayingStates();
        applyLoginWallRemoval();
        if (!wasActive || pathChanged) state.fullSeedPending = true;
        if (!wasActive) refreshVideoList();
      }
      syncCycleTimer(false);
      // 讓出主執行緒，避免在 Facebook history.pushState 堆疊內同步重掃卡死貼文燈箱渲染
      navPumpTimer = setTimeout(() => {
        navPumpTimer = 0;
        if (state.isActivePage && !isDocumentTrulyHidden()) {
          pump(!isModalNav);
        }
      }, isModalNav ? 180 : 80);
    } else if (wasActive) {
      teardownActivePage();
    }
  }
  function onVisibility() {
    if (isDocumentTrulyHidden()) {
      if (typeof pauseAllVideos === "function") pauseAllVideos(null, true);
      if (typeof closeImageLightbox === "function") closeImageLightbox();
      return;
    }
    if (window.location.href !== state.lastHref) {
      handleNavigation();
      return;
    }
    pump(true);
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
    resources.likeBtn = null;
    resources.expandBtn = null;
    state.panelCreated = false;
    state.isActivePage = false;
    state.lastHref = "";
    state.lastPath = "";
    userUnlikedIds.clear();
    autoClickedLikeIds.clear();
    expandedPostKeys.clear();
    expandedRoots = new WeakSet();
    resources.videos.clear();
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
      refreshVideoList();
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
    registerEventListener(window, "scroll", handleHoverVideoScroll, { passive: true, capture: true });
    registerEventListener(window, "scroll", handleImageLightboxScroll, { passive: true, capture: true });
    if (HAS_SCROLL_END) {
      registerEventListener(window, "scrollend", markScrollEnd, { passive: true, capture: true });
      registerEventListener(window, "scrollend", handleHoverVideoScroll, { passive: true, capture: true });
    }
    registerEventListener(document, "mouseover", handleMouseOver, { passive: true });
    registerEventListener(document, "pointerdown", markUserInteracted, { passive: true, capture: true });
    registerEventListener(document, "pointermove", handleHoverVideoPointerMove, { passive: true });
    registerEventListener(document, "pointermove", handleSeekBarPointerMove, { passive: true });
    registerEventListener(document, "pointermove", handleImageLightboxPointerMove, { passive: true });
    registerEventListener(document.documentElement, "mouseleave", handleDocumentMouseLeave, { passive: true });
    registerEventListener(window, "blur", handleWindowBlurStop, { passive: true });
    registerEventListener(document, "click", onClick, { passive: true });
    registerEventListener(document, "click", handleHoverVideoClick, { passive: true });
    registerEventListener(document, "click", handleLinkClickSanitize, { capture: true });
    registerEventListener(document, "mouseover", handleLinkClickSanitize, { passive: true, capture: true });
    registerEventListener(document, "mousedown", handleLinkClickSanitize, { passive: true, capture: true });
    registerEventListener(document, "focusin", handleLinkClickSanitize, { passive: true, capture: true });
    registerEventListener(document, "keydown", handleCommentSortHotkey);
    registerEventListener(window, "keydown", handleImageLightboxKeydown, { capture: true });
    registerEventListener(window, "keydown", handleMediaHotkeys, { capture: true });
    registerEventListener(window, "keydown", handleGlobalStopKeydown, { capture: true });
    registerEventListener(document, "play", handleVideoPlay, { passive: true, capture: true });
    registerEventListener(document, "playing", handleVideoPlay, { passive: true, capture: true });
    registerEventListener(document, "loadedmetadata", handleVideoPlay, { passive: true, capture: true });
    registerEventListener(document, "volumechange", handleVideoPlay, { passive: true, capture: true });
    registerEventListener(document, "play", handleMediaPlayEvent, { passive: true, capture: true });
    registerEventListener(document, "playing", handleMediaRateGuard, { passive: true, capture: true });
    registerEventListener(document, "loadedmetadata", handleMediaRateGuard, { passive: true, capture: true });
    registerEventListener(document, "ratechange", handleMediaRateGuard, { passive: true, capture: true });
    registerEventListener(document, "play", handleHoverVideoPlay, { capture: true });
    registerEventListener(document, "play", handleReelVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "timeupdate", handleReelTimeUpdateForPause, { passive: true, capture: true });
    registerEventListener(document, "ended", handleReelEndedForPause, { passive: true, capture: true });
    registerEventListener(document, "pause", handleReelVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "ended", handleVideoEndedForPause, { passive: true, capture: true });
    registerEventListener(document, "ended", handleReelVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "play", handleSeekBarVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "playing", handleSeekBarVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "timeupdate", handleSeekBarVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "pause", handleSeekBarVideoEvent, { passive: true, capture: true });
    registerEventListener(document, "ended", handleSeekBarVideoEvent, { passive: true, capture: true });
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
