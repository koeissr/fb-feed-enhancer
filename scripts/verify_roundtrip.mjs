import assert from "node:assert/strict";
import {runChrome} from "./chrome_session.mjs";

await runChrome(`<!doctype html><meta charset="utf-8"><body>
<div role="feed"><div role="article">
<a href="/watch/?v=1">另一支影片</a>
<div style="position:relative;width:320px;height:200px">
<video width="320" height="200"></video>
<div id="layer" style="position:absolute;inset:0"></div>
</div></div></div>`,async(cdp,bundle,errors)=>{
  await cdp.eval(`window.unsafeWindow=window;
    window.GM_getValue=(k,d)=>k==="imageLightboxDelay"?400:d;
    window.GM_setValue=()=>{};
    window.actions=[];
    window.feed=document.querySelector("[role=feed]");
    document.querySelector("a").onclick=e=>{e.preventDefault();actions.push("wrong")};
    layer.onclick=()=>{
      actions.push("open");
      const player=document.createElement("video");
      player.id="player";
      player.width=320;
      player.height=200;
      // 站方自行啟用的播放必須保留。無 autoplay 的單片由 verify_album 確認不會被腳本強播。
      player.muted=true;
      player.autoplay=true;
      const canvas=document.createElement("canvas");
      const context=canvas.getContext("2d");
      const timer=setInterval(()=>context.fillRect(0,0,10,10),70);
      player.srcObject=canvas.captureStream(10);
      document.body.append(player);
      history.pushState({}, "", "/watch/?v=2");
      window.onpopstate=()=>{clearInterval(timer);player.remove();setTimeout(()=>location.reload(),50)};
    };`);
  await cdp.eval(bundle);
  await new Promise(resolve=>setTimeout(resolve,450));
  const point=await cdp.eval("(()=>{const r=layer.getBoundingClientRect();return {x:r.left+150,y:r.top+100}})()");
  await cdp.send("Input.dispatchMouseEvent",{type:"mouseMoved",...point});
  await new Promise(resolve=>setTimeout(resolve,1200));
  const opened=await cdp.eval('[actions,location.search,!!window.player && !player.paused && player.currentTime>0]');
  console.log(opened);
  assert.deepEqual(opened,[["open"],"?v=2",true]);
  await cdp.eval("history.back()");
  await new Promise(resolve=>setTimeout(resolve,650));
  assert.deepEqual(await cdp.eval('[location.pathname,window.feed?.isConnected,window.actions]'),["/",true,["open"]]);
  assert.deepEqual(errors,[]);
  console.log("100% PASS");
});
