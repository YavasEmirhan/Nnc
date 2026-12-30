/* The sky over the shore: stars drawn at the full sharpness of the screen, none behind the words, a few of them breathing. It rests while the shore is covered. */
(()=>{
const f=document.querySelector('.shore');if(!f)return;
const c=f.querySelector('.night'),g=c.getContext('2d'),pic=f.querySelector('.reef'),cover=document.querySelector('.about'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let s=41;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,mix=(a,b,t)=>a+(b-a)*t;
/* many faint ones, few bright ones, a denser band across the sky */
const S=Array.from({length:760},(_,i)=>{const band=i%5<2,x=rnd(),y=band?Math.min(1,Math.max(0,.62-x*.5+(rnd()+rnd()+rnd()-1.5)*.34)):rnd(),m=Math.pow(rnd(),band?5.5:3.6);return{x,y,m,r:mix(.5,1.35,m),a:mix(band?.30:.38,1,m),w:mix(.5,1.7,rnd()),p:rnd()*6.283,c:rnd()<.16?'255,226,190':rnd()<.5?'255,255,255':'205,224,255'}});
let W=0,H=0,D=1,edge=0,on=false,raf=0,last=0,words=[];
const size=()=>{D=Math.min(3,devicePixelRatio||1);W=f.clientWidth;H=f.clientHeight;c.width=W*D;c.height=H*D;const b=pic.getBoundingClientRect(),t=f.getBoundingClientRect();edge=b.top-t.top+b.width*(b.width>b.height?.1704:.6905);
 words=[...f.querySelectorAll('.bar p,.bar h2,.call,.reach a')].map(e=>{const r=document.createRange();r.selectNodeContents(e);const q=r.getBoundingClientRect();return[q.left-t.left-9,q.top-t.top-6,q.right-t.left+9,q.bottom-t.top+6]})};
const draw=n=>{g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);const k=Math.max(.9,Math.min(1.5,W/1300));
 for(const q of S){const x=q.x*W,y=q.y*edge,low=Math.min(1,(edge-y)/(edge*.34)),a=q.a*low*(calm?1:1-.34*q.m-.0+.34*q.m*Math.sin(n*.001*q.w+q.p));if(a<.03||words.some(b=>x>b[0]&&x<b[2]&&y>b[1]&&y<b[3]))continue;const r=q.r*k;g.fillStyle=`rgba(${q.c},${a.toFixed(3)})`;g.beginPath();g.arc(x,y,r,0,6.283);g.fill();
  if(q.m>.74){const R=r*4.4,h=g.createRadialGradient(x,y,0,x,y,R);h.addColorStop(0,`rgba(${q.c},${(a*.26).toFixed(3)})`);h.addColorStop(1,`rgba(${q.c},0)`);g.fillStyle=h;g.fillRect(x-R,y-R,R*2,R*2)}}};
const loop=n=>{raf=0;if(!on)return;if(n-last>48){last=n;draw(n)}raf=requestAnimationFrame(loop)};
const wake=()=>{if(on&&!calm&&!raf)raf=requestAnimationFrame(loop)};
size();draw(0);let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth===w0&&W<=820)return;w0=innerWidth;size();draw(0)});pic.querySelector('img').addEventListener('load',()=>{size();draw(last)});
/* the shore lies under the sheet: it is awake once the lower edge of the sheet is in the window */
const eye=document.createElement('i');eye.style.cssText='position:absolute;left:0;right:0;bottom:0;height:1px;pointer-events:none';cover.append(eye);
new IntersectionObserver(e=>{const r=e.at(-1);on=r.isIntersecting||r.boundingClientRect.top<0;wake()}).observe(eye);
})();
