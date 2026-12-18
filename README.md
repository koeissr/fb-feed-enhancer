<p align="center">
  <img src="assets/brand-logo.png" alt="FB Omni Enhancer" width="84" height="84" />
</p>

# FB Omni Enhancer · Facebook 全能增強器

**v3.5.0** · [繁體中文](#繁體中文) · [English](#english)

多欄排版、懸停快捷操作與影音控制，一次整合。
Multi-column feeds, hover shortcuts and media controls in one userscript.

<a id="繁體中文"></a>
## 繁體中文

適用於電腦版 `www.facebook.com` 與 `web.facebook.com`，支援 Tampermonkey／Violentmonkey。介面優先依 Facebook 頁面語言切換中英文，頁面未提供語言時才採用瀏覽器語言。

### 安裝與舊版升級

1. 安裝 [Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)。
2. 新使用者點擊 **[安裝 FB Omni Enhancer](https://raw.githubusercontent.com/koeissr/fb-omni-enhancer/main/fb-omni-enhancer.user.js)**。
3. 已安裝舊版「Facebook 全能淨化與多欄增強器」的使用者，保留原腳本並執行腳本管理器的更新檢查即可。相容檔保留舊名稱與 namespace，更新至相同功能的 v3.5.0；管理器內可能仍顯示舊名稱。
4. 主檔與相容檔是兩種安裝入口，請擇一使用，避免同時執行兩份腳本。

倉庫已更名為 [koeissr/fb-omni-enhancer](https://github.com/koeissr/fb-omni-enhancer)。既有更新路徑保留相容檔，更新後會使用新倉庫網址。
[舊版相容更新檔](https://raw.githubusercontent.com/koeissr/fb-omni-enhancer/main/fb-feed-enhancer.user.js)與主檔使用相同功能程式碼。
[Greasy Fork 頁面](https://greasyfork.org/zh-TW/scripts/606416)為另一個既有來源，其頁面內容與版本以該站實際同步狀態為準。

### 初學者快速上手

**先認識右上角「增強器 ▾」。** 點擊膠囊按鈕，在同一面板切換「版面排版／互動淨化」。可調整動態牆欄數與卡片高度，也能開啟進階設定。窄視窗會縮回圓形 LOGO。

**讓游標停一下，少點幾次。** 下列懸停功能依目前開關與觸發模式運作，預設延遲 800ms，可在進階設定調整為 400～1200ms。

| 游標位置 | 啟用後的操作 |
|---|---|
| 貼文中的圖片或影片 | 懸停開啟官方媒體檢視器；也可改用 Shift＋懸停或放大鏡按鈕 |
| 貼文留言圖示 | 開啟貼文留言對話窗，移到窗外空白區並停留相同延遲後關閉 |
| 貼文分享圖示 | 複製貼文乾淨連結；此功能預設關閉，需先在進階設定啟用 |

**進入媒體頁後，分清楚游標在物件內還是物件外。**

| 情境 | 手勢與結果 |
|---|---|
| 圖片內滾輪 | 放大／縮小圖片，放大後可拖曳平移 |
| Photo／Video 物件外空白區滾輪 | 有上一項／下一項按鈕時，向下滾前往下一項，向上滾返回上一項；留言欄保留正常捲動 |
| 單張照片、單一影片或 Reel 的媒體主體單擊 | 返回上一頁 |
| 多圖／多影音貼文的媒體主體單擊 | 啟動／暫停輪播；照片可選每張 2 秒或 5 秒，末張停滿後退出 |
| 多圖／多影音貼文的媒體主體雙擊 | 返回上一頁 |
| 頂部關閉按鈕 | 關閉媒體檢視器 |

物件外單擊不列為腳本保證提供的返回手勢。Reel 未提供上述滾輪切頁；影片本體不使用圖片縮放。操作媒體主體時請避開影片底部原生控制列。

**進階操作集中在頂部工具列。** 照片可旋轉、還原與下載；影片可播放／暫停、調整全域音量與倍速、切換子母畫面及下載。全域播完暫停與檢視器循環是不同開關。
下載需 Facebook 提供可解析的媒體網址，部分分段串流或受限媒體可能無法取得完整影音檔。

### 教學與操作指南

首次使用會顯示可略過的快速上手；首次進入不同媒體情境時，教學只介紹當前支援的手勢。完成或略過後保存該情境進度，重新整理與切頁不重複播放。
從「增強器 → 操作指南／重新播放教學」可隨時查閱動態牆、照片、影片、Reels 與快捷鍵，或重播目前頁面教學。教學不會代替使用者點讚、分享或下載。

影片快捷鍵啟用後，`←／→` 快退／快進 5 秒、`[／]` 調整倍速、`P` 子母畫面、`F` 全螢幕；照片頁 `R` 旋轉、`0` 還原。輸入文字時不觸發這些快捷鍵。

### 其他功能

- 隱藏贊助文、推薦內容、Meta AI、你可能認識的人及自訂關鍵字。
- 留言排序、自動展開、可選的游標點讚與貼文自動點讚。
- 防切換分頁自動重整、介面淨化及外連追蹤參數清理。
- Photo／Video／Reel 留言側邊欄控制、影片進度條與 Reels 標題淡出。

### 建置與測試

```powershell
node scripts/build.mjs
node scripts/verify_locale.mjs
node scripts/verify_tutorial.mjs
node scripts/verify_brand.mjs
```

建置從 31 個模組產出主檔與舊版相容檔，圖片 LOGO 隨腳本內嵌。本版執行本地語言、教學狀態、品牌與相容性檢查；依需求未做瀏覽器實站查驗。

### 隱私與來源

程式在本機執行。媒體下載透過 `GM_download`／`GM_xmlhttpRequest` 連接 Facebook 官方媒體網域；分享複製功能啟用後會寫入剪貼簿。
改編自 [Dxzy 的 Facebook Worker's Wisdom DX](https://greasyfork.org/scripts/535843)，採 [MIT License](LICENSE)。

<a id="english"></a>
## English

A desktop userscript for `www.facebook.com` and `web.facebook.com`, compatible with Tampermonkey and Violentmonkey. The interface follows Facebook's page language, falling back to the browser language if the page has none.

### Install and upgrade

Install a userscript manager, then **[install FB Omni Enhancer](https://raw.githubusercontent.com/koeissr/fb-omni-enhancer/main/fb-omni-enhancer.user.js)**.
Existing users should keep their installed script and check for updates in their manager. The compatibility file preserves the previously published names and namespace while delivering the same v3.5.0 runtime. Its manager entry may retain the old product name.
Use one installation, either the main file or the compatibility file, to avoid running both.

The repository is now [koeissr/fb-omni-enhancer](https://github.com/koeissr/fb-omni-enhancer).
The [compatibility update file](https://raw.githubusercontent.com/koeissr/fb-omni-enhancer/main/fb-feed-enhancer.user.js) remains available. Both files point their future updates to the new repository.
The existing [Greasy Fork listing](https://greasyfork.org/en/scripts/606416) may follow a separate synchronization schedule.

### Get started

Click **Enhancer ▾** beside Facebook's top-right account icons. Switch between Layout & Columns and Feed & Auto, adjust feed columns and card height, or open Advanced settings. The capsule collapses to a circular logo on narrow screens.

Hover shortcuts use your enabled features and trigger mode. The default delay is 800ms, adjustable from 400 to 1200ms.

| Pointer location | Action when enabled |
|---|---|
| Photo or video in a post | Open the native media viewer; Shift + hover and a magnifier button are alternative modes |
| Comment icon | Open the post dialog; hover over empty space outside it for the same delay to close |
| Share icon | Copy a clean post link; this feature is off by default |

In the media viewer, pointer location and the number of media items determine the gesture.

| Context | Gesture and result |
|---|---|
| Inside a photo | Wheel to zoom, then drag to pan |
| Empty space outside Photo/Video media | When previous/next navigation exists, scroll down for next and up for previous; comments retain normal scrolling |
| Single photo, single video or Reel | Click the media itself to return to the previous page |
| Multi-item post | Click the media to start/pause the slideshow; photos use 2s or 5s intervals, including the full interval on the last photo |
| Multi-item post | Double-click the media to return to the previous page |
| Top toolbar Close button | Close the viewer |

Outside-click exit is not a guaranteed script gesture. Reels do not use this wheel-navigation feature, and videos do not use photo zoom. Avoid the native video controls when clicking the media itself.

The top toolbar provides photo rotation/reset/download, video playback, global volume/speed, Picture-in-Picture and downloads. Global pause-at-end and viewer looping are separate settings.
Downloads depend on Facebook providing a resolvable media URL; segmented or restricted media may not provide a complete audiovisual file.

### Learn and revisit

Skippable quick-start and media-specific tutorials show the gestures supported by the current context. Completed or skipped contexts are remembered across reloads.
Open **Enhancer → Operation guide / Replay tutorial** to browse Feed, Photos, Video, Reels and Hotkeys or replay the current tutorial. Tutorials never perform likes, sharing or downloads for you.

With video hotkeys enabled, arrows seek 5 seconds, brackets adjust speed, `P` toggles PiP and `F` fullscreen. On photo pages, `R` rotates and `0` resets. These keys do not activate while typing.

Additional features include content filters, comment sorting/expansion, optional auto-like controls, refresh protection, link sanitization, media comments controls and video seek bars.

### Build, privacy and license

Run `node scripts/build.mjs`, then the locale, tutorial and brand tests listed above. The build emits both installation variants with an embedded logo. Local tests ran for this release; browser verification was omitted as requested.
The script runs locally. Media downloads contact Facebook's official media domains; enabled share-copy writes to the clipboard.
Based on [Dxzy's Facebook Worker's Wisdom DX](https://greasyfork.org/scripts/535843). [MIT License](LICENSE).
