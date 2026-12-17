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
    const useCenterOverlay = !!(mediaCenter && state.buttons.mediaCenterToast);
    // 若使用者關閉「媒體頁中央提示膠囊」，進場與輪播提示直接略過且不占用倒數秒數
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

    if (useCenterOverlay) {
      // 官方媒體頁：80% 透明（rgba 0.2）膠囊大字體，固定於圖片／影片正中央，預設 3 秒消失
      Object.assign(toast.style, {
        position: "fixed",
        left: `${Math.round(mediaCenter.x)}px`,
        top: `${Math.round(mediaCenter.y)}px`,
        transform: "translate(-50%, -50%)",
        zIndex: "10065",
        padding: "14px 28px",
        borderRadius: "999px",
        backgroundColor: "rgba(247, 248, 250, 0.2)",
        color: "#FFFFFF",
        border: "1px solid rgba(255, 255, 255, 0.38)",
        boxShadow: "0 8px 28px rgba(15, 23, 42, 0.24)",
        backdropFilter: "blur(6px)",
        fontSize: "19px",
        fontWeight: "700",
        lineHeight: "1.4",
        letterSpacing: "0.02em",
        textShadow: "0 2px 8px rgba(0, 0, 0, 0.88), 0 0 2px rgba(0, 0, 0, 0.95)",
        maxWidth: "80vw",
        textAlign: "center",
        pointerEvents: "none",
        fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif",
        transition: "opacity 0.22s ease",
        opacity: "1",
      });
    } else {
      Object.assign(toast.style, {
        position: "fixed",
        left: "66px",
        bottom: "24px",
        zIndex: "10060",
        padding: "8px 14px",
        borderRadius: "10px",
        backgroundColor: "#F7F8FA",
        color: "#2D3748",
        border: "1px solid #CBD5E0",
        boxShadow: "0 8px 24px rgba(45,55,72,0.14)",
        fontSize: "12.5px",
        fontWeight: "600",
        lineHeight: "1.4",
        pointerEvents: "none",
        fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif",
        transition: "opacity 0.25s ease",
        opacity: "1",
      });
    }
    document.body.appendChild(toast);
    activeToastEl = toast;
    const ms = Math.max(400, Number(durationMs) || 2000);
    activeToastTimer = setTimeout(() => {
      activeToastTimer = 0;
      if (activeToastEl === toast) {
        toast.style.opacity = "0";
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
    if (v.getAttribute("data-ffe-blocked-video") === "1") return true;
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

  function silenceVideoElement(v, markBlocked = true) {
    if (!v || v.tagName !== "VIDEO") return;
    if (isPiPVideo(v)) return;
    if (markBlocked) {
      try {
        v.setAttribute("data-ffe-blocked-video", "1");
      } catch {}
    }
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
      silenceVideoElement(container, true);
      return;
    }
    const vids = container.querySelectorAll ? container.querySelectorAll("video") : null;
    if (!vids || !vids.length) return;
    for (let i = 0; i < vids.length; i++) {
      silenceVideoElement(vids[i], true);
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
        silenceVideoElement(v, true);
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
      silenceVideoElement(v, true);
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
