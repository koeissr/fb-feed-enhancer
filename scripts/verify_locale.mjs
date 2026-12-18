// 本地語言邏輯單元測試，未模擬 Facebook 或啟動瀏覽器。
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const read = name => fs.readFileSync(fileURLToPath(new URL("../" + name, import.meta.url)), "utf8");
const settings = read("src/ui/settings_modal.js");
const panel = read("src/ui/control_panel.js");
const context = vm.createContext({
  document: { documentElement: { lang: "en" } },
  navigator: { language: "zh-TW" },
  CONFIG: { HEIGHT_MIN: 20, HEIGHT_MAX: 100, HEIGHT_STEP: 5 },
  state: { settings: { hoverPad: 12 } },
});
vm.runInContext(settings, context);
const evaluate = code => vm.runInContext(code, context);
const han = /\p{Script=Han}/u;
let assertions = 0;
for (const [page, browser, zh] of [
  ["en-US", "zh-TW", false], ["zh-TW", "en-US", true],
  ["zh-CN", "en", true], ["en-GB", "zh-CN", false],
  ["", "en-US", false], ["", "zh-TW", true],
  [" EN-us ", "zh", false], ["fr", "zh", false],
]) {
  context.document.documentElement.lang = page;
  context.navigator.language = browser;
  assert.equal(evaluate("isZhLocale()"), zh, page);
  assert.equal(evaluate('getControlText("版面排版 / Layout")'), zh ? "版面排版" : "Layout");
  assertions += 2;
}
const captions = [...panel.matchAll(/(["`])([^"\n`]*\p{Script=Han}[^"\n`]*)\1/gu)]
  .map(match => match[0])
  .filter(literal => literal.includes(" / "));
assert.ok(captions.length >= 15);
for (const literal of captions) {
  context.document.documentElement.lang = "en";
  const en = evaluate("getControlText(" + literal + ")");
  assert.ok(en.length > 0 && !han.test(en), en);
  context.document.documentElement.lang = "zh";
  assert.ok(han.test(evaluate("getControlText(" + literal + ")")));
  assertions += 2;
}
function checkValues(value, english) {
  if (typeof value === "function") return checkValues(value(3, 2), english);
  if (typeof value === "string") {
    assert.ok(value.length);
    if (english) assert.ok(!han.test(value), value);
    assertions++;
  } else if (value && typeof value === "object") {
    for (const item of Object.values(value)) checkValues(item, english);
  }
}
for (const lang of ["en", "zh"]) {
  context.document.documentElement.lang = lang;
  checkValues(evaluate("getSettingsI18n()"), lang === "en");
}
context.document.documentElement.lang = "en";
assert.equal(evaluate('getControlText("預設留言（Insert／Ctrl+Insert） / Default comments (Insert or Ctrl+Insert)")'),
  "Default comments (Insert or Ctrl+Insert)");
assert.equal(evaluate('getControlText("80%")'), "80%");
assert.equal(evaluate('getSettingsI18n().subtitle.startsWith("v3.5.0 ")'), true);
assert.match(read("src/meta.js"), /@version\s+3\.5\.0\s/);
console.log("PASS — " + assertions + " local language assertions, page-language priority, bilingual control captions and settings. Version remains 3.5.0.");
