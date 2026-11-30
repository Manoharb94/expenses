/* ---------- forecast ---------- */
function monthStart(off){return pdate(off)}
function monthKey(off){if(salOn()){var si=salBase()+off;return Math.floor(si/12)+"-"+pad(si%12+1)}return ym(monthStart(off))}
function txIn(key){return S.txns.filter(function(t){return personOK(t)&&pkey(t.txn_date)===key})}
function fixedCats(){var o={};S.fixed.forEach(function(f){if(f.category)o[f.category]=1});return o}
function monthVar(key,type){var fc=fixedCats();
  return txIn(key).filter(function(t){return t.type===type&&isCount(t)&&(type==="in"||!fc[t.category])}).reduce(function(a,t){return a+Number(t.amount)},0)}
function forecastBase(){
  var now=new Date(),cur=monthKey(0),mine=S.txns.filter(personOK).filter(function(t){return t.txn_date});
  if(!mine.length)return {n:0,out:0,inn:0,basis:"no data yet"};
  var earliest=mine.map(function(t){return pkey(t.txn_date)}).sort()[0];
  if(earliest>=cur){var day=Math.round((new Date(iso(now)+"T00:00:00")-pdate(0))/864e5)+1,dim=Math.round((pdate(1)-pdate(0))/864e5);
    return {n:0,out:monthVar(cur,"out")/day*dim,inn:monthVar(cur,"in")/day*dim,basis:"this month so far, projected to a full month"}}
  var ks=[];for(var i=1;i<=3;i++){var k=monthKey(-i);if(k<earliest)break;ks.push(k)}
  var fc=fixedCats(),bm={};S.budgets.forEach(function(b){if(Number(b.amount)>0)bm[b.category]=Number(b.amount)});
  var per={},ins=[],insAll=[],unc=[];
  ks.forEach(function(k){var mi=0,ma=0,mu=0;txIn(k).forEach(function(t){if(!isCount(t))return;var a=Number(t.amount);
    if(t.type==="in"){ma+=a;if(t.category==="Salary / Income"||t.category===RENT)mi+=a;return}
    if(!t.category){mu+=a;return}
    if(fc[t.category]||t.category===UNPL)return;var c=t.category;(per[c]=per[c]||{})[k]=((per[c]||{})[k]||0)+a});ins.push(mi);insAll.push(ma);unc.push(mu)});
  function med(a){var b=a.slice().sort(function(x,y){return x-y}),m=Math.floor(b.length/2);return b.length%2?b[m]:(b[m-1]+b[m])/2}
  var cats=[],tot=0;Object.keys(per).forEach(function(c){var arr=ks.map(function(k){return per[c][k]||0}),est=bm[c]?bm[c]:med(arr);tot+=est;cats.push({c:c,est:est,budget:!!bm[c]})});
  Object.keys(bm).forEach(function(c){if(!per[c]&&!fc[c]){tot+=bm[c];cats.push({c:c,est:bm[c],budget:true})}});
  cats.sort(function(a,b){return b.est-a.est});
  var salMed=med(ins);return {n:ks.length,out:tot,inn:salMed>0?salMed:med(insAll),innSal:salMed>0,unc:med(unc),cats:cats,basis:"your budgets where you set one, otherwise a typical month from your last "+ks.length+" full month"+(ks.length>1?"s":"")+" (one-off big payments and Unplanned expenses are left out)"}
}
function mny(n){n=Math.round(n);return (n<0?"−":"")+money(Math.abs(n))}
function fcShort(v){v=Math.round(v);return v>=100000?(v/100000).toFixed(v>=1000000?0:1).replace(/\.0$/,"")+"L":v>=1000?Math.round(v/1000)+"k":String(v)}
function forecastView(n){
  var b=forecastBase(),rows=[],tot=0,i,gi=function(e){return window.gwE?gwE(e):e};
  for(i=1;i<=n;i++){var d=monthStart(i),f=fixedIn(d.getMonth()+1);rows.push({d:d,v:b.out+f,f:f,e:b.out});tot+=b.out+f}
  if(tot===0)return '<div class="card fcempty"><span class="ei">'+(window.gwEI?gwEI("chart"):"")+'</span><b>Not enough data for a forecast yet</b><div class="note">Keep adding payments. After a few days Gharwise can estimate next month.</div></div>';
  var recv=b.inn*n,left=recv-tot,h='';
  h+='<div class="hero2 fc"><div class="hp"><span>'+(n===1?esc(plabel(1)):'Next 12 months')+'</span><em>Estimate</em></div><small>'+(n===1?'Expected spending':'Expected spending in total')+'</small><div class="hb">'+mny(tot)+'</div>'+(n>1?'<div class="hk">About '+mny(tot/n)+' a month</div>':'')+
    '<div class="fcs"><div><small>Money coming in</small><b>'+mny(recv)+'</b></div><div><small>'+(left>=0?'Left over':'Shortfall')+'</small><b class="'+(left>=0?'fcg':'fcw2')+'">'+mny(Math.abs(left))+'</b></div></div></div>';
  if(b.unc>0)h+='<div class="fcw"><span class="fcwi">'+gi("⚠️")+'</span><div><b>'+mny(b.unc)+' has no category</b><p>It is left out of the forecast, because untagged items are often big transfers. Tag them and they count.</p><button class="obtn" data-go="list" data-ltab="none">Sort these payments</button></div></div>';
  if(!S.fixed.length)h+='<div class="fcw fcw3"><span class="fcwi">'+gi("📌")+'</span><div><b>Add your fixed expenses</b><p>Home loan, school fees and rent make the forecast much more accurate.</p><button class="obtn" data-go="plan">Add fixed expenses</button></div></div>';
  if(n===1){
    var ev=b.out,fx=rows[0].f,sm=(ev+fx)||1,pe=Math.round(ev/sm*100);
    h+='<div class="card"><h3 class="fch">How it adds up</h3><div class="fcst"><i style="width:'+pe+'%;background:var(--acc)"></i><i style="width:'+(100-pe)+'%;background:#f59e0b"></i></div><div class="fcl"><div><span><i class="d" style="background:var(--acc)"></i>Everyday spending</span><b>'+mny(ev)+'</b></div><div><span><i class="d" style="background:#f59e0b"></i>Fixed items due</span><b>'+mny(fx)+'</b></div></div></div>';
    if(b.cats&&b.cats.length){var top=b.cats.slice(0,8),mx=top[0].est||1,rest=b.cats.slice(8),rs=rest.reduce(function(a,r){return a+r.est},0);
      h+='<div class="card"><h3 class="fch">What everyday spending is made of</h3><div class="fcsub">Day-to-day spending only</div>';
      top.forEach(function(r){h+='<div class="fcr"><span class="ico" style="background:'+tint(r.c)+'">'+ci(r.c)+'</span><div class="fcm"><b>'+esc(r.c)+'</b><small>'+(r.budget?'Your budget':'Typical month')+'</small><i class="fcb2"><u style="width:'+Math.max(3,Math.round(r.est/mx*100))+'%"></u></i></div><b class="fca">'+mny(r.est)+'</b></div>'});
      if(rest.length)h+='<div class="fcmore">+ '+rest.length+' smaller categor'+(rest.length>1?'ies':'y')+' · '+mny(rs)+'</div>';
      h+='</div>'}
  }else{
    var mxv=Math.max.apply(null,rows.map(function(r){return r.v}))||1,avg=tot/n,hi=rows.reduce(function(a,r){return r.v>a.v?r:a},rows[0]);
    h+='<div class="card"><h3 class="fch">Month by month</h3><div class="fcsub">Everyday spending plus fixed items due</div><div class="fcc">';
    rows.forEach(function(r){var H=Math.max(8,Math.round(r.v/mxv*100)),fh=r.v>0?Math.round(r.f/r.v*100):0;
      h+='<div class="fcol'+(r===hi?' hi':'')+'"><em>'+fcShort(r.v)+'</em><div class="fcbar" style="height:'+H+'%"><i style="height:'+fh+'%;background:#f59e0b"></i><i style="height:'+(100-fh)+'%;background:var(--acc)"></i></div><span>'+r.d.toLocaleString("en-IN",{month:"short"}).charAt(0)+'</span></div>'});
    h+='</div><div class="fcl fcrow"><div><span><i class="d" style="background:var(--acc)"></i>Everyday spending</span></div><div><span><i class="d" style="background:#f59e0b"></i>Fixed items</span></div></div></div>';
    h+='<div class="card"><h3 class="fch">Each month</h3><div class="fcsub">Highest: '+esc(hi.d.toLocaleString("en-IN",{month:"long",year:"numeric"}))+' · '+mny(hi.v)+'</div>';
    rows.forEach(function(r){var dv=Math.round(r.v-avg);h+='<div class="fcr fcr2"><div class="fcm"><b>'+esc(r.d.toLocaleString("en-IN",{month:"long",year:"numeric"}))+'</b><i class="fcb2"><u style="width:'+Math.max(3,Math.round(r.v/mxv*100))+'%"></u></i></div><div class="fcv"><b>'+mny(r.v)+'</b>'+(Math.abs(dv)>=Math.max(500,avg*.03)?'<small class="'+(dv>0?'out':'in')+'">'+(dv>0?'▲ ':'▼ ')+money(Math.abs(dv))+'</small>':'')+'</div></div>'});
    h+='</div>'}
  h+='<details class="fcd"><summary>How is this worked out?</summary><p>Everyday spending is based on '+esc(b.basis)+', plus your fixed items. It is an estimate, not a promise.</p><p>If a category looks too big, a large transfer or payment is probably filed under it. Tag it as Transfer, Pass-through, Lend out or Ignore and the forecast corrects itself.</p></details>';
  return h;
}
