(()=>{
const $=s=>document.querySelector(s),hero=$('#hero'),film=$('#film'),vid=film.querySelector('video'),lit=$('.lit'),white=$('.white'),play=$('.play'),close=$('.close'),foot=$('.foot');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tall=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)');

/* ---------- two videos: a light loop at sea for the small window, the full film only when opened ---------- */
const full=film.querySelector('.full'),src=()=>tall.matches?'tall':'wide';
const load=()=>{const n=src();if(vid.dataset.n===n)return;vid.dataset.n=n;vid.poster='assets/loop-'+n+'.jpg';vid.src='assets/loop-'+n+'.mp4';if(!calm)vid.play().catch(()=>{})};
full.addEventListener('playing',()=>{if(open){film.classList.add('rolling');vid.pause()}});
const roll=()=>{const n=src();if(full.dataset.n!==n){full.dataset.n=n;full.src='assets/film-'+n+'.mp4'}else try{full.currentTime=0}catch{}full.play().catch(()=>{})};
const unroll=()=>{film.classList.remove('rolling');full.pause();if(!calm)vid.play().catch(()=>{})};

/* ---------- the film window. k: 0 resting, 1 open ---------- */
let open=false,k=0,from=0,t0=0,W=0,H=0,base={},big={},mx=0,my=0,x=0,y=0,rise=calm?0:1,riseT=0,raf=0,logo={};
const ease=t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2,out=t=>1-Math.pow(1-t,4);
const size=()=>{W=hero.clientWidth;H=hero.clientHeight;film.classList.remove('js');film.style.cssText='';const h=hero.getBoundingClientRect(),f=film.getBoundingClientRect(),l=white.getBoundingClientRect();
 base={x:f.left-h.left,y:f.top-h.top,w:f.width,h:f.height};logo={x:l.left-h.left,y:l.top-h.top};
 const vh=Math.min(innerHeight,H),g=Math.max(10,Math.min(W,vh)*.028);big={x:g,y:g,w:W-2*g,h:vh-2*g};film.classList.add('js');place()};
const place=()=>{const s=1-k,b=base,L=(a,z)=>a+(z-a)*k,X=L(b.x+x*s,big.x),Y=L(b.y+y*s+rise*H*.16,big.y);
 film.style.cssText=`left:${X}px;top:${Y}px;width:${L(b.w,big.w)}px;height:${L(b.h,big.h)}px`;lit.style.transform=`translate(${logo.x-X}px,${logo.y-Y}px)`};
const tick=t=>{raf=0;let go=false;
 if(t0){const p=Math.min(1,(t-t0)/(calm?1:850)),z=open?1:0;k=from+(z-from)*ease(p);if(p<1)go=true;else t0=0}
 if(riseT){const p=Math.min(1,Math.max(0,(t-riseT)/1500));rise=1-out(p);film.style.opacity=1;if(p<1)go=true;else riseT=0}
 x+=(mx-x)*.07;y+=(my-y)*.07;if(Math.abs(mx-x)+Math.abs(my-y)>.1)go=true;
 place();if(go)run()};
const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const set=o=>{if(o===open)return;open=o;from=k;t0=performance.now();film.classList.toggle('open',o);close.hidden=!o;play.setAttribute('aria-label',o?'Close the film':'Watch the film, large');foot.inert=o;
 document.documentElement.style.overflow=o?'hidden':'';if(o){scrollTo({top:0,behavior:'instant'});roll();close.focus({preventScroll:true})}else{unroll();play.focus({preventScroll:true})}run()};
play.onclick=()=>set(!open);close.onclick=()=>set(false);addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
if(!calm)hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=(e.clientX/W-.5)*24;my=(e.clientY/H-.5)*18;run()});
addEventListener('resize',()=>{load();size()});load();size();if(!calm){riseT=performance.now()+250;run()}
new IntersectionObserver(e=>{if(calm||open)return;e[0].isIntersecting?vid.play().catch(()=>{}):vid.pause()}).observe(film);

/* ---------- night sky: the field turns slowly, stars flicker, now and then one falls ---------- */
(()=>{const c=$('.sky'),g=c.getContext('2d');let w,h,S=[],P=[0,0],met=null,next=2.4,on=true;
 const TINT=[[170,196,255],[214,226,255],[255,255,255],[255,244,224],[255,218,178]];
 const glow=(()=>{const q=document.createElement('canvas');q.width=q.height=64;const z=q.getContext('2d'),r=z.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.12,'rgba(255,255,255,.55)');r.addColorStop(.4,'rgba(255,255,255,.08)');r.addColorStop(1,'rgba(255,255,255,0)');z.fillStyle=r;z.fillRect(0,0,64,64);return q})();
 const fit=()=>{const d=Math.min(devicePixelRatio||1,2);w=hero.clientWidth;h=hero.clientHeight;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);P=[w*.5,-h*.45];const R=Math.hypot(w/2,h-P[1])+20;let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  S=Array.from({length:Math.min(5200,Math.round(Math.PI*R*R/900))},()=>{const m=Math.pow(r(),6.5);return{r:Math.sqrt(r())*R,a:r()*6.2832,m,c:TINT[m>.5?(r()*5|0):1+(r()*3|0)],p:r()*6.28,f:.6+r()*2.4,tw:.12+r()*.5}});draw(0)};
 const draw=t=>{g.clearRect(0,0,w,h);const rot=calm?0:t*6.2832/620;
  for(const s of S){const A=s.a+rot,X=P[0]+Math.cos(A)*s.r,Y=P[1]+Math.sin(A)*s.r;if(X<-6||X>w+6||Y<-6||Y>h+6)continue;const b=(.22+s.m*.78)*(calm?1:1-s.tw*(.5+.5*Math.sin(t*s.f+s.p)*Math.sin(t*s.f*.37+s.p*2))),[r,q,l]=s.c;
   if(s.m<.5){const z=.7+s.m*1.5;g.fillStyle=`rgba(${r},${q},${l},${b*.95})`;g.fillRect(X-z/2,Y-z/2,z,z)}else{const z=.5+s.m*1.1,G=3+s.m*11;g.fillStyle=`rgba(${r},${q},${l},${Math.min(1,b*1.1)})`;g.beginPath();g.arc(X,Y,z,0,6.2832);g.fill();g.globalAlpha=b*.42;g.drawImage(glow,X-G,Y-G,G*2,G*2);g.globalAlpha=1}}
  if(calm)return;
  if(!met&&t>next){const L=Math.random()<.5,a=(L?.28:Math.PI-.28)+(Math.random()-.5)*.4;met={x:(L?.1:.9)*w+(Math.random()-.5)*w*.4,y:h*(.05+Math.random()*.5),dx:Math.cos(a),dy:Math.sin(a),n:260+Math.random()*300,t,d:.8+Math.random()*.5};next=t+7+Math.random()*8}
  if(met){const p=(t-met.t)/met.d;if(p>=1)met=null;else{const e=1-Math.pow(1-p,2),X=met.x+met.dx*met.n*e,Y=met.y+met.dy*met.n*e,T=Math.min(met.n*e,150)*(1-p*.35),f=p<.15?p/.15:Math.pow(1-p,1.1)/Math.pow(.85,1.1),q=g.createLinearGradient(X-met.dx*T,Y-met.dy*T,X,Y);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.7,`rgba(200,220,255,${.35*f})`);q.addColorStop(1,`rgba(255,255,255,${.95*f})`);g.strokeStyle=q;g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(X-met.dx*T,Y-met.dy*T);g.lineTo(X,Y);g.stroke();g.globalAlpha=f;g.drawImage(glow,X-13,Y-13,26,26);g.globalAlpha=1}}};
 fit();addEventListener('resize',fit);if(!calm){let s0=0;const loop=t=>{if(on){s0=s0||t;draw((t-s0)/1000);requestAnimationFrame(loop)}};new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(loop)}else on=v}).observe(hero);requestAnimationFrame(loop)}})();
})();
