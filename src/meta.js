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
