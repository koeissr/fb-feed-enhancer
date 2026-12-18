function initStyleTag() {
  if (state.styleInjected) return;
  const style = document.createElement("style");
  style.id = "fb-worker-wisdom-multicolumn";
  style.textContent = "";
  (document.head || document.documentElement).appendChild(style);
  resources.styleTag = style;
  const ui = document.createElement("style");
  ui.id = "fb-worker-wisdom-ui";
  ui.textContent = [
    ".ffe-tutorial{position:fixed;right:20px;top:76px;z-index:10040;width:390px;max-width:calc(100vw - 24px);max-height:65dvh;overflow:auto;box-sizing:border-box;padding:18px;background:#F4F1EC;color:#3F5148;border:1px solid #8BA294;border-radius:14px;box-shadow:0 10px 30px #4a3e3430;font:13px/1.65 system-ui,sans-serif}",
    ".ffe-tutorial h2{margin:0 0 12px;font-size:16px}.ffe-tutorial h3{font-size:14px}.ffe-tutorial p{margin:10px 0 14px}",
    ".ffe-tutorial button{padding:7px 10px;margin:4px 5px 4px 0;border:1px solid #8BA294;border-radius:7px;background:#E7EEE8;color:#3F594A;font:inherit;cursor:pointer}.ffe-tutorial button:disabled{opacity:.45;cursor:default}.ffe-tutorial button[aria-pressed=true]{background:#769181;color:white}",
    ".ffe-tutorial :focus-visible,.ffe-tutorial:focus-visible{outline:2px solid #769181;outline-offset:2px}",
    ".ffe-tutorial-target{outline:3px solid #91AA99 !important;outline-offset:3px !important}",
    "@media(max-width:520px){.ffe-tutorial{right:12px !important;top:68px;max-height:55dvh}}",
    ".ww-rail.ffe-brand-panel{position:relative;display:flex;align-items:center;flex:0 0 auto;margin:0 8px 0 0;padding:0;border:0;background:transparent;opacity:1 !important;z-index:9999;font-family:system-ui,sans-serif}",
    ".ww-rail.ffe-brand-fallback{position:fixed;right:204px;top:8px;margin:0}",
    ".ffe-brand-panel #ffe-settings-btn{display:flex;align-items:center;justify-content:center;gap:7px;width:auto;height:40px;min-width:40px;padding:0 12px 0 0;border:1px solid #8BA294 !important;border-radius:22px;overflow:hidden;cursor:pointer;background:#E7EEE8;color:#3F594A;font-size:13px;font-weight:700;white-space:nowrap}",
    ".ffe-brand-panel #ffe-settings-btn[aria-expanded=true]{box-shadow:0 0 0 2px #76918155}",
    ".ffe-brand-panel #ffe-settings-btn img{flex-shrink:0}",
    ".ffe-brand-chevron{font-size:12px}",
    "@media(max-width:1100px){.ffe-brand-panel #ffe-settings-btn{width:40px;padding:0;border-radius:50%}.ffe-brand-name,.ffe-brand-chevron{display:none}}",
    ".ffe-brand-menu{position:absolute;top:calc(100% + 10px);right:0;width:360px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 80px);overflow:auto;box-sizing:border-box;padding:14px;background:#F4F1EC;color:#4A3F35;border:1px solid #C8BCB0;border-radius:14px;box-shadow:0 10px 28px #4a3e3430}",
    ".ffe-brand-menu[hidden]{display:none !important}",
    ".ffe-brand-tabs{display:flex;gap:8px;margin-bottom:12px}",
    ".ffe-brand-tabs .ffe-cat-btn{flex:1;width:auto;padding:9px 12px;background:#E5E5DD;border:1px solid #C8BCB0;border-radius:8px;color:#4A3F35;font-size:13px;cursor:pointer}",
    ".ffe-brand-tabs [aria-selected=true]{background:#769181;color:#FFF}",
    ".ffe-brand-page{display:none;gap:8px}",
    ".ffe-brand-page .ffe-drawer-title{border:0;padding:0;margin:0 0 3px;font-size:13px}",
    ".ffe-brand-page .ffe-drawer-cell{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px;padding:8px;background:#FFFDF9;border:1px solid #E1D9CF;border-radius:8px}",
    ".ffe-brand-control-label{flex:1;min-width:110px;font-size:12px;line-height:1.5}",
    ".ffe-brand-advanced{display:block;width:100%;margin-top:12px;padding:10px;background:#E5E5DD;color:#4A3F35;border:1px solid #C8BCB0;border-radius:8px;cursor:pointer;font-weight:600}",
    ".ffe-brand-panel button:focus-visible{outline:2px solid #769181;outline-offset:3px}",
    "@media(max-width:520px){.ffe-brand-menu{position:fixed;top:58px;right:12px}.ww-rail.ffe-brand-fallback{right:184px}}",
    ".ww-rail{scrollbar-width:thin;scrollbar-color:#8A6D5D #DDD5CC;opacity:0.6 !important;transition:opacity .18s ease !important}",
    ".ww-rail:hover,.ww-rail:focus-within,.ffe-drawer:hover,.ffe-drawer:focus-within,body:has(.ww-rail:hover,.ww-rail:focus-within,.ffe-drawer:hover,.ffe-drawer:focus-within) .ww-rail,body:has(.ww-rail:hover,.ww-rail:focus-within,.ffe-drawer:hover,.ffe-drawer:focus-within) .ffe-drawer{opacity:1 !important}",
    ".ffe-rail-expandable{display:flex;flex-direction:column;gap:6px;max-height:0;opacity:0;overflow:hidden;margin-bottom:0;transform:translateY(10px);pointer-events:none;transition:max-height .16s ease-out,opacity .14s ease-out,transform .16s ease-out,margin-bottom .16s ease-out}",
    ".ww-rail:hover .ffe-rail-expandable,.ww-rail:focus-within .ffe-rail-expandable,.ww-rail.ffe-rail-pinned .ffe-rail-expandable,body:has(.ffe-drawer.ffe-drawer-open) .ww-rail .ffe-rail-expandable{max-height:150px;opacity:1;margin-bottom:6px;transform:translateY(0);pointer-events:auto}",
    ".ww-rail::-webkit-scrollbar{width:6px}",
    ".ww-rail::-webkit-scrollbar-track{background:#DDD5CC;border-radius:3px}",
    ".ww-rail::-webkit-scrollbar-thumb{background:#8A6D5D;border-radius:3px}",
    ".ww-rail::-webkit-scrollbar-thumb:hover{background:#72584A}",
    ".ffe-cat-wrap{position:relative;display:flex;align-items:center}",
    ".ffe-cat-btn{position:relative;padding:8px 0;width:40px;height:38px;border:1px solid #C8BCB0;border-radius:8px;cursor:pointer;font-size:17px;line-height:1;display:flex;align-items:center;justify-content:center;background:#EFEAE4;color:#4A3F35;transition:background .15s ease,border-color .15s ease,transform .15s ease}",
    ".ffe-cat-btn:hover{background:#E4DBD1;border-color:#B2A293}",
    ".ffe-cat-btn.ffe-cat-active{background:#A67B6B;color:#FFFFFF;border-color:#8F6758}",
    ".ffe-cat-btn.ffe-logo-btn{padding:3px;width:40px;height:40px;background:#F7F3ED;border:1.5px solid #96AB9E}",
    ".ffe-cat-btn.ffe-logo-btn:hover{background:#EFE8DF;border-color:#769181}",
    ".ffe-cat-dot{position:absolute;top:4px;right:4px;width:7px;height:7px;border-radius:50%;background:#769181;display:none}",
    ".ffe-cat-btn.ffe-cat-has-on .ffe-cat-dot{display:block}",
    ".ffe-cat-btn.ffe-cat-active .ffe-cat-dot{background:#FFFFFF}",
    ".ffe-drawer{position:fixed;left:64px;z-index:10000;display:none;flex-direction:row;align-items:center;gap:8px;padding:8px 12px;background:rgba(221,213,204,0.97);border:1.5px solid #B6A89A;border-radius:12px;box-shadow:0 10px 28px rgba(74,62,52,0.22);backdrop-filter:blur(8px);max-width:calc(100vw - 84px);overflow-x:auto;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif;opacity:0.6 !important;transition:opacity .18s ease !important}",
    ".ffe-drawer.ffe-drawer-open{display:flex}",
    ".ffe-drawer-title{font-size:11.5px;font-weight:700;color:#5C5046;white-space:nowrap;padding-right:8px;border-right:1px solid #C0B3A6;margin-right:2px}",
    ".ffe-drawer-cell{display:flex;flex-direction:column;align-items:center;gap:4px;flex:0 0 auto}",
    ".ffe-modal-backdrop{position:fixed;inset:0;z-index:10050;background:rgba(234,235,237,0.74);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif}",
    ".ffe-modal-card{width:100%;max-width:560px;max-height:86vh;background:#F7F8FA;color:#2D3748;border:1px solid #E2E8F0;border-radius:14px;box-shadow:0 14px 36px rgba(45,55,72,0.14);display:flex;flex-direction:column;overflow:hidden}",
    ".ffe-modal-header{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;background:#FFFFFF;border-bottom:1px solid #E2E8F0}",
    ".ffe-modal-title{margin:0;font-size:16px;font-weight:700;color:#2D3748}",
    ".ffe-modal-subtitle{margin-top:3px;font-size:12px;color:#718096}",
    ".ffe-btn-icon{background:#F2F4F7;color:#2D3748;border:1px solid #E2E8F0;border-radius:8px;width:32px;height:32px;cursor:pointer;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center}",
    ".ffe-btn-icon:hover{background:#E2E8F0}",
    ".ffe-modal-body{padding:16px 20px;overflow-y:auto;display:flex;flex-direction:column;gap:14px}",
    ".ffe-section{background:#FFFFFF;border:1px solid #E2E8F0;border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;gap:10px}",
    ".ffe-section-title{font-size:13px;font-weight:700;color:#6B8E9F;border-bottom:1px solid #F2F4F7;padding-bottom:6px}",
    ".ffe-setting-row{display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer}",
    ".ffe-setting-info{display:flex;flex-direction:column;gap:2px;flex:1}",
    ".ffe-setting-label{font-size:13px;font-weight:600;color:#2D3748}",
    ".ffe-setting-desc{font-size:11.5px;color:#718096;line-height:1.4}",
    ".ffe-checkbox{width:18px;height:18px;accent-color:#7D9D8B;cursor:pointer;flex:0 0 auto}",
    ".ffe-select{background:#F7F8FA;color:#2D3748;border:1px solid #CBD5E0;border-radius:6px;padding:6px 10px;font-size:12.5px;font-weight:600;cursor:pointer}",
    ".ffe-textarea{width:100%;box-sizing:border-box;background:#F7F8FA;color:#2D3748;border:1px solid #CBD5E0;border-radius:8px;padding:8px 10px;font-size:12.5px;resize:vertical;font-family:inherit}",
    ".ffe-inline-actions{display:flex;align-items:center;justify-content:space-between;gap:10px}",
    ".ffe-status-badge{font-size:12px;color:#718096;background:#F2F4F7;padding:4px 8px;border-radius:6px}",
    ".ffe-modal-footer{display:flex;align-items:center;justify-content:space-between;padding:12px 20px;background:#FFFFFF;border-top:1px solid #E2E8F0}",
    ".ffe-btn-primary{background:#6B8E9F;color:#FFFFFF;border:none;border-radius:8px;padding:7px 14px;font-size:13px;font-weight:600;cursor:pointer}",
    ".ffe-btn-primary:hover{background:#5A7C8D}",
    ".ffe-btn-secondary{background:#F2F4F7;color:#2D3748;border:1px solid #CBD5E0;border-radius:8px;padding:7px 14px;font-size:13px;font-weight:600;cursor:pointer}",
    ".ffe-btn-secondary:hover{background:#E2E8F0}",
  ].join("");
  (document.head || document.documentElement).appendChild(ui);
  resources.uiStyleTag = ui;
  state.styleInjected = true;
}
function generateMultiColumnCSS() {
  const sidebarActiveCSS =
    ".xxzkxad.x9e5oc1,.xh78kpn.xcoz2nd.x2bj2ny,.x1vjfegm.x2lah0s.xeuugli{max-width:var(--sidebar-width);min-width:var(--sidebar-width);position:absolute;z-index:1}" +
    ".x1v0nzow.x1ceravr.x17zi3g0.xvue9z.x193iq5w,.x1xwk8fm.x193iq5w,.xsfy40s.x1miatn0.x9f619{width:calc(110% - var(--sidebar-width));margin-right:-60px}";
  const sidebarInactiveCSS =
    ".xxzkxad.x9e5oc1,.xh78kpn.xcoz2nd.x2bj2ny,.x1vjfegm.x2lah0s.xeuugli{max-width:none;min-width:0;position:static;z-index:auto}" +
    ".x1v0nzow.x1ceravr.x17zi3g0.xvue9z.x193iq5w,.x1xwk8fm.x193iq5w,.xsfy40s.x1miatn0.x9f619{width:auto;margin-right:0}";
  const sidebarCSS = state.buttons.sidebar ? sidebarActiveCSS : sidebarInactiveCSS;
  const heightVal = state.buttons.height ? state.settings.maxHeight : CONFIG.DEFAULT_MAX_HEIGHT;
  const root = `:root{--column-count:${state.settings.columns};--column-gap:${CONFIG.COLUMN_GAP}px;--max-post-height:${heightVal}vh;--sidebar-width:60px}`;
  const containerMaxWidth =
    ".xornbnt.x1t2pt76.xylbxtu.x1q0g3np.xozqiw3.x1cy8zhl.x1qughib.xeuugli.xs83m0k.x1iyjqo2.x1r8uery.x1n2onr6.x78zum5.x1ja2u2z.x9f619," +
    ".x1t2pt76.x78zum5.xs83m0k.x1iyjqo2.x1r8uery.xeuugli.x193iq5w.xdt5ytf.x1ja2u2z.x1n2onr6.x9f619{max-width:100%}";
  const flexContainer =
    ".x6o7n8i.x1unhpq9.x1hc1fzr>div>div,.x1xwk8fm.x193iq5w{display:flex;flex-wrap:wrap;gap:var(--column-gap);justify-content:flex-start;align-content:flex-start;overflow-anchor:auto}";
  const flexItem = `${CONFIG.FLEX_ITEM_SELECTOR}{width:calc((100% - (var(--column-gap)*(var(--column-count) - 1)))/var(--column-count));max-height:var(--max-post-height);overflow-y:auto;overflow-x:hidden;overflow-anchor:auto;scrollbar-width:thin;scrollbar-color:#1877f2 rgba(120,130,150,.25)}`;
  const hideElements =
    ".x1daaz14.x1t2pt76,.xwib8y2.x1y1aw1k.xwya9rg,.xq1tmr.xvue9z>.x1yztbdb{display:none}";
  return root + sidebarCSS + containerMaxWidth + flexContainer + flexItem + hideElements;
}
function applyMultiColumnCSS() {
  initStyleTag();
  if (state.isActivePage && state.buttons.columns) {
    resources.styleTag.disabled = false;
    const css = generateMultiColumnCSS();
    if (resources.styleTag.textContent !== css) resources.styleTag.textContent = css;
  } else {
    resources.styleTag.disabled = true;
  }
  invalidateRects();
}
