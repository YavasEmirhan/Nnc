(()=>{
const $=s=>document.querySelector(s),hero=$('#hero'),film=$('#film'),vid=film.querySelector('video'),lit=$('.lit'),white=$('.dark'),play=$('.play'),close=$('.close'),foot=$('.foot');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tall=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)');

/* ---------- two videos: a light loop at sea for the small window, the full film only when opened ---------- */
const full=film.querySelector('.full'),src=()=>tall.matches?'tall':'wide';
const load=()=>{const n=src();if(vid.dataset.n===n)return;vid.dataset.n=n;vid.poster='assets/loop-'+n+'.jpg';vid.src='assets/loop-'+n+'.mp4';if(!calm)vid.play().catch(()=>{})};
full.addEventListener('playing',()=>{if(open){film.classList.add('rolling');vid.pause()}});
const roll=()=>{const n=src();if(full.dataset.n!==n){full.dataset.n=n;full.src='assets/film-'+n+'.mp4'}else try{full.currentTime=0}catch{}full.play().catch(()=>{})};
const unroll=()=>{film.classList.remove('rolling');full.pause();if(!calm)vid.play().catch(()=>{})};

/* ---------- the film window. k: 0 resting, 1 open ---------- */
let open=false,k=0,from=0,t0=0,W=0,H=0,base={},big={},mx=0,my=0,x=0,y=0,rise=calm?0:1,riseT=0,raf=0,logo={};
const ease=t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2,out=t=>1-Math.pow(1-t,4);
const size=()=>{W=hero.clientWidth;H=hero.clientHeight;film.classList.remove('js');film.style.cssText='';const h=hero.getBoundingClientRect(),f=film.getBoundingClientRect(),l=white.getBoundingClientRect();
 base={x:f.left-h.left,y:f.top-h.top,w:f.width,h:f.height};logo={x:l.left-h.left,y:l.top-h.top};
 const vh=Math.min(innerHeight,H),g=Math.max(10,Math.min(W,vh)*.028);big={x:g,y:g,w:W-2*g,h:vh-2*g};film.classList.add('js');place()};
const place=()=>{const s=1-k,b=base,L=(a,z)=>a+(z-a)*k,X=L(b.x+x*s,big.x),Y=L(b.y+y*s+rise*H*.16,big.y);
 film.style.cssText=`left:${X}px;top:${Y}px;width:${L(b.w,big.w)}px;height:${L(b.h,big.h)}px`;lit.style.transform=`translate(${logo.x-X}px,${logo.y-Y}px)`};
const tick=t=>{raf=0;let go=false;
 if(t0){const p=Math.min(1,(t-t0)/(calm?1:850)),z=open?1:0;k=from+(z-from)*ease(p);if(p<1)go=true;else t0=0}
 if(riseT){const p=Math.min(1,Math.max(0,(t-riseT)/1500));rise=1-out(p);film.style.opacity=1;if(p<1)go=true;else riseT=0}
 x+=(mx-x)*.07;y+=(my-y)*.07;if(Math.abs(mx-x)+Math.abs(my-y)>.1)go=true;
 place();if(go)run()};
const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const set=o=>{if(o===open)return;open=o;from=k;t0=performance.now();film.classList.toggle('open',o);close.hidden=!o;play.setAttribute('aria-label',o?'Close the film':'Watch the film, large');foot.inert=o;
 document.documentElement.style.overflow=o?'hidden':'';if(o){scrollTo({top:0,behavior:'instant'});roll();close.focus({preventScroll:true})}else{unroll();play.focus({preventScroll:true})}run()};
play.onclick=()=>set(!open);close.onclick=()=>set(false);addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
if(!calm)hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=(e.clientX/W-.5)*10;my=(e.clientY/H-.5)*18;run()});
addEventListener('resize',()=>{load();size()});load();size();if(!calm){riseT=performance.now()+250;run()}
new IntersectionObserver(e=>{if(calm||open)return;e[0].isIntersecting?vid.play().catch(()=>{}):vid.pause()}).observe(film);

/* ---------- slogan: the letters are windows onto a moving night sky ---------- */
(()=>{const box=$('.say'),c=box.querySelector('canvas'),g=c.getContext('2d'),mask=document.createElement('canvas'),rim=document.createElement('canvas'),sky=new Image(),ONE=['Ideas with direction.'],TWO=['Ideas','with direction.'];
 const FONT=s=>'800 expanded '+s+'px "Anek Latin", sans-serif',GAP=.94,CAP=.7;let w=0,h=0,d=1,on=true,T=0,last=0,met=null,next=1.6,S=[];
 const wide=L=>{g.font=FONT(100);if('letterSpacing' in g)g.letterSpacing='-3px';return Math.max(...L.map(t=>g.measureText(t).width))/100};
 const fit=()=>{const H0=hero.getBoundingClientRect(),top=base.y+base.h,bot=foot.getBoundingClientRect().top-H0.top,gap=bot-top,lw=white.getBoundingClientRect().width;d=Math.min(devicePixelRatio||1,2);
  /* one line as wide as the film, or two lines when there is room for them; never wider than the logo */
  const one={L:ONE,s:Math.min(Math.max(base.w,tall.matches?lw:0)/wide(ONE),gap*.62/CAP)},two={L:TWO,s:Math.min(lw/wide(TWO),gap*.56/(GAP+CAP))},p=two.s>one.s*1.12?two:one,s=p.s,k=p.L.length;
  w=Math.ceil(wide(p.L)*s)+4;h=Math.ceil((CAP+(k-1)*GAP+.12)*s);box.style.cssText=`left:${(W-w)/2}px;top:${top+(gap-h)/2+s*.03}px;width:${w}px;height:${h}px`;
  for(const q of [c,mask,rim]){q.width=w*d;q.height=h*d}for(const q of [mask,rim]){const m=q.getContext('2d');m.scale(d,d);m.font=FONT(s);if('letterSpacing' in m)m.letterSpacing=-.03*s+'px';m.textAlign='center';m.textBaseline='alphabetic';m.strokeStyle='#0A2541';m.lineWidth=Math.max(3,s*.055);m.lineJoin='round';p.L.forEach((t,i)=>m[q===mask?'fillText':'strokeText'](t,w/2,(CAP+i*GAP+.05)*s))}
  let q=5;const r=()=>(q=(q*16807)%2147483647)/2147483647;S=Array.from({length:Math.round(w*h/900)},()=>[r()*w,r()*h,.6+r()*r()*1.5,r()*6.3,.8+r()*2.4]);draw()};
 const draw=()=>{g.setTransform(d,0,0,d,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#0A2541';g.fillRect(0,0,w,h);
  /* the sky turns around a point far above the words, so the stars drift across them */
  if(sky.naturalWidth){const R=Math.max(700,w*.78);g.save();g.globalCompositeOperation='lighter';g.translate(w/2,h/2);g.rotate(-T*.022);g.drawImage(sky,-R,-R,2*R,2*R);g.restore()}
  g.fillStyle='#fff';for(const [x,y,r,p,f] of S){const X=((x-T*7)%w+w)%w;g.globalAlpha=.25+.75*Math.pow(.5+.5*Math.sin(T*f+p),2);g.beginPath();g.arc(X,y,r,0,6.3);g.fill()}g.globalAlpha=1;
  if(met){const p=(T-met.t)/met.d;if(p>=1){met=null;next=T+2.6+Math.random()*3}else{const X=-w*.1+p*w*1.3,Y=met.y+p*h*met.s,L=w*.24,q=g.createLinearGradient(X-L,Y-L*met.s*h/w,X,Y);q.addColorStop(0,'rgba(240,186,49,0)');q.addColorStop(.75,'rgba(240,186,49,.85)');q.addColorStop(1,'#fff');g.strokeStyle=q;g.lineWidth=Math.max(2.5,h*.05);g.lineCap='round';g.beginPath();g.moveTo(X-L,Y-L*met.s*h/w);g.lineTo(X,Y);g.stroke()}}else if(T>next)met={t:T,d:1.5,y:h*(.1+Math.random()*.4),s:.25+Math.random()*.3};
  g.globalCompositeOperation='destination-in';g.setTransform(1,0,0,1,0,0);g.drawImage(mask,0,0);
  /* a thin navy rim keeps the letter edges clean when a star sits on them */
  g.globalCompositeOperation='source-atop';g.drawImage(rim,0,0)};
 const loop=t=>{if(!on){last=0;return}if(last)T+=Math.min(.1,(t-last)/1000);last=t;draw();requestAnimationFrame(loop)};
 const go=()=>{fit();addEventListener('resize',fit);if(calm)return;new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(loop)}else on=v}).observe(box);requestAnimationFrame(loop)};
 sky.onload=()=>{if(w)draw()};sky.src='assets/sky.webp';(document.fonts?document.fonts.load(FONT(60),'Ideas'):Promise.resolve()).then(go,go)})();
})();
