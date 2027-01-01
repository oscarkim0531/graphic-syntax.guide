import "./build.mjs";
import {timingSafeEqual,randomUUID} from "node:crypto";
import assert from "node:assert/strict";
crypto.subtle.timingSafeEqual=timingSafeEqual;
const worker=(await import("./dist/worker.mjs")).default;
const origin="https://graphic-syntax.com";
const key=randomUUID().slice(0,8);
const env={SECURE_PASSWORD:JSON.stringify({key,sign:randomUUID()+randomUUID()}),ATTEMPTS:{limit:async()=>({success:true})}};
const guide="/secure/design-guide/";
const get=(path,cookie="",settings=env)=>worker.fetch(new Request(new URL(path,origin),{headers:{cookie}}),settings);
const post=(input,path="/secure/login",from=origin,settings=env)=>{
 const body=new URLSearchParams({key:input}).toString();
 return worker.fetch(new Request(origin+path,{method:"POST",body,headers:{Origin:from,"Content-Length":String(body.length),"Content-Type":"application/x-www-form-urlencoded"}}),settings);
};
assert.equal((await post("bad")).status,401);
assert.equal((await post(key,undefined,"https://example.org")).status,403);
assert.equal((await post(key,undefined,undefined,{...env,ATTEMPTS:{limit:async()=>({success:false})}})).status,429);
const short={...env,SECURE_PASSWORD:JSON.stringify({key:key.slice(0,7),sign:randomUUID()+randomUUID()})};
assert.equal((await post(key.slice(0,7),undefined,undefined,short)).status,503);
const login=await post(key);
assert.equal(login.status,303);
const cookie=login.headers.get("set-cookie").split(";")[0];
assert.match(login.headers.get("set-cookie"),/HttpOnly; Secure; SameSite=Strict/);
for(const file of ["","index.html","style.css","script.js","GRAPHIC-SYNTAX.md"]) {
 const path=guide+file;
 for(const bad of ["",cookie.slice(0,-3)+"abc",cookie.replace(/=\d+/,"=1000000000")]) {
  const res=await get(path,bad);
  assert.equal(res.status,401);
  assert.doesNotMatch(await res.text(),/Design Guide|archive|GRAPHIC-SYNTAX.md/i);
 }
 const good=await get(path,cookie);
 assert.equal(good.status,200);
 assert.match(good.headers.get("Cache-Control"),/no-store/);
 if(!file)assert.match(await good.text(),/Log out/);
}
for(const [path,status] of [["/",404],["/secure/",302],[guide+".git/config",404],[guide+".env",404],["https://example.com/secure/design-guide/",404],["http://graphic-syntax.com/secure/",308]])assert.equal((await get(path,cookie)).status,status);
assert.equal((await get(guide,"",{})).status,503);
assert.match((await post("","/secure/logout")).headers.get("set-cookie"),/Max-Age=0/);
console.log("Access tests passed");
