const base = "https://graphic-syntax.com";
const guide = "/secure/design-guide/";
const cookieName = "__Secure-gs_access";
const lifetime = 3600;
const headers = {
  "Cache-Control":"private, no-store",
  "X-Robots-Tag":"noindex, nofollow, noarchive",
  "X-Content-Type-Options":"nosniff",
  "Referrer-Policy":"same-origin",
  "Content-Security-Policy":"default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
};
// Only authenticated guide documents load the portfolio web fonts.
const guidePolicy = [
  "default-src 'none'",
  "script-src 'self' https://use.typekit.net/tvl7hkg.js",
  "style-src 'self' 'unsafe-inline' https://use.typekit.net https://p.typekit.net",
  "font-src 'self' data: https://use.typekit.net",
  "connect-src 'self' https://use.typekit.net https://primer.typekit.net https://performance.typekit.net",
  "img-src 'self' data: https://p.typekit.net",
  "base-uri 'none'", "frame-ancestors 'none'", "form-action 'self'"
].join("; ");
function reply(status, extra = {}, body = null) {
  return new Response(body, {status,headers:{...headers,...extra}});
}
function login(status=401, message="") {
  return reply(status, {"Content-Type":"text/html; charset=utf-8",...(status===429?{"Retry-After":"60"}:{})},`<!doctype html>
<html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Access · Graphic Syntax</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#111;background:#fff;font:normal 1rem/1.5 "Helvetica Neue",Arial,sans-serif;letter-spacing:-.015em}
main{min-height:100svh;display:grid;place-items:center;padding:6vw}form{width:min(100%,22rem)}
header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:2.5rem}
h1{font-size:1.35rem;letter-spacing:-.04em;font-weight:500;margin:0}span{color:#666;font-size:.8rem}
div{display:flex;border-bottom:1px solid #aaa}div:focus-within{border-color:#111}
input,button{border:0;background:none;font:inherit;color:inherit;padding:.8rem 0;border-radius:0}
input{min-width:0;flex:1;outline:none}button{cursor:pointer;padding-inline:.6rem;font-size:1.3rem}
p{font-size:.82rem;color:#606060;min-height:1.5em}
</style>
<main><form method="post" action="/secure/login"><header><h1>graphic-syntax</h1><span>Private</span></header>
<div><input name="key" type="password" aria-label="접근 키" placeholder="Access key" required autocomplete="current-password" maxlength="256"><button aria-label="로그인">→</button></div>
<p role="alert">${message}</p></form></main></html>`);
}
const bytes = new TextEncoder();
const digest = value => crypto.subtle.digest("SHA-256",bytes.encode(value));
const cookie = (v,age) => cookieName+"="+v+"; Path=/secure/; HttpOnly; Secure; SameSite=Strict; Max-Age="+age;
async function signature(expiry,secret) {
  const key = await crypto.subtle.importKey("raw",bytes.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  return btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign("HMAC",key,bytes.encode(expiry)))));
}
export default {
 async fetch(request,env) {
  const url = new URL(request.url), path=url.pathname;
  if (url.host !== "graphic-syntax.com" || !/^\/secure(\/|$)/.test(path)) return reply(404);
  if (url.protocol !== "https:") return request.method==="GET"?reply(308,{Location:base+path}):reply(403);
  if (path==="/secure") return reply(302,{Location:"/secure/"});
  let config;
  try { config=JSON.parse(env.SECURE_PASSWORD); } catch { return reply(503); }
  if (typeof config?.key!=="string" || Array.from(config.key).length<8 || typeof config.sign!=="string" || config.sign.length<40 || !env.ATTEMPTS) return reply(503);
  const now=Math.floor(Date.now()/1000);
  if (request.method==="POST") {
    if(request.headers.get("Origin")!==base) return reply(403);
    if(path==="/secure/logout") return reply(303,{Location:"/secure/","Set-Cookie":cookie("",0)});
    if(path!=="/secure/login") return reply(404);
    if(!request.headers.get("Content-Type")?.startsWith("application/x-www-form-urlencoded")) return reply(415);
    const size=Number(request.headers.get("Content-Length")??Infinity);
    if(!(size>0&&size<=4096))return reply(413);
    const {success}=await env.ATTEMPTS.limit({key:request.headers.get("CF-Connecting-IP")||"unknown"});
    if(!success)return login(429,"잠시 후 다시 시도해 주세요.");
    const input=new URLSearchParams(await request.text()).get("key")||"";
    if(!crypto.subtle.timingSafeEqual(await digest(input),await digest(config.key)))return login(401,"키를 다시 확인해 주세요.");
    const exp=String(now+lifetime);
    return reply(303,{Location:guide,"Set-Cookie":cookie(exp+"."+await signature(exp,config.sign),lifetime)});
  }
  if(!["GET","HEAD"].includes(request.method))return reply(405);
  const token=(request.headers.get("Cookie")||"").split(/;\s*/).find(s=>s.startsWith(cookieName+"="))?.slice(cookieName.length+1)||"";
  const [exp,mac]=token.split(".");
  const valid=/^\d{10}$/.test(exp)&&Number(exp)>now&&Number(exp)<=now+lifetime&&mac?.length===44&&
    crypto.subtle.timingSafeEqual(await digest(mac),await digest(await signature(exp,config.sign)));
  if(!valid)return (path.endsWith("/")||path===guide.slice(0,-1)||path.endsWith(".html"))&&request.method==="GET"?login():reply(401);
  if(path==="/secure/"||path===guide.slice(0,-1))return reply(302,{Location:guide});
  const file=files[path===guide?guide+"index.html":path];
  if(!file)return reply(404);
  const body=file[0]==="text/html"?file[1].replace("</footer>",'<form method="post" action="/secure/logout"><button type="submit" style="background:none;border:none;color:inherit;font:inherit;cursor:pointer">Log out ↗</button></form></footer>'):file[1];
  const output = {"Content-Type":file[0]+"; charset=utf-8"};
  if (file[0] === "text/html") output["Content-Security-Policy"] = guidePolicy;
  return reply(200,output,request.method==="HEAD"?null:body);
 }
};
