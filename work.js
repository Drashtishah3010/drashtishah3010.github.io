const $ = s => document.querySelector(s);
const pageSet = (id,n) => Array.from({length:n},(_,i)=>id+'-'+i);
const projects = [
 ['drama','Drama across languages','Design','Thumbnails, posters & channel banners',
 'I designed artwork for drama audiences across Hindi, Spanish and English channels. For each title I balanced the localised lettering with the expressions of the cast. The posters include a Turkish drama project at GoQuest Media.',
 [1577],[1577,1580,1583,1617,1620,1623,282,283,296,298,299,297]],
 ['tiny-worlds','Tiny Worlds','AI & CGI ads','Miniature ads · Tora Bika, Coffee Joy & Go Zero',
 'What if a cup of coffee needed a construction crew? For GoQuest Media, I turned a cappuccino and a stack of biscuits into miniature worksites for Tora Bika and Coffee Joy. In the Go Zero concept film, each ice cream flavour becomes a landscape.',
 [],['!5','!6','!7','!13'],5],
 ['arafta','Arafta, Season 2','Motion','Visual concept & editing · GoQuest Media',
 'I cut raw cast footage into a season launch reel and edited the official call to action for viewers in India.',
 [1431],['!3',1494,1500,1505],3],
 ['uttarayan','A sky full of kites','Motion','Uttarayan · AI concept film',
 'I imagined Uttarayan through the rituals that lead up to a sky full of kites. The film moves from sweets in the kitchen to spools of thread and families gathering on rooftops.',
 ['v1-26','v1-10'],['!1'],1],
 ['stationery','Arafta, on paper','Print','Gift stationery · Arafta production team',
 'The production office chose a watch for the Turkish drama team. I designed the stationery around it, pairing a vintage floral print with New Icon Script and Glacial Indifference. The envelope and message card carry the same quiet palette.',
 [412],[412,1920,1923,1926]],
 ['thumbnails','Short films, one frame at a time','Design','YouTube thumbnails · AI imagery & typography',
 'For English dubs of short films, I picked a key scene, generated imagery around it and added the title in Canva.',
 [1659],[1659,1656,1662]],
 ['mayora','Mayora × Kuma','Strategy','Brand partnership proposal · Canva',
 'I put together a proposal for integrating Mayora products into the viewing experience for Kuma. The deck covers channel banners, branded thumbnails, sponsor moments and community posts.',
 ['8-0'],['8-0',...pageSet(8,27).slice(2)]],
 ['fruit','A fruit love story','Motion','AI character experiment',
 'I tried the viral AI fruit trend as a short street romance, following two characters through a chance encounter.',
 ['v2-3'],['!2'],2],
 ['skyline','Coffee over the skyline','AI & CGI ads','Tora Bika · CGI ad · GoQuest Media',
 'I made a city-sized cup of cappuccino the focal point of a five-second CGI spot. The coffee pours from above the skyline into a cup that towers over the harbour.',
 [],['!14'],14],
 ['wedding','Gujarati wedding booklet','Print','Four-page A4 booklet & wedding stickers',
 'I designed a four-page Gujarati booklet with floral borders, arched panels and a monogram on the back. The gallery also shows details from two wedding sticker designs in 2 × 3 and 4 × 6 inch formats.',
 ['wedding'],['wedding',1962,1959,'stickers','couple']],
 ['postcards','Postcards & a personal stamp','Print','Photography, postcard design & Canva',
 'A photograph I took of Padam Palace in Rampur became a postcard. I paired it with a personal stamp I designed in Canva and explored two more postcard designs using AI imagery.',
 [439],[439,443,'stamp',441,440]],
 ['photo','Through my phone','Photography','Mobile photography · OnePlus 9RT',
 'I photographed light, food and everyday scenes on a OnePlus 9RT.',
 [466],[466,467,451,452,453,454,455,456,457,458,459,460,461,462,463,464]],
 ['invitations','Birthday & baby shower','Invitations','Photoshop invitation & animated invite',
 'For my nephew’s first birthday, I built the invitation around the word ONE. For a client’s baby shower, I used pastel illustrations and a slow reveal. ',
 ['birthday','baby'],['birthday','baby','!4']]
].map(([id,name,category,role,copy,cover,media,preview])=>({id,name,category,role,copy,cover,media,preview}));
const descriptions={


 birthday:'First birthday invitation with illustrated lettering and party flags',
 baby:'Pastel baby shower invitation with balloons and a sleeping baby',
 wedding:'Two-page Gujarati wedding booklet spread framed by hibiscus flowers',
 stamp:'Drashti Shah personal stamp and postmark',
 stickers:'Pink floral wedding sticker detail',
 couple:'Illustrated couple on a wedding gift sticker',
 1431:'The two Arafta leads greeting viewers in India',
 412:'Floral envelope and stationery beside a watch and red wax seal',

 296:'GoQuest entertainment channel banner with sponsor logos',
 282:'Kuma drama poster showing the two leads',
 283:'Go Go Squid drama poster',
 1656:'Good Girl, a warm, high contrast short film thumbnail',
 1659:'A woman in red holding a card in a neon street',
 1662:'Standing in Your Place title over a dimly lit living room',



 1920:'Watercolour flowers framing the envelope flap',
 1923:'Matching floral print for the stationery set'
};
const image=(src,alt='')=>`<img loading="lazy" src="assets/${src==='birthday'?'birthday-full.png':src==='stamp'?'personal-stamp.png':src+'.webp'}" alt="${alt}">`;
$('#selected').innerHTML=projects.map(p=>`
<a class="project" data-category="${p.category}" href="#${p.id}"><div class="cover ${p.id==='mayora'?'proposal':p.id==='stationery'?'gift':p.cover.length>2?'covers':''}">
${p.cover.map(x=>image(x,descriptions[x])).join('')}${!p.cover.length?`<video class="ad-preview on" muted playsinline preload="metadata" src="assets/${p.preview}.mp4#t=0.4"></video><span class="film-label">▶ Play ad</span>`:p.preview?`<video muted playsinline loop preload="none" data-file="${p.preview}"></video>`:''}</div>
<h3>${p.name}<span>↗</span></h3><small>${p.role}</small>${p.id==='arafta'?'<strong class="result">1.3M launch views · 33,800 India CTA shares</strong>':''}</a>`).join('');
const autoplayAllowed=matchMedia('(prefers-reduced-motion:no-preference)');
const previews=new IntersectionObserver(entries=>{
 for(const {target:v,isIntersecting} of entries){
  if(isIntersecting && autoplayAllowed.matches && !document.querySelector('dialog').open){
   v.play().catch(()=>{});
  }else v.pause();
 }
},{threshold:.4});
document.querySelectorAll('.ad-preview').forEach(v=>previews.observe(v));
for(const v of document.querySelectorAll('.cover video[data-file]')){
 const link=v.closest('a');
 link.onmouseenter=()=>{
  if(!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)return;
  if(!v.src)v.src='assets/'+v.dataset.file+'.mp4';
  v.currentTime=0;v.play().then(()=>{if(!v.paused)v.classList.add('on')}).catch(()=>{});
 };
 link.onmouseleave=()=>{v.pause();v.classList.remove('on')};
}
const categories=['All','Motion','Design','AI & CGI ads','Print','Strategy','Photography','Invitations'];



$('#filters').innerHTML=categories.map(c=>'<button>'+c+'</button>').join('');
function filter(category){
 for(const b of $('#filters').children)b.setAttribute('aria-pressed',b.textContent===category);

 for(const item of document.querySelectorAll('.project'))item.hidden=category!=='All'&&item.dataset.category!==category;

}
$('#filters').onclick=e=>{if(e.target.tagName==='BUTTON')filter(e.target.textContent)};
filter('All');
const modal=$('dialog'), detail=$('#detail');
const film=(id,auto=false)=>`<video class="film" controls playsinline ${auto?'autoplay':'preload="metadata"'} src="assets/${id}.mp4"></video>`;

document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(link && projects.some(p=>'#'+p.id===link.hash)){
 e.preventDefault();if(modal.open)history.replaceState(history.state,'',link.hash);else history.pushState({project:true},'',link.hash);route();
 if(link.querySelector('.ad-preview'))detail.querySelector('video')?.play().catch(()=>{});
 }
});
// Instagram snapshots from the supplied portfolio, pages 7–9.
const results = `
<table class="metrics">
<caption>Instagram reel performance</caption>
<thead><tr><th scope="col">Metric</th><th scope="col"><a href="https://www.instagram.com/reel/DZfJsipq8d-/" target="_blank" rel="noopener">Season 2 launch ↗</a></th><th scope="col"><a href="https://www.instagram.com/reel/DZ7eeLmqXiK/" target="_blank" rel="noopener">India CTA ↗</a></th></tr></thead>
<tbody>
${[
 ['Views','1.3M','—'],
 ['Reach','489,481','489,481'],
 ['Engagement rate','4.21%','14.86%'],
 ['New followers','77','1,626'],
 ['Likes','36,409','132,044'],
 ['Comments','2,014','3,212'],
 ['Shares','13,527','33,800'],
 ['Reposts','1,300','1,448']
].map(([name,a,b])=>`<tr><th scope="row">${name}</th><td>${a}</td><td>${b}</td></tr>`).join('')}
</tbody></table>
<small>Figures at the time of reporting. The India CTA view count was unavailable.</small>
<h3 class="other">More Arafta reels</h3>
<div class="viewcounts"><div><strong>1.4M</strong>Season 2 teaser</div><div><strong>577K</strong>Best of #CEMET</div><div><strong>699K</strong>His POV / Her POV</div></div>
<small>Instagram views across Seasons 1 and 2</small>
`;
function route(){
 if(location.hash==='#archive'){
  history.replaceState(null,'','#work');
  $('#work').scrollIntoView({behavior:'instant'});
 }

 const p=projects.find(p=>p.id===location.hash.slice(1));
 if(!p){if(modal.open)modal.close();detail.replaceChildren();return}
 const next=projects[(projects.indexOf(p)+1)%projects.length];
 modal.className='';
 detail.innerHTML=`<small>${p.role}</small><h2 id="title">${p.name}</h2><p>${p.copy}</p>
 ${p.id==='arafta'?results:''}
 <div class="gallery">${p.media.map((x,i)=>String(x).startsWith('!')?film(x.slice(1)):image(x,descriptions[x] || p.name+' — '+(i+1))).join('')}</div>
 <a href="#${next.id}">Next project · ${next.name} →</a>`;
 if(p.id==='wedding')detail.querySelector('img').className='wide';
 if(p.id==='tiny-worlds'){
  const labels=['Tora Bika','Coffee Joy','Go Zero','Miniature family'];
  detail.querySelectorAll('video').forEach((v,i)=>{
   const figure=document.createElement('figure'),caption=document.createElement('figcaption');
   caption.textContent=labels[i];v.setAttribute('aria-label',labels[i]);
   v.replaceWith(figure);figure.append(caption,v);
  });
 }
 if(p.category==='Strategy'||p.id==='stationery'||p.id==='thumbnails')detail.querySelectorAll('img').forEach(im=>im.className='wide');
 detail.querySelectorAll('video').forEach(v=>{v.onplay=()=>detail.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause()})});if(!modal.open)modal.showModal();modal.scrollTop=0;$('#close').focus({preventScroll:true});
}
function closeDetail(){
 if(history.state?.project)history.back();
 else{if(!modal.classList.contains('reel'))history.replaceState(null,'',location.pathname+location.search);modal.close();detail.replaceChildren()}
}
$('#play').onclick=()=>{modal.className='reel';detail.innerHTML='<span hidden id="title">Showreel</span>'+film('reel',true);modal.showModal()};
$('#close').onclick=closeDetail;
modal.oncancel=e=>{e.preventDefault();closeDetail()};
modal.onclick=e=>{if(e.target===modal)closeDetail()};
window.onpopstate=route;
document.querySelectorAll('a[href="#work"]').forEach(a=>a.addEventListener('click',()=>{
 filter('All');
}));
modal.addEventListener('close',()=>document.querySelectorAll('.ad-preview').forEach(v=>{previews.unobserve(v);previews.observe(v)}));
new MutationObserver(()=>{if(modal.open)document.querySelectorAll('.cover video').forEach(v=>v.pause())}).observe(modal,{attributes:true,attributeFilter:['open']});

route();


















