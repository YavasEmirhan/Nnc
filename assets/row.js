/* one picture rests in the middle, the next ones wait small at the sides. It moves on by itself every few seconds until somebody takes over */
(()=>{
const row=document.querySelector('.row');if(!row)return;
const $$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),tall=matchMedia('(max-width:860px),(max-aspect-ratio:1/1)');
const it=$$('li',row).map(el=>({el,b:el.firstElementChild,in:el.querySelector('.in'),n:+el.dataset.n,at:+el.dataset.at,film:el.dataset.film,part:el.dataset.part})),says=$$('.told-of>div'),N=it.length,SMALL=.72,DIM=document.documentElement.classList.contains('dusk')?.44:.5;
const ios=window.CSS&&CSS.supports('-webkit-touch-callout','none');
/* only the picture in the middle is alive. Its film plays out of sight and is drawn onto a canvas, so the page keeps its full frame rate */
const wake=o=>{if(!o.film||calm||o.v)return;const v=o.v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';v.src='assets/'+o.film+'.mp4';
 const box=ios||!v.requestVideoFrameCallback?v:document.createElement('canvas');box.className=o.part?'part':'all';if(o.part){const [x,y,w,h]=o.part.split(' ');Object.assign(box.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'})}box.style.opacity=0;o.in.append(box);
 if(box===v){v.addEventListener('playing',()=>box.style.opacity=1,{once:true});return}
 const g=box.getContext('2d'),f=()=>{if(box.width!==v.videoWidth){box.width=v.videoWidth;box.height=v.videoHeight}g.drawImage(v,0,0);box.style.opacity=1;v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f)};
let W=0,H=0,gap=0,x=0,vel=0,goal=0,now=-1,near=false,raf=0,last=0,grab=null,over=false,held=0,moved=false,idle=performance.now();
const mod=(a,n)=>((a%n)+n)%n;
const lay=()=>{W=row.clientWidth;H=row.clientHeight;gap=cl(W*.02,12,46);it.forEach(o=>{o.w=o.el.offsetWidth;/* the frame shows the part that matters */const iw=Math.max(o.w,H*o.n);o.in.style.width=iw+'px';o.in.style.left=-(iw-o.w)*o.at+'px'});paint()};
const paint=()=>{const L=it.map((o,i)=>{const d=mod(i-x+N/2,N)-N/2,a=Math.min(1,Math.abs(d)),e=a*a*(3-2*a),s=1-(1-SMALL)*e;return{o,d,s,op:1-(1-DIM)*e,w:o.w*s}}).sort((a,b)=>a.d-b.d);let p=0;L.forEach(q=>{q.x=p;p+=q.w+gap});
 /* the middle of the window lies between the two pictures nearest to it */
 let k=L.findIndex(q=>q.d>0);if(k<1)k=L.length-1;const A=L[k-1],B=L[k],t=cl(-A.d/(B.d-A.d),0,1),mid=(A.x+A.w/2)*(1-t)+(B.x+B.w/2)*t;
 L.forEach(q=>{const X=q.x-mid+W/2,on=X<W+4&&X+q.w>-4;q.o.el.style.visibility=on?'visible':'hidden';if(!on)return;q.o.el.style.opacity=q.op.toFixed(3);q.o.el.style.transform=`translate3d(${X.toFixed(2)}px,${((1-q.s)*H/2).toFixed(2)}px,0) scale(${q.s.toFixed(4)})`});
 const n=mod(Math.round(x),N);if(n!==now){now=n;says.forEach((q,i)=>q.classList.toggle('on',i===n));it.forEach((o,i)=>o.b.setAttribute('aria-pressed',i===n))}};
/* the films wait until the pictures have arrived */
let ready=document.readyState==='complete';addEventListener('load',()=>{ready=true;films()});
const films=()=>ready&&it.forEach((o,i)=>{const on=near&&!document.hidden&&i===mod(Math.round(goal),N);if(on)wake(o);if(o.v)on?o.v.paused&&o.v.play().catch(()=>{}):o.v.pause()});
const to=g=>{goal=g;films();run()};
const step=t=>{raf=0;const d=Math.min(.04,(t-last)/1000||.016);last=t;if(!grab){const k=5.2;for(let i=0;i<4;i++){vel+=(k*k*(goal-x)-2*k*vel)*d/4;x+=vel*d/4}if(Math.abs(goal-x)<.0005&&Math.abs(vel)<.001){x=goal;vel=0}if(calm){x=goal;vel=0}}paint();if(near&&(grab||x!==goal))raf=requestAnimationFrame(step)};
const run=()=>{if(!raf&&near){last=performance.now();raf=requestAnimationFrame(step)}};
const touch=()=>{idle=performance.now()+7000};
if(!calm)setInterval(()=>{if(near&&!document.hidden&&!grab&&!over&&!row.querySelector(':focus-visible')&&!document.querySelector('dialog[open]')&&performance.now()-idle>5200){idle=performance.now();to(Math.round(goal)+1)}},250);
const reach=()=>{const i=mod(Math.round(x),N),j=mod(i+1,N);return(it[i].w+it[j].w)/2*.86+gap};
row.addEventListener('pointerenter',e=>over=e.pointerType==='mouse');row.addEventListener('pointerleave',()=>{over=false;idle=Math.max(idle,performance.now()-2600)});
row.addEventListener('pointerdown',e=>{if(e.button)return;grab={x:e.clientX,t:e.timeStamp,v:0,far:0,id:e.pointerId};moved=false;vel=0});
addEventListener('pointermove',e=>{if(!grab||e.pointerId!==grab.id)return;const d=grab.x-e.clientX,r=reach(),q=Math.max(1,e.timeStamp-grab.t);grab.far+=Math.abs(d);if(grab.far>6&&!moved){moved=true;row.setPointerCapture(grab.id);run()}x+=d/r;grab.v=grab.v*.6+d/r/q*1000*.4;grab.x=e.clientX;grab.t=e.timeStamp});
const drop=e=>{if(!grab||e.pointerId!==grab.id)return;const v=e.timeStamp-grab.t>90?0:grab.v;grab=null;touch();if(moved){vel=cl(v,-5,5);to(Math.round(x+cl(v*.22,-1,1)))}};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
/* a tap on a picture at the side brings it to the middle, by the shorter way */
it.forEach((o,i)=>{o.b.addEventListener('click',()=>{if(moved)return;touch();const g=Math.round(goal);to(g+mod(i-g+N/2,N)-N/2)});o.b.addEventListener('focus',()=>{if(!o.b.matches(':focus-visible'))return;const g=Math.round(goal);row.scrollLeft=0;to(g+mod(i-g+N/2,N)-N/2)})});
row.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();touch();const g=Math.round(goal)+d;to(g);it[mod(g,N)].b.focus({preventScroll:true})});
let sum=0,rest=0;row.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();touch();clearTimeout(rest);rest=setTimeout(()=>{sum=0;held=0},140);sum+=e.deltaX;if(!held&&Math.abs(sum)>40){held=1;to(Math.round(goal)+Math.sign(sum))}},{passive:false});
row.addEventListener('scroll',()=>row.scrollLeft=0);row.addEventListener('dragstart',e=>e.preventDefault());
new IntersectionObserver(e=>{near=e.at(-1).isIntersecting;films();if(near)run()},{threshold:.15}).observe(row);document.addEventListener('visibilitychange',films);
addEventListener('resize',lay);tall.addEventListener('change',lay);document.fonts&&document.fonts.ready.then(lay);lay();
})();
