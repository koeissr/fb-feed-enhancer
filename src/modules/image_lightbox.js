  /* === 貼文圖片／影片懸浮全畫面幻燈片預覽與縮放切換 (v2.7.0) === */
  const LIGHTBOX_ZINDEX = "2147483500";
  const ZOOM_BTN_ZINDEX = "2147483100";
  const LIGHTBOX_DELAY_MIN = 400;
  const LIGHTBOX_DELAY_MAX = 1200;
  const LIGHTBOX_DELAY_STEP = 200;
  const LIGHTBOX_DEFAULT_DELAY = 600;
  const LIGHTBOX_EXIT_DELAY = 600;
  const HIGHRES_MIN_WIDTH = 720;
  const HIGHRES_CACHE_MAX = 200;
  const SAME_ORIGIN_PHOTO_PATH_RE = /^\/(?:photo(?:\.php)?|[^/]+\/photos)(?:\/|$)/i;
  const highResUrlCache = new Map();
  const highResInflight = new Map();
  const UPPER_LAYER_SELECTOR = '[role="dialog"], [role="menu"], [role="banner"], [role="navigation"], [aria-label*="聊天"], [aria-label*="Messenger"], [aria-label*="通知"], [aria-label*="Notifications"], .ffe-drawer, .ww-rail, #ffe-settings-modal';
  const NATIVE_MEDIA_ROUTE_RE = /^\/(?:photo(?:\.php)?|photos|reel|reels|watch|[^/]+\/videos)(?:\/|$)/i;
  const NATIVE_MEDIA_CONTAINER_SELECTOR = '[data-pagelet*="MediaViewer"], [data-pagelet*="PhotoViewer"], [data-pagelet*="Reel"], [aria-label*="相片檢視器"], [aria-label*="Photo Viewer"]';

  function isNativeMediaViewerActive(el) {
    const p = window.location.pathname || "";
    if (NATIVE_MEDIA_ROUTE_RE.test(p)) return true;
    if (el && el.closest && el.closest(NATIVE_MEDIA_CONTAINER_SELECTOR)) return true;
    return false;
  }

  const lightboxState = {
    open: false,
    items: [],
    index: 0,
    scale: 1,
    rotation: 0,
    tx: 0,
    ty: 0,
    dragging: false,
    dragMoved: false,
    dragStartX: 0,
    dragStartY: 0,
    originTx: 0,
    originTy: 0,
    hoverTimer: 0,
    hoverCandidate: null,
    exitTimer: 0,
    exitAnchorX: -1,
    exitAnchorY: -1,
    lastPointerX: 0,
    lastPointerY: 0,
    stillAnchorX: -1,
    stillAnchorY: -1,
    lastClosedAt: 0,
    lastClosedKey: "",
    openedAt: 0,
    renderToken: 0,
    seekHoldTimer: 0,
    seekHoldStart: 0,
    seekAccumSec: 0,
    seekBadgeTimer: 0,
    photoAutoTimer: 0,
    preloadTimer: 0,
    activeVideoPortal: null,
    backdrop: null,
    stageEl: null,
    imgEl: null,
    counterEl: null,
    scaleEl: null,
    hdBadgeEl: null,
    seekBadgeEl: null,
    vidControlsEl: null,
    vidVolLabelEl: null,
    vidSpeedLabelEl: null,
    vidLoopBtn: null,
    photoAutoBtn: null,
    bottomNavEl: null,
    prevBtn: null,
    nextBtn: null,
    rotateBtn: null,
    resetBtn: null,
    pipBtn: null,
    openLinkBtn: null,
    zoomBtn: null,
    zoomBtnTarget: null,
  };

  function isImageLightboxOpen() {
    return !!lightboxState.open;
  }

  function clampLightboxDelay(val) {
    const num = Number(val);
    if (!Number.isFinite(num)) return LIGHTBOX_DEFAULT_DELAY;
    const stepped = Math.round(num / LIGHTBOX_DELAY_STEP) * LIGHTBOX_DELAY_STEP;
    return Math.max(LIGHTBOX_DELAY_MIN, Math.min(LIGHTBOX_DELAY_MAX, stepped));
  }

  function clearLightboxHoverTimer() {
    if (lightboxState.hoverTimer) {
      clearTimeout(lightboxState.hoverTimer);
      lightboxState.hoverTimer = 0;
    }
    lightboxState.hoverCandidate = null;
  }

  function clearLightboxExitTimer() {
    if (lightboxState.exitTimer) {
      clearTimeout(lightboxState.exitTimer);
      lightboxState.exitTimer = 0;
    }
  }

  function stopSeekHold() {
    if (lightboxState.seekHoldTimer) {
      clearTimeout(lightboxState.seekHoldTimer);
      lightboxState.seekHoldTimer = 0;
    }
    lightboxState.seekHoldStart = 0;
    lightboxState.seekAccumSec = 0;
  }

  function clearPhotoAutoTimer() {
    if (lightboxState.photoAutoTimer) {
      clearTimeout(lightboxState.photoAutoTimer);
      lightboxState.photoAutoTimer = 0;
    }
  }

  function clearPreloadTimer() {
    if (lightboxState.preloadTimer) {
      clearTimeout(lightboxState.preloadTimer);
      lightboxState.preloadTimer = 0;
    }
  }

  function showSeekAccumBadge(totalSec) {
    const el = lightboxState.seekBadgeEl;
    if (!el) return;
    if (lightboxState.seekBadgeTimer) {
      clearTimeout(lightboxState.seekBadgeTimer);
      lightboxState.seekBadgeTimer = 0;
    }
    el.textContent = totalSec >= 0 ? `+${totalSec}s` : `${totalSec}s`;
    el.style.display = "inline-flex";
    lightboxState.seekBadgeTimer = setTimeout(() => {
      lightboxState.seekBadgeTimer = 0;
      if (lightboxState.seekBadgeEl) lightboxState.seekBadgeEl.style.display = "none";
    }, 750);
  }

  function seekActiveLightboxVideo(deltaSec) {
    const cur = lightboxState.items[lightboxState.index];
    const v = cur && cur.type === "video" ? cur.videoEl : null;
    if (!v || !v.isConnected) return false;
    const dur = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : Infinity;
    const next = Math.max(0, Math.min(dur, (v.currentTime || 0) + deltaSec));
    try {
      v.currentTime = next;
    } catch {}
    lightboxState.seekAccumSec += deltaSec;
    showSeekAccumBadge(lightboxState.seekAccumSec);
    return true;
  }

  function startSeekHold(deltaSec) {
    stopSeekHold();
    if (!seekActiveLightboxVideo(deltaSec)) return;
    lightboxState.seekHoldStart = performance.now();
    // 三段漸進加速：0.35s~1.2s 每 300ms、1.2s~2.4s 每 220ms、>2.4s 上限每 165ms（6次/秒）
    const tick = () => {
      lightboxState.seekHoldTimer = 0;
      if (!lightboxState.open || !lightboxState.seekHoldStart) return;
      if (!seekActiveLightboxVideo(deltaSec)) {
        stopSeekHold();
        return;
      }
      const elapsed = performance.now() - lightboxState.seekHoldStart;
      const nextInterval = elapsed < 1200 ? 300 : elapsed < 2400 ? 220 : 165;
      lightboxState.seekHoldTimer = setTimeout(tick, nextInterval);
    };
    lightboxState.seekHoldTimer = setTimeout(tick, 350);
  }

  function syncLightboxMediaLabels() {
    const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
    if (lightboxState.vidVolLabelEl) {
      lightboxState.vidVolLabelEl.textContent = `${Math.round(state.settings.volume * 100)}%`;
    }
    if (lightboxState.vidSpeedLabelEl) {
      const rateStr = Number(state.settings.playbackRate).toFixed(2).replace(/\.00$/, ".0").replace(/(\.\d)0$/, "$1");
      lightboxState.vidSpeedLabelEl.textContent = `${rateStr}x`;
    }
    if (lightboxState.vidLoopBtn) {
      const loopOn = !!state.settings.lightboxVideoLoop;
      lightboxState.vidLoopBtn.textContent = loopOn ? (isZh ? "🔁 循環" : "🔁 Loop") : (isZh ? "⏭️ 連播" : "⏭️ Next");
      lightboxState.vidLoopBtn.style.background = loopOn ? "#7D9D8B" : "#F7F8FA";
      lightboxState.vidLoopBtn.style.color = loopOn ? "#FFFFFF" : "#2D3748";
      lightboxState.vidLoopBtn.style.borderColor = loopOn ? "#7D9D8B" : "#CBD5E0";
    }
    if (lightboxState.photoAutoBtn) {
      const sec = Number(state.settings.lightboxPhotoAutoSec) || 0;
      const label = sec === 2 ? (isZh ? "⏱️ 2秒" : "⏱️ 2s") : sec === 5 ? (isZh ? "⏱️ 5秒" : "⏱️ 5s") : (isZh ? "⏸️ 手動" : "⏸️ Manual");
      lightboxState.photoAutoBtn.textContent = label;
      lightboxState.photoAutoBtn.style.background = sec > 0 ? "#6B8E9F" : "#F7F8FA";
      lightboxState.photoAutoBtn.style.color = sec > 0 ? "#FFFFFF" : "#2D3748";
      lightboxState.photoAutoBtn.style.borderColor = sec > 0 ? "#6B8E9F" : "#CBD5E0";
    }
  }

  function advanceOrCloseFromAutoplay() {
    if (!lightboxState.open) return;
    if (lightboxState.index + 1 < lightboxState.items.length) {
      lightboxState.index += 1;
      renderLightboxSlide();
    } else {
      closeImageLightbox(false);
    }
  }

  function schedulePhotoAutoAdvance() {
    clearPhotoAutoTimer();
    if (!lightboxState.open) return;
    const cur = lightboxState.items[lightboxState.index];
    if (!cur || cur.type !== "image") return;
    const sec = Number(state.settings.lightboxPhotoAutoSec) || 0;
    if (sec <= 0) return;
    if (lightboxState.scale > 1.05 || lightboxState.dragging) return;
    lightboxState.photoAutoTimer = setTimeout(() => {
      lightboxState.photoAutoTimer = 0;
      if (!lightboxState.open || lightboxState.scale > 1.05 || lightboxState.dragging) return;
      advanceOrCloseFromAutoplay();
    }, sec * 1000);
  }

  function preloadUpcomingHighRes() {
    clearPreloadTimer();
    if (!lightboxState.open || lightboxState.items.length <= 1) return;
    lightboxState.preloadTimer = setTimeout(() => {
      lightboxState.preloadTimer = 0;
      if (!lightboxState.open) return;
      const targets = [lightboxState.index + 1, lightboxState.index + 2];
      for (let i = 0; i < targets.length; i++) {
        const idx = targets[i];
        if (idx >= lightboxState.items.length) continue;
        const item = lightboxState.items[idx];
        if (!item || item.type !== "image" || item.highResDone || item.preloading || !item.link) continue;
        if (item.natW >= HIGHRES_MIN_WIDTH) {
          item.highResDone = true;
          continue;
        }
        if (!resolveSameOriginPhotoUrl(item.link)) continue;
        item.preloading = true;
        fetchSameOriginHighResUrl(item.link).then((hdUrl) => {
          item.preloading = false;
          if (!hdUrl || hdUrl === item.src) {
            item.highResDone = true;
            return;
          }
          const pre = new Image();
          pre.onload = () => {
            item.highResDone = true;
            if (pre.naturalWidth > item.natW) {
              item.src = hdUrl;
              item.natW = pre.naturalWidth;
              item.natH = pre.naturalHeight;
              item.upgraded = true;
            }
          };
          pre.onerror = () => {
            item.highResDone = true;
          };
          pre.src = hdUrl;
        });
      }
    }, 250);
  }

  function hideZoomTriggerButton() {
    lightboxState.zoomBtnTarget = null;
    if (lightboxState.zoomBtn) {
      lightboxState.zoomBtn.style.display = "none";
    }
  }

  function getImageSourceUrl(img) {
    if (!img || img.tagName !== "IMG") return "";
    const srcset = img.getAttribute("srcset");
    if (srcset && srcset.includes(",")) {
      let bestUrl = "";
      let bestScore = -1;
      const parts = srcset.split(",");
      for (let i = 0; i < parts.length; i++) {
        const seg = parts[i].trim().split(/\s+/);
        if (!seg[0]) continue;
        const desc = seg[1] ? seg[1].toLowerCase() : "1x";
        const num = parseFloat(desc);
        const score = Number.isFinite(num) ? (desc.endsWith("w") ? num : num * 1000) : 1000;
        if (score >= bestScore) {
          bestScore = score;
          bestUrl = seg[0];
        }
      }
      if (bestUrl) return bestUrl;
    }
    const cur = typeof img.currentSrc === "string" ? img.currentSrc.trim() : "";
    if (cur) return cur;
    const raw = img.getAttribute("src");
    return typeof raw === "string" ? raw.trim() : "";
  }

  function decodeHtmlAndJsonUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    return raw
      .replace(/\\\//g, "/")
      .replace(/\\u0026/gi, "&")
      .replace(/&amp;/gi, "&")
      .trim();
  }

  function extractHighResImageFromHtml(html) {
    if (!html || typeof html !== "string") return "";
    // 1. 最精準通道：FB CometPhotoRootContentQuery <link rel="preload" as="image">
    const preloadRe = /<link[^>]+href=["'](https:\/\/scontent[^"']+)["'][^>]+as=["']image["'][^>]+data-preloader=["'][^"']*CometPhoto[^"']*["']/i;
    const pm = preloadRe.exec(html);
    if (pm && pm[1]) {
      return decodeHtmlAndJsonUrl(pm[1]);
    }
    // 2. 全排列 JSON 物件通道：通吃 uri/width/height 任意順序，取面積最大且 width >= 400
    let bestUrl = "";
    let bestArea = 0;
    const objRe = /\{[^{}]{0,600}"uri"\s*:\s*"(https:(?:\\\/|\/){2}scontent[^"]+)"[^{}]{0,200}\}/g;
    let m;
    while ((m = objRe.exec(html)) !== null) {
      const chunk = m[0];
      const wm = /"width"\s*:\s*(\d+)/.exec(chunk);
      const hm = /"height"\s*:\s*(\d+)/.exec(chunk);
      if (!wm || !hm) continue;
      const w = parseInt(wm[1], 10) || 0;
      const h = parseInt(hm[1], 10) || 0;
      const area = w * h;
      if (w >= 400 && area > bestArea) {
        bestArea = area;
        bestUrl = decodeHtmlAndJsonUrl(m[1]);
      }
    }
    if (bestUrl) return bestUrl;
    // 3. 備援：extensions.prefetch_uris_v2
    const pfRe = /"prefetch_uris_v2"\s*:\s*\[\s*\{\s*"uri"\s*:\s*"(https:(?:\\\/|\/){2}scontent[^"]+)"/i;
    const pfm = pfRe.exec(html);
    if (pfm && pfm[1]) {
      return decodeHtmlAndJsonUrl(pfm[1]);
    }
    // 4. 備援：og:image
    const ogMatch = /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i.exec(html) ||
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i.exec(html);
    if (ogMatch && ogMatch[1]) {
      return decodeHtmlAndJsonUrl(ogMatch[1]);
    }
    return "";
  }

  function resolveSameOriginPhotoUrl(rawLink) {
    if (!rawLink || typeof rawLink !== "string") return null;
    let u;
    try {
      u = new URL(rawLink, window.location.origin);
    } catch {
      return null;
    }
    if (u.origin !== window.location.origin) return null;
    if (!SAME_ORIGIN_PHOTO_PATH_RE.test(u.pathname)) return null;
    const fbid = u.searchParams.get("fbid");
    const cacheKey = fbid ? `fbid:${fbid}` : u.pathname + u.search;
    return { url: u.toString(), cacheKey };
  }

  function fetchSameOriginHighResUrl(rawLink) {
    const info = resolveSameOriginPhotoUrl(rawLink);
    if (!info) return Promise.resolve("");
    if (highResUrlCache.has(info.cacheKey)) {
      return Promise.resolve(highResUrlCache.get(info.cacheKey));
    }
    if (highResInflight.has(info.cacheKey)) {
      return highResInflight.get(info.cacheKey);
    }
    const fetchFn = (pageWindow && typeof pageWindow.fetch === "function")
      ? pageWindow.fetch.bind(pageWindow)
      : (typeof window.fetch === "function" ? window.fetch.bind(window) : null);
    if (!fetchFn) return Promise.resolve("");

    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch {} }, 8000) : 0;
    const task = fetchFn(info.url, {
        method: "GET",
        credentials: "include",
        redirect: "follow",
        headers: {
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        },
        signal: ctrl ? ctrl.signal : undefined,
      })
      .then((resp) => (resp && resp.ok ? resp.text() : ""))
      .then((html) => {
        const url = extractHighResImageFromHtml(html);
        highResUrlCache.set(info.cacheKey, url);
        if (highResUrlCache.size > HIGHRES_CACHE_MAX) {
          const firstKey = highResUrlCache.keys().next().value;
          if (firstKey !== undefined) highResUrlCache.delete(firstKey);
        }
        return url;
      })
      .catch(() => "")
      .finally(() => {
        if (timer) clearTimeout(timer);
        highResInflight.delete(info.cacheKey);
      });
    highResInflight.set(info.cacheKey, task);
    return task;
  }

  function setLightboxHdBadge(mode) {
    const badge = lightboxState.hdBadgeEl;
    if (!badge) return;
    if (mode === "loading") {
      badge.textContent = "HD…";
      badge.style.display = "inline-flex";
      badge.style.background = "#EDF2F7";
      badge.style.color = "#6B8E9F";
    } else if (mode === "ready") {
      badge.textContent = "HD";
      badge.style.display = "inline-flex";
      badge.style.background = "#7D9D8B";
      badge.style.color = "#FFFFFF";
    } else {
      badge.style.display = "none";
    }
  }

  function maybeUpgradeSlideToHighRes(item, token) {
    if (!item || item.type !== "image" || !item.link) {
      setLightboxHdBadge("none");
      return;
    }
    if (item.highResDone) {
      setLightboxHdBadge(item.upgraded ? "ready" : "none");
      return;
    }
    const curW = (lightboxState.imgEl && lightboxState.imgEl.naturalWidth > 0) ? lightboxState.imgEl.naturalWidth : item.natW;
    if (curW >= HIGHRES_MIN_WIDTH) {
      item.highResDone = true;
      setLightboxHdBadge("none");
      return;
    }
    if (!resolveSameOriginPhotoUrl(item.link)) {
      setLightboxHdBadge("none");
      return;
    }
    setLightboxHdBadge("loading");
    fetchSameOriginHighResUrl(item.link).then((hdUrl) => {
      if (!hdUrl || hdUrl === item.src) {
        item.highResDone = true;
        if (lightboxState.open && lightboxState.renderToken === token) setLightboxHdBadge("none");
        return;
      }
      const pre = new Image();
      pre.onload = () => {
        item.highResDone = true;
        if (pre.naturalWidth > curW) {
          item.src = hdUrl;
          item.natW = pre.naturalWidth;
          item.natH = pre.naturalHeight;
          item.upgraded = true;
          if (lightboxState.open && lightboxState.renderToken === token && lightboxState.imgEl) {
            lightboxState.imgEl.src = hdUrl;
            applyLightboxNaturalSizing(item);
            applyLightboxTransform();
            setLightboxHdBadge("ready");
          }
        } else if (lightboxState.open && lightboxState.renderToken === token) {
          setLightboxHdBadge("none");
        }
      };
      pre.onerror = () => {
        item.highResDone = true;
        if (lightboxState.open && lightboxState.renderToken === token) setLightboxHdBadge("none");
      };
      pre.src = hdUrl;
    });
  }

  function isOpaqueBackgroundColor(bg) {
    if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") return false;
    const m = /^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*([0-9.]+))?\s*\)$/i.exec(bg.trim());
    if (!m) return false;
    if (m[1] === undefined) return true;
    return parseFloat(m[1]) > 0.08;
  }

  function isSettingsOrDrawerBlocking() {
    const modal = resources.settingsModal || document.getElementById("ffe-settings-modal");
    if (modal && modal.isConnected && modal.classList.contains("ffe-modal-open")) return true;
    return false;
  }

  function isOccludedByUpperLayer(x, y, targetEl) {
    if (isSettingsOrDrawerBlocking()) return true;
    if (typeof document.elementsFromPoint !== "function") return false;
    const stack = document.elementsFromPoint(x, y);
    for (let i = 0; i < stack.length; i++) {
      const el = stack[i];
      if (!el || el === document.body || el === document.documentElement) break;
      if (el === targetEl || el.contains(targetEl) || targetEl.contains(el)) break;
      if (el.id === "ffe-img-zoom-btn") continue;
      const upperHost = el.closest ? el.closest(UPPER_LAYER_SELECTOR) : null;
      if (upperHost && !upperHost.contains(targetEl)) return true;
      const cs = window.getComputedStyle(el);
      if (cs.pointerEvents !== "none" && isOpaqueBackgroundColor(cs.backgroundColor)) {
        return true;
      }
    }
    return false;
  }

  function isEligiblePostImage(img) {
    if (!img || img.tagName !== "IMG" || !img.isConnected) return false;
    const src = getImageSourceUrl(img);
    if (!src || src.startsWith("data:image/svg")) return false;
    if (img.closest(".ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-image-lightbox, #ffe-img-zoom-btn")) return false;
    if (img.closest('[data-ffe-filtered="1"], [aria-hidden="true"], [inert]')) return false;
    if (img.closest('[data-ad-rendering-role="profile_name"], h2, h3')) return false;
    if (img.closest("video")) return false;
    const st = window.getComputedStyle(img);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return false;
    const r = img.getBoundingClientRect();
    if (r.width < 120 || r.height < 90) return false;
    if (img.complete && img.naturalWidth > 0 && (img.naturalWidth < 140 || img.naturalHeight < 100)) return false;
    return true;
  }

  function isEligiblePostVideo(video) {
    if (!video || video.tagName !== "VIDEO" || !video.isConnected) return false;
    if (document.pictureInPictureElement === video) return false;
    if (typeof isBlockedOrHiddenVideo === "function" && isBlockedOrHiddenVideo(video)) return false;
    if (video.closest(".ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-image-lightbox, #ffe-img-zoom-btn")) return false;
    if (video.closest('[data-ffe-filtered="1"], [aria-hidden="true"], [inert]')) return false;
    if (video.closest("[data-commentid]")) return false;
    if (video.closest('[data-type="hscroll-child"]')) return false;
    const st = window.getComputedStyle(video);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return false;
    const r = video.getBoundingClientRect();
    if (r.width < 120 || r.height < 90) return false;
    return true;
  }

  function getMediaLinkForElement(el) {
    const a = el && el.closest ? el.closest("a[href]") : null;
    if (!a) return "";
    const raw = a.getAttribute("href");
    if (!raw || raw.startsWith("#") || raw.startsWith("javascript:")) return "";
    if (typeof cleanFacebookUrl === "function") {
      try {
        return cleanFacebookUrl(raw);
      } catch {
        return raw;
      }
    }
    return raw;
  }

  function collectPostMedia(targetEl) {
    const postRoot =
      targetEl.closest('[role="article"]') ||
      targetEl.closest("[aria-posinset]") ||
      targetEl.closest("[data-store-id]") ||
      targetEl.parentElement;
    const nodes = postRoot && postRoot.querySelectorAll ? postRoot.querySelectorAll("img, video") : [targetEl];
    const items = [];
    const seen = new Set();
    let activeIdx = 0;

    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (el.tagName === "IMG") {
        if (el !== targetEl && !isEligiblePostImage(el)) continue;
        const src = getImageSourceUrl(el);
        if (!src || seen.has(`img:${src}`)) continue;
        seen.add(`img:${src}`);
        if (el === targetEl) activeIdx = items.length;
        items.push({
          type: "image",
          key: `img:${src}`,
          src,
          link: getMediaLinkForElement(el),
          natW: el.naturalWidth > 0 ? el.naturalWidth : 0,
          natH: el.naturalHeight > 0 ? el.naturalHeight : 0,
          alt: el.getAttribute("alt") ? el.getAttribute("alt") : "",
        });
      } else if (el.tagName === "VIDEO") {
        if (el !== targetEl && !isEligiblePostVideo(el)) continue;
        if (seen.has(el)) continue;
        seen.add(el);
        if (el === targetEl) activeIdx = items.length;
        items.push({
          type: "video",
          key: el.currentSrc ? `vid:${el.currentSrc}` : `vid:${i}`,
          videoEl: el,
          link: getMediaLinkForElement(el),
        });
      }
    }

    if (!items.length) {
      if (targetEl.tagName === "VIDEO") {
        items.push({ type: "video", key: "vid:0", videoEl: targetEl, link: getMediaLinkForElement(targetEl) });
      } else {
        const src = getImageSourceUrl(targetEl);
        if (src) {
          items.push({
            type: "image",
            key: `img:${src}`,
            src,
            link: getMediaLinkForElement(targetEl),
            natW: targetEl.naturalWidth > 0 ? targetEl.naturalWidth : 0,
            natH: targetEl.naturalHeight > 0 ? targetEl.naturalHeight : 0,
            alt: targetEl.getAttribute("alt") ? targetEl.getAttribute("alt") : "",
          });
        }
      }
      activeIdx = 0;
    }
    return { items, activeIdx };
  }

  function restorePortalVideo(shouldPause) {
    const portal = lightboxState.activeVideoPortal;
    if (!portal) return;
    lightboxState.activeVideoPortal = null;
    const { video, placeholder, origStyle, origControls, origLoop, onEnded } = portal;
    try {
      if (video && onEnded) video.removeEventListener("ended", onEnded);
      if (video) video.removeAttribute("data-ffe-lightbox-video");
      if (shouldPause && video && !video.paused && document.pictureInPictureElement !== video) {
        video.pause();
      }
      if (typeof manualPlayingVideos !== "undefined" && video) {
        manualPlayingVideos.delete(video);
      }
      if (video) {
        video.style.cssText = origStyle;
        video.controls = origControls;
        video.loop = origLoop;
        if (placeholder && placeholder.parentNode) {
          placeholder.parentNode.insertBefore(video, placeholder);
        }
      }
    } catch {}
    try {
      if (placeholder && placeholder.parentNode) {
        placeholder.parentNode.removeChild(placeholder);
      }
    } catch {}
  }

  function mountPortalVideo(video) {
    if (!video || !video.isConnected || !lightboxState.stageEl) return;
    restorePortalVideo(true);
    const parent = video.parentNode;
    if (!parent) return;
    const rect = video.getBoundingClientRect();
    const placeholder = document.createElement("div");
    placeholder.setAttribute("data-ffe-video-placeholder", "1");
    placeholder.style.width = `${Math.max(1, Math.round(rect.width))}px`;
    placeholder.style.height = `${Math.max(1, Math.round(rect.height))}px`;
    placeholder.style.visibility = "hidden";
    placeholder.style.pointerEvents = "none";

    const origStyle = video.style.cssText;
    const origControls = !!video.controls;
    const origLoop = !!video.loop;
    parent.insertBefore(placeholder, video);

    const onEnded = () => {
      if (!lightboxState.open) return;
      if (state.settings.lightboxVideoLoop) {
        try {
          video.currentTime = 0;
          const p = video.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        } catch {}
        return;
      }
      advanceOrCloseFromAutoplay();
    };
    video.setAttribute("data-ffe-lightbox-video", "1");
    video.loop = !!state.settings.lightboxVideoLoop;
    video.addEventListener("ended", onEnded);

    lightboxState.activeVideoPortal = { video, placeholder, origStyle, origControls, origLoop, onEnded };
    Object.assign(video.style, {
      position: "static",
      maxWidth: "94vw",
      maxHeight: "82vh",
      width: "auto",
      height: "auto",
      objectFit: "contain",
      borderRadius: "6px",
      boxShadow: "0 12px 36px rgba(15, 23, 42, 0.35)",
      display: "block",
      background: "#1A202C",
    });
    video.controls = true;
    lightboxState.stageEl.appendChild(video);

    if (typeof manualPlayingVideos !== "undefined") manualPlayingVideos.add(video);
    if (typeof applyVolumeTo === "function" && state.buttons.volume) applyVolumeTo(video);
    if (typeof applySpeedTo === "function" && state.buttons.speed) applySpeedTo(video);
    if (typeof unmuteVideoViaNativeButton === "function" && state.buttons.volume) {
      unmuteVideoViaNativeButton(video);
    }
    try {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch {}
  }

  function applyLightboxTransform() {
    const img = lightboxState.imgEl;
    if (!img) return;
    img.style.transform = `translate3d(${Math.round(lightboxState.tx)}px, ${Math.round(lightboxState.ty)}px, 0) scale(${lightboxState.scale.toFixed(3)}) rotate(${lightboxState.rotation}deg)`;
    img.style.cursor = lightboxState.scale > 1.01 ? (lightboxState.dragging ? "grabbing" : "grab") : "zoom-in";
    if (lightboxState.scaleEl) {
      lightboxState.scaleEl.textContent = `${Math.round(lightboxState.scale * 100)}%`;
    }
  }

  function applyLightboxNaturalSizing(item) {
    const img = lightboxState.imgEl;
    if (!img) return;
    const natW = img.naturalWidth > 0 ? img.naturalWidth : item.natW;
    const natH = img.naturalHeight > 0 ? img.naturalHeight : item.natH;
    img.style.maxWidth = natW > 0 ? `min(94vw, ${natW}px)` : "94vw";
    img.style.maxHeight = natH > 0 ? `min(84vh, ${natH}px)` : "84vh";
    img.style.width = "auto";
    img.style.height = "auto";
  }

  function renderLightboxSlide() {
    const item = lightboxState.items[lightboxState.index];
    if (!item || !lightboxState.imgEl) return;
    stopSeekHold();
    clearPhotoAutoTimer();
    restorePortalVideo(true);
    clearLightboxExitTimer();
    lightboxState.scale = 1;
    lightboxState.rotation = 0;
    lightboxState.tx = 0;
    lightboxState.ty = 0;

    const isVideo = item.type === "video" && item.videoEl;
    const img = lightboxState.imgEl;
    const token = ++lightboxState.renderToken;
    if (isVideo) {
      img.style.display = "none";
      img.removeAttribute("src");
      setLightboxHdBadge("none");
      mountPortalVideo(item.videoEl);
    } else {
      img.style.display = "block";
      img.src = item.src;
      img.alt = item.alt;
      applyLightboxNaturalSizing(item);
      applyLightboxTransform();
      maybeUpgradeSlideToHighRes(item, token);
      schedulePhotoAutoAdvance();
    }

    const total = lightboxState.items.length;
    if (lightboxState.counterEl) {
      lightboxState.counterEl.textContent = `${lightboxState.index + 1} / ${total}`;
    }
    const multi = total > 1;
    if (lightboxState.bottomNavEl) lightboxState.bottomNavEl.style.display = multi ? "flex" : "none";
    if (lightboxState.scaleEl) lightboxState.scaleEl.style.display = isVideo ? "none" : "inline-block";
    if (lightboxState.rotateBtn) lightboxState.rotateBtn.style.display = isVideo ? "none" : "inline-flex";
    if (lightboxState.resetBtn) lightboxState.resetBtn.style.display = isVideo ? "none" : "inline-flex";
    if (lightboxState.photoAutoBtn) lightboxState.photoAutoBtn.style.display = isVideo ? "none" : "inline-flex";
    if (lightboxState.vidControlsEl) lightboxState.vidControlsEl.style.display = isVideo ? "inline-flex" : "none";
    if (lightboxState.pipBtn) lightboxState.pipBtn.style.display = isVideo ? "inline-flex" : "none";
    if (lightboxState.openLinkBtn) {
      lightboxState.openLinkBtn.style.display = item.link ? "inline-flex" : "none";
    }
    syncLightboxMediaLabels();
    preloadUpcomingHighRes();
  }

  function stepLightboxSlide(delta) {
    if (!lightboxState.open || lightboxState.items.length <= 1) return false;
    const len = lightboxState.items.length;
    lightboxState.index = (lightboxState.index + delta + len) % len;
    renderLightboxSlide();
    return true;
  }

  function zoomLightboxBy(factor) {
    if (!lightboxState.open) return;
    const cur = lightboxState.items[lightboxState.index];
    if (cur && cur.type === "video") return;
    const next = Math.max(0.5, Math.min(5.0, lightboxState.scale * factor));
    lightboxState.scale = Number(next.toFixed(3));
    if (lightboxState.scale <= 1.01) {
      lightboxState.tx = 0;
      lightboxState.ty = 0;
      schedulePhotoAutoAdvance();
    } else {
      clearPhotoAutoTimer();
    }
    applyLightboxTransform();
  }

  function resetLightboxView() {
    lightboxState.scale = 1;
    lightboxState.rotation = 0;
    lightboxState.tx = 0;
    lightboxState.ty = 0;
    applyLightboxTransform();
    schedulePhotoAutoAdvance();
  }

  function closeImageLightbox(keepVideoPlaying) {
    clearLightboxHoverTimer();
    clearLightboxExitTimer();
    stopSeekHold();
    clearPhotoAutoTimer();
    clearPreloadTimer();
    restorePortalVideo(!keepVideoPlaying);
    const currentItem = lightboxState.items[lightboxState.index];
    if (currentItem && currentItem.key) {
      lightboxState.lastClosedKey = currentItem.key;
      lightboxState.lastClosedAt = performance.now();
    }
    lightboxState.open = false;
    lightboxState.dragging = false;
    lightboxState.dragMoved = false;
    lightboxState.items = [];
    lightboxState.index = 0;
    if (lightboxState.backdrop) {
      lightboxState.backdrop.style.display = "none";
    }
    if (lightboxState.imgEl) {
      lightboxState.imgEl.removeAttribute("src");
    }
  }

  function createLightboxButton(text, title, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = text;
    btn.title = title;
    Object.assign(btn.style, {
      border: "1px solid #CBD5E0",
      borderRadius: "6px",
      background: "#F7F8FA",
      color: "#2D3748",
      fontSize: "12px",
      fontWeight: "600",
      padding: "4px 9px",
      cursor: "pointer",
      lineHeight: "1.2",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
    });
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick(e);
    });
    return btn;
  }

  function ensureLightboxDom() {
    if (lightboxState.backdrop && lightboxState.backdrop.isConnected) return lightboxState.backdrop;
    if (!document.body) return null;
    const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;

    const backdrop = document.createElement("div");
    backdrop.id = "ffe-image-lightbox";
    backdrop.setAttribute("data-ffe-ui", "1");
    backdrop.setAttribute("aria-modal", "true");
    Object.assign(backdrop.style, {
      position: "fixed",
      inset: "0",
      width: "100vw",
      height: "100vh",
      background: "rgba(38, 46, 58, 0.86)",
      backdropFilter: "blur(4px)",
      zIndex: LIGHTBOX_ZINDEX,
      display: "none",
      alignItems: "center",
      justifyContent: "center",
      userSelect: "none",
      overflow: "hidden",
    });

    const stageEl = document.createElement("div");
    stageEl.setAttribute("data-ffe-lightbox-stage", "1");
    Object.assign(stageEl.style, {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      maxWidth: "94vw",
      maxHeight: "84vh",
      position: "relative",
    });

    // 頂部淺色系控制膠囊列（含 PiP 整合）
    const toolbar = document.createElement("div");
    toolbar.setAttribute("data-ffe-lightbox-ui", "1");
    Object.assign(toolbar.style, {
      position: "fixed",
      top: "14px",
      left: "50%",
      transform: "translateX(-50%)",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      padding: "6px 10px",
      borderRadius: "10px",
      background: "rgba(247, 248, 250, 0.96)",
      border: "1px solid #CBD5E0",
      boxShadow: "0 6px 20px rgba(30, 41, 59, 0.22)",
      zIndex: "3",
      fontFamily: "system-ui, -apple-system, sans-serif",
    });

    const counterEl = document.createElement("span");
    Object.assign(counterEl.style, {
      fontSize: "12px",
      fontWeight: "700",
      color: "#2D3748",
      padding: "0 4px",
      fontFamily: "ui-monospace, monospace",
    });
    const scaleEl = document.createElement("span");
    Object.assign(scaleEl.style, {
      fontSize: "12px",
      fontWeight: "600",
      color: "#6B8E9F",
      minWidth: "40px",
      textAlign: "center",
      fontFamily: "ui-monospace, monospace",
    });
    const hdBadgeEl = document.createElement("span");
    hdBadgeEl.id = "ffe-lightbox-hd-badge";
    Object.assign(hdBadgeEl.style, {
      fontSize: "11px",
      fontWeight: "700",
      padding: "2px 6px",
      borderRadius: "4px",
      display: "none",
      alignItems: "center",
      fontFamily: "ui-monospace, monospace",
    });

    const rotateBtn = createLightboxButton("⟲", isZh ? "旋轉 90° (R)" : "Rotate 90° (R)", () => {
      lightboxState.rotation = (lightboxState.rotation + 90) % 360;
      applyLightboxTransform();
    });
    const resetBtn = createLightboxButton("1:1", isZh ? "重設縮放與角度 (0)" : "Reset zoom & rotation (0)", resetLightboxView);

    // 照片模式：單一按鈕三段循環自動播放（關閉 / 2秒 / 5秒）
    const photoAutoBtn = createLightboxButton(
      isZh ? "⏸️ 手動" : "⏸️ Manual",
      isZh ? "照片自動播放切換（手動 → 2秒 → 5秒；末張自動退出）" : "Photo auto-advance (Manual → 2s → 5s; auto-exits after last)",
      () => {
        const curSec = Number(state.settings.lightboxPhotoAutoSec) || 0;
        const nextSec = curSec === 0 ? 2 : curSec === 2 ? 5 : 0;
        state.settings.lightboxPhotoAutoSec = nextSec;
        GM_setValue("lightboxPhotoAutoSec", nextSec);
        syncLightboxMediaLabels();
        schedulePhotoAutoAdvance();
      },
    );
    photoAutoBtn.id = "ffe-lb-photo-auto";

    // 影片模式：整合快進/退5秒（長按三段漸進加速）、音量、倍速、循環/連播、全螢幕
    const vidControlsEl = document.createElement("div");
    vidControlsEl.id = "ffe-lightbox-vid-controls";
    Object.assign(vidControlsEl.style, {
      display: "none",
      alignItems: "center",
      gap: "4px",
    });

    const makeSeekHoldBtn = (id, text, title, deltaSec) => {
      const b = document.createElement("button");
      b.type = "button";
      b.id = id;
      b.textContent = text;
      b.title = title;
      Object.assign(b.style, {
        border: "1px solid #CBD5E0",
        borderRadius: "6px",
        background: "#F7F8FA",
        color: "#2D3748",
        fontSize: "12px",
        fontWeight: "600",
        padding: "4px 8px",
        cursor: "pointer",
        lineHeight: "1.2",
        display: "inline-flex",
        alignItems: "center",
      });
      b.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        startSeekHold(deltaSec);
      });
      b.addEventListener("pointerup", (e) => { e.stopPropagation(); stopSeekHold(); });
      b.addEventListener("pointercancel", () => stopSeekHold());
      b.addEventListener("pointerleave", () => stopSeekHold());
      b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); });
      return b;
    };

    const seekBackBtn = makeSeekHoldBtn("ffe-lb-seek-back", "⏪ -5s", isZh ? "快退 5 秒（按住漸進加速，上限 6 次/秒）" : "Rewind 5s (hold to accelerate up to 6x/s)", -5);
    const seekFwdBtn = makeSeekHoldBtn("ffe-lb-seek-fwd", "⏩ +5s", isZh ? "快進 5 秒（按住漸進加速，上限 6 次/秒）" : "Forward 5s (hold to accelerate up to 6x/s)", 5);
    const seekBadgeEl = document.createElement("span");
    seekBadgeEl.id = "ffe-lb-seek-badge";
    Object.assign(seekBadgeEl.style, {
      fontSize: "11px",
      fontWeight: "700",
      padding: "2px 6px",
      borderRadius: "4px",
      background: "#6B8E9F",
      color: "#FFFFFF",
      display: "none",
      fontFamily: "ui-monospace, monospace",
    });

    const makeMiniStepBtn = (text, title, onClick) => {
      const b = createLightboxButton(text, title, onClick);
      b.style.padding = "3px 6px";
      b.style.minWidth = "22px";
      return b;
    };
    const makeMiniVal = (id) => {
      const s = document.createElement("span");
      s.id = id;
      Object.assign(s.style, {
        fontSize: "11.5px",
        fontWeight: "700",
        color: "#6B8E9F",
        minWidth: "32px",
        textAlign: "center",
        fontFamily: "ui-monospace, monospace",
      });
      return s;
    };

    const vidVolDown = makeMiniStepBtn("🔊−", isZh ? "降低音量" : "Volume down", () => {
      if (typeof adjustVolume === "function") adjustVolume(-0.1);
      syncLightboxMediaLabels();
    });
    const vidVolLabelEl = makeMiniVal("ffe-lb-vol-label");
    const vidVolUp = makeMiniStepBtn("+", isZh ? "提高音量" : "Volume up", () => {
      if (typeof adjustVolume === "function") adjustVolume(0.1);
      syncLightboxMediaLabels();
    });

    const vidSpeedDown = makeMiniStepBtn("⏩−", isZh ? "降低倍速" : "Speed down", () => {
      if (typeof adjustPlaybackSpeed === "function") adjustPlaybackSpeed(-SPEED_STEP);
      syncLightboxMediaLabels();
    });
    const vidSpeedLabelEl = makeMiniVal("ffe-lb-speed-label");
    const vidSpeedUp = makeMiniStepBtn("+", isZh ? "提高倍速" : "Speed up", () => {
      if (typeof adjustPlaybackSpeed === "function") adjustPlaybackSpeed(SPEED_STEP);
      syncLightboxMediaLabels();
    });

    const vidLoopBtn = createLightboxButton(
      isZh ? "⏭️ 連播" : "⏭️ Next",
      isZh ? "切換影片循環播放／播完自動切下一項（無下項則退出）" : "Toggle video loop vs auto-next/exit",
      () => {
        const next = !state.settings.lightboxVideoLoop;
        state.settings.lightboxVideoLoop = next;
        GM_setValue("lightboxVideoLoop", next);
        const cur = lightboxState.items[lightboxState.index];
        if (cur && cur.type === "video" && cur.videoEl) {
          cur.videoEl.loop = next;
        }
        syncLightboxMediaLabels();
      },
    );
    vidLoopBtn.id = "ffe-lb-vid-loop";

    const fullscreenBtn = createLightboxButton(
      isZh ? "⛶ 全螢幕" : "⛶ Full",
      isZh ? "切換影片全螢幕" : "Toggle fullscreen",
      () => {
        if (document.fullscreenElement && typeof document.exitFullscreen === "function") {
          try {
            const p = document.exitFullscreen();
            if (p && typeof p.catch === "function") p.catch(() => {});
          } catch {}
          return;
        }
        const cur = lightboxState.items[lightboxState.index];
        const v = cur && cur.type === "video" ? cur.videoEl : null;
        if (v && typeof v.requestFullscreen === "function") {
          try {
            const p = v.requestFullscreen();
            if (p && typeof p.catch === "function") p.catch(() => {});
          } catch {}
        }
      },
    );
    fullscreenBtn.id = "ffe-lb-fullscreen";

    vidControlsEl.appendChild(seekBackBtn);
    vidControlsEl.appendChild(seekFwdBtn);
    vidControlsEl.appendChild(seekBadgeEl);
    vidControlsEl.appendChild(vidVolDown);
    vidControlsEl.appendChild(vidVolLabelEl);
    vidControlsEl.appendChild(vidVolUp);
    vidControlsEl.appendChild(vidSpeedDown);
    vidControlsEl.appendChild(vidSpeedLabelEl);
    vidControlsEl.appendChild(vidSpeedUp);
    vidControlsEl.appendChild(vidLoopBtn);
    vidControlsEl.appendChild(fullscreenBtn);

    const pipBtn = createLightboxButton(
      isZh ? "🖼️ 子母畫面" : "🖼️ PiP",
      isZh ? "切換子母畫面 (P)" : "Picture-in-Picture (P)",
      () => {
        const cur = lightboxState.items[lightboxState.index];
        const v = cur && cur.type === "video" ? cur.videoEl : null;
        if (!v || typeof v.requestPictureInPicture !== "function") return;
        try {
          if (v.disablePictureInPicture) v.disablePictureInPicture = false;
          const p = v.requestPictureInPicture();
          const onDone = () => {
            closeImageLightbox(true);
            if (v.paused) {
              try {
                const playRes = v.play();
                if (playRes && typeof playRes.catch === "function") playRes.catch(() => {});
              } catch {}
            }
          };
          if (p && typeof p.then === "function") p.then(onDone).catch(() => {});
          else onDone();
        } catch {}
      },
    );
    pipBtn.id = "ffe-lightbox-pip-btn";
    pipBtn.style.display = "none";

    const openLinkBtn = createLightboxButton(
      isZh ? "🔗 原頁面" : "🔗 Original",
      isZh ? "於新分頁開啟 FB 原貼文／相片頁" : "Open original Facebook post/photo page",
      () => {
        const cur = lightboxState.items[lightboxState.index];
        if (cur && cur.link) {
          window.open(cur.link, "_blank", "noopener,noreferrer");
        }
      },
    );
    const closeBtn = createLightboxButton("✕", isZh ? "關閉 (ESC)" : "Close (ESC)", () => closeImageLightbox(false));
    closeBtn.style.background = "#7D9D8B";
    closeBtn.style.color = "#FFFFFF";
    closeBtn.style.borderColor = "#7D9D8B";

    toolbar.appendChild(counterEl);
    toolbar.appendChild(scaleEl);
    toolbar.appendChild(hdBadgeEl);
    toolbar.appendChild(rotateBtn);
    toolbar.appendChild(resetBtn);
    toolbar.appendChild(photoAutoBtn);
    toolbar.appendChild(vidControlsEl);
    toolbar.appendChild(pipBtn);
    toolbar.appendChild(openLinkBtn);
    toolbar.appendChild(closeBtn);
    toolbar.addEventListener("click", (e) => e.stopPropagation());

    // 中央下方半透明左右切換膠囊列
    const bottomNavEl = document.createElement("div");
    bottomNavEl.id = "ffe-lightbox-bottom-nav";
    bottomNavEl.setAttribute("data-ffe-lightbox-ui", "1");
    Object.assign(bottomNavEl.style, {
      position: "fixed",
      bottom: "22px",
      left: "50%",
      transform: "translateX(-50%)",
      display: "none",
      alignItems: "center",
      gap: "14px",
      padding: "6px 14px",
      borderRadius: "999px",
      background: "rgba(247, 248, 250, 0.72)",
      border: "1px solid rgba(203, 213, 224, 0.85)",
      boxShadow: "0 4px 16px rgba(30, 41, 59, 0.22)",
      backdropFilter: "blur(6px)",
      zIndex: "3",
      transition: "background 0.15s ease",
    });
    bottomNavEl.addEventListener("pointerenter", () => {
      bottomNavEl.style.background = "rgba(247, 248, 250, 0.96)";
    });
    bottomNavEl.addEventListener("pointerleave", () => {
      bottomNavEl.style.background = "rgba(247, 248, 250, 0.72)";
    });
    bottomNavEl.addEventListener("click", (e) => e.stopPropagation());

    const makeNavBtn = (symbol, delta, label) => {
      const nav = document.createElement("button");
      nav.type = "button";
      nav.textContent = symbol;
      nav.title = label;
      Object.assign(nav.style, {
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        border: "1px solid #CBD5E0",
        background: "rgba(255, 255, 255, 0.88)",
        color: "#2D3748",
        fontSize: "18px",
        fontWeight: "700",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: "1",
      });
      nav.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        stepLightboxSlide(delta);
      });
      return nav;
    };
    const prevBtn = makeNavBtn("‹", -1, isZh ? "上一張 (←)" : "Previous (←)");
    const nextBtn = makeNavBtn("›", 1, isZh ? "下一張 (→)" : "Next (→)");
    bottomNavEl.appendChild(prevBtn);
    bottomNavEl.appendChild(nextBtn);

    const imgEl = document.createElement("img");
    imgEl.draggable = false;
    Object.assign(imgEl.style, {
      display: "block",
      objectFit: "contain",
      borderRadius: "4px",
      boxShadow: "0 12px 36px rgba(15, 23, 42, 0.35)",
      transition: "transform 0.08s ease-out",
      transformOrigin: "center center",
      cursor: "zoom-in",
    });

    imgEl.addEventListener("load", () => {
      const cur = lightboxState.items[lightboxState.index];
      if (cur && cur.type === "image") applyLightboxNaturalSizing(cur);
    });

    imgEl.addEventListener("dblclick", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (Math.abs(lightboxState.scale - 1) > 0.05 || lightboxState.rotation !== 0) {
        resetLightboxView();
      } else {
        zoomLightboxBy(2);
      }
    });

    imgEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      if (lightboxState.scale <= 1.01) return;
      e.preventDefault();
      lightboxState.dragging = true;
      lightboxState.dragMoved = false;
      lightboxState.dragStartX = e.clientX;
      lightboxState.dragStartY = e.clientY;
      lightboxState.originTx = lightboxState.tx;
      lightboxState.originTy = lightboxState.ty;
      try {
        imgEl.setPointerCapture?.(e.pointerId);
      } catch {}
      applyLightboxTransform();
    });

    imgEl.addEventListener("pointermove", (e) => {
      if (!lightboxState.dragging) return;
      e.preventDefault();
      e.stopPropagation();
      const dx = e.clientX - lightboxState.dragStartX;
      const dy = e.clientY - lightboxState.dragStartY;
      if (Math.hypot(dx, dy) > 3) lightboxState.dragMoved = true;
      lightboxState.tx = lightboxState.originTx + dx;
      lightboxState.ty = lightboxState.originTy + dy;
      applyLightboxTransform();
    });

    const endPan = (e) => {
      if (!lightboxState.dragging) return;
      lightboxState.dragging = false;
      try {
        imgEl.releasePointerCapture?.(e.pointerId);
      } catch {}
      applyLightboxTransform();
    };
    imgEl.addEventListener("pointerup", endPan);
    imgEl.addEventListener("pointercancel", endPan);
    imgEl.addEventListener("click", (e) => {
      e.stopPropagation();
      if (lightboxState.dragMoved) {
        lightboxState.dragMoved = false;
        return;
      }
      if (lightboxState.scale <= 1.01) {
        zoomLightboxBy(1.75);
      }
    });

    // 滾輪縮放（攔截避免背景動態牆捲動）
    backdrop.addEventListener(
      "wheel",
      (e) => {
        if (!lightboxState.open) return;
        e.preventDefault();
        e.stopPropagation();
        const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
        zoomLightboxBy(factor);
      },
      { passive: false },
    );

    // 幻燈片模式中：若開啟「圖外靜止自動退出」且已過 1200ms 保護期，游標停在空白區靜止 600ms 自動退出
    backdrop.addEventListener("pointermove", (e) => {
      if (!lightboxState.open || lightboxState.dragging || !state.buttons.lightboxAutoExit) {
        clearLightboxExitTimer();
        return;
      }
      if (performance.now() - lightboxState.openedAt < 1200) {
        clearLightboxExitTimer();
        return;
      }
      const onBlankArea = e.target === backdrop;
      if (!onBlankArea) {
        clearLightboxExitTimer();
        return;
      }
      const x = e.clientX;
      const y = e.clientY;
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      if (lightboxState.exitTimer && Math.hypot(x - lightboxState.exitAnchorX, y - lightboxState.exitAnchorY) <= 3) {
        return;
      }
      clearLightboxExitTimer();
      lightboxState.exitAnchorX = x;
      lightboxState.exitAnchorY = y;
      lightboxState.exitTimer = setTimeout(() => {
        lightboxState.exitTimer = 0;
        if (lightboxState.open && !lightboxState.dragging) {
          closeImageLightbox(false);
        }
      }, LIGHTBOX_EXIT_DELAY);
    });

    // 點擊照片外區域立即關閉返回貼文牆
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        e.preventDefault();
        e.stopPropagation();
        closeImageLightbox(false);
      }
    });

    stageEl.appendChild(imgEl);
    backdrop.appendChild(stageEl);
    backdrop.appendChild(toolbar);
    backdrop.appendChild(bottomNavEl);
    document.body.appendChild(backdrop);

    lightboxState.backdrop = backdrop;
    lightboxState.stageEl = stageEl;
    lightboxState.imgEl = imgEl;
    lightboxState.counterEl = counterEl;
    lightboxState.scaleEl = scaleEl;
    lightboxState.hdBadgeEl = hdBadgeEl;
    lightboxState.seekBadgeEl = seekBadgeEl;
    lightboxState.vidControlsEl = vidControlsEl;
    lightboxState.vidVolLabelEl = vidVolLabelEl;
    lightboxState.vidSpeedLabelEl = vidSpeedLabelEl;
    lightboxState.vidLoopBtn = vidLoopBtn;
    lightboxState.photoAutoBtn = photoAutoBtn;
    lightboxState.bottomNavEl = bottomNavEl;
    lightboxState.prevBtn = prevBtn;
    lightboxState.nextBtn = nextBtn;
    lightboxState.rotateBtn = rotateBtn;
    lightboxState.resetBtn = resetBtn;
    lightboxState.pipBtn = pipBtn;
    lightboxState.openLinkBtn = openLinkBtn;
    return backdrop;
  }

  function ensureZoomTriggerButton() {
    if (lightboxState.zoomBtn && lightboxState.zoomBtn.isConnected) return lightboxState.zoomBtn;
    if (!document.body) return null;
    const btn = document.createElement("button");
    btn.id = "ffe-img-zoom-btn";
    btn.type = "button";
    btn.setAttribute("data-ffe-ui", "1");
    btn.textContent = "🔍";
    btn.title = "全畫面檢視媒體 / Fullscreen media preview";
    Object.assign(btn.style, {
      position: "fixed",
      left: "0px",
      top: "0px",
      width: "30px",
      height: "30px",
      borderRadius: "8px",
      border: "1px solid #CBD5E0",
      background: "rgba(247, 248, 250, 0.92)",
      color: "#2D3748",
      fontSize: "14px",
      cursor: "pointer",
      display: "none",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 2px 8px rgba(30, 41, 59, 0.2)",
      zIndex: ZOOM_BTN_ZINDEX,
      padding: "0",
    });
    btn.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
        const target = lightboxState.zoomBtnTarget;
        hideZoomTriggerButton();
        if (target && target.isConnected) openImageLightboxFor(target);
      },
      true,
    );
    document.body.appendChild(btn);
    lightboxState.zoomBtn = btn;
    return btn;
  }

  function openImageLightboxFor(targetEl) {
    if (!state.isActivePage || !state.buttons.imageLightbox) return false;
    if (isNativeMediaViewerActive(targetEl)) return false;
    const isImg = targetEl && targetEl.tagName === "IMG" && isEligiblePostImage(targetEl);
    const isVid = targetEl && targetEl.tagName === "VIDEO" && isEligiblePostVideo(targetEl);
    if (!isImg && !isVid) return false;
    clearLightboxHoverTimer();
    clearLightboxExitTimer();
    hideZoomTriggerButton();
    if (typeof hideVideoSeekBar === "function") hideVideoSeekBar();
    const { items, activeIdx } = collectPostMedia(targetEl);
    if (!items.length) return false;
    const backdrop = ensureLightboxDom();
    if (!backdrop) return false;
    lightboxState.items = items;
    lightboxState.index = activeIdx;
    lightboxState.open = true;
    lightboxState.openedAt = performance.now();
    backdrop.style.display = "flex";
    renderLightboxSlide();
    return true;
  }

  function findTopEligibleMediaAt(x, y, rawTarget) {
    if (rawTarget && rawTarget.tagName === "IMG" && isEligiblePostImage(rawTarget)) {
      return isOccludedByUpperLayer(x, y, rawTarget) ? null : rawTarget;
    }
    if (rawTarget && rawTarget.tagName === "VIDEO" && isEligiblePostVideo(rawTarget)) {
      return isOccludedByUpperLayer(x, y, rawTarget) ? null : rawTarget;
    }
    if (typeof document.elementsFromPoint !== "function") return null;
    const stack = document.elementsFromPoint(x, y);
    for (let i = 0; i < stack.length; i++) {
      const el = stack[i];
      if (!el || el === document.body || el === document.documentElement) break;
      if (el.id === "ffe-img-zoom-btn") continue;
      if (el.tagName === "IMG" && isEligiblePostImage(el)) {
        return isOccludedByUpperLayer(x, y, el) ? null : el;
      }
      if (el.tagName === "VIDEO" && isEligiblePostVideo(el)) {
        return isOccludedByUpperLayer(x, y, el) ? null : el;
      }
      // 遇到上層彈窗／選單／聊天室／通知／實色面板，立即停止向下穿透
      if (el.closest && el.closest(UPPER_LAYER_SELECTOR)) {
        return null;
      }
      const cs = window.getComputedStyle(el);
      if (cs.pointerEvents !== "none" && isOpaqueBackgroundColor(cs.backgroundColor)) {
        return null;
      }
    }
    return null;
  }

  function handleImageLightboxPointerMove(e) {
    if (!state.isActivePage || !state.buttons.imageLightbox || lightboxState.open) return;
    if (isNativeMediaViewerActive(e.target) || isSettingsOrDrawerBlocking() || state.scrolling || performance.now() - state.scrollT < 250) {
      clearLightboxHoverTimer();
      hideZoomTriggerButton();
      return;
    }
    const mode = state.settings.imageLightboxMode ? state.settings.imageLightboxMode : "hover";
    const x = e.clientX;
    const y = e.clientY;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    lightboxState.lastPointerX = x;
    lightboxState.lastPointerY = y;

    if (lightboxState.zoomBtn && (e.target === lightboxState.zoomBtn || lightboxState.zoomBtn.contains(e.target))) {
      return;
    }

    const mediaEl = findTopEligibleMediaAt(x, y, e.target);
    if (!mediaEl) {
      clearLightboxHoverTimer();
      hideZoomTriggerButton();
      return;
    }

    const mediaKey = mediaEl.tagName === "IMG" ? `img:${getImageSourceUrl(mediaEl)}` : (mediaEl.currentSrc ? `vid:${mediaEl.currentSrc}` : "");
    if (mediaKey && mediaKey === lightboxState.lastClosedKey && performance.now() - lightboxState.lastClosedAt < 700) {
      return;
    }

    if (mode === "button") {
      const btn = ensureZoomTriggerButton();
      if (btn) {
        const r = mediaEl.getBoundingClientRect();
        btn.style.left = `${Math.round(Math.max(6, r.right - 36))}px`;
        btn.style.top = `${Math.round(Math.max(6, r.top + 6))}px`;
        btn.style.display = "flex";
        lightboxState.zoomBtnTarget = mediaEl;
      }
      return;
    }

    hideZoomTriggerButton();
    if (mode === "shift" && !e.shiftKey) {
      clearLightboxHoverTimer();
      return;
    }

    // 嚴格自「游標停止不動」起算（移動 > 3px 即重置計時器）
    if (
      lightboxState.hoverCandidate === mediaEl &&
      lightboxState.hoverTimer &&
      Math.hypot(x - lightboxState.stillAnchorX, y - lightboxState.stillAnchorY) <= 3
    ) {
      return;
    }

    const delayMs = mode === "shift" ? 150 : clampLightboxDelay(state.settings.imageLightboxDelay);
    clearLightboxHoverTimer();
    lightboxState.hoverCandidate = mediaEl;
    lightboxState.stillAnchorX = x;
    lightboxState.stillAnchorY = y;
    lightboxState.hoverTimer = setTimeout(() => {
      lightboxState.hoverTimer = 0;
      const cand = lightboxState.hoverCandidate;
      lightboxState.hoverCandidate = null;
      if (!cand || !cand.isConnected || state.scrolling || lightboxState.open || isSettingsOrDrawerBlocking()) return;
      if (!state.buttons.imageLightbox) return;
      const r = cand.getBoundingClientRect();
      const px = lightboxState.lastPointerX;
      const py = lightboxState.lastPointerY;
      if (px < r.left || px > r.right || py < r.top || py > r.bottom) return;
      if (isOccludedByUpperLayer(px, py, cand)) return;
      openImageLightboxFor(cand);
    }, delayMs);
  }

  function handleImageLightboxScroll() {
    if (!lightboxState.open) {
      clearLightboxHoverTimer();
      hideZoomTriggerButton();
    }
  }

  function handleImageLightboxKeydown(e) {
    if (!lightboxState.open) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      closeImageLightbox(false);
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      stepLightboxSlide(-1);
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      stepLightboxSlide(1);
      return;
    }
    if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      zoomLightboxBy(1.2);
      return;
    }
    if (e.key === "-" || e.key === "_") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      zoomLightboxBy(1 / 1.2);
      return;
    }
    if (e.key === "0") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      resetLightboxView();
      return;
    }
    if (e.key === "r" || e.key === "R") {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      lightboxState.rotation = (lightboxState.rotation + 90) % 360;
      applyLightboxTransform();
    }
  }

  function teardownImageLightbox() {
    closeImageLightbox(false);
    hideZoomTriggerButton();
    if (lightboxState.backdrop && lightboxState.backdrop.isConnected) {
      lightboxState.backdrop.remove();
    }
    if (lightboxState.zoomBtn && lightboxState.zoomBtn.isConnected) {
      lightboxState.zoomBtn.remove();
    }
    lightboxState.backdrop = null;
    lightboxState.stageEl = null;
    lightboxState.imgEl = null;
    lightboxState.counterEl = null;
    lightboxState.scaleEl = null;
    lightboxState.hdBadgeEl = null;
    lightboxState.seekBadgeEl = null;
    lightboxState.vidControlsEl = null;
    lightboxState.vidVolLabelEl = null;
    lightboxState.vidSpeedLabelEl = null;
    lightboxState.vidLoopBtn = null;
    lightboxState.photoAutoBtn = null;
    lightboxState.bottomNavEl = null;
    lightboxState.prevBtn = null;
    lightboxState.nextBtn = null;
    lightboxState.rotateBtn = null;
    lightboxState.resetBtn = null;
    lightboxState.pipBtn = null;
    lightboxState.openLinkBtn = null;
    lightboxState.zoomBtn = null;
    lightboxState.zoomBtnTarget = null;
  }
