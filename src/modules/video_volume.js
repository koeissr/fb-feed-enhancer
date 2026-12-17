  const NATIVE_UNMUTE_RE = /(取消靜音|取消静音|開啟聲音|开启声音|打開聲音|打开声音|開啟音效|开启音效|打開音效|打开音效|已靜音|已静音|Audio is muted|Click to unmute|Unmute)/i;
  const NATIVE_MUTE_RE = /^(靜音|静音|關閉聲音|关闭声音|關閉音效|关闭音效|Mute)$/i;

  let suppressDrawerAutoClose = false;

  function syncNativeMuteButton(wantUnmute, scope = null) {
    if (!document.body) return false;
    const root = scope && scope.querySelectorAll ? scope : document;
    const re = wantUnmute ? NATIVE_UNMUTE_RE : NATIVE_MUTE_RE;
    const candidates = root.querySelectorAll('[role="button"][aria-label], button[aria-label]');
    let clicked = false;
    for (let i = 0; i < candidates.length; i++) {
      const btn = candidates[i];
      if (!btn.isConnected || btn.closest(".ww-rail") || btn.closest("#ffe-settings-modal")) continue;
      const lbl = (btn.getAttribute("aria-label") || "").trim();
      if (!lbl || !re.test(lbl)) continue;
      if (wantUnmute && NATIVE_MUTE_RE.test(lbl)) continue;
      const r = btn.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      if (!scope && (r.bottom < 0 || r.top > window.innerHeight || r.right < 0 || r.left > window.innerWidth)) continue;
      try {
        suppressDrawerAutoClose = true;
        btn.click();
        clicked = true;
        break;
      } catch {
      } finally {
        suppressDrawerAutoClose = false;
      }
    }
    return clicked;
  }

  function unmuteVideoViaNativeButton(v) {
    if (!v || !v.isConnected || !v.muted) return false;
    const scope =
      v.closest('[data-pagelet*="Reel"], [role="article"], [aria-posinset], [role="dialog"]') ||
      v.parentElement?.parentElement ||
      v.parentElement;
    if (!scope) return false;
    return syncNativeMuteButton(true, scope);
  }

  const guardingVolume = new WeakSet();
  function applyVolumeTo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return;
    if (typeof isBlockedAdOrFilteredVideo === "function" && isBlockedAdOrFilteredVideo(v)) {
      if (typeof silenceVideoElement === "function") silenceVideoElement(v);
      return;
    }
    const vol = state.settings.volume;
    if (Math.abs(v.volume - vol) > 0.01) {
      guardingVolume.add(v);
      try {
        v.volume = vol;
      } catch {
      } finally {
        guardingVolume.delete(v);
      }
    }
  }
  function adoptVideo(v) {
    if (!v || v.tagName !== "VIDEO" || !v.isConnected) return;
    if (state.buttons.volume) applyVolumeTo(v);
    if (typeof applySpeedTo === "function" && state.buttons.speed) applySpeedTo(v);
    if (typeof applyReelLoopPolicyTo === "function" && state.buttons.reelPauseOnEnd) applyReelLoopPolicyTo(v);
  }
  function refreshVideoList() {
    if (!state.isActivePage || !document.body) return;
    const list = document.querySelectorAll("video");
    for (let i = 0; i < list.length; i++) adoptVideo(list[i]);
  }
  function processAllVideos() {
    document.querySelectorAll("video").forEach(applyVolumeTo);
  }
  function handleVideoReady({target}) {
    adoptVideo(target);
  }
  function handleVolumeChange({target}) {
    if (state.buttons.volume && !guardingVolume.has(target)) applyVolumeTo(target);
  }
