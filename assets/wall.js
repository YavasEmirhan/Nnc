/* The wall in the footer. The lamps come on one after the other when the card is first seen, now and then one of them stutters, and once somebody comes out of the dark, sprays a gold heart beside our name and leaves.
   The picture is lit; three soft dark layers (one for each lamp) lie over everything, a lamp that is off is its layer at full strength. All positions are pixels of the wall, 4704 x 2232; the picture has another UP pixels of bricks on top. */
(()=>{
const card=document.querySelector('.shore'),wall=card&&card.querySelector('.wall');if(!wall)return;
const img=wall.querySelector('picture img'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,W=4704,H=2232,PX=30,PY=-216,UP=400,HEART=[2120,880,480,560];
/* the film shows only the part of the wall where something happens. A phone sees less of the wall and gets a smaller piece */
const FILM={wide:['assets/wall-heart.mp4',1650,470,2400,1762.5],tall:['assets/wall-heart-p.mp4',1650,470,1005,1348.4]};
const upright=()=>getComputedStyle(img).objectFit!=='cover',ios=window.CSS&&CSS.supports('-webkit-touch-callout','none'),touch=matchMedia('(hover:none)').matches;
const add=(t,c)=>{const e=document.createElement(t);e.className=c;return e},put=(e,x,y,w,h)=>Object.assign(e.style,{left:x/W*100+'%',top:y/H*100+'%',width:w/W*100+'%',height:h/H*100+'%'});
const fx=add('div','fx'),heart=add('img','love'),off=[1,2,3].map(i=>{const e=add('i','off');e.style.backgroundImage=`url(assets/wall-b-off-${i}.webp)`;return e});
fx.setAttribute('aria-hidden','true');heart.alt='';fx.append(heart,...off);wall.append(fx);put(heart,...HEART);
/* where the picture lies in the card */
const size=()=>{const cw=wall.clientWidth,ch=wall.clientHeight;let S;if(upright()){S=cw/2620;Object.assign(fx.style,{left:-PX*S+'px',top:-PY*S+'px'})}else{S=Math.max(cw/W,ch/(H+UP));Object.assign(fx.style,{left:'0px',top:(ch-(H+UP)*S)*.46+UP*S+'px'})}fx.style.width=W*S+'px';fx.style.height=H*S+'px'};
/* ---------- the visitor: a film that begins and ends on the bare wall, so nobody sees it come or go */
let film=null,view=null,seen=false,started=false,state=0;/* 0 not yet, 1 playing, 2 done */
const load=()=>{if(film||calm)return;const[u,...b]=FILM[upright()?'tall':'wide'];film=document.createElement('video');film.muted=film.playsInline=true;film.setAttribute('muted','');film.setAttribute('playsinline','');film.preload='auto';film.disablePictureInPicture=true;
 /* a film of 24 pictures a second can slow the whole page down to its own pace. Drawn onto a canvas it does not. iPhones do not have the problem and show it directly */
 if(!ios&&film.requestVideoFrameCallback){view=add('canvas','guest');const g=view.getContext('2d'),f=()=>{if(view.width!==film.videoWidth){view.width=film.videoWidth;view.height=film.videoHeight}g.drawImage(film,0,0);view.style.opacity=1;film.requestVideoFrameCallback(f)};film.requestVideoFrameCallback(f)}
 else{view=film;film.className='guest';film.addEventListener('playing',()=>view.style.opacity=1,{once:true})}
 put(view,...b);heart.after(view);film.addEventListener('ended',done);film.addEventListener('error',done);
 /* touch screens do not load ahead: fetch the file and play it from memory */
 if(touch)fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(q=>URL.createObjectURL(q)).catch(()=>u).then(s=>{film.src=s});else film.src=u};
const done=()=>{if(state===2)return;state=2;heart.classList.add('dry');setTimeout(()=>{if(view)view.style.opacity=0},900);setTimeout(()=>{if(view){view.remove();film.removeAttribute('src');film.load();film=view=null}},1700);idle()};
const visit=()=>{if(state||!film)return;if(!seen||document.hidden||film.readyState<(touch?1:3)){setTimeout(visit,350);return}state=1;film.play().catch(e=>{if(e.name!=='AbortError')done()})};
/* ---------- lamps: level 1 is on, 0 is off */
const set=(i,v)=>{off[i].style.opacity=1-v},run=(i,L)=>L.forEach(([t,v])=>setTimeout(()=>set(i,v),t));
const START=[[[250,.8],[330,.1],[640,1]],[[1250,.55],[1330,0],[1720,.8],[1800,.15],[2150,1]],[[700,.7],[780,.2],[1080,1]]],FLICK=[[[0,.25],[90,.95],[480,.4],[560,1]],[[0,.55],[60,.1],[150,1]],[[0,.12],[110,.75],[170,.2],[560,1]],[[0,.05],[900,.6],[960,.1],[1350,1]]];
let timer=0;const idle=()=>{clearTimeout(timer);if(calm||!seen)return;timer=setTimeout(()=>{if(seen){run([1,1,1,2,0][Math.random()*5|0],FLICK[Math.random()*FLICK.length|0])}idle()},4200+Math.random()*6500)};
const show=()=>{if(started)return;started=true;card.classList.add('in');if(calm){[0,1,2].forEach(i=>set(i,1));return}START.forEach((L,i)=>run(i,L));setTimeout(visit,2500);/* nobody came (a very slow line, a phone that saves power): the heart is there all the same */setTimeout(()=>{if(!state)done()},14000)};
[0,1,2].forEach(i=>set(i,calm?1:0));card.classList.add('live');
new IntersectionObserver((e,o)=>{if(e.at(-1).isIntersecting){o.disconnect();heart.src='assets/wall-b-heart.webp';if(calm)heart.classList.add('dry');load()}},{rootMargin:'100% 0px'}).observe(card);
new IntersectionObserver(e=>{const r=e.at(-1);seen=r.isIntersecting;if(r.intersectionRatio>.45)show();if(state===1&&film){if(!seen)film.pause();else if(film.paused&&!film.ended)film.play().catch(()=>{})}if(seen&&state===2)idle();else if(!seen)clearTimeout(timer)},{threshold:[0,.2,.46]}).observe(card);
size();img.addEventListener('load',size);new ResizeObserver(size).observe(wall);
})();
