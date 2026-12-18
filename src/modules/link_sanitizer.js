  const INTERNAL_TRACKING_PARAMS = new Set([
    "fbclid",
    "mibextid",
    "__tn__",
    "__cft__",
    "__xts__",
    "__eep__",
    "comment_tracking",
    "refsrc",
  ]);
  const EXTERNAL_TRACKING_PARAMS = new Set([
    "fbclid",
    "mibextid",
    "igshid",
    "__tn__",
    "__cft__",
    "__xts__",
    "__eep__",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
    "refsrc",
    "comment_tracking",
  ]);
  const REDIRECT_HOST_RE = /^(?:l|lm)\.facebook\.com$|^l\.messenger\.com$/i;
  const ARRAY_TRACKING_KEY_RE = /^(__cft__|__xts__|c)\[\d*\]$/;

  function cleanFacebookUrl(rawHref) {
    if (!rawHref || typeof rawHref !== "string") return rawHref;
    let urlObj;
    try {
      urlObj = new URL(rawHref, window.location.origin);
    } catch {
      return rawHref;
    }

    // 1. 解開 Facebook / Messenger 外連跳轉包裝 (l.facebook.com / lm.facebook.com / l.messenger.com)
    let unwrapped = false;
    if (REDIRECT_HOST_RE.test(urlObj.hostname) && urlObj.pathname === "/l.php") {
      const target = urlObj.searchParams.get("u");
      if (target) {
        try {
          urlObj = new URL(target);
          unwrapped = true;
        } catch {
          return rawHref;
        }
      }
    }

    // 2. 依站內／站外差異化清除追蹤參數（站外保留 ?h=/?ref=/?acontext=，站內保留 ?id=/?v= 避免破壞功能）
    const isInternal = /(^|\.)facebook\.com$/i.test(urlObj.hostname);
    const paramSet = isInternal ? INTERNAL_TRACKING_PARAMS : EXTERNAL_TRACKING_PARAMS;
    let mutated = unwrapped;
    const keysToDelete = [];
    for (const key of urlObj.searchParams.keys()) {
      if (paramSet.has(key) || ARRAY_TRACKING_KEY_RE.test(key)) {
        keysToDelete.push(key);
      }
    }
    for (let i = 0; i < keysToDelete.length; i++) {
      urlObj.searchParams.delete(keysToDelete[i]);
      mutated = true;
    }

    if (!mutated) return rawHref;
    const cleaned = urlObj.toString();
    return cleaned !== rawHref ? cleaned : rawHref;
  }

  function sanitizeLinkElement(a) {
    if (!state.buttons.sanitizeLinks || !a || a.tagName !== "A") return false;
    const raw = a.getAttribute("href");
    if (!raw || raw.startsWith("#") || raw.startsWith("javascript:")) return false;
    if (a.getAttribute("data-ffe-cleaned-href") === raw) return false;
    const cleaned = cleanFacebookUrl(raw);
    if (cleaned && cleaned !== raw) {
      a.setAttribute("href", cleaned);
      a.setAttribute("data-ffe-sanitized", "1");
      a.setAttribute("data-ffe-cleaned-href", cleaned);
      if (a.hasAttribute("data-lynx-uri")) a.removeAttribute("data-lynx-uri");
      if (a.hasAttribute("onmouseover")) a.removeAttribute("onmouseover");
      if (a.hasAttribute("onclick")) a.removeAttribute("onclick");
      return true;
    }
    a.setAttribute("data-ffe-cleaned-href", raw);
    return false;
  }

  function sanitizeLinksInRoot(root) {
    if (!state.buttons.sanitizeLinks || !root || !root.querySelectorAll) return 0;
    const links = root.querySelectorAll(
      'a[href*="l.facebook.com"], a[href*="lm.facebook.com"], a[href*="l.messenger.com"], a[href*="fbclid="], a[href*="__cft__"], a[href*="__xts__"], a[href*="mibextid="], a[href*="utm_"], a[href*="gclid="], a[href*="igshid="]',
    );
    let count = 0;
    for (let i = 0; i < links.length; i++) {
      if (sanitizeLinkElement(links[i])) count++;
    }
    return count;
  }

  function shortenFacebookPostUrl(rawHref) {
    if (!rawHref || typeof rawHref !== "string") return rawHref;
    const cleaned = cleanFacebookUrl(rawHref);
    let u;
    try {
      u = new URL(cleaned, window.location.origin);
    } catch {
      return cleaned;
    }
    if (!/(^|\.)facebook\.com$/i.test(u.hostname)) return u.toString();
    const origin = u.origin;
    const p = u.pathname || "/";
    // 1. /photo or /photo.php?fbid=XXX
    const fbid = u.searchParams.get("fbid");
    if ((/^\/photo(?:\.php|\/|$)/i.test(p) || /\/photos\//i.test(p)) && fbid) {
      return `${origin}/photo/?fbid=${encodeURIComponent(fbid)}`;
    }
    // 2. /permalink.php?story_fbid=XXX&id=YYY
    if (/^\/permalink\.php$/i.test(p)) {
      const s = u.searchParams.get("story_fbid");
      const id = u.searchParams.get("id");
      if (s && id) return `${origin}/permalink.php?story_fbid=${encodeURIComponent(s)}&id=${encodeURIComponent(id)}`;
    }
    // 3. /watch/?v=XXX
    const vidQ = u.searchParams.get("v");
    if (/^\/watch(?:\/|$)/i.test(p) && vidQ) {
      return `${origin}/watch/?v=${encodeURIComponent(vidQ)}`;
    }
    // 4. /reel/<id> or /reels/<id>
    const reelM = p.match(/^\/reels?\/(\d+)/i);
    if (reelM) return `${origin}/reel/${reelM[1]}`;
    // 5. /groups/<gid>/(posts|permalink)/<pid>
    const grpM = p.match(/^(\/groups\/[^/]+\/(?:posts|permalink)\/[^/]+)/i);
    if (grpM) return `${origin}${grpM[1]}`;
    // 6. /<user>/posts/<pid> or /<user>/videos/<vid>
    const postM = p.match(/^(\/[^/]+\/(?:posts|videos)\/[^/]+)/i);
    if (postM) return `${origin}${postM[1]}`;
    // 7. /share/(p|v|r)/<token>
    const shareM = p.match(/^(\/share\/[pvr]\/[^/]+)/i);
    if (shareM) return `${origin}${shareM[1]}`;
    // 8. 通用最簡化：移除 hash 與非必要參數
    const keepKeys = ["fbid", "story_fbid", "id", "v"];
    const kept = new URLSearchParams();
    for (let i = 0; i < keepKeys.length; i++) {
      const k = keepKeys[i];
      if (u.searchParams.has(k)) kept.set(k, u.searchParams.get(k));
    }
    const qs = kept.toString();
    const cleanPath = p.length > 1 ? p.replace(/\/+$/, "") : p;
    return `${origin}${cleanPath}${qs ? `?${qs}` : ""}`;
  }

  function handleLinkClickSanitize(e) {
    if (!state.buttons.sanitizeLinks) return;
    const a = e.target?.closest?.("a[href]");
    if (a) sanitizeLinkElement(a);
  }
