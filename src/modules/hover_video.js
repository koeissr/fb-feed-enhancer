  let hoveredVideos = new WeakSet();
  let manualPlayingVideos = new WeakSet();
  let endedPausedVideos = new WeakSet();
  const VIDEO_CONTROL_EXCLUDE = 'button, [role="button"], [role="slider"], [role="menuitem"], a, input, textarea';
  let activeHoverVideo = null;
  let lastScrollPauseAt = 0;
  let userHasInteracted = false;
  let audioUnlockHintShown = false;
  let activeToastEl = null;
  let activeToastTimer = 0;

  function markUserInteracted() {
    userHasInteracted = true;
    if (activeToastEl && activeToastEl.getAttribute("data-ffe-toast-kind") === "audio-unlock") {
      activeToastEl.remove();
      activeToastEl = null;
      if (activeToastTimer) {
        clearTimeout(activeToastTimer);
        activeToastTimer = 0;
      }
    }
  }

  function showFfeMiniToast(text, kind = "info", durationMs = 4500) {
    if (!document.body) return;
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
    document.body.appendChild(toast);
    activeToastEl = toast;
    activeToastTimer = setTimeout(() => {
      if (activeToastEl === toast) {
        toast.style.opacity = "0";
        setTimeout(() => {
          if (toast.isConnected) toast.remove();
          if (activeToastEl === toast) activeToastEl = null;
        }, 260);
      }
    }, durationMs);
  }

  function maybeShowAudioUnlockHint() {
    if (audioUnlockHintShown || userHasInteracted) return;
    if (navigator.userActivation && navigator.userActivation.hasBeenActive) {
      userHasInteracted = true;
      return;
    }
    if (!state.buttons.hoverPlayVideo || !state.buttons.volume) return;
    audioUnlockHintShown = true;
    showFfeMiniToast("🔇 瀏覽器限制：點擊頁面任意處一次即可解鎖懸浮有聲播放", "audio-unlock", 5000);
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
    if (v.closest('[data-ffe-filtered="1"], [data-ffe-stories-reels="1"], [data-ffe-ad-hidden="1"]')) return true;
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
    hoveredVideos.delete(v);
    manualPlayingVideos.delete(v);
    if (activeHoverVideo === v) activeHoverVideo = null;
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

  function isFeedHoverVideoTarget(v) {
    if (!state.buttons.hoverPlayVideo || !v || v.tagName !== "VIDEO" || !v.isConnected) return false;
    if (isPiPVideo(v)) return false;
    if (isBlockedOrHiddenVideo(v)) return false;
    // 僅排除獨立全頁 Reels/Watch 與貼文燈箱；動態牆內的 Reels 與 Watch 卡片全面適用
    if (/^\/(reel|watch)\//i.test(window.location.pathname)) return false;
    if (v.closest('[role="dialog"]')) return false;
    return true;
  }

  function findVideoAtPointer(target, clientX, clientY) {
    if (!target || target.nodeType !== 1) return null;
    const hasCoords =
      typeof clientX === "number" && typeof clientY === "number" && Number.isFinite(clientX) && Number.isFinite(clientY);
    if (!hasCoords) {
      if (target.tagName === "VIDEO" && !isBlockedOrHiddenVideo(target)) return target;
      return null;
    }

    // 1. 優先使用 elementsFromPoint 穿透多層透明覆蓋層直達 video
    if (typeof document.elementsFromPoint === "function" && clientX >= 0 && clientY >= 0) {
      try {
        const stack = document.elementsFromPoint(clientX, clientY);
        for (let i = 0; i < stack.length; i++) {
          const el = stack[i];
          if (el && el.tagName === "VIDEO" && !isBlockedOrHiddenVideo(el)) {
            return el;
          }
        }
      } catch {}
    }

    // 2. 退回貼文範圍內候選 video 之嚴格幾何矩形座標驗證
    let candidates = null;
    if (target.tagName === "VIDEO") {
      candidates = [target];
    } else {
      const scope =
        target.closest('[role="article"], [aria-posinset], [data-pagelet*="Reel"], [role="dialog"]') ||
        (() => {
          let n = target;
          for (let i = 0; i < 6 && n && n.parentElement && n.parentElement !== document.body; i++) {
            n = n.parentElement;
          }
          return n;
        })();
      if (!scope || !scope.querySelectorAll) return null;
      candidates = scope.querySelectorAll("video");
    }

    if (!candidates || !candidates.length) return null;

    let best = null;
    let bestArea = Infinity;
    for (let i = 0; i < candidates.length; i++) {
      const v = candidates[i];
      if (!v || !v.isConnected) continue;
      if (isBlockedOrHiddenVideo(v)) continue;
      let r;
      try {
        r = v.getBoundingClientRect();
      } catch {
        continue;
      }
      if (r.width <= 20 || r.height <= 20) continue;
      if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
        const area = r.width * r.height;
        if (area < bestArea) {
          bestArea = area;
          best = v;
        }
      }
    }
    return best;
  }

  function pauseAllVideos(exceptVideo = null, clearManual = false) {
    if (clearManual) {
      manualPlayingVideos = new WeakSet();
      hoveredVideos = new WeakSet();
    }
    if (activeHoverVideo && activeHoverVideo !== exceptVideo && !isPiPVideo(activeHoverVideo)) {
      hoveredVideos.delete(activeHoverVideo);
      activeHoverVideo = null;
    }
    if (!document.body) return;
    const list = document.querySelectorAll("video");
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (!v || v === exceptVideo || isPiPVideo(v)) continue;
      hoveredVideos.delete(v);
      if (clearManual) manualPlayingVideos.delete(v);
      if (!v.paused) {
        try {
          v.pause();
        } catch {}
      }
    }
  }

  function pauseOutOfViewportVideos() {
    if (!document.body) return;
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1440;
    const list = document.querySelectorAll("video");
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (!v || v.paused || isPiPVideo(v)) continue;
      if (isBlockedAdOrFilteredVideo(v)) {
        silenceVideoElement(v, true);
        continue;
      }
      let r;
      try {
        r = v.getBoundingClientRect();
      } catch {
        continue;
      }
      const outOfView = r.width <= 20 || r.height <= 20 || r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw;
      if (outOfView) {
        hoveredVideos.delete(v);
        manualPlayingVideos.delete(v);
        if (activeHoverVideo === v) activeHoverVideo = null;
        try {
          v.pause();
        } catch {}
      }
    }
  }

  function handleHoverVideoScroll(e) {
    const target = e ? e.target : null;
    const isMainScroll =
      !target ||
      target === window ||
      target === document ||
      target === document.documentElement ||
      target === document.body;
    const containsActive = !!(activeHoverVideo && target && target.nodeType === 1 && target.contains(activeHoverVideo));
    if (!isMainScroll && !containsActive) return;
    const now = performance.now();
    if (now - lastScrollPauseAt < 120) return;
    lastScrollPauseAt = now;
    pauseOutOfViewportVideos();
  }

  function playHoverVideoWithAudio(v) {
    if (!v || !v.isConnected || isBlockedOrHiddenVideo(v)) return;
    // 單一播放互斥：開播前停掉其他非 PiP 影片
    pauseAllVideos(v, false);
    endedPausedVideos.delete(v);
    if (state.buttons.volume) {
      maybeShowAudioUnlockHint();
      if (typeof applyVolumeTo === "function") applyVolumeTo(v);
      if (typeof unmuteVideoViaNativeButton === "function") unmuteVideoViaNativeButton(v);
    }
    if (v.paused) {
      try {
        const p = v.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            if (!v.isConnected || isBlockedOrHiddenVideo(v)) return;
            if (!hoveredVideos.has(v)) return;
            try {
              v.muted = true;
              const p2 = v.play();
              if (p2 && typeof p2.catch === "function") p2.catch(() => {});
            } catch {}
          });
        }
      } catch {}
    }
    // 部分 FB 卡片的原生取消靜音按鈕在起播後 150~250ms 才掛載至 DOM，延遲補檢一次
    if (state.buttons.volume && typeof unmuteVideoViaNativeButton === "function") {
      setTimeout(() => {
        if (activeHoverVideo === v && v.isConnected && !v.paused && v.muted && !isBlockedOrHiddenVideo(v)) {
          unmuteVideoViaNativeButton(v);
        }
      }, 220);
    }
  }

  function handleHoverVideoPlay(e) {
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
    // 第三防線：懸浮播放模式攔截非授權自動播放
    if (isFeedHoverVideoTarget(v) && !hoveredVideos.has(v) && !manualPlayingVideos.has(v)) {
      try {
        v.pause();
      } catch {}
      return;
    }
    // 第四防線：僅當新起播的影片為視口內實際可見影片時，才執行單一播放互斥（防止背景預載影片反殺主影片）
    if (isVideoInViewport(v) && isVideoVisuallyVisible(v)) {
      pauseAllVideos(v, false);
    }
  }

  function handleHoverVideoPointerMove(e) {
    if (!state.buttons.hoverPlayVideo || !state.isActivePage) return;
    const hitVideo = findVideoAtPointer(e.target, e.clientX, e.clientY);
    const validVideo = hitVideo && isFeedHoverVideoTarget(hitVideo) ? hitVideo : null;
    if (validVideo === activeHoverVideo) return;

    // 離開前一支懸浮影片
    if (activeHoverVideo) {
      hoveredVideos.delete(activeHoverVideo);
      if (!isPiPVideo(activeHoverVideo) && !manualPlayingVideos.has(activeHoverVideo) && !activeHoverVideo.paused) {
        try {
          activeHoverVideo.pause();
        } catch {}
      }
      activeHoverVideo = null;
    }

    // 進入新懸浮影片（僅限影片畫面矩形區塊）
    if (validVideo) {
      activeHoverVideo = validVideo;
      hoveredVideos.add(validVideo);
      playHoverVideoWithAudio(validVideo);
    }
  }

  function handleHoverVideoClick(e) {
    if (!state.isActivePage) return;
    if (e && e.isTrusted === false) return;
    if (typeof suppressDrawerAutoClose !== "undefined" && suppressDrawerAutoClose) return;
    const target = e.target;
    if (!target || target.nodeType !== 1) return;
    // 忽略點擊插件自身工具列與設定彈窗
    if (target.closest(".ww-rail, .ffe-drawer, #ffe-settings-modal")) return;

    const v = findVideoAtPointer(target, e.clientX, e.clientY);
    if (v && !isBlockedOrHiddenVideo(v)) {
      endedPausedVideos.delete(v);
      // 點擊影片上的靜音鈕、進度條、全螢幕、設定按鈕等不切換手動播放鎖定
      if (!target.closest(VIDEO_CONTROL_EXCLUDE) && isFeedHoverVideoTarget(v)) {
        if (manualPlayingVideos.has(v)) {
          manualPlayingVideos.delete(v);
        } else {
          manualPlayingVideos.add(v);
        }
      }
      pauseAllVideos(v, false);
      return;
    }

    // 點擊頁面非影片區域（且非燈箱內影片控制項）時，全域停播非 PiP 影片並解除手動鎖定
    if (!target.closest('[role="dialog"]')) {
      pauseAllVideos(null, true);
    }
  }

  function handleGlobalStopKeydown(e) {
    if (!e || e.key !== "Escape") return;
    // 若目前處於子母畫面 (PiP)，優先按 ESC 退出回到母畫面且不關閉貼文燈箱、不暫停播放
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
    pauseAllVideos(null, true);
  }

  function handleDocumentMouseLeave() {
    if (!activeHoverVideo || isPiPVideo(activeHoverVideo)) return;
    hoveredVideos.delete(activeHoverVideo);
    if (!manualPlayingVideos.has(activeHoverVideo) && !activeHoverVideo.paused) {
      try {
        activeHoverVideo.pause();
      } catch {}
    }
    activeHoverVideo = null;
  }

  function handleWindowBlurStop() {
    setTimeout(() => {
      if (document.pictureInPictureElement) return;
      pauseAllVideos(null, false);
    }, 60);
  }

  function syncHoverPlayVideos() {
    if (!document.body) return;
    if (!state.buttons.hoverPlayVideo) {
      activeHoverVideo = null;
      return;
    }
    const videos = document.querySelectorAll("video");
    for (let i = 0; i < videos.length; i++) {
      const v = videos[i];
      if (isPiPVideo(v)) continue;
      if (isBlockedAdOrFilteredVideo(v)) {
        silenceVideoElement(v, true);
        continue;
      }
      if (!isFeedHoverVideoTarget(v)) continue;
      if (!hoveredVideos.has(v) && !manualPlayingVideos.has(v) && !v.paused) {
        try {
          v.pause();
        } catch {}
      }
    }
  }
