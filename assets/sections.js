(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
/* Two playing videos make Chrome slow the whole page down to 30 frames. So the clips play out of sight and are drawn onto a
   canvas; the page keeps its full frame rate. They load and play only while they can be seen */
/* iPhones and iPads show the clip itself, they do that with next to no work and do not slow down */
const finger=matchMedia('(hover:none),(max-width:820px)').matches;
const ios=window.CSS&&CSS.supports('-webkit-touch-callout','none');
const screen=v=>{if(calm||ios||!v.requestVideoFrameCallback)return v;const c=document.createElement('canvas'),g=c.getContext('2d');/* see-through until the first frame, so the still picture behind it shows */c.style.background=`url(${v.poster}) center/cover`;v.after(c);v.style.visibility='hidden';c.clip=v;
 const f=()=>{if(v.videoWidth&&c.width!==v.videoWidth){c.width=v.videoWidth;c.height=v.videoHeight}g.drawImage(v,0,0);v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f);return c};
const roll=(el,on)=>{const v=el&&(el.clip||el);if(!v||v.tagName!=='VIDEO')return;if(on&&!calm){if(!v.src)v.src=v.dataset.src;if(v.paused)v.play().catch(()=>{})}else if(!v.paused)v.pause()};
/* a spring without bounce. It keeps its speed when the target changes on the way, so nothing ever snaps. w = how quick */
const spring=w=>({x:0,v:0,t:0,step(d){const a=w*w*(this.t-this.x)-2*w*this.v;this.v+=a*d;this.x+=this.v*d;return this.x},put(x){this.x=this.t=x;this.v=0}});
/* one clock for both sections, it sleeps when neither is on screen */
const jobsOn=new Set();let raf=0,last=0;
const tick=t=>{const d=Math.min(.05,(t-last)/1000||.016);last=t;const n=Math.ceil(d/.009);jobsOn.forEach(f=>f(d/n,n,t/1000));raf=jobsOn.size?requestAnimationFrame(tick):0};
const live=(el,f,seen)=>new IntersectionObserver(e=>{const on=e.at(-1).isIntersecting;seen&&seen(on);if(calm)return;on?jobsOn.add(f):jobsOn.delete(f);if(jobsOn.size&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}},{rootMargin:finger?'-1px 0px':'-1px 0px 12% 0px'}).observe(el);

/* ---------- services: one pair of prints glides from word to word, the picture changes on the way ---------- */
const svc=$('.svc'),pin=$('.svc-pin'),stage=$('.svc-stage'),list=$('.svc ul'),words=$$('.svc li button'),notes=$$('.svc-note p'),step=matchMedia('(hover:none),(max-width:820px)');
const duo=$$('.duo').map((el,i)=>({el,side:i?1:-1,shape:[...$('.skin',el).children].map(q=>q.getAttribute('width')/q.getAttribute('height')),pics:[...$('.skin',el).children].map(q=>q.tagName==='VIDEO'?screen(q):q),sw:spring(i?6:6.6),sh:spring(i?6:6.6),x:spring(i?5.6:6.4),y:spring(i?5.6:6.4),rx:spring(9),ry:spring(9),cx:0}));
let now=-1,near=false,top=1,spots=[],mx=0,my=0;
const place=jump=>{const p=spots[now];if(!p)return;duo.forEach(c=>{const s=p[c.side<0?0:1];['x','y','sw','sh'].forEach((k,i)=>{c[k].t=s[i];if(jump||calm)c[k].put(s[i])})});if(calm)draw(0,0,0)};
/* each piece is shown whole, in the shape it was made in: a reel stands upright, a website lies flat. All get about the same area */
const lay=()=>{const phone=step.matches,W=stage.clientWidth,fs=parseFloat(getComputedStyle(words[0]).fontSize),cs=getComputedStyle(pin),/* what is left for the prints once the words and the lines below them have their place */free=()=>{list.style.paddingTop='0px';return pin.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-2*(parseFloat(cs.rowGap)||0)-$('.svc .bar').offsetHeight-$('.svc-end').offsetHeight-list.offsetHeight},top0=phone?Math.max(90,Math.min(innerHeight*.33,W*.74,calm?1e4:free()/1.1)):0;list.style.paddingTop=phone?top0*1.1+'px':'';
 const b=stage.getBoundingClientRect(),H=stage.clientHeight,R=words.map(q=>{const r=q.getBoundingClientRect();return{x:r.left-b.left+r.width/2,y:r.top-b.top+r.height/2,w:r.width/2,h:r.height}});
 spots=R.map((r,i)=>{const [a,z]=duo.map(c=>c.shape[i]);if(phone){/* side by side above the words */
   let A=[a,z].map(q=>[Math.sqrt(q),1/Math.sqrt(q)]);const k=Math.min(W*.9/(A[0][0]+A[1][0]),top0*.96/Math.max(A[0][1],A[1][1]));A=A.map(q=>q.map(v=>v*k));const gap=W*.035,l=(W-A[0][0]-A[1][0]-gap)/2;
   return[[l+A[0][0]/2,top0*.49,...A[0]],[W-l-A[1][0]/2,top0*.53,...A[1]]]}
  return[-1,1].map((s,j)=>{const q=[a,z][j];let w=fs*2.3*Math.sqrt(q),h=w/q,x,y;for(let n=0;n<3;n++){/* clear of the word itself and of longer neighbours the print would touch; if the side is narrow it gets smaller, never cut */
   y=cl(r.y+s*h*.05,h*.5,Math.max(h*.5,H-h*.5));const reach=Math.max(...R.filter(o=>Math.abs(o.y-y)<h/2+o.h*.36).map(o=>o.w)),room=Math.min(r.x,W-r.x)-reach-W*.014-h*.055,k=Math.min(1,Math.max(.45,(room+W*.012)/w));w*=k;h*=k;x=r.x+s*(reach+W*.014+h*.055+w/2)}return[x,y,w,h]})});place(true)};
const show=i=>{duo.forEach(c=>{const v=c.pics[i];v.style.zIndex=++top;if(!calm)v.animate([{opacity:0,transform:'scale(1.07)'},{opacity:1,transform:'none'}],{duration:620,easing:'cubic-bezier(.23,1,.32,1)'});c.pics.forEach((q,k)=>roll(q,near&&k===i))})};
const pick=i=>{if(i===now)return;const first=now<0;now=i;words.forEach((w,k)=>w.classList.toggle('on',k===i));notes.forEach((n,k)=>n.classList.toggle('on',k===i));show(i);place(first);if(step.matches&&!first)duo.forEach(c=>{c.y.v-=150;c.x.v+=c.side*60})};
const draw=(d,n,t)=>{duo.forEach((c,i)=>{for(let k=0;k<n;k++){c.x.step(d);c.y.step(d);c.rx.step(d);c.ry.step(d);c.sw.step(d);c.sh.step(d)}
 /* leans with its own speed, drifts a little when at rest, turns towards the cursor */
 c.rx.t=cl(-c.y.v*.02,-16,16)-my*5;c.ry.t=cl(c.x.v*.02,-16,16)+mx*7;const w=c.sw.x,h=c.sh.x,f=calm?0:1,bob=Math.sin(t*.85+i*2.4)*Math.min(w,h)*.045*f;if(Math.abs(w-c.pw)+Math.abs(h-c.ph)>.05||!c.pw){c.pw=w;c.ph=h;c.el.style.width=w.toFixed(1)+'px';c.el.style.height=h.toFixed(1)+'px'}const sway=Math.sin(t*.62+i*1.7)*1.3*f;
 c.el.style.transform=`translate3d(${(c.x.x-w/2).toFixed(2)}px,${(c.y.x-h/2+bob).toFixed(2)}px,0) perspective(900px) rotateX(${c.rx.x.toFixed(2)}deg) rotateY(${c.ry.x.toFixed(2)}deg) rotate(${(c.side*(i?4.5:5.5)+sway+cl(c.x.v*.006,-5,5)).toFixed(2)}deg)`})};
const goTo=i=>{const y=svc.getBoundingClientRect().top+scrollY,room=svc.offsetHeight-innerHeight;scrollTo({top:y+room*(i+.5)/words.length,behavior:'smooth'})};
words.forEach((w,i)=>{w.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'&&!step.matches)pick(i)});w.addEventListener('focus',()=>{if(!step.matches||w.matches(':focus-visible'))pick(i)});w.onclick=()=>step.matches&&!calm?goTo(i):pick(i)});
live(pin,draw,on=>{near=on;if(on)duo.forEach(c=>c.el.classList.add('in'));duo.forEach(c=>c.pics.forEach((q,k)=>roll(q,on&&k===now)))});

/* ---------- work: the pieces pass in front of the text on a shallow arc, moved by the scroll and by the cursor ---------- */
const work=$('.work'),hold=$('.work-pin'),jobs=$$('.job').map((el,i)=>({el,v:(q=>q&&screen(q))($('video',el)),z:spring(8),tx:spring(8),ty:spring(8),lean:[2.4,-1.6,1.4,-2.2,2,-1.2][i%6],on:false})),go=spring(10),push=spring(4.5);
let W=0,H=0,span=0,hot=-1,from=0,room=1;
const lay2=()=>{W=document.documentElement.clientWidth;H=innerHeight;const gap=W*(W<=820?.1:.085);let x=0;jobs.forEach((j,i)=>{j.w=j.el.offsetWidth;j.h=j.el.offsetHeight;if(i)x+=j.w/2;j.at=x;x+=j.w/2+gap});span=jobs[jobs.length-1].at;
 /* the section holds still once all of it has arrived; only then does the scroll move the pieces, forwards or backwards */
 const tall=hold.offsetHeight-H;room=Math.max(H*.9,(span+W*.92)/1.7);hold.style.top=Math.min(0,-tall)+'px';work.style.height=hold.offsetHeight+room+'px';from=work.getBoundingClientRect().top+scrollY+Math.max(0,tall);aim(true)};
const aim=jump=>{go.t=mix(W*.4,-span-W*.52,cl((scrollY-from)/room));if(jump===true)go.put(go.t)};
const draw2=(d,n,t)=>{aim();push.t=-mx*W*.035;for(let k=0;k<n;k++){go.step(d);push.step(d)}
 jobs.forEach((j,i)=>{const hov=hot===i;j.z.t=hov?70:hot>=0?-26:0;j.tx.t=hov?-j.py*7:0;j.ty.t=hov?j.px*9:0;for(let k=0;k<n;k++){j.z.step(d);j.tx.step(d);j.ty.step(d)}
  const x=j.at+go.x+push.x*(1+(i%3)*.35),u=cl(x/(W*.62),-1,1),y=W*(-.045+.085*u*u),bob=Math.sin(t*.78+i*1.9)*W*.0085,vis=Math.abs(x)<W*.5+j.w;
  if(vis!==j.on){j.on=vis;j.el.style.visibility=vis?'visible':'hidden';roll(j.v,vis)}if(!vis)return;
  j.el.style.zIndex=hov?9:'';j.el.style.transform=`perspective(1200px) translate3d(${(x-j.w/2).toFixed(2)}px,${(y-j.h/2+bob).toFixed(2)}px,${j.z.x.toFixed(2)}px) rotateX(${j.tx.x.toFixed(2)}deg) rotateY(${(-u*8+j.ty.x+cl(go.v*.004,-7,7)).toFixed(2)}deg) rotate(${(u*8.5+j.lean+Math.sin(t*.55+i*1.3)*1.1).toFixed(2)}deg)`})};
jobs.forEach((j,i)=>{j.px=j.py=0;const el=j.el;el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')hot=i});el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();j.px=cl((e.clientX-r.left)/r.width)*2-1;j.py=cl((e.clientY-r.top)/r.height)*2-1});el.addEventListener('pointerleave',()=>{if(hot===i)hot=-1})});
if(!calm)live(hold,draw2,on=>{if(on)jobs.forEach(j=>{const v=j.v&&(j.v.clip||j.v);if(v&&!v.src){v.preload='auto';v.src=v.dataset.src}});else jobs.forEach(j=>{roll(j.v,false);j.on=null;j.el.style.visibility='hidden'})});

addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
const scrolled=()=>{if(step.matches&&!calm){const s=svc.getBoundingClientRect();pick(Math.floor(cl(-s.top/Math.max(1,s.height-innerHeight),0,.999)*words.length))}};
addEventListener('scroll',scrolled,{passive:true});
let seenW=0;const all=()=>{lay();if(!calm)lay2();seenW=innerWidth};pick(0);all();scrolled();addEventListener('resize',()=>{/* on phones the address bar comes and goes while scrolling */if(!step.matches||innerWidth!==seenW)all()});document.fonts&&document.fonts.ready.then(all);
})();
