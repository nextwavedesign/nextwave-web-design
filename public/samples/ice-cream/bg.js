// flowing contour lines + soft drifting shapes behind the page
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hosts=[['#frame','138,106,90',.2],['.stick','255,240,225',.09],['.say','255,240,225',.1],['#col','auto',.16],['#split','150,112,100',.2],['#flavors','255,240,225',.07],['#takehome','150,112,100',.2],['#fr','150,112,100',.2],['#soc','150,112,100',.16],['#cal','255,240,225',.07]];
const list=hosts.map(([sel,rgb,a,blob])=>{const h=document.querySelector(sel);if(!h)return null;const w=document.createElement('div');w.className='bgw';w.setAttribute('aria-hidden','true');const c=document.createElement('canvas');w.append(c);h.prepend(w);h.classList.add('bgh');return{h,c,x:c.getContext('2d'),rgb,a,blob}}).filter(Boolean);
// value noise in 3d
const P=new Uint8Array(512);let seed=7;for(let i=0;i<256;i++)P[i]=i;for(let i=255;i>0;i--){seed=(seed*16807)%2147483647;const j=seed%(i+1);[P[i],P[j]]=[P[j],P[i]]}for(let i=0;i<256;i++)P[i+256]=P[i];
const f=t=>t*t*(3-2*t),V=(X,Y,Z)=>P[P[P[X&255]+(Y&255)]+(Z&255)]/255;
function noise(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),u=f(x-X),v=f(y-Y),w=f(z-Z);const L=(a,b,t)=>a+(b-a)*t;
 return L(L(L(V(X,Y,Z),V(X+1,Y,Z),u),L(V(X,Y+1,Z),V(X+1,Y+1,Z),u),v),L(L(V(X,Y,Z+1),V(X+1,Y,Z+1),u),L(V(X,Y+1,Z+1),V(X+1,Y+1,Z+1),u),v),w)}
let W,H,dpr,path,mx=-999,my=-999,sx=-999,sy=-999,speed=0,last=0;
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(2,devicePixelRatio||1);list.forEach(o=>{o.c.width=W*dpr;o.c.height=H*dpr})}
addEventListener('resize',size);size();
addEventListener('pointermove',e=>{if(mx>-900)speed=Math.min(1,speed+Math.hypot(e.clientX-mx,e.clientY-my)/300);mx=e.clientX;my=e.clientY},{passive:true});
function build(t){
 const S=16,nx=Math.ceil(W/S)+2,ny=Math.ceil(H/S)+2,g=new Float32Array(nx*ny),z=t*.00009,F=1/(W<800?230:340);
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i*S,y=j*S,d=((x-sx)**2+(y-sy)**2)/(190*190);
  g[j*nx+i]=noise(x*F+z*.6,y*F-z*.4,z)+.34*speed*Math.exp(-d)+.12*Math.exp(-d)}
 const p=new Path2D(),E=[[],[[3,0]],[[0,1]],[[3,1]],[[1,2]],[[3,0],[1,2]],[[0,2]],[[3,2]],[[2,3]],[[2,0]],[[0,1],[2,3]],[[2,1]],[[1,3]],[[1,0]],[[0,3]],[]];
 for(const L of [.26,.37,.48,.59,.70])for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
  const a=g[j*nx+i],b=g[j*nx+i+1],c=g[(j+1)*nx+i+1],d=g[(j+1)*nx+i],k=(a>L)|(b>L)<<1|(c>L)<<2|(d>L)<<3;if(!k||k===15)continue;
  const pt=e=>e===0?[(i+(L-a)/(b-a))*S,j*S]:e===1?[(i+1)*S,(j+(L-b)/(c-b))*S]:e===2?[(i+(L-d)/(c-d))*S,(j+1)*S]:[i*S,(j+(L-a)/(d-a))*S];
  for(const[s,e]of E[k]){const u=pt(s),v=pt(e);p.moveTo(u[0],u[1]);p.lineTo(v[0],v[1])}}
 return p}
function blob(x,cx,cy,r,t,k){x.beginPath();for(let i=0;i<=48;i++){const a=i/48*6.2832,rr=r*(.62+.8*noise(Math.cos(a)*1.3+k*9,Math.sin(a)*1.3,t*.0004));i?x.lineTo(cx+Math.cos(a)*rr*1.35,cy+Math.sin(a)*rr*.8):x.moveTo(cx+Math.cos(a)*rr*1.35,cy+Math.sin(a)*rr*.8)}x.fill()}
function loop(t){
 requestAnimationFrame(loop);
 if(t-last<32)return;const dt=Math.min(3,(t-last)/32);last=t;
 if(mx>-900){if(sx<-900){sx=mx;sy=my}sx+=(mx-sx)*.09*dt;sy+=(my-sy)*.09*dt}
 speed*=.95;path=null;
 for(const o of list){const r=o.h.getBoundingClientRect();if(r.bottom<0||r.top>H||!r.height)continue;
  path=path||build(calm?0:t);const x=o.x;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
  if(o.blob&&!calm){x.fillStyle='rgba(214,190,160,.17)';const d=(n,s)=>(noise(n,t*.00012,s)-.5)*2;
   blob(x,W*.2+d(1,2)*W*.14,H*.5+d(3,4)*H*.3,H*.17,t,1);blob(x,W*.8+d(5,6)*W*.14,H*.38+d(7,8)*H*.3,H*.2,t,2);
   if(sx>-900)blob(x,sx,sy,90+speed*190,t,3)}
  const col=o.rgb==='auto'?(o.h.dataset.lit?'150,112,100':'255,240,225'):o.rgb;
  x.strokeStyle=`rgba(${col},${o.a})`;x.lineWidth=1.15;x.lineCap='round';x.stroke(path)}
}
requestAnimationFrame(loop);
})();
