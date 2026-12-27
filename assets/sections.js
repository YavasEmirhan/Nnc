(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),soft=t=>t*t*(3-2*t);
/* videos load and play only while they are lit */
const roll=(box,on)=>{const v=box.querySelector('video');if(!v)return;if(on&&!calm){if(!v.src)v.src=v.dataset.src;if(v.paused)v.play().catch(()=>{})}else if(!v.paused)v.pause()};

/* ---------- services ---------- */
const svc=$('.svc'),stage=$('.svc-stage'),cardsBox=$('.cards'),words=$$('.svc li button'),notes=$$('.svc-note p'),cards=$$('.card'),ray=$('.ray'),step=matchMedia('(hover:none),(max-width:820px)');
let now=-1,near=false;
const lay=()=>{const H=innerHeight,ul=$('.svc ul'),fs=parseFloat(getComputedStyle(ul).fontSize),W=stage.clientWidth,phone=step.matches;
 let ph=Math.min(H*.31,W*.2,300);if(phone){ph=Math.min(H*(H<700?.22:.265),W*.58);ul.style.marginTop=ph+H*.05+'px'}else ul.style.marginTop='';
 const box=stage.getBoundingClientRect(),R=words.map(w=>{const r=w.getBoundingClientRect();return{x:r.left-box.left+r.width/2,y:r.top-box.top+r.height/2,w:r.width-fs*.24,h:r.height}}),head=(q=>{const r=q.getBoundingClientRect();return{y:r.top-box.top+r.height/2,w:r.width}})($('.svc h2')),memo=notes.map(n=>{const g=document.createRange();g.selectNodeContents(n);const r=g.getBoundingClientRect();return{y:r.top-box.top+r.height/2,w:r.width}});
 cards.forEach(c=>{const i=+c.dataset.i,s=c.dataset.s==='1'?1:-1,r=R[i],wide=c.classList.contains('wide');let h=wide?ph*.66:ph,w=wide?h*1.6:ph*.72;
  if(phone&&wide){w=Math.min(W*.5,ph*.95);h=w/1.6}
  /* stand clear of every word the card reaches up or down to */
  const reach=Math.max(...R.filter(q=>Math.abs(q.y-r.y)<h/2+fs*.42).concat([head,memo[i]].filter(q=>Math.abs(q.y-r.y)<h/2+30)).map(q=>q.w/2)),x=phone?W/2+s*(w/2+3+(wide?-2:4)):Math.min(Math.max(r.x+s*(reach+w/2+fs*.56),w/2-24),W-w/2+24),y=phone?ph/2+H*.018+(wide?s*h*.22:0):r.y,a=s*(phone?4:5.5);
  c.style.width=w+'px';c.style.height=h+'px';c._in=`translate(${x-w/2}px,${y-h/2}px) rotate(${a}deg)`;c._out=`translate(${x-w/2-s*(phone?30:70)}px,${y-h/2+(phone?24:0)}px) rotate(0deg) scale(.82)`;c.style.transform=i===now?c._in:c._out});
 lay.R=R;lay.fs=fs;beam()};
const beam=()=>{if(now<0||!lay.R)return;const r=lay.R[now],f=lay.fs,w=r.w+f*.5;ray.style.cssText=`left:${r.x-w/2}px;top:${r.y+f*.3}px;width:${w}px;height:${f*.17}px`};
const pick=i=>{if(i===now)return;now=i;words.forEach((w,k)=>w.classList.toggle('on',k===i));notes.forEach((n,k)=>n.classList.toggle('on',k===i));
 cards.forEach(c=>{const on=+c.dataset.i===i;c.classList.toggle('on',on);c.style.transform=on?c._in:c._out;roll(c,on&&near)});beam()};
const goTo=i=>{const top=svc.getBoundingClientRect().top+scrollY,run=svc.offsetHeight-innerHeight;scrollTo({top:top+run*(i+.5)/words.length,behavior:'smooth'})};
words.forEach((w,i)=>{w.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'&&!step.matches)pick(i)});w.addEventListener('focus',()=>{if(!step.matches||w.matches(':focus-visible'))pick(i)});w.onclick=()=>step.matches&&!calm?goTo(i):pick(i)});
new IntersectionObserver(e=>{near=e[0].isIntersecting;cards.forEach(c=>roll(c,near&&+c.dataset.i===now))},{rootMargin:'15% 0px'}).observe(svc);

/* ---------- work ---------- */
const work=$('.work'),run=$('.run'),pin=$('.pin'),pcs=$$('.pc'),cone=$('.cone'),lh=$('.lh'),cap=$('.cap span'),names=pcs.map(p=>p.getAttribute('aria-label')),N=pcs.length;
let P=[],lamp={},pos=0,want=0,hov=-1,lit=-1,strip=false,raf=0,seen=false,X=0;
const set=()=>{const W=pin.clientWidth,H=pin.clientHeight;strip=W<=820;const phone=strip;
 const L=phone?H*.2:H*.3;lh.style.cssText=`height:${L}px;left:${W/2-L*.1358}px;top:${H-L+2}px`;lamp={x:W/2,y:H-L*.772};
 if(phone){const ph=Math.min(H*(H<700?.41:.46),W*1.25,520),top=Math.max(H*.08+(W>600?128:116),(lamp.y-ph)*.62);let x=0;P=pcs.map((c,i)=>{const w=ph*(c.classList.contains('post')?.8:.5625);if(i)x+=w/2;const q={x,y:top+ph/2,w,h:ph,a:0};x+=w/2+16;return q})}
 else{const ph=Math.min(H*.37,W*.21),rx=Math.min(W*.42,H*.88),ry=Math.min(lamp.y-ph/2-Math.max(28,H*.05),rx*1.12);
  P=pcs.map((c,i)=>{const t=[-64,-33,0,33,64][i]*Math.PI/180;return{x:W/2+Math.sin(t)*rx,y:lamp.y-Math.cos(t)*ry,w:ph*(c.classList.contains('post')?.8:.5625),h:ph,a:[-9,-4.5,0,4.5,9][i]}})}
 P.forEach((q,i)=>{pcs[i].style.width=q.w+'px';pcs[i].style.height=q.h+'px'});aim();paint()};
const aim=()=>{const r=run.getBoundingClientRect(),H=innerHeight,p=calm?.5:cl(-r.top/Math.max(1,r.height-H)),f=p*(N-1)*1.04-.02,i=Math.floor(cl(f,0,N-1.001));want=hov>=0?hov:cl(i+soft(cl((f-i-.28)/.44)),0,N-1);
 root.classList.toggle('night',work.getBoundingClientRect().top<H*.56);
 if(step.matches&&!calm){const s=svc.getBoundingClientRect();pick(Math.floor(cl(-s.top/Math.max(1,s.height-H),0,.999)*words.length))}
 go()};
const paint=()=>{const i=Math.min(N-2,Math.floor(pos)),f=pos-i,A=P[i],B=P[i+1];if(!A)return;const cx=A.x+(B.x-A.x)*f;X=strip?pin.clientWidth/2-cx:0;
 const ang=q=>strip?-Math.PI/2:Math.atan2(q.y-lamp.y,q.x-lamp.x),len=q=>strip?lamp.y-q.y:Math.hypot(q.x-lamp.x,q.y-lamp.y),a=ang(A)+(ang(B)-ang(A))*f,l=(len(A)+(len(B)-len(A))*f+A.h*.5)*(strip?1.12:1.28),h=A.h*(strip?1.05:1.02);
 cone.style.width=l+'px';cone.style.height=h+'px';cone.style.transform=`translate(${lamp.x}px,${lamp.y-h/2}px) rotate(${a}rad)`;
 let best=0,top=-1;P.forEach((q,k)=>{const v=soft(1-cl(Math.abs(pos-k)/.72));if(v>top){top=v;best=k}const s=1+.07*v,c=pcs[k];c.style.transform=`translate(${q.x+X-q.w/2}px,${q.y-q.h/2}px) rotate(${q.a}deg) scale(${s})`;c.style.setProperty('--dark',(.74*(1-v)).toFixed(3));c.style.zIndex=v>.5?2:1;roll(c,seen&&v>.35)});
 if(best!==lit){lit=best;cap.textContent=names[best]}};
const tick=()=>{raf=0;const d=want-pos;pos=Math.abs(d)<.0015||calm?want:pos+d*.14;paint();if(pos!==want)go()};
const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const reach=i=>{const top=run.getBoundingClientRect().top+scrollY,room=run.offsetHeight-innerHeight;scrollTo({top:top+room*cl((i+.02)/((N-1)*1.04)),behavior:'smooth'})};
pcs.forEach((c,i)=>{c.addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||strip)return;hov=i;aim()});c.addEventListener('pointerleave',()=>{if(hov===i){hov=-1;aim()}});c.addEventListener('focus',()=>{if(c.matches(':focus-visible')){hov=i;aim()}});c.addEventListener('blur',()=>{hov=-1;aim()});c.onclick=()=>{if(strip&&!calm)reach(i);else{hov=i;aim()}}});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;paint()},{rootMargin:'10% 0px'}).observe(pin);
addEventListener('wheel',()=>{if(hov>=0){hov=-1;aim()}},{passive:true});addEventListener('scroll',aim,{passive:true});
const all=()=>{lay();set()};addEventListener('resize',all);pick(0);all();document.fonts&&document.fonts.ready.then(all);
})();
