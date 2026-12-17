import assert from "node:assert/strict";
import { runChrome } from "./chrome_session.mjs";

// 測試頁只記錄原生點擊與導航，影片不覆寫 play、paused 或幾何屬性。
const html = `<!doctype html><meta charset="utf-8"><body>
<div role="feed"><div role="article">
<a href="/reel/111">其他影片</a>
<div role="button" id="local" style="width:320px"><video width="320" height="200"></video></div>
</div></div></body>`;
await runChrome(html, async (cdp, bundle, errors) => {
  await cdp.eval(`window.unsafeWindow=window;
    window.GM_getValue=(k,d)=>k==="imageLightboxDelay"?400:d;
    window.GM_setValue=()=>{};
    window.clicks=[];
    document.addEventListener("click",e=>{
      e.preventDefault();
      clicks.push(e.target.closest("a")?"A":e.target.closest("#local")?"local":e.target.tagName);
    }, true);`);
  await cdp.eval(bundle);
  const result = await cdp.eval(`(async()=>{
    const wait=ms=>new Promise(r=>setTimeout(r,ms));
    await wait(500);
    const v=document.querySelector("video");
    const move=(el,x=0)=>{
      const r=el.getBoundingClientRect();
      el.dispatchEvent(new PointerEvent("pointermove",{bubbles:true,clientX:r.left+120+x,clientY:r.top+100}));
    };
    move(v);
    await wait(850);
    const first=clicks.splice(0);
    const link=document.createElement("a");
    link.href="/reel/222";
    v.replaceWith(link);
    link.append(v);
    move(v);
    await wait(100);
    link.href="/reel/333";
    await wait(750);
    const recycled=clicks.splice(0);
    move(v);
    for(let i=1;i<=5;i++){await wait(100);move(v,i*5)}
    const dwell=clicks.splice(0);
    await wait(900);
    const repeat=clicks.splice(0);
    let scans=0;
    const query=document.querySelectorAll;
    document.querySelectorAll=function(sel){
      if(sel==="video") scans++;
      return query.call(this,sel);
    };
    for(let i=0;i<100;i++) move(document.body,500);
    const pointerScans=scans;
    const feed=document.querySelector('[role=feed]');
    let seeds=0;
    document.querySelectorAll=function(sel){
      if(sel.includes("video") && sel.includes(",")) seeds++;
      return query.call(this,sel);
    };
    history.pushState({}, "", "/reel/123");
    await wait(200);
    let blur=0;
    window.addEventListener("blur",()=>blur++);
    window.dispatchEvent(new Event("blur"));
    seeds=0;
    history.back();
    await wait(350);
    return {first,recycled,dwell,repeat,pointerScans,blur,seeds,home:location.pathname,retained:feed.isConnected};
  })()`);
  const reload = async () => {
    await cdp.eval(`window.beforeReload = true;
      navigation.addEventListener("navigate", e => {
        sessionStorage.nav = JSON.stringify([e.navigationType,e.userInitiated,e.cancelable,e.defaultPrevented]);
      }, {once:true});
      setTimeout(()=>location.reload(), 20);`);
    await new Promise(resolve=>setTimeout(resolve,500));
    return cdp.eval("[!!window.beforeReload,JSON.parse(sessionStorage.nav)]");
  };
  const guarded = await reload();
  console.log(result, errors, guarded);
  assert.deepEqual(guarded,[true,["reload",false,true,true]]);
  await cdp.eval('history.pushState({}, "", "/settings")');
  assert.equal((await reload())[0], false);
  await cdp.eval('history.replaceState({}, "", "/"); window.unsafeWindow=window; window.GM_getValue=(k,d)=>k==="preventRefreshEnabled"?false:d; window.GM_setValue=()=>{}');
  await cdp.eval(bundle);
  assert.equal((await reload())[0], false);
  assert.deepEqual(errors, []);
  assert.deepEqual(result,{first:["local"],recycled:[],dwell:["A"],repeat:[],pointerScans:0,blur:0,seeds:0,home:"/",retained:true});
  console.log("100% PASS");
});
