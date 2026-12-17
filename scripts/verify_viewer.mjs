import assert from "node:assert/strict";
import {runChrome} from "./chrome_session.mjs";

await runChrome(`<!doctype html><meta charset="utf-8"><body>
<div role="feed"></div>
<video id="behind" width="750" height="500" muted></video>
<div role="dialog" aria-modal="true" style="position:fixed;inset:0;background:white;z-index:100">
<video id="front" width="320" height="200" muted></video></div>`,
async (cdp,bundle,errors)=>{
  await cdp.eval(`window.unsafeWindow=window;
    window.GM_getValue=(k,d)=>k==="adHideEnabled"?true:d;
    window.GM_setValue=()=>{};
    const canvas=document.createElement("canvas");
    const ctx=canvas.getContext("2d");
    setInterval(()=>ctx.fillRect(0,0,100,100),80);
    for(const v of document.querySelectorAll("video")) v.srcObject=canvas.captureStream(10);`);
  await cdp.eval(bundle);
  const result=await cdp.eval(`(async()=>{
    const wait=ms=>new Promise(r=>setTimeout(r,ms));
    await wait(300);
    let fullScans=0;
    const query=document.body.querySelectorAll;
    document.body.querySelectorAll=function(selector){
      if(selector.includes("fbclid")) fullScans++;
      return query.call(this,selector);
    };
    // 在導航前用真正的媒體流啟動前景播放器，驗證腳本不會搶回播放權或改播背景。
    await front.play();
    history.pushState({}, "", "/watch/?v=123");
    for(let i=0;i<15;i++) document.dispatchEvent(new Event("scrollend"));
    await wait(1800);
    const original=document.querySelectorAll;
    let idleScans=0;
    document.querySelectorAll=function(selector){
      if(selector==="video") idleScans++;
      return original.call(this,selector);
    };
    await wait(2400);
    document.querySelectorAll=original;
    const playing=[...document.querySelectorAll("video")].filter(v=>!v.paused && v.currentTime>0).map(v=>v.id);
    const scans=fullScans;
    const feed=document.querySelector("[role=feed]");
    feed.replaceWith(feed.cloneNode());
    let seeds=0;
    const select=document.querySelectorAll;
    document.querySelectorAll=function(sel){
      if(sel.endsWith(",video")) seeds++;
      return select.call(this,sel);
    };
    history.back();
    await wait(350);
    return {playing,scans,seeds,idleScans,stopped:front.paused && behind.paused};
  })()`);
  console.log(result, errors);
  assert.deepEqual(errors,[]);
  assert.deepEqual(result,{playing:["front"],scans:0,seeds:1,idleScans:0,stopped:true});
  console.log("100% PASS");
});
