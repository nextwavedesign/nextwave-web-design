// liquid flavor reveal: a wobbly shape with holes follows the pointer
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const frame=document.querySelector('#frame'),bb=document.querySelector('#bb'),top=document.querySelector('#cv'),under=document.querySelector('#faint');
const alt=new Image();alt.src='img/bowl-alt.webp';
const N=36,gc=document.createElement('canvas'),gl=gc.getContext('webgl',{premultipliedAlpha:true,preserveDrawingBuffer:true});
let prog,uP,uR,uT,uS;
if(gl){
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 prog=gl.createProgram();
 gl.attachShader(prog,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,`precision mediump float;
 uniform vec2 res;uniform float t;uniform float sc;uniform vec3 pts[${N}];
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
 void main(){
  vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/sc;
  vec2 q=p+150.*(vec2(n(p/190.+t*.35),n(p/190.-t*.3+7.3))-.5);
  float f=0.;
  for(int i=0;i<${N};i++){vec3 s=pts[i];if(s.z>1.){vec2 d=q-s.xy;f+=exp(-dot(d,d)/(s.z*s.z));}}
  float a=smoothstep(.49,.53,f);
  float hole=n(q/105.+vec2(t*.5,-t*.4)+3.1);
  a*=1.-smoothstep(.66,.68,hole)*(1.-smoothstep(1.7,2.3,f));
  gl_FragColor=vec4(vec3(.80,.73,.64)*a,a);
 }`));
 gl.linkProgram(prog);
 if(gl.getProgramParameter(prog,gl.LINK_STATUS)){
  gl.useProgram(prog);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  uP=gl.getUniformLocation(prog,'pts');uR=gl.getUniformLocation(prog,'res');uT=gl.getUniformLocation(prog,'t');uS=gl.getUniformLocation(prog,'sc');
 }else prog=null;
}
const tx=top.getContext('2d'),ux=under.getContext('2d'),data=new Float32Array(N*3);
let trail=[],last=0,px=null,py=null,W=0,H=0,SC=1,dirty=false;
function add(x,y){trail.push({x,y,t:performance.now()});if(trail.length>N)trail.shift()}
function move(e){
 const b=frame.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
 if(px===null||performance.now()-last>400){px=x;py=y;add(x,y)}
 last=performance.now();
 const d=Math.hypot(x-px,y-py),n=Math.min(10,Math.ceil(d/34));
 for(let i=1;i<=n;i++)add(px+(x-px)*i/n,py+(y-py)*i/n);
 if(n){px=x;py=y}
}
frame.addEventListener('pointermove',move);frame.addEventListener('pointerdown',move);
let idleAt=0;
function draw(now){
 requestAnimationFrame(draw);
 if(frame.getBoundingClientRect().bottom<0)return;
 if(frame.clientWidth<2||frame.clientHeight<2)return;
 if(W!==frame.clientWidth||H!==frame.clientHeight){W=frame.clientWidth;H=frame.clientHeight;SC=Math.min(.6,760/W);gc.width=W*SC|0;gc.height=H*SC|0;for(const c of[top,under]){c.width=W;c.height=H}}
 if(!calm&&now-last>2000&&now-idleAt>45){idleAt=now;const c=(now%4600)/4600;if(c<.6){const u=c/.6,fr=frame.getBoundingClientRect(),r=bb.getBoundingClientRect();add(r.left-fr.left+r.width*(.05+.9*u),r.top-fr.top+r.height*(.36+.16*Math.sin(u*6.5)))}}
 const life=1400;trail=trail.filter(p=>now-p.t<life);
 if(!trail.length){if(dirty){tx.clearRect(0,0,W,H);ux.clearRect(0,0,W,H);dirty=false}return}
 dirty=true;
 const base=Math.max(70,Math.min(W,H)*.15),fr=frame.getBoundingClientRect(),k=fr.width/W||1;
 data.fill(0);
 trail.forEach((p,i)=>{const a=(now-p.t)/life;data.set([p.x,p.y,base*Math.min(1,.45+a*3)*(1-a*a)],i*3)});
 let mask=gc;
 if(prog){gl.viewport(0,0,gc.width,gc.height);gl.uniform2f(uR,gc.width,gc.height);gl.uniform1f(uS,SC);gl.uniform1f(uT,now/1000);gl.uniform3fv(uP,data);gl.drawArrays(gl.TRIANGLES,0,3)}
 else{const m=gc.getContext('2d');if(m){m.setTransform(SC,0,0,SC,0,0);m.clearRect(0,0,W,H);m.fillStyle='#ccbaa3';for(let i=0;i<trail.length;i++){m.beginPath();m.arc(data[i*3],data[i*3+1],data[i*3+2]*.8,0,7);m.fill()}}}
 ux.clearRect(0,0,W,H);ux.globalAlpha=.3;ux.drawImage(mask,0,0,W,H);ux.globalAlpha=1;
 tx.globalCompositeOperation='source-over';tx.clearRect(0,0,W,H);tx.drawImage(mask,0,0,W,H);
 if(alt.complete){const r=bb.getBoundingClientRect();tx.globalCompositeOperation='source-in';tx.drawImage(alt,(r.left-fr.left)/k,(r.top-fr.top)/k,r.width/k,r.height/k)}else tx.clearRect(0,0,W,H);
}
requestAnimationFrame(draw);
})();
