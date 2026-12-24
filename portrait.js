(()=>{
 const footer=document.querySelector('#contact');
 const stage=footer.querySelector('.portrait-stage');
 const gaze=stage.querySelector('.gaze');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let x=0,y=0,step,timer,visible=false;
 function look(a,b){
  clearTimeout(step);
  if(reduced.matches)a=b=0;
  x+=Math.sign(a-x);
  y+=Math.sign(b-y);
  gaze.style.backgroundPosition=(x+1)*50+'% '+(y+1)*48.38+'%';
  if(x!==a||y!==b)step=setTimeout(()=>look(a,b),85);
 }
 function glance(){
  clearTimeout(timer);
  look(-1,-1);
  timer=setTimeout(()=>{look(-1,0);timer=setTimeout(()=>look(0,0),750)},520);
 }
 function follow(e){
  if(!visible||reduced.matches)return;
  const rect=stage.getBoundingClientRect();
  const dx=(e.clientX-rect.left)/rect.width-.5;
  const dy=(e.clientY-rect.top)/rect.height-.37;
  clearTimeout(timer);
  look(Math.abs(dx)<.14?0:Math.sign(dx),Math.abs(dy)<.145?0:Math.sign(dy));
  timer=setTimeout(()=>look(0,0),1800);
 }
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  stage.classList.toggle('arrive',visible);
  if(visible)glance();
  else{clearTimeout(timer);look(0,0)}
 },{threshold:.25}).observe(stage);
 document.addEventListener('pointermove',follow,{passive:true});
 footer.addEventListener('pointerdown',follow,{passive:true});
 stage.addEventListener('click',e=>{const r=stage.getBoundingClientRect();if(!e.detail||(Math.abs((e.clientX-r.left)/r.width-.5)<.14&&Math.abs((e.clientY-r.top)/r.height-.37)<.145))glance()});
 footer.addEventListener('focusin',e=>{
  if(e.target.tagName==='A'){clearTimeout(timer);look(-1,0)}
 });
 reduced.addEventListener('change',()=>{clearTimeout(timer);look(0,0)});
})();
