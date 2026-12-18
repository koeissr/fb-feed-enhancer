// 本地 Node 教學內容及控制狀態單元測試，無瀏覽器或 Facebook 模擬。
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const read = name => fs.readFileSync(new URL("../" + name, import.meta.url), "utf8");
let kind = "", single = true, nav = false;
const state = {
  buttons: { imageLightbox: true, hoverCommentDialog: true, hoverShareCopy: false },
  settings: { imageLightboxDelay: 1000, lightboxPhotoAutoSec: 5, imageLightboxMode: "hover" },
};
const saved = new Map();
const ctx = vm.createContext({
  document: { documentElement: { lang: "en" } }, navigator: { language: "zh" }, state,
  getNativeMediaRouteKind: () => kind, isSingleMediaView: () => single,
  findNativeNavButton: () => nav ? {} : null, clampHoverTriggerDelay: n => n,
  GM_getValue: (key, fallback) => saved.has(key) ? saved.get(key) : fallback,
  GM_setValue: (key, value) => saved.set(key, value),
});
vm.runInContext(read("src/ui/settings_modal.js"), ctx);
vm.runInContext(read("src/ui/tutorial.js"), ctx);
const run = code => vm.runInContext(code, ctx);
let count = 0;
for (const lang of ["zh-TW", "en-US"]) {
  ctx.document.documentElement.lang = lang;
  for (const type of ["", "photo", "video", "reel"]) {
    kind = type;
    for (single of [true, false]) {
      for (nav of [false, true]) {
        const context = run("getTutorialContext()");
        const steps = run("getTutorialSteps(getTutorialContext())");
        assert.equal(context.comments, true);
        assert.equal(context.share, false);
        assert.ok(steps.length >= 2 && steps.length <= 3);
        for (const step of steps) {
          assert.ok(step.title && step.body && step.target);
          if (lang === "en-US") assert.ok(!/\p{Script=Han}/u.test(step.title + step.body));
        }
        const text = steps.map(s => s.body).join(" ");
        if (!type) {
          assert.match(text, /1000ms/);
          assert.match(text, lang === "en-US" ? /off by default/ : /預設關閉/);
        }
        if (type === "reel") assert.doesNotMatch(text, /scroll down|滾切/);
        if (type === "video") assert.doesNotMatch(text, /wheel inside the photo|滾輪縮放/);
        if (type === "photo" && !single) assert.match(text, lang === "en-US" ? /5s/ : /5 秒/);
        if (type === "photo" && !nav) assert.doesNotMatch(text, /scroll down for next|向下滾切下一張/);
        assert.match(run("tutorialStorageKey(getTutorialContext())"), /^ffeTutorialV1:/);
        count++;
      }
    }
  }
}
kind = ""; ctx.document.documentElement.lang = "en";
for (const mode of ["shift", "button", "hover"]) {
  state.settings.imageLightboxMode = mode;
  const body = run("getTutorialSteps(getTutorialContext())[1].body");
  assert.ok(body.includes({shift:"Shift + hover", button:"click the magnifier", hover:"still hover"}[mode]));
  count++;
}
const steps = run("getTutorialSteps(getTutorialContext())");
const finished = [];
ctx.steps = steps; ctx.finish = status => finished.push(status);
const session = run("createTutorialSession(steps, finish)");
session.back(); assert.equal(session.index, 0);
session.next(); assert.equal(session.index, 1);
session.back(); assert.equal(session.index, 0);
assert.deepEqual(finished, []);
for (let i = 0; i < steps.length; i++) session.next();
assert.equal(session.closed, true); assert.deepEqual(finished, ["completed"]);
session.skip(); session.next(); assert.equal(finished.length, 1);
const replay = run("createTutorialSession(steps, finish)");
assert.equal(replay.index, 0); assert.equal(replay.closed, false);
replay.skip(); replay.skip(); assert.deepEqual(finished, ["completed", "skipped"]);
assert.equal(run('tutorialStorageKey({kind:"photo",single:true})'), "ffeTutorialV1:photo-single");
assert.equal(run('tutorialStorageKey({kind:"photo",single:false})'), "ffeTutorialV1:photo-album");
// 使用記憶體 GM 儲存介面測試真正的進度寫入邏輯，並非 Facebook DOM 驗收。
ctx.feedContext = { kind: "feed" };
ctx.albumContext = { kind: "photo", single: false };
assert.equal(run("tutorialWasSeen(feedContext)"), false);
ctx.persistFinish = result => run("saveTutorialProgress(feedContext, " + JSON.stringify(result) + ")");
const persistedSession = run("createTutorialSession(steps, persistFinish)");
persistedSession.next();
assert.equal(run("tutorialWasSeen(feedContext)"), false);
persistedSession.skip();
assert.equal(saved.get("ffeTutorialV1:feed"), "skipped");
assert.equal(run("tutorialWasSeen(feedContext)"), true);
assert.equal(run("tutorialWasSeen(albumContext)"), false);
const persistedReplay = run("createTutorialSession(steps, persistFinish)");
assert.equal(persistedReplay.index, 0);
assert.equal(run("tutorialWasSeen(feedContext)"), true);
for (let i = 0; i < steps.length; i++) persistedReplay.next();
assert.equal(saved.get("ffeTutorialV1:feed"), "completed");
run('saveTutorialProgress(albumContext, "viewed")');
assert.equal(run("tutorialWasSeen(albumContext)"), false);
assert.match(read("src/meta.js"), /@version\s+3\.5\.0\s/);
console.log("PASS — " + count + " bilingual context/mode combinations; completion, skip, replay and state isolation. Version remains 3.5.0.");
