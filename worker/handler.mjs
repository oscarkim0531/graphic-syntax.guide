const base = "https://graphic-syntax.com";
const guide = "/design-guide/";
const headers = {
  "Cache-Control":"no-cache",
  "X-Robots-Tag":"noindex, nofollow, noarchive",
  "X-Content-Type-Options":"nosniff",
  "Referrer-Policy":"same-origin",
  "Content-Security-Policy":"default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
};
const guidePolicy = [
  "default-src 'none'",
  "script-src 'self' https://use.typekit.net/tvl7hkg.js",
  "style-src 'self' 'unsafe-inline' https://use.typekit.net https://p.typekit.net",
  "font-src 'self' data: https://use.typekit.net",
  "connect-src 'self' https://use.typekit.net https://primer.typekit.net https://performance.typekit.net",
  "img-src 'self' data: https://p.typekit.net",
  "base-uri 'none'", "frame-ancestors 'none'", "form-action 'self'"
].join("; ");
export default {
  fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (url.host !== "graphic-syntax.com") return new Response(null, {status:404});
    if (!["GET","HEAD"].includes(request.method)) return new Response(null, {status:405});
    if (["/secure","/secure/",guide.slice(0,-1)].includes(path)) return Response.redirect(base + guide,302);
    if (path === "/secure/design-guide") return Response.redirect(base+guide,302);
    if (path.startsWith("/secure/design-guide/")) return Response.redirect(base+path.slice("/secure".length)+url.search,302);
    const file = files[path === guide ? guide+"index.html" : path];
    if (!file) return new Response(null, {status:404});
    if (url.protocol !== "https:") return Response.redirect(base+path,308);
    const output = {...headers, "Content-Type":file[0]+"; charset=utf-8"};
    if (file[0]==="text/html") output["Content-Security-Policy"]=guidePolicy;
    return new Response(request.method==="HEAD"?null:file[1],{headers:output});
  }
};
