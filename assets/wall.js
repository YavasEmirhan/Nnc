/* The wall in the footer. The lamps come on one after the other when the card is first seen, now and then one of them stutters, and once somebody passes by and sprays a gold heart beside our name.
   The picture is lit; three soft dark layers (one for each lamp) lie over it, a lamp that is off is its layer at full strength. All positions are pixels of the full wall, 4704 x 2232. */
(()=>{
const card=document.querySelector('.shore'),wall=card&&card.querySelector('.wall');if(!wall)return;
const img=wall.querySelector('img'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,W=4704,H=2232,PX=30,PY=-216,BOX=[2120,730,480,560],MID=[2352,950];
const PATH=[[242,161],[244,151],[245,138],[244,128],[240,116],[233,102],[223,88],[210,75],[194,65],[175,58],[154,56],[133,58],[113,64],[96,74],[81,88],[71,104],[66,122],[66,142],[71,162],[81,182],[94,202],[110,222],[128,242],[145,262],[161,280],[176,298],[187,315],[196,331],[202,344],[205,355],[206,364],[206,369],[206,370],[206,369],[208,365],[213,358],[221,349],[232,339],[247,328],[264,316],[284,303],[305,289],[326,275],[347,260],[366,244],[383,226],[395,208],[404,188],[408,167],[407,146],[401,126],[391,108],[378,93],[362,82],[344,74],[326,72],[308,74],[292,79],[278,88],[266,99],[258,110],[252,119],[249,128],[243,145],[238,159]],DRIPS=[[206,370,138,0.49],[84,188,72,0.3],[383,226,102,0.7]];
const add=(t,c)=>{const e=document.createElement(t);e.className=c;return e},fx=add('div','fx'),off=[1,2,3].map(i=>{const e=add('i','off');e.style.backgroundImage=`url(assets/wall-off-${i}.webp)`;return e}),heart=add('canvas','love'),dim=add('canvas','shade');
fx.setAttribute('aria-hidden','true');fx.append(heart,...off,dim);wall.append(fx);
const h=heart.getContext('2d'),g=dim.getContext('2d'),pic=new Image,man=new Image,mask=document.createElement('canvas'),m=mask.getContext('2d');let S=1,k=1,done=calm?1:0,drip=calm?1:0;
Object.assign(heart.style,{left:BOX[0]/W*100+'%',top:BOX[1]/H*100+'%',width:BOX[2]/W*100+'%',height:BOX[3]/H*100+'%'});
const SX=1500,SY=350,SW=2700,SH=1880;Object.assign(dim.style,{left:SX/W*100+'%',top:SY/H*100+'%',width:SW/W*100+'%',height:SH/H*100+'%'});dim.width=540;dim.height=376;
/* where the picture lies in the card */
const size=()=>{const b=wall.getBoundingClientRect(),up=getComputedStyle(img).objectFit!=='cover',cw=wall.clientWidth,ch=wall.clientHeight;if(up){S=cw/2620;Object.assign(fx.style,{left:-PX*S+'px',top:-PY*S+'px'})}else{S=Math.max(cw/W,ch/H);Object.assign(fx.style,{left:'0px',top:(ch-H*S)*.2+'px'})}
 fx.style.width=W*S+'px';fx.style.height=H*S+'px';dim.style.filter=`blur(${(15*S).toFixed(1)}px)`;k=Math.min(1,S*Math.min(2,devicePixelRatio||1));for(const c of[heart,mask]){c.width=Math.ceil(BOX[2]*k);c.height=Math.ceil(BOX[3]*k)}paint()};
/* the finished heart is a picture; the line of the can uncovers it */
const at=u=>{const q=Math.max(0,Math.min(1,u))*(PATH.length-1),i=Math.min(PATH.length-2,q|0),f=q-i;return[PATH[i][0]+(PATH[i+1][0]-PATH[i][0])*f,PATH[i][1]+(PATH[i+1][1]-PATH[i][1])*f]};
const paint=()=>{if(!pic.naturalWidth)return;h.setTransform(1,0,0,1,0,0);h.clearRect(0,0,heart.width,heart.height);if(done<=0)return;if(done>=1&&drip>=1){h.drawImage(pic,0,0,heart.width,heart.height);return}
 m.setTransform(1,0,0,1,0,0);m.globalCompositeOperation='source-over';m.clearRect(0,0,mask.width,mask.height);m.setTransform(k,0,0,k,0,0);m.lineCap=m.lineJoin='round';
 for(const[w,a]of[[104,.35],[78,.6],[56,1]]){m.globalAlpha=a;m.lineWidth=w;m.beginPath();const n=Math.max(1,Math.round(done*(PATH.length-1)));m.moveTo(...PATH[0]);for(let i=1;i<=n;i++)m.lineTo(...at(done*i/n));m.stroke()}
 m.globalAlpha=1;m.lineWidth=26;DRIPS.forEach(([x,y,l,u],i)=>{const p=Math.max(0,Math.min(1,(drip*1.5-i*.22)));if(p>0){m.beginPath();m.moveTo(x,y);m.lineTo(x,y+l*(1-Math.pow(1-p,2.4)));m.stroke()}});
 m.globalCompositeOperation='source-in';m.setTransform(1,0,0,1,0,0);m.drawImage(pic,0,0,mask.width,mask.height);h.drawImage(mask,0,0)};
/* fine gold mist in front of the nozzle */
const mist=(x,y)=>{h.setTransform(k,0,0,k,0,0);const v=h.createRadialGradient(x,y,0,x,y,46);v.addColorStop(0,'rgba(255,214,110,.42)');v.addColorStop(1,'rgba(240,186,49,0)');h.fillStyle=v;h.fillRect(x-46,y-46,92,92);h.fillStyle='rgba(255,220,130,.8)';for(let i=0;i<14;i++){const a=Math.random()*6.283,r=10+Math.random()*44;h.fillRect(x+Math.cos(a)*r,y+Math.sin(a)*r,1.6+Math.random()*2.2,1.6+Math.random()*2.2)}};
/* the shadow of a passer-by: the body, and an arm that turns in the shoulder so that the can is always where the paint is */
const Z=1.5,SHO=[497,345],NOZ=[215,158],V=[NOZ[0]-SHO[0],NOZ[1]-SHO[1]],LEN=Math.hypot(...V)*Z,DIR=Math.atan2(V[1],V[0]);
const figure=(nx,ny,bx,by,a,lift)=>{const s=.2;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,dim.width,dim.height);if(a<=0||!man.naturalWidth)return;const px=(bx-SX)*s,py=(by-SY)*s,iw=man.naturalWidth/2,ih=man.naturalHeight,q=Z*s*900/iw;
 g.setTransform(q,0,0,q,px,py);g.drawImage(man,iw,0,iw,ih,-SHO[0]*iw/900,-SHO[1]*iw/900,iw,ih);
 const dx=nx-bx,dy=ny-by,t=Math.atan2(dy,dx)-DIR-lift,c=Math.cos(t),n=Math.sin(t),e=lift?1:Math.hypot(dx,dy)/LEN;g.setTransform(q*c*e,q*n*e,-q*n*e,q*c*e,px,py);g.drawImage(man,0,0,iw,ih,-SHO[0]*iw/900,-SHO[1]*iw/900,iw,ih);dim.style.opacity=a};
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t),IN=1.7,DRAW=3.1,OUT=1.5;let act=0,raf=0,seen=false,started=false;
const rest=[MID[0]-V[0]*Z,MID[1]-V[1]*Z];
const scene=T=>{if(!act)act=T;raf=0;const t=(T-act)/1000,a=ease(t/IN),z=ease((t-IN-DRAW-.25)/OUT),u=(t-IN)/DRAW,go=u>0&&u<1,w=Math.max(0,Math.min(1,u)),e=w<.5?2*w*w:1-Math.pow(-2*w+2,2)/2,v=w*.55+e*.45,p=at(v),nx=BOX[0]+p[0]+12,ny=BOX[1]+p[1]+10,far=1-a+z,step=Math.sin(t*7.4)*16*Math.min(1,far*3);
 const bx=rest[0]+(nx-MID[0])*.55+far*1500,by=rest[1]+(ny-MID[1])*.55+step+far*40;figure(nx+far*1500,ny+step+far*40,bx,by,.6*Math.min(1,(1-far)*2.2),far*.62*(far>.002?1:0));
 if(u>0){done=v;drip=Math.max(0,(t-IN-DRAW*.52)/2.6);paint();if(go)mist(...p)}
 if(t<IN+DRAW+OUT+.3||drip<1)raf=requestAnimationFrame(scene);else{done=drip=1;paint();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,dim.width,dim.height);act=-1;idle()}};
/* ---------- lamps: level 1 is on, 0 is off */
const set=(i,v)=>{off[i].style.opacity=1-v},run=(i,L)=>L.forEach(([t,v])=>setTimeout(()=>set(i,v),t));
const START=[[[250,.8],[330,.1],[640,1]],[[1250,.55],[1330,0],[1720,.8],[1800,.15],[2150,1]],[[700,.7],[780,.2],[1080,1]]],FLICK=[[[0,.25],[90,.95],[480,.4],[560,1]],[[0,.55],[60,.1],[150,1]],[[0,.12],[110,.75],[170,.2],[560,1]],[[0,.05],[900,.6],[960,.1],[1350,1]]];
let timer=0;const idle=()=>{clearTimeout(timer);if(calm||!seen)return;timer=setTimeout(()=>{if(seen){run([1,1,1,2,0][Math.random()*5|0],FLICK[Math.random()*FLICK.length|0])}idle()},4200+Math.random()*6500)};
const show=()=>{if(started)return;started=true;card.classList.add('in');if(calm){[0,1,2].forEach(i=>set(i,1));return}START.forEach((L,i)=>run(i,L));setTimeout(()=>{const go=()=>{if(seen&&!document.hidden)raf=requestAnimationFrame(scene);else setTimeout(go,700)};go()},3600)};
[0,1,2].forEach(i=>set(i,calm?1:0));card.classList.add('live');
pic.onload=()=>{size();paint()};
const wake=()=>{if(!pic.src){pic.src='assets/wall-heart.webp';if(!calm)man.src='assets/wall-shadow.webp'}};
new IntersectionObserver((e,o)=>{if(e.at(-1).isIntersecting){o.disconnect();wake()}},{rootMargin:'100% 0px'}).observe(card);
new IntersectionObserver(e=>{const r=e.at(-1);seen=r.isIntersecting;if(r.intersectionRatio>.45)show();if(seen&&act<0)idle();else if(!seen)clearTimeout(timer)},{threshold:[0,.2,.46]}).observe(card);
size();img.addEventListener('load',size);new ResizeObserver(size).observe(wall);
})();
