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
