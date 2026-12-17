// === D2 一鍵下載（圖片＋影片） ===
function sanitizeDownloadUrl(raw) {
  if (!raw || typeof raw !== "string") return "";
  return raw
    .replace(/\\u0026/gi, "&")
    .replace(/\\\//g, "/")
    .replace(/&amp;/g, "&")
    .trim();
}

function isAudioOnlyFbUrl(url) {
  if (!url || typeof url !== "string") return false;
  if (/audio/i.test(url)) return true;
  try {
    const m = url.match(/[?&]efg=([^&]+)/i);
    if (m && m[1]) {
      const b64 = decodeURIComponent(m[1]).replace(/-/g, "+").replace(/_/g, "/");
      const decoded = atob(b64);
      if (/audio|heaac|opus|aac/i.test(decoded) && !/video|avc|vp9|av01|h264|h265/i.test(decoded)) {
        return true;
      }
    }
  } catch { }
  return false;
}

function isProgressiveFbUrl(url) {
  if (!url || typeof url !== "string" || isAudioOnlyFbUrl(url)) return false;
  try {
    const m = url.match(/[?&]efg=([^&]+)/i);
    if (m && m[1]) {
      const b64 = decodeURIComponent(m[1]).replace(/-/g, "+").replace(/_/g, "/");
      const decoded = atob(b64);
      if (/progressive/i.test(decoded)) return true;
    }
  } catch { }
  return false;
}

function collectUrlsFromObject(rootObj, maxNodes = 400) {
  const progressive = [];
  const dashVideo = [];
  if (!rootObj || typeof rootObj !== "object") return { progressive, dashVideo };
  const seen = new WeakSet();
  const queue = [rootObj];
  let visited = 0;
  const progKeys = ["browser_native_hd_url", "playable_url_quality_hd", "browser_native_sd_url", "playable_url", "progressive_url", "hd_src", "sd_src"];
  while (queue.length && visited < maxNodes) {
    const cur = queue.shift();
    if (!cur || typeof cur !== "object" || seen.has(cur)) continue;
    seen.add(cur);
    visited++;
    if (Array.isArray(cur)) {
      for (let i = 0; i < cur.length && i < 40; i++) {
        if (cur[i] && typeof cur[i] === "object") queue.push(cur[i]);
      }
      continue;
    }
    for (let i = 0; i < progKeys.length; i++) {
      const val = cur[progKeys[i]];
      if (typeof val === "string" && /^https?:\/\//i.test(val) && !isAudioOnlyFbUrl(val)) {
        progressive.push(sanitizeDownloadUrl(val));
      }
    }
    if (typeof cur.dash_manifest === "string" && cur.dash_manifest.includes("BaseURL")) {
      const parsed = parseDashManifestVideoUrl(cur.dash_manifest);
      if (parsed) dashVideo.push(parsed);
    }
    const keys = Object.keys(cur);
    for (let i = 0; i < keys.length && i < 50; i++) {
      const k = keys[i];
      if (k === "return" || k === "_owner" || k === "stateNode" || k === "sibling") continue;
      const v = cur[k];
      if (v && typeof v === "object") queue.push(v);
    }
  }
  return { progressive, dashVideo };
}

function parseDashManifestVideoUrl(manifest) {
  if (!manifest || typeof manifest !== "string") return "";
  const xml = sanitizeDownloadUrl(manifest).replace(/\\n/g, "\n").replace(/\\"/g, '"');
  // 只取 mimeType="video/..." 的 AdaptationSet 內之高解析度 Representation BaseURL，絕不碰 audio/mp4
  const videoSets = xml.match(/<AdaptationSet[^>]*mimeType=["']video\/[^"']*["'][\s\S]*?<\/AdaptationSet>/gi) || [];
  let bestUrl = "";
  let bestBw = -1;
  for (let i = 0; i < videoSets.length; i++) {
    const reps = videoSets[i].match(/<Representation[\s\S]*?<\/Representation>/gi) || [];
    for (let j = 0; j < reps.length; j++) {
      const bwM = reps[j].match(/bandwidth=["'](\d+)["']/i);
      const bw = bwM ? parseInt(bwM[1], 10) : 0;
      const urlM = reps[j].match(/<BaseURL[^>]*>(https?:[^<]+)<\/BaseURL>/i);
      if (urlM && urlM[1]) {
        const clean = sanitizeDownloadUrl(urlM[1]);
        if (clean && !isAudioOnlyFbUrl(clean) && bw >= bestBw) {
          bestBw = bw;
          bestUrl = clean;
        }
      }
    }
  }
  return bestUrl;
}

function extractFromVideoReactFiber(videoEl) {
  if (!videoEl) return { url: "", isDashOnly: false };
  let node = videoEl;
  for (let depth = 0; depth < 14 && node; depth++, node = node.parentElement) {
    const keys = Object.keys(node);
    for (let i = 0; i < keys.length; i++) {
      if (!keys[i].startsWith("__reactFiber$") && !keys[i].startsWith("__reactProps$")) continue;
      let fiber = node[keys[i]];
      for (let step = 0; step < 18 && fiber; step++, fiber = fiber.return) {
        const props = fiber.memoizedProps || fiber.pendingProps || fiber;
        if (!props || typeof props !== "object") continue;
        const res = collectUrlsFromObject(props, 260);
        if (res.progressive.length) return { url: res.progressive[0], isDashOnly: false };
        if (res.dashVideo.length) return { url: res.dashVideo[0], isDashOnly: true };
      }
    }
  }
  return { url: "", isDashOnly: false };
}

function parseVideoUrlFromText(txt, targetId = "") {
  if (!txt || typeof txt !== "string") return { url: "", isDashOnly: false };
  const urlKeys = [
    /"browser_native_hd_url"\s*:\s*"(https:[^"]+)"/g,
    /"playable_url_quality_hd"\s*:\s*"(https:[^"]+)"/g,
    /"progressive_url"\s*:\s*"(https:[^"]+)"/g,
    /"browser_native_sd_url"\s*:\s*"(https:[^"]+)"/g,
    /"playable_url"\s*:\s*"(https:[^"]+)"/g,
  ];
  let firstMatch = "";
  for (let k = 0; k < urlKeys.length; k++) {
    urlKeys[k].lastIndex = 0;
    let m;
    while ((m = urlKeys[k].exec(txt)) !== null) {
      const clean = sanitizeDownloadUrl(m[1]);
      if (!clean || isAudioOnlyFbUrl(clean)) continue;
      if (!firstMatch) firstMatch = clean;
      if (!targetId) return { url: clean, isDashOnly: false };
      const start = Math.max(0, m.index - 2500);
      const end = Math.min(txt.length, m.index + 2500);
      if (txt.slice(start, end).includes(targetId)) {
        return { url: clean, isDashOnly: false };
      }
    }
  }
  if (firstMatch) return { url: firstMatch, isDashOnly: false };
  // 次級備援：從 DASH XML manifest 嚴格提取 video/mp4 視訊軌（絕不抓 audio/mp4）
  const manifestRe = /"dash_manifest"\s*:\s*"((?:\\.|[^"\\])+)"/g;
  let mm;
  while ((mm = manifestRe.exec(txt)) !== null) {
    if (targetId) {
      const start = Math.max(0, mm.index - 3000);
      const end = Math.min(txt.length, mm.index + 3000);
      if (!txt.slice(start, end).includes(targetId)) continue;
    }
    const parsed = parseDashManifestVideoUrl(mm[1]);
    if (parsed) return { url: parsed, isDashOnly: true };
  }
  return { url: "", isDashOnly: false };
}

async function extractNativeVideoDownloadUrl() {
  const v = findPrimaryNativeVideo();
  if (v) {
    const direct = v.currentSrc || v.src || "";
    if (direct && /^https?:\/\//i.test(direct) && !direct.startsWith("blob:") && !isAudioOnlyFbUrl(direct)) {
      return { url: direct, isDashOnly: false };
    }
    // 1) 最優先：直接從當前播放中 <video> 的 React Fiber 樹讀取該支影片真實資料（0ms、SPA 切換也精準命中）
    const fromFiber = extractFromVideoReactFiber(v);
    if (fromFiber.url) return fromFiber;
  }
  const idMatch = (window.location.pathname || "").match(/(?:reels?|videos)\/(?:[^/]+\/)?(\d+)/i) || (window.location.search || "").match(/[?&]v=(\d+)/i);
  const targetId = idMatch ? idMatch[1] : "";

  // 2) 掃描頁面現有 <script>
  const scripts = document.querySelectorAll('script[type="application/json"], script:not([src])');
  for (let i = 0; i < scripts.length; i++) {
    const txt = scripts[i].textContent || "";
    if (!txt || (!txt.includes("browser_native_") && !txt.includes("playable_url") && !txt.includes("progressive_url") && !txt.includes("dash_manifest"))) continue;
    if (targetId && !txt.includes(targetId)) continue;
    const found = parseVideoUrlFromText(txt, targetId);
    if (found.url) return found;
  }

  // 3) SPA 切入時以同源 fetch 取得當前頁 SSR HTML（帶 text/html 標頭）
  try {
    const resp = await fetch(window.location.href, {
      credentials: "include",
      headers: { Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8" },
    });
    if (resp && resp.ok) {
      const html = await resp.text();
      const fromHtml = parseVideoUrlFromText(html, targetId);
      if (fromHtml.url) return fromHtml;
    }
  } catch { }

  // 4) 最後備援：從 Performance Resource 尋找非純音軌之 fbcdn 視訊流
  try {
    const entries = performance.getEntriesByType("resource") || [];
    for (let i = entries.length - 1; i >= 0; i--) {
      const name = entries[i].name || "";
      if (/fbcdn\.net.*\.mp4/i.test(name) && !isAudioOnlyFbUrl(name)) {
        const clean = name.replace(/&bytestart=\d+&byteend=\d+/i, "");
        return { url: clean, isDashOnly: !isProgressiveFbUrl(clean) };
      }
    }
  } catch { }
  return { url: "", isDashOnly: false };
}

function triggerDownloadUrl(url, filename) {
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
  const notify = (msg) => {
    if (typeof showFfeMiniToast === "function") showFfeMiniToast(msg, "download", 3200);
  };
  const fallbackXhr = () => {
    if (typeof GM_xmlhttpRequest === "function") {
      GM_xmlhttpRequest({
        method: "GET",
        url,
        responseType: "blob",
        onload: (res) => {
          if (res.status >= 200 && res.status < 300 && res.response) {
            const objUrl = URL.createObjectURL(res.response);
            const a = document.createElement("a");
            a.href = objUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
            notify(isZh ? `✅ 下載完成：${filename}` : `✅ Downloaded: ${filename}`);
          } else {
            window.open(url, "_blank", "noopener,noreferrer");
            notify(isZh ? "⚠️ 直接下載受限，已改於新分頁開啟原檔" : "⚠️ Opened media in new tab");
          }
        },
        onerror: () => {
          window.open(url, "_blank", "noopener,noreferrer");
          notify(isZh ? "⚠️ 網路攔截，已改於新分頁開啟原檔" : "⚠️ Opened media in new tab");
        },
      });
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
      notify(isZh ? "⚠️ 測試殼未授權 GM_download／GM_xmlhttpRequest，已開新分頁" : "⚠️ Opened media in new tab");
    }
  };

  notify(isZh ? `⬇️ 開始下載：${filename}` : `⬇️ Downloading: ${filename}`);
  if (typeof GM_download === "function") {
    try {
      GM_download({
        url,
        name: filename,
        saveAs: false,
        onload: () => notify(isZh ? `✅ 下載完成：${filename}` : `✅ Downloaded: ${filename}`),
        onerror: () => fallbackXhr(),
      });
      return;
    } catch { }
  }
  fallbackXhr();
}

async function handleOneClickDownload() {
  const isZh = typeof isZhLocale === "function" ? isZhLocale() : true;
  const kind = getNativeMediaRouteKind();
  const stamp = Date.now();
  if (kind === "photo") {
    const img = findPrimaryNativePhoto();
    const src = img ? (img.currentSrc || img.src || "") : "";
    if (!src) {
      if (typeof showFfeMiniToast === "function") {
        showFfeMiniToast(isZh ? "⚠️ 找不到可下載的主圖片" : "⚠️ No primary photo found", "download", 2500);
      }
      return;
    }
    const fbid = (window.location.search.match(/[?&]fbid=(\d+)/i) || [])[1] || stamp;
    const ext = /\.png(?:\?|$)/i.test(src) ? "png" : /\.webp(?:\?|$)/i.test(src) ? "webp" : "jpg";
    triggerDownloadUrl(src, `fb_photo_${fbid}.${ext}`);
    return;
  }
  if (kind === "video" || kind === "reel") {
    if (typeof showFfeMiniToast === "function") {
      showFfeMiniToast(isZh ? "🔎 正在解析影片真實下載網址…" : "🔎 Resolving video download URL…", "download", 2000);
    }
    const result = await extractNativeVideoDownloadUrl();
    if (!result || !result.url) {
      if (typeof showFfeMiniToast === "function") {
        showFfeMiniToast(isZh ? "⚠️ 此影片無法取得直連 MP4（可能受限或純分段串流）" : "⚠️ Direct MP4 URL unavailable", "download", 3500);
      }
      return;
    }
    const id = getCurrentReelId() || stamp;
    const suffix = result.isDashOnly ? "_video_only" : "";
    if (result.isDashOnly && typeof showFfeMiniToast === "function") {
      showFfeMiniToast(isZh ? "ℹ️ FB 僅提供 DASH 分離流，已下載最高畫質視訊軌（不含音軌）" : "ℹ️ DASH-only stream: downloading HD video track", "download", 3500);
    }
    triggerDownloadUrl(result.url, `fb_${kind}_${id}${suffix}.mp4`);
  }
}
