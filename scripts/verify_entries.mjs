import assert from "node:assert/strict";
import {runChrome} from "./chrome_session.mjs";

const html=`<!doctype html><meta charset="utf-8"><style>
.tile{position:relative;width:320px;height:200px;display:inline-block}
.tile a,.tile span,.tile div{position:absolute;inset:0}
video{width:320px;height:200px}
</style><body><main role="feed"><article role="article">
<div class="tile"><video></video><a href="/reel/111"><span></span></a></div>
<div class="tile"><video style="pointer-events:none"></video><div><a href="/u/videos/222/"><span></span></a></div></div>
<div class="tile"><video></video><div role="button" id="open"><span></span></div></div>
</article></main></body>`;
await runChrome(html,async(cdp,bundle,errors)=>{
  await cdp.eval(`window.unsafeWindow=window;
    window.GM_getValue=(k,d)=>k==="imageLightboxDelay"?400:d;
    window.GM_setValue=()=>{};
    window.hits=[];
    document.addEventListener("click",e=>{
      e.preventDefault();
      const a=e.target.closest("a");
      const route=a?a.pathname:e.target.closest("#open")?"/watch/?v=333":null;
      if(route) history.pushState({}, "", route);
      hits.push(location.pathname+location.search);
    },true);`);
  await cdp.eval(bundle);
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  await wait(450);
  const points=await cdp.eval(`Array.from(document.querySelectorAll(".tile"),el=>{
    const r=el.getBoundingClientRect();return {x:r.left+160,y:r.top+90};
  })`);
  for(const point of points){
    await cdp.send("Input.dispatchMouseEvent",{type:"mouseMoved",...point});
    await wait(750);
    if(await cdp.eval('location.pathname!=="/"')){
      await cdp.eval("history.back()");
      await wait(1600);
    }
  }
  const hits=await cdp.eval("hits");
  console.log(hits,errors);
  assert.deepEqual(errors,[]);
  assert.deepEqual(hits,["/reel/111","/u/videos/222/","/watch/?v=333"]);
  console.log("100% PASS");
});
