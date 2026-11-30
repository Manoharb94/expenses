/* Gharwise on-phone: look and feel. Line icons for categories, legend, list rows, empty states.
   Everything uses the app's colour variables, so light and dark both work. */
(function(){
var G={
cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/>',
bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
food:'<path d="M3 2v7a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V2M6 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7"/>',
bus:'<path d="M8 6v6M16 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
fuel:'<path d="M3 22h12M4 9h10M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2 2 2 0 0 0 2-2V9.8a2 2 0 0 0-.6-1.4L18 5"/>',
zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
pill:'<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z"/><path d="m8.5 8.5 7 7"/>',
spark:'<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/><path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z"/>',
film:'<rect x="2" y="2" width="20" height="20" rx="2.2"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/>',
repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
grad:'<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
bank:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2 3 7h18z"/>',
book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
brief:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
tag:'<path d="M12 2H2v10l9.3 9.3a1 1 0 0 0 1.4 0l8.6-8.6a1 1 0 0 0 0-1.4z"/><circle cx="7" cy="7" r="1.2"/>',
swap:'<path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/>',
wallet:'<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
ban:'<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
trend:'<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
paw:'<circle cx="5" cy="11" r="1.8"/><circle cx="9" cy="6" r="1.8"/><circle cx="15" cy="6" r="1.8"/><circle cx="19" cy="11" r="1.8"/><path d="M12 11c-3 0-5 3-5 5.5 0 1.6 1.2 2.5 2.7 2.5 1 0 1.7-.5 2.3-.5s1.3.5 2.3.5c1.5 0 2.7-.9 2.7-2.5C17 14 15 11 12 11z"/>',
music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
phone:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.4 1-3 0 1.4 1 2.5 2.5 2.5z"/>',
heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
warn:'<path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3z"/><path d="M12 9v4M12 17h.01"/>',
build:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
back:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
glass:'<path d="M8 22h8M12 11v11M20 3H4l1 7a7 7 0 0 0 14 0z"/>',
laptop:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
phones:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1.2 1.2C7.8 18.6 7 20.2 7 22M14 14.7V17c0 .6.5 1 1.2 1.2 1 .4 1.8 2 1.8 3.8M18 2H6v7a6 6 0 0 0 12 0z"/>',
chart:'<path d="M3 3v18h18"/><path d="M7 16V9M12 16V5M17 16v-4"/>',
cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.3-6.8"/>',
mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
receipt:'<path d="M4 2v20l3-2 2.5 2 2.5-2 2.5 2 2.5-2 3 2V2l-3 2-2.5-2-2.5 2-2.5-2L7 4z"/><path d="M8 9h8M8 13h8"/>',
trash:'<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'
};
var E={cart:"🛒 🥬",bag:"🛍️ 📦",food:"🍽️ 🍳 🍗 🍕",bus:"🚌 🛵 🚕",fuel:"⛽",zap:"💡 ⚡ 💥",home:"🏠",pill:"💊",spark:"💇 🧹 🎆",film:"🎬",repeat:"🔁 🔄 🔀",plane:"✈️ 🧳",grad:"🎓",bank:"🏦",book:"📚",smile:"🧸 👶",users:"👪 👥 👨‍👩‍👧",brief:"💼",tag:"📌 🏷️",swap:"🤝",wallet:"👛 💰",card:"💳",ban:"🚫",help:"❔",trend:"📈",shield:"🛡️",paw:"🐾",music:"🎵",phone:"📱",target:"🎯",car:"🚗 🏍️",flame:"🔥",heart:"🙏",warn:"⚠️",build:"🏘️",back:"↩️",glass:"🍺",laptop:"💻",phones:"🔊",grid:"🧩",trophy:"🏆",chart:"📊",cal:"📅",leaf:"🌿",mic:"🎤",user:"👤",info:"ℹ️",plus:"➕",upload:"📤",receipt:"🧾",zap2:"💥",wallet2:"💰"};
var EMO={};Object.keys(E).forEach(function(k){E[k].split(" ").forEach(function(e){EMO[e.replace(/️/g,"")]=k})});
function hue(c){var h=0;String(c).toLowerCase().split("").forEach(function(ch){h=(h*31+ch.charCodeAt(0))%360});return h}
function svg(k,c,cls){return '<svg class="'+(cls||"gi")+'" viewBox="0 0 24 24" aria-hidden="true"'+(c!=null?' style="--h:'+(typeof c==="number"?c:hue(c))+'"':'')+'>'+G[k]+'</svg>'}
window.gwEmo=function(e,c){var k=EMO[String(e).replace(/️/g,"")];return k?svg(k,c==null?e:c):e};
window.gwE=function(e){return window.gwEmo(e,262)};
try{var _sx=sxHead;sxHead=function(ic,t,sub){return _sx(String(ic).indexOf("<")<0?window.gwE(ic):ic,t,sub)}}catch(e){}
window.gwIcon=function(k){return svg(k,null,"gi gid")};
window.gwEI=function(k){return svg(k,null,"gi gie")};
try{var _ci0=ci;ci=function(c){var r=_ci0(c);if(typeof r!=="string"||r.indexOf("<")>=0||r.length>8)return r;return window.gwEmo(r,c)}}catch(e){}

var arrow='url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%238a8a85\' stroke-width=\'2.2\' stroke-linecap=\'round\'%3E%3Ccircle cx=\'11\' cy=\'11\' r=\'7\'/%3E%3Cpath d=\'m20 20-3.5-3.5\'/%3E%3C/svg%3E")';
var css=[
/* line icons */
'.gi{width:1.2em;height:1.2em;vertical-align:-.22em;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;stroke:hsl(var(--h,258),55%,36%)}',
'.ico .gi,.cgrid i .gi,.dn-i .gi,.qgrid .gi{width:56%;height:56%;vertical-align:0}',
'.cgrid i .gi{width:48%;height:48%}','.sxh .t .gi{width:26px;height:26px}','.ins .ic .e{font-size:0}.ins .ic .e .gi{width:22px;height:22px}',
'.gi.gie{width:42px;height:42px;stroke:var(--mute);stroke-width:1.5;opacity:.7;display:block;margin:0 auto 8px}',
'@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .gi{stroke:hsl(var(--h,258),78%,74%)}}',
':root[data-theme=dark] .gi{stroke:hsl(var(--h,258),78%,74%)}',
'.empty .ei{font-size:0;opacity:1;margin-bottom:4px}.empty .ei .gi.gie{margin-bottom:6px}',
/* analytics: donut legend */
'.dn-leg{display:flex;flex-direction:column;gap:2px;margin-top:4px}',
'.dn-l{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;color:var(--ink);font:inherit;text-align:left;padding:9px 4px;border-radius:14px;cursor:pointer;transition:opacity .15s,background .15s}',
'.dn-l:active{background:var(--chip)}',
'.dn-l .ico{margin:0;width:38px;height:38px}',
'.dn-l .dl-m{flex:1;min-width:0}.dn-l .dl-m b{display:block;font-weight:600;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.dn-l .dl-b{display:block;height:5px;border-radius:3px;background:var(--chip);margin-top:6px;overflow:hidden}.dn-l .dl-b u{display:block;height:100%;border-radius:3px;text-decoration:none;transform-origin:left;animation:gwfill .8s cubic-bezier(.2,.8,.2,1) both}',
'.dn-l .dl-v{text-align:right;flex:none}.dn-l .dl-v b{display:block;font-size:15px;font-weight:700}.dn-l .dl-v small{color:var(--mute);font-size:12.5px;font-weight:600}',
/* chips: one scrolling row */
'.sxc{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin-left:-16px;margin-right:-16px;padding:0 16px 2px}',
'.sxc::-webkit-scrollbar{display:none}.sxc button{flex:none;white-space:nowrap;padding:9px 15px!important}',
/* hero (home + budget) */
'.hero2.bgl{cursor:pointer}.hero2 .hb{font-variant-numeric:tabular-nums}',
'.hbar i{transform-origin:left;animation:gwfill .9s cubic-bezier(.2,.8,.2,1) both}.bar i{transform-origin:left;animation:gwfill .8s cubic-bezier(.2,.8,.2,1) both}',
'@keyframes gwfill{from{transform:scaleX(0)}to{transform:scaleX(1)}}',
'@media (prefers-reduced-motion:reduce){.hbar i,.bar i,.dn-l .dl-b u{animation:none}}',
/* list header: menu, month pill, export */
'.lhm{gap:6px;padding:0 2px 8px}.lhm>button{flex:none}',
'.lhp{flex:1;display:flex;align-items:center;justify-content:center;gap:4px;background:var(--chip);border-radius:22px;padding:2px;min-width:0}',
'.lhp b{flex:1;text-align:center;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink)}',
'.lhp button{border:0;background:none;color:var(--ink);width:36px;height:36px;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;flex:none}.lhp button svg{width:20px;height:20px}.lhp button:disabled{opacity:.3}',
/* search boxes: icon inside, no emoji */
'#lq,#bq{padding-left:42px!important;background-image:'+arrow+';background-repeat:no-repeat;background-position:14px center;background-size:18px}',
/* list rows: name, then category, amount alone on the right */
'.txm span.mute{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}',
'.warnt{color:var(--out);font-weight:600}',
'.lt .m span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}.lt .m{min-width:0}',
/* budget inputs */
'.rsw{display:flex;align-items:center;gap:4px;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:0 12px;width:136px;flex:none}',
'.rsw em{font-style:normal;color:var(--mute);font-weight:600}.rsw input{border:0!important;background:none!important;margin:0!important;padding:11px 0!important;width:100%;text-align:right;font-weight:600;box-shadow:none!important}',
/* profile avatar: one clean ring */
'.pring{background:var(--card)!important;box-shadow:0 0 0 2px var(--acc);padding:3px!important}',
'.pring .gav{color:#fff!important;background:linear-gradient(145deg,var(--hero1),var(--hero2))!important}',
/* forecast */
'.hero2.fc .hb{font-size:38px}.hero2.fc .hk{opacity:.9;margin-top:-4px;margin-bottom:6px}',
'.fcs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.fcs>div{background:rgba(255,255,255,.16);border-radius:16px;padding:11px 13px}.fcs small{display:block;opacity:.85;font-size:12.5px}.fcs b{display:block;font-size:19px;margin-top:2px;letter-spacing:-.3px}.fcs b.fcg{color:#b8f5cf}.fcs b.fcw2{color:#ffc9c0}',
'.fch{font-size:17px;margin:0 0 2px;letter-spacing:-.2px}.fcsub{color:var(--mute);font-size:13px;margin:0 0 10px}',
'.fcst{display:flex;height:14px;border-radius:8px;overflow:hidden;background:var(--chip);margin:12px 0 12px;gap:2px}.fcst i{display:block;height:100%}',
'.fcl{display:flex;flex-direction:column;gap:8px;font-size:14.5px}.fcl>div{display:flex;justify-content:space-between;align-items:center}.fcl.fcrow{flex-direction:row;gap:20px;margin-top:12px}.fcl.fcrow>div{justify-content:flex-start}.fcl .d{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:8px}',
'.fcr{display:flex;align-items:center;gap:12px;padding:9px 0;border-top:1px solid var(--line)}.fcr:first-of-type{border-top:0}.fcr .ico{margin:0;width:38px;height:38px}',
'.fcm{flex:1;min-width:0}.fcm b{display:block;font-weight:600;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fcm small{display:block;color:var(--mute);font-size:12.5px;margin-top:1px}',
'.fcb2{display:block;height:5px;border-radius:3px;background:var(--chip);margin-top:6px;overflow:hidden}.fcb2 u{display:block;height:100%;border-radius:3px;background:var(--acc);text-decoration:none;transform-origin:left;animation:gwfill .8s cubic-bezier(.2,.8,.2,1) both}',
'.fca{flex:none;font-size:15px}.fcmore{color:var(--mute);font-size:13px;padding-top:10px;border-top:1px solid var(--line);margin-top:2px}',
'.fcw{display:flex;gap:12px;background:color-mix(in srgb,#f59e0b 14%,var(--card));border:1px solid color-mix(in srgb,#f59e0b 40%,var(--line));border-radius:18px;padding:14px;margin:0 0 12px}.fcw .fcwi{flex:none;width:38px;height:38px;border-radius:12px;background:color-mix(in srgb,#f59e0b 22%,transparent);display:flex;align-items:center;justify-content:center}.fcw p{margin:2px 0 8px;font-size:13.5px;color:var(--mute);line-height:1.4}.fcw .obtn{margin:0;padding:9px 14px}',
'.fcw3{background:color-mix(in srgb,var(--acc) 10%,var(--card));border-color:color-mix(in srgb,var(--acc) 30%,var(--line))}.fcw3 .fcwi{background:color-mix(in srgb,var(--acc) 18%,transparent)}',
'.fcc{display:flex;align-items:flex-end;gap:5px;height:190px;padding-top:6px}.fcol{flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}',
'.fcol em{font-style:normal;font-size:10px;color:var(--mute);margin-bottom:3px;white-space:nowrap}.fcol.hi em{color:var(--ink);font-weight:700}',
'.fcbar{width:100%;max-width:26px;display:flex;flex-direction:column;border-radius:7px;overflow:hidden;transform-origin:bottom;animation:gwgrow .8s cubic-bezier(.2,.8,.2,1) both}.fcbar i{display:block;width:100%}.fcol span{font-size:11.5px;color:var(--mute);margin-top:6px;font-weight:600}',
'@keyframes gwgrow{from{transform:scaleY(0)}to{transform:scaleY(1)}}@media (prefers-reduced-motion:reduce){.fcbar,.fcb2 u{animation:none}}',
'.fcr2{gap:14px}.fcv{text-align:right;flex:none}.fcv b{display:block;font-size:15px}.fcv small{font-size:12px;font-weight:600}',
'.fcd{margin:6px 2px 8px;color:var(--mute);font-size:13.5px}.fcd summary{cursor:pointer;font-weight:600;color:var(--ink2,var(--ink));padding:8px 0}.fcd p{margin:4px 0 8px;line-height:1.45}',
'.fcempty{text-align:center;padding:26px 16px}.fcempty .ei{font-size:0}.fcempty b{display:block;margin:2px 0 4px}',
'.gwdel{border:1px solid color-mix(in srgb,var(--out) 38%,var(--line));background:color-mix(in srgb,var(--out) 7%,var(--card))!important}.gwdel .gi.gid{width:26px;height:26px;stroke:var(--out)!important;stroke-width:2}',
/* loading */
'.sk{border-radius:10px}'
].join('\n');
var st=document.createElement("style");st.id="gwui";st.textContent=css;document.head.appendChild(st);

/* budget amounts: show 9,000 while resting, plain digits while typing */
document.addEventListener("focusin",function(e){var t=e.target;if(t&&t.matches&&t.matches("[data-bud]"))t.value=String(t.value).replace(/,/g,"")});
document.addEventListener("focusout",function(e){var t=e.target;if(t&&t.matches&&t.matches("[data-bud]")){var v=parseFloat(String(t.value).replace(/,/g,""));t.value=v>0?v.toLocaleString("en-IN"):""}});
})();

/* Styled confirm dialog: gwAsk({title,msg,ok,cancel,danger,icon,checks:[{k,label,hint}]}) -> null (cancel) or {k:bool} */
(function(){
var css='#gwask{position:fixed;inset:0;z-index:200;background:rgba(15,10,30,.45);display:flex;align-items:flex-end;justify-content:center;padding:16px 16px calc(16px + env(safe-area-inset-bottom));animation:gwaf .18s ease-out}@keyframes gwaf{from{opacity:0}to{opacity:1}}'+
'#gwask .gwa{width:100%;max-width:420px;background:var(--card);color:var(--ink);border-radius:24px;padding:22px 20px 16px;box-shadow:0 20px 60px rgba(0,0,0,.35);animation:gwau .22s ease-out}@keyframes gwau{from{transform:translateY(24px)}to{transform:none}}'+
'#gwask .gwi{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--chip);color:var(--acc);margin-bottom:12px}#gwask .gwi svg{width:24px;height:24px}#gwask.dg .gwi{background:rgba(220,38,38,.12);color:#DC2626}'+
'#gwask h3{margin:0 0 6px;font-size:19px}#gwask p{margin:0 0 14px;color:var(--mute);font-size:14.5px;line-height:1.45}'+
'#gwask label.gwc{display:flex;gap:12px;align-items:flex-start;padding:12px;border:1px solid var(--line);border-radius:14px;margin-bottom:10px;cursor:pointer}#gwask label.gwc input{width:20px;height:20px;margin:2px 0 0;flex:none;accent-color:#DC2626}#gwask label.gwc b{display:block;font-size:14.5px}#gwask label.gwc span{display:block;font-size:12.5px;color:var(--mute);margin-top:2px}'+
'#gwask .gwb{display:flex;flex-direction:column;gap:8px;margin-top:6px}#gwask .gwb button{margin:0;width:100%}#gwask.dg .gwb [data-a=ok]{background:#DC2626;border-color:#DC2626;color:#fff}#gwask .gwb button{text-transform:none;letter-spacing:0}#gwask.dg .gwi svg{stroke:#DC2626!important;color:#DC2626!important}#gwask.dg .gwi svg *{stroke:#DC2626!important}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
window.gwAsk=function(o){return new Promise(function(res){
 var old=document.getElementById("gwask");if(old)old.remove();
 var d=document.createElement("div");d.id="gwask";if(o.danger)d.className="dg";
 var ic=window.gwIcon?gwIcon(o.icon||(o.danger?"trash":"info")):"";
 d.innerHTML='<div class="gwa" role="dialog"><div class="gwi">'+ic+'</div><h3 data-notr>'+o.title+'</h3><p data-notr>'+(o.msg||"")+'</p>'+
  (o.checks||[]).map(function(c,i){return '<label class="gwc"><input type="checkbox" data-k="'+c.k+'"><div><b>'+c.label+'</b>'+(c.hint?'<span>'+c.hint+'</span>':'')+'</div></label>'}).join("")+
  '<div class="gwb"><button class="btn" data-a="ok">'+(o.ok||"OK")+'</button><button class="btn ghost" data-a="no">'+(o.cancel||"Cancel")+'</button></div></div>';
 var done=function(v){d.remove();res(v)};
 d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-a]");
  if(a){if(a.getAttribute("data-a")==="no")return done(null);var r={};d.querySelectorAll("input[data-k]").forEach(function(i){r[i.getAttribute("data-k")]=i.checked});return done(r)}
  if(e.target===d)done(null)});
 document.body.appendChild(d)})};
})();

/* Loading screens: show grey placeholder shapes (not a blank or ₹0 page) until the first data load finishes */
(function(){
function skR(n){var h='';for(var i=0;i<n;i++)h+='<div style="display:flex;align-items:center;gap:12px;padding:11px 0"><div class="sk" style="width:42px;height:42px;border-radius:50%;flex:none"></div><div style="flex:1"><div class="sk" style="height:13px;width:'+(48+(i*17)%38)+'%;border-radius:7px"></div><div class="sk" style="height:10px;width:30%;margin-top:8px;border-radius:6px"></div></div><div class="sk" style="height:14px;width:56px;border-radius:7px"></div></div>';return h}
function skHome(){return topbar("Gharwise")+'<div class="dc" aria-busy="true"><div class="sk" style="width:38%;height:16px;border-radius:8px"></div><div class="sk" style="width:52%;height:40px;margin:14px 0 10px;border-radius:10px"></div><div class="sk" style="width:30%;height:12px;border-radius:6px"></div><div class="sk" style="height:128px;border-radius:18px;margin-top:16px"></div></div><div class="dc"><div class="sk" style="width:45%;height:16px;margin-bottom:8px;border-radius:8px"></div>'+skR(4)+'</div>'}
function skList(){return topbar("Payments")+'<div class="dc" aria-busy="true"><div class="sk" style="height:44px;border-radius:14px;margin-bottom:12px"></div>'+skR(8)+'</div>'}
if(typeof vDash==="function"){var _d=vDash;vDash=function(){return (!S.loaded&&!(S.txns&&S.txns.length))?skHome():_d.apply(this,arguments)}}
if(typeof vTx==="function"){var _t=vTx;vTx=function(){return (!S.loaded&&!(S.txns&&S.txns.length))?skList():_t.apply(this,arguments)}}
})();
