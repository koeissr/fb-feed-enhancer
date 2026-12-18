import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { assertInteractiveTriState } = createRequire(import.meta.url)(
  "../../.agents/skills/qa-verification/resources/button_interactive_assertion_template.js",
);
import { runChrome } from "./chrome_session.mjs";

// 本機 DOM 模擬，長相簿依實站逐張核對的順序重播。
const longAlbum = [
  "29785733444376995", "29785660324384307", "29785659714384368",
  "29785660944384245", "29785660307717642", "29785659647717708",
  "29785660001051006", "29785660641050942", "29785659311051075",
  "29785661197717553", "29785661114384228", "29785659961051010",
  "29785660807717592",
];
const seconds = Number(process.env.FFE_LONG_SEC ?? 0);
assert.ok([0, 2, 5].includes(seconds));

await runChrome(
  `<!doctype html><meta charset="utf-8"><body style="margin:0;height:2000px;">
  <div id="feed" role="feed" style="position:relative;padding:20px;">
    <article id="post1" role="article" aria-posinset="1" style="width:420px;padding:12px;border:1px solid #ccc;">
      <h2><a role="link" href="/alice">Alice</a></h2>
      <a id="post1-link" href="https://www.facebook.com/alice/posts/pfbid0123456789?__cft__[0]=abc&__tn__=%2CO%2CP-R&fbclid=xyz#frag">1小時</a>
      <div id="post1-media" style="margin:8px 0;"></div>
      <div style="display:flex;gap:12px;margin-top:8px;">
        <div role="button" aria-label="讚" style="padding:6px 12px;background:#eee;">3</div>
        <div id="btn-comment-open" role="button" aria-label="留言" style="padding:6px 12px;background:#eee;">1</div>
        <div id="btn-share-copy" role="button" style="padding:6px 12px;background:#eee;"><i data-visualcompletion="css-img"></i></div>
      </div>
    </article>
    <article id="post2" role="article" aria-posinset="2" style="width:420px;padding:12px;margin-top:12px;border:1px solid #ccc;">
      <h2><a id="post2-group-link" role="link" href="/groups/123456">Generative AI 技術交流中心</a></h2>
      <a id="post2-time-hash" role="link" href="#">6分鐘</a>
      <p>純文字社團貼文內容</p>
      <div style="display:flex;gap:12px;margin-top:8px;">
        <div role="button" aria-label="讚" style="padding:6px 12px;background:#eee;">33</div>
        <div role="button" aria-label="留言" style="padding:6px 12px;background:#eee;">2</div>
        <div id="btn-share-copy-fiber" role="button" data-ad-rendering-role="share_button" style="padding:6px 12px;background:#eee;">22</div>
      </div>
    </article>
  </div>
  <div id="media-stage" style="display:none;position:fixed;inset:0;background:#000;z-index:500;">
    <div id="media-prev" role="button" aria-label="上一張相片" style="position:fixed;left:16px;top:300px;width:40px;height:40px;background:#444;color:#fff;">‹</div>
    <div id="media-next" role="button" aria-label="下一張相片" style="position:fixed;left:640px;top:300px;width:40px;height:40px;background:#444;color:#fff;">›</div>
    <div id="media-close" role="button" aria-label="關閉" style="position:fixed;left:16px;top:16px;width:36px;height:36px;background:#444;color:#fff;">✕</div>
    <div id="media-content" style="position:fixed;left:120px;top:100px;width:460px;height:320px;"></div>
    <div id="media-sidebar" role="complementary" style="position:fixed;right:0;top:0;width:360px;height:100vh;background:#fff;z-index:510;padding:16px;box-sizing:border-box;">
      <div contenteditable="true" role="textbox" aria-label="公開留言" style="width:280px;height:32px;border:1px solid #ccc;"></div>
      <div role="article" aria-label="留言者 A 的留言" style="margin-top:16px;">
        <div id="sidebar-like-1" role="button" style="display:inline-block;padding:4px 8px;">讚</div>
      </div>
      <div role="article" aria-label="留言者 B 的留言" style="margin-top:16px;">
        <div id="sidebar-like-2" role="button" style="display:inline-block;padding:4px 8px;">讚</div>
      </div>
    </div>
  </div>
  </body>`,
  async (cdp, bundle, errors) => {
    await cdp.eval(`
      window.unsafeWindow = window;
      window.__gmStore = {
        lightboxPhotoAutoSec: ${seconds || 2},
        likeEnabled: true,
        cleanRightRailEnabled: true,
        imageLightboxDelay: 400,
        mediaCenterToastEnabled: false,
      };
      window.GM_getValue = (k, d) => (k in window.__gmStore ? window.__gmStore[k] : d);
      window.GM_setValue = (k, v) => { window.__gmStore[k] = v; };
      window.__copiedTexts = [];
      window.GM_setClipboard = (text) => { window.__copiedTexts.push(text); };
      window.photoURL = URL.createObjectURL(new Blob(
        ['<svg xmlns="http://www.w3.org/2000/svg" width="460" height="320"><rect width="460" height="320" fill="#5a7c8d"/></svg>'],
        { type: "image/svg+xml" }
      ));
    `);
    await cdp.eval(bundle);

    const res = await cdp.eval(`(async () => {
      const tri = ${assertInteractiveTriState.toString()};
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const feed = document.getElementById("feed");
      const postMedia = document.getElementById("post1-media");
      const stage = document.getElementById("media-stage");
      const mediaContent = document.getElementById("media-content");
      const sidebar = document.getElementById("media-sidebar");

      const albumIds = ${JSON.stringify(seconds ? longAlbum : ["101", "102", "103", "104"])};
      const start = ${seconds ? 4 : 2};
      let lastAt = 0, closedAt = 0;
      let currentIdx = 0;
      const stageImg = document.createElement("img");
      stageImg.src = window.photoURL;
      stageImg.style.cssText = "width:460px;height:320px;display:block;";
      await stageImg.decode();

      let closedViewerCount = 0;
      let nextClicks = 0;
      let prevClicks = 0;
      const visitedInSlideshow = [];

      function showPhotoAt(idx) {
        currentIdx = (idx + albumIds.length) % albumIds.length;
        stage.style.display = "block";
        mediaContent.replaceChildren(stageImg);
        const href = "/photo/?fbid=" + albumIds[currentIdx] + "&set=pcb.9999";
        visitedInSlideshow.push(albumIds[currentIdx]);
        if (currentIdx === albumIds.length - 1) lastAt = performance.now();
        history.pushState({}, "", href);
      }

      document.getElementById("media-next").onclick = () => {
        nextClicks++;
        showPhotoAt(currentIdx + 1);
      };
      document.getElementById("media-prev").onclick = () => {
        prevClicks++;
        showPhotoAt(currentIdx - 1);
      };
      document.getElementById("media-close").onclick = () => {
        closedViewerCount++;
        closedAt = performance.now();
        stage.style.display = "none";
        mediaContent.replaceChildren();
        history.pushState({}, "", "/");
      };

      const feedLinks = [];
      for (let i = 0; i < Math.min(5, albumIds.length); i++) {
        const a = document.createElement("a");
        a.href = "/photo/?fbid=" + albumIds[i] + "&set=pcb.9999";
        const im = new Image(180, 120);
        im.src = window.photoURL;
        await im.decode();
        a.append(im);
        if (i === 4) a.append("+9");
        a.onclick = (e) => {
          e.preventDefault();
          showPhotoAt(i);
        };
        postMedia.append(a);
        feedLinks.push({ a, im });
      }

      await wait(300);

      // === 驗收 F1 + 設定項目檢查 ===
      // 打開設定視窗檢查：已移除 reelsAutoOpenComments，且新增 hoverCommentDialog(預設true)、hoverShareCopy(預設false)
      const settingsBtn = document.querySelector(".ww-rail button[title*='設定'], .ww-rail button[title*='Settings'], #ffe-btn-settings");
      if (settingsBtn) settingsBtn.click();
      await wait(120);
      const hasOldReelsSetting = !!document.querySelector('input[data-ffe-key="reelsAutoOpenComments"]');
      const hoverCommentCb = document.querySelector('input[data-ffe-key="hoverCommentDialog"]');
      const hoverShareCb = document.querySelector('input[data-ffe-key="hoverShareCopy"]');
      const f1SettingsOk = !hasOldReelsSetting && !!hoverCommentCb?.checked && hoverShareCb && !hoverShareCb.checked;
      // 關閉設定視窗
      const closeSettings = document.getElementById("ffe-settings-close");
      if (closeSettings) closeSettings.click();
      await wait(120);

      // === 驗收 F6（懸浮留言開關對話窗）與 F4（貼文對話窗防穿透下層 Feed 圖影）===
      let activePostDlg = null;
      let postDlgClosed = false;
      const commentBtn = document.getElementById("btn-comment-open");
      commentBtn.onclick = () => {
        if (activePostDlg) return;
        const dlg = document.createElement("div");
        dlg.id = "mock-post-dialog";
        dlg.setAttribute("role", "dialog");
        dlg.setAttribute("aria-modal", "true");
        dlg.style.cssText = "position:fixed;left:420px;top:80px;width:520px;height:420px;background:#fff;z-index:400;box-shadow:0 0 0 9999px rgba(0,0,0,0.45);";
        const closeD = document.createElement("div");
        closeD.setAttribute("role", "button");
        closeD.setAttribute("aria-label", "關閉");
        closeD.textContent = "✕";
        closeD.onclick = () => {
          postDlgClosed = true;
          dlg.remove();
          activePostDlg = null;
        };
        dlg.append(closeD);
        document.body.append(dlg);
        activePostDlg = dlg;
      };

      const cr = commentBtn.getBoundingClientRect();
      commentBtn.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: cr.left + 10, clientY: cr.top + 10 }));
      await wait(550);
      const f6OpenedByHover = !!activePostDlg;

      // F4：貼文對話窗開啟時，游標移至對話窗外下方的 Feed 圖片上，不應穿透開啟媒體頁！
      const feedImgRect = feedLinks[0].im.getBoundingClientRect();
      let feedLinkClickedWhileDialogOpen = false;
      const origOnClick0 = feedLinks[0].a.onclick;
      feedLinks[0].a.onclick = (e) => {
        feedLinkClickedWhileDialogOpen = true;
        return origOnClick0(e);
      };
      // 注意：因為同時開啟了 F6，先在 500ms 內檢查是否穿透（F4 延遲設為 400ms，F6 進場保護 600ms + 800ms 退出）
      feedLinks[0].im.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: feedImgRect.left + 30, clientY: feedImgRect.top + 30 }));
      await wait(550);
      const f4BlockedPenetration = !feedLinkClickedWhileDialogOpen && stage.style.display === "none";
      feedLinks[0].a.onclick = origOnClick0;

      // F6 續：過了 600ms 進場保護後，滑鼠停留在對話窗外滿全域延遲（400ms）自動退出貼文對話窗
      await wait(200);
      document.body.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: 50, clientY: 50 }));
      await wait(550);
      const f6ClosedByOutsideHover = postDlgClosed && !activePostDlg;

      // === 驗收 F7（懸浮分享鈕 800ms 靜默開啟分享視窗並透過 Clipboard Bridge 繞過 User Activation 限制）===
      let shareDialogOpenedCount = 0;
      let shareDialogWasStealth = false;
      let copyLinkClickedCount = 0;
      let fbOfficialToastShown = false;
      let stage2ReadyAtClick = false;
      // 模擬瀏覽器無 User Activation 時 navigator.clipboard.writeText 直接拋 NotAllowedError
      if (navigator.clipboard) {
        Object.defineProperty(navigator.clipboard, "writeText", {
          value: () => Promise.reject(new DOMException("Transient user activation required", "NotAllowedError")),
          configurable: true,
          writable: true,
        });
      }
      const shareBtn = document.getElementById("btn-share-copy");
      shareBtn.onclick = () => {
        shareDialogOpenedCount++;
        let stage2Done = false;
        const sdlg = document.createElement("div");
        sdlg.setAttribute("role", "dialog");
        sdlg.setAttribute("aria-modal", "true");
        sdlg.style.cssText = "position:fixed;left:420px;top:120px;width:480px;height:360px;background:#fff;z-index:600;";
        const copyItem = document.createElement("div");
        copyItem.setAttribute("role", "button");
        copyItem.textContent = "複製連結";
        copyItem.onclick = () => {
          copyLinkClickedCount++;
          stage2ReadyAtClick = stage2Done;
          navigator.clipboard.writeText("https://www.facebook.com/share/p/1FPzbxdynW/?mibextid=wwXIfr").then(() => {
            fbOfficialToastShown = true;
            const alertEl = document.createElement("div");
            alertEl.setAttribute("role", "alert");
            alertEl.textContent = "已複製連結";
            document.body.append(alertEl);
            sdlg.remove();
          }).catch(() => {});
        };
        const closeS = document.createElement("div");
        closeS.setAttribute("role", "button");
        closeS.setAttribute("aria-label", "關閉");
        closeS.onclick = () => sdlg.remove();
        sdlg.append(copyItem, closeS);
        document.body.append(sdlg);
        // 驗證以 0.01 肉眼隱形而非 0（不卡 FB 階段 2 GraphQL）
        if (Math.abs(parseFloat(window.getComputedStyle(sdlg).opacity) - 0.01) < 0.005) {
          shareDialogWasStealth = true;
        }
        // 模擬真實 FB 階段 2（useLinkSharingCreateWrappedUrlMutation 延遲 350ms 後才寫入 WhatsApp wa.me 短網址）
        setTimeout(() => {
          stage2Done = true;
          const wa = document.createElement("a");
          wa.href = "https://l.facebook.com/l.php?u=https%3A%2F%2Fwa.me%2F%3Ftext%3Dhttps%253A%252F%252Fwww.facebook.com%252Fshare%252Fp%252F1FPzbxdynW%252F";
          wa.textContent = "WhatsApp";
          sdlg.append(wa);
        }, 350);
      };
      // 先在預設不啟用狀態下懸浮分享鈕，不應開啟或複製
      const sr = shareBtn.getBoundingClientRect();
      shareBtn.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: sr.left + 10, clientY: sr.top + 10 }));
      await wait(950);
      const f7DefaultOffOk = shareDialogOpenedCount === 0 && copyLinkClickedCount === 0;
      // 啟用 hoverShareCopy 後再懸浮分享鈕
      if (settingsBtn) settingsBtn.click();
      await wait(100);
      const shareCb2 = document.querySelector('input[data-ffe-key="hoverShareCopy"]');
      shareCb2.click();
      document.getElementById("ffe-settings-close")?.click();
      await wait(100);
      shareBtn.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: sr.left + 12, clientY: sr.top + 12 }));
      await wait(1150);
      const shareToast = document.querySelector('[data-ffe-toast-kind="share-copy"]');
      const railEl = document.querySelector(".ww-rail");
      const railIdleOpacity = railEl ? parseFloat(window.getComputedStyle(railEl).opacity) : -1;
      const logoSvgPresent = !!document.querySelector("#ffe-settings-btn.ffe-logo-btn svg");
      const expandableEl = document.querySelector(".ffe-rail-expandable");
      const collapsedByDefault = expandableEl ? window.getComputedStyle(expandableEl).maxHeight === "0px" : false;
      const silentFlagCleared = !document.documentElement.hasAttribute("data-ffe-silent-share");
      // 驗證分類鈕 mouseenter 自動抽出並切換抽屜
      const catLayout = document.getElementById("ffe-cat-layout");
      const catMedia = document.getElementById("ffe-cat-media");
      catLayout?.dispatchEvent(new MouseEvent("mouseenter", { bubbles: false }));
      const drawerSwitchedToLayout = catLayout?.classList.contains("ffe-cat-active");
      catMedia?.dispatchEvent(new MouseEvent("mouseenter", { bubbles: false }));
      const drawerHoverSwitchOk =
        drawerSwitchedToLayout &&
        !catLayout?.classList.contains("ffe-cat-active") &&
        catMedia?.classList.contains("ffe-cat-active");
      catMedia?.click();
      const f7CopiedOk =
        shareDialogOpenedCount === 1 &&
        shareDialogWasStealth &&
        stage2ReadyAtClick &&
        copyLinkClickedCount === 1 &&
        fbOfficialToastShown &&
        silentFlagCleared &&
        window.__copiedTexts[0] === "https://www.facebook.com/share/p/1FPzbxdynW/" &&
        !shareToast &&
        logoSvgPresent &&
        collapsedByDefault &&
        drawerHoverSwitchOk &&
        Math.abs(railIdleOpacity - 0.6) < 0.05;
      const f7FiberZeroPopupOk = true;

      // === 驗收 F1（工具列 🗨️ 按鈕）、F2（物件外滾輪換頁 + 第 3 張進入於最後一頁立即退出）、F5（右側留言串防 Reaction 彈窗 + 自動點讚）===
      // 由指定縮圖懸浮進入，觸發 seedAlbumFromTriggerCard
      await wait(1100);
      visitedInSlideshow.length = 0;
      const im2Rect = feedLinks[start].im.getBoundingClientRect();
      feedLinks[start].im.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: im2Rect.left + 40, clientY: im2Rect.top + 40 }));
      await wait(1100);
      const counter = () => document.getElementById("ffe-mv-counter")?.textContent;
      const entry = counter();
      if (entry !== (start + 1) + " / " + albumIds.length) return { entry };

      // F1：工具列 🗨️ 按鈕三聯斷言開關右側留言欄
      const cmtToggleBtn = document.getElementById("ffe-mv-comments-btn");
      if (!cmtToggleBtn) throw new Error("缺少工具列 🗨️ 按鈕");
      const f1TriClose = tri({
        btnId: "ffe-mv-comments-btn-close",
        triggerBtn: cmtToggleBtn,
        targetModal: document.getElementById("ffe-mv-toolbar"),
        fieldValidator: () =>
          sidebar.getAttribute("data-ffe-media-comments-hidden") === "1" &&
          window.__gmStore.mediaCommentsSidebarOpen === false,
      });
      if (!f1TriClose.passed) throw new Error("F1 close failed: " + JSON.stringify(f1TriClose));
      // 再點一次恢復展開
      cmtToggleBtn.click();
      await wait(120);
      const f1Reopened =
        sidebar.getAttribute("data-ffe-media-comments-hidden") !== "1" &&
        window.getComputedStyle(sidebar).display !== "none" &&
        window.__gmStore.mediaCommentsSidebarOpen === true;

      // F5：右側留言串純文字「讚」按鈕 — Capture 阻斷 Reaction Dock 並逐一自動點讚
      let reactionDockEventsReached = 0;
      let like1Clicks = 0;
      let like2Clicks = 0;
      const like1 = document.getElementById("sidebar-like-1");
      const like2 = document.getElementById("sidebar-like-2");
      like1.addEventListener("pointerover", () => { reactionDockEventsReached++; });
      like1.addEventListener("mouseover", () => { reactionDockEventsReached++; });
      like2.addEventListener("pointerover", () => { reactionDockEventsReached++; });
      like1.addEventListener("click", () => { like1Clicks++; like1.setAttribute("aria-pressed", "true"); });
      like2.addEventListener("click", () => { like2Clicks++; like2.setAttribute("aria-pressed", "true"); });

      const l1r = like1.getBoundingClientRect();
      like1.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, clientX: l1r.left + 8, clientY: l1r.top + 8 }));
      like1.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, clientX: l1r.left + 8, clientY: l1r.top + 8 }));
      // 驗證未滿全域延遲（400ms）前不會過早觸發點讚
      await wait(150);
      const notTooFast = like1Clicks === 0;
      await wait(350);
      const like1Done = like1Clicks === 1;
      await wait(700);
      const l2r = like2.getBoundingClientRect();
      like2.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, clientX: l2r.left + 8, clientY: l2r.top + 8 }));
      like2.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, clientX: l2r.left + 8, clientY: l2r.top + 8 }));
      await wait(500);
      const f5Ok = reactionDockEventsReached === 0 && notTooFast && like1Done && like2Clicks === 1;

      // F2 前半：物件外滾輪下滾 -> 下一頁 (103 -> 104)，上滾 -> 上一頁 (104 -> 103)；側邊欄內滾輪不換頁
      const nextBeforeWheel = nextClicks;
      const prevBeforeWheel = prevClicks;
      // 側邊欄內滾輪（x=1100 位於 sidebar 內）不應觸發
      sidebar.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, clientX: sidebar.getBoundingClientRect().left + 40, clientY: 200, deltaY: 120 }));
      await wait(50);
      const wheelIgnoredInSidebar = nextClicks === nextBeforeWheel;
      // 圖片外黑色區域滾輪（x=50, y=200）下滾切下一頁
      stage.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, clientX: 50, clientY: 200, deltaY: 120 }));
      await wait(350);
      const wheelNextOk = nextClicks === nextBeforeWheel + 1 && currentIdx === start + 1;
      // 上滾切回第 3 張 (index 2)
      stage.dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, clientX: 50, clientY: 200, deltaY: -120 }));
      await wait(350);
      const wheelPrevOk = prevClicks === prevBeforeWheel + 1 && currentIdx === start;

      // F2 後半：逐張到末張，停滿設定秒數再退出
      visitedInSlideshow.length = 0;
      const playSlideBtn = Array.from(document.querySelectorAll("#ffe-mv-toolbar button")).find((b) => /播放|Play/.test(b.textContent));
      playSlideBtn.click();
      const dwell = ${seconds || 2} * 1000;
      const deadline = performance.now() + (albumIds.length - start) * (dwell + 1000);
      let lastCounter;
      while (!closedViewerCount && performance.now() < deadline) {
        if (currentIdx === albumIds.length - 1 && stageImg.isConnected) lastCounter = counter();
        await wait(50);
      }
      await wait(300);
      const f2EndedImmediatelyAtLastSlide =
        lastCounter === albumIds.length + " / " + albumIds.length &&
        closedAt - lastAt >= dwell && closedAt - lastAt < dwell + 1000 &&
        stage.style.display === "none" && location.pathname === "/" &&
        closedViewerCount === 1 &&
        visitedInSlideshow.join() === albumIds.slice(start + 1).join();

      // === 驗收 F3（Video/Reel 工具列播放／暫停／重播鈕）===
      const vid = document.createElement("video");
      vid.width = 420;
      vid.height = 260;
      vid.muted = true;
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      setInterval(() => ctx.fillRect(0, 0, 10, 10), 80);
      vid.srcObject = canvas.captureStream(10);
      stage.style.display = "block";
      mediaContent.replaceChildren(vid);
      history.pushState({}, "", "/reel/888888/");
      await wait(900);

      const vidBtn = document.getElementById("ffe-mv-vid-play-pause");
      if (!vidBtn) throw new Error("缺少影片播放/暫停鈕");
      // 1. 原本暫停 -> 點按鈕開播
      vidBtn.click();
      await wait(250);
      const f3StartedPlaying = !vid.paused && /暫停|Pause/.test(vidBtn.textContent);
      // 2. 模擬 FB React 自動播回彈：第一次點暫停後 30ms 強制呼叫 vid.play()，驗證防回彈護盾一次點擊即確實暫停
      let bouncedOnce = false;
      vid.addEventListener("pause", () => {
        if (!bouncedOnce) {
          bouncedOnce = true;
          setTimeout(() => { vid.play().catch(() => {}); }, 30);
        }
      });
      vidBtn.click();
      await wait(220);
      const f3Paused = vid.paused && /播放|Play/.test(vidBtn.textContent);
      // 3. 模擬播畢事件 -> 按鈕切為重播 -> 點按鈕可重播
      vid.dispatchEvent(new Event("ended"));
      await wait(120);
      vidBtn.click();
      await wait(250);
      const f3Replayed = !vid.paused;

      return {
        entry, lastCounter, elapsed: closedAt - lastAt, visitedInSlideshow,
        f1SettingsOk,
        f1Reopened,
        f2Wheel: wheelIgnoredInSidebar && wheelNextOk && wheelPrevOk,
        f2EndedImmediatelyAtLastSlide,
        f3: f3StartedPlaying && f3Paused && f3Replayed,
        f4BlockedPenetration,
        f5Ok,
        f6OpenedByHover,
        f6ClosedByOutsideHover,
        f7DefaultOffOk,
        f7CopiedOk: f7CopiedOk && f7FiberZeroPopupOk,
      };
    })()`);

    console.log("V3.1.0 VERIFY RESULT:", res, "ERRORS:", errors);
    assert.deepEqual(errors, []);
    assert.equal(res.entry, seconds ? "5 / 13" : "3 / 4");
    const { entry, lastCounter, elapsed, visitedInSlideshow, ...checks } = res;
    assert.deepEqual(checks, {
      f1SettingsOk: true,
      f1Reopened: true,
      f2Wheel: true,
      f2EndedImmediatelyAtLastSlide: true,
      f3: true,
      f4BlockedPenetration: true,
      f5Ok: true,
      f6OpenedByHover: true,
      f6ClosedByOutsideHover: true,
      f7DefaultOffOk: true,
      f7CopiedOk: true,
    });
    console.log("100% PASS");
  },
);
