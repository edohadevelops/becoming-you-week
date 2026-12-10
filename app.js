(function(){
const DAYS=window.DAYS,CAT=window.CATEGORIES;
const START=6,END=24; // axis hours
const $=s=>document.querySelector(s);
const tm=s=>{const[a,b]=s.split(":").map(Number);return a+b/60};
const fmt=h=>{h=Math.round(h*60);let H=Math.floor(h/60)%24,M=h%60;const ap=H>=12?"PM":"AM";H=H%12||12;return H+(M?":"+String(M).padStart(2,"0"):"")+" "+ap};
let view="table",hidden=new Set();
try{view=localStorage.getItem("byw-view")||view}catch(e){}

function lanes(evs){ // lanes assigned per overlapping cluster
  const sorted=[...evs].sort((a,b)=>tm(a.s)-tm(b.s));
  let cluster=[],cEnd=-1,ends=[];
  const close=()=>{const n=Math.max(1,ends.length);cluster.forEach(e=>e._n=n)};
  sorted.forEach(e=>{
    if(tm(e.s)>=cEnd-1e-6){close();cluster=[];ends=[];}
    let i=ends.findIndex(x=>x<=tm(e.s)+1e-6);if(i<0)i=ends.length;
    ends[i]=tm(e.e);e._l=i;cluster.push(e);cEnd=Math.max(cEnd,tm(e.e));
  });
  close();return sorted;
}
function evEl(e,d,pos){
  const b=document.createElement("button");b.className="ev";b.style.background=CAT[e.c].color;
  Object.assign(b.style,pos);
  b.innerHTML="<b>"+e.t+"</b><small>"+fmt(tm(e.s))+"–"+fmt(tm(e.e))+"</small>";
  b.title=e.t+" "+fmt(tm(e.s))+"–"+fmt(tm(e.e));
  b.onclick=()=>showDetail(e,d);return b;
}
function showDetail(e,d){
  $("#detail").innerHTML="<h3>"+e.t+"</h3><div>"+d.name+" "+d.date+" · "+fmt(tm(e.s))+" to "+fmt(tm(e.e))+" · "+CAT[e.c].label+"</div><p>"+(e.n||"No extra notes.")+"</p>";
}
function visible(d){return d.events.filter(e=>!hidden.has(e.c))}
function nowMarker(){ // Dec 2026 only
  const n=new Date();return {m:n.getFullYear()===2026&&n.getMonth()===11,d:n.getDate(),h:n.getHours()+n.getMinutes()/60};
}
function timetable(){
  const hw=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hour"))||84;
  const rowh=92,w=(END-START)*hw;
  const t=document.createElement("div");t.className="tt";
  let h='<div class="head"><div class="corner"></div>';
  for(let i=START;i<END;i++)h+='<div class="hr">'+fmt(i)+"</div>";
  t.innerHTML=h+"</div>";
  const nm=nowMarker();
  DAYS.forEach((d,di)=>{
    const row=document.createElement("div");row.className="row";
    row.innerHTML='<div class="label"><b>'+d.name+" "+d.date.replace("Dec ","")+"</b><span>"+d.theme+"</span></div>";
    const tr=document.createElement("div");tr.className="track";tr.style.width=w+"px";
    lanes(visible(d)).forEach(e=>{
      const lh=rowh/e._n;
      tr.appendChild(evEl(e,d,{left:(tm(e.s)-START)*hw+"px",width:Math.max(24,(tm(e.e)-tm(e.s))*hw)+"px",top:e._l*lh+"px",height:lh+"px"}));
    });
    if(nm.m&&nm.d===14+di&&nm.h>=START&&nm.h<END){const x=document.createElement("div");x.className="now";x.style.left=(nm.h-START)*hw+"px";tr.appendChild(x)}
    row.appendChild(tr);t.appendChild(row);
  });
  return t;
}
function calendar(){
  const cp=60,ch=(END-START)*cp;
  const c=document.createElement("div");c.className="cal";c.style.setProperty("--ch",ch);c.style.setProperty("--cp",cp);
  let h='<div class="ch"></div>';
  DAYS.forEach(d=>h+='<div class="ch"><b>'+d.name+" "+d.date+"</b><span>"+d.theme+"</span></div>");
  c.innerHTML=h;
  const g=document.createElement("div");g.className="gut";
  for(let i=START;i<END;i++){const x=document.createElement("div");x.style.top=(i-START)*cp+"px";x.textContent=fmt(i);g.appendChild(x)}
  c.appendChild(g);
  DAYS.forEach(d=>{
    const col=document.createElement("div");col.className="col";
    lanes(visible(d)).forEach(e=>{
      const wd=100/e._n;
      col.appendChild(evEl(e,d,{top:(tm(e.s)-START)*cp+"px",height:Math.max(18,(tm(e.e)-tm(e.s))*cp)+"px",left:e._l*wd+"%",width:wd+"%"}));
    });
    c.appendChild(col);
  });
  return c;
}
function simpleTable(){
  const wrap=document.createElement("div");wrap.className="st-wrap";
  const t=document.createElement("table");t.className="st";
  let h="<thead><tr><th class='corner'>Day</th>"+window.TABLE_COLS.map(c=>"<th>"+c+"</th>").join("")+"</tr></thead><tbody>";
  const n=new Date(),today=(n.getFullYear()===2026&&n.getMonth()===11)?String(n.getDate()):"";
  window.TABLE.forEach(r=>{
    h+="<tr"+(r.date===today?" class='today'":"")+"><th scope='row'><b>"+r.day+"</b><span>Dec "+r.date+"</span></th>";
    r.cells.forEach(c=>{h+="<td colspan='"+(c.span||1)+"' style='background:"+CAT[c.c].color+"'><span class='ic'>"+c.i+"</span><b>"+c.t+"</b>"+(c.s?"<small>"+c.s+"</small>":"")+"</td>"});
    h+="</tr>";
  });
  t.innerHTML=h+"</tbody>";wrap.appendChild(t);return wrap;
}
function totals(){
  const t={};DAYS.forEach(d=>d.events.forEach(e=>{t[e.c]=(t[e.c]||0)+tm(e.e)-tm(e.s)}));
  return t;
}
function render(){
  $("#view").innerHTML="";$("#view").appendChild(view==="timetable"?timetable():view==="calendar"?calendar():simpleTable());
  document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===view));
  const t=totals(),keys=["prayer","plan","work","outing"];
  $("#sum").innerHTML=keys.map(k=>"<div><b>"+t[k].toFixed(1)+" h</b>"+CAT[k].label+" this week</div>").join("")+"<div><b>$1,100</b>delivery goal ($500 Mon-Thu, $600 Sat-Sun)</div>";
}
function init(){
  $("#legend").innerHTML=Object.entries(CAT).map(([k,v])=>'<button class="chip" data-k="'+k+'"><i style="background:'+v.color+'"></i>'+v.label+"</button>").join("");
  $("#legend").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;const k=b.dataset.k;hidden.has(k)?hidden.delete(k):hidden.add(k);b.classList.toggle("off",hidden.has(k));render()};
  document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{view=b.dataset.v;try{localStorage.setItem("byw-view",view)}catch(e){}render()});
  $("#print").onclick=()=>window.print();
  render();
  const s=$(".scroll");const nm=nowMarker();if(view==="timetable"&&!nm.m)s.scrollLeft=0;
}
init();
})();
