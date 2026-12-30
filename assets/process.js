(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],proc=$('.proc');if(!proc)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,deep=$('.deep'),rock=$('.cam.w'),film=$('.cam.f'),top=$('.cam.t'),sea=$('.cam.l'),shaft=$('.cam.s'),orbit=$('.orbit'),bar=$('.proc .bar');
const [cb,cf]=$$('.deep canvas'),gb=cb.getContext('2d'),gf=cf.getContext('2d'),li=$$('.orbit>li'),btn=li.map(e=>$('button',e)),det=li.map(e=>$('ul',e));
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ph=(t,a,b)=>cl((t-a)/(b-a)),soft=t=>t*t*(3-2*t),out=t=>1-Math.pow(1-t,3),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,TAU=Math.PI*2;
let q=77;const rnd=()=>(q=(q*16807)%2147483647)/2147483647;const small0=()=>innerWidth<=820,W0=()=>small0()?2600:5200;
/* phones and tablets do not load a film before it plays, so waiting for it there would mean waiting for ever */
const touch=matchMedia('(hover:none)').matches;
/* a tall phone sees only the middle of these wide pictures. It gets an upright cut of them: this part of the width, from this point on */
const CUT=[.3,.51875];let slim=false;
/* the film: the rock breaks open, the lighthouse rises, the camera flies up to its lamp. F: when the camera has arrived, E: from here on the film shows the same water as the start of the endless sea, TURN: when the camera sets off */
const F=+film.dataset.s,E=+film.dataset.e,TURN=[6.5,9.6],T={ring:[F-.15,F+2.45],text:[F+1.75,F+3],end:F+3},LT=.3247,LENS=.3315;/* height of the lamp in the last picture, and of the middle of its glass lens */
/* the next section slides over the last picture like a sheet of paper; once it covers everything the scene may sleep */
const over=!calm&&$('.about'),eye=proc.appendChild(document.createElement('i'));eye.style.cssText='position:absolute;left:0;right:0;top:0;pointer-events:none;bottom:'+(over?'100vh;bottom:100svh':0);
let SLOT=50*Math.PI/180,room=170,W=1,H=1,D=1,iw=1,ih=1,small=false,t=0,run=false,seen=false,ready=false,raf=0,last=0,clock=0,pos=0,vel=0,want=0,mx=0,my=0,sx=0,sy=0;
const size=()=>{W=deep.clientWidth;H=calm?innerHeight:deep.clientHeight;D=Math.min(devicePixelRatio||1,W*H>1.6e6?1.5:2);iw=Math.max(W,H*16/9);ih=iw*9/16;small=W<=820;slim=!calm&&small&&W/iw<.385;SLOT=(small?41:50)*Math.PI/180;[cb,cf].forEach(c=>{c.width=W*D;c.height=H*D});[rock,film,top,sea,shaft].forEach(c=>{const v=slim&&(c===film||c===sea);c.cut=v?CUT[0]:0;c.style.width=iw*(v?CUT[1]:1)+'px';c.style.height=ih+'px'});deep.classList.toggle('slim',slim);if(!calm)proc.style.height=H+(btn.length-1)*H*.62+H*(over?1.6:.75)+'px'};
/* put a point of the picture (u,v) onto a point of the screen, without ever showing the edge of the picture */
const cam=(el,u,v,s,x,y)=>{const w=iw*s,h=ih*s,X=w>=W?cl(x-u*w,W-w,0):x-u*w,Y=h>=H?cl(y-v*h,H-h,0):y-v*h;el.style.transform=`translate3d(${(X+(el.cut||0)*w).toFixed(2)}px,${Y.toFixed(2)}px,0) scale(${s.toFixed(5)})`;return{X,Y,w,h,at:(a,b)=>[X+a*w,Y+b*h]}};
/* the real stars of the picture, lifted out of it. The sky turns slowly round a point far below the horizon; what leaves on one side comes back on the other */
const PY=1.75,sky=(()=>{const b=atob(window.SKY||''),n=b.length/6,c=(i,k)=>b.charCodeAt(i*6+k);return Array.from({length:n},(_,i)=>{const X=(c(i,0)*256+c(i,1))/65535-.5,Y=(c(i,2)*256+c(i,3))/131070*.5625,R=Math.hypot(X,PY-Y);return[R,Math.atan2(X,PY-Y),2*Math.asin(.5/R),c(i,4)/51,c(i,5)/255,rnd()*TAU,.7+rnd()*2]})})();
let spin=0,fall=null,nextFall=4;
const starAt=(cc,q)=>{let a=q[1]+spin;const h=q[2]/2;a=((a+h)%q[2]+q[2])%q[2]-h;return[.5+q[0]*Math.sin(a),(PY-q[0]*Math.cos(a))/.5625]};
const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);[[0,1],[.3,.92],[.5,.45],[.75,.1],[1,0]].forEach(([p,a])=>r.addColorStop(p,`rgba(232,240,250,${a})`));g.fillStyle=r;g.fillRect(0,0,32,32);return c})();
const LV=9,stars=(g,cc,al,d)=>{const k=cc.w/2720,B=Array.from({length:LV},()=>[]);
 for(const q of sky){const[u,v]=starAt(cc,q),f=soft(cl((.3435-v)/.05));if(f<=0)continue;const[x,y]=cc.at(u,v);if(x<-3||x>W+3||y<-3)continue;let r=q[3]*k*.86,a=q[4]*f*(.72+.28*Math.sin(clock*q[6]+q[5]));if(r<.6){a*=r*r/.36;r=.6}const i=Math.min(LV-1,Math.floor(a*LV*1.15));if(a<=.03)continue;if(r>.95){const R=r*2;g.globalAlpha=Math.min(1,a)*al;g.drawImage(dot,x-R,y-R,R*2,R*2)}else B[i].push(x,y,r)}g.globalAlpha=1;
 B.forEach((v,i)=>{if(!v.length)return;g.fillStyle=`rgba(226,236,248,${((i+.6)/LV*al).toFixed(3)})`;g.beginPath();for(let j=0;j<v.length;j+=3){g.moveTo(v[j]+v[j+2],v[j+1]);g.arc(v[j],v[j+1],v[j+2],0,TAU)}g.fill()});
 /* once in a while a shooting star */
 if(al>=1){if(!fall&&(nextFall-=d)<0)fall={u:.08+rnd()*.7,v:.03+rnd()*.12,a:.28+rnd()*.3,s:rnd()<.5?-1:1,p:0};
  if(fall){fall.p+=d/.95;const p=fall.p,L=cc.w*.085,go=cc.w*.2*out(Math.min(1,p)),[x0,y0]=cc.at(fall.u,fall.v),cx=Math.cos(fall.a)*fall.s,cy=Math.sin(fall.a),x=x0+cx*go,y=y0+cy*go,l=L*Math.sin(Math.PI*cl(p*.9+.1)),gr=g.createLinearGradient(x,y,x-cx*l,y-cy*l),a=Math.sin(Math.PI*cl(p))*.85;gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(1,'rgba(190,215,245,0)');g.strokeStyle=gr;g.lineWidth=1.5;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x-cx*l,y-cy*l);g.stroke();if(p>=1){fall=null;nextFall=7+rnd()*7}}}};
/* ---- the orbit ---- */
/* like the rings of Saturn: no line anywhere. A flat disc of fine dust, thicker and thinner by turns, seen from the side, with single grains in front of it */
const BANDS=[[.80,.865,.12,.34],[.872,.925,.2,.55],[.932,.992,.36,1],[1.012,1.062,.24,.75],[1.068,1.1,.08,.4]];
const mkGrains=()=>Array.from({length:W0()},()=>{let k=rnd(),b=BANDS[0];for(const q of BANDS){if(k<q[2]){b=q;break}k-=q[2]}const m=b[0]+(b[1]-b[0])*rnd(),c=Math.pow(rnd(),4);return[rnd()*TAU,m,.021/Math.pow(m,1.5),.5+c*1.5,b[3]*(.3+.7*rnd()),(rnd()+rnd()-1)*.005,rnd()*TAU]});
const NEAR=Array.from({length:34},()=>[rnd()*TAU,.86+rnd()*.3,.03+rnd()*.02,2.5+rnd()*6,.25+rnd()*.5]);
const RR=1.16,mkDisc=(()=>{const N=small0()?760:1180,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N),L=512,oct=(n,a)=>{const v=Array.from({length:n+2},()=>rnd());return i=>{const x=i/L*n,k=Math.floor(x);return a*mix(v[k],v[k+1],soft(x-k))}},o=[oct(9,.5),oct(26,.42),oct(70,.34),oct(170,.24)],edge=(r,a,b,e)=>soft(cl((r-a)/e))*soft(cl((b-r)/e));
 const den=Array.from({length:L+1},(_,i)=>{const r=.76+i/L*.38;let v=0;for(const[a,b,,q]of BANDS)v=Math.max(v,q*edge(r,a-.012,b+.012,.02));return v*Math.pow(cl(o.reduce((s,f)=>s+f(i),0)-.22),1.5)});
 const A=2048,Q=40,ns=new Float32Array(A*Q);for(let j=0;j<Q;j++){let v=0;for(let i=0;i<A*2;i++){v=v*.8+(rnd()-.5)*.62;ns[j*A+i%A]=v}}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=(x/N*2-1)*RR,Y=(y/N*2-1)*RR,r=Math.hypot(X,Y);if(r<.77||r>1.135)continue;const i=Math.floor((r-.76)/.38*L),a=Math.floor((Math.atan2(Y,X)/TAU+.5)*A)%A,f=ns[(Math.floor(r*N*.5)%Q)*A+a],al=den[i]*(.78+f*.75)+(rnd()-.5)*.1*den[i],k=(y*N+x)*4,w=den[i];im.data[k]=196+w*30;im.data[k+1]=208+w*22;im.data[k+2]=220+w*10;im.data[k+3]=cl(al)*255}
 g.putImageData(im,0,0);return c});
/* the ring costs a moment to prepare: it is made when the scene comes near, not while the page opens */
const pad=document.createElement('canvas'),gp=pad.getContext('2d');let GAL=null,GRAINS=[],disc=null,ray=null;
let made=false;const plain=()=>{GAL=null;GRAINS=mkGrains();disc=mkDisc()},makeRing=()=>{if(made)return;made=true;GAL=window.Galaxy?Galaxy(small0()):null;if(!GAL)plain()},makeRay=()=>{makeRing();if(!ray)ray=mkRay()};
const orbitAt=(c)=>{const [lx,ly]=c.at(.4998,LENS),s=clock,rx=small?W*.69:Math.min(W*.385,ih*.72),ry0=Math.min(rx*(small?.3:.27),ih*.17),ry=ry0*(1+.075*Math.sin(s*.43+1)),tilt=(small?6:8.5)+2.2*Math.sin(s*.62)+sx*1.4,k=tilt*Math.PI/180,C=Math.cos(k),Z=Math.sin(k),rest=ry0*Math.sin(SLOT)+rx*Math.cos(SLOT)*Math.sin((small?6:8.5)*Math.PI/180),/* leave room for the three lines under the lit step */cy=Math.min(ly+ih*.264,H-room-rest)+Math.sin(s*.8)*ih*.005+sy*4;
 return{lx,ly,rx,ry,cy,C,Z,p:(a,m=1)=>{const x=Math.cos(a)*rx*m,y=Math.sin(a)*ry*m;return[lx+x*C-y*Z,cy+x*Z+y*C,Math.sin(a)]}}};
const ang=i=>{let d=i-pos;d=((d+3)%6+6)%6-3;return[SLOT-d*Math.PI/3,d]};
const turn=a=>((a+Math.PI)%TAU+TAU)%TAU-Math.PI;
const COOL=Array.from({length:7},(_,i)=>`rgba(${168+i*8},${188+i*7},${206+i*6},${(.1+i*.125).toFixed(3)})`),WARM=Array.from({length:8},(_,i)=>`rgba(255,${205+i*6},${120+i*15},${(.14+i*.122).toFixed(3)})`);
const glow=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,232,180,1)');r.addColorStop(.35,'rgba(255,214,130,.35)');r.addColorStop(1,'rgba(240,186,49,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return c})();
/* light falling on the disc, by angle: a function of the distance to the beam, turned into a gradient that runs around the centre */
const around=(g,la,f)=>{const q=g.createConicGradient(la-Math.PI,0,0);for(let i=0;i<=48;i++)q.addColorStop(i/48,f(i/48*TAU-Math.PI));return q};
const dust=(o,la,seen)=>{const R=o.rx*RR+8,h=Math.min(H,(o.ry+o.rx*Math.abs(o.Z))*RR*2+16),S=small?1:Math.min(1.5,D),X=o.lx-R,Y=o.cy-h/2,x0=Math.max(0,X),x1=Math.min(W,X+R*2),w=Math.ceil((x1-x0)*S),hh=Math.ceil(h*S);if(pad.width<w||pad.height<hh){pad.width=w;pad.height=hh}
 const plane=()=>gp.setTransform(o.rx*o.C*S,o.rx*o.Z*S,-o.ry*o.Z*S,o.ry*o.C*S,(o.lx-x0)*S,(o.cy-Y)*S),all=()=>gp.fillRect(-RR,-RR,RR*2,RR*2);
 gp.setTransform(1,0,0,1,0,0);gp.globalCompositeOperation='source-over';gp.clearRect(0,0,pad.width,pad.height);plane();gp.rotate(clock*.021);gp.drawImage(disc,-RR,-RR,RR*2,RR*2);plane();
 if(gp.createConicGradient){const on=d=>{if(seen>=TAU)return 1;const p=((-d)%TAU+TAU)%TAU;return p<seen?cl(p>TAU-.5?0:1):cl(1-(p-seen)*9)};
  gp.globalCompositeOperation='source-atop';gp.fillStyle=around(gp,la,d=>`rgba(255,${Math.round(206+30*Math.exp(-d*d*40))},${Math.round(120+80*Math.exp(-d*d*40))},${(Math.exp(-d*d*5)*.95).toFixed(3)})`);all();
  gp.globalCompositeOperation='destination-in';gp.fillStyle=around(gp,la,d=>`rgba(0,0,0,${(on(d)*.5+Math.exp(-d*d*6.5)*.5*Math.max(on(d),Math.abs(d)<.3?1:0)).toFixed(3)})`);all()}
 const q=gp.createLinearGradient(0,-1,0,1);q.addColorStop(0,'rgba(0,0,0,.5)');q.addColorStop(1,'#000');gp.globalCompositeOperation='destination-in';gp.fillStyle=q;all();
 return{x0,Y,w,hh,S}};
const lay=(g,o,b,back)=>{g.save();g.beginPath();const R=o.rx*1.3,a=back?-1:1;g.moveTo(o.lx-R*o.C,o.cy-R*o.Z);g.lineTo(o.lx+R*o.C,o.cy+R*o.Z);g.lineTo(o.lx+R*o.C-a*R*o.Z,o.cy+R*o.Z+a*R*o.C);g.lineTo(o.lx-R*o.C-a*R*o.Z,o.cy-R*o.Z+a*R*o.C);g.clip();g.drawImage(b.cv||pad,0,0,b.w,b.hh,b.x0,b.Y,b.w/b.S,b.hh/b.S);g.restore()};
/* the single grains. la: where the light points, seen: how far around it has already been (0 to a full turn), back: the half behind the tower */
const ring=(g,o,la,seen,back)=>{const cool=COOL.map(()=>[]),warm=WARM.map(()=>[]),k=Math.max(.8,o.rx/520),U=o.rx;
 for(const q of GRAINS){const a=q[0]+clock*q[2],z=Math.sin(a);if((z<0)!==back)continue;const d=turn(a-la),past=((la-a)%TAU+TAU)%TAU;let on=1;if(seen<TAU){on=past<seen?1:cl(1-(past-seen)*9);if(on<=0&&Math.abs(d)>.5)continue}
  const[x,y]=o.p(a,q[1]);if(x<-4||x>W+4)continue;const n=(z+1)/2,lit=Math.exp(-d*d*17),tail=seen<TAU?Math.exp(-past*1.3)*.5:0,tw=.82+.18*Math.sin(clock*1.7+q[6]),b=q[4]*tw*((.24+.34*n)*on+tail+lit*1.1),r=q[3]*(.62+.55*n)*k;if(b<.05)continue;
  const w=(lit+tail)*1.4>.34+q[4]*.2,L=w?warm:cool,i=Math.min(L.length-1,Math.floor(b*L.length*.92));L[i].push(x,y+q[5]*U,r)}
 [[cool,COOL],[warm,WARM]].forEach(([L,C])=>L.forEach((v,i)=>{if(!v.length)return;g.fillStyle=C[i];g.beginPath();for(let j=0;j<v.length;j+=3){const r=v[j+2];if(r*D>2.2){g.moveTo(v[j]+r/2,v[j+1]);g.arc(v[j],v[j+1],r/2,0,TAU)}else g.rect(v[j]-r/2,v[j+1]-r/2,r,r)}g.fill()}));
 if(!back){g.globalCompositeOperation='lighter';NEAR.forEach(q=>{const a=q[0]+clock*q[2],z=Math.sin(a);if(z<.1)return;const d=turn(a-la),lit=Math.exp(-d*d*9);if(seen<TAU&&((la-a)%TAU+TAU)%TAU>seen)return;const[x,y]=o.p(a,q[1]),r=q[3]*k*(1+z);g.globalAlpha=q[4]*(.05+.5*lit)*z;g.drawImage(glow,x-r,y-r,r*2,r*2)});g.globalAlpha=1;g.globalCompositeOperation='source-over'}};
/* the light: one soft picture, drawn once, with a little mist in it. It leaves the lantern as wide as the glass lens, spreads slowly and thins out instead of ending somewhere */
const mkRay=(()=>{const c=document.createElement('canvas'),w=c.width=640,h=c.height=200,g=c.getContext('2d'),im=g.createImageData(w,h),n=Array.from({length:24*8},()=>rnd()),ns=(x,y)=>{const i=Math.floor(x)%23,j=Math.floor(y)%7,u=soft(x%1),v=soft(y%1),q=(a,b)=>n[b*24+a];return mix(mix(q(i,j),q(i+1,j),u),mix(q(i,j+1),q(i+1,j+1),u),v)};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/w,k=.36+.64*u,v=Math.abs((y+.5)/h*2-1)/k,e=v>=1?0:Math.pow(1-v*v,2.2),core=Math.exp(-v*v*7)*e,f=Math.pow(1-u,.95)*(1/(.8+u*.95))*(.7+.3*soft(cl((u-.012)/.07)))*soft(cl(u/.025)),m=.72+.4*ns(u*15,((y/h-.5)/k+.5)*4)*1.2,al=cl((e*.4+core*.34)*f*m),i=(y*w+x)*4,wh=cl(1.15-u*2.4);im.data[i]=255;im.data[i+1]=GAL?mix(205,242,wh):mix(180,234,wh);im.data[i+2]=GAL?mix(128,208,wh):mix(84,186,wh);im.data[i+3]=al*(GAL?.86:1)*255}
 g.putImageData(im,0,0);return c});
const MOTES=Array.from({length:56},()=>[rnd(),rnd()*2-1,.4+rnd()*1.1,.01+rnd()*.025,rnd()*TAU]);
const beam=(g,o,x,y,al,wd)=>{const{lx,ly}=o,L=Math.hypot(x-lx,y-ly)*1.42,h=o.rx*(small?.42:.33)*mix(.8,1,wd);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=al;g.translate(lx,ly);g.rotate(Math.atan2(y-ly,x-lx));g.drawImage(ray,0,-h/2,L,h);
 g.fillStyle='rgba(255,236,190,1)';MOTES.forEach(m=>{const u=(m[0]+clock*m[3])%1,v=m[1]*.8+Math.sin(clock*.5+m[4])*.1;g.globalAlpha=al*.55*(1-u)*(1-Math.abs(v))*(.5+.5*Math.sin(clock*1.3+m[4]));const r=m[2]*(.6+u);g.fillRect(u*L,v*h/2*u,r,r)});g.restore()};
/* now and then the lens looks straight at us: a short, soft flash */
const facing=la=>{const q=turn(la-Math.PI/2);return Math.exp(-q*q*16)};
const lampGlow=(o,al,la)=>{const fl=facing(la);gf.save();gf.globalCompositeOperation='lighter';[[ih*(.17+.16*fl),.3+.35*fl],[ih*(.05+.05*fl),.14+.6*fl]].forEach(([r,a])=>{gf.globalAlpha=a*al;gf.drawImage(glow,o.lx-r,o.ly-r,r*2,r*2)});gf.restore()};
/* where the beam lands on the dust */
const pool=(g,o,x,y,al)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.34*al;g.translate(x,y);g.rotate(Math.atan2(o.Z,o.C));g.scale(1,.24);const r=o.rx*.2;g.drawImage(glow,-r,-r,r*2,r*2);g.restore()};
const spark=(x,y,r,a)=>{gf.save();gf.globalCompositeOperation='lighter';gf.globalAlpha=a;gf.translate(x,y);gf.scale(1,.42);gf.drawImage(glow,-r,-r,r*2,r*2);gf.restore()};
/* ---- one frame ---- */
const show=(e,v)=>{e.style.opacity=v;e.style.visibility=v>0?'visible':'hidden'};
let idle=false;const draw=d=>{const off=t<F-1.5;if(!off||!idle){[gb,gf].forEach(g=>{g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H)});[cb,cf].forEach(c=>c.style.visibility=off?'hidden':'visible');idle=off}
 const Ty=(H-ih)/2+LT*ih,tx=small?W*.2:W*.5,x=mix(W*.5,tx,soft(ph(t,...TURN))),still=soft(ph(t,F,F+.6)),tail=film.currentTime>F-.3&&!film.error,blow=Math.exp(-Math.pow((t-2.36)/.62,2))*3.2,jx=blow*(Math.sin(clock*39)+Math.sin(clock*57+1))*W/2880,jy=blow*(Math.sin(clock*47+2)+Math.sin(clock*33))*W/2880,near=mix(1.07,1,io(ph(t,1.84,6.32)));
 if(t<F){const at=[.5,.62,near,x+jx+sx*5*(near>1.02?1:0),(H-ih)/2+.62*ih+jy];cam(film,...at);show(film,t>0?1:0);show(rock,t<.4?1:0);cam(rock,...at)}else show(rock,0);
 /* the last picture lies ready under the film, as good as invisible, so that nothing has to be prepared in the moment it is needed */
 if(t<F){show(sea,0);const w=t>1.2&&t<F?.004:0;show(top,w);tide=rest=0;if(w){cam(top,.5,LT,1,W*.5,Ty);cam(shaft,.5,LT,1,W*.5,Ty)}show(shaft,t>1.2?.004:0)}else show(shaft,still);
 if(t>=F&&skip&&still<1){show(rock,1);cam(rock,.5,.62,1.07,W*.5,(H-ih)/2+.62*ih)}
 if(t>F-.3){const k=mix(1,1.012,soft(ph(t,F+.4,F+2.4))),par=soft(ph(t,F,F+1)),at=[.5,LT,k,tx+sx*3*par,Ty+sy*2*par],cc=cam(top,...at);cam(shaft,...at);cam(sea,...at);
  /* the water never stops: the film runs on into the first moments of the sea, and the endless sea takes over from it at the same picture. The still picture only helps out when one of the two is missing */
  if(t>=F){if(still<1)tide=0;else if(!sea.paused&&(tide>0||sea.currentTime>.02))tide=Math.min(1,tide+d/(tail?.35:1.4));
   if(tail&&film.ended&&tide<=0)rest=Math.min(1,rest+d/.6);cam(film,...at);show(film,tail&&tide<1?1:0);show(top,tide>=1?1:tail?soft(rest):still);show(sea,soft(tide))}
  spin+=d*.0022*soft(ph(t,F+.3,F+2.2));if(still>0)stars(gb,cc,still,d);
  /* the lamp turns once all the way round and shows the orbit as it passes, then it rests on the first step */
  const sweep=io(ph(t,...T.ring)),grow=ph(t,T.ring[0],T.ring[0]+.3),txt=ph(t,...T.text);
  if(grow>0){if(!ray)makeRay();if(GAL&&GAL.state()<0)plain();const o=orbitAt(cc),i=Math.floor(pos+1e-6),f=soft(cl(pos-i)),p0=o.p(ang(i%6)[0]),p1=o.p(ang((i+1)%6)[0]);let la=SLOT,bx=mix(p0[0],p1[0],f),by=mix(p0[1],p1[1],f),wd=1;
   if(sweep<1){la=SLOT-TAU*(1-sweep);[bx,by]=o.p(la);wd=mix(.55,1,(Math.sin(la)+1)/2)}else if(f>0)la=mix(ang(i%6)[0],ang((i+1)%6)[0],f);
   const behind=Math.sin(la)<-.04,seen=sweep<1?TAU*sweep:TAU+1,al=grow*(sweep<1?mix(.62,.95,(Math.sin(la)+1)/2)*(1-.7*facing(la)):.95);
   const gal=GAL&&GAL.draw(o,la,seen,clock,W,H,small?1:Math.min(1.5,D),btn.map((e,j)=>{const[a,dd]=ang(j),[x,y,z]=o.p(a),on=cl(1-Math.abs(dd)*1.9),sc=(small?.66:.62)+.18*(z+1)+.12*on;return[x,y+e.h*.48*sc,e.w*sc*.42,e.h*.26*sc,txt*.82*(1-on)]})),b=gal||!GAL&&dust(o,la,seen);gb.globalAlpha=gf.globalAlpha=1;if(b){lay(gb,o,b,true);lay(gf,o,b,false)}if(!GAL)ring(gb,o,la,seen,true);if(behind)beam(gb,o,bx,by,al,wd);if(!GAL)ring(gf,o,la,seen,false);if(!behind)beam(gf,o,bx,by,al,wd);lampGlow(o,grow,sweep<1?la:0);pool(behind?gb:gf,o,bx,by,al*(gal?.35:1));
  li.forEach((el,j)=>{const[a,dd]=ang(j),[x,y,z]=o.p(a),n=(z+1)/2,on=cl(1-Math.abs(dd)*1.9),sc=(small?.66:.62)+.36*n+.12*on,hw=btn[j].w*sc/2,hid=z<0?cl((Math.abs(x-o.lx)-hw*.55-ih*.035)/40):1,edge=cl(Math.min(x-hw,W-x-hw)/18+.6),come=soft(cl(txt*2.2-Math.abs(dd)*.38)),al=(.4+.6*Math.max(n,on))*hid*edge*come;
    if(al>.02&&sweep>=1)spark(x,y,mix(9,o.rx*.085,on)*sc,al*(gal?mix(.4,.3,on):mix(.5,.95,on)));
    el.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${sc.toFixed(4)})`;el.style.opacity=al.toFixed(3);el.style.visibility=al<.04?'hidden':'visible';el.style.zIndex=Math.round(z*10+20);el.classList.toggle('on',on>.6&&come>.8);
    const v=cl(1-Math.abs(dd)*3)*come;det[j].style.opacity=v.toFixed(3);det[j].style.transform=`translate(-50%,${((1-v)*14).toFixed(1)}px)`})}
  orbit.style.opacity=grow>0?1:0;bar.style.opacity=txt}else{orbit.style.opacity=0;bar.style.opacity=0}
 orbit.style.pointerEvents=t>=T.text[0]?'':'none'};
/* ---- time and scroll ---- */
let asked=false,rolling=false,tide=0,rest=0;/* coy: since when the phone refuses to play by itself (it does so to save power), skip: the scene goes on without the film */let coy=0,skip=false;
let heard=-1,hush=0;
const frame=n=>{raf=0;if(!seen){if(!film.paused)film.pause();if(!sea.paused)sea.pause();return}const d=last?Math.min(.05,(n-last)/1000):0;last=n;clock+=d;const b=proc.getBoundingClientRect(),p=-b.top/H;deep.style.setProperty('--join',cl(b.top/(H*.5)).toFixed(3));
 if(ready){if(b.top<H*.22&&!run){run=true;if(p>1.2)t=T.end}/* leaving upwards winds the film back, so it plays again next time */if(b.top>H*.98&&run){run=false;t=0;coy=0;skip=false;pos=vel=0;spin=0;fall=null;nextFall=4;film.pause();film.currentTime=0}
  const fast=p>.32;if(run&&t<F){/* look for the end first: asking a finished film to play would start it again */if(film.ended||film.currentTime>F-.06)t=F;else if(film.paused&&!asked&&!coy){asked=true;film.play().then(()=>{asked=false;coy=0},e=>{asked=false;if(e.name==='NotAllowedError')coy=coy||n;else if(e.name!=='AbortError')skip=true})}if(coy&&(fast||n-coy>1600))skip=true;if(skip)t=F;film.playbackRate=fast?2.6:1;t=Math.max(t,Math.min(F,film.currentTime));/* the film has run dry on the way: on to the lamp */if(film.currentTime===heard){hush+=coy?0:d;if(hush>2.2)t=F}else{heard=film.currentTime;hush=0}}
  else if(run&&t<T.end)t=Math.min(T.end,t+d*(fast?3.2:1));
  if(run&&t>=F){const c=film.currentTime,on=c>F-.3&&!film.error&&!film.ended;if(film.playbackRate!==1)film.playbackRate=1;if(on&&film.paused&&!asked&&tide<1){asked=true;film.play().then(()=>{asked=false},()=>{asked=false})}
   if((!on||c>=E)&&sea.paused&&!rolling&&sea.readyState>(touch?0:2)){rolling=true;sea.play().then(()=>{rolling=false},()=>{rolling=true})}}else if(!sea.paused){sea.pause();sea.currentTime=0;tide=0}}
 const f=cl((p-.4)/.62,0,btn.length-1),i=Math.floor(f);want=Math.min(btn.length-1,i+soft(cl((f-i-.22)/.56)));if(t<T.text[0])want=0;
 for(let k=0;k<4;k++){vel+=(64*(want-pos)-16*vel)*d/4;pos+=vel*d/4}if(Math.abs(want-pos)<.0004&&Math.abs(vel)<.0004){pos=want;vel=0}pos=Math.max(0,pos);
 sx+=(mx-sx)*Math.min(1,d*3);sy+=(my-sy)*Math.min(1,d*3);draw(d);raf=requestAnimationFrame(frame)};
btn.forEach((b,i)=>{b.onclick=()=>{if(calm)return;const y=proc.getBoundingClientRect().top+scrollY;scrollTo({top:y+H*(.4+.62*i),behavior:'smooth'})};b.onfocus=()=>{if(b.matches(':focus-visible')&&!calm){t=T.end;run=true;b.onclick()}}});
/* a finger on the screen is a permission: a phone that refused before plays now */
addEventListener('touchend',()=>{if(!run||!seen)return;if(coy&&t<F&&film.paused)film.play().then(()=>{coy=0},()=>{});else if(t>=F&&sea.paused&&sea.src)sea.play().then(()=>{rolling=false},()=>{})},{passive:true});
/* without the film the scene goes straight to the lamp */
const miss=go=>{skip=true;t=F;go()};
/* phones get the light file, big or very sharp screens the large one */
/* how fast the line is right now, in bytes a second: taken from the videos that have already arrived, otherwise the browser's own guess */
const line=()=>{const e=performance.getEntriesByType('resource').filter(r=>/\.mp4/.test(r.name)&&r.transferSize>25e4&&r.responseStart>0);return e.length?Math.max(...e.map(r=>r.transferSize/(r.responseEnd-r.responseStart)*1000)):((navigator.connection||{}).downlink||9)*1.25e5};
const pick=v=>{const n=navigator.connection,r=line();return slim&&v.dataset.phone||(small||r<5e5||n&&n.saveData)&&v.dataset.small||iw*Math.min(2,devicePixelRatio||1)>2150&&r>9e5&&v.dataset.large||v.dataset.src};
/* on touch screens the whole file is fetched first and then played from memory: it starts at once and cannot run dry on the way */
const fetchTo=(v,u)=>touch?fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>u).then(s=>{v.src=s;v.load()}):Promise.resolve(v.src=u);
let worn=null;const dress=()=>{worn=slim;$$('img[data-src]',deep).forEach(i=>{const s=calm&&i.dataset.calm||slim&&i.dataset.phone||i.dataset.src;if(i.getAttribute('src')!==s)i.src=s})};
const later=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:1500}):setTimeout(f,120);
const load=()=>{dress();if(calm)return;later(()=>{makeRing();later(makeRay)});
 const pics=Promise.all($$('img',deep).map(i=>i.decode?i.decode().catch(()=>{}):0)),go=()=>{ready=true;if(!sea.src){sea.muted=true;sea.preload='auto';fetchTo(sea,pick(sea))}},start=()=>pics.then(()=>{if(!ready)go()}),lose=()=>pics.then(()=>{if(!ready)miss(go)}),src=pick(film);let lean=src===film.dataset.small,w=0;
 film.muted=true;film.preload='auto';film.addEventListener(touch?'loadedmetadata':'canplaythrough',start);film.addEventListener('error',()=>{if(film.src)lose()});
 /* on a slow line the pictures come first, then the film */
 (lean&&!small?pics:Promise.resolve()).then(()=>{if(!film.src)fetchTo(film,src);if(film.readyState>3)start()});
 /* nobody waits for long: after four seconds the light file takes over, after nine the scene goes on without the film */
 const watch=setInterval(()=>{if(ready)return clearInterval(watch);if(proc.getBoundingClientRect().top>H*.4)return;w+=.5;if(w===4&&!lean&&!touch){lean=true;film.src=film.dataset.small;film.load()}else if(w>=(touch?7:9))lose()},500)};
/* the phone was turned: other cut, other files */
const turned=()=>{if(worn===null||worn===slim||calm)return;dress();if(t<F){skip=true;t=F}tide=rest=0;rolling=false;fetchTo(sea,pick(sea));fetchTo(film,pick(film))};
const measure=()=>{btn.forEach(b=>{b.w=b.offsetWidth;b.h=b.offsetHeight});room=Math.max(...det.map(d=>d.offsetTop+d.offsetHeight))*1.1+H*.035};
size();measure();document.fonts&&document.fonts.ready.then(measure);
if(calm){load();const c=cam(top,.5,LT,1,small?W*.2:W/2,(H-ih)/2+LT*ih);shaft.style.visibility='hidden';return}
let lw=innerWidth;addEventListener('resize',()=>{if(small&&innerWidth===lw)return;lw=innerWidth;size();measure();turned()});
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
let asleep=true;proc.early=()=>{if(asleep){asleep=false;load()}};new IntersectionObserver((e,o)=>{if(e.at(-1).isIntersecting){o.disconnect();proc.early()}},{rootMargin:touch?'420% 0px':'160% 0px'}).observe(proc);
new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen&&!raf){last=0;raf=requestAnimationFrame(frame)}},{rootMargin:'-2px 0px 2%'}).observe(eye);
})();
