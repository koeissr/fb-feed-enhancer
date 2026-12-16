  const SPEED_MIN = 0.5;
  const SPEED_MAX = 3.0;
  const SPEED_STEP = 0.25;
  const SEEK_SECONDS = 5;
  const guardingSpeed = new WeakSet();
  const reelPausedAtEnd = new WeakMap();

  function clampSpeed(val) {
    const stepped = Math.round(val / SPEED_STEP) * SPEED_STEP;
    return Math.max(SPEED_MIN, Math.min(SPEED_MAX, Number(stepped.toFixed(2))));
  }

  function applySpeedTo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return;
    if (guardingSpeed.has(v)) return;
    const target = state.buttons.speed ? clampSpeed(state.settings.playbackRate) : 1.0;
    if (Math.abs(v.playbackRate - target) > 0.01) {
      guardingSpeed.add(v);
      try {
        v.playbackRate = target;
      } catch {
      } finally {
        guardingSpeed.delete(v);
      }
    }
  }

  function applySpeedToAllVideos() {
    if (!document.body) return;
    const list = document.querySelectorAll("video");
    for (let i = 0; i < list.length; i++) {
      applySpeedTo(list[i]);
    }
  }

  function adjustPlaybackSpeed(delta) {
    state.settings.playbackRate = clampSpeed(state.settings.playbackRate + delta);
    GM_setValue("playbackRate", state.settings.playbackRate);
    if (!state.buttons.speed) {
      state.buttons.speed = true;
      GM_setValue("speedEnabled", true);
      const speedBtn = document.getElementById("ffe-btn-speed");
      if (speedBtn) updateButtonStyle(speedBtn, true);
      updateCategoryDots();
    }
    applySpeedToAllVideos();
    updateNumericLabels();
  }

  function findPrimaryVideo() {
    if (!document.body) return null;
    // 1. 最優先：目前正在子母畫面 (PiP) 的影片
    if (document.pictureInPictureElement && document.pictureInPictureElement.tagName === "VIDEO") {
      return document.pictureInPictureElement;
    }
    // 2. 次優先：目前滑鼠正懸浮於播放畫面的影片
    if (typeof activeHoverVideo !== "undefined" && activeHoverVideo && activeHoverVideo.isConnected) {
      if (typeof isBlockedOrHiddenVideo !== "function" || !isBlockedOrHiddenVideo(activeHoverVideo)) {
        return activeHoverVideo;
      }
    }
    const list = Array.from(document.querySelectorAll("video")).filter(
      (v) => v.isConnected && (typeof isBlockedOrHiddenVideo !== "function" || !isBlockedOrHiddenVideo(v)),
    );
    if (!list.length) return null;
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    const cx = vw / 2;
    const cy = vh / 2;
    // 3. 優先挑選視口內正在播放且最接近視口中心的影片
    let bestPlaying = null;
    let bestPlayingDist = Infinity;
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      const r = v.getBoundingClientRect();
      if (!v.paused && r.width > 40 && r.height > 40 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw) {
        const dist = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy);
        if (dist < bestPlayingDist) {
          bestPlayingDist = dist;
          bestPlaying = v;
        }
      }
    }
    if (bestPlaying) return bestPlaying;
    // 4. 退而求其次挑選視口內面積最大的可見影片
    let best = null;
    let bestArea = 0;
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      const r = v.getBoundingClientRect();
      if (r.width <= 40 || r.height <= 40 || r.bottom <= 0 || r.top >= vh) continue;
      const area = r.width * r.height;
      if (area > bestArea) {
        bestArea = area;
        best = v;
      }
    }
    return best || list[0];
  }

  function isPiPAllowedContext() {
    const p = window.location.pathname || "";
    if (/^\/(reel|watch|photo|permalink\.php|[^/]+\/(posts|videos))\b/i.test(p)) return true;
    if (typeof getActiveFbDialogs === "function" && getActiveFbDialogs().length > 0) return true;
    return false;
  }

  function togglePictureInPicture() {
    if (typeof document.exitPictureInPicture === "function" && document.pictureInPictureElement) {
      try {
        const p = document.exitPictureInPicture();
        if (p && typeof p.catch === "function") p.catch(() => {});
        return true;
      } catch {
        return false;
      }
    }
    if (!isPiPAllowedContext()) {
      if (typeof showFfeMiniToast === "function") {
        showFfeMiniToast("🖼️ 請先進入貼文或 Reels 後再切換子母畫面（支援 P 鍵切換、ESC 回母畫面）", "pip-hint", 3500);
      }
      return false;
    }
    const v = findPrimaryVideo();
    if (!v || typeof v.requestPictureInPicture !== "function") return false;
    try {
      if (v.disablePictureInPicture) v.disablePictureInPicture = false;
      const ensurePiPPlaying = () => {
        if (!v || !v.isConnected) return;
        if (typeof endedPausedVideos !== "undefined") endedPausedVideos.delete(v);
        if (typeof manualPlayingVideos !== "undefined") manualPlayingVideos.add(v);
        if (state.buttons.volume) {
          if (typeof applyVolumeTo === "function") applyVolumeTo(v);
          if (typeof unmuteVideoViaNativeButton === "function") unmuteVideoViaNativeButton(v);
        }
        if (v.paused) {
          try {
            const playRes = v.play();
            if (playRes && typeof playRes.catch === "function") playRes.catch(() => {});
          } catch {}
        }
      };
      const p = v.requestPictureInPicture();
      if (p && typeof p.then === "function") {
        p.then(ensurePiPPlaying).catch(() => {});
      } else {
        ensurePiPPlaying();
      }
      return true;
    } catch {
      return false;
    }
  }

  function applyReelLoopPolicyTo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return;
    if (v.getAttribute("data-ffe-lightbox-video") === "1") return;
    if (typeof isBlockedOrHiddenVideo === "function" && isBlockedOrHiddenVideo(v)) return;
    // 防循環設定統一對齊工作列開關，全面適用動態牆所有影片、Reels 與 Watch
    if (state.buttons.reelPauseOnEnd) {
      if (v.loop) v.loop = false;
    } else if (typeof endedPausedVideos !== "undefined") {
      endedPausedVideos.delete(v);
    }
  }

  function handleVideoEndedForPause(e) {
    if (!state.buttons.reelPauseOnEnd) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO" || v.getAttribute("data-ffe-lightbox-video") === "1") return;
    if (v.loop) v.loop = false;
    if (typeof endedPausedVideos !== "undefined") endedPausedVideos.add(v);
    if (!v.paused) {
      try {
        v.pause();
      } catch {}
    }
  }

  function getVideoSrcKey(v) {
    if (v && typeof v.currentSrc === "string" && v.currentSrc.length > 0) return v.currentSrc;
    if (v && typeof v.src === "string" && v.src.length > 0) return v.src;
    return "__active_reel__";
  }

  function handleReelTimeUpdateForPause(e) {
    if (!state.buttons.reelPauseOnEnd) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO" || v.getAttribute("data-ffe-lightbox-video") === "1") return;
    if (typeof isBlockedOrHiddenVideo === "function" && isBlockedOrHiddenVideo(v)) return;
    if (v.loop) v.loop = false;
    const srcKey = getVideoSrcKey(v);
    // 若已正常回到開頭重播，解除結尾暫停標記
    if (v.currentTime < 0.5 && reelPausedAtEnd.get(v) === srcKey) {
      reelPausedAtEnd.delete(v);
    }
    // 動態結尾提前暫停區間（對抗長時運行瀏覽器 timeupdate 降頻）
    if (Number.isFinite(v.duration) && v.duration > 1) {
      const margin = Math.min(0.4, Math.max(0.25, v.duration * 0.02));
      if (v.currentTime >= v.duration - margin && !v.paused && reelPausedAtEnd.get(v) !== srcKey) {
        reelPausedAtEnd.set(v, srcKey);
        if (typeof endedPausedVideos !== "undefined") endedPausedVideos.add(v);
        try {
          v.pause();
        } catch {}
      }
    }
  }

  function handleReelEndedForPause(e) {
    if (!state.buttons.reelPauseOnEnd) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO" || v.getAttribute("data-ffe-lightbox-video") === "1" || !isReelContext(v)) return;
    if (v.loop) v.loop = false;
    reelPausedAtEnd.set(v, getVideoSrcKey(v));
    try {
      if (!v.paused) v.pause();
    } catch {}
  }

  function handleMediaPlayEvent(e) {
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    if (typeof isBlockedOrHiddenVideo === "function" && isBlockedOrHiddenVideo(v)) return;
    // 若使用者在影片播完暫停後手動重播，自動歸零避免立即被結尾區間再次鎖死
    if (state.buttons.reelPauseOnEnd) {
      const srcKey = getVideoSrcKey(v);
      if (reelPausedAtEnd.get(v) === srcKey && Number.isFinite(v.duration) && v.duration > 1 && v.currentTime >= v.duration - 0.5) {
        reelPausedAtEnd.delete(v);
        try {
          v.currentTime = 0;
        } catch {}
      }
    }
    applySpeedTo(v);
    applyReelLoopPolicyTo(v);
  }

  function handleMediaRateGuard(e) {
    if (!state.isActivePage || !state.buttons.speed) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    applySpeedTo(v);
  }

  function toggleFullscreenForPrimaryVideo() {
    if (document.fullscreenElement && typeof document.exitFullscreen === "function") {
      try {
        const p = document.exitFullscreen();
        if (p && typeof p.catch === "function") p.catch(() => {});
        return true;
      } catch {
        return false;
      }
    }
    const v = findPrimaryVideo();
    if (!v || typeof v.requestFullscreen !== "function") return false;
    try {
      const p = v.requestFullscreen();
      if (p && typeof p.catch === "function") p.catch(() => {});
      return true;
    } catch {
      return false;
    }
  }

  function handleMediaHotkeys(e) {
    if (!state.buttons.videoHotkeys) return;
    if (!e || e.ctrlKey || e.altKey || e.metaKey) return;
    const active = document.activeElement;
    if (active) {
      const tag = active.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || active.isContentEditable) return;
    }
    if (e.key === "p" || e.key === "P") {
      if (document.pictureInPictureElement || isPiPAllowedContext()) {
        if (togglePictureInPicture()) {
          e.preventDefault();
          if (typeof e.stopPropagation === "function") e.stopPropagation();
          if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
        }
      }
      return;
    }
    if (e.key === "f" || e.key === "F") {
      if (isPiPAllowedContext() && toggleFullscreenForPrimaryVideo()) {
        e.preventDefault();
        if (typeof e.stopPropagation === "function") e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      }
      return;
    }
    if (e.key === "[" || e.key === "]") {
      adjustPlaybackSpeed(e.key === "]" ? SPEED_STEP : -SPEED_STEP);
      e.preventDefault();
      if (typeof e.stopPropagation === "function") e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      return;
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const v = findPrimaryVideo();
      if (!v) return;
      const delta = e.key === "ArrowRight" ? SEEK_SECONDS : -SEEK_SECONDS;
      const dur = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : Infinity;
      const nextTime = Math.max(0, Math.min(dur, (v.currentTime || 0) + delta));
      try {
        v.currentTime = nextTime;
      } catch {}
      e.preventDefault();
      if (typeof e.stopPropagation === "function") e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
    }
  }

  /* === 影片／Reels 底部可點擊與拖曳進度條 (v2.5.0) === */
  const SEEKBAR_ZINDEX = "2147483000";
  const seekBarState = {
    el: null,
    track: null,
    fill: null,
    tip: null,
    targetVideo: null,
    hoveredVideo: null,
    hoveringBar: false,
    dragging: false,
    rafId: 0,
    lastTick: 0,
  };

  function formatSeekTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function isSeekBarEligibleVideo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return false;
    if (document.pictureInPictureElement === v) return false;
    if (typeof isBlockedOrHiddenVideo === "function" && isBlockedOrHiddenVideo(v)) return false;
    if (v.closest?.('[data-type="hscroll-child"]')) return false;
    if (!Number.isFinite(v.duration) || v.duration <= 0.5) return false;
    const dialogs = typeof getActiveFbDialogs === "function" ? getActiveFbDialogs() : [];
    if (dialogs.length > 0) {
      let insideDialog = false;
      for (let i = 0; i < dialogs.length; i++) {
        if (dialogs[i].contains(v)) {
          insideDialog = true;
          break;
        }
      }
      if (!insideDialog) return false;
    }
    const r = v.getBoundingClientRect();
    if (r.width < 120 || r.height < 80) return false;
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    if (r.bottom - 6 <= 0 || r.bottom > vh + 4 || r.right <= 0 || r.left >= vw) return false;
    return true;
  }

  function resolveSeekBarVideo() {
    if (seekBarState.dragging && seekBarState.targetVideo && seekBarState.targetVideo.isConnected) {
      return seekBarState.targetVideo;
    }
    if (seekBarState.hoveringBar && seekBarState.targetVideo && isSeekBarEligibleVideo(seekBarState.targetVideo)) {
      return seekBarState.targetVideo;
    }
    if (seekBarState.hoveredVideo && isSeekBarEligibleVideo(seekBarState.hoveredVideo)) {
      return seekBarState.hoveredVideo;
    }
    if (typeof activeHoverVideo !== "undefined" && activeHoverVideo && isSeekBarEligibleVideo(activeHoverVideo)) {
      return activeHoverVideo;
    }
    const list = document.querySelectorAll("video");
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    const cx = vw / 2;
    const cy = vh / 2;
    let best = null;
    let bestDist = Infinity;
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (v.paused || !isSeekBarEligibleVideo(v)) continue;
      const r = v.getBoundingClientRect();
      const dist = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy);
      if (dist < bestDist) {
        bestDist = dist;
        best = v;
      }
    }
    return best;
  }

  function seekVideoByClientX(v, clientX, barRect) {
    if (!v || !Number.isFinite(v.duration) || v.duration <= 0 || !barRect || barRect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (clientX - barRect.left) / barRect.width));
    const nextTime = Math.min(Math.max(0, v.duration - 0.05), v.duration * ratio);
    if (typeof endedPausedVideos !== "undefined") endedPausedVideos.delete(v);
    if (typeof reelPausedAtEnd !== "undefined") reelPausedAtEnd.delete(v);
    try {
      v.currentTime = nextTime;
    } catch {}
    if (seekBarState.fill) seekBarState.fill.style.width = `${(ratio * 100).toFixed(2)}%`;
    if (seekBarState.tip) {
      seekBarState.tip.textContent = `${formatSeekTime(nextTime)} / ${formatSeekTime(v.duration)}`;
      seekBarState.tip.style.left = `${Math.min(Math.max(28, clientX - barRect.left), Math.max(28, barRect.width - 28))}px`;
      seekBarState.tip.style.display = "block";
    }
  }

  function ensureSeekBarElement() {
    if (seekBarState.el && seekBarState.el.isConnected) return seekBarState.el;
    if (!document.body) return null;
    const wrap = document.createElement("div");
    wrap.id = "ffe-video-seekbar";
    wrap.setAttribute("data-ffe-seekbar", "1");
    Object.assign(wrap.style, {
      position: "fixed",
      left: "0px",
      top: "0px",
      width: "0px",
      height: "12px",
      display: "none",
      alignItems: "flex-end",
      cursor: "pointer",
      zIndex: SEEKBAR_ZINDEX,
      pointerEvents: "auto",
      userSelect: "none",
      background: "transparent",
    });

    const track = document.createElement("div");
    Object.assign(track.style, {
      width: "100%",
      height: "4px",
      background: "rgba(45, 55, 72, 0.42)",
      borderRadius: "2px",
      overflow: "hidden",
      transition: "height 0.12s ease",
      pointerEvents: "none",
    });

    const fill = document.createElement("div");
    Object.assign(fill.style, {
      width: "0%",
      height: "100%",
      background: "#C86D5B",
      pointerEvents: "none",
    });

    const tip = document.createElement("div");
    Object.assign(tip.style, {
      position: "absolute",
      bottom: "14px",
      left: "0px",
      transform: "translateX(-50%)",
      padding: "2px 6px",
      borderRadius: "4px",
      background: "rgba(45, 55, 72, 0.9)",
      color: "#FFFFFF",
      fontSize: "11px",
      fontFamily: "ui-monospace, monospace",
      lineHeight: "1.3",
      whiteSpace: "nowrap",
      pointerEvents: "none",
      display: "none",
    });

    track.appendChild(fill);
    wrap.appendChild(track);
    wrap.appendChild(tip);
    document.body.appendChild(wrap);

    const stopBubble = (e) => {
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
    };

    wrap.addEventListener("pointerenter", () => {
      seekBarState.hoveringBar = true;
      track.style.height = "7px";
    });
    wrap.addEventListener("pointerleave", () => {
      seekBarState.hoveringBar = false;
      if (!seekBarState.dragging) {
        track.style.height = "4px";
        tip.style.display = "none";
      }
    });
    wrap.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        stopBubble(e);
        const v = seekBarState.targetVideo;
        if (!v || !v.isConnected) return;
        seekBarState.dragging = true;
        track.style.height = "7px";
        try {
          wrap.setPointerCapture?.(e.pointerId);
        } catch {}
        seekVideoByClientX(v, e.clientX, wrap.getBoundingClientRect());
      },
      true,
    );
    wrap.addEventListener(
      "pointermove",
      (e) => {
        const v = seekBarState.targetVideo;
        if (!v || !v.isConnected || !Number.isFinite(v.duration) || v.duration <= 0) return;
        const barRect = wrap.getBoundingClientRect();
        if (seekBarState.dragging) {
          e.preventDefault();
          stopBubble(e);
          seekVideoByClientX(v, e.clientX, barRect);
        } else if (barRect.width > 0) {
          const ratio = Math.min(1, Math.max(0, (e.clientX - barRect.left) / barRect.width));
          tip.textContent = `${formatSeekTime(v.duration * ratio)} / ${formatSeekTime(v.duration)}`;
          tip.style.left = `${Math.min(Math.max(28, e.clientX - barRect.left), Math.max(28, barRect.width - 28))}px`;
          tip.style.display = "block";
        }
      },
      true,
    );
    const finishDrag = (e) => {
      if (seekBarState.dragging) {
        seekBarState.dragging = false;
        try {
          wrap.releasePointerCapture?.(e.pointerId);
        } catch {}
        if (!seekBarState.hoveringBar) {
          track.style.height = "4px";
          tip.style.display = "none";
        }
      }
      stopBubble(e);
    };
    wrap.addEventListener("pointerup", finishDrag, true);
    wrap.addEventListener("pointercancel", finishDrag, true);
    wrap.addEventListener("mousedown", stopBubble, true);
    wrap.addEventListener("mouseup", stopBubble, true);
    wrap.addEventListener("click", (e) => {
      e.preventDefault();
      stopBubble(e);
    }, true);

    seekBarState.el = wrap;
    seekBarState.track = track;
    seekBarState.fill = fill;
    seekBarState.tip = tip;
    return wrap;
  }

  function hideVideoSeekBar() {
    seekBarState.targetVideo = null;
    seekBarState.dragging = false;
    seekBarState.hoveringBar = false;
    if (seekBarState.rafId) {
      cancelAnimationFrame(seekBarState.rafId);
      seekBarState.rafId = 0;
    }
    if (seekBarState.el) seekBarState.el.style.display = "none";
    if (seekBarState.tip) seekBarState.tip.style.display = "none";
  }

  function teardownVideoSeekBar() {
    hideVideoSeekBar();
    seekBarState.hoveredVideo = null;
    if (seekBarState.el?.isConnected) seekBarState.el.remove();
    seekBarState.el = null;
    seekBarState.track = null;
    seekBarState.fill = null;
    seekBarState.tip = null;
  }

  function renderVideoSeekBarTick(ts) {
    seekBarState.rafId = 0;
    if (!state.isActivePage || !state.buttons.videoSeekBar || isDocumentTrulyHidden()) {
      hideVideoSeekBar();
      return;
    }
    if (ts && ts - seekBarState.lastTick < 65 && !seekBarState.dragging) {
      seekBarState.rafId = requestAnimationFrame(renderVideoSeekBarTick);
      return;
    }
    seekBarState.lastTick = ts || performance.now();
    const v = resolveSeekBarVideo();
    if (!v) {
      hideVideoSeekBar();
      return;
    }
    const el = ensureSeekBarElement();
    if (!el) return;
    seekBarState.targetVideo = v;
    const r = v.getBoundingClientRect();
    el.style.left = `${Math.round(r.left)}px`;
    el.style.top = `${Math.round(r.bottom - 12)}px`;
    el.style.width = `${Math.round(r.width)}px`;
    el.style.display = "flex";
    if (!seekBarState.dragging && Number.isFinite(v.duration) && v.duration > 0 && seekBarState.fill) {
      const pct = Math.min(100, Math.max(0, (v.currentTime / v.duration) * 100));
      seekBarState.fill.style.width = `${pct.toFixed(2)}%`;
    }
    if (!v.paused || seekBarState.hoveringBar || seekBarState.dragging || seekBarState.hoveredVideo === v) {
      seekBarState.rafId = requestAnimationFrame(renderVideoSeekBarTick);
    }
  }

  function syncVideoSeekBar() {
    if (!state.isActivePage || !state.buttons.videoSeekBar) {
      hideVideoSeekBar();
      return;
    }
    if (!seekBarState.rafId) {
      seekBarState.rafId = requestAnimationFrame(renderVideoSeekBarTick);
    }
  }

  function handleSeekBarPointerMove(e) {
    if (!state.isActivePage || !state.buttons.videoSeekBar || seekBarState.dragging) return;
    if (seekBarState.el && (e.target === seekBarState.el || seekBarState.el.contains(e.target))) return;
    const x = e.clientX;
    const y = e.clientY;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    let found = null;
    if (typeof document.elementsFromPoint === "function") {
      const stack = document.elementsFromPoint(x, y);
      for (let i = 0; i < stack.length; i++) {
        if (stack[i].tagName === "VIDEO") {
          found = stack[i];
          break;
        }
      }
    }
    if (!found) {
      const list = document.querySelectorAll("video");
      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        const r = v.getBoundingClientRect();
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom && isSeekBarEligibleVideo(v)) {
          found = v;
          break;
        }
      }
    }
    if (found && isSeekBarEligibleVideo(found)) {
      seekBarState.hoveredVideo = found;
      syncVideoSeekBar();
    } else if (seekBarState.hoveredVideo && !seekBarState.hoveringBar) {
      seekBarState.hoveredVideo = null;
      syncVideoSeekBar();
    }
  }

  function handleSeekBarVideoEvent(e) {
    if (!state.isActivePage || !state.buttons.videoSeekBar) return;
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    if (e.type === "play" || e.type === "playing" || e.type === "timeupdate") {
      if (isSeekBarEligibleVideo(v)) syncVideoSeekBar();
    } else if (e.type === "pause" || e.type === "ended") {
      if (seekBarState.targetVideo === v && seekBarState.fill && Number.isFinite(v.duration) && v.duration > 0) {
        const pct = Math.min(100, Math.max(0, (v.currentTime / v.duration) * 100));
        seekBarState.fill.style.width = `${pct.toFixed(2)}%`;
      }
    }
  }
