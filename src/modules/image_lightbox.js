  /* === 貼文圖片懸浮全畫面幻燈片預覽與縮放切換 (v2.6.0) === */
  const LIGHTBOX_ZINDEX = "2147483500";
  const ZOOM_BTN_ZINDEX = "2147483100";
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
    lastPointerX: 0,
    lastPointerY: 0,
    lastClosedAt: 0,
    lastClosedSrc: "",
    backdrop: null,
    imgEl: null,
    counterEl: null,
    scaleEl: null,
    prevBtn: null,
    nextBtn: null,
    openLinkBtn: null,
    zoomBtn: null,
    zoomBtnTarget: null,
  };

  function isImageLightboxOpen() {
    return !!lightboxState.open;
  }

  function clearLightboxHoverTimer() {
    if (lightboxState.hoverTimer) {
      clearTimeout(lightboxState.hoverTimer);
      lightboxState.hoverTimer = 0;
    }
    lightboxState.hoverCandidate = null;
  }

  function hideZoomTriggerButton() {
    lightboxState.zoomBtnTarget = null;
    if (lightboxState.zoomBtn) {
      lightboxState.zoomBtn.style.display = "none";
    }
  }

  function getImageSourceUrl(img) {
    if (!img || img.tagName !== "IMG") return "";
    const cur = typeof img.currentSrc === "string" ? img.currentSrc.trim() : "";
    if (cur) return cur;
    const raw = img.getAttribute("src");
    return typeof raw === "string" ? raw.trim() : "";
  }

  function isEligiblePostImage(img) {
    if (!img || img.tagName !== "IMG" || !img.isConnected) return false;
    const src = getImageSourceUrl(img);
    if (!src || src.startsWith("data:image/svg")) return false;
    if (img.closest(".ww-rail, .ffe-drawer, #ffe-settings-modal, #ffe-image-lightbox, #ffe-img-zoom-btn")) return false;
    if (img.closest('[data-ffe-filtered="1"], [aria-hidden="true"], [inert]')) return false;
    if (img.closest("[data-commentid]")) return false;
    if (img.closest('[data-ad-rendering-role="profile_name"], h2, h3')) return false;
    if (img.closest("video")) return false;
    const st = window.getComputedStyle(img);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return false;
    const r = img.getBoundingClientRect();
    if (r.width < 120 || r.height < 90) return false;
    if (img.complete && img.naturalWidth > 0 && (img.naturalWidth < 160 || img.naturalHeight < 120)) return false;
    return true;
  }

  function getPhotoLinkForImage(img) {
    const a = img.closest ? img.closest("a[href]") : null;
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

  function collectPostImages(targetImg) {
    const postRoot =
      targetImg.closest('[role="article"]') ||
      targetImg.closest("[aria-posinset]") ||
      targetImg.closest("[data-store-id]") ||
      targetImg.parentElement;
    const imgs = postRoot && postRoot.querySelectorAll ? postRoot.querySelectorAll("img") : [targetImg];
    const items = [];
    const seen = new Set();
    let activeIdx = 0;

    for (let i = 0; i < imgs.length; i++) {
      const el = imgs[i];
      if (el !== targetImg && !isEligiblePostImage(el)) continue;
      const src = getImageSourceUrl(el);
      if (!src || seen.has(src)) continue;
      seen.add(src);
      if (el === targetImg) activeIdx = items.length;
      items.push({
        src,
        link: getPhotoLinkForImage(el),
        natW: el.naturalWidth > 0 ? el.naturalWidth : 0,
        natH: el.naturalHeight > 0 ? el.naturalHeight : 0,
        alt: el.getAttribute("alt") ? el.getAttribute("alt") : "",
      });
    }

    if (!items.length) {
      const src = getImageSourceUrl(targetImg);
      if (src) {
        items.push({
          src,
          link: getPhotoLinkForImage(targetImg),
          natW: targetImg.naturalWidth > 0 ? targetImg.naturalWidth : 0,
          natH: targetImg.naturalHeight > 0 ? targetImg.naturalHeight : 0,
          alt: targetImg.getAttribute("alt") ? targetImg.getAttribute("alt") : "",
        });
      }
      activeIdx = 0;
    }
    return { items, activeIdx };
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
    // 解析度大於視口時全圖滿版無裁切，解析度小於滿版時維持 1:1 原圖尺寸呈現
    img.style.maxWidth = natW > 0 ? `min(94vw, ${natW}px)` : "94vw";
    img.style.maxHeight = natH > 0 ? `min(86vh, ${natH}px)` : "86vh";
    img.style.width = "auto";
    img.style.height = "auto";
  }

  function renderLightboxSlide() {
    const item = lightboxState.items[lightboxState.index];
    if (!item || !lightboxState.imgEl) return;
    lightboxState.scale = 1;
    lightboxState.rotation = 0;
    lightboxState.tx = 0;
    lightboxState.ty = 0;
    const img = lightboxState.imgEl;
    img.src = item.src;
    img.alt = item.alt;
    applyLightboxNaturalSizing(item);
    applyLightboxTransform();

    const total = lightboxState.items.length;
    if (lightboxState.counterEl) {
      lightboxState.counterEl.textContent = `${lightboxState.index + 1} / ${total}`;
    }
    const multi = total > 1;
    if (lightboxState.prevBtn) lightboxState.prevBtn.style.display = multi ? "flex" : "none";
    if (lightboxState.nextBtn) lightboxState.nextBtn.style.display = multi ? "flex" : "none";
    if (lightboxState.openLinkBtn) {
      lightboxState.openLinkBtn.style.display = item.link ? "inline-flex" : "none";
    }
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
    const next = Math.max(0.5, Math.min(5.0, lightboxState.scale * factor));
    lightboxState.scale = Number(next.toFixed(3));
    if (lightboxState.scale <= 1.01) {
      lightboxState.tx = 0;
      lightboxState.ty = 0;
    }
    applyLightboxTransform();
  }

  function resetLightboxView() {
    lightboxState.scale = 1;
    lightboxState.rotation = 0;
    lightboxState.tx = 0;
    lightboxState.ty = 0;
    applyLightboxTransform();
  }

  function closeImageLightbox() {
    clearLightboxHoverTimer();
    const currentItem = lightboxState.items[lightboxState.index];
    if (currentItem && currentItem.src) {
      lightboxState.lastClosedSrc = currentItem.src;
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

    // 頂部淺色系控制膠囊列
    const toolbar = document.createElement("div");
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
      zIndex: "2",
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

    const rotateBtn = createLightboxButton("⟲", isZh ? "旋轉 90° (R)" : "Rotate 90° (R)", () => {
      lightboxState.rotation = (lightboxState.rotation + 90) % 360;
      applyLightboxTransform();
    });
    const resetBtn = createLightboxButton("1:1", isZh ? "重設縮放與角度 (0)" : "Reset zoom & rotation (0)", resetLightboxView);
    const openLinkBtn = createLightboxButton(
      isZh ? "🔗 原相片頁" : "🔗 Original",
      isZh ? "於新分頁開啟 FB 原相片頁" : "Open original Facebook photo page",
      () => {
        const cur = lightboxState.items[lightboxState.index];
        if (cur && cur.link) {
          window.open(cur.link, "_blank", "noopener,noreferrer");
        }
      },
    );
    const closeBtn = createLightboxButton("✕", isZh ? "關閉 (ESC)" : "Close (ESC)", closeImageLightbox);
    closeBtn.style.background = "#7D9D8B";
    closeBtn.style.color = "#FFFFFF";
    closeBtn.style.borderColor = "#7D9D8B";

    toolbar.appendChild(counterEl);
    toolbar.appendChild(scaleEl);
    toolbar.appendChild(rotateBtn);
    toolbar.appendChild(resetBtn);
    toolbar.appendChild(openLinkBtn);
    toolbar.appendChild(closeBtn);
    toolbar.addEventListener("click", (e) => e.stopPropagation());

    // 左右切換箭頭
    const makeNavBtn = (symbol, side, delta, label) => {
      const nav = document.createElement("button");
      nav.type = "button";
      nav.textContent = symbol;
      nav.title = label;
      Object.assign(nav.style, {
        position: "fixed",
        top: "50%",
        transform: "translateY(-50%)",
        [side]: "18px",
        width: "44px",
        height: "44px",
        borderRadius: "50%",
        border: "1px solid #CBD5E0",
        background: "rgba(247, 248, 250, 0.92)",
        color: "#2D3748",
        fontSize: "20px",
        fontWeight: "700",
        cursor: "pointer",
        display: "none",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 14px rgba(30, 41, 59, 0.25)",
        zIndex: "2",
      });
      nav.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        stepLightboxSlide(delta);
      });
      return nav;
    };
    const prevBtn = makeNavBtn("‹", "left", -1, isZh ? "上一張 (←)" : "Previous (←)");
    const nextBtn = makeNavBtn("›", "right", 1, isZh ? "下一張 (→)" : "Next (→)");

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
      if (cur) applyLightboxNaturalSizing(cur);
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

    // 點擊照片外區域立即關閉返回貼文牆
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        e.preventDefault();
        e.stopPropagation();
        closeImageLightbox();
      }
    });

    backdrop.appendChild(imgEl);
    backdrop.appendChild(toolbar);
    backdrop.appendChild(prevBtn);
    backdrop.appendChild(nextBtn);
    document.body.appendChild(backdrop);

    lightboxState.backdrop = backdrop;
    lightboxState.imgEl = imgEl;
    lightboxState.counterEl = counterEl;
    lightboxState.scaleEl = scaleEl;
    lightboxState.prevBtn = prevBtn;
    lightboxState.nextBtn = nextBtn;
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
    btn.title = "全畫面檢視圖片 / Fullscreen image preview";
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

  function openImageLightboxFor(targetImg) {
    if (!state.isActivePage || !state.buttons.imageLightbox) return false;
    if (!targetImg || !isEligiblePostImage(targetImg)) return false;
    clearLightboxHoverTimer();
    hideZoomTriggerButton();
    if (typeof hideVideoSeekBar === "function") hideVideoSeekBar();
    const { items, activeIdx } = collectPostImages(targetImg);
    if (!items.length) return false;
    const backdrop = ensureLightboxDom();
    if (!backdrop) return false;
    lightboxState.items = items;
    lightboxState.index = activeIdx;
    lightboxState.open = true;
    backdrop.style.display = "flex";
    renderLightboxSlide();
    return true;
  }

  function handleImageLightboxPointerMove(e) {
    if (!state.isActivePage || !state.buttons.imageLightbox || lightboxState.open) return;
    if (state.scrolling || performance.now() - state.scrollT < 250) {
      clearLightboxHoverTimer();
      hideZoomTriggerButton();
      return;
    }
    const mode = state.settings.imageLightboxMode ? state.settings.imageLightboxMode : "hover400";
    const x = e.clientX;
    const y = e.clientY;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    lightboxState.lastPointerX = x;
    lightboxState.lastPointerY = y;

    if (lightboxState.zoomBtn && (e.target === lightboxState.zoomBtn || lightboxState.zoomBtn.contains(e.target))) {
      return;
    }

    let img = null;
    if (e.target && e.target.tagName === "IMG") {
      img = e.target;
    } else if (typeof document.elementsFromPoint === "function") {
      const stack = document.elementsFromPoint(x, y);
      for (let i = 0; i < stack.length; i++) {
        const el = stack[i];
        if (el.tagName === "VIDEO") break;
        if (el.tagName === "IMG" && isEligiblePostImage(el)) {
          img = el;
          break;
        }
      }
    }

    if (!img || !isEligiblePostImage(img)) {
      clearLightboxHoverTimer();
      hideZoomTriggerButton();
      return;
    }

    // 剛關閉同一張圖 600ms 內不立刻重開，避免關閉瞬間馬上又彈出
    const src = getImageSourceUrl(img);
    if (src && src === lightboxState.lastClosedSrc && performance.now() - lightboxState.lastClosedAt < 600) {
      return;
    }

    if (mode === "button") {
      const btn = ensureZoomTriggerButton();
      if (btn) {
        const r = img.getBoundingClientRect();
        btn.style.left = `${Math.round(Math.max(6, r.right - 36))}px`;
        btn.style.top = `${Math.round(Math.max(6, r.top + 6))}px`;
        btn.style.display = "flex";
        lightboxState.zoomBtnTarget = img;
      }
      return;
    }

    hideZoomTriggerButton();
    if (mode === "shift" && !e.shiftKey) {
      clearLightboxHoverTimer();
      return;
    }

    const delayMs = mode === "hover700" ? 700 : mode === "shift" ? 120 : 400;
    if (lightboxState.hoverCandidate === img && lightboxState.hoverTimer) return;
    clearLightboxHoverTimer();
    lightboxState.hoverCandidate = img;
    lightboxState.hoverTimer = setTimeout(() => {
      lightboxState.hoverTimer = 0;
      const cand = lightboxState.hoverCandidate;
      lightboxState.hoverCandidate = null;
      if (!cand || !cand.isConnected || state.scrolling || lightboxState.open) return;
      if (!state.buttons.imageLightbox) return;
      const r = cand.getBoundingClientRect();
      const px = lightboxState.lastPointerX;
      const py = lightboxState.lastPointerY;
      if (px < r.left || px > r.right || py < r.top || py > r.bottom) return;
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
      closeImageLightbox();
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
    closeImageLightbox();
    hideZoomTriggerButton();
    if (lightboxState.backdrop && lightboxState.backdrop.isConnected) {
      lightboxState.backdrop.remove();
    }
    if (lightboxState.zoomBtn && lightboxState.zoomBtn.isConnected) {
      lightboxState.zoomBtn.remove();
    }
    lightboxState.backdrop = null;
    lightboxState.imgEl = null;
    lightboxState.counterEl = null;
    lightboxState.scaleEl = null;
    lightboxState.prevBtn = null;
    lightboxState.nextBtn = null;
    lightboxState.openLinkBtn = null;
    lightboxState.zoomBtn = null;
    lightboxState.zoomBtnTarget = null;
  }
