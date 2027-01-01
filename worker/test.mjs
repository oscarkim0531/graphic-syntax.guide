import "./build.mjs";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const worker=(await import("./dist/worker.mjs")).default;
const guide='/design-guide/';
const get=(path,method="GET")=>worker.fetch(new Request("https://graphic-syntax.com"+path,{method}));
for(const name of ["","index.html","style.css","script.js","GRAPHIC-SYNTAX.md"]){
  const r=get(guide+name);
  assert.equal(r.status,200);
  assert.equal(r.headers.has("set-cookie"),false);
  assert.equal(await r.text(),readFileSync("../"+(name||"index.html"),"utf8"));
}
for(const path of ["/","/secure/login","/secure/logout","/secure/other/",guide+".git/config",guide+"worker/handler.mjs"])assert.equal(get(path).status,404);
assert.equal(get("/secure/login","POST").status,405);
assert.equal(get(guide,"HEAD").body,null);
console.log("Public guide tests passed");
assert.equal(get("/secure/design-guide/").headers.get("location"),"https://graphic-syntax.com/design-guide/");
