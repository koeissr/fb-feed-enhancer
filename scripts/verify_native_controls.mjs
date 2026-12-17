import assert from "node:assert/strict";
import {runChrome} from "./chrome_session.mjs";
await runChrome('<!doctype html><body><video muted width="320" height="200"></video>',async(cdp,bundle,errors)=>{
  await cdp.eval(`window.unsafeWindow=window;
    window.GM_getValue=(k,d)=>k==="reelPauseOnEndEnabled"?true:k==="speedEnabled"?false:d;
    window.GM_setValue=()=>{};
    window.counts={};
    const register=document.addEventListener;
    document.addEventListener=function(name,...rest){
      counts[name]=(counts[name]??0)+1;
      return register.call(this,name,...rest);
    };
    window.clipReady=(async()=>{
      const canvas=document.createElement("canvas");
      const ctx=canvas.getContext("2d");
      const recorder=new MediaRecorder(canvas.captureStream(15));
      const clip=new Promise(resolve=>recorder.ondataavailable=e=>resolve(e.data));
      recorder.start();
      for(let i=0;i<24;i++){
        ctx.fillRect(i,0,10,10);
        await new Promise(resolve=>setTimeout(resolve,50));
      }
      recorder.stop();
      const v=document.querySelector("video");
      v.src=URL.createObjectURL(await clip);
      await new Promise(resolve=>v.onloadedmetadata=resolve);
    })();`);
  await cdp.eval("clipReady");
  await cdp.eval(bundle);
  const data=await cdp.eval(`(async()=>{
    const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    const v=document.querySelector("video");
    await wait(350);
    v.playbackRate=1.5;
    const initial=v.playbackRate;
    await v.play();
    await wait(300);
    const rate=v.playbackRate;
    if(initial!==1.5)throw Error("測試媒體不支援倍速");
    history.pushState({}, "", "/watch/?v=123");
    v.currentTime=0;
    await v.play();
    await wait(350);
    const query=document.querySelectorAll;
    let scans=0;
    document.querySelectorAll=function(selector){
      if(selector==="video") scans++;
      return query.call(this,selector);
    };
    for(let i=0;i<100;i++) v.dispatchEvent(new Event("timeupdate"));
    return {playing:!v.paused && v.currentTime>0,rate,scans,play:counts.play,timeupdate:counts.timeupdate};
  })()`);
  console.log(data,errors);
  assert.deepEqual(errors,[]);
  assert.deepEqual(data,{playing:true,rate:1.5,scans:0,play:1,timeupdate:1});
  console.log("100% PASS");
});
