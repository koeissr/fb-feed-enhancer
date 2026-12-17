import assert from "node:assert/strict";
import {runChrome} from "./chrome_session.mjs";
await runChrome('<!doctype html><body><div role="feed"></div>', async(cdp,bundle,errors)=>{
  await cdp.eval("window.unsafeWindow=window; window.GM_getValue=(k,d)=>d; window.GM_setValue=()=>{}");
  await cdp.eval(bundle);
  const result=await cdp.eval(`(async()=>{
    const wait=ms=>new Promise(r=>setTimeout(r,ms));
    await wait(400);
    const feed=document.querySelector('[role=feed]');
    let scanned=0, cleaned=0;
    const original=document.body.querySelectorAll;
    document.body.querySelectorAll=function(sel){
      if(sel.includes("fbclid")) scanned++;
      return original.call(this,sel);
    };
    for(let batch=0;batch<5;batch++){
      feed.replaceChildren();
      for(let i=0;i<80;i++){
        const a=document.createElement("a");
        a.href="/watch/?v="+i+"&fbclid=tracking";
        feed.append(a);
      }
      await wait(700);
      cleaned += feed.querySelectorAll("a[data-ffe-sanitized]").length;
    }
    const card=document.createElement("div");
    card.dataset.ffeFiltered="1";
    const v=document.createElement("video");
    v.muted=true;
    const canvas=document.createElement("canvas");
    const ctx=canvas.getContext("2d");
    setInterval(()=>ctx.fillRect(0,0,10,10),100);
    v.srcObject=canvas.captureStream(10);
    card.append(v);
    feed.append(card);
    await v.play().catch(()=>{});
    await wait(200);
    const blocked=v.paused;
    card.removeAttribute("data-ffe-filtered");
    await v.play().catch(()=>{});
    await wait(250);
    return {scanned,cleaned,blocked,resumed:!v.paused};
  })()`);
  console.log(result,errors);
  assert.deepEqual(errors,[]);
  assert.deepEqual(result,{scanned:0,cleaned:400,blocked:true,resumed:true});
  console.log("100% PASS");
});
