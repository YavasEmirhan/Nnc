(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],proc=$('.proc');if(!proc)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,deep=$('.deep'),wide=$('.cam.w'),top=$('.cam.t'),shaft=$('.cam.s'),tower=$('.tower'),clip=$('.clip'),lit=$('.tower .burn'),foot=$('.rim'),ember=$('.ember'),flare=$('.flare'),orbit=$('.orbit'),bar=$('.proc .bar');
const [cb,cf]=$$('.deep canvas'),gb=cb.getContext('2d'),gf=cf.getContext('2d'),li=$$('.orbit>li'),btn=li.map(e=>$('button',e)),det=li.map(e=>$('ul',e));
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ph=(t,a,b)=>cl((t-a)/(b-a)),soft=t=>t*t*(3-2*t),out=t=>1-Math.pow(1-t,3),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,TAU=Math.PI*2;
let q=77;const rnd=()=>(q=(q*16807)%2147483647)/2147483647;
/* seconds: glow in the rock, rise, landing, lamp, camera back, climb, arrival, orbit */
const T={glow:[.9,2.2],rise:[2,3.9],lamp:[4.3,4.7],back:[4.2,5.9],climb:[5.9,7.6],arrive:[7.6,8.7],ring:[8,9.7],text:[8.7,9.9],end:9.9};
const LW=.2752,LT=.3247,ZOOM=1.67;/* height of the lamp in both pictures, and how much closer the second one is */
let SLOT=50*Math.PI/180,room=170,W=1,H=1,D=1,iw=1,ih=1,small=false,t=0,run=false,seen=false,ready=false,raf=0,last=0,clock=0,pos=0,vel=0,want=0,mx=0,my=0,sx=0,sy=0,landed=false;
const size=()=>{W=deep.clientWidth;H=calm?innerHeight:deep.clientHeight;D=Math.min(devicePixelRatio||1,W*H>1.6e6?1.5:2);iw=Math.max(W,H*16/9);ih=iw*9/16;small=W<=820;SLOT=(small?41:50)*Math.PI/180;[cb,cf].forEach(c=>{c.width=W*D;c.height=H*D});[wide,top,shaft].forEach(c=>{c.style.width=iw+'px';c.style.height=ih+'px'});if(!calm)proc.style.height=H+(btn.length-1)*H*.62+H*.75+'px'};
/* put a point of the picture (u,v) onto a point of the screen, without ever showing the edge of the picture */
const cam=(el,u,v,s,x,y)=>{const w=iw*s,h=ih*s,X=w>=W?cl(x-u*w,W-w,0):x-u*w,Y=h>=H?cl(y-v*h,H-h,0):y-v*h;el.style.transform=`translate3d(${X.toFixed(2)}px,${Y.toFixed(2)}px,0) scale(${s.toFixed(5)})`;return{X,Y,w,h,at:(a,b)=>[X+a*w,Y+b*h]}};
/* ---- small things in the air: chips of rock, dust, spray, twinkling stars ---- */
const bits=[],stars=Array.from({length:46},()=>[rnd(),rnd()*.74,rnd()*TAU,.6+rnd()*1.6,.5+rnd()*.9]);
const throwBits=(n,f)=>{for(let i=0;i<n;i++){const a=rnd()*2-1,k=rnd();k<.62?bits.push({k:0,x:.5+a*.042,y:.703,vx:a*.05*f,vy:-(.1+rnd()*.24)*f,r:.0004+Math.pow(rnd(),2.4)*.0019,l:1.1+rnd()*.7,a:0,s:rnd()*6}):bits.push({k:1,x:.5+a*a*a*.062+(rnd()-.5)*.03,y:.7+rnd()*.03,vx:a*.05*f,vy:-(.004+rnd()*rnd()*.07)*f,r:.005+rnd()*.017,l:1.5+rnd()*1.7,a:0})}};
const splash=()=>{for(let i=0;i<110;i++){const s=rnd()<.5?-1:1;bits.push({k:2,x:.5+s*(.09+rnd()*.06),y:.886+rnd()*.012,vx:s*rnd()*.06,vy:-(.02+rnd()*rnd()*.26),r:.0002+rnd()*rnd()*.0011,l:.7+rnd()*.6,a:0})}};
const air=(d,c)=>{for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.a+=d;if(b.a>b.l){bits.splice(i,1);continue}b.x+=b.vx*d;b.y+=b.vy*d;const f=b.a/b.l;if(b.k!==1)b.vy+=.42*d;else{b.vx*=1-d*.8;b.vy*=1-d*1.1}
  const [x,y]=c.at(b.x,b.y),r=b.r*c.w*(b.k===1?1+f*2.6:1);if(b.k===1){const g=gf.createRadialGradient(x,y,0,x,y,r),a=.1*Math.sin(Math.PI*Math.min(1,f*1.15+.05));g.addColorStop(0,`rgba(138,142,148,${a})`);g.addColorStop(1,'rgba(120,122,126,0)');gf.fillStyle=g;gf.beginPath();gf.arc(x,y,r,0,TAU);gf.fill()}
  else if(b.k===0){gf.save();gf.translate(x,y);gf.rotate(b.s+b.a*7);gf.fillStyle=`rgba(${b.s>3?'92,80,68':'52,47,43'},${1-f*f})`;gf.fillRect(-r,-r*.7,r*2,r*1.4);gf.restore()}
  else{gf.fillStyle=`rgba(214,228,238,${.5*(1-f)})`;gf.beginPath();gf.arc(x,y,r,0,TAU);gf.fill()}}};
/* ---- the orbit ---- */
const LINES=[[1,1.7,.8],[.93,.8,.42],[1.07,.8,.36],[1.125,.6,.2]],dust=Array.from({length:84},()=>[rnd()*TAU,.9+rnd()*.26,.03+rnd()*.045,.5+rnd()*1.1]);
const orbitAt=(c)=>{const [lx,ly]=c.at(.5,LT),s=clock,rx=small?W*.69:Math.min(W*.385,ih*.72),ry0=Math.min(rx*(small?.3:.27),ih*.17),ry=ry0*(1+.075*Math.sin(s*.43+1)),tilt=(small?6:8.5)+2.2*Math.sin(s*.62)+sx*1.4,k=tilt*Math.PI/180,C=Math.cos(k),Z=Math.sin(k),rest=ry0*Math.sin(SLOT)+rx*Math.cos(SLOT)*Math.sin((small?6:8.5)*Math.PI/180),/* leave room for the three lines under the lit step */cy=Math.min(ly+ih*.27,H-room-rest)+Math.sin(s*.8)*ih*.005+sy*4;
 return{lx,ly,rx,p:(a,m=1)=>{const x=Math.cos(a)*rx*m,y=Math.sin(a)*ry*m;return[lx+x*C-y*Z,cy+x*Z+y*C,Math.sin(a)]}}};
const ang=i=>{let d=i-pos;d=((d+3)%6+6)%6-3;return[SLOT-d*Math.PI/3,d]};
const half=(g,o,from,grow)=>{LINES.forEach(([m,w,al])=>{g.beginPath();let pen=false;for(let j=0;j<=72;j++){const a=from+Math.PI*j/72;let e=Math.abs(((a-SLOT+Math.PI)%TAU+TAU)%TAU-Math.PI)/Math.PI;if(e>grow){pen=false;continue}const[x,y]=o.p(a,m);pen?g.lineTo(x,y):g.moveTo(x,y);pen=true}g.lineWidth=w*(from?1:1.35);g.strokeStyle=`rgba(${from?'150,176,204':'205,220,234'},${al*(from?.6:1)*Math.min(1,grow*2)})`;g.stroke()});
 dust.forEach(([a0,m,v,r])=>{const a=a0+clock*v,[x,y,z]=o.p(a,m);if((z<0)!==!!from)return;g.fillStyle=`rgba(226,236,246,${(.25+.5*(z+1)/2)*soft(grow)})`;g.beginPath();g.arc(x,y,r*(.8+.4*(z+1)/2),0,TAU);g.fill()})};
const beam=(o,x,y,al)=>{const{lx,ly}=o,dx=x-lx,dy=y-ly,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,ex=lx+dx*1.05,ey=ly+dy*1.05,w=o.rx*(small?.15:.115);gf.globalCompositeOperation='lighter';
 for(let i=0;i<6;i++){const k=w*(1-i*.15),g=gf.createLinearGradient(lx,ly,ex,ey);g.addColorStop(0,`rgba(255,220,140,${.2*al})`);g.addColorStop(.55,`rgba(244,194,72,${.1*al})`);g.addColorStop(1,`rgba(240,186,49,${.02*al})`);gf.fillStyle=g;gf.beginPath();gf.moveTo(lx+nx*2,ly+ny*2);gf.lineTo(ex+nx*k,ey+ny*k);gf.lineTo(ex-nx*k,ey-ny*k);gf.lineTo(lx-nx*2,ly-ny*2);gf.fill()}
 gf.save();gf.translate(x,y);gf.scale(1,.3);const g=gf.createRadialGradient(0,0,0,0,0,w*1.7);g.addColorStop(0,`rgba(255,214,120,${.62*al})`);g.addColorStop(.5,`rgba(240,186,49,${.2*al})`);g.addColorStop(1,'rgba(240,186,49,0)');gf.fillStyle=g;gf.beginPath();gf.arc(0,0,w*1.7,0,TAU);gf.fill();gf.restore();
 const r=ih*.16,f=gf.createRadialGradient(lx,ly,0,lx,ly,r);f.addColorStop(0,`rgba(255,226,160,${.5*al})`);f.addColorStop(.25,`rgba(250,200,90,${.16*al})`);f.addColorStop(1,'rgba(240,186,49,0)');gf.fillStyle=f;gf.beginPath();gf.arc(lx,ly,r,0,TAU);gf.fill();gf.globalCompositeOperation='source-over'};
/* ---- one frame ---- */
const draw=d=>{[gb,gf].forEach(g=>{g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H)});
 const r=ph(t,...T.rise),up=r<.3?.13*r/.3*r/.3:.13+.87*(1-Math.pow(1-(r-.3)/.7,3.2)),hop=r>.86?Math.sin(ph(r,.86,1)*Math.PI)*.012:0,since=t-T.rise[1],shake=t>T.rise[0]&&r<1?(r<.3?1.6+3*r:4.4*(1-r)+1):since>=0&&since<.9?11*Math.exp(-since*6):0,jx=shake*Math.sin(clock*71)*W/1440,jy=shake*Math.cos(clock*83)*W/1440;
 if(r>0&&r<1&&d>0){throwBits(rnd()<d*(r<.3?46:120)?Math.ceil(d*150):0,r<.3?.6:1.15)}
 if(since>=0&&!landed&&t<T.climb[0]){landed=true;throwBits(60,1.35);splash()}
 const back=io(ph(t,...T.back)),cu=ph(t,...T.climb),e=cu<.5?8*Math.pow(cu,4):1-Math.pow(-2*cu+2,4)/2,ar=out(ph(t,...T.arrive)),over=mix(1.17,1,ar);
 const Wy=(H-ih)/2+LW*ih,Ty=(H-ih)/2+LT*ih,tx=small?W*.2:W*.5,lxs=mix(W*.5,tx,e),dip=-H*.62*Math.sin(Math.PI*cl(cu*1.5));
 /* first picture: calm sea, rise, a small step back, then along the tower to the lamp */
 let c=null;const cross=soft(ph(cu,.66,.84));
 if(cross<1){const s0=mix(1.13-.05*ph(t,0,4.2),1,back);if(cu<=0){c=cam(wide,.5,.55,s0,W/2+jx+sx*5,H*.55+jy+(H-ih)*.05+sy*4)}else c=cam(wide,.5,LW,mix(1,ZOOM*1.17,e),lxs,mix(Wy,Ty,e)+dip);
  wide.style.visibility='visible';const b=Math.sin(Math.PI*cu)*3.2;wide.style.filter=b>.25?`blur(${b.toFixed(1)}px)`:'none';
  tower.style.transform=`translate3d(0,${((1-up-hop)*103).toFixed(3)}%,0)`;tower.style.visibility=r>0?'visible':'hidden';clip.classList.toggle('grow',r<1);foot.style.opacity=ph(r,.45,.8);
  const lm=ph(t,...T.lamp),fl=lm<=0?0:lm<1?(lm<.25?.8:lm<.42?.15:lm<.6?.9:lm<.72?.35:1):1;lit.style.opacity=fl;flare.style.opacity=fl*(.75+.5*Math.exp(-Math.max(0,t-T.lamp[1])*2.6));
  ember.style.opacity=soft(ph(t,...T.glow))*(1-ph(t,3,4.1))*(.72+.12*Math.sin(clock*9)+.1*Math.sin(clock*23));
  if(cu<.4){gf.fillStyle='#fff';stars.forEach(([u,v,p,w,z])=>{if(u>.4&&u<.6&&v>.12)return;const[x,y]=c.at(u,v),a=Math.max(0,Math.sin(clock*w+p));gf.globalAlpha=a*a*.8*(1-cu*2.5);gf.beginPath();gf.arc(x,y,z*iw/1500,0,TAU);gf.fill()});gf.globalAlpha=1}
  air(d,c)}else{wide.style.visibility='hidden';bits.length=0}
 /* second picture: in front of the lamp, high above the sea */
 top.style.opacity=shaft.style.opacity=cross;top.style.visibility=shaft.style.visibility=cross>0?'visible':'hidden';
 if(cross>0){const k=cu<1?mix(1,ZOOM*1.17,e)/ZOOM:over,y=cu<1?mix(Wy,Ty,e)+dip:Ty+sy*2,cc=cam(top,.5,LT,k,cu<1?lxs:tx+sx*4,y);cam(shaft,.5,LT,k,cu<1?lxs:tx+sx*4,y);
  const grow=io(ph(t,...T.ring)),txt=ph(t,...T.text);
  if(grow>0){const o=orbitAt(cc);half(gb,o,Math.PI,grow);half(gf,o,0,grow);
   const i=Math.floor(pos+1e-6),f=soft(cl(pos-i)),p0=o.p(ang(i%6)[0]),p1=o.p(ang((i+1)%6)[0]);beam(o,mix(p0[0],p1[0],f),mix(p0[1],p1[1],f),soft(ph(t,T.ring[0]+.5,T.text[0]+.3)));
   li.forEach((el,j)=>{const[a,dd]=ang(j),[x,y,z]=o.p(a),n=(z+1)/2,on=cl(1-Math.abs(dd)*1.9),sc=(small?.66:.62)+.36*n+.12*on,hw=btn[j].w*sc/2,hid=z<0?cl((Math.abs(x-o.lx)-hw*.55-ih*.035)/40):1,edge=cl(Math.min(x-hw,W-x-hw)/18+.6),come=soft(cl(txt*2.2-Math.abs(dd)*.38)),al=(.4+.6*Math.max(n,on))*hid*edge*come;
    /* the point on the line */
    if(al>.02){gf.globalAlpha=al;gf.beginPath();gf.ellipse(x,y,7*sc*1.2,3.6*sc*1.2,0,0,TAU);gf.fillStyle=on>.5?'#F0BA31':'#0A2541';gf.fill();gf.lineWidth=1.8;gf.strokeStyle=on>.5?'#F0BA31':'#CFDCE8';gf.stroke();gf.globalAlpha=1}
    el.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${sc.toFixed(4)})`;el.style.opacity=al.toFixed(3);el.style.visibility=al<.04?'hidden':'visible';el.style.zIndex=Math.round(z*10+20);el.classList.toggle('on',on>.6&&come>.8);
    const v=cl(1-Math.abs(dd)*3)*come;det[j].style.opacity=v.toFixed(3);det[j].style.transform=`translate(-50%,${((1-v)*14).toFixed(1)}px)`})}
  orbit.style.opacity=grow>0?1:0;bar.style.opacity=txt}else{orbit.style.opacity=0;bar.style.opacity=0}
 orbit.style.pointerEvents=t>=T.text[0]?'':'none'};
/* ---- time and scroll ---- */
const frame=n=>{raf=0;if(!seen)return;const d=last?Math.min(.05,(n-last)/1000):0;last=n;clock+=d;const b=proc.getBoundingClientRect(),p=-b.top/H;deep.style.setProperty('--join',cl(b.top/(H*.5)).toFixed(3));
 if(ready){if(b.top<H*.22&&!run){run=true;if(p>1.2)t=T.end}/* leaving upwards winds the scene back, so it plays again next time */if(b.top>H*.98&&run){run=false;t=0;landed=false;bits.length=0;pos=vel=0}
  if(run&&t<T.end)t=Math.min(T.end,t+d*(p>.32?3.2:1))}
 const f=cl((p-.4)/.62,0,btn.length-1),i=Math.floor(f);want=Math.min(btn.length-1,i+soft(cl((f-i-.22)/.56)));if(t<T.text[0])want=0;
 for(let k=0;k<4;k++){vel+=(64*(want-pos)-16*vel)*d/4;pos+=vel*d/4}if(Math.abs(want-pos)<.0004&&Math.abs(vel)<.0004){pos=want;vel=0}pos=Math.max(0,pos);
 sx+=(mx-sx)*Math.min(1,d*3);sy+=(my-sy)*Math.min(1,d*3);draw(d);raf=requestAnimationFrame(frame)};
btn.forEach((b,i)=>{b.onclick=()=>{if(calm)return;const y=proc.getBoundingClientRect().top+scrollY;scrollTo({top:y+H*(.4+.62*i),behavior:'smooth'})};b.onfocus=()=>{if(b.matches(':focus-visible')&&!calm){t=T.end;run=true;b.onclick()}}});
const load=()=>{const im=$$('img[data-src]',deep);im.forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')});Promise.all($$('img',deep).map(i=>i.decode?i.decode().catch(()=>{}):0)).then(()=>{ready=true})};
const measure=()=>{btn.forEach(b=>{b.w=b.offsetWidth});room=Math.max(...det.map(d=>d.offsetTop+d.offsetHeight))*1.1+H*.035};
size();measure();document.fonts&&document.fonts.ready.then(measure);
if(calm){load();const c=cam(top,.5,LT,1,small?W*.2:W/2,(H-ih)/2+LT*ih);shaft.style.visibility='hidden';return}
let lw=innerWidth;addEventListener('resize',()=>{if(small&&innerWidth===lw)return;lw=innerWidth;size();measure()});
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();load()}},{rootMargin:'160% 0px'}).observe(proc);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!raf){last=0;raf=requestAnimationFrame(frame)}},{rootMargin:'4% 0px'}).observe(proc);
})();
