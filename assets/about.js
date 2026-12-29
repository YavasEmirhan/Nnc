(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],tower=$('.tower'),stage=$('.stage'),door=$('.door'),dw=$('.wall',door),hello=$('.hello'),warm=$('.warm'),climb=$('.climb'),stairs=$('.stairs'),spin=$('img',stairs),head=$('.head'),rooms=$$('.room'),walls=rooms.map(r=>$('.wall',r)),end=$('.end'),say=$('.stage>.bar p');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,soft=t=>t*t*(3-2*t);
/* first the door, then the way up in the order it is walked */
const wake=async()=>{const first=$('img',door);if(!first.complete)await new Promise(r=>{first.onload=first.onerror=r;setTimeout(r,5000)});for(const i of $$('img[data-src]',tower)){i.src=i.dataset.src;i.removeAttribute('data-src');await i.decode().catch(()=>{})}const l=$('.lens img');if(l)l.loading='eager'};
let W=0,H=0,iw=0,ih=0,inside=false,len=0,pos=0,vel=0,raf=0,last=0,clock=0,seen=true,mx=0,my=0,sx=0,sy=0;
/* one scroll, in window heights: ENTER = through the door, then STEP for every floor */
const ENTER=.78,STEP=.36,TAIL=.12,DX=.735,DY=.44;/* the middle of the open door in its picture */
const steps=()=>rooms.length+(inside?1:0);
/* the wall with the name in the middle; wide windows also get something of the porthole or the window */
const at=r=>parseFloat(r.style.getPropertyValue('--c'))-(W>900&&/-[16]\./.test($('img',r).getAttribute('src')||$('img',r).dataset.src)?.06:0);
const crop=c=>{const f=W/iw;return-cl(c-f/2,0,1-f)*iw};
const size=()=>{W=stage.clientWidth;H=innerHeight;
 /* the lamp room is the last floor when the whole contact scene fits into the window, otherwise it follows below */
 if(!calm){const fits=W>900&&H>=600;if(fits!==inside||!end.parentNode){inside=fits;if(inside){stage.append(end);end.classList.add('lamproom')}else{tower.after(end);end.classList.remove('lamproom');end.style.cssText=''}}
  if(inside&&end.scrollHeight>H+2&&H<700){inside=false;tower.after(end);end.classList.remove('lamproom');end.style.cssText=''}}
 iw=Math.max(W,H*16/9);ih=iw*9/16;len=ENTER+STEP*steps()+TAIL;if(calm){[door,...rooms].forEach((r,i)=>{const w=$('.wall',r);w.style.transform=`translate(${i?crop(at(r)):-cl(DX*iw-W*(W>900?.73:.5),0,iw-W)}px,0)`});return}
 tower.style.height=(1+len)*H+'px';end.at=inside?()=>tower.offsetTop+len*H:null;sky();walls.forEach((w,i)=>{w.style.transform=`translate(${crop(at(rooms[i])).toFixed(1)}px,${((H-ih)/2).toFixed(1)}px)`})};
/* a few stars that twinkle over the ones in the picture, only in the open sky beside the tower */
const cv=$('canvas',door),g=cv.getContext('2d');let S=[];
const sky=()=>{const d=Math.min(1.5,devicePixelRatio||1);cv.width=iw*.5*d;cv.height=ih*.53*d;let q=11;const r=()=>(q=(q*16807)%2147483647)/2147483647;S=Array.from({length:90},()=>[r()*.94*cv.width,Math.pow(r(),1.25)*.9*cv.height,(.5+Math.pow(r(),4)*1.3)*d,r()*6.3,.6+r()*1.8])};
const stars=()=>{g.clearRect(0,0,cv.width,cv.height);g.fillStyle='#dfe9ff';for(const [x,y,r,p,f] of S){const a=Math.sin(clock*f+p);if(a<0)continue;g.globalAlpha=a*a*.85;g.beginPath();g.arc(x,y,r,0,6.3);g.fill()}};
let told='';const tell=t=>{if(t===told)return;told=t;say.animate([{opacity:0},{opacity:1}],{duration:380,easing:'ease-out'});say.textContent=t};
const show=(e,v)=>{const s=v?'visible':'hidden';if(e._v!==s){e._v=s;e.style.visibility=s}};
const draw=()=>{const p=pos,e=cl((p-.06)/(ENTER-.16)),k=soft(e),z=Math.pow(5.2,k),inn=cl((e-.5)/.3),up=cl((p-ENTER)/STEP,0,steps());
 /* the door comes closer, its light fills the window, and we are inside */
 show(door,inn<1||warm._o>0);if(e<1){const small=W<=900,x0=-cl(DX*iw-W*(small?.5:.73),0,iw-W),y0=small?Math.min(0,H-ih):(H-ih)/2,cx=x0+DX*iw,cy=y0+DY*ih,tx=mix(cx,W/2,k),ty=mix(cy,H/2,k),px=-sx*7*(1-k),py=-sy*5*(1-k);dw.style.transform=`translate3d(${(tx-DX*iw*z+px).toFixed(2)}px,${(ty-DY*ih*z+py).toFixed(2)}px,0) scale(${z.toFixed(4)})`;if(p<.5)stars()}
 hello.style.opacity=1-cl(e/.34);hello.style.transform=`translate3d(${(-k*W*.05).toFixed(1)}px,0,0)`;show(hello,e<.36);
 warm._o=soft(cl((e-.36)/.3))*(1-soft(cl((e-.7)/.3)));warm.style.opacity=warm._o.toFixed(3);
 show(climb,e>.6);door.style.opacity='';climb.style.opacity=soft(cl((e-.6)/.2)).toFixed(3);
 /* each floor holds still for a moment before the next one comes down */
 const i=Math.floor(up),q=up-i,at=Math.min(steps(),i+soft(cl((q-.26)/.74)));
 const place=(el,n)=>{const d=at-n,on=Math.abs(d)<1.6;/* the next floor is made ready before it is needed */show(el,on&&e>.55);if(on)el.style.transform=`translate3d(0,${(d*H).toFixed(2)}px,0)`;return on};
 if(place(stairs,0)){const a=-7+(p-.5)*17,s=1.02+cl((p-.5)/1.2)*.16;spin.style.transform=`translate(-50%,-50%) translate3d(${(-sx*6).toFixed(1)}px,${(ih*.12).toFixed(1)}px,0) rotate(${a.toFixed(3)}deg) scale(${s.toFixed(4)})`}
 rooms.forEach((r,n)=>place(r,n+1));if(inside&&place(end,rooms.length+1))end.style.setProperty('--slab',cl(Math.abs(at-rooms.length-1)*7).toFixed(2));
 tell(at<.5?'Rooted in Chicago':inside&&at>rooms.length+.5?'Let’s talk about your project':'Our Creative Collective')};
const frame=t=>{raf=0;if(!seen)return;const d=last?Math.min(.05,(t-last)/1000):0;last=t;clock+=d;const want=cl((scrollY-tower.offsetTop)/H,0,len);for(let k=0;k<4;k++){vel+=(150*(want-pos)-24.5*vel)*d/4;pos+=vel*d/4}if(Math.abs(want-pos)<.0002&&Math.abs(vel)<.0004){pos=want;vel=0}
 sx+=(mx-sx)*Math.min(1,d*3);sy+=(my-sy)*Math.min(1,d*3);draw();raf=requestAnimationFrame(frame)};
if(calm)document.documentElement.classList.add('still');
size();wake();if(calm){addEventListener('resize',size);return}
/* a jump by the menu lands without the way in between */
const settle=()=>{const w=cl((scrollY-tower.offsetTop)/H,0,len);if(Math.abs(w-pos)>1.6){pos=w;vel=0}};addEventListener('scroll',settle,{passive:true});settle();
let lw=innerWidth;addEventListener('resize',()=>{if(W<=900&&innerWidth===lw)return;lw=innerWidth;size()});document.fonts&&document.fonts.ready.then(size);
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen&&!raf){last=0;raf=requestAnimationFrame(frame)}},{rootMargin:'4% 0px'}).observe(tower);
raf=requestAnimationFrame(frame);
})();
