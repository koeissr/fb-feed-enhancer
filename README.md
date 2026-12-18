<p align="center">
  <img src="assets/brand-logo.png" alt="FB Feed Enhancer Logo" width="84" height="84" />
</p>

# Facebook 全能淨化與多欄增強器 / Facebook All-in-One Cleaner & Enhancer

**[繁體中文](#繁體中文) | [English](#english)**

---

<a id="繁體中文"></a>
## 繁體中文

**1 支腳本通吃 10+ 項電腦版 Facebook 旗艦升級（v3.2.4）**——專為 `www.facebook.com` / `web.facebook.com` 打造，100% 開源無混淆、純本機執行（一鍵下載僅直連 Facebook 官方媒體伺服器 `fbcdn.net`／`facebook.com`，絕不經由第三方下載站、零個資外傳）：

多欄排版防回捲、**滑鼠懸停秒進官方高畫質媒體檢視頁＋置中操控列＋一鍵下載高清圖影／Reels**、**Photo／Video／Reel 右側留言欄一體掌控**、防切分頁自動重整、預設切換所有／最新留言、完整影音強化（底部可點擊進度條／倍速／PiP／快捷鍵／Reels 防重播與隱藏標題）、介面深度淨化、訪客去登入牆、外連與追蹤碼淨化、廣告／Meta AI／關鍵字黑名單，搭配清爽的 **右上角點擊展開選單**與**雙語進階設定中心**。

> 本專案改編自 [Dxzy](https://greasyfork.org/scripts/535843) 的 **Facebook Worker's Wisdom DX**（MIT License），針對 2026 年新版 Facebook 介面進行全面重構、體驗升級與多項實戰功能整合。

### 一鍵安裝

1. 先於瀏覽器安裝 [Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)。
2. 任選以下來源一鍵安裝（支援自動更新）：
   - 👉 **[GitHub Raw 一鍵安裝](https://raw.githubusercontent.com/koeissr/fb-feed-enhancer/main/fb-feed-enhancer.user.js)**
   - 👉 **[Greasy Fork 腳本頁](https://greasyfork.org/zh-TW/scripts/606416)**

### 先前版本實機畫面預覽

以下截圖保留供功能參考，尚未更新為 v3.2.4 的右上角選單。

| 先前版本動態牆預覽（舊抽屜） | 媒體檢視頂部操控列 ＋ 縮放／輪播／一鍵下載 |
| :---: | :---: |
| ![四欄動態牆與抽屜](https://raw.githubusercontent.com/koeissr/fb-feed-enhancer/main/assets/preview-multicolumn-drawer.jpg) | ![媒體檢視頂部操控列](https://raw.githubusercontent.com/koeissr/fb-feed-enhancer/main/assets/preview-media-lightbox.jpg) |

<details>
<summary>點擊展開：雙語 ⚙️ 進階設定控制中心截圖</summary>

![雙語進階設定中心](https://raw.githubusercontent.com/koeissr/fb-feed-enhancer/main/assets/preview-settings-modal.jpg)

</details>

### v3.2.4 全新旗艦亮點

- **滑鼠懸停秒開官方高畫質媒體頁**：游標停在動態牆貼文、貼文留言窗或右側留言串的圖片／影片上 0.8 秒（可調 0.4～1.2 秒，也支援 `Shift+懸停` 或點擊右上角 `🔍`），直接進入 Facebook 官方高畫質檢視頁，天然擁有 **100% 原始最高畫質、正確相簿順序與右側留言互動**。
- **置中跟隨操控列 ＋ 單／雙擊極簡手勢**：
  - 頂部操控列與中央下方 `‹/›` 翻頁列自動對準舞台正中央，右側留言欄開合時同步平滑跟隨。
  - **多圖／多影音貼文**：顯示頁碼（`2 / 8`），單擊畫面啟動／暫停 **2 秒／5 秒自動輪播**（就算滾輪放大看細節也不卡住，圖影混合無縫連播，最後一張顯示滿設定的 2 秒或 5 秒後返回動態牆）；雙擊畫面快速返回上一頁；支援滾輪無段縮放、拖曳平移與 90° 旋轉。
  - **單圖／單影／Reel 極簡模式**：自動隱藏多餘輪播按鈕與提示，單擊畫面直接退回上一頁。
  - **3 秒半透明中央操作提示**：進階設定可自由開關（取消勾選後 0 秒延遲直接進入輪播倒數）。
- **一鍵下載高清原圖、影片與 Reels**：頂部點擊 `⬇️ 下載` 即可存檔原圖、一般影片與 Reels（私人社團亦適用，自動過濾純音軌避免黑畫面）。
- **Photo／Video／Reel 右側留言欄一體掌控**：單一開關統管三種檢視頁——開啟時連 Reels 都自動幫你展開右側留言；關閉時三種頁面一律收起右側留言欄，專心看圖看片。

### 右上角 LOGO 選單與媒體工具列

「LOGO＋增強器文字 ▾」膠囊按鈕位於 Facebook 右上角四個帳號圖示左側，視窗寬度 1100px 以下收回圓形 LOGO。點擊後向下展開，在同一面板切換分類；點擊外部或按 Escape 收合。官方導覽列尚未出現時暫置右上角，之後重新掛載。

首次安裝或升級到本版會出現一次性入口提示，提供「開啟選單／知道了」。開啟選單或關閉提示後保存已讀狀態，重新整理與切頁不再提示；背景分頁、媒體檢視及其他可見對話框存在時延後顯示。

影片媒體分類已移除。頂部媒體工具列集中管理音量、倍速、快捷鍵、全域播完暫停及懸停開啟；觸發模式與 400～1200ms 延遲統一在進階設定調整。全域播完暫停與檢視器循環為不同開關。

| 分類／入口 | 功能 |
| :---: | :--- |
| **🗂️ 版面排版** | `📐` 側欄收縮、`🗂️` 多欄佈局（`−`/`+` 與即時欄數）、`↕️` 高度控制（`vh` 即時顯示） |
| **⚡ 互動淨化** | `🔒` 防切分頁自動重整、`📋` 所有／最新留言切換（`Insert` / `Ctrl+Insert`）、`📖` 貼文自動展開、`💬` 安全版展開留言、`🚫` 隱藏贊助文、`🧭` 隱藏推薦貼文、`❤️`/`👍` 游標與自動點讚、`🎯` 感應範圍 |
| **⚙️ 進階設定** | 開啟雙語進階設定中心（虛擬捲動緩衝區、底部可點擊進度條、Photo／Video／Reel 右側留言展開開關、中央 3 秒提示膠囊開關、Reels 隱藏標題、介面淨化細項、訪客去登入牆、外連淨化、留言排序偏好、媒體觸發模式、Meta AI／PYMK／關鍵字黑名單、一鍵重置） |

### 隱私與權限透明承諾
- **純本機運作、絕不經由第三方網站**：僅於你點擊「⬇️ 下載」時透過 `GM_download` / `GM_xmlhttpRequest` 直連 Facebook 官方網域（`fbcdn.net`、`facebook.com`）下載檔案，零個資外傳、不碰剪貼簿。

### 開發與建置（零外部相依）
```bash
# 從 src/ 30 個模組編譯產出根目錄單檔 fb-feed-enhancer.user.js
node scripts/build.mjs
```

---

<a id="english"></a>
## English

An all-in-one desktop **Facebook Cleaner & Feed Enhancer** userscript (**v3.2.4**) for `www.facebook.com` & `web.facebook.com` (Tampermonkey / Violentmonkey). 100% open-source, unminified, and **local-only** — one-click media downloads connect strictly to official Facebook servers (`fbcdn.net` / `facebook.com`) with zero third-party relays or tracking. Fully compatible with both **English and Chinese Facebook UIs**.

> Based on **Facebook Worker's Wisdom DX** by [Dxzy](https://greasyfork.org/scripts/535843) (MIT License), extensively refactored and expanded for the 2026 Facebook desktop interface.

### One-Click Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/) in your browser.
2. Click below to install with automatic updates enabled:
   - 👉 **[Install via GitHub Raw](https://raw.githubusercontent.com/koeissr/fb-feed-enhancer/main/fb-feed-enhancer.user.js)**
   - 👉 **[Install via Greasy Fork](https://greasyfork.org/en/scripts/606416)**

### What's New in v3.2.4 & Key Features

- A logo-and-label capsule to the left of Facebook's top-right account icons, collapsing to a circular logo at 1100px or below. A one-time introduction is dismissed permanently after opening the menu or acknowledging it. Click to open a dropdown, switch categories within one panel, and access advanced settings. Click outside or press Escape to close.
- Media controls are consolidated in the viewer toolbar. Hover mode and delay are configured in advanced settings.
- Build syntax validation completed. Browser verification was omitted at the user's request.


- **🎞️ Hover-to-Open Native High-Res Media Viewer + Floating Toolbar**: Rest your pointer over any photo or video (in the feed, comment dialogs, or media comment sidebars) for 0.8s (adjustable 400–1200ms, or switch to `Shift+Hover` / `🔍` button) to jump straight into Facebook's native full-resolution viewer with a centered floating toolbar and bottom `‹/›` switcher:
  - **Multi-Media Albums**: Page counter (`2 / 8`), single-click to toggle **2s / 5s auto-slideshow** (continues smoothly even while zoomed in, exits after the last slide has remained visible for the selected 2s or 5s), double-click to exit, smooth scroll-wheel zoom, drag-pan, 90° rotation, volume/speed/loop/PiP controls, and an optional 3s centered hint overlay.
  - **Single Photo / Video / Reel**: Clean single-click-to-exit mode with zero clutter.
- **⬇️ One-Click Photo, Video & Reels Downloader**: Save full-resolution photos, videos, and Reels directly from Facebook (works on private groups too, automatically skipping audio-only tracks).
- **💬 Unified Photo / Video / Reel Right Comments Sidebar Toggle**: Keep comments open everywhere (including auto-expanding Reels comments) or hide the right comments sidebar across all three media views for distraction-free viewing.
- **🗂️ Multi-Column Layout + Scrollback Buffer**: Customizable column count, max card height (`vh`), and expanded virtualization buffer to mitigate blank scrollback.
- **🔒 Prevent Auto-Refresh on Tab Switch**: Stops Facebook from reloading your home feed when returning to the tab (without affecting manual F5).
- **📋 All / Newest Comments + Hotkeys**: Automatically selects **All comments** or **Newest**; press `Insert` to trigger preferred sort or `Ctrl+Insert` to toggle.
- **🎬 Complete Media Suite**: Clickable/draggable bottom seek bar with time preview, unified playback speed (`0.5x–3.0x`), auto-unmute volume sync, Picture-in-Picture (`P`, `ESC` exits PiP first), hotkeys (`←`/`→` 5s, `[`/`]`, `F`), pause-on-end, and Reels title auto-hide.
- **🧹 Deep UI Cleaner, Guest Login-Wall Bypass & Link Sanitizer**: Hide Right Rail, Marketplace tab, left footer, Stories/Reels shelves, Sponsored/Suggested posts, Meta AI cards, PYMK, and custom keyword blacklist; bypass guest login walls; unwrap `l.facebook.com` / `l.messenger.com` redirects and strip `fbclid`/`utm_*` tracking parameters.

### Build (Zero Dependencies)
```bash
node scripts/build.mjs
```

### License

MIT License — see [LICENSE](LICENSE).
