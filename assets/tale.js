/* four pictures, one evening: the scroll carries the visitor from the first search to the open door */
(()=>{
const tale=document.querySelector('.tale');if(!tale)return;
const $$=(s,r=tale)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);
const pin=tale.querySelector('.tale-pin'),told=$$('.told'),way=$$('.way ol a'),N=told.length;
/* phones in the pictures show a film. It plays out of sight and is drawn onto a canvas: a playing video in the page would hold all of it at 30 frames. iPhones show the film itself */
const ios=window.CSS&&CSS.supports('-webkit-touch-callout','none');
const sights=$$('.sight').map(el=>{const im=el.firstElementChild,n=el.dataset.film,o={el,im,film:null,on:false};if(!n||calm)return o;
 const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='none';v.dataset.src='assets/'+n+'.mp4';o.film=v;
 if(ios||!v.requestVideoFrameCallback){v.poster=im.src;im.replaceWith(v);o.im=v}
 else{const c=document.createElement('canvas'),g=c.getContext('2d');c.style.background=`url(${im.src}) var(--at) 50%/cover`;const f=()=>{if(v.videoWidth&&c.width!==v.videoWidth){c.width=v.videoWidth;c.height=v.videoHeight;c.style.background=''}if(o.on)g.drawImage(v,0,0);v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f);v.addEventListener('loadeddata',()=>{if(!c.parentNode){el.append(c);o.im=c;requestAnimationFrame(()=>{g.drawImage(v,0,0);im.remove()});paint(true)}},{once:true});o.next=c}
 return o});
const roll=()=>sights.forEach(s=>{const v=s.film;if(!v)return;if(s.on&&near&&!document.hidden){if(!v.src)v.src=v.dataset.src;if(v.paused)v.play().catch(()=>{})}else if(!v.paused)v.pause()});
let x=0,goal=0,raf=0,last=0,near=false,now=-1;
/* x runs from 0 to N-1; every picture rests around its whole number and changes in the middle between two */
const paint=()=>{const i=Math.round(x);sights.forEach((s,k)=>{const a=k?ease(cl((x-k+.5+.13)/.26)):1,gone=k<N-1&&x-k-.5>.13,on=a>0&&!gone;if(on!==s.on){s.on=on;s.el.classList.toggle('on',on);roll()}if(!on)return;s.el.style.opacity=a;/* slowly closer, towards the person */const z=1+(calm?0:cl((x-k+.63)/1.26)*(+s.el.dataset.push||.12));s.im.style.transform=`scale(${z.toFixed(4)})`});
 told.forEach((t,k)=>{const d=x-k,a=1-ease(cl((Math.abs(d)-.2)/.2)),on=a>0;t.classList.toggle('on',on);if(on){t.style.opacity=a;t.style.transform=calm?'':`translate3d(0,${(-d*60).toFixed(1)}px,0)`}});
 if(i!==now){now=i;way.forEach((w,k)=>{w.classList.toggle('on',k===i);k===i?w.setAttribute('aria-current','step'):w.removeAttribute('aria-current')})}};
const aim=()=>{const r=tale.getBoundingClientRect();goal=cl(-r.top/Math.max(1,r.height-innerHeight))*(N-1)};
const step=t=>{const d=Math.min(.05,(t-last)/1000||.016);last=t;x+=(goal-x)*(1-Math.exp(-d*(calm?60:11)));if(Math.abs(goal-x)<.0004)x=goal;paint();raf=x!==goal&&near?requestAnimationFrame(step):0};
const go=()=>{aim();if(!raf&&near){last=performance.now();raf=requestAnimationFrame(step)}};
addEventListener('scroll',go,{passive:true});addEventListener('resize',go);document.addEventListener('visibilitychange',roll);
new IntersectionObserver(e=>{near=e.at(-1).isIntersecting;roll();if(near)go()}).observe(tale);
/* the second and third picture are fetched once the first one stands */
addEventListener('load',()=>sights.forEach(s=>{if(s.film&&!s.film.src){s.film.preload='auto';s.film.src=s.film.dataset.src}}));
way.forEach((a,k)=>a.addEventListener('click',e=>{e.preventDefault();const r=tale.getBoundingClientRect();scrollTo({top:r.top+scrollY+(r.height-innerHeight)*k/(N-1),behavior:calm?'instant':'smooth'})}));
aim();x=goal;paint();
})();
