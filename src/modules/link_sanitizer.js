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

  function handleLinkClickSanitize(e) {
    if (!state.buttons.sanitizeLinks) return;
    const a = e.target?.closest?.("a[href]");
    if (a) sanitizeLinkElement(a);
  }
