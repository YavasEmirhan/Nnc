(()=>{
const $=s=>document.querySelector(s),hero=$('#hero'),film=$('#film'),vid=film.querySelector('video'),lit=$('.lit'),white=$('.dark'),play=$('.play'),close=$('.close'),foot=$('.foot');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tall=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)');

/* ---------- two videos: a light loop at sea for the small window, the full film only when opened ---------- */
const src=()=>tall.matches?'tall':'wide';
const load=()=>{const n=src();if(vid.dataset.n===n)return;vid.dataset.n=n;vid.poster='assets/rest-'+n+'-2.jpg';vid.src='assets/rest-'+n+'-2.mp4';if(!calm)vid.play().catch(()=>{})};
/* the opened film is a playlist. To add a video, add a line: wide = file for laptops, tall = file for phones,
   upright = true for a vertical video (the window then turns upright and shows all of it) */
const LIST=[{wide:'film-wide',tall:'film-tall'},{wide:'newyear',tall:'newyear-s',upright:true}];
const FADE=1,deck=[...film.querySelectorAll('.full')];let at=0,cur=0;
const cue=(v,i)=>{const f='assets/'+LIST[i][src()]+'.mp4';if(v.dataset.f!==f){v.dataset.f=f;v.src=f}};
const start=(i,first)=>{const v=deck[cur];cue(v,i);try{v.currentTime=0}catch{}at=i;v.play().catch(()=>{});const show=()=>{if(!open||deck[cur]!==v)return;deck.forEach(o=>o.classList.toggle('show',o===v));if(first)film.classList.add('rolling'),vid.pause();turn(!!LIST[i].upright)};v.readyState>2&&!first?show():v.addEventListener('playing',show,{once:true})};
deck.forEach((v,n)=>{v.addEventListener('timeupdate',()=>{if(!open||n!==cur||!v.duration)return;const left=v.duration-v.currentTime,nx=(at+1)%LIST.length;
  if(left<7)cue(deck[1-n],nx);if(left<FADE){cur=1-n;start(nx);setTimeout(()=>{if(cur!==n)v.pause()},FADE*1000+200)}});v.addEventListener('ended',()=>{if(open&&n===cur){cur=1-n;start((at+1)%LIST.length)}})});
const roll=()=>{cur=0;start(0,true)};
const unroll=()=>{film.classList.remove('rolling');deck.forEach(v=>{v.pause();v.classList.remove('show')});if(!calm)vid.play().catch(()=>{})};

/* ---------- the film window. k: 0 resting, 1 open ---------- */
let open=false,k=0,from=0,t0=0,W=0,H=0,base={},big={},mx=0,my=0,x=0,y=0,rise=calm?0:1,riseT=0,raf=0,logo={},up=0,upF=0,upT=0,upTo=0;
const ease=t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2,out=t=>1-Math.pow(1-t,4);
const size=()=>{W=hero.clientWidth;H=hero.clientHeight;film.classList.remove('js');film.style.cssText='';const h=hero.getBoundingClientRect(),f=film.getBoundingClientRect(),l=white.getBoundingClientRect();
 base={x:f.left-h.left,y:f.top-h.top,w:f.width,h:f.height};logo={x:l.left-h.left,y:l.top-h.top};
 const vh=Math.min(innerHeight,H),g=Math.max(10,Math.min(W,vh)*.028);big={x:g,y:g,w:W-2*g,h:vh-2*g};film.classList.add('js');place()};
/* turn the open window upright for vertical videos, and back */
const turn=o=>{if(upTo===+o)return;upTo=+o;upF=up;upT=performance.now();run()};
const place=()=>{const s=1-k,b=base,pw=Math.min(big.w,big.h*9/16),ph=pw*16/9,B={x:big.x+(big.w-pw)/2*up,y:big.y+(big.h-ph)/2*up,w:big.w+(pw-big.w)*up,h:big.h+(ph-big.h)*up},L=(a,z)=>a+(z-a)*k,X=L(b.x+x*s,B.x),Y=L(b.y+y*s+rise*H*.16,B.y);
 film.style.cssText=`left:${X}px;top:${Y}px;width:${L(b.w,B.w)}px;height:${L(b.h,B.h)}px`;lit.style.transform=`translate(${logo.x-X}px,${logo.y-Y}px)`};
const tick=t=>{raf=0;let go=false;
 if(t0){const p=Math.min(1,(t-t0)/(calm?1:850)),z=open?1:0;k=from+(z-from)*ease(p);if(p<1)go=true;else t0=0}
 if(upT){const p=Math.min(1,(t-upT)/(calm?1:1000));up=upF+(upTo-upF)*ease(p);if(p<1)go=true;else upT=0}
 if(!open&&!t0&&k===0){up=upTo=0;upT=0}
 if(riseT){const p=Math.min(1,Math.max(0,(t-riseT)/1500));rise=1-out(p);film.style.opacity=1;if(p<1)go=true;else riseT=0}
 x+=(mx-x)*.07;y+=(my-y)*.07;if(Math.abs(mx-x)+Math.abs(my-y)>.1)go=true;
 place();if(go)run()};
const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const set=o=>{if(o===open)return;open=o;from=k;t0=performance.now();film.classList.toggle('open',o);hero.classList.toggle('on',o);close.hidden=!o;play.setAttribute('aria-label',o?'Close the film':'Watch the film, large');foot.inert=o;
 document.documentElement.style.overflow=o?'hidden':'';if(o){scrollTo({top:0,behavior:'instant'});roll();close.focus({preventScroll:true})}else{unroll();play.focus({preventScroll:true})}run()};
play.onclick=()=>set(!open);close.onclick=()=>set(false);addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
if(!calm)hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=(e.clientX/W-.5)*10;my=(e.clientY/H-.5)*18;run()});
addEventListener('resize',()=>{load();size()});load();size();if(!calm){riseT=performance.now()+250;run()}
new IntersectionObserver(e=>{if(calm||open)return;e[0].isIntersecting?vid.play().catch(()=>{}):vid.pause()}).observe(film);

/* ---------- slogan: the letters are windows onto a night sky with falling stars. Drawn live, so it is sharp at any size and never loops ---------- */
(()=>{const box=$('.say'),c=box.querySelector('canvas'),g=c.getContext('2d'),mk=()=>document.createElement('canvas'),mask=mk(),rim=mk(),base0=mk(),ONE=['Ideas with direction.'],TWO=['Ideas','with direction.'];
 const FONT=s=>'800 expanded '+s+'px "Anek Latin", sans-serif',GAP=.94,CAP=.7;let w=0,h=0,d=1,lines=1,on=true,T=0,last=0,S=[],M=[],next=.5,px,py,a0,span;
 const wide=L=>{g.font=FONT(100);if('letterSpacing' in g)g.letterSpacing='-3px';return Math.max(...L.map(t=>g.measureText(t).width))/100};
 const night=(q,m)=>{const v=m.createLinearGradient(0,0,0,h);v.addColorStop(0,'#071726');v.addColorStop(1,'#0C2C4E');m.fillStyle=v;m.fillRect(0,0,w,h)};
 const fit=()=>{const H0=hero.getBoundingClientRect(),top=base.y+base.h,bot=foot.getBoundingClientRect().top-H0.top,gap=bot-top,lw=white.getBoundingClientRect().width;d=Math.min(devicePixelRatio||1,2);
  /* one line as wide as the film, or two lines when there is room for them; never wider than the logo */
  const one={L:ONE,s:Math.min(Math.max(base.w,tall.matches?lw:0)/wide(ONE),gap*.62/CAP)},two={L:TWO,s:Math.min(lw/wide(TWO),gap*.56/(GAP+CAP))},p=two.s>one.s*1.12?two:one,s=p.s;lines=p.L.length;
  w=Math.ceil(wide(p.L)*s)+4;h=Math.ceil((CAP+(lines-1)*GAP+.12)*s);box.style.cssText=`left:${(W-w)/2}px;top:${top+(gap-h)/2+s*.03}px;width:${w}px;height:${h}px`;
  for(const q of [c,mask,rim,base0]){q.width=w*d;q.height=h*d}
  for(const q of [mask,rim]){const m=q.getContext('2d');m.scale(d,d);m.font=FONT(s);if('letterSpacing' in m)m.letterSpacing=-.03*s+'px';m.textAlign='center';m.textBaseline='alphabetic';m.lineWidth=Math.max(2.4,s*.04);m.lineJoin='round';p.L.forEach((t,i)=>m[q===mask?'fillText':'strokeText'](t,w/2,(CAP+i*GAP+.05)*s));if(q===rim){m.globalCompositeOperation='source-in';night(q,m)}}
  const b=base0.getContext('2d');b.scale(d,d);night(base0,b);
  /* stars travel on wide arcs around a point high above the words */
  px=w*.62;py=-w*1.5;const lo=-py,hi=Math.hypot(w*.62,h-py),aL=Math.atan2(-py,-px),aR=Math.atan2(-py,w-px);a0=aR-.01;span=aL-aR+.02;let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647;
  S=Array.from({length:Math.min(3600,Math.round(w*(hi-lo)/78))},()=>{const m=Math.pow(r(),5);return[lo+r()*(hi-lo),r()*span,.42+m*1.15,.42+r()*.45+m*.4,r()*6.3,.7+r()*2.6,r()<.22?'#BFD2FF':'#fff']});M=[];draw()};
 const fall=()=>{const a=(lines>1?.62:.36)+(Math.random()-.5)*.16,n=(lines>1?.36:.3)*w*(.75+Math.random()*.6);M.push({t:T,d:.8+Math.random()*.45,x:Math.random()*w*.92-w*.05,y:-h*.15+Math.random()*h*(lines>1?.6:.35),cx:Math.cos(a),cy:Math.sin(a),n,b:.75+Math.random()*.25})};
 const draw=()=>{g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(base0,0,0);g.setTransform(d,0,0,d,0,0);
  const turn=T*20/(w*1.6);for(const [R,a,r,b,p,f,col] of S){const A=a0+(((a-turn)%span)+span)%span,x=px+Math.cos(A)*R,y=py+Math.sin(A)*R;if(y<-2||y>h+2)continue;g.globalAlpha=Math.min(1,b*(.72+.28*Math.sin(T*f+p)));g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,6.3);g.fill()}
  if(!calm&&T>next){fall();if(Math.random()<.25)fall();next=T+.3+Math.random()*.6}
  M=M.filter(m=>T-m.t<m.d);for(const m of M){const p=(T-m.t)/m.d,e=1-Math.pow(1-p,1.6),D=m.n*1.5*e,L=Math.min(D,m.n)*(p>.6?(1-p)/.4:1),X=m.x+m.cx*D,Y=m.y+m.cy*D,tx=X-m.cx*L,ty=Y-m.cy*L,v=g.createLinearGradient(tx,ty,X,Y);v.addColorStop(0,'rgba(200,220,255,0)');v.addColorStop(.7,'rgba(232,241,255,.72)');v.addColorStop(1,'#fff');
   g.globalAlpha=m.b*(p<.12?p/.12:p>.7?(1-p)/.3:1);g.fillStyle=v;const k=(lines>1?2.1:1.6);g.beginPath();g.moveTo(tx,ty);g.lineTo(X-m.cy*k,Y+m.cx*k);g.arc(X,Y,k,Math.atan2(m.cx,-m.cy),Math.atan2(-m.cx,m.cy),true);g.closePath();g.fill()}
  g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.setTransform(1,0,0,1,0,0);g.drawImage(mask,0,0);
  /* a thin rim without stars keeps the letter edges clean */
  g.globalCompositeOperation='source-atop';g.drawImage(rim,0,0)};
 const loop=t=>{if(!on){last=0;return}if(last)T+=Math.min(.1,(t-last)/1000);last=t;draw();requestAnimationFrame(loop)};
 const go=()=>{fit();addEventListener('resize',fit);if(calm)return;new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(loop)}else on=v}).observe(box);requestAnimationFrame(loop)};
 (document.fonts?document.fonts.load(FONT(60),'Ideas'):Promise.resolve()).then(go,go)})();
})();
