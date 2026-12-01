  const hoveredVideos = new WeakSet();
  const manualPlayingVideos = new WeakSet();
  const VIDEO_CONTROL_EXCLUDE = 'button, [role="button"], [role="slider"], [role="menuitem"], a, input, textarea';

  function isFeedHoverVideoTarget(v) {
    if (!state.buttons.hoverPlayVideo || !v || v.tagName !== "VIDEO" || !v.isConnected) return false;
    // 自動排除 Reels、Watch 獨立影片頁與貼文燈箱
    if (/^\/(reel|watch)\//i.test(window.location.pathname)) return false;
    if (v.closest('[role="dialog"]')) return false;
    return true;
  }

  function findVideoForPointerTarget(target) {
    if (!target || target.nodeType !== 1) return null;
    if (target.tagName === "VIDEO") return target;
    const direct = target.closest("video");
    if (direct) return direct;
    // Facebook 影片外層常有多層透明點擊覆蓋層，往上找 8 層內的專屬影片容器
    let node = target;
    for (let i = 0; i < 8 && node && node !== document.body; i++) {
      if (node.matches && node.matches('[role="article"], [aria-posinset]')) break;
      const vids = node.querySelectorAll ? node.querySelectorAll("video") : null;
      if (vids && vids.length === 1) return vids[0];
      node = node.parentElement;
    }
    return null;
  }

  function findVideoAtPoint(x, y, fallbackTarget) {
    if (typeof document.elementsFromPoint === "function" && x >= 0 && y >= 0) {
      try {
        const stack = document.elementsFromPoint(x, y);
        for (let i = 0; i < stack.length; i++) {
          if (stack[i] && stack[i].tagName === "VIDEO") return stack[i];
        }
      } catch {}
    }
    return findVideoForPointerTarget(fallbackTarget);
  }

  let activeHoverVideo = null;

  function setHoverVideoTarget(validVideo) {
    if (validVideo === activeHoverVideo) return;
    // 離開前一支懸浮影片
    if (activeHoverVideo) {
      hoveredVideos.delete(activeHoverVideo);
      if (!manualPlayingVideos.has(activeHoverVideo) && !activeHoverVideo.paused) {
        try {
          activeHoverVideo.pause();
        } catch {}
      }
      activeHoverVideo = null;
    }
    // 進入新懸浮影片
    if (validVideo) {
      activeHoverVideo = validVideo;
      hoveredVideos.add(validVideo);
      if (validVideo.paused) {
        try {
          const p = validVideo.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        } catch {}
      }
    }
  }

  function handleHoverVideoPlay(e) {
    const v = e.target;
    if (!isFeedHoverVideoTarget(v)) return;
    if (!hoveredVideos.has(v) && !manualPlayingVideos.has(v)) {
      try {
        v.pause();
      } catch {}
    }
  }

  function handleHoverVideoPointerMove(e) {
    if (e && typeof e.clientX === "number" && typeof e.clientY === "number") {
      lastPointer.x = e.clientX;
      lastPointer.y = e.clientY;
    }
    if (!state.buttons.hoverPlayVideo || !state.isActivePage) return;
    const hitVideo = findVideoAtPoint(lastPointer.x, lastPointer.y, e.target);
    const validVideo = hitVideo && isFeedHoverVideoTarget(hitVideo) ? hitVideo : null;
    setHoverVideoTarget(validVideo);
  }

  function reconcileHoverVideoOnScroll() {
    if (!state.buttons.hoverPlayVideo || !state.isActivePage) return;
    if (activeHoverVideo && !activeHoverVideo.isConnected) {
      activeHoverVideo = null;
    }
    if (lastPointer.x >= 0 && lastPointer.y >= 0) {
      const hitVideo = findVideoAtPoint(lastPointer.x, lastPointer.y, null);
      const validVideo = hitVideo && isFeedHoverVideoTarget(hitVideo) ? hitVideo : null;
      setHoverVideoTarget(validVideo);
    } else if (activeHoverVideo) {
      const r = activeHoverVideo.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (r.bottom <= 0 || r.top >= vh) {
        setHoverVideoTarget(null);
      }
    }
  }

  function handleHoverVideoClick(e) {
    if (!state.buttons.hoverPlayVideo || !state.isActivePage) return;
    if (e && e.isTrusted === false) return;
    const target = e.target;
    if (!target || target.nodeType !== 1) return;
    // 點擊靜音鈕、進度條、全螢幕、設定按鈕等不切換手動播放鎖定
    if (target.closest(VIDEO_CONTROL_EXCLUDE)) return;
    const v = findVideoForPointerTarget(target);
    if (!v || !isFeedHoverVideoTarget(v)) return;
    // 依點擊後之影片意圖同步鎖定狀態（若原在手動鎖定中則解除，否則鎖定）
    if (manualPlayingVideos.has(v)) {
      manualPlayingVideos.delete(v);
    } else {
      manualPlayingVideos.add(v);
    }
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
      if (!isFeedHoverVideoTarget(v)) continue;
      if (!hoveredVideos.has(v) && !manualPlayingVideos.has(v) && !v.paused) {
        try {
          v.pause();
        } catch {}
      }
    }
  }
