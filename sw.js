/* Gharwise service worker: opens the app instantly from the phone's own copy,
   then quietly checks for a newer version. Never touches login or data requests. */
var CACHE="gharwise-v5",OCRC="gharwise-ocr-v1";
/* JS files are listed by tools/build.py (each carries a fingerprint, so old and new never mix) */
var JSF=["js/core.js?v=59dd218d","js/i18n.js?v=e423338e","js/auth.js?v=7819363a","js/gmail.js?v=21243d5e","js/statements.js?v=aa6ad96d","js/data.js?v=e33c5449","js/charts.js?v=6139039f","js/budget.js?v=e7c76e4b","js/forecast.js?v=7a55a673","js/blocks.js?v=75231f61","js/reports-plan.js?v=3c83b2b0","js/ui.js?v=aa1239bd","js/home.js?v=24ba42ec","js/menu.js?v=422d07c2","js/family.js?v=ff1a9de7","js/tracking.js?v=cf17b797","js/account.js?v=367d1040","js/render.js?v=367967d2","js/starter.js?v=24102f82","js/scan-bill.js?v=9b7d1e86","js/edit.js?v=afc43f4b","js/loans.js?v=9284ed5b","js/tour.js?v=1ce15183","js/groups-core.js?v=21c0d9e4","js/profile.js?v=62d9d75e","js/groups-ui.js?v=5e177f18","js/bind.js?v=5de6bda0","js/native.js?v=e5f71037","js/local-sms.js?v=05b96933","js/local.js?v=706327a7","js/local-sync.js?v=0c070f6d","js/local-ui.js?v=1440c76b","js/local-groups.js?v=d5127246","js/local-selftest.js?v=106462d8","js/look.js?v=5a2a5038","js/main.js?v=9bcf7583"/*JS*/];
var SHELL=["app.html","manifest.json","icon-192.png","icon.png","apple-touch-icon.png","favicon-32.png","logo.svg"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return Promise.all(SHELL.concat(JSF).map(function(u){return c.add(new Request(u,{cache:"reload"})).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE&&k!==OCRC}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
function tell(msg){self.clients.matchAll({type:"window"}).then(function(cs){cs.forEach(function(c){c.postMessage(msg)})})}
function revalidate(req,cache,key,notify){
  return fetch(req,{cache:"no-cache"}).then(function(res){
    if(res&&res.ok&&res.type!=="opaque"){
      var copy=res.clone();
      return cache.match(key,{ignoreSearch:true}).then(function(old){
        if(notify&&old){return Promise.all([old.text(),copy.clone().text()]).then(function(t){if(t[0]!==t[1])tell({t:"update"})})}
      }).catch(function(){}).then(function(){return cache.put(key,copy)}).then(function(){return res})}
    return res}).catch(function(){return null})}
self.addEventListener("fetch",function(e){
  var req=e.request;if(req.method!=="GET")return;
  var url=new URL(req.url);
  /* versioned spreadsheet / PDF readers: keep forever */
  if(/(^|\.)(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(url.hostname)){
    e.respondWith(caches.open(CACHE).then(function(c){return c.match(req).then(function(hit){return hit||fetch(req).then(function(r){if(r&&(r.ok||r.type==="opaque"))c.put(req,r.clone());return r})})}));return}
  if(url.origin!==self.location.origin)return;
  /* bill reader files (about 11 MB, downloaded only the first time someone scans a bill): keep forever */
  if(/\/ocr\/v\d+\//.test(url.pathname)){
    e.respondWith(caches.open(OCRC).then(function(c){return c.match(req).then(function(hit){return hit||fetch(req).then(function(r){if(r&&r.ok)c.put(req,r.clone());return r})})}));return}
  /* the home page (features) is only a front door: always fresh, and offline it falls back to the app itself */
  if(req.mode==="navigate"&&(/\/$/.test(url.pathname)||/index\.html$/.test(url.pathname))){
    e.respondWith(fetch(req).catch(function(){return caches.match(new Request(new URL("app.html",self.registration.scope).href),{ignoreSearch:true}).then(function(h){return h||new Response("Offline",{status:503,headers:{"Content-Type":"text/plain"}})})}));return}
  if(/admin\.html$|privacy\.html$|delete\.html$|get\.html$|features\.html$|sw\.js$/.test(url.pathname)||/^\/get\/?$/.test(url.pathname))return;
  if(req.mode==="navigate"&&/\.html$/.test(url.pathname)&&!/app\.html$/.test(url.pathname))return;
  var isPage=req.mode==="navigate"||/app\.html$/.test(url.pathname);
  var key=isPage?new Request(new URL("app.html",self.registration.scope).href):req;
  var exact=/\/js\/[^/]+\.js$/.test(url.pathname);
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(key,{ignoreSearch:!exact}).then(function(hit){
      var net=revalidate(req.mode==="navigate"?key:req,c,key,isPage);
      if(hit)return hit;
      return net.then(function(r){return r||new Response("Offline",{status:503,headers:{"Content-Type":"text/plain"}})})})}))});
