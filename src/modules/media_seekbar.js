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
    const current = seekBarState.targetVideo;
    if (current && !current.paused && isSeekBarEligibleVideo(current)) return current;
    return selectVisibleVideo(isSeekBarEligibleVideo);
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

  let lastSeekPointerMoveAt = 0;
  function handleSeekBarPointerMove(e) {
    if (!state.isActivePage || !state.buttons.videoSeekBar || seekBarState.dragging) return;
    if (seekBarState.el && (e.target === seekBarState.el || seekBarState.el.contains(e.target))) return;
    const now = performance.now();
    if (now - lastSeekPointerMoveAt < CONFIG.POINTER_MOVE_THROTTLE_MS) return;
    lastSeekPointerMoveAt = now;
    const x = e.clientX;
    const y = e.clientY;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    const found = mediaPointerStack(e).find(el => el.tagName === "VIDEO");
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
