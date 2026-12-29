// One-time authoring helper for a standalone HyperFrames HTML composition.
import {writeFileSync} from "node:fs";
const html = [];
function scene(id, markup) {
  const n=html.length;
  html.push(`<section id="${id}" class="clip ${n>=3&&n%2?'paper':''}" data-start="${n*4}" data-duration="4" data-track-index="1">
${markup}
</section>`);
}
function type(s,x,y,size,delay) {
  return `<div style="left:${x*2}px;top:${y*2}px;font-size:${size*2}px"${delay===undefined?'':' data-rise="'+delay+'"'}>${s}</div>`;
}
function image(slot,x,y,size,kind='face',delay=0){
  return `<img class="${kind}" data-offset="${delay}" style="left:${2*x}px;top:${2*y}px;width:${2*size}px;height:${2*size}px" alt="" src="assets/${slot}.png">`;
}
function role(id,slot,name,tag,a,b,detail) {
  scene(id,[image(slot,556,51,360,'lead'),'<div class="strip"></div>',type(tag,44,60,26),
    type(a,40,171,56,0),type(b,40,242,56,.25),type(detail,44,431,30,.875),
    `<div class="role">${name}</div>`].join('\n'));
}
function orders(duplicate) {
  const lines = [type(duplicate?'TEST 01  /  REPEATED EVENT':'TEST 02  /  DISTINCT ORDERS',44,49,28)];
  for(let j=0;j<2;j++){
    const row = !j||duplicate?'A17    CAP    ADA':'B24    CAP    SAM';
    lines.push(`<div class="row" data-offset="${j*.25}" style="top:${268+214*j}px">${row}</div>`);
  }
  scene(duplicate?'duplicate':'distinct',[...lines,type('1',730,93,168,.5),type('shipment',697,288,36,.5),
    type(duplicate?'Expected 1. Got 1.':'Expected 2. Got 1.',44,409,45,.875),
    type(duplicate?'PASS':'FAIL',683,380,88,1.25)].join('\n'));
}
scene('question',[type('KUJO  /  AGENTS',44,60,26),type('"Fixed."',40,162,86,0),
  type('Who checked?',40,287,58,.75),...[9,14,24,18].map((n,i)=>image(n,516+206*(i%2),68+206*Math.floor(i/2),196,'face',.125*i))].join('\n'));
scene('roster',[type('28',31,115,150),type('roles',44,300,46),type('6 layers',44,370,30),
  ...Array.from({length:28},(_,i)=>image(i+1,259+i%7*96,80+Math.floor(i/7)*96,89,'tile',i*.042))].join('\n'));
role('assignment',1,'General Commander','DEMO  /  SHIP-42','Stop duplicate','shipments.','Assign the bug');
role('spec',6,'Spec Writer','ACCEPTANCE RULE','One order.','One shipment.','order_id');
role('first',9,'Core Developer','PATCH 01','Group by','product.','key = event["product"]');
orders(true);
role('review',14,'Code Reviewer','MISSING CASE','Same product.','Two buyers?','Ada  /  Sam');
orders(false);
role('fix',9,'Core Developer','PATCH 02','Group by','order ID.','key = event["order_id"]');
role('retest',24,'Test Runner','RETEST  /  LOCAL KUJO','1 of 1   PASS','2 of 2   PASS','Both cases pass');
role('decision',18,'Release Verifier','HANDOFF  /  08','2 checks','passed.','next_owner: human');
scene('kujo',[image(29,240,115,155),type('Kujo',436,116,114,.125),
  type('Chain of Command',244,311,48,.375),type('agents.kujolang.ai',303,399,32,.625)].join('\n'));
writeFileSync('index.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Chain of Command</title>
<style>
@font-face{font-family:Departure;src:url('assets/mono.otf')}
body{margin:0;background:#090909;font-family:Departure;line-height:1.2307693}
section{position:absolute;inset:0;--bg:#090909;--fg:white;background:var(--bg);color:var(--fg)}
[data-rise]{opacity:0}
.paper{--bg:white;--fg:#090909}
section>*{position:absolute;white-space:pre}
.strip,.row{background:var(--fg);color:var(--bg)}
.strip{left:1104px;top:850px;width:736px;height:130px}
.role{left:1140px;top:880px;font-size:54px;color:var(--bg)}
.row{box-sizing:border-box;left:88px;padding:34px 0 0 48px;width:1160px;height:188px;font-size:90px}
</style></head><body>
<main data-composition-id="chain" data-start="0" data-width="1920" data-height="1080" data-duration="48" style="position:relative;width:1920px;height:1080px">
${html.join('\n')}
</main><script src="assets/gsap.min.js"></script>
<script>
const tl=gsap.timeline({paused:true});
for(const shot of document.querySelectorAll("section")){
  const t=+shot.dataset.start;
  const tween={duration:.5,ease:"power2.out"};
  for(const el of shot.querySelectorAll("[data-rise]")){
    const at=t+Number(el.dataset.rise);
    tl.fromTo(el,{y:52},{...tween,y:0},at);
    tl.set(el,{opacity:1},at);
  }
  for(const el of shot.querySelectorAll(".face,.tile,.row,.lead")){
    const at=t+Number(el.dataset.offset);
    if(el.matches(".tile"))tl.fromTo(el,{opacity:0,y:64},{...tween,opacity:1,y:0},at);
    if(el.matches(".face"))tl.fromTo(el,{scale:.76},{...tween,scale:1},at);
    if(el.matches(".row"))tl.fromTo(el,{x:92},{...tween,x:0},at);
    if(el.matches(".lead")){
      tl.fromTo(el,{scale:.7144},{...tween,scale:.9601},at);
      tl.to(el,{scale:1,ease:"none",duration:3.5},at+.5);
    }
  }
}
tl.to({hold:0},{hold:1,duration:48,ease:"none"},0);
window.__timelines=window.__timelines||{};
window.__timelines.chain=tl;
</script></body></html>`);
