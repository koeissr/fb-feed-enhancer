#!/usr/bin/env node
/**
 * FB Feed Enhancer v2.3.1 真實 Chrome Headless CDP 專項實體驗收腳本
 * 驗證 8 大缺陷修復：廣告徹底消音、幾何精準 hover、單一互斥與全域停播、
 * Feed 內 Reels 有聲聯動、PiP 自動續播與豁免、全影片防循環、快捷鍵捕獲快進、防重整強化
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const BUNDLE_PATH = path.join(ROOT, "fb-feed-enhancer.user.js");
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const TEST_HTML = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="utf-8" />
  <title>FB Feed Enhancer v2.3.1 Verification</title>
  <style>
    body { margin: 0; padding: 20px; font-family: sans-serif; height: 2000px; }
    .post { position: relative; width: 420px; margin-bottom: 24px; border: 1px solid #ccc; padding: 12px; }
    .post-text { height: 80px; background: #f5f5f5; margin-bottom: 10px; }
    .video-wrap { position: relative; width: 320px; height: 180px; }
    .video-wrap video { width: 320px; height: 180px; display: block; background: #111; }
    .video-overlay { position: absolute; inset: 0; background: transparent; }
  </style>
</head>
<body>
  <div id="blank-area" style="height:40px;background:#eef;">空白點擊區</div>
  <div role="main" id="main-feed">
    <!-- 1. 被屏蔽的廣告貼文（保留殘留 video） -->
    <div role="article" aria-posinset="1" id="post-ad-hidden" class="post" data-ffe-ad-hidden="1">
      <div class="post-text">已隱藏的廣告佔位空白區塊</div>
      <div class="video-wrap">
        <video id="vid-ad" width="320" height="180"></video>
        <div id="overlay-ad" class="video-overlay"></div>
      </div>
    </div>

    <!-- 2. 正常動態牆影片貼文 A（含上方文字區 + 影片透明覆蓋層） -->
    <div role="article" aria-posinset="2" id="post-a" class="post">
      <div id="text-a" class="post-text">這是貼文 A 的文字標題與內容區域</div>
      <div class="video-wrap">
        <video id="vid-a" width="320" height="180"></video>
        <div id="overlay-a" class="video-overlay"></div>
      </div>
    </div>

    <!-- 3. 動態牆內 Reels 卡片 B（含原生取消靜音按鈕） -->
    <div role="article" aria-posinset="3" id="post-reel-b" class="post" data-pagelet="FeedReelCard">
      <div id="text-b" class="post-text">這是動態牆裡的 Reels 貼文 B</div>
      <div class="video-wrap">
        <video id="vid-b" width="320" height="180" muted></video>
        <div id="overlay-b" class="video-overlay"></div>
        <div id="btn-unmute-b" role="button" aria-label="取消靜音" style="position:absolute;right:8px;bottom:8px;width:24px;height:24px;">🔊</div>
      </div>
    </div>

    <!-- 4. 供 PiP 測試的影片貼文 C -->
    <div role="article" aria-posinset="4" id="post-c" class="post">
      <div class="post-text">貼文 C (PiP 測試)</div>
      <div class="video-wrap" style="width:360px;height:220px;">
        <video id="vid-c" width="360" height="220" style="width:360px;height:220px;"></video>
      </div>
    </div>
  </div>
</body>
</html>`;

class SimpleCDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    ws.addEventListener("message", (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`CDP Eval Exception: ${res.exceptionDetails.text}`);
    }
    return res.result?.value;
  }
}

async function waitForJSON(url, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return await r.json();
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timeout waiting for ${url}`);
}

async function main() {
  const bundleCode = fs.readFileSync(BUNDLE_PATH, "utf8");
  const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(TEST_HTML);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "ffe-v231-"));
  const debugPort = 9223 + Math.floor(Math.random() * 400);

  const chrome = spawn(
    CHROME_PATH,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${userDataDir}`,
      "--window-size=1440,900",
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  try {
    const targets = await waitForJSON(`http://127.0.0.1:${debugPort}/json/list`);
    const pageTarget = targets.find((t) => t.type === "page") || targets[0];
    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.addEventListener("open", resolve, { once: true });
      ws.addEventListener("error", reject, { once: true });
    });

    const cdp = new SimpleCDP(ws);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}/` });
    await new Promise((r) => setTimeout(r, 500));

    // 注入 GM shim 並載入打包後的 userscript
    await cdp.eval(`(() => {
      const store = {
        hoverPlayVideoEnabled: true,
        videoHotkeysEnabled: true,
        reelPauseOnEndEnabled: true,
        volumeEnabled: true,
        volume: 0.3,
        adHideEnabled: true,
        preventRefreshEnabled: true,
      };
      window.GM_getValue = (k, d) => (k in store ? store[k] : d);
      window.GM_setValue = (k, v) => { store[k] = v; };
      window.unsafeWindow = window;
    })()`);

    await cdp.eval(bundleCode);
    await new Promise((r) => setTimeout(r, 400));

    const results = await cdp.eval(`(async () => {
      // 工具：為測試 video 建立可控 play/pause/currentTime/duration/muted 狀態
      function instrumentVideo(id, initMuted = false, duration = 30) {
        const v = document.getElementById(id);
        let _paused = true;
        let _muted = initMuted;
        let _volume = 0.5;
        let _loop = true;
        let _time = 10;
        Object.defineProperty(v, "paused", { get: () => _paused, configurable: true });
        Object.defineProperty(v, "muted", { get: () => _muted, set: (val) => { _muted = !!val; }, configurable: true });
        Object.defineProperty(v, "volume", { get: () => _volume, set: (val) => { _volume = Number(val); }, configurable: true });
        Object.defineProperty(v, "loop", { get: () => _loop, set: (val) => { _loop = !!val; }, configurable: true });
        Object.defineProperty(v, "duration", { get: () => duration, configurable: true });
        Object.defineProperty(v, "currentTime", { get: () => _time, set: (val) => { _time = Number(val); }, configurable: true });
        v.play = () => {
          _paused = false;
          v.dispatchEvent(new Event("play", { bubbles: false }));
          return Promise.resolve();
        };
        v.pause = () => { _paused = true; };
        return v;
      }

      const vidAd = instrumentVideo("vid-ad", false, 20);
      const vidA = instrumentVideo("vid-a", false, 30);
      const vidB = instrumentVideo("vid-b", true, 25);
      const vidC = instrumentVideo("vid-c", false, 40);

      let unmuteBClicked = 0;
      document.getElementById("btn-unmute-b").addEventListener("click", () => {
        unmuteBClicked++;
        vidB.muted = false;
      });

      function movePointerToCenter(el) {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        el.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: cx, clientY: cy }));
      }

      // === TEST 1: BUG 1 廣告空白區 hover + 強行 play 應徹底消音停播 ===
      movePointerToCenter(document.getElementById("overlay-ad"));
      await vidAd.play();
      const bug1 = { paused: vidAd.paused, muted: vidAd.muted, volume: vidAd.volume };

      // === TEST 2: BUG 2 僅限影片畫面矩形區塊 hover 才播放 ===
      movePointerToCenter(document.getElementById("text-a"));
      const bug2OnText = vidA.paused; // 應維持 true (不播放)
      movePointerToCenter(document.getElementById("overlay-a"));
      const bug2OnVideo = !vidA.paused; // 應為 true (播放中)
      movePointerToCenter(document.getElementById("text-a"));
      const bug2LeaveToText = vidA.paused; // 移回文字區應立即暫停 (true)

      // === TEST 3 & 4: BUG 4 Feed 內 Reels hover 播放 + 原生取消靜音聯動 + 單一播放互斥 ===
      movePointerToCenter(document.getElementById("overlay-a")); // A 先播
      const aPlayingBeforeB = !vidA.paused;
      movePointerToCenter(document.getElementById("overlay-b")); // 移入 Reels B
      const bPlaying = !vidB.paused;
      const aStoppedByB = vidA.paused; // 單一互斥應停掉 A
      const bUnmutedByNativeBtn = unmuteBClicked >= 1 && !vidB.muted;

      // === TEST 7: BUG 7 影片快捷鍵捕獲階段搶先 FB 攔截並快進 5 秒 ===
      // 模擬 FB 在 document 冒泡階段攔截 ArrowRight
      document.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") e.stopPropagation(); }, false);
      const timeBeforeSeek = vidB.currentTime;
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true }));
      const timeAfterSeek = vidB.currentTime;

      // === TEST 6: BUG 6 防循環對齊工作列開關（套用至一般 Feed 影片 A） ===
      movePointerToCenter(document.getElementById("overlay-a"));
      vidA.currentTime = 29.85;
      vidA.dispatchEvent(new Event("timeupdate", { bubbles: false }));
      const loopDisabled = vidA.loop === false;
      const pausedAtEnd = vidA.paused === true;
      // 模擬 FB JS 試圖在播畢後強行重播
      await vidA.play();
      const blockedReplayAfterEnd = vidA.paused === true;

      // === TEST 5: BUG 5 & v2.3.2 PiP 僅限貼文/Reels 生效、P 鍵進子畫面、ESC 回母畫面不暫停 ===
      let pipEl = null;
      let pipExitCount = 0;
      Object.defineProperty(document, "pictureInPictureElement", { get: () => pipEl, configurable: true });
      document.exitPictureInPicture = () => {
        pipExitCount++;
        pipEl = null;
        return Promise.resolve();
      };
      vidC.requestPictureInPicture = () => {
        pipEl = vidC;
        return Promise.resolve({});
      };
      // 5a. 在首頁動態牆 (/) 點 PiP 按鈕與按 P 鍵皆應被拒絕
      history.pushState({}, "", "/");
      movePointerToCenter(vidC);
      vidC.pause();
      document.getElementById("ffe-btn-pip").click();
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "p", bubbles: true, cancelable: true }));
      const pipBlockedOnHome = pipEl === null;

      // 5b. 進入 Reels 頁 (/reel/153388) 後將 vidC 捲入視口並設為當前播放中，按 P 鍵應立即進入 PiP
      history.pushState({}, "", "/reel/153388");
      vidC.scrollIntoView({ block: "center" });
      await new Promise((r) => setTimeout(r, 40));
      await vidC.play();
      vidC.pause(); // 測試即使暫停狀態按 P 進 PiP 也會自動起播
      // 讓 vidA 與 vidB 捲出視口，確保 findPrimaryVideo 鎖定視口內的 vidC
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "p", bubbles: true, cancelable: true }));
      await new Promise((r) => setTimeout(r, 50));
      const pipAutoStarted = pipEl === vidC && !vidC.paused;

      // 5c. 播放期間模擬 10 秒時跳出 Shopee 商品小浮層 dialog 及背景隱藏預載影片 -> 絕不可誤殺主影片
      const shopeePopup = document.createElement("div");
      shopeePopup.setAttribute("role", "dialog");
      shopeePopup.style.cssText = "position:fixed;left:20px;bottom:80px;width:160px;height:40px;";
      shopeePopup.textContent = "Shopee 商品提示";
      document.body.appendChild(shopeePopup);
      const hiddenPreloadVid = document.createElement("video");
      hiddenPreloadVid.style.cssText = "position:fixed;top:-500px;width:300px;height:180px;";
      document.body.appendChild(hiddenPreloadVid);
      hiddenPreloadVid.dispatchEvent(new Event("play", { bubbles: false }));
      await new Promise((r) => setTimeout(r, 40));
      shopeePopup.remove();
      hiddenPreloadVid.remove();
      await new Promise((r) => setTimeout(r, 40));
      const survivedPopupAndPreload = !vidC.paused;

      // 5d. v2.3.3: 合成點擊 (isTrusted=false) 與無關內部元件 scroll 絕不可誤停正在播放的影片
      history.pushState({}, "", "/");
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 40));
      movePointerToCenter(document.getElementById("overlay-a"));
      const aPlayingBeforeNoise = !vidA.paused;
      document.getElementById("blank-area").click(); // 模擬背景 safeClick 合成點擊
      const innerScrollBox = document.createElement("div");
      innerScrollBox.style.cssText = "width:120px;height:60px;overflow:auto;";
      innerScrollBox.innerHTML = "<div style='height:300px'>scroll</div>";
      document.body.appendChild(innerScrollBox);
      innerScrollBox.scrollTop = 40;
      innerScrollBox.dispatchEvent(new Event("scroll", { bubbles: false }));
      const aSurvivedSynthAndInnerScroll = aPlayingBeforeNoise && !vidA.paused;
      innerScrollBox.remove();

      // 5e. 進入 Reels (/reel/153388) 時，Reels 底部查看更多按鈕絕不可被自動點擊展開
      history.pushState({}, "", "/reel/153388");
      let reelSeeMoreClicked = 0;
      const reelSeeMore = document.createElement("div");
      reelSeeMore.setAttribute("role", "button");
      reelSeeMore.className = "x1i10hfl xzsf02u x1sur9pj";
      reelSeeMore.textContent = "查看更多";
      reelSeeMore.addEventListener("click", () => { reelSeeMoreClicked++; });
      document.getElementById("post-reel-b").appendChild(reelSeeMore);
      document.getElementById("post-reel-b").dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
      await new Promise((r) => setTimeout(r, 80));
      const reelSeeMoreBlocked = reelSeeMoreClicked === 0;
      reelSeeMore.remove();

      // 5f. 曝露狀態供外部真實 CDP 滑鼠點擊與 ESC 測試驗證
      window.__v233Test = {
        getState: () => ({
          vidAPaused: vidA.paused,
          vidCPaused: vidC.paused,
          pipElIsC: pipEl === vidC,
        }),
        reenterPiP: () => {
          pipEl = vidC;
          return true;
        },
        dispatchEsc: () => {
          window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
          return { pipElIsNull: pipEl === null, pipExitCount, vidCPaused: vidC.paused };
        },
      };
      // 先讓 vidA 與 vidC(PiP) 同時有待測狀態：重設 pipEl=vidC 並讓 vidA 處於手動播放
      pipEl = vidC;
      await vidA.play();
      const blankRect = document.getElementById("blank-area").getBoundingClientRect();

      return {
        bug1,
        bug2: { bug2OnText, bug2OnVideo, bug2LeaveToText },
        bug34: { aPlayingBeforeB, bPlaying, aStoppedByB, bUnmutedByNativeBtn },
        bug5: {
          pipBlockedOnHome,
          pipAutoStarted,
          survivedPopupAndPreload,
          aSurvivedSynthAndInnerScroll,
          reelSeeMoreBlocked,
          blankClickX: blankRect.left + 20,
          blankClickY: blankRect.top + 10,
        },
        bug6: { loopDisabled, pausedAtEnd, blockedReplayAfterEnd },
        bug7: { timeBeforeSeek, timeAfterSeek },
      };
    })()`);

    // 透過真實 CDP Input.dispatchMouseEvent 點擊空白區 (isTrusted=true) -> vidA 必停、PiP vidC 豁免繼續播
    await cdp.send("Input.dispatchMouseEvent", {
      type: "mousePressed",
      x: results.bug5.blankClickX,
      y: results.bug5.blankClickY,
      button: "left",
      clickCount: 1,
    });
    await cdp.send("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      x: results.bug5.blankClickX,
      y: results.bug5.blankClickY,
      button: "left",
      clickCount: 1,
    });
    await new Promise((r) => setTimeout(r, 50));
    const afterTrustedBlank = await cdp.eval(`window.__v233Test.getState()`);
    const escRes = await cdp.eval(`window.__v233Test.dispatchEsc()`);

    const bug8Res = await cdp.eval(`(() => {
      // === TEST 8: BUG 8 preventRefresh 強化防破防 ===
      history.pushState({}, "", "/");
      let fbSawVisChange = 0;
      let fbSawBlur = 0;
      document.addEventListener("visibilitychange", () => { fbSawVisChange++; });
      window.addEventListener("blur", () => { fbSawBlur++; });
      document.dispatchEvent(new Event("visibilitychange", { bubbles: true }));
      window.dispatchEvent(new Event("blur"));
      return {
        hiddenSpoofed: document.hidden === false && document.visibilityState === "visible",
        fbSawVisChange,
        fbSawBlur,
      };
    })()`);

    results.bug34.bStoppedGlobally = afterTrustedBlank.vidAPaused === true;
    results.bug5.pipStillPlaying = afterTrustedBlank.vidCPaused === false;
    results.bug5.pipExitedByEsc = escRes.pipElIsNull && escRes.pipExitCount >= 1 && !escRes.vidCPaused;
    results.bug8 = bug8Res;

    console.log("=== [v2.3.1 專項實體驗收結果] ===");
    console.log(JSON.stringify(results, null, 2));

    assert.equal(results.bug1.paused, true, "BUG 1: 被屏蔽廣告影片必須維持暫停");
    assert.equal(results.bug1.muted, true, "BUG 1: 被屏蔽廣告影片必須強制靜音");
    assert.equal(results.bug1.volume, 0, "BUG 1: 被屏蔽廣告影片音量必須歸零");

    assert.equal(results.bug2.bug2OnText, true, "BUG 2: Hover 貼文文字區不應播放影片");
    assert.equal(results.bug2.bug2OnVideo, true, "BUG 2: Hover 影片播放畫面（含透明覆蓋層）應觸發播放");
    assert.equal(results.bug2.bug2LeaveToText, true, "BUG 2: 移回貼文文字區應立即暫停影片");

    assert.equal(results.bug34.aPlayingBeforeB, true, "BUG 3/4: 貼文 A 應先播放");
    assert.equal(results.bug34.bPlaying, true, "BUG 4: 動態牆內 Reels 卡片 B 應支援 hover 播放");
    assert.equal(results.bug34.aStoppedByB, true, "BUG 3: 播放 B 時應單一互斥暫停 A");
    assert.equal(results.bug34.bUnmutedByNativeBtn, true, "BUG 4: Hover 動態牆 Reels 應自動聯動原生取消靜音按鈕");
    assert.equal(results.bug34.bStoppedGlobally, true, "BUG 3: Esc/空白區點擊/SPA 導航應全域停播非 PiP 影片");

    assert.equal(results.bug5.pipBlockedOnHome, true, "v2.3.2: 純首頁動態牆不應允許啟動 PiP");
    assert.equal(results.bug5.pipAutoStarted, true, "v2.3.2: 進入 Reels 後按 P 鍵應立即進入 PiP 並自動播放");
    assert.equal(results.bug5.survivedPopupAndPreload, true, "v2.3.2: 10秒商品小浮層與背景預載影片絕不可誤暫停主影片");
    assert.equal(results.bug5.aSurvivedSynthAndInnerScroll, true, "v2.3.3: 背景合成點擊 (isTrusted=false) 與內部元件微小捲動絕不可誤暫停影片");
    assert.equal(results.bug5.reelSeeMoreBlocked, true, "v2.3.3: Reels 頁面絕不可自動展開查看更多文字造成浮字與爆音");
    assert.equal(results.bug5.pipStillPlaying, true, "BUG 5: PiP 子畫面必須豁免真實空白點擊全域停播");
    assert.equal(results.bug5.pipExitedByEsc, true, "v2.3.2: PiP 狀態下按 ESC 應回母畫面且維持影片繼續播放");

    assert.equal(results.bug6.loopDisabled, true, "BUG 6: 開啟防循環應關閉一般 Feed 影片之 loop");
    assert.equal(results.bug6.pausedAtEnd, true, "BUG 6: 一般 Feed 影片接近結尾應自動暫停");
    assert.equal(results.bug6.blockedReplayAfterEnd, true, "BUG 6: 播畢後應攔截 FB 強行自動循環重播");

    assert.equal(results.bug7.timeAfterSeek, results.bug7.timeBeforeSeek + 5, "BUG 7: 按 → 應於捕獲階段搶先快進 5 秒");

    assert.equal(results.bug8.hiddenSpoofed, true, "BUG 8: preventRefresh 開啟時 document.hidden 應恆為 false 且 visibilityState 為 visible");
    assert.equal(results.bug8.fbSawVisChange, 0, "BUG 8: FB 端監聽器不應收到 visibilitychange");
    assert.equal(results.bug8.fbSawBlur, 0, "BUG 8: FB 端監聽器不應收到 window blur");

    console.log("[ALL v2.3.1 VIDEO & PREVENT-REFRESH VERIFICATIONS PASSED] Exit Code 0");
    ws.close();
  } finally {
    try { chrome.kill(); } catch {}
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => {
  console.error("[v2.3.1 VERIFICATION FAILED]", err);
  process.exit(1);
});
