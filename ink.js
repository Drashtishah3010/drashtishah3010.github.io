// Hand-drawn centre lines, sampled at sub-pixel intervals.
const strokes=[
 'M13 190 Q43 192 99 103 C99 125 83 227 77 282 Q86 169 125 121 C163 73 183 129 156 174 C137 207 98 212 106 184 Q119 161 150 184 Q174 201 201 139',
 'M244 109 C208 92 175 202 216 200 C255 198 278 111 243 106 C220 102 232 161 281 132 L310 100 C307 124 298 170 293 198 Q320 94 354 110 Q344 143 393 123',
 'M423 45 Q367 243 428 191 Q465 162 486 123',
 'M370 101 Q414 94 467 96',
 'M484 161 C566 77 572 -27 530 25 C495 72 493 251 475 275 C446 308 435 220 500 167 Q529 145 579 126',
 'M615 109 C573 91 545 207 589 200 C630 194 644 105 613 105 C591 105 612 173 680 114 C755 47 741 -20 708 23 C683 56 648 238 714 192 Q739 176 768 117',
 'M768 114 Q730 258 824 145',
 'M779 74 l2 -5',
 'M869 108 C830 92 791 206 842 199 C882 194 901 104 868 105 C838 106 881 158 938 116 C1034 45 1078 229 914 236 C749 245 521 211 269 244 Q197 255 204 239 Q212 226 318 231 C460 235 585 277 913 259'
];
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const nib=document.querySelector('#nib'),area=canvas.parentElement;
const trail=document.querySelector('#trail'),line=trail.firstElementChild;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const points=[];
for(const [j,d] of strokes.entries()){
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');
 path.setAttribute('d',d);
 const length=path.getTotalLength();
 for(let n=0;n<length;n+=.75){
  const p=path.getPointAtLength(n),q=path.getPointAtLength(n+1);
  const down=Math.max(0,q.y-p.y);
  const radius=j===7?5.8:j===3?1.9:(j===8&&n>338)?1.35:1.15+4.8*down;
  points.push({x:p.x,y:p.y,r:radius*(.62+.38*Math.min(n/10,(length-n)/10,1))});
 }
}
ctx.scale(2.4,2.4);
ctx.fillStyle='#202f75';
let drawn=0,completed=false,scrollPending=false,start;
function positionPen(x,y,angle,scale){
 nib.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+angle+'deg) scale('+scale+')';
}
function animate(now){
 start??=now;
 const t=motion.matches||scrollY>10?1:Math.min(1,(now-start)/2850);
 while(drawn<points.length*t){
  const {x,y,r}=points[drawn++];
  ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
 }
 const p=points[Math.max(0,drawn-1)];
 positionPen(p.x*area.offsetWidth/1050,p.y*area.offsetHeight/315,32+3*Math.sin(t*20),1);
 if(t<1)requestAnimationFrame(animate);
 else{completed=true;document.body.append(nib);drawTrail()}
}
function drawTrail(){
 scrollPending=false;
 if(!completed)return;
 const box=area.getBoundingClientRect(),x=box.left+box.width*913/1050,y=box.top+scrollY+box.height*259/315;
 const w=document.documentElement.clientWidth,h=document.body.offsetHeight;
 const side=w*.031,first=document.querySelector('#work').offsetTop;
 const end=document.querySelector('footer').offsetTop;
 trail.setAttribute('height',h);
 line.setAttribute('d',`M${x} ${y} C${w*.98} ${y-40} ${w*.97} ${first-64} ${w*.83} ${first-68} S${side} ${first-68} ${side} ${first+32} C${side*2} ${first+200} 0 ${first+70} ${side} ${first+80} S${side*.6} ${end-180} ${side} ${end} Q${side} ${end+85} ${w*.24} ${end+85}`);
 const len=line.getTotalLength();
 const maxScroll=Math.max(1,h-innerHeight);
 const targetY=Math.max(first+120,scrollY+innerHeight*.55);
 let lo=0,hi=len;
 for(let i=0;i<15;i++){
  const mid=(lo+hi)/2;
  if(line.getPointAtLength(mid).y<targetY)lo=mid;
  else hi=mid;
 }
 
 const entry=Math.min(1,scrollY/Math.max(1,first+120-innerHeight*.55));
 const exit=Math.max(0,1-(maxScroll-scrollY)/Math.min(260,innerHeight*.4));
 const dist=motion.matches?0:((1-exit)*hi+exit*len)*entry;
 line.style.strokeDasharray=len+' '+len;
 line.style.strokeDashoffset=len-dist;
 const p=line.getPointAtLength(dist),strength=Math.min(1,scrollY/210);
 positionPen(p.x,p.y,(w<740?24:32)*(1-strength)+strength*(w<740?2:11)+20*exit,1-strength*.56);
 nib.style.opacity=1;
}
function schedule(){if(!scrollPending){scrollPending=true;requestAnimationFrame(drawTrail)}}
window.addEventListener('scroll',schedule,{passive:true});
new ResizeObserver(schedule).observe(document.body);
requestAnimationFrame(animate);
