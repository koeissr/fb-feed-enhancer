  let endedPausedVideos = new WeakSet();
  let lastScrollPauseAt = 0;
  let activeToastEl = null;
  let activeToastTimer = 0;

  function showFfeMiniToast(text, kind = "info", durationMs = 2000, onDone = null) {
    if (!document.body) {
      if (typeof onDone === "function") {
        try {
          onDone();
        } catch {}
      }
      return;
    }
    const mediaCenter = typeof getPrimaryMediaCenterPoint === "function" ? getPrimaryMediaCenterPoint() : null;
    // 若使用者關閉「媒體頁提示彈窗」，進場與輪播提示直接略過且不占用倒數秒數
    if (mediaCenter && !state.buttons.mediaCenterToast && (kind === "entry-hint" || kind === "autoplay")) {
      if (typeof onDone === "function") {
        try {
          onDone();
        } catch {}
      }
      return;
    }
    if (activeToastEl) {
      try {
        activeToastEl.remove();
      } catch {}
      activeToastEl = null;
    }
    if (activeToastTimer) {
      clearTimeout(activeToastTimer);
      activeToastTimer = 0;
    }
    const toast = document.createElement("div");
    toast.id = "ffe-mini-toast";
    toast.setAttribute("data-ffe-toast-kind", kind);
    toast.textContent = text;

    // 全域統一對齊 Facebook 官方左下角大片白字黑底上升彈窗（避開左側工具列）
    Object.assign(toast.style, {
      position: "fixed",
      left: "68px",
      bottom: "20px",
      zIndex: "10065",
      minWidth: "280px",
      maxWidth: "min(460px, calc(100vw - 92px))",
      padding: "16px 22px",
      borderRadius: "10px",
      backgroundColor: "#242526",
      color: "#F2F4F7",
      border: "1px solid rgba(255, 255, 255, 0.12)",
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.42)",
      fontSize: "15.5px",
      fontWeight: "600",
      lineHeight: "1.45",
      letterSpacing: "0.01em",
      textAlign: "left",
      pointerEvents: "none",
      fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif",
      transition: "opacity 0.22s ease, transform 0.22s ease",
      opacity: "0",
      transform: "translateY(18px)",
    });
    document.body.appendChild(toast);
    activeToastEl = toast;
    requestAnimationFrame(() => {
      if (activeToastEl === toast && toast.isConnected) {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
      }
    });
    const ms = Math.max(400, Number(durationMs) || 2000);
    activeToastTimer = setTimeout(() => {
      activeToastTimer = 0;
      if (activeToastEl === toast) {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(12px)";
        setTimeout(() => {
          if (toast.isConnected) toast.remove();
          if (activeToastEl === toast) activeToastEl = null;
        }, 240);
      }
      if (typeof onDone === "function") {
        try {
          onDone();
        } catch {}
      }
    }, ms);
  }

  function isVideoInViewport(v) {
    if (!v || !v.isConnected) return false;
    let r;
    try {
      r = v.getBoundingClientRect();
    } catch {
      return false;
    }
    if (!r || r.width <= 40 || r.height <= 40) return false;
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    return r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  }

  function isPiPVideo(v) {
    return !!(v && document.pictureInPictureElement && document.pictureInPictureElement === v);
  }

  function isVideoVisuallyVisible(v) {
    if (!v || !v.isConnected) return false;
    let r;
    try {
      r = v.getBoundingClientRect();
    } catch {
      return false;
    }
    if (!r || r.width <= 20 || r.height <= 20) return false;
    try {
      const cs = window.getComputedStyle(v);
      if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) <= 0.05) {
        return false;
      }
    } catch {}
    return true;
  }

  function isBlockedAdOrFilteredVideo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return false;
    if (isPiPVideo(v)) return false;
    if (v.closest('[data-ffe-ad-hidden="1"]')) return true;
    if (v.closest('[data-ffe-filtered="1"], [data-ffe-stories-reels="1"]')) return true;
    if (state.buttons.adHide && typeof isAdRoot === "function") {
      const card = v.closest('[role="article"], [aria-posinset]');
      if (card && isAdRoot(card)) return true;
    }
    return false;
  }

  function isBlockedOrHiddenVideo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return true;
    if (isPiPVideo(v)) return false;
    if (isBlockedAdOrFilteredVideo(v)) return true;
    if (!isVideoVisuallyVisible(v)) return true;
    return false;
  }

  function silenceVideoElement(v) {
    if (!v || v.tagName !== "VIDEO") return;
    if (isPiPVideo(v)) return;
    try {
      v.autoplay = false;
    } catch {}
    try {
      v.loop = false;
    } catch {}
    try {
      v.muted = true;
    } catch {}
    try {
      v.volume = 0;
    } catch {}
    if (!v.paused) {
      try {
        v.pause();
      } catch {}
    }
  }

  function silenceBlockedVideosIn(container) {
    if (!container || container.nodeType !== 1) return;
    if (container.tagName === "VIDEO") {
      silenceVideoElement(container);
      return;
    }
    const vids = container.querySelectorAll ? container.querySelectorAll("video") : null;
    if (!vids || !vids.length) return;
    for (let i = 0; i < vids.length; i++) {
      silenceVideoElement(vids[i]);
    }
  }

  function pauseAllVideos(exceptVideo = null) {
    const videos = document.querySelectorAll("video");
    for (let i = 0; i < videos.length; i++) {
      const v = videos[i];
      if (v === exceptVideo || isPiPVideo(v)) continue;
      if (!v.paused) {
        try {
          v.pause();
        } catch {}
      }
    }
  }

  function pauseOutOfViewportVideos() {
    const videos = document.querySelectorAll("video");
    for (let i = 0; i < videos.length; i++) {
      const v = videos[i];
      if (isPiPVideo(v)) continue;
      if (isBlockedAdOrFilteredVideo(v)) {
        silenceVideoElement(v);
        continue;
      }
      if (!v.paused && !isVideoInViewport(v)) {
        try {
          v.pause();
        } catch {}
      }
    }
  }

  function handleVideoGuardScroll(e) {
    if (!state.isActivePage) return;
    const target = e ? e.target : null;
    const isMainScroll = !target || target === document || target === document.documentElement || target === document.body || target === window;
    if (!isMainScroll) return;
    const now = performance.now();
    if (now - lastScrollPauseAt < 120) return;
    lastScrollPauseAt = now;
    pauseOutOfViewportVideos();
  }

  function handleVideoGuardPlay(e) {
    const v = e.target;
    if (!v || v.tagName !== "VIDEO") return;
    if (isPiPVideo(v)) return;
    // 第一防線：被屏蔽廣告或隱藏貼文之影片一律強制消音停播
    if (isBlockedAdOrFilteredVideo(v)) {
      silenceVideoElement(v);
      return;
    }
    // 第二防線：防循環播畢後防止 FB JS 強制重播
    if (state.buttons.reelPauseOnEnd && endedPausedVideos.has(v)) {
      try {
        v.pause();
      } catch {}
      return;
    }
    // 第三防線：僅當新起播的影片為視口內實際可見影片時，執行單一播放互斥
    if (isVideoInViewport(v) && isVideoVisuallyVisible(v)) {
      pauseAllVideos(v);
    }
  }

  function handleGlobalStopKeydown(e) {
    if (!e || e.key !== "Escape") return;
    // 若目前處於子母畫面 (PiP)，優先按 ESC 退出回到母畫面且不關閉官方媒體頁、不暫停播放
    if (document.pictureInPictureElement && typeof document.exitPictureInPicture === "function") {
      try {
        const p = document.exitPictureInPicture();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {}
      e.preventDefault();
      if (typeof e.stopPropagation === "function") e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      return;
    }
    pauseAllVideos(null);
  }
