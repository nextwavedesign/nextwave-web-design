const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=v=>Math.max(0,Math.min(1,v)),mix=(a,b,t)=>a+(b-a)*t;

// content
const tower=['Dark Cocoa','Salted Caramel','Blue Moon','Matcha','Lemon Custard','Mango Sun','Black Raspberry','Sweet Cream'];
const cards=[['p-pecan','Butter Pecan'],['p-vanilla','Birthday Vanilla'],['p-straw','Strawberry Patch'],['p-choc','Waffle Cocoa'],['p-bowl','Fudge Ripple']];
const names=[...tower,...cards.map(c=>c[1])],pics=[...tower.map((n,i)=>'t'+i),...cards.map(c=>c[0])];
const wall=['Dark Cocoa','Salted Caramel','Blue Moon','Matcha','Lemon Custard','Mango Sun','Black Raspberry','Sweet Cream','Pistachio','Ube','Blood Orange','Berry Bliss','Black Sesame','Lavender Honey'].map((n,i)=>[n,'s'+i]);
wall.splice(2,0,['Strawberry Patch','k-straw']);wall.splice(9,0,['Butter Pecan','k-pecan']);
$('#grid').innerHTML=wall.map((w,i)=>`<div class="fl" tabindex="0"><img class="cut" src="img/${w[1]}.webp" alt="${w[0]}" loading="lazy"><img class="ph" src="img/${['p-pecan','p-vanilla','p-straw','p-choc','p-bowl','c-bowl','c-pink','c-alt'][i%8]}.webp" alt="" loading="lazy"><span>${w[0]}<b>${i<8?2027:2026}</b></span></div>`).join('');
const at=[6.6,17.7,28.2,37.3,47.9,56.9,66.6,77.8];
$('#tower').insertAdjacentHTML('beforeend',tower.map((n,i)=>`<span class="tag ${i%2?'r':'l'}" style="top:${at[i]}%">${n}</span>`).join(''));
const tio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{rootMargin:'0px 0px -12% 0px'});
$$('.tag').forEach(t=>tio.observe(t));
const fr=['Valley Creamery','Orchard Row','Cone Works','Honeybee Farm','Cocoa Lane','Delta Berries','Sprinkle Co.'].map(n=>`<span>${n}</span>`).join('');
$('#run').innerHTML=fr+fr;
$('#fan').innerHTML=['p-choc','c-alt','p-pecan','full','p-vanilla','p-straw','p-bowl'].map(n=>`<div><img src="img/${n}.webp" alt="" loading="lazy"></div>`).join('');
const dates=[['Jan 9','Midtown pop-up',5],['Jan 23','Shop: cocoa week',0],['Feb 6','Elk Grove market',8],['Feb 20','Natomas pop-up',10],['Mar 6','Shop: matcha week',3],['Mar 20','Spring opening',4],['Apr 3','Farmers market',6],['Apr 17','Midtown pop-up',1],['May 1','Blue Moon weekend',2],['May 15','School fair truck',9],['Jun 5','Fudge nights',12],['Jun 19','Summer party',7]];
const hrs=['12 to 6','11 to 8','9 to 2','12 to 7'];
$('#rows').innerHTML=dates.map((r,i)=>`<tr data-i="${r[2]}"${i?'':' class="on"'}><td><s>${String(i+1).padStart(2,'0')}</s></td><td>${r[1]}</td><td>${r[0]} 27</td><td>${names[r[2]]}</td><td>${hrs[i%4]}</td></tr>`).join('');
const lg=['Valley Creamery','Orchard Row','Cone Works','Honeybee Farm','Cocoa Lane','Delta Berries'].map(n=>`<span>${n}</span>`).join('');$('#logos').innerHTML=lg+lg;

// split headings into words for the block-wipe reveal
function words(el){let k=0;const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const w=document.createElement('span');w.className='w';w.style.animationDelay=(k++*45)+'ms';const s=document.createElement('span');s.textContent=t;s.style.transitionDelay=(k*45+340)+'ms';w.append(s);f.append(w)});c.replaceWith(f)}else walk(c)});walk(el)}
$$('.wp').forEach(words);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.25});
$$('.wp,#fr').forEach(e=>io.observe(e));

// scroll motion
const hero=$('.hero'),frame=$('#frame'),bb=$('#bb'),mq=$('#mq'),scr=$('#scrib path'),col=$('#col'),split=$('#split'),band=$('#bandimg'),hd=$('#hd'),fan=$$('#fan div');
const rgb=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],t)))})`;
function motion(){
  const H=innerHeight,W=innerWidth,y=scrollY;
  $('#pg').style.transform=`scaleY(${clamp(y/(document.body.scrollHeight-H||1))})`;
  if(document.body.classList.contains('cal')){hd.classList.add('light');return}
  const p=clamp(y/(hero.offsetHeight-H));
  const a=clamp(p/.45),e=a*a*(3-2*a);
  const ix=(W<800?.16:.34)*W*e,iy=.3*H*e;
  frame.style.clipPath=`inset(${iy}px ${ix}px ${iy}px ${ix}px round ${14*e}px)`;
  const sc=Math.min((H-2*iy)*.96/bb.offsetHeight,(W-2*ix)*.96/bb.offsetWidth);
  bb.style.transform=`translateX(-50%) translateY(${(H/2-bb.offsetTop-bb.offsetHeight/2)*e}px) scale(${mix(1,sc,e)})`;
  mq.style.opacity=clamp(p/.07);
  const g=clamp((p-.2)/.25);frame.style.filter=g>0?`grayscale(${.9*g}) brightness(${1-.3*g}) sepia(${.15*g})`:'';
  $('#note').style.opacity=clamp((p-.45)/.12);
  $('.next-mini').style.opacity=$('.tip').style.opacity=1-clamp(p/.08);
  $('.mark').style.opacity=1-clamp(p/.08);
  $('#m1').style.transform=`translateX(${-p*38}%)`;$('#m2').style.transform=`translateX(${-42+p*36}%)`;
  scr.style.strokeDashoffset=1-clamp((p-.42)/.45);
  // header turns light over dark sections
  const dark=$$('.hero,.say,.hall,#col').some(s=>{const r=s.getBoundingClientRect();if(!(r.top<50&&r.bottom>50))return false;if(s===hero)return p>.3;if(s===col)return colT<.5;return true});
  hd.classList.toggle('light',dark);
  // collage: pinned, slides sideways while the background warms to cream
  const r=col.getBoundingClientRect();
  if(W>800){const q=clamp(-r.top/(r.height-H)),tr=$('#track');colT=clamp((q-.22)/.3);tr.style.transform=`translate3d(${-q*(tr.offsetWidth-W)}px,0,0)`}
  else colT=clamp((-r.top/r.height-.12)/.28);
  col.style.background=rgb([43,21,34],[251,246,238],colT);col.style.color=rgb([251,246,238],[43,21,34],colT>.5?1:0);
  col.dataset.lit=colT>.5?'1':'';
  const s=split.getBoundingClientRect(),sp=clamp((H-s.top)/(H+s.height));
  $$('.side').forEach(el=>el.style.transform=calm?'':`translate(${el.dataset.x*(1-clamp(sp*2))*180}px,${(1-clamp(sp*2))*90}px) rotate(${el.dataset.x*(sp-.5)*9}deg)`);
  const br=band.parentElement.getBoundingClientRect();
  if(!calm)band.style.transform=`translateY(${-clamp((H-br.top)/(H+br.height))*22}%)`;
  $$('.stack [data-s]').forEach(el=>{const b=el.parentElement.getBoundingClientRect().top-H*.2;el.style.translate=W>800&&!calm?`0 ${b*el.dataset.s}px`:'0 0'});
  const f=$('#fan').getBoundingClientRect(),o=calm?1:clamp((H-f.top)/(H*.75));
  fan.forEach((el,i)=>{const k=i-3;el.style.zIndex=10-Math.abs(k);el.style.transform=`rotate(${k*(W<800?7:9)*o}deg)`})
}
let colT=0,tick=false;
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{motion();tick=false})}},{passive:true});
addEventListener('resize',motion);motion();

// page wipe between shop and calendar
const wipe=$('#wipe');let busy=false;
function show(page,target){document.body.classList.toggle('cal',page==='cal');const el=target&&page==='home'&&$(target);$('#scrib2').classList.remove('go');if(page==='cal')setTimeout(()=>$('#scrib2').classList.add('go'),500);scrollTo({top:el&&target!=='#top'?el.getBoundingClientRect().top+scrollY:0,behavior:'instant'});motion()}
function go(page,target){
  $('#menu').classList.remove('on');
  const same=(page==='cal')===document.body.classList.contains('cal');
  if(same){if(page==='home')$(target).scrollIntoView({behavior:calm?'auto':'smooth'});return}
  if(calm||!wipe.animate)return show(page,target);
  if(busy)return;busy=true;
  wipe.animate([{transform:'translateY(101%)'},{transform:'translateY(0)'}],{duration:520,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'}).onfinish=()=>{
    show(page,target);
    setTimeout(()=>{wipe.animate([{transform:'translateY(0)'},{transform:'translateY(-101%)'}],{duration:560,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'}).onfinish=()=>busy=false},320)
  }
}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)}
document.addEventListener('click',e=>{
  const o=e.target.closest('[data-order]'),t=e.target.closest('[data-toast]'),g=e.target.closest('[data-go]'),a=e.target.closest('a[href^="#"]');
  if(o){e.preventDefault();toast('Sample site: your online ordering link goes here.')}
  else if(t){e.preventDefault();toast(t.dataset.toast)}
  else if(g){e.preventDefault();go(g.dataset.go,g.getAttribute('href'))}
  else if(a){e.preventDefault();const el=$(a.getAttribute('href'));el&&el.scrollIntoView({behavior:calm?'auto':'smooth'})}
});
$('#open').onclick=()=>{$('#menu').classList.add('on');setTimeout(()=>$('#close').focus(),100)};
$('#close').onclick=()=>$('#menu').classList.remove('on');
addEventListener('keydown',e=>{if(e.key==='Escape')$('#menu').classList.remove('on')});

// calendar: hover thumbnail and truck dot
const peek=$('#peek');
$('#rows').addEventListener('pointermove',e=>{const tr=e.target.closest('tr');if(!tr)return;$$('#rows tr').forEach(x=>x.classList.toggle('on',x===tr));if(e.pointerType!=='mouse')return;const s=`img/${pics[tr.dataset.i]}.webp`;if(peek.getAttribute('src')!==s)peek.src=s;peek.style.opacity=1;peek.style.transform=`translate(${e.clientX+20}px,${e.clientY-60}px) rotate(-6deg)`});
$('#rows').addEventListener('pointerleave',()=>peek.style.opacity=0);
const r1=$('#r1'),dot=$('#dot'),len=r1.getTotalLength();
(function drive(t){if(document.body.classList.contains('cal')){const q=r1.getPointAtLength(calm?0:(t/9000%1)*len);dot.setAttribute('cx',q.x);dot.setAttribute('cy',q.y)}requestAnimationFrame(drive)})(0);

$$('[data-jump]').forEach(b=>b.onclick=()=>$(b.dataset.jump).scrollIntoView({behavior:calm?'auto':'smooth'}));
// image reveal bars and cursor dot
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.2});
$$('.col .it:not(.q),#grid .fl,.stack').forEach(el=>{el.classList.add('rv');rv.observe(el)});
const cd=$('.dot');if(matchMedia('(pointer:fine)').matches&&!calm){let x=-50,y=-50,a=-50,b=-50;addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY});(function f(){a+=(x-a)*.22;b+=(y-b)*.22;cd.style.transform=`translate(${a}px,${b}px)`;requestAnimationFrame(f)})()}
