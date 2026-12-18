// 分層教學內容與狀態獨立於呈現，供本地單元測試使用。
const TUTORIAL_VERSION = 1;
const tutorialUI = { root: null, timer: 0, watch: 0, target: null, restore: null, href: "", locale: "", keyHandler: null };
function tutorialText(zh, en) { return isZhLocale() ? zh : en; }
function getTutorialContext() {
  const kind = getNativeMediaRouteKind();
  return {
    kind: kind || "feed",
    single: kind ? isSingleMediaView(kind) : false,
    nav: !!(kind && (findNativeNavButton("next") || findNativeNavButton("prev"))),
    delay: clampHoverTriggerDelay(state.settings.imageLightboxDelay),
    hover: !!state.buttons.imageLightbox,
    mode: state.settings.imageLightboxMode,
    comments: !!state.buttons.hoverCommentDialog,
    share: !!state.buttons.hoverShareCopy,
    sec: Number(state.settings.lightboxPhotoAutoSec) === 5 ? 5 : 2,
  };
}
function tutorialContextKey(ctx) {
  return ctx.kind === "feed" || ctx.kind === "reel" ? ctx.kind : ctx.kind + (ctx.single ? "-single" : "-album");
}
function tutorialStorageKey(ctx) { return "ffeTutorialV" + TUTORIAL_VERSION + ":" + tutorialContextKey(ctx); }
function tutorialWasSeen(ctx) { return !!GM_getValue(tutorialStorageKey(ctx), false); }
function saveTutorialProgress(ctx, result) {
  if (result === "completed" || result === "skipped") GM_setValue(tutorialStorageKey(ctx), result);
}
function getTutorialSteps(ctx, zh = isZhLocale()) {
  const t = (a, b) => zh ? a : b;
  const step = (title, body, target) => ({ title, body, target });
  const enabled = value => value ? t("已啟用", "Enabled") : t("未啟用", "Disabled");
  if (ctx.kind === "feed") return [
    step(t("先從增強器開始", "Start with Enhancer"),
      t("點擊右上角增強器，在「版面排版」調整欄數與卡片高度。隨時可從這裡開啟操作指南。",
        "Click Enhancer at the top right. Use Layout & Columns to adjust columns and card height. The operation guide is always available here."), "brand"),
    step(t("懸停開啟圖片與影片", "Open photos and videos"),
      t("媒體檢視器：" + enabled(ctx.hover) + "。觸發方式：" + (ctx.mode === "shift" ? "Shift＋懸停" : ctx.mode === "button" ? "點擊放大鏡" : "靜止懸停") + "。目前延遲 " + ctx.delay + "ms，可到進階設定調整。",
        "Media viewer: " + enabled(ctx.hover) + ". Trigger: " + (ctx.mode === "shift" ? "Shift + hover" : ctx.mode === "button" ? "click the magnifier" : "still hover") + ". Current delay: " + ctx.delay + "ms. Change it in Advanced settings."), "brand"),
    step(t("留言與分享的懸停功能", "Hover actions for comments and sharing"),
      t("留言對話窗：" + enabled(ctx.comments) + "；分享複製連結：" + enabled(ctx.share) + "（預設關閉）。啟用後依 " + ctx.delay + "ms 懸停觸發，可在進階設定切換。教學不會代你複製或點讚。",
        "Comment dialog: " + enabled(ctx.comments) + "; copy share link: " + enabled(ctx.share) + " (off by default). Enabled actions use the " + ctx.delay + "ms hover delay. Change them in Advanced settings. This tutorial never copies links or likes posts for you."), "brand"),
  ];
  const steps = [step(t("先學會返回", "Know how to exit"),
    ctx.single
      ? t("單張照片、單一影片或 Reel：在媒體主體單擊即可返回上一頁。避開影片底部原生播放控制列。也可使用頂部關閉按鈕。",
          "Single photo, single video or Reel: click the media itself to return to the previous page. Avoid the video's native controls at the bottom. You can also use Close in the top toolbar.")
      : t("多圖／多影音貼文：在媒體主體雙擊返回上一頁，或使用頂部關閉按鈕。單擊會啟動或暫停輪播。",
          "Multi-item post: double-click the media itself to return to the previous page, or use Close in the top toolbar. A single click starts or pauses the slideshow."), "media")];
  if (ctx.kind === "photo") steps.push(step(t("圖片內縮放，空白區切頁", "Zoom inside, navigate outside"),
    t("游標在圖片內時，滾輪縮放，放大後可拖曳平移。" + (ctx.nav ? "移到圖片外空白區，向下滾切下一張、向上滾切上一張。" : "目前沒有可用的上／下一張導覽。") + "留言欄仍保留正常捲動。",
      "Use the wheel inside the photo to zoom, then drag to pan." + (ctx.nav ? " In the empty area outside the photo, scroll down for next and up for previous." : " No previous/next navigation is currently available.") + " The comments sidebar keeps normal scrolling."), "media"));
  else if (ctx.kind === "video" && ctx.nav) steps.push(step(t("影片外空白區切頁", "Navigate outside the video"),
    t("游標移到影片外空白區，向下滾切下一項、向上滾切上一項。影片內不提供圖片縮放；留言欄與播放控制列保留原操作。",
      "In the empty area outside the video, scroll down for next and up for previous. Video does not use photo zoom. Comments and native playback controls retain their own behavior."), "media"));
  steps.push(step(t("認識頂部工具列", "Explore the top toolbar"),
    ctx.kind === "photo"
      ? t("可旋轉、還原及下載照片。" + (!ctx.single ? "單擊圖片切換輪播；目前每張停留 " + ctx.sec + " 秒，可切換 2 秒／5 秒，末張停滿後退出。" : ""),
          "Rotate, reset and download photos." + (!ctx.single ? " Click the photo to toggle the slideshow. Current interval: " + ctx.sec + "s. Choose 2s or 5s; the last photo stays for the full interval before exiting." : ""))
      : t("可播放／暫停、調整全域音量與倍速、切換子母畫面及下載。全域播完暫停與檢視器循環為不同開關，快捷鍵需先啟用。",
          "Play or pause, adjust global volume and speed, use Picture-in-Picture and download. Global pause-at-end and viewer looping are separate switches. Enable video hotkeys before using them."), "toolbar"));
  return steps;
}
function createTutorialSession(steps, finish) {
  let index = 0, closed = false;
  return {
    get index() { return index; },
    get current() { return steps[index]; },
    get closed() { return closed; },
    next() {
      if (closed) return;
      if (index < steps.length - 1) index++;
      else { closed = true; finish("completed"); }
    },
    back() { if (!closed) index = Math.max(0, index - 1); },
    skip() { if (!closed) { closed = true; finish("skipped"); } },
  };
}
function closeTutorial() {
  clearTimeout(tutorialUI.timer);
  clearInterval(tutorialUI.watch);
  tutorialUI.timer = tutorialUI.watch = 0;
  if (tutorialUI.keyHandler) document.removeEventListener("keydown", tutorialUI.keyHandler, true);
  tutorialUI.keyHandler = null;
  tutorialUI.target?.classList.remove("ffe-tutorial-target");
  tutorialUI.target = null;
  const focused = tutorialUI.root?.contains(document.activeElement);
  tutorialUI.root?.remove();
  tutorialUI.root = null;
  if (focused && tutorialUI.restore?.isConnected) tutorialUI.restore.focus();
}
function tutorialTarget(name, ctx) {
  if (name === "brand") return resources.settingsBtn;
  if (name === "toolbar") return mvState.toolbar;
  return ctx.kind === "photo" ? findPrimaryNativePhoto() : findPrimaryNativeVideo();
}
function canShowTutorial(ctx) {
  if (!state.isActivePage || document.hidden || document.getElementById("ffe-tutorial")) return false;
  if (ctx.kind !== getTutorialContext().kind) return false;
  const target = tutorialTarget(ctx.kind === "feed" ? "brand" : "media", ctx);
  if (!target?.isConnected || !target.getBoundingClientRect().width) return false;
  if (ctx.kind === "feed" && resources.panel?.classList.contains("ffe-brand-fallback")) return false;
  return ![...document.querySelectorAll('[role="dialog"],[aria-modal="true"],.ffe-modal-backdrop')]
    .some(el => !el.contains(target) && el.getBoundingClientRect().width > 0);
}
function createTutorialCard(manual) {
  closeTutorial();
  const root = document.createElement("section");
  root.id = "ffe-tutorial";
  root.className = "ffe-tutorial";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-label", tutorialText("Facebook 全能增強器操作指南", "FB Omni Enhancer operation guide"));
  tutorialUI.root = root;
  tutorialUI.restore = document.activeElement;
  tutorialUI.href = location.href;
  tutorialUI.locale = isZhLocale();
  document.body.append(root);
  tutorialUI.watch = setInterval(() => {
    if (!state.isActivePage || location.href !== tutorialUI.href || isZhLocale() !== tutorialUI.locale) {
      closeTutorial();
      if (state.isActivePage) queueTutorial();
    }
  }, 500);
  tutorialUI.keyHandler = e => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopImmediatePropagation();
      root.ffeOnEscape?.();
    }
  };
  document.addEventListener("keydown", tutorialUI.keyHandler, true);
  if (manual) root.tabIndex = -1;
  return root;
}
function tutorialButton(text, action) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = text;
  registerEventListener(btn, "click", action);
  return btn;
}
function showTutorial(ctx = getTutorialContext(), manual = false) {
  if (manual) closeAllDrawers();
  const steps = getTutorialSteps(ctx);
  const root = createTutorialCard(manual);
  if (ctx.kind !== "feed") {
    root.style.right = Math.max(12, window.innerWidth - getStageHorizontalCenter(ctx.kind) - 195) + "px";
  }
  const session = createTutorialSession(steps, result => {
    saveTutorialProgress(ctx, result);
    closeTutorial();
  });
  root.ffeOnEscape = () => session.skip();
  const render = () => {
    tutorialUI.target?.classList.remove("ffe-tutorial-target");
    const current = session.current;
    const heading = document.createElement("h2");
    heading.textContent = current.title + " (" + (session.index + 1) + "/" + steps.length + ")";
    const body = document.createElement("p");
    body.textContent = current.body;
    const actions = document.createElement("div");
    const back = tutorialButton(tutorialText("上一步", "Back"), () => { session.back(); render(); });
    back.disabled = session.index === 0;
    actions.append(back,
      tutorialButton(tutorialText("略過教學", "Skip tutorial"), () => session.skip()),
      tutorialButton(session.index === steps.length - 1 ? tutorialText("完成", "Done") : tutorialText("下一步", "Next"),
        () => { session.next(); if (!session.closed) render(); }));
    root.replaceChildren(heading, body, actions);
    const target = tutorialTarget(current.target, ctx);
    if (target?.isConnected) { target.classList.add("ffe-tutorial-target"); tutorialUI.target = target; }
  };
  render();
  registerEventListener(root, "keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); session.skip(); }
  });
  if (manual) root.focus();
}
function queueTutorial() {
  const ctx = getTutorialContext();
  if (tutorialUI.timer || tutorialUI.root || tutorialWasSeen(ctx)) return;
  tutorialUI.timer = setTimeout(() => {
    tutorialUI.timer = 0;
    if (tutorialContextKey(ctx) !== tutorialContextKey(getTutorialContext()) || !state.isActivePage) return;
    if (canShowTutorial(ctx)) showTutorial(getTutorialContext());
    else queueTutorial();
  }, 1500);
}
function openOperationGuide() {
  closeAllDrawers();
  const root = createTutorialCard(true);
  root.ffeOnEscape = closeTutorial;
  let tab = getTutorialContext().kind;
  const render = () => {
    const heading = document.createElement("h2");
    heading.textContent = tutorialText("操作指南", "Operation guide");
    const tabs = document.createElement("div");
    tabs.setAttribute("role", "group");
    tabs.setAttribute("aria-label", tutorialText("指南分類", "Guide categories"));
    for (const [key, zh, en] of [["feed", "動態牆", "Feed"], ["photo", "照片", "Photos"], ["video", "影片", "Video"], ["reel", "Reels", "Reels"], ["keys", "快捷鍵", "Hotkeys"]]) {
      const btn = tutorialButton(tutorialText(zh, en), () => { tab = key; render(); });
      btn.setAttribute("aria-pressed", String(tab === key));
      tabs.append(btn);
    }
    const content = document.createElement("div");
    if (tab === "keys") {
      const p = document.createElement("p");
      p.textContent = tutorialText("影片快捷鍵啟用後：←／→ 快退／快進 5 秒、[／] 調倍速、P 子母畫面、F 全螢幕。照片頁可按 R 旋轉、0 還原。輸入文字時不觸發這些快捷鍵。",
        "With video hotkeys enabled: arrows seek 5s, brackets change speed, P toggles PiP and F fullscreen. On photos, R rotates and 0 resets. These shortcuts do not run while typing.");
      content.append(p);
    } else {
      for (const single of tab === "photo" || tab === "video" ? [true, false] : [true]) {
        const ctx = { ...getTutorialContext(), kind: tab, single, nav: !single };
        if (tab === "photo" || tab === "video") {
          const h = document.createElement("h3");
          h.textContent = single ? tutorialText("單件媒體", "Single item") : tutorialText("多件貼文（有切頁按鈕時）", "Multi-item post (when navigation is available)");
          content.append(h);
        }
        for (const step of getTutorialSteps(ctx)) {
          const p = document.createElement("p");
          const strong = document.createElement("strong");
          strong.textContent = step.title + " — ";
          p.append(strong, document.createTextNode(step.body));
          content.append(p);
        }
      }
    }
    const footer = document.createElement("div");
    footer.append(tutorialButton(tutorialText("重播目前頁面教學", "Replay tutorial for this page"), () => showTutorial(getTutorialContext(), true)),
      tutorialButton(tutorialText("關閉", "Close"), closeTutorial));
    root.replaceChildren(heading, tabs, content, footer);
  };
  render();
  registerEventListener(root, "keydown", e => {
    if (e.key === "Escape") { e.stopPropagation(); closeTutorial(); }
  });
  root.focus();
}
