/* ===== Gharwise look (Dec 2026): violet header that fades into a light page, white cards, black pill buttons,
   floating white tab bar with a black circle for the open tab. Loaded last, so it restyles everything above it. ===== */
(function(){
var CSS=[
/* colours: one look only (light, violet) */
':root[data-theme][data-accent]{--bg:#f6f5fb;--card:#fff;--ink:#16141f;--mute:#76728a;--line:#ecebf3;--chip:#f2f0fa;--acc:#6a3be0;--in:#16935f;--out:#d14b3c;--hero1:#7b52f0;--hero2:#3d1690;--v1:#2a0e6b;--v2:#5b2fd6;--v3:#9a7cf3;--shadow:0 1px 2px rgba(30,20,70,.04),0 8px 24px rgba(30,20,70,.06);color-scheme:light}',
'body{background:var(--bg);position:relative;letter-spacing:-.005em}',
/* violet header band behind the top of every page; its height is measured after each render */
'body:before{content:"";position:absolute;left:0;right:0;top:0;height:var(--band,0px);pointer-events:none;z-index:0;background:radial-gradient(380px 260px at 100% 0%,rgba(205,180,255,.40),transparent 70%),radial-gradient(320px 220px at 0% 100%,rgba(255,255,255,.22),transparent 70%),linear-gradient(180deg,var(--v1) 0%,var(--v2) 48%,#8a68f0 80%,#c9b8fa 92%,var(--bg) 100%)}',
'body:after{content:"";position:fixed;left:0;right:0;top:0;height:var(--safe-area-inset-top,env(safe-area-inset-top,0px));background:var(--v1);z-index:40;pointer-events:none}',
'#app{position:relative;z-index:1}',
/* sheets drawn inside the page (Add family member) must cover the tab bar, which sits above the page */
'body:has(#app .fx-sh) nav{display:none!important}',
/* login: the screen does not scroll or bounce; only if the phone is too short (or the keyboard is up) does the content itself scroll */
'html.gwls,html.gwls body{height:100%;overflow:hidden;overscroll-behavior:none}',
'html.gwls body{position:fixed;inset:0;width:100%}',
'html.gwls #app{height:100%;overflow-y:auto;overscroll-behavior:none;-webkit-overflow-scrolling:touch}',
/* login: violet behind the whole screen, whatever path drew the login (CSS only, so it never depends on the band being measured) */
/* top bar on the violet band */
'.tb{position:relative;top:auto;background:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:#fff;margin-bottom:6px}',
'.tb b{color:#fff;font-weight:600;font-size:19px;text-align:center;letter-spacing:-.01em}',
'.tbb{border-radius:50%!important;background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.26)!important;color:#fff!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}',
'span.tbb{visibility:hidden}',
'.tbb svg,.tbb .gi{stroke:#fff!important;color:#fff}',
/* glass switch on the band (Me / Priya / Family) */
'.seg2.gwb{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.26);border-radius:99px;padding:4px}',
'.seg2.gwb button{color:rgba(255,255,255,.86);border-radius:99px}',
'.seg2.gwb button.on{background:#fff;color:var(--ink);box-shadow:0 4px 12px rgba(20,10,60,.18)}',
/* Home hero: big number on the band */
'.gwhero{display:block;width:100%;border:0;background:none;color:#fff;font:inherit;text-align:center;padding:12px 2px 0;cursor:pointer}',
'.gwhero .l{font-size:14px;opacity:.82}',
'.gwhero .n{font-size:54px;font-weight:600;letter-spacing:-.045em;line-height:1.06;margin-top:4px}',
'.gwhero .n .c{font-weight:300;opacity:.6;font-size:.58em;vertical-align:.38em;margin-right:4px;letter-spacing:0}',
'.gwchip{display:inline-flex;align-items:center;gap:6px;padding:6px 13px;border-radius:99px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.28);font-size:13px;font-weight:500;color:#fff;margin-top:10px}',
'.gwchip.dk{background:rgba(16,12,30,.78);border-color:transparent}',
'.gwbc{margin:18px 0 0;padding:14px 16px;border-radius:22px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.30);text-align:left;box-shadow:inset 0 1px 0 rgba(255,255,255,.30);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}',
'.gwbc .r{display:flex;justify-content:space-between;font-size:13px}.gwbc .r span{opacity:.8}.gwbc .r b{font-weight:600;font-size:15px}',
'.gwbc .bar{height:8px;border-radius:9px;background:rgba(255,255,255,.26);margin:10px 0;overflow:hidden}.gwbc .bar i{display:block;height:100%;border-radius:9px;background:#fff}',
'.gwbc.over .bar i{background:#ffb4ac}',
/* quick actions under the hero */
'.gwacts{display:flex;gap:10px;margin:22px 0 16px}',
'.gwacts button{flex:1;height:50px;border-radius:99px;border:1px solid var(--line);background:#fff;color:var(--ink);font:inherit;font-weight:600;font-size:15px;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 4px 14px rgba(30,20,70,.06);cursor:pointer}',
'.gwacts button.dk{background:var(--ink);color:#fff;border-color:var(--ink)}',
'.gwacts button.rd{flex:0 0 50px;padding:0}',
'.gwacts svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
/* cards */
'.card,.dc{background:var(--card);border:0!important;border-radius:24px;box-shadow:var(--shadow)}',
'.card{padding:16px}',
/* rows: calm, one-colour icons on a soft square */
'.ico{background:var(--chip)!important;border-radius:14px!important}',
'.ico .gi,.mr i.mt .gi,.cgrid i .gi{stroke:var(--ink)!important}',
'.mr i.mt{background:var(--chip)!important}',
'.lt .m b,.mr b{font-weight:600}',
'.lt b.out,.tx b.out,.txr b.out,.lt .out{color:var(--ink)}',
/* buttons: black pills */
'.btn{border-radius:99px;background:var(--ink);color:#fff;box-shadow:0 6px 16px rgba(22,20,31,.18);font-weight:600;padding:14px}',
'.btn.ghost{background:#fff;color:var(--ink);border:1px solid var(--line);box-shadow:none}',
'.btn.ghost.out,.btn.out{color:var(--out)}',
'.obtn{border-radius:99px!important}',
/* tab bar: white pill, open tab is a black circle, violet add button */
'nav{z-index:19!important;left:18px!important;right:18px!important;border-radius:99px!important;background:rgba(255,255,255,.94)!important;border:1px solid rgba(22,20,31,.06)!important;box-shadow:0 14px 40px rgba(30,20,70,.16)!important;padding:7px 8px!important;justify-content:space-around;align-items:center}',
'nav button{flex:0 0 52px!important;width:52px;height:52px;border-radius:50%!important;padding:0!important;font-size:0!important;gap:0!important;color:#9a97a8!important;display:flex;align-items:center;justify-content:center}',
'nav button svg{width:23px!important;height:23px!important}',
'nav button.on{background:var(--ink)!important;color:#fff!important}',
'nav button.navadd{flex:0 0 56px!important;width:56px!important;height:56px!important;margin:-22px 0 0!important;font-size:30px!important;background:linear-gradient(160deg,var(--v2),var(--v1))!important;color:#fff!important;box-shadow:0 10px 24px rgba(60,20,160,.35)!important}',
/* page header on the band for pages without a hero */
'.tb+.msec,.tb+.note{color:rgba(255,255,255,.88)!important}',
'#app .btn:not(.ghost),#sheet .btn:not(.ghost){background:var(--ink)!important;color:#fff!important;border-radius:99px!important;box-shadow:0 6px 16px rgba(22,20,31,.18)!important}',
'#app .btn.ghost,#sheet .btn.ghost{border-radius:99px!important}',
'.trk>i,.sxh .t{background:var(--chip)!important}',
'.gwli{width:1em;height:1em;fill:none;stroke:var(--ink);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;vertical-align:-.14em}',
'.tbb .gwli,.gwhero .gwli{stroke:#fff}',
/* List: month switch, tabs and total on the band */
'.lh{position:relative!important;top:auto!important;background:none!important;border:0!important;color:#fff!important;margin:-16px -16px 6px!important}',
'.lhm>button{width:42px!important;height:42px!important;border-radius:50%!important;background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.26)!important;color:#fff!important}',
'.lhm>button svg{stroke:#fff}',
'.lhp{background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.26)}.lhp b,.lhp button{color:#fff!important}',
'.lht{margin:8px 16px 0!important;padding:4px;border-radius:99px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.26)}',
'.lht button{color:rgba(255,255,255,.85)!important;border:0!important;border-radius:99px!important;padding:10px 0!important;font-weight:600!important}',
'.lht button.on{background:#fff!important;color:var(--ink)!important}',
'.ltot.big.gwhd{color:#fff;text-align:center;margin:18px 0 26px!important}',
'.ltot.big.gwhd b{color:#fff!important;font-size:46px!important;font-weight:600!important;letter-spacing:-.04em}',
'.ltot.big.gwhd small{color:rgba(255,255,255,.8)!important;display:block}',
/* the first purple card of a page sits on the band as its header */
'.hero2.gwtop{background:none!important;box-shadow:none!important;border:0!important;text-align:center;padding:6px 2px 2px!important;margin:4px 0 0!important}',
'.hero2.gwtop .hp{justify-content:center;gap:8px;flex-wrap:wrap}',
'.hero2.gwtop .hp span{opacity:.85}',
'.hero2.gwtop .hp em{background:rgba(255,255,255,.16)!important;border:1px solid rgba(255,255,255,.28)}',
'.hero2.gwtop small{display:block;margin-top:10px}',
'.hero2.gwtop .hb{font-size:50px!important;font-weight:600!important;letter-spacing:-.045em;line-height:1.08}',
'.hero2.gwtop .hbar{background:rgba(255,255,255,.26)!important;margin:14px 6px 10px!important}',
'.hero2.gwtop .hk{opacity:.9}',
'.gwob.seg2,.tb+.seg2{background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.26);border-radius:99px!important;padding:4px!important}',
'.gwob.seg2 button,.tb+.seg2 button{color:rgba(255,255,255,.86)!important;border-radius:99px!important}',
'.gwob.seg2 button.on,.tb+.seg2 button.on{background:#fff!important;color:var(--ink)!important;box-shadow:0 4px 12px rgba(20,10,60,.18)}',
'.gwob.sxc button{background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.26)!important;color:#fff!important}',
'.gwob.sxc button.on{background:#fff!important;color:var(--ink)!important;border-color:#fff!important}',
/* budget ring */
'.gwring{position:relative;width:216px;height:216px;margin:8px auto 4px}',
'.gwring svg{width:216px;height:216px;display:block}',
'.gwring .c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}',
'.gwring .c small{margin:0!important;opacity:.8;font-size:13px}',
'.gwring .c b{font-size:34px;font-weight:600;letter-spacing:-.04em;margin-top:2px}',
'#gwask:not(.dg) .gwb [data-a=ok]{background:var(--ink)!important;color:#fff!important;border-color:var(--ink)!important;box-shadow:0 6px 16px rgba(22,20,31,.18)!important}',
'#gwask .gwb button{border-radius:99px!important}',
/* money colours: totals are black, green only on income rows (with +), red only for warnings */
'#app .in,#sheet .in{color:var(--ink)!important}',
'#app .tx b.in,#app .lt b.in,#sheet .tx b.in,#sheet .lt b.in,#app span.in,#sheet span.in{color:var(--in)!important}',
'.gwtop .in,.gwtop .fcg,.fcc .fcg,.gwob .fcg{color:#fff!important}',
'.fcg{color:inherit!important}',
/* bottom sheets */
'.sheet .sx{border-radius:28px 28px 0 0}',
/* login: violet page, white card */
/* login: the whole page is violet, white card, black buttons */
'.gwl .hero{background:none!important;box-shadow:none!important;border-radius:0!important;margin:0!important;padding:calc(26px + env(safe-area-inset-top,0px)) 18px 22px!important}',
'.gwl .hero:before,.gwl .hero:after{display:none!important}',
'.gwl .lg{width:64px!important;height:64px!important;border-radius:20px!important;margin-bottom:16px!important;background:linear-gradient(160deg,var(--v2),var(--v1))!important;border:0!important;box-shadow:0 10px 24px rgba(60,20,160,.30)!important}',
'.gwl .hero h1{font-size:15px!important;font-weight:700!important;letter-spacing:0!important;color:var(--v2)!important;opacity:1!important}',
'.gwl .hero p{font-size:20px!important;font-weight:700!important;color:var(--ink)!important;letter-spacing:-.02em;line-height:1.2;margin-top:6px!important}',
'.gwl:has(#lphone) .hero{padding-top:calc(54px + env(safe-area-inset-top,0px))!important;padding-bottom:34px!important}',
'.gwl:has(#lphone) .hero p{font-size:36px!important;line-height:1.08;letter-spacing:-.04em;padding:0 6px}',
'.gwl .lc{margin:0 2px!important;border-radius:28px!important;border:1px solid var(--line)!important;box-shadow:0 14px 40px rgba(40,20,100,.14)!important}',
'.gwl .lc .gwic{display:none!important}',
'.gwl .lc .btn{border-radius:99px!important;background:var(--ink)!important;color:#fff!important;font-weight:600!important;box-shadow:0 8px 20px rgba(22,20,31,.22)!important}',
'.gwl .lc .btn.ghost{background:#fff!important;color:var(--ink)!important;border:1px solid var(--line)!important;box-shadow:none!important}',
'.gwl .stp .bar i.on{background:var(--v2)!important}',
'.gwl .feat{margin:18px 2px 0!important}',
'.gwl .feat div{background:#fff!important;border:1px solid var(--line)!important;color:var(--ink)!important;font-weight:600!important;box-shadow:0 6px 18px rgba(40,20,100,.08)!important}',
'.gwl .feat svg{width:22px;height:22px;margin:0 auto 6px;display:block;fill:none;stroke:var(--v2);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
'.gwl .prv i{background:var(--chip)!important}',
'.gwl .prv i svg{width:19px;height:19px;fill:none;stroke:var(--ink);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
/* login: fills the screen exactly, parts spaced evenly, nothing cut off at the bottom */
'html.gwls #app{position:absolute;top:0;bottom:0;left:0;right:0;height:auto;margin:0 auto;max-width:560px}',
'html.gwls .gwl{min-height:100%;display:flex;flex-direction:column;justify-content:space-evenly;padding-bottom:calc(14px + env(safe-area-inset-bottom,0px))}',
'html.gwls .gwl>*{flex:none}',
'html.gwls .gwl .hero{padding-top:calc(18px + env(safe-area-inset-top,0px))!important;padding-bottom:18px!important}',
'.gwl:has(#lphone) .hero{padding-top:calc(18px + env(safe-area-inset-top,0px))!important;padding-bottom:6px!important}',
'.gwl:has(#lphone) .hero p{font-size:32px!important}',
'.gwl .feat{margin:0 2px!important;display:grid!important;grid-template-columns:repeat(3,1fr);gap:10px}',
'.gwl .feat div{padding:14px 6px 13px!important;font-size:13px!important;border-radius:20px!important}',
'.gwl .feat small{display:block;font-size:11px;font-weight:500;color:var(--mute);margin-top:3px}',
/* code screen: six boxes */
'.gwl .otpw{position:relative;height:58px;margin:0 0 14px}',
'.gwl .otpw #lotp{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;border:0;background:transparent;opacity:.015;color:transparent;caret-color:transparent;font-size:16px;letter-spacing:0;z-index:2}',
'.gwl .otpb{display:flex;gap:8px;justify-content:center;height:58px}',
'.gwl .otpb i{flex:1;max-width:50px;height:58px;border-radius:14px;border:1.5px solid var(--line);background:#fafafe;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:24px;font-weight:800;color:var(--v1);transition:border-color .15s,background .15s}',
'.gwl .otpb i.f{background:#f3effe;border-color:#d9cdfb}',
'.gwl .otpb i.on{border:2px solid var(--acc);background:#fff;box-shadow:0 0 0 4px rgba(106,59,224,.12)}',
'.gwl .otpb i.on:after{content:"";width:2px;height:24px;border-radius:1px;background:var(--acc);animation:gwcar 1s steps(1) infinite}',
'@keyframes gwcar{50%{opacity:0}}',
'.gwl .otpw.busy .otpb i{animation:gwpls .8s ease-in-out infinite alternate}',
'@keyframes gwpls{to{opacity:.5;transform:translateY(-2px)}}',
'.gwl .otpw.bad .otpb i{border-color:#ef7d6d;background:#fff1ef;color:#b23a2c}',
'.gwl .otpw.bad .otpb{animation:gwshk .45s}',
'@keyframes gwshk{20%{transform:translateX(-9px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(4px)}}',
'.gwl .otpw.win .otpb i{transition:none;animation:none}',
'.gwl .otpb i.ok{background:var(--in);border-color:var(--in);border-radius:50%;box-shadow:0 8px 22px rgba(22,147,95,.35)}',
'.gwl .otpok{position:absolute;left:50%;top:50%;border-radius:50%;border:2px solid var(--in);transform:translate(-50%,-50%);pointer-events:none;opacity:0}',
'.gwl .otpr{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13.5px;color:var(--mute)}',
'.gwl .otpr b{color:var(--acc);font-weight:600}.gwl .otpr a{color:var(--acc);font-weight:600;text-decoration:none;cursor:pointer}',
'.gwl .otip{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:20px;padding:14px 16px;margin:0 2px;box-shadow:0 6px 18px rgba(40,20,100,.08)}',
'.gwl .otip svg{width:26px;height:26px;flex:none;fill:none;stroke:var(--v2);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
'.gwl .otip b{display:block;font-size:14px}.gwl .otip small{display:block;font-size:12.5px;color:var(--mute);line-height:1.35}',
/* motion: grow-in plays when a page opens, not when the same page updates; shorter */
'.hbar i,.bar i,.dn-l .dl-b u,.fcb2 u,.fcbar,.gwmo{animation-duration:.5s!important}',
'html.gwstill:not(.gwls) #app *{animation:none!important}',
'html.gwenter:not(.gwls) #app{animation:gwpg .16s ease-out}',
'@keyframes gwpg{from{opacity:.35}to{opacity:1}}',
/* pop-up sheets: soft blurred backdrop, spring slide-up, content follows in a quick cascade, grab handle */
'#sheet .sheet,#gwshg .sheet{background:rgba(22,12,52,.42)!important;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);animation:gwsbd .28s ease-out both}',
'@keyframes gwsbd{from{background:rgba(22,12,52,0);-webkit-backdrop-filter:blur(0);backdrop-filter:blur(0)}}',
'#sheet .sheet>div{position:relative;border-radius:28px 28px 0 0!important;padding-top:26px!important;box-shadow:0 -18px 50px -12px rgba(42,14,107,.35);animation:gwsup .5s cubic-bezier(.2,1.15,.32,1) both;will-change:transform}',
'#sheet .sheet>div:before{content:"";position:absolute;top:9px;left:50%;width:40px;height:5px;margin-left:-20px;border-radius:3px;background:#d9d5e6}',
'@keyframes gwsup{0%{transform:translateY(105%)}100%{transform:none}}',
'#sheet .sheet>div>*,#sheet .sheet>div>:only-child>*{animation:gwsit .38s cubic-bezier(.2,.8,.2,1) both}',
'#sheet .sheet>div>:only-child{animation:none}',
'#sheet .sheet>div>:nth-child(1),#sheet .sheet>div>:only-child>:nth-child(1){animation-delay:.06s}#sheet .sheet>div>:nth-child(2),#sheet .sheet>div>:only-child>:nth-child(2){animation-delay:.09s}#sheet .sheet>div>:nth-child(3),#sheet .sheet>div>:only-child>:nth-child(3){animation-delay:.12s}#sheet .sheet>div>:nth-child(4),#sheet .sheet>div>:only-child>:nth-child(4){animation-delay:.15s}#sheet .sheet>div>:nth-child(5),#sheet .sheet>div>:only-child>:nth-child(5){animation-delay:.18s}#sheet .sheet>div>:nth-child(n+6),#sheet .sheet>div>:only-child>:nth-child(n+6){animation-delay:.21s}',
'@keyframes gwsit{from{opacity:0;transform:translateY(14px)}}',
'#sheet .sheet.gwsdrag>div{animation:none;transition:none}',
/* closing: the panel slides away and the backdrop fades instead of vanishing */
'#gwshg{position:fixed;inset:0;z-index:21;pointer-events:none}',
'#gwshg .sheet{animation:gwsbo .26s ease-in both!important}#gwshg .sheet>div{position:relative;border-radius:28px 28px 0 0!important;padding-top:26px!important;animation:gwsdn .26s cubic-bezier(.4,0,.9,.5) both!important}',
'#gwshg .sheet>div *{animation:none!important}',
'#gwshg .sheet>div:before{content:"";position:absolute;top:9px;left:50%;width:40px;height:5px;margin-left:-20px;border-radius:3px;background:#d9d5e6}',
'@keyframes gwsbo{to{background:rgba(22,12,52,0);-webkit-backdrop-filter:blur(0);backdrop-filter:blur(0)}}@keyframes gwsdn{from{transform:translateY(var(--gwy,0))}to{transform:translateY(105%)}}',
/* the app's confirm dialogs get the same feel */
'#gwask{background:rgba(22,12,52,.42)!important;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);animation:gwsbd .28s ease-out both!important}',
'#gwask .gwa{animation:gwapop .45s cubic-bezier(.2,1.2,.3,1) both!important}@keyframes gwapop{from{opacity:0;transform:translateY(40px) scale(.94)}}',
'@media (prefers-reduced-motion:reduce){#sheet .sheet,#sheet .sheet>div,#sheet .sheet>div *,#gwask,#gwask .gwa{animation:none!important}#gwshg{display:none}}',
'.gwup{animation:gwup .45s cubic-bezier(.2,.8,.2,1) both}@keyframes gwup{from{opacity:0;transform:translateY(12px)}}',
'.gwpop{animation:gwpop .4s cubic-bezier(.2,.8,.2,1) both}@keyframes gwpop{0%{opacity:0;transform:scale(.7)}70%{transform:scale(1.04)}100%{opacity:1;transform:none}}',
'@media (prefers-reduced-motion:reduce){.gwup,.gwpop,.lna,.ggc svg circle{animation:none!important}}',
/* goals: one card per goal */
'.ggsum{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:18px;margin:0 0 12px;border-radius:24px;color:#fff;background:linear-gradient(135deg,#7b52f0,#3d1690);box-shadow:0 14px 30px -14px rgba(61,22,144,.6)}',
'.ggsum small{display:block;font-size:12.5px;opacity:.85}.ggsum small b{font-weight:700}.ggsum .hb{font-size:28px;font-weight:800;letter-spacing:-.03em;margin:2px 0 4px;color:#fff}',
'.ggpill{flex:none;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.25);padding:7px 12px;border-radius:99px;font-size:12.5px;font-weight:600}',
'.ggc{padding:14px 14px 12px!important}',
'.ggr{display:flex;gap:12px;align-items:center;cursor:pointer}',
'.ggring{position:relative;width:54px;height:54px;flex:none}.ggring>svg{transform:rotate(-90deg);display:block}.ggring span svg{width:24px;height:24px}.ggring span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:21px}',
'.ggring circle.gwmo{animation:gwring .5s cubic-bezier(.2,.8,.2,1) both}@keyframes gwring{from{stroke-dashoffset:var(--c)}}',
'.ggb{flex:1;min-width:0}',
'.gg1{display:flex;align-items:center;gap:6px}.gg1 b{font-size:15.5px;font-weight:700;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.gg1 em{margin-left:auto;font-style:normal;font-weight:800;font-size:15.5px;letter-spacing:-.02em}',
'.ggch{flex:none;font-size:10.5px;font-weight:700;padding:3px 8px;border-radius:99px}.ggch.got{background:#e9e2fd;color:#5b2fd6}.ggch.gdn{background:#d4f1e3;color:#0f7a4c}.ggch.gbh{background:#fde9b8;color:#8a5f00}.ggch.gov{background:#fbd5cf;color:#b23a2c}.ggch.gsv{background:var(--chip);color:var(--mute)}',
'.gg2{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--mute);margin-top:3px}.gg2 b{color:var(--ink);font-weight:600}',
'.ggm{display:flex;gap:3px;margin-top:9px}.ggm i{flex:1;height:6px;border-radius:3px;background:var(--chip)}.ggm i.p{background:#3cc488}.ggm i.h{background:#f1b938}.ggm i.x{background:#ef7d6d}',
'.gg3{display:flex;justify-content:space-between;font-size:10.5px;color:var(--mute);margin-top:4px}.gg3 b{color:var(--ink)}',
'.ggd{margin-top:10px;padding-top:6px;border-top:1px solid var(--line)}',
'.catnew{display:grid;grid-template-columns:1fr auto auto;gap:6px;align-items:center;margin:-2px 0 10px}.catnew input{margin:0!important}.catnew .btn{margin:0!important;width:auto!important;padding:0 14px!important;height:46px!important}.catnew .note{grid-column:1/-1}',
'.glsec .ggc{box-shadow:none!important;border:1px solid var(--line)!important;margin:0 0 9px!important;border-radius:20px!important}',
'.glsec .swp{margin:0}.glsec .ggsum{margin:4px 0 10px;padding:15px 16px;border-radius:20px}.glsec .ggsum .hb{font-size:24px}',
'.glsec>h1{display:none}.glsec .ggnew{margin:4px 0 0}',

'.fcg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px}.fcg div{border:1px solid var(--line);border-radius:16px;padding:10px 11px}.fcg small{display:block;font-size:11px;color:var(--mute)}.fcg b{font-size:15px;letter-spacing:-.01em}.fcg b.fct{color:var(--acc)}',
'.fcbr{display:flex;align-items:flex-end;gap:10px;height:86px;margin:14px 4px 0}.fcbr div{flex:1;text-align:center;font-size:11px;color:var(--mute)}.fcbr i{display:block;border-radius:9px 9px 4px 4px;background:var(--chip);margin-bottom:5px;transform-origin:bottom;animation:gwbar .5s cubic-bezier(.2,.8,.2,1) both}.fcbr div.n i{background:linear-gradient(180deg,#9a7cf3,#6a3be0)}.fcbr div.n{color:var(--acc);font-weight:700}',
'@keyframes gwbar{from{transform:scaleY(.05)}}',
'.lnk2{display:block;width:100%;margin-top:12px;border:0;background:none;color:var(--acc);font:inherit;font-weight:700;font-size:14.5px;padding:8px;cursor:pointer}',
'.g2b{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.g2b .btn{margin:0!important;height:44px!important;font-size:14px!important;padding:0 10px!important}',
'.glsec .lnd{cursor:default}.glsec .lntabs{margin-top:2px}',
'.ggnew{display:block;width:100%;margin:0 0 12px;padding:14px;border:1.5px dashed var(--v3);border-radius:20px;background:#fff;color:var(--acc);font:inherit;font-size:15px;font-weight:700;cursor:pointer}',
'.ggideas{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 6px}.ggideas button{border:1px solid var(--line);background:#fff;border-radius:99px;padding:7px 11px;font:inherit;font-size:13px;color:var(--ink);cursor:pointer}.ggideas button.on{border-color:var(--acc);background:#f3effe;color:var(--acc);font-weight:600}',
'.gglb{display:block;margin:10px 0 4px;font-size:13px;font-weight:600}.gglb .mute{font-weight:400}',
'input.ggdate{display:block;width:100%!important;max-width:100%;min-width:0;box-sizing:border-box;-webkit-appearance:none;appearance:none;min-height:48px;text-align:left}',
'input.ggdate::-webkit-date-and-time-value{text-align:left}',
'.ggadd{margin-top:10px!important;height:auto!important;min-height:0!important;padding:7px 14px!important;font-size:13px!important;width:auto!important}',
/* loans: repaid donut, EMI cards, month grid */
'.lntabs{display:flex;gap:4px;background:var(--chip);border-radius:14px;padding:4px;margin:10px 0 4px;overflow-x:auto}.lntabs button{flex:1;white-space:nowrap;border:0;background:none;font:inherit;font-size:13px;font-weight:600;color:var(--mute);padding:8px 10px;border-radius:11px}.lntabs button.on{background:#fff;color:var(--acc);box-shadow:0 1px 3px rgba(42,14,107,.12)}',
'.lnd{display:flex;gap:14px;align-items:center;margin-top:12px;cursor:pointer}',
'.lndn{position:relative;width:128px;height:128px;flex:none}.lndn>svg{transform:rotate(-90deg);display:block}.lndn>div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.lndn>div b{font-size:25px;font-weight:800;letter-spacing:-.04em;color:var(--v1)}.lndn>div small{font-size:11px;color:var(--mute)}',
'.lna{animation:gwarc .5s cubic-bezier(.2,.8,.2,1) both}@keyframes gwarc{from{stroke-dasharray:0 400}}',
'.lnl{flex:1;min-width:0;display:flex;flex-direction:column;gap:7px}.lnl small{font-size:11.5px;color:var(--mute)}.lnl .lnbig{font-size:20px;font-weight:800;letter-spacing:-.03em;margin:-6px 0 2px}',
'.lnl div{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--mute)}.lnl div i{width:9px;height:9px;border-radius:3px;flex:none}.lnl div em{margin-left:auto;font-style:normal;font-weight:700;color:var(--ink)}',
'.lnk{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}.lnk div{border:1px solid var(--line);border-radius:16px;padding:9px 11px}.lnk small{display:block;font-size:11px;color:var(--mute)}.lnk b{font-size:15px;letter-spacing:-.01em}',
'.lnyr{display:flex;justify-content:space-between;align-items:center;margin:16px 0 10px}.lnyr b{font-size:15px}.lnyr select,.lnyr span{width:auto!important;margin:0!important;border:0!important;background:var(--chip)!important;color:var(--acc)!important;font-weight:600;font-size:13px;padding:6px 12px!important;border-radius:99px!important;height:auto!important}',
'.lncard{padding:16px!important;margin-top:12px}.lnopen{border:0;background:var(--chip);color:var(--acc);font:inherit;font-size:13px;font-weight:600;padding:7px 12px;border-radius:99px;cursor:pointer}',
'.lngrid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}',
'.lnt{height:68px;border-radius:15px;padding:8px 9px;display:flex;flex-direction:column;justify-content:space-between;border:1px solid var(--line);background:#fff}',
'.lnt span{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:600;color:var(--mute)}.lnt span i{width:17px;height:17px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:10px;font-weight:800}',
'.lnt b{font-size:17px;font-weight:800;letter-spacing:-.03em}',
'.lnt.p{background:#d4f1e3;border-color:transparent}.lnt.p span,.lnt.p b,.lnt.p i{color:#0f7a4c}',
'.lnt.h{background:#fde9b8;border-color:transparent}.lnt.h span,.lnt.h b,.lnt.h i{color:#8a5f00}',
'.lnt.x{background:#fbd5cf;border-color:transparent}.lnt.x span,.lnt.x b,.lnt.x i{color:#b23a2c}.lnt.x b{font-size:13px}',
'.lnt.d{border:1.5px dashed var(--v3)}.lnt.d b{font-size:12.5px;color:var(--acc)}',
'.lnt.fu b{color:#c9c6d6;font-size:14px}',
'.lntot{display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding:12px 14px;border:1px solid var(--line);border-radius:16px}.lntot small{display:block;font-size:12px;color:var(--mute)}.lntot b{font-size:21px;font-weight:800;letter-spacing:-.03em;color:var(--v1)}.lntot b.lnok{font-size:17px;color:#0f7a4c}'
].join("\n");
var st=document.createElement("style");st.id="gwlook";st.textContent=CSS;document.head.appendChild(st);

var SV='<svg viewBox="0 0 24 24">';
var AI={plus:SV+'<path d="M12 5v14M5 12h14"/></svg>',scan:SV+'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10"/></svg>',
 split:SV+'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c.5-3 2.6-5 5-5s4.5 2 5 5M14 15.5c.8-.9 1.8-1.4 3-1.4 2 0 3.6 1.5 4 4"/></svg>',
 cal:SV+'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'};
function bigMoney(n){return '<span class="c">₹</span>'+Math.round(n).toLocaleString("en-IN")}

/* Home hero: what is left of the budget, or what was spent when there is no budget */
if(typeof budgetLine==="function"){budgetLine=function(){
  if(!S.loaded)return "";
  var bm={};(S.budgets||[]).forEach(function(b){bm[b.category]=Number(b.amount)});
  var sp=spentThisMonth(),tb=0,ts=0;Object.keys(bm).forEach(function(c){if(bm[c]>0){tb+=bm[c];ts+=sp[c]||0}});
  var mon=new Date().toLocaleString("en-IN",{month:"long"});
  /* Me or a family member picked: that person's own spending this month */
  var one=false;try{one=persons().length>1&&incFam()&&!!S.pf&&S.pf!=="__both"}catch(e){}
  if(one){var key=monthKey(0),pt=0,pn=0;(S.txns||[]).forEach(function(t){if(t.type==="out"&&isCount(t)&&t.person===S.pf&&pkey(t.txn_date)===key){pt+=Number(t.amount)||0;pn++}});
    return '<!--gwh--><button class="gwhero" data-go="list"><div class="l">'+(S.pf===S.name?'You spent in ':esc(S.pf)+' spent in ')+mon+'</div><div class="n">'+bigMoney(pt)+'</div><span class="gwchip">'+(pn?pn+' payment'+(pn>1?'s':'')+' ›':'No payments yet')+'</span></button><!--/gwh-->'}
  if(!tb){var tot=0;Object.keys(sp).forEach(function(c){tot+=sp[c]||0});
    return '<!--gwh--><button class="gwhero" data-go="plan"><div class="l">'+(function(){try{return persons().length>1&&incFam()?'Family spent in ':'Spent in '}catch(e){return 'Spent in '}})()+mon+'</div><div class="n">'+bigMoney(tot)+'</div><span class="gwchip">Set a monthly budget ›</span></button><!--/gwh-->'}
  var dl=Math.ceil((pend(0)-new Date())/864e5),over=ts>tb,pc=Math.min(100,Math.round(ts/tb*100));
  var dtxt=over?'Over budget':dl<=0?'Last day':dl===1?'1 day left':dl+' days left';
  var per=(!over&&dl>0)?' · '+money(Math.round((tb-ts)/dl))+' a day':'';
  return '<!--gwh--><button class="gwhero" data-go="plan"><div class="l">'+(over?'Over budget in '+mon:'Left to spend in '+mon)+'</div><div class="n">'+bigMoney(Math.abs(tb-ts))+'</div>'+
    '<span class="gwchip">'+AI.cal.replace('<svg ','<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" ')+dtxt+per+'</span>'+
    '<div class="gwbc'+(over?' over':'')+'"><div class="r"><span>Spent</span><span>Budget</span></div><div class="bar"><i style="width:'+pc+'%"></i></div><div class="r"><b>'+money(Math.round(ts))+'</b><b>'+money(tb)+'</b></div></div></button><!--/gwh-->'}}

/* Home: hero straight under the top bar, quick actions under it */
if(typeof vDash==="function"){var _vd=vDash;vDash=function(){var h=_vd.apply(this,arguments);
  var a=h.indexOf("<!--gwh-->"),b=h.indexOf("<!--/gwh-->");var hero="";
  if(a>=0&&b>a){hero=h.slice(a,b+11);h=h.slice(0,a)+h.slice(b+11)}
  var tb=topbar("Gharwise"),pc=typeof personChips==="function"?personChips():"";
  var head=tb+(pc?pc.replace('<div class="seg2">','<div class="seg2 gwb">'):"");
  if(h.indexOf(tb+pc)===0){var meV=true;try{meV=persons().length<2||!incFam()||(S.pf||"__both")===S.name}catch(e){}var acts=S.loaded&&meV?'<div class="gwacts"><button class="dk" data-gwa="add">'+AI.plus+'Add</button><button data-gwa="scan">'+AI.scan+'Scan bill</button></div>':'';
    h=head+hero+'<!--gwband-->'+acts+h.slice((tb+pc).length)}
  return h}}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-gwa]");if(!b)return;var a=b.getAttribute("data-gwa");
  if(a==="add"){var x=document.getElementById("addx");if(x)x.click()}
  else if(a==="scan"){if(typeof snapBill==="function")snapBill(function(d,info){addSheet(null,d,info||{})})}
});


/* login: line icons instead of emoji */
var LI={"📱":'<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>',"👨‍👩‍👧":'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c.5-3 2.6-5 5-5s4.5 2 5 5M14 15.5c.8-.9 1.8-1.4 3-1.4 2 0 3.6 1.5 4 4"/>',
 "💳":'<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h4"/>',"☎️":'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
 "🔐":'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',"🗑️":'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'};
function liSvg(e){return LI[e]?'<svg viewBox="0 0 24 24">'+LI[e]+'</svg>':e}
function liFix(app){app.querySelectorAll('.gwl .feat span,.gwl .prv i').forEach(function(x){var t=x.textContent.trim();if(LI[t]){if(x.tagName==='SPAN')x.outerHTML=liSvg(t);else x.innerHTML=liSvg(t)}})}


/* List: the month total sits on the band */
if(typeof vTx==="function"){var _vt=vTx;vTx=function(){var h=_vt.apply(this,arguments);
  var a=h.indexOf('<div class="ltot big">');if(a<0)return h;var b=h.indexOf('</div>',a)+6;var tot=h.slice(a,b).replace('class="ltot big"','class="ltot big gwhd"');h=h.slice(0,a)+h.slice(b);
  var i=h.indexOf('<input id="lq"');return i<0?h:h.slice(0,i)+tot+h.slice(i)}}

/* one-colour line icons instead of emoji, everywhere an emoji stands alone as an icon */
var P={gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
 grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',users:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c.5-3 2.6-5 5-5s4.5 2 5 5M14 15.5c.8-.9 1.8-1.4 3-1.4 2 0 3.6 1.5 4 4"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 up:'<path d="M12 15V4M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',down:'<path d="M12 4v11M7 10l5 5 5-5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
 phone:'<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
 power:'<path d="M12 3v8"/><path d="M6.3 6.6a8 8 0 1 0 11.4 0"/>',hand:'<path d="M2.5 11.5 7 7l4 2 3-2 7.5 5-4.5 4.5"/><path d="M9 14l2 2M11.5 12.5 14 15M7 16l1.5 1.5"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',warn:'<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.2v.3"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
 cash:'<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/>',card:'<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h4"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.3"/>',check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 play:'<path d="M8 5v14l11-7z"/>',test:'<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
 bagg:'<rect x="4" y="7" width="16" height="13" rx="2.5"/><path d="M9 7V4h6v3M9 11v5M15 11v5"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
 home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 sync:'<path d="M20 11a8 8 0 0 0-14-5l-2 2M4 13a8 8 0 0 0 14 5l2-2"/><path d="M4 4v4h4M20 20v-4h-4"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.3-6.5 8-6.5s7 2 8 6.5"/>',trend:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',bank:'<path d="M3 9 12 4l9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.3"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 shield:'<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6z"/>',filter:'<path d="M4 5h16l-6 7.5V19l-4 1.5v-8z"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'};
var EM={"⚙":"gear","🗂":"grid","💬":"chat","👨‍👩‍👧":"users","👥":"users","👪":"users","🎯":"target","📁":"folder","📂":"folder","📤":"up","📥":"down","📱":"phone","📲":"phone",
 "📨":"mail","✉":"mail","📧":"mail","⏻":"power","🚪":"power","🤝":"hand","🔒":"lock","🔐":"lock","🔔":"bell","📅":"cal","📆":"cal","🗓":"cal","⚠":"warn","🎤":"mic","🎙":"mic","🗣":"mic",
 "⚡":"bolt","🗑":"trash","🧾":"receipt","💵":"cash","💰":"cash","💳":"card","📊":"chart","ℹ":"info","✅":"check","▶":"play","🧪":"test","🧳":"bagg","🏷":"tag","🏠":"home","📷":"cam","📸":"cam",
 "🔄":"sync","🔁":"sync","💡":"bulb","👤":"user","📈":"trend","🏦":"bank","❓":"help","❔":"help","✏":"edit","🔍":"search","🛡":"shield","🔽":"filter","✨":"spark","🟢":"check","👆":"phone"};
function emKey(t){return String(t).replace(/️/g,"").trim()}
function liPass(){["app","sheet"].forEach(function(id){var r=document.getElementById(id);if(!r)return;
  r.querySelectorAll("i,span,div,em,b,strong,small").forEach(function(x){if(x.children.length||x.closest("[data-notr],input,textarea,select"))return;var t=x.textContent;if(!t||t.length>12)return;var k=EM[emKey(t)];if(!k)return;
    x.innerHTML='<svg class="gwli" viewBox="0 0 24 24" aria-hidden="true">'+P[k]+'</svg>'})})}
var liq=false;function liSoon(){if(liq)return;liq=true;requestAnimationFrame(function(){liq=false;try{liPass()}catch(e){}try{band()}catch(e){}})}
try{new MutationObserver(liSoon).observe(document.body,{childList:true,subtree:true})}catch(e){}


/* make the page's first purple card the header on the band; budget gets a ring */
function topHero(app){var h=app.querySelector(".hero2");if(!h||h.parentNode!==app)return null;
  var firstCard=app.querySelector(".dc,.card");if(firstCard&&(firstCard.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_FOLLOWING))return null;
  h.classList.add("gwtop");var p=h.previousElementSibling;while(p){p.classList.add("gwob");p=p.previousElementSibling}
  if(S.tab==="plan"&&!h.querySelector(".gwring")){var hb=h.querySelector(".hb"),bi=h.querySelector(".hbar i"),sm=h.querySelector("small"),hk=h.querySelector(".hk"),em=h.querySelector(".hp em");
    if(hb&&bi){var pc=Math.max(0,Math.min(100,parseFloat(bi.style.width)||0)),over=/over/i.test(sm?sm.textContent:""),R=92,C=2*Math.PI*R;
      var ring='<div class="gwring"><svg viewBox="0 0 216 216"><circle cx="108" cy="108" r="'+R+'" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="15"/><circle cx="108" cy="108" r="'+R+'" fill="none" stroke="'+(over?'#ffb4ac':'#fff')+'" stroke-width="15" stroke-linecap="round" stroke-dasharray="'+(C*pc/100)+' '+C+'" transform="rotate(-90 108 108)"/></svg><div class="c"><small>'+(sm?sm.textContent:'')+'</small><b>'+hb.textContent+'</b></div></div>';
      var chip='<span class="gwchip">'+(em?em.textContent+' · ':'')+(hk?hk.textContent.replace(/ · [A-Z][a-z]+ \d{4}$/,''):'')+'</span>';
      var top=h.querySelector(".hp");if(top)top.style.display="none";if(sm)sm.style.display="none";hb.style.display="none";bi.parentNode.style.display="none";if(hk)hk.style.display="none";
      h.insertAdjacentHTML("beforeend",ring+chip)}}
  return h}

/* phone status bar: white icons on the violet top, dark handle on the light bottom */
function bars(){try{var B=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.SystemBars;if(!B||!B.setStyle)return;
  B.setStyle({style:"DARK",bar:"StatusBar"}).catch(function(){});if(Capacitor.getPlatform&&Capacitor.getPlatform()==="android")B.setStyle({style:"LIGHT",bar:"NavigationBar"}).catch(function(){})}catch(e){}}
bars();document.addEventListener("resume",bars);document.addEventListener("visibilitychange",function(){if(!document.hidden)bars()});

/* category colours: violet-led, similar brightness, no red or green (those mean warning / money in); grey for the rest */
var PAL2=["#5B2FD6","#3E5BD8","#9B7BF2","#2F9BD8","#D9579B","#E39A2D","#6E7BEF"];
if(typeof colr==="function"){colr=function(n,i){if(typeof UNC!=="undefined"&&n===UNC)return "#c9c6d6";if(/^other/i.test(String(n||"")))return "#b3afc4";return PAL2[i%PAL2.length]}}

/* after every render: size the violet band to the page's header */
function band(){var app=document.getElementById("app");if(!app)return;var top=0;
  if(!app.querySelector(".gwl")){document.documentElement.classList.remove("gwls");delete document.documentElement.dataset.gwlTop}
  if(app.querySelector(".gwl")){liFix(app);document.documentElement.classList.remove("gwlogin");document.documentElement.classList.add("gwls");if(!document.documentElement.dataset.gwlTop){document.documentElement.dataset.gwlTop="1";try{window.scrollTo(0,0);app.scrollTop=0}catch(e){}}var lg=app.querySelector(".gwl .lg");document.documentElement.style.setProperty("--band",(lg?lg.getBoundingClientRect().bottom+window.scrollY+40:220)+"px");return}
  var th=topHero(app);var m=app.querySelector(".gwhero,.gwhd,.gwtop")||app.querySelector(".seg2.gwb")||app.querySelector(".tb");
  if(m){var r=m.getBoundingClientRect();top=r.bottom+window.scrollY+(m.classList.contains("tb")?64:m.classList.contains("gwtop")?70:m.classList.contains("gwhero")||m.classList.contains("gwhd")?40:44)}
  document.documentElement.style.setProperty("--band",top+"px")}
if(typeof render==="function"){var _r=render;render=function(){var o=_r.apply(this,arguments);try{band()}catch(e){}return o}}
window.addEventListener("resize",function(){try{band()}catch(e){}});
/* sheets: animate the close (a copy slides away) and let the grab handle swipe a sheet down */
(function(){var sh=document.getElementById("sheet");if(!sh||!window.MutationObserver)return;var red=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  new MutationObserver(function(ms){if(red)return;var gone=null;ms.forEach(function(m){[].forEach.call(m.removedNodes,function(n){if(n.nodeType===1&&n.classList.contains("sheet"))gone=n})});
    if(!gone||sh.querySelector(".sheet"))return;var g=document.getElementById("gwshg");if(!g){g=document.createElement("div");g.id="gwshg";document.body.appendChild(g)}
    var c=gone.cloneNode(true);c.classList.remove("gwsdrag");[].forEach.call(c.querySelectorAll("[id]"),function(x){x.removeAttribute("id")});var p=c.firstElementChild,y=gone.dataset.gwy;if(p&&y)p.style.setProperty("--gwy",y+"px");g.innerHTML="";g.appendChild(c);setTimeout(function(){if(c.parentNode)c.remove()},300)}).observe(sh,{childList:true});
  var st=null;
  sh.addEventListener("touchstart",function(e){var p=e.target.closest&&e.target.closest(".sheet>div");if(!p||e.target.closest("input,select,textarea"))return;var r=p.getBoundingClientRect(),t=e.touches[0];
    if(t.clientY-r.top>44&&p.scrollTop>0)return;if(t.clientY-r.top>44&&!e.target.closest(".sheet>div>:first-child,.sheet>div>:only-child>:first-child"))return;st={p:p,y0:t.clientY,dy:0}},{passive:true});
  sh.addEventListener("touchmove",function(e){if(!st)return;var dy=e.touches[0].clientY-st.y0;if(dy<0)dy=dy/4;st.dy=dy;st.p.parentNode.classList.add("gwsdrag");st.p.style.transform="translateY("+dy+"px)"},{passive:true});
  sh.addEventListener("touchend",function(){if(!st)return;var s0=st;st=null;var bd=s0.p.parentNode;if(s0.dy>110){bd.dataset.gwy=Math.round(s0.dy);sh.innerHTML="";return}
    s0.p.style.transition="transform .3s cubic-bezier(.2,1.2,.3,1)";s0.p.style.transform="";setTimeout(function(){s0.p.style.transition="";bd.classList.remove("gwsdrag")},320)});
})();
/* motion: animate when the app opens or a different page opens; a re-draw of the same page just updates */
var gwT0=Date.now(),gwKey="",gwEt=0;
if(typeof render==="function"){var _rm=render;render=function(){var k=(S.view||"")+"|"+(S.tab||"")+"|"+(S.view||!S.code||!S.name?0:1),de=document.documentElement,nw=k!==gwKey||Date.now()-gwT0<2500||S._anim;S._anim=false;
  if(nw&&k!==gwKey){S._hbOnce=false;de.classList.add("gwenter");clearTimeout(gwEt);gwEt=setTimeout(function(){de.classList.remove("gwenter")},220)}
  de.classList.toggle("gwstill",!nw);gwKey=k;return _rm.apply(this,arguments)}}
})();
