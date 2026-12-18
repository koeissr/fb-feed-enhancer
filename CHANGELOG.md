# Changelog

## v3.5.0 (2026-12-18)

### Added
- 中英文首次快速上手、照片／影片／Reel 情境教學、操作指南與手動重播。
- 依單件／多件媒體、可用切頁按鈕、開關與延遲顯示實際支援操作，分別記錄完成與略過狀態。
- 舊版相容更新檔，保留已發布腳本名稱與 namespace，提供與主檔相同的功能程式碼。

### Changed
- 正式命名為 FB Omni Enhancer／Facebook 全能增強器，GitHub 倉庫更名為 fb-omni-enhancer。
- 主安裝與更新網址改為新倉庫 fb-omni-enhancer.user.js；相容檔更新網址改為新倉庫 fb-feed-enhancer.user.js。
- README 整理初學者操作技巧、中英文手勢表、教學入口與舊版升級方式。
- 獨立教學取代舊品牌及媒體入場提示，保留既有右上選單與媒體工具列。

### Fixed
- 補齊分類、功能說明與提示的英文，優先依 Facebook 頁面語言切換。
- 教學不再將 Reel 說明為支援滾輪切頁，亦不將影片說明為支援圖片縮放。

本版完成本地語言、教學狀態、品牌、升級相容與建置語法檢查；依使用者指示未做瀏覽器實站查驗。

## v3.2.4 (2026-12-18)

### Added
- 一次性入口提示，提供「開啟選單／知道了」，明確操作後保存已讀狀態，重新整理與切頁不重複提示。
- 背景分頁、媒體檢視及其他可見對話框存在時延後顯示引導。

### Changed
- 右上角入口改為「LOGO＋增強器文字 ▾」膠囊按鈕，加深邊框並標示展開狀態。
- 視窗寬度 1100px 以下收回圓形 LOGO，保留完整可存取名稱。

本版完成建置語法解析，依使用者指示未執行瀏覽器查驗。

## v3.2.3 (2026-12-18)

### Added
- 右上角圓形 LOGO 選單，置於 Facebook 帳號控制圖示左側，使用內嵌圖片。
- 點擊向下展開，同一面板切換「版面排版／互動淨化」，底部提供進階設定入口，支援外部點擊與 Escape 收合。

### Changed
- 移除左下角影片媒體分類與橫向抽屜，將全域音量、倍速、影片快捷鍵、播完暫停及懸停開啟開關整併至媒體檢視頂部工具列。
- 媒體觸發模式與全域懸停延遲統一由進階設定調整。
- 官方導覽列重建後重新掛載 LOGO，窄螢幕採用限制在視窗內的面板。

### Fixed
- 修正多圖貼文角標包含所在縮圖時總數多算一張的問題。
- 末張沿用設定的 2 秒／5 秒停留後退出，更新文件中舊有額外 3 秒退場說明。

本版完成建置語法解析，依使用者指示未執行瀏覽器查驗。

## v3.1.0 (2026-12-18)

### Added
- **Photo／Video 工具列新增 `🗨️` 留言側邊欄開關鈕**：一鍵展開／收合右側留言欄，並與 Reel 模式原生留言側邊欄狀態雙向共享對齊；移除進階設定中舊有「Photo／Video／Reel 預設自動展開右側留言串」選項。
- **Photo／Video 物件外滾輪換頁**：滑鼠位於圖片／影片物件外（自動排除右側留言側邊欄）操作滾輪即可觸發上一頁／下一頁。
- **Video／Reel 工具列新增影片本體播放／暫停／重播按鈕**：支援續播與播畢暫停後一鍵歸零重播（自動解除防循環結尾鎖定），並即時同步播放狀態。
- **懸浮 `🗨️` 留言鈕開關貼文對話窗（800ms）**：懸浮貼文留言按鈕 800ms 自動開啟貼文對話窗，移至對話窗外區域 800ms 自動關閉；進階設定可開關，預設啟用。
- **懸浮「分享」按鈕複製最短乾淨連結（800ms）**：自動抓取並去除追蹤參數與雜訊後複製最短貼文超連結並顯示成功提示；進階設定可開關，預設不啟用。

### Changed
- **相簿自動輪播結尾立即退出**：固定以該貼文最後一頁作為退出點（偵測頁尾與循環回繞，杜絕由第 3 張進入時回頭重播第 1、2 頁），並取消原 3 秒延遲退出。
- **抽取全域統一「游標自動點讚」模組（`src/modules/auto_like.js`）**：於 Capture 階段全域阻斷按讚鈕 hover 傳入 Facebook Reaction 選單，統一覆蓋動態牆、貼文對話窗與 Photo／Video／Reel 右側留言串，修復純文字「讚」按鈕無法自動點讚與父層 `aria-label` 誤殺問題。

### Fixed
- **修復貼文對話窗開啟時滑鼠穿透下層 Feed 圖影**：當動態牆上方開啟貼文對話窗時，對話窗外下方之 Feed 圖片／影片懸浮一律攔截，不再穿透觸發進入 Photo／Video／Reel 頁面。

## v3.0.2 (2026-12-18)

### Fixed
- **徹底消除點擊圖片／影片進入官方媒體頁（`/photo`、`/videos/`、`/reel/`）時卡頓**：
  - `src/main.js` 的 `handleNavigation()` 同步階段移除 `findPrimaryNativeVideo()`、`pauseAllVideos()`、`syncNativeMediaViewerToolbar()` 與 `applyLoginWallRemoval()`，改以 `requestAnimationFrame` 搭配 `navPumpTimer` 讓出主執行緒，避免在 Facebook `history.pushState` 堆疊內觸發強制同步重排。
  - `src/modules/media_viewer_enhancer.js` 為 `findPrimaryNativePhoto()`／`findPrimaryNativeVideo()` 加入 **80ms 短週期快取**，優先限縮掃描媒體檢視容器並先以 `img.complete && img.naturalWidth >= 180`（零重排屬性）快速過濾頭像與小圖示。
  - `src/modules/media_playback.js` 新增 `hideNativeMediaViewerImmediate()` 即時隱藏工具列，並將 `revealToolbarAtMediaCenter()` 輪詢改採漸進退避（`120ms → 180ms → 260ms`，上限 20 次）。
- **徹底消除點擊留言鈕開啟貼文對話窗（`[role="dialog"]`）時卡頓**：
  - `src/main.js` 的 `onMutations()` 過濾本腳本自家 UI 與裝飾標籤、加入 3 層祖先去重、`scheduleViewerLayout()` 節流 `200ms`；`MAX_PENDING_ROOTS` 放寬至 `600`，超限時改收斂為 active dialog 或 `[role="main"]`，杜絕反覆觸發全頁 `document.body` 重掃。
  - `src/modules/feed_observer.js` 的 `drainRoots()` 導入 **8ms 單幀時間切片預算**與 `3000ms` 全頁掃描冷卻門禁。
  - `src/core/dom_utils.js` 為 `getActiveFbDialogs()` 導入 **150ms 幀級快取**，消除單次 `pump()` 重複呼叫 `getComputedStyle()` 與 `getBoundingClientRect()`。
  - `src/modules/feed_actions.js` 於對話窗開啟時將 `collectSeeMoreCandidates()` 限縮於對話窗內、媒體頁直接跳過 `expandNextPost()`，全頁語義保底改走 `1200ms` 快取；`src/modules/comments_control.js` 的 `switchToAllComments()` 改為先做純文字長度與正則快篩，跳過 99%+ 無關按鈕之 DOM 查詢。
- **消除背景廣告過濾強制重排風暴與高頻滑鼠事件掉幀**：
  - `src/core/dom_utils.js` 的 `adInfo()`／`suggestedInfo()` 對已穩定之非廣告貼文動態延長快取 TTL 至 **15 秒**（原 700ms），並於 `hasVisibleSponsoredLabel()` 對具備有機時間連結之貼文跳過遞迴 `getComputedStyle()`；`src/modules/content_filter.js` 改採先讀後寫批次屬性更新，消除 Layout Thrashing。
  - `src/modules/media_hover.js` 與 `src/modules/media_seekbar.js` 之 `pointermove` 加入 **50ms 節流**（拖曳除外），並於 `src/main.js` 移除連結淨化之高頻 `mouseover` 捕獲監聽（保留 `click`、`mousedown`、`focusin` 與增量掃描）。
  - `src/modules/scroll_recovery.js` 的 `installVirtualBufferHook()` 改為僅於開啟多欄模式時擴大 Facebook `IntersectionObserver` 緩衝區，避免單欄瀏覽承受 3 倍 DOM 膨脹。

## v3.0.1 (2026-12-17)

### Fixed
- **修復單圖社團貼文誤判為多圖輪播模式**：`media_viewer_enhancer.js` 的 `findNativeNavButton()` 改為遍歷並嚴格排除底層動態牆 `[role="feed"]`、右側欄、隱藏／惰性節點與本腳本 UI，避免誤抓背景「下一個」鈕；`isSingleMediaView()` 同步加入 `albumTotalKnown && albumTotal <= 1` 守衛。
- **修復動態牆未播放影片首次 Hover 僅就地起播、未進入官方頁**：`triggerOpenNativeMedia()` 補上 340ms 導航覆檢，若第一次點擊僅啟動動態牆就地播放且游標仍停於影片上，自動補發第二次點擊（優先取新渲染之影片連結）直接切入官方 `/videos/` 或 `/reel/` 檢視頁，並排除巢狀留言區連結避免誤跳。
- **徹底消除退出媒體頁返回動態牆時「閃電重進」**：
  - 新增 `armPostExitCooldown()` 退場保護：退回動態牆後啟動 **1.4 秒防閃進冷卻**，且須明確移動游標超過 24px 才重新啟用懸浮觸發。
  - 新增 **450ms 殘留點擊吞噬護盾**（`swallowClicksUntil`）：解決單一圖片／影片／Reel 單擊即退時，習慣性雙擊之第 2 擊穿透打中底層動態牆貼文導致 Facebook 原生秒開回來的問題。

## v3.0.0 (2026-12-17)

### Changed
- **媒體檢視架構全面重構（路線 B：廢除自建幻燈片，全面改用 Facebook 官方媒體頁＋頂部操控列）**：
  - 廢除 `src/modules/image_lightbox.js`，重構為 `src/modules/media_viewer_enhancer.js`。滑鼠游標靜止於動態牆貼文、貼文觀看留言對話窗（`[role="dialog"]`）或官方媒體頁右側留言串之圖片／影片（含無 `<a>` 連結之單一 Reel 貼文外層互動容器）預設 **800ms**（抽屜可調 400–1200ms，亦支援 `Shift+Hover` 與右上角 `🔍` 按鈕模式）時，自動進入官方 `/photo`、`/videos/`、`/reel/` 檢視頁，天然保留 100% 官方最高原圖畫質、原生相簿順序與右側留言串。
  - **官方媒體頁頂部操控列與中央下方 `‹/›` 導覽列**：
    - 採用「左側黑色舞台幾何中軸鎖定＋主媒體兩幀座標穩定門檻」，等圖片／影片就緒後才定點顯示，並於右側留言欄開合或視窗縮放時同步平滑跟隨居中（`recenterViewerChrome`）。
    - **多圖／多影音模式**：顯示頁碼計數（`2 / 8`）、`▶️ 播放 / ⏸️ 暫停`、`⏱️ 2秒 ↔ 5秒`、圖片滾輪無段縮放／拖曳／旋轉／重置、影片音量／倍速／循環單次／PiP。進入時一律預設暫停；**媒體內單擊**切換自動輪播（圖影混合無縫連播，不論是否滾輪放大圖片皆照常往下輪播不卡住，末頁延長 3 秒自動退出不循環）；**媒體內雙擊**（避開影片底部 54px 控制列）關閉返回；進場與切換輪播時於媒體正中央顯示 **80% 透明毛玻璃大字體膠囊提示 3 秒**（可於進階設定開關，關閉後不顯示且不占用倒數秒數）。
    - **單圖／單影／Reel 簡潔模式**：自動隱藏頁碼與輪播按鈕且不顯示輪播提示，**媒體內單擊直接退出返回上一頁**。
    - 進入官方 `/videos/` 與 `/reel/` 頁自動起播，並於音量啟用時同步觸發原生取消靜音鈕（含 320ms 延遲補檢）避免靜音回彈。
- **下架「動態牆影片懸浮播放（`hoverPlayVideo`）」並精簡進階設定**：
  - 移除與懸浮檢視衝突的 `hover_video.js` 動態牆懸浮播放與 `window.blur` 誤停播邏輯，保留並重構為純底層防護模組 `src/modules/video_guard.js`（廣告／隱藏貼文消音、單一播放互斥、捲動出視口停播、PiP 優先保護）。
  - 移除進階設定彈窗中與左下角抽屜重複的 6 個開關（`adHide`、`hideSuggested`、`hoverPlayVideo`、`videoHotkeys`、`imageLightbox`、`reelPauseOnEnd`）與 `lightboxAutoExit`，改為單一控制點架構。
- **權限宣告與多語系說明誠實對齊**：
  - 為支援一鍵下載，新增 `@grant GM_download`、`@grant GM_xmlhttpRequest`、`@connect fbcdn.net`、`@connect facebook.com`，並將所有語系 `@description*` 改為明確揭露「僅於一鍵下載時直連 `fbcdn.net`／`facebook.com`，零第三方外傳」。

### Added
- **頂部工具列一鍵下載圖片與影片／Reels（`D2`）**：
  - 圖片模式一鍵下載當前官方頁最高解析原圖。
  - 影片／Reels 模式採四層解析管線（直連 `src` → `<video>` React Fiber 樹直讀 → 頁面 `<script>` JSON → 同源 SSR HTML 與 Performance 備援），並內建 `efg=` Base64 音軌過濾與 DASH XML `video/*` 視訊軌提取，杜絕黑畫面純音軌假影片，支援私人社團與 SPA 切頁。
- **Photo／Video／Reel 一體化右側留言欄展開開關（`reelsAutoOpenComments`，預設開啟）**：
  - 開啟時，三種媒體檢視頁皆展開右側留言欄（`/reel/` 自動點擊展開，搭配 400ms 重試最多 8 次與四重已展開防呆避免第 2 則誤收合）；關閉時，Photo／Video／Reel 一律以非破壞式隱藏右側留言欄，並讓工具列與舞台自動置中。
- **Photo／Video／Reel 中央 3 秒提示膠囊開關（`mediaCenterToast`，預設開啟）**：
  - 於進階設定提供獨立開關；取消勾選後不再顯示中央大字提示膠囊，輪播倒數直接 0ms 啟動不占用獨占秒數。

### Fixed
- **修復官方媒體頁右側欄自動按讚失效與心情選單彈出**：`feed_engine.js` 補齊新版無 `.x5ve5x3` 緊湊讚按鈕之語意辨識，並擴大 `dismissReactionDock` 涵蓋向上 4 層父容器立即消弭心情選單。
- **修復 PiP 子母畫面穿透與 `ESC` 衝突**：PiP 播放期間嚴格暫停下層 Hover 觸發；調整全域 `keydown` 註冊順序，使 PiP 下按 `ESC` 優先退出 PiP 且不破壞母畫面輪播與縮放狀態。
- **修復跨模組衝突與全案原碼淨化（8 項衝突＋重複掃描＋死碼清零）**：
  - 修復全域「所有影片播完暫停（`reelPauseOnEnd`）」與官方媒體頁「🔁 循環／▶️ 輪播」互搶導致影片卡在結尾或循環失效問題。
  - 修復 `←`/`→` 影片快進退快捷鍵在官方 `/photo` 頁誤抓背景動態牆影片劫持原生切圖問題。
  - 修復 Reels 標題自動隱藏 CSS 因 `pointer-events:none` 導致懸停永不恢復，以及 `/reel/` 展開留言時誤隱藏右側留言文字問題。
  - 修復多欄模式 `footer{display:none}` 架空 `cleanLeftFooter` 設定、修復 `hideSuggested` 按鈕漏接 `syncCycleTimer`、修復面板重建抽屜與事件累積；消除 `runCycle()` 與 `processAllVideos()` 重複迴圈，並清零全部 v2.x 死函式、死設定與幽靈符號。

## v2.9.0 (2026-12-16)

### Added
- **幻燈片影片播放模式・上方全功能操控列（`src/modules/image_lightbox.js`）**：
  - 整合 `⏪ -5s` / `⏩ +5s`（支援按住不放三段漸進加速，上限每秒 6 次 = `30 秒/秒`，即時顯示累計跳轉秒數）、音量 `🔊 −/+`、倍速 `⏩ −/+`（與左側媒體抽屜雙向同步）、`⛶ 全螢幕` 與 `🖼️ 子母畫面`。
  - 新增 **影片循環／連播退場鈕（`🔁 循環` ↔ `⏭️ 連播`）**：開啟時循環重播（幻燈片內豁免全域防循環搶暫停）；關閉時播完自動切換下一項（圖或影），若無下一項則自動退出幻燈片。
- **幻燈片照片模式・自動播放與下一張原圖靜默預載**：
  - 新增 **單一按鈕三段循環自動播放（`⏸️ 手動` → `⏱️ 2秒` → `⏱️ 5秒`）**：時間到自動切換下一項，末項結束自動退出；滾輪放大檢視細節（`scale > 1.05`）時自動暫停倒數，重置後恢復。
  - 新增 **下一張照片靜默原圖預載**：顯示第 `i` 項時背景預先抓取並快取 `i+1`、`i+2` 符合同源條件的縮圖原圖，切至下一張直接 0ms 秒開清晰大圖。
- **圖外靜止自動退出開關（`lightboxAutoExit`，預設關閉）**：
  - 於雙語進階設定彈窗新增獨立開關，解決多欄左右邊欄展開後游標原本就落在圖外、手微動即誤閃退問題；開啟時亦附帶 `1200ms` 展開保護期。

## v2.8.1 (2026-12-16)

### Fixed
- **修復真實 Facebook `/photo.php` 頁面原圖升級未命中問題**：
  - 實測 Facebook `/photo.php` 真實 SSR HTML 無 `og:image`，且 JSON 鍵順序為 `{"uri":"...","width":1448,"height":1086}`；全面重寫 `extractHighResImageFromHtml()` 支援 `<link rel="preload" ... CometPhotoRootContentQuery>`、任意鍵順序 JSON 物件掃描與 `prefetch_uris_v2` 備援，並補上 `Accept: text/html` 標頭與 `pageWindow.fetch` 調用。

## v2.8.0 (2026-12-16)

### Added
- **留言附圖與小縮圖「同源按需高解析原圖升級」（`src/modules/image_lightbox.js`）**：
  - 優先解析 `img.srcset` 最大尺寸；當幻燈片展開後偵測到圖片寬度小於 `720px`（如留言串附圖縮圖）且具同源 `/photo` 連結時，背景發起 1 次嚴格同源 `facebook.com` 請求（零第三方外連、零模擬點擊、帶 `fbid` 200 筆記憶體快取與 8 秒逾時保護），解析高解析原圖並預載完成後無縫替換，頂部列顯示 `HD` 徽章。
  - 放行留言串內較大附圖進入幻燈片自動升級原圖（持續排除頭像、貼圖與小圖示）。

## v2.7.3 (2026-12-16)

### Fixed
- **修復點擊進入 Facebook 原生 Photo／Reels／Watch 檢視模式時仍疊加觸發懸浮幻燈片問題**：
  - 於 `src/modules/image_lightbox.js` 新增 `isNativeMediaViewerActive()` 雙重守衛（路由偵測 `/photo`、`/photos`、`/reel`、`/reels`、`/watch`、`/*/videos` 與原生檢視器容器 `[data-pagelet*="MediaViewer"]`、`[data-pagelet*="PhotoViewer"]`、`[data-pagelet*="Reel"]`），進入原生媒體檢視模式後自動停用懸浮幻燈片疊加觸發。

## v2.7.2 (2026-12-16)

### Fixed
- **徹底修復從貼文牆點擊「觀看留言」開啟貼文燈箱／專頁時嚴重卡頓（5～10 秒）之效能瓶頸**：
  - `src/main.js` (`handleNavigation`)：將 `history.pushState` 導航後重掃改為非同步讓出主執行緒（`setTimeout`），且開啟貼文／社團燈箱路由（`/permalink/`、`/posts/`、`/photo/`）時禁止重掃背景首頁數百篇貼文，讓 Facebook React 秒開燈箱與留言。
  - `src/modules/feed_engine.js` (`pump` / `handleMouseOver`)：移除滑鼠移動無條件呼叫 `pump(false)` 之高頻空轉；對全頁過濾／登入牆／外連補掃加上獨立長週期節流（`1200ms` / `3000ms`），且開啟貼文燈箱時凍結背景首頁全頁掃描。
  - `src/modules/ui_cleaner.js` (`markStoriesReelsBlocks`)：移除全頁掃描數千個 `span[dir="auto"]`，限定僅掃 `h3, h4`。
  - `src/modules/scroll_recovery.js`：將虛擬化緩衝區調回效能平衡值 `1800px`，避免 4 欄長時瀏覽累積數萬 DOM 節點拖垮點擊反應。

## v2.7.1 (2026-12-16)

### Fixed
- **徹底消除多欄排版下隱藏廣告／推薦／黑名單貼文後殘留的空欄位**：
  - 於 `src/modules/content_filter.js` (`resolveFilterCardRoot`) 優先將 `data-ffe-filtered="1"` 升格標記至外層多欄 Flex Item（搭配 `querySelectorAll("[aria-posinset]").length <= 1` 單貼文防誤殺守衛），維持純 CSS 非破壞式隱藏（零 React DOM 崩潰風險），後方貼文自動往前遞補不再留白。

## v2.7.0 (2026-12-16)

### Changed
- **媒體幻燈片全面升級（圖影混合、游標靜止 600ms 進出、中央下方半透明切換）**：
  - 進入延遲預設改為 `600ms` 且嚴格自「游標完全靜止不動」起算（移動 $>3\text{px}$ 即重置計時）；幻燈片模式下於媒體與控制列外空白區靜止 `600ms` 自動退出。
  - 懸停動態牆影片併入幻燈片模式：採原地 Portal-Move 原 `<video>` 節點（含佔位殼），零黑屏、零 MSE 斷流，並可與同貼文照片混合左右切換。
  - 左右切換按鈕移至畫面中央下方半透明膠囊列（`#ffe-lightbox-bottom-nav`），縮短滑鼠移動距離。
  - 整合至 `🎬 影片媒體` 抽屜：新增 `🎞️` 媒體幻燈片開關與 `−`/`+` 靜止時間微調（`400ms~1200ms`），並將一鍵子母畫面（`🖼️ PiP`）移入幻燈片頂部工具列（仍保留 `P` 鍵快捷切換）。
- **設定彈窗更名對齊**：中文標題更名為 `⚙️ Facebook 全能淨化與多欄增強器 — 進階設定`。

### Fixed
- **修復上層圖層穿透誤觸下層圖片／影片**：實作 `isOccludedByUpperLayer()`，當開啟聊天室、通知、下拉選單、腳本進階設定彈窗、抽屜或任何實色上層面板時，嚴格中止向下穿透觸發。
- **強化多欄防回捲遺失舊貼文（空白區）**：將虛擬化緩衝區由 `2200px` 擴大至 `4800px`，同步偵測頂部空白虛擬化 Spacer，並以 1px 無感真實位移回彈強制喚醒原生 `IntersectionObserver` 重新掛載舊貼文。

## v2.6.0 (2026-12-16)

### Added
- **貼文圖片懸浮全畫面幻燈片預覽（`src/modules/image_lightbox.js`）**：
  - 滑鼠懸停貼文附圖自動展開全畫面無裁切預覽（大於視口滿版適配、小於滿版時維持 1:1 原始解析度不硬拉模糊），完全零外部網路請求。
  - 支援滑鼠滾輪縮放（`0.5x~5.0x`，鎖定背景動態牆不捲動）、放大狀態按住拖曳平移、雙擊重置、頂部淺色控制膠囊（`2 / 4` 計數、縮放 `%`、`⟲ 旋轉 90°`、`1:1` 重置、`🔗 原相片頁`、`✕` 關閉）。
  - 自動收集同則貼文內所有有效附圖支援左右箭頭與 `←`/`→` 切換（嚴格過濾頭像、留言區小圖、Emoji 與被過濾廣告貼文）；點擊照片外空白區或按 `ESC` 立即返回貼文牆。
  - 提供 4 種防誤觸觸發模式於雙語進階設定彈窗切換：`懸停 400ms 自動展開（預設）`、`懸停 700ms`、`按住 Shift + 懸停`、`僅點擊右上角 🔍 鈕`。

### Fixed
- **跨模組防衝突隔離**：
  - `dom_utils.js` 之 `getActiveFbDialogs()` 與 `isPostSeeMore()` 明確排除 `#ffe-image-lightbox`、`#ffe-img-zoom-btn` 與 `data-ffe-ui`，避免被誤判為 FB 原生貼文燈箱。
  - `main.js` 將 `handleImageLightboxKeydown` 註冊於 `handleMediaHotkeys` 與 `handleGlobalStopKeydown` 之前，幻燈片開啟時獨佔 `ESC`／`←`／`→` 快捷鍵且自動隱藏底部影片進度條。

## v2.5.1 (2026-12-16)

### Fixed
- **修復 Greasy Fork Webhook 同步因英文 `@name` 達 101 字元（超過 100 字元硬上限）被拒問題**：
  - 將英文 `@name` / `@name:en` 精簡為 84 字元（`Facebook All-in-One Cleaner & Enhancer | Ad-Free, Multi-Column, All Comments & Reels`），確保各語系 `@name*` 皆 $\le 100$ 字元、各語系 `@description*` 皆 $\le 500$ 字元。

## v2.5.0 (2026-12-16)

### Added
- **影片／Reels 底部可點擊與拖曳進度條（`videoSeekBar`）**：
  - 於播放中或滑鼠懸浮的可見影片底部動態顯示單一共用輕量進度條（`#ffe-video-seekbar`），支援點擊跳轉、按住拖曳與即時 `mm:ss / mm:ss` 時間氣泡預覽。
  - 全程攔截指標與點擊事件冒泡，跳轉時間軸時不觸發 Facebook 原生暫停或開啟貼文；自動排除已屏蔽廣告影片、PiP 影片、橫向小卡與燈箱後方背景影片。
  - 於雙語進階設定彈窗新增獨立開關（預設開啟）並納入一鍵重置與路由切換／頁離清理生命週期。

### Changed
- **修復 Tampermonkey v5.x 重啟後標題跳回簡體問題（保留繁／簡雙語並補齊回退）**：
  - 於 `src/meta.js` 補齊 `@name:zh`、`@name:zh-Hant`、`@name:zh-HK` 與對應 `@description:*` 繁體回退標籤，並將 `@name:zh-CN`／`@description:zh-CN` 調整至 `@name:zh-TW` 之前，徹底避免冷啟動前綴模糊匹配被簡體覆蓋。
- **全面重構多語系標題與簡介（方案 A 分層收束定稿）**：
  - 標題以 `Facebook` 開頭直擊核心痛點（去廣告、所有留言、防自動重整、Reels 淨化、去登入牆），簡介明確傳達零聯網權限與 8+ 項整合功能。
- **強化外連與站內網址淨化（`link_sanitizer.js`）**：
  - 補齊 `l.messenger.com` 跳轉解包；採站內／站外差異化追蹤碼清單（站外保留 `?h=`/`?ref=`/`?acontext=` 避免破壞外部站點功能，同時額外移除 `utm_*`、`gclid`、`igshid`；站內清除 `__xts__*`、`comment_tracking`、`refsrc`、`c[*]`）。
  - 清理時移除 `onmouseover`／`onclick` 防止 Facebook 改回跳轉網址，並於 `mouseover`、`mousedown`、`focusin`、`click` 捕獲階段即時淨化，讓右鍵複製連結亦直接取得乾淨網址。
- **同步無文字判定選擇器防誤判微調（`config.js`）**：
  - `TIME_LINK_SELECTOR` 由 AND 放寬為 `a[aria-describedby][target="_blank"],a[aria-labelledby][target="_blank"]`（OR 條件）；`STORY_MSG_SELECTOR` 補上 `[data-ad-comet-preview="message"]` 與 `[data-ad-preview="message"]` 備援。

## v2.3.3 (2026-12-13)

### Fixed
- **徹底根除隨機秒數卡頓、需動滑鼠才續播、Reels 浮字爆音三大元兇**：
  - `hover_video.js` (`handleHoverVideoClick`)：補上 `if (e && e.isTrusted === false) return;`，徹底免疫背景 `safeClick`（自動查看更多／展開留言／點讚）合成點擊誤觸全域停播。
  - `hover_video.js` (`handleHoverVideoScroll` / `pauseOutOfViewportVideos`)：僅響應主視窗或實際包含當前懸浮影片的容器捲動，並移除無條件清空 `activeHoverVideo` 邏輯，僅在影片真正滑出視口時才暫停。
  - `feed_engine.js` (`trySeeMore`)：於 `/reel/` 頁面與 `[data-pagelet*="Reel"]` 容器內禁止自動點擊「查看更多」，徹底避免撐開 Reels 底部長篇文案與引發爆音。
  - `main.js` (`onMutations`)：移除多餘的 `dialog` 變動輪詢停播干擾，改由路由切換統一清理。
- **首頁「Reel 橫向推薦小卡」（無原生靜音鈕）**：依決策採穩健選項 A，不硬改 `video.muted = false`，維持零播放器凍死風險。

## v2.3.2 (2026-12-13)

### Fixed
- **徹底修復影片播放約 10 秒自動卡頓暫停與 Reels 文字突然浮出問題**：
  - 移除 `main.js` 對任意 `[role="dialog"]` 增刪觸發全域停播的過寬判定，改為僅於 `getActiveFbDialogs()` 真實貼文燈箱開關邊界轉移時介入，徹底忽略 Shopee 商品卡、通知氣泡、Messenger 浮窗等小浮層。
  - 強化 `hover_video.js` 單一播放互斥門禁：僅當新起播影片為視口內實際可見影片時才暫停其他影片，杜絕背景預載 `<video>` 反殺主影片。
- **強化動態牆 Feed 內 Reels / Watch 有聲懸浮播放**：擴充 `NATIVE_UNMUTE_RE` 涵蓋完整繁／簡／英取消靜音文案，並於起播後 `220ms` 延遲補檢延後渲染的原生取消靜音鈕；首次未點擊頁面即 hover 時於工具列旁顯示一次性莫蘭迪膠囊解鎖提示（點擊頁面或 5 秒自動消失）。

### Changed
- **路線 A 子母畫面（PiP）範圍鎖定與快捷鍵升級**：
  - 一鍵 PiP 改為不適用純首頁動態牆，僅於進入貼文、Reels、Watch 或開啟貼文燈箱後生效。
  - 支援 `P` 鍵切換子母畫面、`ESC` 鍵於主視窗聚焦時優先退回母畫面（不關閉燈箱、不暫停影片），並新增 `F` 鍵主視窗一鍵全螢幕。

## v2.3.1 (2026-12-13)

### Fixed
- **徹底消音並禁播已屏蔽廣告／過濾貼文之殘留影片**：隱藏廣告、內容過濾或限動短片區塊時同步消音、停播並標記殘留 `<video>`，於 `play` 捕獲階段與懸浮目標過濾雙重攔截，避免滑鼠移過空白區塊時發聲。
- **懸浮播放改採「影片畫面矩形區塊」精準幾何命中**：棄用向上爬 5 層猜容器，嚴格校驗指標座標落於 `<video>` 矩形邊界內才播放，移至貼文文字、標題或留白區立即暫停。
- **全面擴大全域停播與單一播放互斥機制**：播放新影片時自動暫停頁面上其他非 PiP 影片；並於 SPA 導航返回、貼文燈箱開關、捲動離開視口、真實分頁隱藏、視窗失焦、游標離開視窗、`Escape` 鍵及點擊非影片區域時全域停播並清除手動鎖定。
- **動態牆內 Reels / Watch 全面適用與有聲懸浮**：透過安全點擊該貼文卡片內 FB 原生「取消靜音」按鈕解鎖聲音（不直接覆寫 `video.muted = false` 避免凍死 Reels 播放器）。
- **一鍵子母畫面（PiP）自動續播與全域豁免**：進入 PiP 後自動開始播放，並無條件豁免所有懸浮離開、捲動、切分頁與切應用程式停播邏輯。
- **防循環開關（`🔁`）統一對齊並適用全部影片**：移除僅限 Reels 限制，動態牆影片、Reels 與 Watch 統一受工作列防循環開關控制。
- **修復影片快捷鍵（`←`/`→`/`[`/`]`）無作用**：改掛於 `window` 捕獲階段搶先 FB 攔截並優先定位 PiP 與當前懸浮影片。
- **強化「防止自動重整（`🔒`）」防破防機制**：於 `window` 捕獲階段提前攔截 `visibilitychange` / `blur` / `focus`，並安全覆寫 `document.hidden` 與 `document.visibilityState`（保留原生 getter 供插件自身判斷真實分頁狀態）。

## v2.3.0 (2026-12-01)

### Added
- **拆分「贊助文」與「推薦貼文」獨立過濾開關**：於 `⚡ 互動淨化` 抽屜與 `⚙️ 進階設定` 拆分為獨立的 `🚫 贊助文`（`adHide`）與 `🧭 推薦貼文`（`hideSuggested`）雙向同步開關，並支援拆字混淆 `<span>` 贊助標籤可視文字還原，採 0ms CSS 直接隱藏（`data-ffe-filtered="1"`）。
- **改為黑名單路徑排除模式（`EXCLUDED_PATHS`）**：取代原本窄白名單，僅排除 `/messages/`、`/login`、`/checkpoint`、`/settings` 等非瀏覽頁，徹底解決切換至粉專主頁後工具列停機失效問題。

### Fixed
- **修復抽屜選單自動消失**：改掛 `document` capture 階段 `pointerdown` 並強制驗證 `e.isTrusted` 與 `composedPath()`，徹底免疫腳本合成點擊（`safeClick` 等），一律在使用者真實點擊外部區域時才收合。
- **修復長時瀏覽後贊助文與查看更多全面失守**：強化 `getActiveFbDialogs()` 排除 Messenger 聊天浮窗、通知下拉選單與 0x0 殘留 dialog，並修復 `maybePrune()` 長時節點累積導致之主執行緒效能劣化。
- **修復自動查看更多不穩定**：改為語義優先偵測，移除 `seeLockKeys` 為空直接放棄的限制，新增 3 次自動補點重試並解除與 `adPrimed` 的耦合。
- **修復影片控制各項不穩定**：監聽 `volumechange`/`ratechange`/`playing`/`loadedmetadata` 抵抗 FB 播放器覆寫音量與倍速、移除 `MAX_VIDEO_CACHE` 硬截斷；懸浮播放改以 `elementsFromPoint()` 穿透覆蓋層並支援捲動校準與排除控制項點擊；快捷鍵改為 capture 階段防衝突；Reels 播完暫停補上 `ended` 雙重防線且支援手動重播歸零不死鎖。

## v2.2.2 (2026-11-24)

### Fixed
- **徹底修復瀏覽 `/photo/` 相片頁或貼文燈箱時，背景動態牆貼文遭無限誤點彈出燈箱的 BUG**：
  - 於 [src/core/dom_utils.js](src/core/dom_utils.js) 新增 `isHiddenOrInert()`、`isNavigationLinkElement()`、`getActiveFbDialogs()` 與 `isBackgroundFeedElement()` 共用防線。
  - 強化 [src/modules/feed_engine.js](src/modules/feed_engine.js) 之 `isSinglePostOrDialog()`：開啟 FB 燈箱時嚴格封鎖燈箱外部，於 `/photo/` 或 `/posts/` 路徑下全面排除背景 `[aria-hidden="true"]` 與多貼文動態牆（`[role="feed"]` / `[aria-posinset]`），並於 `expandComments()`、`expandReplies()`、`expandMoreComments()`、`isPostSeeMore()` 補齊外層連結 `a[href]` 防誤點門禁。
  - 強化 [src/modules/comments_control.js](src/modules/comments_control.js) 之 `switchToAllComments()`，避免退回全頁掃描時誤觸背景動態牆，並於 `/photo/` 改以含 `search` 參數之完整路徑獨立記錄。

## v2.2.1 (2026-11-22)

### Fixed
- **修復帶查詢參數之 Facebook 首頁（如 `/?locale=zh_TW`、`/?sk=...`、`/?ref=...`）無法啟動插件的問題**：將 [src/core/config.js](src/core/config.js) 之首頁路徑白名單由 `/^\/$/` 放寬為 `/^\/(?:\?.*)?$/`，確保所有首頁變體網址皆自動生效且關閉貼文燈箱後不再退回預設單欄。

## v2.2.0 (2026-11-22)

### Added
- **4 欄防回捲變白雙重強化（[scroll_recovery.js](src/modules/scroll_recovery.js)）**：
  - 於 `document-start` 擴大 Facebook 虛擬捲動 `IntersectionObserver` 上下緩衝區至 `2200px`（`⚙️` 設定彈窗可開關，預設開啟），大幅延緩 4 欄舊貼文被卸載。
  - 向上回捲偵測到視口內有空白佔位殼時自動節流喚醒重繪。
- **🎬 影片媒體抽屜全套增強（[media_controls.js](src/modules/media_controls.js)）**：
  - `⏩` 統一倍速控制（`0.5x ~ 3.0x`，步進 `0.25x`，跨 Reels／Watch／Feed 自動記憶套用）。
  - `🖼️` 一鍵子母畫面（Picture-in-Picture）。
  - `⌨️` 影片快捷鍵：`←`/`→` 快退／快進 5 秒、`[`/`]` 即時加減速（自動避開輸入框）。
  - `🔁` Reels 播完自動暫停開關（取代重複循環）。
- **版面與媒體抽屜即時數值標籤**：`🗂️`（`4欄`）、`↕️`（`80vh`）、`🔊`（`20%`）、`⏩`（`1.0x`）。

### Removed
- 移除在多欄動態牆下無實質效果的 `↔️` 展開寬度按鈕，讓版面抽屜更精簡。

## v2.1.0 (2026-11-22)

### Added
- **精簡 4 類橫拉抽屜工具列（Flyout Drawer Dock）**：將原本過長的縱向工具列全面重構為 4 顆精簡分類主按鈕（`🗂️ 版面排版`、`⚡ 互動淨化`、`🎬 影片媒體`、`⚙️ 進階設定`），點擊向右橫拉出對應抽屜、支援互斥切換與點外自動收合，並附帶功能啟用狀態小圓點指示器。
- **動態牆影片懸浮播放（Feed Hover-to-Play）**：於 `🎬 影片媒體` 抽屜（`▶️`）與 `⚙️` 設定彈窗新增開關；開啟後 Feed 動態牆影片預設不自動播放，滑鼠移入即播放、移開即暫停（自動排除 `/reel/`、`/watch/` 獨立影片頁與貼文燈箱，並尊重手動點擊播放）。

### Fixed
- **徹底修復未登入訪客 Reels 登入牆殘留白霧與透明遮罩攔截點擊問題**：[login_wall.js](src/modules/login_wall.js) 向上追溯隱藏登入牆專屬之全螢幕白霧與 `position: static` 透明 Portal 外殼，並解除底層 `aria-hidden` / `inert` 鎖定，確保 Reels 原生暫停與靜音按鈕 100% 可點擊。
- **修復 🔊 音量控制與 FB 原生播放器靜音狀態脫勾及卡死問題**：移除直接覆寫 `video.muted = false` 的不安全邏輯，改為背景安全套用 `v.volume` 音量大小，點擊工具列 `🔊` 時同步聯動點擊 FB 原生靜音／取消靜音按鈕，於登入與未登入 Reels 皆流暢播放不卡死。

## v2.0.2 (2026-11-22)

### Added
- **進階設定彈窗中／英自動語系切換（i18n）**：依 Facebook 頁面 `<html lang>` 與瀏覽器語系自動切換繁體中文或全英文選單、選項說明、輸入提示與按鈕文字。

### Changed
- 全面清理源碼、文件與驗證腳本中無意義的配色代稱字眼。

## v2.0.1 (2026-11-22)

### Changed
- 補強 Userscript.Zone 與 Greasy Fork 檢索覆蓋：將主名稱 `@name` 補齊完整關鍵字 `Facebook`（`Facebook Feed Enhancer (FB Cleaner, Multi-Column & Reels)`），並新增 `@match https://web.facebook.com/*` 網域支援。
- 同步更新雙語 `README.md` 完整收錄 v2.0 進階設定彈窗、Reels 隱藏標題、介面深度淨化、訪客去登入牆、外連淨化、留言排序快捷鍵與關鍵字黑名單說明。

## v2.0.0 (2026-11-22)

### Added
- **模組化源碼 + 產出單檔架構**：將單體腳本拆解為 14 個模組（`src/core/*`、`src/modules/*`、`src/ui/*`、`src/main.js`），新增零外部依賴建置腳本 [build.mjs](scripts/build.mjs) 產出根目錄 `fb-feed-enhancer.user.js`（維持 GitHub Raw 一鍵安裝）。
- **⚙️ 進階設定彈窗**：於工具列頂端新增 `⚙️` 設定入口，以柔和淺色系彈窗統一管理所有進階開關、留言排序偏好、關鍵字黑名單與一鍵重置，全面汰除舊暗黑背景與純黑按鈕。
- **Phase 1 整合功能**：
  - Reels 播放時自動隱藏標題遮罩（暫停或移入滑鼠時恢復）。
  - 獨立介面深度乾淨化 CSS（右側欄、頂部商店頁籤、左側欄頁尾、限時動態／Reels 推薦區塊）。
  - 未登入訪客模式去登入牆與 `overflow` 捲動解鎖。
  - 外連網址淨化（自動展開 `l.facebook.com/l.php?u=...` 並移除 `fbclid` / `__cft__` / `__tn__` 等追蹤參數）。
  - 留言排序增強：支援設定「所有留言 / 最新留言」偏好，並支援燈箱內快捷鍵 `Insert`（觸發偏好）與 `Ctrl+Insert`（反轉切換）。
- **Phase 2 整合功能**：
  - 擴充內容淨化：非破壞式（`data-ffe-filtered="1"`）隱藏 Meta AI 卡片與「你可能認識的人」區塊。
  - 自訂關鍵字黑名單：支援多組關鍵字即時套用隱藏與重置還原，不破壞 FB 虛擬捲動結構。
- 新增真實 Chrome Headless CDP 無 Mock 實體驗收腳本 [real_physical_verification_v2.mjs](scripts/real_physical_verification_v2.mjs)。

### Changed
- 左側浮動工具列改採柔白半透明與鼠尾草綠啟用配色。
- 維持零外部網路權限邊界（僅使用 `GM_setValue`、`GM_getValue`、`unsafeWindow`）。

## v1.0.4 (2026-11-20)

### Fixed
- 恢復動態牆容器與貼文卡片之 `overflow-anchor: auto`（同時維持移除 `virtualFixCSS` 與關閉全域 `scroll-behavior: smooth`），解決向下自動載入新貼文時因上方舊貼文卸載或廣告隱藏導致畫面突然跳捲的問題。

## v1.0.3 (2026-11-20)

### Fixed
- 修復捲動至 FB 虛擬化臨界高度時頁面不自主上下不停抖動的問題：移除導致掛載／卸載高度反差的 `virtualFixCSS`（保留移除 `contain` 修復），將動態牆容器與卡片改設 `overflow-anchor: none`，並關閉全域 `:root{scroll-behavior: smooth}` 避免捲軸補償震盪。

## v1.0.2 (2026-11-20)

### Fixed
- **F1（防誤觸加好友／追蹤）**：於 `isPostSeeMore()` 加入嚴格文字白名單（僅限 `查看更多` / `顯示更多` / `See more` / `Show more`）並排除貼文標題列，徹底修復捲動時誤點「和其他 X 人」彈出用戶／加朋友視窗之缺陷。
- **F2（燈箱留言安全展開）**：於 `expandMoreComments()` 加入展開語意文字白名單，防止誤點燈箱內其他文字按鈕。
- **F3（廣告隱藏防誤關燈箱）**：`hideNextAd()` 跳過 `[role="dialog"]` 內部節點，且 `findHideButton()` 排除「關閉 / Close」按鈕。
- **F4（SPA 單一貼文頁切所有留言）**：非燈箱單一貼文頁改以網址路徑記錄，修復 SPA 換頁後第二篇貼文起不再自動切換「所有留言」的問題。
- **F5（自動點讚語意防呆）**：`likeEligible()` 若偵測到 `aria-label`，強制檢核為按讚動作且排除取消讚。
- **F6（📋 與 💬 協同防搶跑）**：切換「所有留言」期間暫停展開留言 350ms，避免重複點擊舊排序列表。

## v1.0.1 (2026-11-20)

### Added
- 完整支援中英文（繁中／簡中／英文）語系標頭（`@name:en`、`@name:zh-TW`、`@name:zh-CN`、`@description:*`）與雙語 `README.md`。
- 擴充預設「所有留言」比對規則，完整相容英文版（`Most relevant` / `Most relevant comments` / `Top comments` $\rightarrow$ `All comments`）與繁簡中文版 Facebook 介面。
- 新增腳本前置圖示（`@icon`），於 Tampermonkey 控制台清單顯示 Facebook 圖示。

## v1.0.0 (2026-11-20)

### Added
- 以 MIT 授權之 `Facebook Worker's Wisdom DX`（by Dxzy）為基底，建立獨立公開版 `FB Feed Enhancer`。
- 新增 **🔒 防止自動重新整理（`preventRefresh`）**：攔截首頁分頁切回時的 `visibilitychange` 自動重整事件。
- 新增 **📋 預設切換所有留言（`allComments`）**：於貼文燈箱或單一貼文頁自動將「最相關」切換為「所有留言」。
- 建立 `README.md`、`LICENSE`（MIT）與一鍵安裝 Raw 連結。

### Fixed
- 修復開啟 **💬 自動展開留言** 時，在首頁動態牆反覆自動彈出貼文燈箱（「關了又自動開」）的異常，改為僅限貼文燈箱與單一貼文頁觸發並補上點擊次數上限。
- 修復多欄佈局下因 `contain: content` / `contain: layout style paint` 與 `max-height` 截斷 FB 虛擬化佔位空殼，導致回捲舊貼文出現大片空白無法重載的問題。
