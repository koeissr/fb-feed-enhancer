import assert from "node:assert/strict";
import {createRequire} from "node:module";
const {assertInteractiveTriState}=createRequire(import.meta.url)("../../.agents/skills/qa-verification/resources/button_interactive_assertion_template.js");
import {runChrome} from "./chrome_session.mjs";

await runChrome(`<!doctype html><meta charset="utf-8"><body>
<button role="button" aria-label="Next photo">下一張</button>
<div role="feed"><article role="article"></article></div>`,async(cdp,bundle,errors)=>{
  await cdp.eval(`window.unsafeWindow=window;
    window.GM_getValue=(k,d)=>k==="imageLightboxDelay"?400:d;
    window.GM_setValue=()=>{};
    window.photoURL=URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="420" height="280"><rect width="420" height="280" fill="teal"/></svg>'],{type:"image/svg+xml"}));`);
  await cdp.eval(bundle);
  const result=await cdp.eval(`(async()=>{
    const tri=${assertInteractiveTriState.toString()};
    const wait=ms=>new Promise(r=>setTimeout(r,ms));
    const article=document.querySelector("article");
    const view=document.createElement("img");
    view.src=photoURL;
    function add(id,set){
      const link=document.createElement("a");
      link.href="/photo/?fbid="+id+"&set="+set;
      const img=new Image(240,160);
      img.src=photoURL;
      link.append(img);
      article.append(link);
      link.onclick=e=>{
        e.preventDefault();
        document.body.append(view);
        history.pushState({}, "", link.href);
      };
      return img;
    }
    async function enter(img){
      await img.decode();
      await wait(450);
      const r=img.getBoundingClientRect();
      img.dispatchEvent(new PointerEvent("pointermove",{bubbles:true,clientX:r.left+90,clientY:r.top+80}));
      await wait(1100);
    }
    function read(){
      const bar=document.querySelector("#ffe-mv-toolbar");
      if(!bar?.offsetWidth)throw Error("工具列未顯示");
      const buttons=Array.from(bar.querySelectorAll("button")).filter(b=>b.offsetWidth);
      return [bar.innerText.match(/\\d+\\s*\\/\\s*[?\\d]+/)?.[0]??"",buttons.some(b=>b.id!=="ffe-mv-vid-play-pause" && /播放|Play|Pause|暫停/.test(b.textContent)),
        buttons.some(b=>b.textContent.includes("⏱")),!!document.querySelector('[data-ffe-toast-kind="entry-hint"],[data-ffe-toast-kind="autoplay"]')];
    }
    await enter(add("10240809445992439","a.1918111631459"));
    const single=read();
    history.replaceState({}, "", "/");
    view.remove();
    article.replaceChildren();
    await wait(1550);
    add("11","pcb.55");
    await enter(add("12","pcb.55"));
    const multi=read();
    const play=Array.from(document.querySelectorAll("#ffe-mv-toolbar button")).find(b=>/播放|Play/.test(b.textContent));
    const report=tri({btnId:"slideshow",triggerBtn:play,targetModal:document.querySelector("#ffe-mv-toolbar"),
      fieldValidator:()=>/暫停|Pause/.test(play.textContent) && !!document.querySelector('[data-ffe-toast-kind="autoplay"]')});
    if(!report.passed) throw Error(JSON.stringify(report));
    history.pushState({}, "", "/photo/?fbid=999&set=a.1918111631459");
    await wait(550);
    const other=read();
    view.remove();
    const video=document.createElement("video");
    video.width=340;video.height=220;video.muted=true;
    const canvas=document.createElement("canvas");
    setInterval(()=>canvas.getContext("2d").fillRect(0,0,5,5),80);
    video.srcObject=canvas.captureStream(10);
    document.body.append(video);
    history.pushState({}, "", "/user/videos/555/");
    await wait(950);
    return {single,multi,other,video:read(),paused:video.paused};
  })()`);
  console.log(result,errors);
  const solo=["",false,false,false];
  assert.deepEqual(errors,[]);
  assert.deepEqual(result,{single:solo,multi:["2 / 2",true,true,true],other:solo,video:solo,paused:true});
  console.log("100% PASS");
});
