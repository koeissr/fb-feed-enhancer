// === 官方媒體頁頂部工具列 ===
function createMvButton(text, title, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = text;
  btn.title = title;
  Object.assign(btn.style, {
    padding: "4px 9px",
    borderRadius: "8px",
    border: "1px solid #CBD5E0",
    background: "#F7F8FA",
    color: "#2D3748",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    lineHeight: "1.2",
    whiteSpace: "nowrap",
    display: "inline-flex",
    alignItems: "center",
    gap: "3px",
  });
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    onClick(e);
  });
  return btn;
}

function updateToolbarIndicators() {
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
  const kind = getNativeMediaRouteKind();
  const isPhoto = kind === "photo";
  const isVideo = kind === "video" || kind === "reel";
  const isSingle = isSingleMediaView(kind);
  for (const btn of mvState.toolbar?.querySelectorAll("[data-ffe-media-setting]") || []) {
    const key = btn.dataset.ffeMediaSetting;
    const active = !!state.buttons[key];
    btn.setAttribute("aria-pressed", String(active));
    btn.style.background = active ? "#769181" : "#F7F8FA";
    btn.style.color = active ? "#FFFFFF" : "#2D3748";
    btn.style.display = key === "imageLightbox" || isVideo ? "inline-flex" : "none";
  }

  if (mvState.counterEl) {
    const showCounter = !isSingle && (isPhoto || kind === "video") && mvState.albumTotal > 0;
    mvState.counterEl.style.display = showCounter ? "inline-flex" : "none";
    mvState.counterEl.textContent = showCounter ? `${mvState.albumIndex} / ${mvState.albumTotal}` : "";
  }
  if (mvState.autoPlayBtn) {
    mvState.autoPlayBtn.style.display = (!isSingle && (isPhoto || kind === "video")) ? "inline-flex" : "none";
    mvState.autoPlayBtn.textContent = mvState.photoAutoActive ? (isZh ? "⏸️ 暫停" : "⏸️ Pause") : (isZh ? "▶️ 播放" : "▶️ Play");
    mvState.autoPlayBtn.style.background = mvState.photoAutoActive ? "#7D9D8B" : "#F7F8FA";
    mvState.autoPlayBtn.style.color = mvState.photoAutoActive ? "#FFFFFF" : "#2D3748";
    mvState.autoPlayBtn.style.borderColor = mvState.photoAutoActive ? "#7D9D8B" : "#CBD5E0";
  }
  if (mvState.secBtn) {
    mvState.secBtn.style.display = (!isSingle && isPhoto) ? "inline-flex" : "none";
    const sec = Number(state.settings.lightboxPhotoAutoSec) === 5 ? 5 : 2;
    mvState.secBtn.textContent = isZh ? `⏱️ ${sec}秒` : `⏱️ ${sec}s`;
  }
  if (mvState.scaleEl) {
    mvState.scaleEl.style.display = isPhoto ? "inline-flex" : "none";
    mvState.scaleEl.textContent = `${Math.round(mvState.scale * 100)}%`;
  }
  if (mvState.rotateBtn) mvState.rotateBtn.style.display = isPhoto ? "inline-flex" : "none";
  if (mvState.resetBtn) mvState.resetBtn.style.display = isPhoto ? "inline-flex" : "none";
  if (mvState.vidControlsEl) mvState.vidControlsEl.style.display = isVideo ? "inline-flex" : "none";
  if (mvState.vidPlayPauseBtn && isVideo) {
    const v = findPrimaryNativeVideo();
    const isPlaying = !!(v && !v.paused && !v.ended);
    const isAtEnd = !!(v && (v.ended || (Number.isFinite(v.duration) && v.duration > 1 && v.currentTime >= v.duration - 0.5) || (typeof endedPausedVideos !== "undefined" && endedPausedVideos.has(v))));
    if (isPlaying) {
      mvState.vidPlayPauseBtn.textContent = isZh ? "⏸️ 暫停" : "⏸️ Pause";
      mvState.vidPlayPauseBtn.style.background = "#F7F8FA";
      mvState.vidPlayPauseBtn.style.color = "#2D3748";
      mvState.vidPlayPauseBtn.style.borderColor = "#CBD5E0";
    } else if (isAtEnd) {
      mvState.vidPlayPauseBtn.textContent = isZh ? "🔄 重播" : "🔄 Replay";
      mvState.vidPlayPauseBtn.style.background = "#7D9D8B";
      mvState.vidPlayPauseBtn.style.color = "#FFFFFF";
      mvState.vidPlayPauseBtn.style.borderColor = "#7D9D8B";
    } else {
      mvState.vidPlayPauseBtn.textContent = isZh ? "▶️ 播放" : "▶️ Play";
      mvState.vidPlayPauseBtn.style.background = "#7D9D8B";
      mvState.vidPlayPauseBtn.style.color = "#FFFFFF";
      mvState.vidPlayPauseBtn.style.borderColor = "#7D9D8B";
    }
  }
  if (mvState.vidVolLabelEl) {
    mvState.vidVolLabelEl.textContent = `${Math.round(state.settings.volume * 100)}%`;
  }
  if (mvState.vidSpeedLabelEl) {
    const rate = Number(state.settings.playbackRate) || 1;
    mvState.vidSpeedLabelEl.textContent = `${rate.toFixed(2).replace(/\.00$/, ".0").replace(/(\.\d)0$/, "$1")}x`;
  }
  if (mvState.vidLoopBtn) {
    mvState.vidLoopBtn.style.display = isSingle ? "none" : "inline-flex";
    const loopOn = !!state.settings.lightboxVideoLoop;
    mvState.vidLoopBtn.textContent = loopOn ? (isZh ? "🔁 循環" : "🔁 Loop") : (isZh ? "⏭️ 單次" : "⏭️ Once");
    mvState.vidLoopBtn.style.background = loopOn ? "#7D9D8B" : "#F7F8FA";
    mvState.vidLoopBtn.style.color = loopOn ? "#FFFFFF" : "#2D3748";
    mvState.vidLoopBtn.style.borderColor = loopOn ? "#7D9D8B" : "#CBD5E0";
  }
  if (mvState.commentsBtn) {
    const showComments = isPhoto || kind === "video";
    mvState.commentsBtn.style.display = showComments ? "inline-flex" : "none";
    const sidebarOpen = typeof isMediaCommentsSidebarOpenPref === "function" ? isMediaCommentsSidebarOpenPref() : true;
    mvState.commentsBtn.setAttribute("aria-pressed", sidebarOpen ? "true" : "false");
    mvState.commentsBtn.style.background = sidebarOpen ? "#7D9D8B" : "#F7F8FA";
    mvState.commentsBtn.style.color = sidebarOpen ? "#FFFFFF" : "#2D3748";
    mvState.commentsBtn.style.borderColor = sidebarOpen ? "#7D9D8B" : "#CBD5E0";
  }
  if (mvState.pipBtn) mvState.pipBtn.style.display = isVideo ? "inline-flex" : "none";
}

function ensureNativeToolbarDom() {
  if (mvState.toolbar && mvState.toolbar.isConnected) return mvState.toolbar;
  if (!document.body) return null;
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;

  const bar = document.createElement("div");
  bar.id = "ffe-mv-toolbar";
  bar.setAttribute("data-ffe-ui", "1");
  Object.assign(bar.style, {
    position: "fixed",
    top: "12px",
    left: "38%",
    transform: "translateX(-50%)",
    zIndex: String(MV_TOOLBAR_ZINDEX),
    display: "none",
    alignItems: "center",
    gap: "6px",
    padding: "6px 10px",
    borderRadius: "999px",
    background: "rgba(247, 248, 250, 0.94)",
    border: "1px solid #CBD5E0",
    boxShadow: "0 6px 20px rgba(45, 55, 72, 0.22)",
    backdropFilter: "blur(6px)",
    transition: "left 0.16s ease-out",
    fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif",
  });

  const counterEl = document.createElement("span");
  counterEl.id = "ffe-mv-counter";
  Object.assign(counterEl.style, {
    fontSize: "12px",
    fontWeight: "700",
    color: "#2D3748",
    background: "#EDF2F7",
    border: "1px solid #CBD5E0",
    borderRadius: "6px",
    padding: "2px 7px",
    fontFamily: "ui-monospace,monospace",
    display: "none",
    alignItems: "center",
    whiteSpace: "nowrap",
  });

  const autoPlayBtn = createMvButton(
    isZh ? "▶️ 播放" : "▶️ Play",
    isZh ? "點擊圖片亦可切換自動播放／暫停（預設暫停）" : "Toggle photo autoplay (click photo also toggles)",
    () => togglePhotoAutoplay(),
  );

  const secBtn = createMvButton(
    isZh ? "⏱️ 2秒" : "⏱️ 2s",
    isZh ? "切換自動播放間隔：2秒 ↔ 5秒" : "Switch autoplay interval: 2s ↔ 5s",
    () => {
      const next = Number(state.settings.lightboxPhotoAutoSec) === 5 ? 2 : 5;
      state.settings.lightboxPhotoAutoSec = next;
      GM_setValue("lightboxPhotoAutoSec", next);
      if (mvState.photoAutoActive) scheduleNextPhotoStep();
      updateToolbarIndicators();
    },
  );

  const scaleEl = document.createElement("span");
  Object.assign(scaleEl.style, {
    fontSize: "11.5px",
    fontWeight: "700",
    color: "#6B8E9F",
    fontFamily: "ui-monospace,monospace",
    minWidth: "40px",
    textAlign: "center",
  });

  const rotateBtn = createMvButton(
    isZh ? "↻ 旋轉" : "↻ Rotate",
    isZh ? "順時針旋轉 90°" : "Rotate 90°",
    () => {
      mvState.rotation = (mvState.rotation + 90) % 360;
      applyNativePhotoTransform();
    },
  );

  const resetBtn = createMvButton(
    isZh ? "↺ 重置" : "↺ Reset",
    isZh ? "還原縮放與角度" : "Reset zoom & rotation",
    () => resetNativePhotoTransform(),
  );

  // 影片控制群組
  const vidControlsEl = document.createElement("div");
  Object.assign(vidControlsEl.style, { display: "none", alignItems: "center", gap: "4px" });

  function makeAdjustment(text, title, adjust) {
    return createMvButton(text, title, () => {
      adjust();
      updateToolbarIndicators();
    });
  }

  function makeIndicator() {
    const label = document.createElement("span");
    Object.assign(label.style, {
      fontSize: "11.5px", fontWeight: "700", color: "#6B8E9F",
      fontFamily: "ui-monospace,monospace", minWidth: "34px", textAlign: "center",
    });
    return label;
  }

  function changeVolume(delta) {
    adjustVolume(delta);
    if (state.settings.volume > 0) unmuteVideoViaNativeButton(findPrimaryNativeVideo());
  }

  const vidPlayPauseBtn = createMvButton(
    isZh ? "▶️ 播放" : "▶️ Play",
    isZh ? "播放／暫停／重播目前影片" : "Play / Pause / Replay current video",
    () => {
      if (typeof togglePrimaryNativeVideoPlayback === "function") {
        togglePrimaryNativeVideoPlayback();
      }
    },
  );
  vidPlayPauseBtn.id = "ffe-mv-vid-play-pause";

  const volDownBtn = makeAdjustment("🔊−", isZh ? "降低音量" : "Volume down", () => changeVolume(-0.1));
  const volUpBtn = makeAdjustment("+", isZh ? "提高音量" : "Volume up", () => changeVolume(0.1));
  const spdDownBtn = makeAdjustment("⏩−", isZh ? "降低倍速" : "Speed down", () => adjustPlaybackSpeed(-SPEED_STEP));
  const spdUpBtn = makeAdjustment("+", isZh ? "提高倍速" : "Speed up", () => adjustPlaybackSpeed(SPEED_STEP));
  const vidVolLabelEl = makeIndicator();
  const vidSpeedLabelEl = makeIndicator();

  const vidLoopBtn = createMvButton(
    isZh ? "⏭️ 單次" : "⏭️ Once",
    isZh ? "切換影片循環播放" : "Toggle video loop",
    () => {
      if (isSingleMediaView()) return;
      state.settings.lightboxVideoLoop = !state.settings.lightboxVideoLoop;
      GM_setValue("lightboxVideoLoop", state.settings.lightboxVideoLoop);
      const v = findPrimaryNativeVideo();
      if (v) v.loop = !!state.settings.lightboxVideoLoop;
      updateToolbarIndicators();
    },
  );

  // 全域開關沿用原設定鍵，與目前影片的數值調整、檢視器循環分開顯示。
  function makeGlobalToggle(text, key, title, apply = null) {
    const btn = createMvButton(text, title, () => {
      state.buttons[key] = !state.buttons[key];
      GM_setValue(key + "Enabled", state.buttons[key]);
      apply?.();
      syncSettingsModalValues();
      updateToolbarIndicators();
    });
    btn.dataset.ffeMediaSetting = key;
    return btn;
  }
  const volumeToggle = makeGlobalToggle(
    isZh ? "🔊 統一音量" : "🔊 Global volume", "volume",
    isZh ? "啟用／停用全域音量控制與靜音聯動" : "Toggle global volume control",
    () => {
      if (state.buttons.volume) refreshVideoList();
      syncNativeMuteButton(!!state.buttons.volume);
    },
  );
  const speedToggle = makeGlobalToggle(
    isZh ? "⏩ 統一倍速" : "⏩ Global speed", "speed",
    isZh ? "啟用／停用全域倍速控制" : "Toggle global playback speed",
    () => applySpeedToAllVideos(),
  );
  const hotkeysToggle = makeGlobalToggle(
    isZh ? "⌨️ 快捷鍵" : "⌨️ Hotkeys", "videoHotkeys",
    isZh ? "影片快捷鍵開關（←/→ 快退快進 5 秒、[/] 倍速、P 子母畫面、F 全螢幕）" : "Toggle video hotkeys (arrows, brackets, P, F)",
  );
  hotkeysToggle.id = "ffe-mv-hotkeys";
  const pauseEndToggle = makeGlobalToggle(
    isZh ? "⏹ 播完暫停" : "⏹ Pause at end", "reelPauseOnEnd",
    isZh ? "所有影片播完自動暫停，停用時恢復原生循環政策" : "Pause all videos at end",
    () => {
      for (const video of document.querySelectorAll("video")) applyReelLoopPolicyTo(video);
    },
  );
  const hoverToggle = makeGlobalToggle(
    isZh ? "🎞️ 懸停開啟" : "🎞️ Hover viewer", "imageLightbox",
    isZh ? "啟用／停用懸停開啟媒體檢視器，觸發模式與毫秒延遲請至進階設定" : "Toggle hover viewer. Configure delay in advanced settings",
    () => {
      clearHoverTriggerTimer();
      hideZoomTriggerButton();
    },
  );
  vidControlsEl.append(vidPlayPauseBtn, volumeToggle, volDownBtn, vidVolLabelEl, volUpBtn, speedToggle, spdDownBtn, vidSpeedLabelEl, spdUpBtn, hotkeysToggle, pauseEndToggle, vidLoopBtn);

  const commentsBtn = createMvButton(
    isZh ? "💬 留言" : "💬 Comments",
    isZh ? "開關右側留言側邊欄（與 Reel 同步）" : "Toggle comments sidebar (synced with Reels)",
    () => {
      if (typeof toggleMediaCommentsSidebar === "function") {
        toggleMediaCommentsSidebar();
      }
    },
  );
  commentsBtn.id = "ffe-mv-comments-btn";

  const pipBtn = createMvButton(
    isZh ? "🖼️ 子母畫面" : "🖼️ PiP",
    isZh ? "切換子母畫面（PiP）" : "Toggle Picture-in-Picture",
    () => {
      if (typeof togglePictureInPicture === "function") {
        togglePictureInPicture();
      }
    },
  );

  const downloadBtn = createMvButton(
    isZh ? "⬇️ 下載" : "⬇️ Download",
    isZh ? "一鍵下載目前圖片／影片" : "One-click download media",
    () => handleOneClickDownload(),
  );

  const closeBtn = createMvButton(
    "✕",
    isZh ? "關閉檢視（或雙擊背景／按 ESC）" : "Close viewer (or double-click / ESC)",
    () => closeNativeMediaViewer(),
  );

  bar.append(counterEl, autoPlayBtn, secBtn, scaleEl, rotateBtn, resetBtn, vidControlsEl, hoverToggle, commentsBtn, pipBtn, downloadBtn, closeBtn);
  document.body.appendChild(bar);

  // 圖片／影片中央下方導覽列（將左右兩側 < / > 移至中央下方）
  const bottomNavEl = document.createElement("div");
  bottomNavEl.id = "ffe-mv-bottom-nav";
  bottomNavEl.setAttribute("data-ffe-ui", "1");
  Object.assign(bottomNavEl.style, {
    position: "fixed",
    bottom: "18px",
    left: "38%",
    transform: "translateX(-50%)",
    zIndex: String(MV_TOOLBAR_ZINDEX),
    display: "none",
    alignItems: "center",
    gap: "12px",
    padding: "5px 12px",
    borderRadius: "999px",
    background: "rgba(247, 248, 250, 0.92)",
    border: "1px solid #CBD5E0",
    boxShadow: "0 6px 18px rgba(45, 55, 72, 0.22)",
    backdropFilter: "blur(6px)",
  });
  const bottomPrevBtn = createMvButton(
    "‹",
    isZh ? "上一張（←）" : "Previous (←)",
    () => clickNativePrevMediaButton(),
  );
  const bottomNextBtn = createMvButton(
    "›",
    isZh ? "下一張（→）" : "Next (→)",
    () => {
      clearEndExitTimer();
      clickNativeNextMediaButton();
    },
  );
  Object.assign(bottomPrevBtn.style, { fontSize: "18px", padding: "2px 14px", fontWeight: "700" });
  Object.assign(bottomNextBtn.style, { fontSize: "18px", padding: "2px 14px", fontWeight: "700" });
  bottomNavEl.append(bottomPrevBtn, bottomNextBtn);
  document.body.appendChild(bottomNavEl);

  mvState.toolbar = bar;
  mvState.counterEl = counterEl;
  mvState.autoPlayBtn = autoPlayBtn;
  mvState.secBtn = secBtn;
  mvState.scaleEl = scaleEl;
  mvState.rotateBtn = rotateBtn;
  mvState.resetBtn = resetBtn;
  mvState.vidControlsEl = vidControlsEl;
  mvState.vidPlayPauseBtn = vidPlayPauseBtn;
  mvState.vidVolLabelEl = vidVolLabelEl;
  mvState.vidSpeedLabelEl = vidSpeedLabelEl;
  mvState.vidLoopBtn = vidLoopBtn;
  mvState.commentsBtn = commentsBtn;
  mvState.pipBtn = pipBtn;
  mvState.downloadBtn = downloadBtn;
  mvState.closeBtn = closeBtn;
  mvState.bottomNavEl = bottomNavEl;
  mvState.bottomPrevBtn = bottomPrevBtn;
  mvState.bottomNextBtn = bottomNextBtn;
  return bar;
}
