// ==UserScript==
// @name               [DEV 本機測試] FB Omni Enhancer (Local Loader)
// @namespace          https://github.com/koeissr/fb-feed-enhancer-dev
// @version            0.1.0-dev
// @description        本機開發測試載入器：直接透過 file:// 即時載入 d:\Projects\FBOmniEnhancer\fb-omni-enhancer.user.js，修改後執行 node scripts/build.mjs 並重整 Facebook 即可生效，無須上傳發布。
// @author             koeissr
// @icon               https://www.google.com/s2/favicons?sz=64&domain=facebook.com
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
// @require            file:///D:/Projects/FBOmniEnhancer/fb-omni-enhancer.user.js
// ==/UserScript==

(function () {
  "use strict";
  console.info(
    "[FB Omni Enhancer DEV] 已透過本機 @require 載入：file:///D:/Projects/FBOmniEnhancer/fb-omni-enhancer.user.js"
  );
})();
