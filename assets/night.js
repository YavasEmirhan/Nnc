/* the drifting row and the list with its frame */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:860px),(max-aspect-ratio:4/5)');
/* two videos playing in sight make Chrome drop to 30 frames for the whole page: they play out of sight and are drawn onto a canvas. iPhones show the clip itself */
const ios=window.CSS&&CSS.supports('-webkit-touch-callout','none'),src=new Map;
const clip=n=>{if(src.has(n))return src.get(n);const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='none';const o={v,seen:new Set,cans:new Set,n};src.set(n,o);
 const draw=()=>{o.seen.forEach(c=>{if(c.tagName!=='CANVAS')return;if(c.width!==v.videoWidth){c.width=v.videoWidth;c.height=v.videoHeight}c.getContext('2d').drawImage(v,0,0)});v.requestVideoFrameCallback(draw)};if(!ios&&v.requestVideoFrameCallback)v.requestVideoFrameCallback(draw);return o};
const state=o=>{const on=o.seen.size&&!calm&&!document.hidden;if(on){if(!o.v.src)o.v.src='assets/'+o.n+'.mp4';if(o.v.paused)o.v.play().catch(()=>{})}else if(!o.v.paused)o.v.pause()};
const eye=new IntersectionObserver(es=>es.forEach(e=>{const o=clip(e.target.dataset.clip);e.isIntersecting&&e.target.dataset.off!=='1'?o.seen.add(e.target):o.seen.delete(e.target);if(e.target.tagName==='VIDEO'){if(e.isIntersecting&&!calm){if(!e.target.src)e.target.src='assets/'+o.n+'.mp4';e.target.play().catch(()=>{})}else e.target.pause()}else state(o)}),{rootMargin:'0px 80px'});
document.addEventListener('visibilitychange',()=>src.forEach(state));
const make=(n,r)=>{const f=n.startsWith('*');n=f?n.slice(1):n;let e;if(!f){e=new Image;e.src='assets/'+n+'.webp';e.alt='';e.decoding='async'}else{e=document.createElement(ios?'video':'canvas');if(ios){e.muted=e.loop=e.playsInline=true;e.setAttribute('muted','');e.setAttribute('playsinline','');e.poster='assets/'+n+'.jpg'}e.style.background=`url(assets/${n}.jpg) center/cover`;e.dataset.clip=n;eye.observe(e)}return e};
/* ---- the row ---- */
const reel=$('.drift'),ul=$('ul',reel),first=$$('li',ul);first.forEach(l=>{const n=l.dataset.pic;l.replaceChildren(make(n))});
if(!calm){let W=0,x=0,v=0,push=0,over=false,grab=null,last=0,y=scrollY,raf=0,near=true;
 const fill=()=>{ul.style.transform='';$$('li.again',ul).forEach(l=>{const c=l.firstChild;c.dataset.clip&&(eye.unobserve(c),clip(c.dataset.clip).seen.delete(c));l.remove()});W=first.reduce((s,l)=>s+l.offsetWidth+parseFloat(getComputedStyle(l).marginRight),0);let n=0,have=W;while(have<innerWidth+W){const s=first[n++%first.length],l=s.cloneNode(false);l.classList.add('again');l.setAttribute('aria-hidden','true');l.append(make(s.dataset.pic));ul.append(l);have+=s.offsetWidth+parseFloat(getComputedStyle(s).marginRight)}};
 const step=t=>{raf=0;const d=Math.min(50,t-last||16)/1000;last=t;const want=grab?0:over?10:34*Math.max(.8,Math.min(1.7,innerWidth/1440));v+=(want-v)*Math.min(1,d*4);push*=Math.exp(-d*3.2);x+=(v+push)*d;x=((x%W)+W)%W;ul.style.transform=`translate3d(${-x}px,0,0)`;if(near)raf=requestAnimationFrame(step)};
 fill();x=0;addEventListener('resize',()=>{const k=x/W;fill();x=k*W});new IntersectionObserver(e=>{near=e[0].isIntersecting;if(near&&!raf){last=0;raf=requestAnimationFrame(step)}}).observe(reel);
 addEventListener('scroll',()=>{const d=scrollY-y;y=scrollY;if(near&&!grab)push=Math.max(-900,Math.min(900,push+d*2.2))},{passive:true});
 reel.addEventListener('pointerenter',e=>over=e.pointerType==='mouse');reel.addEventListener('pointerleave',()=>over=false);
 reel.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;grab={x:e.clientX,t:e.timeStamp,v:0};push=0;v=0;reel.setPointerCapture(e.pointerId)});reel.addEventListener('pointermove',e=>{if(!grab)return;const d=grab.x-e.clientX,q=Math.max(1,e.timeStamp-grab.t);x+=d;grab.v=grab.v*.6+d/q*1000*.4;grab.x=e.clientX;grab.t=e.timeStamp});const drop=()=>{if(!grab)return;push=Math.max(-2600,Math.min(2600,grab.v));grab=null};reel.addEventListener('pointerup',drop);reel.addEventListener('pointercancel',drop);
 push=420}
requestAnimationFrame(()=>requestAnimationFrame(()=>reel.classList.add('in')));
/* ---- the list ---- */
const items=$$('.list li'),see=$('.see'),frame=$('.frame'),pics=new Map;let now=null;
const show=li=>{const n=li.dataset.pic,r=+li.dataset.r;if(!pics.has(n)){const e=make(n);if(e.dataset.clip)e.dataset.off='1';frame.append(e);pics.set(n,e);e.offsetWidth}
 pics.forEach((e,k)=>{const on=k===n;e.classList.toggle('on',on);if(e.dataset.clip){e.dataset.off=on?'0':'1';eye.unobserve(e);if(!on){const o=clip(e.dataset.clip);o.seen.delete(e);state(o)}else eye.observe(e)}});
 if(small.matches){frame.style.setProperty('--ar',r);$('.fold>div',li).prepend(frame)}else{if(frame.parentNode!==see)see.append(frame);const W=see.clientWidth,H=see.clientHeight,w=Math.min(W,H*r);frame.style.setProperty('--fw',w+'px');frame.style.setProperty('--fh',w/r+'px')}};
const open=(li,keep)=>{if(now&&now!==li||!li){const o=now;o.classList.remove('open');$('button',o).setAttribute('aria-expanded','false')}if(li){li.classList.add('open');$('button',li).setAttribute('aria-expanded','true');show(li)}now=li};
items.forEach(li=>$('button',li).addEventListener('click',()=>{if(now===li){if(small.matches)open(null);return}const y=li.getBoundingClientRect().top;open(li);/* on phones the item above closes: the tapped one stays under the finger */if(small.matches){let k=0;const f=()=>{const d=li.getBoundingClientRect().top-y;if(Math.abs(d)>.5)scrollBy({top:d,behavior:'instant'});if(k++<36)requestAnimationFrame(f)};f()}}));
open(items[0]);const again=()=>now&&show(now);addEventListener('resize',again);small.addEventListener('change',again);addEventListener('load',again);
})();
