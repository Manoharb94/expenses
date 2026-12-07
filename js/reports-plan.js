function vReports(){
  var opts=[["last","Last month"],["this","This month so far"],["next","Next month (forecast)"],["year","Next 12 months (forecast)"]];
  var h='<h1>Reports</h1>'+personUI()+'<select id="rp" style="display:none">';
  opts.forEach(function(o){h+='<option value="'+o[0]+'"'+(S.rp===o[0]?" selected":"")+'>'+o[1]+'</option>'});
  h+='</select>';
  var chips=[["this","This month"],["last","Last month"],["next","Next month"],["year","Next 12 months"]];
  h+='<div class="sxc" data-for="rp" style="margin-top:6px">'+chips.map(function(c){return '<button data-v="'+c[0]+'" class="'+(S.rp===c[0]||(c[0]==="this"&&!S.rp)?'on':'')+'" data-rpchip="1">'+c[1]+'</button>'}).join('')+'</div>';
  if(S.rp==="next")return h+forecastView(1);
  if(S.rp==="year")return h+forecastView(12);
  var off=S.rp==="last"?-1:0,key=monthKey(off),items=txIn(key),Lc=items.filter(isCount);
  var label=plabel(off);
  var RX=expenseSplit(Lc,iso(pdate(off)),iso(pend(off))),spent=RX.total,rec=sum(Lc,"in");
  var pOff=off-1,pItems=txIn(monthKey(pOff)).filter(isCount),pRX=expenseSplit(pItems,iso(pdate(pOff)),iso(pend(pOff))),pSpent=pRX.total,pRec=sum(pItems,"in"),pHas=pItems.length>0,pm=pdate(pOff).toLocaleString("en-IN",{month:"short"});
  var kept=rec-spent,pct=rec>0?Math.round(kept/rec*100):0,usedPct=rec>0?Math.max(0,Math.min(100,Math.round(spent/rec*100))):100;
  var dl=function(c,p,good){if(!pHas||!p)return '';var d=Math.round(c-p);if(!d)return '';var up=d>0,ok=(up===good);return '<small class="dlt '+(ok?'dg1':'db1')+'">'+(up?'▲ ':'▼ ')+money(Math.abs(d))+' vs '+esc(pm)+'</small>'};
  h+='<div class="hero2"><div class="hp"><span>'+esc(label)+'</span>'+(off===0?'<em>So far</em>':'')+'</div><small>Total expenses</small><div class="hb">'+money(Math.round(spent))+'</div><div class="hbar"><i style="width:'+usedPct+'%"></i></div><div class="hk">'+(rec>0?(kept>=0?'You kept <b>'+pct+'%</b> · '+money(Math.round(kept))+' left over':'Spent <b>'+money(Math.round(-kept))+'</b> more than received'):'No money received yet')+'</div></div>';
  h+='<div class="grid"><div class="card"><div class="mute">Money received</div><div class="big in">'+money(Math.round(rec))+'</div>'+dl(rec,pRec,true)+'</div><div class="card"><div class="mute">Left over</div><div class="big '+(kept>=0?"in":"out")+'">'+money(Math.round(kept))+'</div>'+dl(kept,pRec-pSpent,true)+'</div></div>';
  h+=mandBlock(RX);
  h+=trfBlock(items);
  var by=RX.by,pby=expenseSplit(txIn(monthKey(off-1)).filter(isCount),iso(pdate(off-1)),iso(pend(off-1))).by;
  var ks=Object.keys(by).sort(function(a,b){return by[b]-by[a]});
  var tot=ks.reduce(function(a,k){return a+by[k]},0);
  if(tot>0)h+='<h2>Where the money goes</h2><div class="card">'+donut(by,tot,pby,off===0?"last month":"the month before")+'</div>';
  h+=loanBlocks();
  h+=catBars(off);
  h+=compareMonths();
  h+=whoSpent(Lc,RX,{X:{by:pby}});
  h+=topPayees(RX);
  return h;
}
function vPlan(){
  var h='<h1>Plan</h1>';
  if(S.planErr)h+='<div class="card out">'+esc(S.planErr)+'<div class="note">Run the setup SQL in Supabase, then reload this page.</div></div>';
  var bm={};S.budgets.forEach(function(b){bm[b.category]=Number(b.amount)});var sp=spentThisMonth(),spp=spentByPerson();
  h+='<div class="card">'+sxHead('👛','Monthly budgets','Shared with your family · this month')+'<div class="note" style="margin:0 0 10px">Everyone in the family sees these budgets.</div>';
  S.newBud=S.newBud||{};
  var bl=CATS.filter(function(c){return !NOBUDGET[c]&&(bm[c]>0||S.newBud[c]!=null)});
  if(!bl.length)h+='<div class="empty"><span class="ei">'+(window.gwEI?gwEI("wallet"):"👛")+'</span>No budgets yet<div class="note">Tap Add Budget to set a monthly limit for a category.</div></div>';
  bl.forEach(function(c){
    var a=S.newBud[c]!=null?S.newBud[c]:bm[c],s=sp[c]||0;
    h+='<div class="swp" style="margin-bottom:10px;border-radius:0"><div class="swa" data-sw="bud|'+encodeURIComponent(c)+'|'+encodeURIComponent(c)+'">Delete</div><div class="swc" data-bedit="'+esc(c)+'" data-lp="bud|'+encodeURIComponent(c)+'|'+encodeURIComponent(c)+'" style="cursor:pointer"><div class="row"><span style="display:flex;align-items:center"><span class="ico" style="background:'+tint(c)+'">'+ci(c)+'</span>'+esc(c)+'</span><span style="display:flex;align-items:center;gap:8px"><b>'+(a?money(Number(a)):'—')+'</b><span class="go" style="color:var(--acc);font-size:22px;line-height:1">›</span></span></div>';
    if(a)h+=budBar(Number(a),spp[c]||{});
    h+='</div></div>'});
  h+='<button class="btn" id="addbud" style="margin-top:12px">＋ Add Budget</button>'+'<span id="svb" style="display:none"></span><div class="note">'+(bl.length?'Tap a budget to change or delete it. ':'')+'Only payments with a category count against a budget.</div></div>';
  h+='<div class="card">'+sxHead('📌','Fixed expenses','Home loan, school fees…');
  if(S.fixed.length){var fxm=0;S.fixed.forEach(function(f){var a=Number(f.amount)||0;fxm+=f.freq==="quarterly"?a/3:f.freq==="yearly"?a/12:a});h+='<div style="background:linear-gradient(135deg,#7a4ae8,#4a22a0);border-radius:18px;padding:14px 16px;color:#fff;margin:6px 0 10px"><div style="font-size:13px;opacity:.85">Every month</div><div style="font-size:26px;font-weight:800">'+money(Math.round(fxm))+'</div><div style="font-size:12.5px;opacity:.9">'+S.fixed.length+(S.fixed.length===1?' item':' items')+'</div></div>'}
  if(!S.fixed.length)h+='<span class="mute">None added yet.</span>';
  S.fixed.forEach(function(f){h+='<div class="swp" style="margin:6px 0"><div class="swa" data-sw="fixed|'+f.id+'|'+encodeURIComponent(f.name)+'">Delete</div><div class="swc" data-fedit="'+f.id+'" style="cursor:pointer"><div class="row" style="padding:4px 0"><span style="display:flex;align-items:center;min-width:0"><span class="ico" style="background:'+tint(f.category||f.name)+'">'+ci(f.category||f.name)+'</span><span>'+esc(f.name)+'<div class="mute">'+(f.freq==="monthly"?"monthly":f.freq)+', day '+f.day+(f.category?' · '+esc(f.category):'')+(f._by?' · added by '+esc(f._by):'')+'</div></span></span><span style="display:flex;align-items:center;gap:8px"><b>'+money(f.amount)+'</b><span class="go" style="color:var(--acc);font-size:22px;line-height:1">›</span><button class="alink" data-rem="'+f.id+'" aria-label="Reminder" style="font-size:20px;line-height:1;opacity:'+(remOn(f.id)?'1':'.35')+'">'+(remOn(f.id)?'🔔':'🔕')+'</button></span></div></div></div>'});
  if(S.fixed.length)h+='<div class="note">Tap the bell on an expense to get a reminder at 8:00 am on its due day. You get one notification a day, even if several bills are due.'+(nativeApp()?'':' Reminders work only inside the Gharwise Android app.')+'</div>';
  h+='<button class="btn" id="fxopen" style="margin-top:12px">＋ Add Fixed Expense</button>'+'<div class="note">'+(S.fixed.length?'Tap an expense to change or delete it. ':'')+'Fixed items feed your forecast.</div></div>';
  return h;
}
function salaryDay(){
  var mine=S.txns.filter(function(t){return t.type==="in"&&t.txn_date&&t.person===S.name});
  var c=mine.filter(function(t){return t.category==="Salary / Income"});
  if(!c.length){var lim=iso(new Date(Date.now()-90*864e5));c=mine.filter(function(t){return isCount(t)&&t.txn_date>=lim}).sort(function(a,b){return b.amount-a.amount}).slice(0,1)}
  if(!c.length)return null;
  c.sort(function(a,b){return a.txn_date<b.txn_date?1:-1});var t=c[0];
  return {day:Number(t.txn_date.slice(8,10)),amount:t.amount,date:t.txn_date}}
function leftOver(){
  var pf=S.pf;S.pf="__both";var key=monthKey(0),Lc=S.txns.filter(function(t){return pkey(t.txn_date)===key&&isCount(t)});
  var X=expenseSplit(Lc,iso(pdate(0)),iso(pend(0))),r=sum(Lc,"in");S.pf=pf;return {rec:r,spent:X.total,left:r-X.total}}
function goalCalc(g){
  var tg=Number(g.target)||0,sv=Number(g.saved)||0,rem=Math.max(0,tg-sv),ml=0,pm=0;
  if(g.due){var n=new Date(),d=new Date(g.due+"T00:00:00");ml=Math.max(1,Math.ceil((d-n)/(30.44*864e5)));if(d<n)ml=0}
  if(rem>0)pm=ml>0?rem/ml:rem;
  var plan=goalPlan(g);
  if(g.due&&plan.N){var dd=new Date(g.due+"T00:00:00"),nn=new Date(),after=(dd.getFullYear()-nn.getFullYear())*12+dd.getMonth()-nn.getMonth(),ck=ym(nn),cur=0;
    (S.gents||[]).forEach(function(e){if(e.goal_id===g.id&&String(e.created_at||"").slice(0,7)===ck)cur+=Number(e.amount)});
    ml=cur>0?Math.max(0,after):Math.max(0,after)+1;if(dd<nn)ml=0;
    var elapsed=Math.max(0,plan.N-Math.max(0,after)),behind=plan.mt*elapsed-(sv-plan.initial);
    plan.cur=cur;plan.behind=behind}
  if(plan.mt>0&&rem>0&&ml>0)pm=plan.mt;
  return {tg:tg,sv:sv,rem:rem,ml:ml,pm:pm,mt:plan.mt,N:plan.N,initial:plan.initial,behind:plan.behind||0,cur:plan.cur||0,pct:tg>0?Math.min(100,Math.round(sv/tg*100)):0}}
function goalPlan(g){
  var tg=Number(g.target)||0,sv=Number(g.saved)||0;
  if(!g.due||!Array.isArray(S.gents))return {mt:0,N:0,initial:0};
  var sumE=0;S.gents.forEach(function(e){if(e.goal_id===g.id)sumE+=Number(e.amount)});
  var initial=Math.max(0,sv-sumE),start=new Date(g.created_at||Date.now()),N=Math.max(1,Math.ceil((new Date(g.due+"T00:00:00")-start)/(30.44*864e5)));
  return {mt:Math.max(0,(tg-initial)/N),N:N,initial:initial}}
function goalMonthly(g){
  if(S.gents===null)return '<div class="note">Run the updated goals.sql in Supabase to track savings month by month.</div>';
  var ents=S.gents.filter(function(e){return e.goal_id===g.id}),c=goalCalc(g),sumE=0;ents.forEach(function(e){sumE+=Number(e.amount)});
  var start=new Date(g.created_at||Date.now()),now=new Date(),mt=c.mt||0;
  var months=[],y=start.getFullYear(),m=start.getMonth();
  while(y<now.getFullYear()||(y===now.getFullYear()&&m<=now.getMonth())){months.push([y,m]);m++;if(m>11){m=0;y++}}
  months=months.slice(-6);
  var h='<div class="mute" style="margin-top:12px">Saved each month'+(mt>0?' (target about '+money(mt)+' a month)':'')+'</div>';
  months.forEach(function(mm){var key=mm[0]+"-"+pad(mm[1]+1),amt=0;
    ents.forEach(function(e){if(String(e.created_at||"").slice(0,7)===key)amt+=Number(e.amount)});
    var pct=mt>0?Math.round(amt/mt*100):null,label=new Date(mm[0],mm[1],1).toLocaleString("en-IN",{month:"short",year:"2-digit"});
    var w=pct===null?(amt>0?100:0):Math.min(100,pct);
    h+='<div style="margin:6px 0"><div class="row"><span>'+label+'</span><b>'+money(amt)+(pct===null?'':' · '+pct+'%')+'</b></div><div class="bar"><i style="width:'+w+'%"></i></div></div>'});
  if(!g.due)h+='<div class="note">Add a target date to a new goal to see each month as a percentage of what you need.</div>';
  return h;
}
function goalIco(n){n=String(n||"").toLowerCase();var m=[[/emergenc|rainy|safety/,"🛡️"],[/car\b|car |suv|vehicle/,"🚗"],[/bike|scooter|activa/,"🛵"],[/trip|holiday|travel|vacation|goa|tour|flight/,"🏖️"],[/school|fees|educat|college|study|tuition/,"🎓"],[/gold|jewel/,"🪙"],[/house|home|flat|plot|down ?payment/,"🏠"],[/wedding|marriage|shaadi/,"💍"],[/phone|iphone|mobile/,"📱"],[/laptop|computer|macbook/,"💻"],[/baby|child|kid/,"🍼"],[/health|medical|hospital/,"🩺"],[/diwali|festival|gift/,"🎁"],[/tv|fridge|ac\b|appliance|washing/,"📺"],[/retire|pension/,"🌴"],[/invest|sip|fund/,"📈"]];
  for(var k=0;k<m.length;k++)if(m[k][0].test(n))return m[k][1];return "🎯"}
function goalMonths(g,c){var ents=(S.gents||[]).filter(function(e){return e.goal_id===g.id}),cr=String(g.created_at||"").slice(0,7)||ym(new Date()),now=new Date(),ck=ym(now),out=[];
  for(var k=11;k>=0;k--){var d=new Date(now.getFullYear(),now.getMonth()-k,1),key=ym(d),amt=0;ents.forEach(function(e){if(String(e.created_at||"").slice(0,7)===key)amt+=Number(e.amount)});
    var mt=c.mt||0,st="",dk=g.due?String(g.due).slice(0,7):"";if(key<cr||(dk&&key>dk&&!amt))st="";else if(c.rem===0)st=amt>0?"p":"";else if(key===ck)st=amt>0?(mt>0&&amt<mt*.98?"h":"p"):"";else if(mt>0)st=amt>=mt*.98?"p":amt>0?"h":"x";else st=amt>0?"p":"";
    out.push({k:key,a:amt,s:st,l:d.toLocaleString("en-IN",{month:"short"})})}
  return out}
function goalState(g,c){if(c.rem===0)return["Done","gdn","#16935f"];if(g.due&&c.ml===0)return["Overdue","gov","#d14b3c"];if(!g.due)return["Saving","gsv","#6a3be0"];return c.behind>Math.max(1,c.mt||0)?["Behind","gbh","#d99a0b"]:["On track","got","#6a3be0"]}
function vGoals(){
  var h='<h1>Goals</h1>';S.gOpen=S.gOpen||{};
  if(S.goalErr)h+='<div class="card out">'+esc(S.goalErr)+'<div class="note">Run the Goals SQL in Supabase, then reload this page.</div></div>';
  var need=0,saved=0;S.goals.forEach(function(g){var c=goalCalc(g);need+=c.pm;saved+=c.sv});
  var lo=leftOver();
  if(S.goals.length)h+='<div class="ggsum gwup"><div><small>Saved across '+S.goals.length+' goal'+(S.goals.length>1?'s':'')+'</small><div class="hb">'+money(Math.round(saved))+'</div><small>Left over this month <b>'+(lo.left<0?'−':'')+money(Math.abs(Math.round(lo.left)))+'</b></small></div><span class="ggpill">'+money(Math.round(need))+' / month</span></div>';
  if(!S.goals.length&&!S.goalErr)h+='<div class="card mute" style="text-align:center">No goals yet. Tap New goal to start one, for example a car, a holiday or an emergency fund.</div>';
  S.goals.forEach(function(g,gi){var c=goalCalc(g),done=c.rem===0,st=goalState(g,c),C=144.5,f=c.tg>0?Math.min(1,c.sv/c.tg):0,op=!!S.gOpen[g.id],ms=goalMonths(g,c);
    h+='<div class="swp card0 gwup" style="animation-delay:'+(gi*70)+'ms"><div class="swa" data-sw="goal|'+g.id+'|'+encodeURIComponent(g.name)+'">Delete</div><div class="swc"><div class="card ggc'+(op?' op':'')+'"><div class="ggr" data-gtog="'+g.id+'" role="button" aria-expanded="'+op+'">';
    h+='<div class="ggring"><svg width="54" height="54" viewBox="0 0 54 54"><circle r="23" cx="27" cy="27" fill="none" stroke="var(--chip)" stroke-width="6"/>'+(f>0?'<circle class="gwmo" r="23" cx="27" cy="27" fill="none" stroke="'+st[2]+'" stroke-width="6" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+(C*(1-f)).toFixed(1)+'" style="--c:'+C+'"/>':'')+'</svg><span>'+goalIco(g.name)+'</span></div>';
    h+='<div class="ggb"><div class="gg1"><b>'+esc(g.name)+'</b><span class="ggch '+st[1]+'">'+st[0]+'</span><em style="color:'+st[2]+'">'+c.pct+'%</em></div>';
    h+='<div class="gg2"><span><b>'+money(c.sv)+'</b> of '+money(c.tg)+'</span><span>'+(g.due?'by '+new Date(g.due+"T00:00:00").toLocaleString("en-IN",{month:"short",year:"numeric"}):'no date')+'</span></div>';
    h+='<div class="ggm">'+ms.map(function(m){return '<i class="'+m.s+'" title="'+m.l+'"></i>'}).join('')+'</div><div class="gg3"><span>'+ms[0].l+'</span><span>'+(done?'Goal reached 🎉':(c.pm>0?'Save <b>'+money(Math.round(c.pm))+'</b> a month':''))+'</span><span>Now</span></div></div></div>';
    if(op){var cur=c.cur||0;h+='<div class="ggd">';
      if(!done)h+='<div class="note">'+(g.due?(c.ml>0?c.ml+' month'+(c.ml>1?'s':'')+' left · '+money(c.rem)+' still to go':'Date has passed · '+money(c.rem)+' still to go'):money(c.rem)+' still to go')+'</div>';
      if(c.mt>0&&!done)h+='<div class="note">This month: saved '+money(cur)+' of '+money(c.mt)+(cur>=c.mt?' ✓':' · <b>'+money(c.mt-cur)+'</b> to go')+'</div><div class="note">'+(c.behind>1?'Behind plan by <b class="out">'+money(c.behind)+'</b> so far':(c.behind<-1?'Ahead of plan by <b class="in">'+money(-c.behind)+'</b>':'On plan'))+'</div>';
      h+=goalMonthly(g)+'</div>'}
    h+='<button class="btn ghost s ggadd" data-gm="'+g.id+'">+ Add money</button></div></div></div>'});
  h+='<button class="ggnew" id="gnew">＋ New goal</button>';
  return h;
}
function curGoal(){var l=S.goals||[];if(!l.length)return null;var id=S.goalSel||ls("goalsel");return l.filter(function(x){return x.id===id})[0]||l[0]}
function goalOverview(g){var c=goalCalc(g),st=goalState(g,c),cm=ym(new Date()),cy=+cm.slice(0,4),cr=String(g.created_at||"").slice(0,7)||cm,dk=g.due?String(g.due).slice(0,7):"",mt=c.mt||0,by={};
  (S.gents||[]).forEach(function(e){if(e.goal_id===g.id){var k=String(e.created_at||"").slice(0,7);by[k]=(by[k]||0)+Number(e.amount)}});
  var f=c.tg>0?Math.min(1,c.sv/c.tg):0,C=2*Math.PI*52,h='',gl=S.goals||[];
  if(gl.length>1)h+='<div class="lntabs">'+gl.map(function(x){return '<button data-gchip="'+esc(x.id)+'" class="'+(x.id===g.id?'on':'')+'">'+goalIco(x.name)+' '+esc(x.name)+'</button>'}).join('')+'</div>';
  h+='<div class="lnd gwup" data-gopen="'+g.id+'"><div class="lndn"><svg width="128" height="128" viewBox="0 0 128 128"><circle r="52" cx="64" cy="64" fill="none" stroke="var(--chip)" stroke-width="15"/>'+(f>0?'<circle class="gwmo lna" r="52" cx="64" cy="64" fill="none" stroke="'+st[2]+'" stroke-width="15" stroke-linecap="round" stroke-dasharray="'+(C*f).toFixed(1)+' '+C.toFixed(1)+'"/>':'')+'</svg><div><b style="color:'+st[2]+'">'+c.pct+'%</b><small>saved</small></div></div>'+
    '<div class="lnl"><small>'+(c.rem>0?'Still to save':'Goal reached 🎉')+'</small><b class="lnbig">'+money(Math.round(c.rem>0?c.rem:c.sv))+'</b><div><i style="background:'+st[2]+'"></i>Saved<em>'+tileN(c.sv)+'</em></div><div><i style="background:var(--chip);border:1px solid var(--line)"></i>Target<em>'+tileN(c.tg)+'</em></div><div><i style="background:transparent"></i><span class="ggch '+st[1]+'" style="margin-left:-16px">'+st[0]+'</span></div></div></div>';
  h+='<div class="lnk"><div><small>Monthly target</small><b>'+(c.rem>0&&(mt||c.pm)?money(Math.round(mt||c.pm)):'—')+'</b></div><div><small>Target date</small><b>'+(g.due?new Date(g.due+"T00:00:00").toLocaleString("en-IN",{month:"short",year:"numeric"}):'—')+'</b></div><div><small>Months left</small><b>'+(c.rem>0&&g.due?c.ml:'—')+'</b></div></div>';
  var y0=Math.min(cy,+cr.slice(0,4));Object.keys(by).forEach(function(k){y0=Math.min(y0,+k.slice(0,4))});y0=Math.max(y0,cy-5);var yr=Math.min(cy,Math.max(y0,+S.goalYr||cy)),yo='';for(var y=cy;y>=y0;y--)yo+='<option value="'+y+'"'+(y===yr?' selected':'')+'>'+y+'</option>';
  h+='<div class="lnyr"><b>Savings by month</b>'+(cy>y0?'<select id="gyr" aria-label="Year">'+yo+'</select>':'<span>'+yr+'</span>')+'</div><div class="lngrid">';
  var tot=0,ok=0,due=0;
  for(var mi=0;mi<12;mi++){var mk=yr+"-"+pad(mi+1),a=by[mk]||0,lb=new Date(yr,mi,1).toLocaleString("en-IN",{month:"short"}),cls="fu",ic="",val="—",inPlan=mk>=cr&&(!dk||mk<=dk)&&c.rem>0;tot+=a;
    if(a>0&&(!mt||a>=mt*.98)){cls="p";ic="✓";val=tileN(a)}
    else if(a>0){cls="h";ic="½";val=tileN(a)}
    else if(mk===cm&&inPlan){cls="d";val=mt?'Save '+tileN(mt):'Add money'}
    else if(mk<cm&&inPlan&&mt>0){cls="x";ic="✕";val="Missed"}
    if(mt>0&&mk<=cm&&mk>=cr&&(!dk||mk<=dk)&&!(mk===cm&&a===0)){due++;if(a>=mt*.98)ok++}
    h+='<div class="lnt '+cls+' gwpop" style="animation-delay:'+(mi*40)+'ms"><span>'+lb+(ic?'<i>'+ic+'</i>':'')+'</span><b>'+val+'</b></div>'}
  h+='</div><div class="lntot"><div><small>Saved in '+yr+'</small><b>'+money(Math.round(tot))+'</b></div>'+(due?'<div style="text-align:right"><small>Months on target</small><b class="lnok">'+ok+' of '+due+'</b></div>':'')+'</div>';
  h+='<div class="g2b"><button class="btn s" data-gm="'+g.id+'">＋ Add money</button><button class="btn ghost s" data-gmore="'+g.id+'">Delete goal</button></div>';
  return h}
function goalsSection(){var g=curGoal(),h='<div class="card glsec" id="goalsec">'+sxHead('🎯','Goals','What you are saving towards');
  if(S.goalErr)h+='<div class="note out">'+esc(S.goalErr)+'</div>';
  if(!g)h+='<div class="note" style="margin:0 0 4px">No goals yet. Start one for a car, a holiday or an emergency fund.</div>';
  else h+=goalOverview(g);
  return h+'<button class="ggnew" id="gnew">＋ New goal</button></div>'}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-gchip]");if(!b)return;e.stopPropagation();S.goalSel=b.getAttribute("data-gchip");ls("goalsel",S.goalSel);S._anim=true;render()});
document.addEventListener("change",function(e){if(e.target&&e.target.id==="gyr"){S.goalYr=+e.target.value;render()}});
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-gmore]");if(!b)return;var g=(S.goals||[]).filter(function(x){return x.id===b.getAttribute("data-gmore")})[0];if(!g)return;lpMenu("goal|"+g.id+"|"+encodeURIComponent(g.name))});
function forecastCard(){var b;try{b=forecastBase()}catch(e){return ''}
  var fx=0;(S.fixed||[]).forEach(function(f){var a=Number(f.amount)||0;fx+=f.freq==="quarterly"?a/3:f.freq==="yearly"?a/12:a});
  var us=Math.round(b.out||0),tot=Math.round(fx+us),nm=pnameDate(pdate(1)).toLocaleString("en-IN",{month:"long",year:"numeric"});
  var bars=[];for(var k=-2;k<=0;k++){var v=0;try{v=expenseSplit(txIn(monthKey(k)).filter(isCount),iso(pdate(k)),iso(pend(k))).total}catch(e){}bars.push({l:pnameDate(pdate(k)).toLocaleString("en-IN",{month:"short"}),v:v})}
  bars.push({l:pnameDate(pdate(1)).toLocaleString("en-IN",{month:"short"}),v:tot,n:1});var mx=Math.max.apply(null,bars.map(function(x){return x.v}).concat([1]));
  return '<div class="card fcsec">'+sxHead('🔮','Next month forecast',esc(nm)+', from your bills and habits')+
    (b.n||us||fx?'<div class="fcg"><div><small>Fixed bills</small><b>'+money(Math.round(fx))+'</b></div><div><small>Usual spend</small><b>'+money(us)+'</b></div><div><small>Expected total</small><b class="fct">'+money(tot)+'</b></div></div>'+
    '<div class="fcbr">'+bars.map(function(x){return '<div class="'+(x.n?'n':'')+'"><i class="gwmo" style="height:'+Math.max(4,Math.round(x.v/mx*64))+'px"></i>'+x.l+'</div>'}).join('')+'</div>':'<div class="note">Add a few weeks of payments and your fixed bills to see next month’s forecast.</div>')+
    '<button class="lnk2" data-go="rep" data-rp="next">See next month’s forecast ›</button></div>'}
document.addEventListener("click",function(e){var t=e.target&&e.target.closest&&e.target.closest("[data-gtog]");if(!t)return;S.gOpen=S.gOpen||{};var id=t.getAttribute("data-gtog");S.gOpen[id]=!S.gOpen[id];render()});
function goalSheet(){var sh=document.getElementById("sheet");if(!sh)return;
  var ideas=[["🛡️","Emergency fund"],["🚗","New car"],["🏖️","Holiday"],["🎓","School fees"],["🪙","Gold"],["🏠","Home"]];
  sh.innerHTML='<div class="sheet"><div><b>New Goal</b><div class="mute" style="margin:4px 0 12px">Name it, set a target, and save towards it.</div>'+
    '<div class="ggideas">'+ideas.map(function(x){return '<button type="button" data-gidea="'+esc(x[1])+'">'+x[0]+' '+esc(x[1])+'</button>'}).join('')+'</div>'+
    '<label class="gglb" for="gn">Goal name</label><input id="gn" placeholder="e.g. Car, Goa trip">'+
    '<label class="gglb" for="gt">Target amount</label><input id="gt" type="number" inputmode="decimal" placeholder="₹">'+
    '<label class="gglb" for="gs">Already saved <span class="mute">(optional)</span></label><input id="gs" type="number" inputmode="decimal" placeholder="₹0">'+
    '<label class="gglb" for="gdt">Target date <span class="mute">(optional)</span></label><input id="gdt" type="date" class="ggdate">'+
    '<button class="btn" id="gsok">Add goal</button><button class="btn ghost" style="margin-top:8px" id="gsx">Cancel</button>'+
    '<div class="note" style="margin-top:10px">Goals are shared with your family. The app only tracks savings. It does not move money.</div></div></div>';
  sh.querySelectorAll("[data-gidea]").forEach(function(b){b.onclick=function(){var n=document.getElementById("gn");n.value=b.getAttribute("data-gidea");sh.querySelectorAll("[data-gidea]").forEach(function(x){x.classList.toggle("on",x===b)});document.getElementById("gt").focus()}});
  document.getElementById("gsx").onclick=function(){sh.innerHTML=""};
  document.getElementById("gsok").onclick=async function(){var n0=(S.goals||[]).length;await addGoal();if((S.goals||[]).length>n0)sh.innerHTML=""}}
document.addEventListener("click",function(e){if(e.target&&e.target.closest&&e.target.closest("#gnew"))goalSheet()});
function fixedSheet(){var sh=document.getElementById("sheet");if(!sh)return;
  var h='<div class="sheet"><div><b>Add Fixed Expense</b><div class="mute" style="margin:4px 0 10px">A bill that comes back every month, quarter or year.</div>'+
    '<label class="gglb" for="fn">Name</label><input id="fn" placeholder="e.g. Home loan EMI, school fees">'+
    '<label class="gglb" for="fa">Amount</label><input id="fa" type="number" inputmode="decimal" placeholder="₹">'+
    '<label class="gglb" for="fd">Day of month it is due</label><input id="fd" type="number" inputmode="numeric" placeholder="1 to 31">'+
    '<label class="gglb" for="ff">How often</label><select id="ff"><option value="monthly">Every month</option><option value="quarterly">Every 3 months</option><option value="yearly">Once a year</option></select>'+
    '<div id="fmw" style="display:none"><label class="gglb" for="fm">Month it is due</label><select id="fm">';
  for(var m=1;m<=12;m++)h+='<option value="'+m+'">'+new Date(2026,m-1,1).toLocaleString("en-IN",{month:"long"})+'</option>';
  h+='</select></div><label class="gglb" for="fc">Category</label><select id="fc" class="catsel"><option value="">No category</option>';
  CATS.filter(function(c){return !NOBUD[c]}).forEach(function(c){h+='<option>'+esc(c)+'</option>'});
  h+='<option value="__new">＋ New category…</option></select><label style="display:flex;align-items:center;gap:8px;margin:4px 0 12px"><input type="checkbox" id="fr" style="width:auto;margin:0"> <span>Remind me on the due day</span></label>'+
    '<button class="btn" id="fxok">Add Fixed Expense</button><button class="btn ghost" style="margin-top:8px" id="fxx">Cancel</button></div></div>';
  sh.innerHTML=h;
  var ff=document.getElementById("ff");ff.onchange=function(){document.getElementById("fmw").style.display=ff.value==="monthly"?"none":"block"};
  document.getElementById("fxx").onclick=function(){sh.innerHTML=""};
  var ok=document.getElementById("fxok");ok.onclick=async function(){if(ok.disabled)return;var q=function(i){var e=document.getElementById(i);return e?e.value:""};
    var v={n:q("fn"),a:q("fa"),d:q("fd"),fr:q("ff"),m:q("fm"),c:q("fc"),rem:!!document.getElementById("fr").checked};
    if(!String(v.n).trim()||!(parseFloat(v.a)>0)){alert("Enter a name and an amount");return}
    ok.disabled=true;sh.innerHTML="";await addFixed(v)}}
document.addEventListener("click",function(e){if(e.target&&e.target.closest&&e.target.closest("#fxopen"))fixedSheet()});
