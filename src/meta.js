// ==UserScript==
// @name               Facebook All-in-One Cleaner & Enhancer | Ad-Free, Multi-Column, All Comments & Reels
// @name:en            Facebook All-in-One Cleaner & Enhancer | Ad-Free, Multi-Column, All Comments & Reels
// @name:zh-CN         Facebook 全能净化与多栏增强器｜去广告・全部评论・防自动刷新・Reels 净化・去登录墙
// @name:zh            Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-Hant       Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-HK         Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @name:zh-TW         Facebook 全能淨化與多欄增強器｜去廣告・所有留言・防自動重整・Reels 淨化・去登入牆
// @namespace          https://github.com/koeissr/fb-feed-enhancer
// @version            3.2.3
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
// @homepageURL        https://github.com/koeissr/fb-feed-enhancer
// @supportURL         https://github.com/koeissr/fb-feed-enhancer/issues
// @downloadURL        https://raw.githubusercontent.com/koeissr/fb-feed-enhancer/main/fb-feed-enhancer.user.js
// @updateURL          https://raw.githubusercontent.com/koeissr/fb-feed-enhancer/main/fb-feed-enhancer.user.js
// ==/UserScript==
