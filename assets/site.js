(()=>{
const $=s=>document.querySelector(s),hero=$('#hero'),film=$('#film'),vid=film.querySelector('video'),lit=$('.lit'),white=$('.white'),play=$('.play'),close=$('.close'),foot=$('.foot');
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

/* ---------- night sky: a real photograph. The brightest stars in it flicker, and now and then one falls ---------- */
(()=>{const box=$('.sky'),c=box.querySelector('canvas'),g=c.getContext('2d'),R=2/3;let w,h,S=[],met=null,next=2.6,on=true;if(calm)return;
 /* x, y, size of the brightest stars in the photo, as fractions of it */
 const D=[0.0882,0.4701,1.0,0.9289,0.1102,1.0,0.0335,0.0581,1.0,0.0691,0.3494,1.0,0.0859,0.3171,1.0,0.5769,0.1186,1.0,0.05,0.7286,1.0,0.1127,0.466,1.0,0.9818,0.2527,1.0,0.7344,0.0296,0.97,0.9966,0.3843,0.96,0.9201,0.0084,0.94,0.9542,0.4169,0.93,0.1123,0.8267,0.92,0.1408,0.7485,0.91,0.0286,0.0566,0.91,0.1561,0.0202,0.91,0.2433,0.0761,0.91,0.1734,0.0474,0.91,0.3916,0.3798,0.91,0.1732,0.3957,0.9,0.26,0.0894,0.89,0.995,0.158,0.89,0.2411,0.0684,0.88,0.0983,0.1467,0.88,0.6696,0.0648,0.86,0.1341,0.1647,0.86,0.211,0.0171,0.86,0.0953,0.4327,0.85,0.0494,0.0035,0.85,0.1115,0.3992,0.84,0.9393,0.2101,0.84,0.5065,0.0359,0.84,0.0208,0.4719,0.84,0.0671,0.0312,0.82,0.9532,0.1679,0.82,0.1029,0.1031,0.81,0.0229,0.0696,0.81,0.0544,0.0907,0.81,0.1352,0.3585,0.8,0.0551,0.0088,0.8,0.6676,0.0458,0.8,0.0733,0.6158,0.8,0.4237,0.0809,0.8,0.0304,0.1403,0.79,0.7748,0.1184,0.79,0.9052,0.2819,0.78,0.9355,0.4071,0.78,0.2465,0.0462,0.78,0.459,0.0198,0.78,0.0339,0.1935,0.77,0.0483,0.0175,0.77,0.8503,0.0874,0.77,0.0285,0.196,0.77,0.0358,0.3846,0.76,0.6109,0.0218,0.76,0.1169,0.9981,0.76,0.149,0.8527,0.75,0.3525,0.1124,0.75,0.332,0.3112,0.75,0.1783,0.0509,0.75,0.2605,0.0139,0.75,0.0394,0.3399,0.75,0.365,0.1734,0.74,0.342,0.4327,0.74,0.2284,0.1516,0.74,0.3078,0.1228,0.74,0.2458,0.0256,0.74,0.278,0.4418,0.72,0.3682,0.0527,0.72,0.218,0.1095,0.72,0.0761,0.5751,0.72,0.1283,0.2088,0.72,0.0298,0.2641,0.72,0.1094,0.0457,0.72,0.1721,0.3742,0.72,0.2344,0.0207,0.72,0.0714,0.2266,0.72,0.9219,0.0584,0.71,0.1559,0.0986,0.71,0.0047,0.6085,0.71,0.6921,0.3059,0.71,0.1845,0.0181,0.71,0.2458,0.7039,0.71,0.1218,0.7593,0.71,0.0843,0.3056,0.71,0.1075,0.9198,0.7,0.0614,0.3359,0.7,0.9796,0.6956,0.7,0.1416,0.4499,0.7,0.2027,0.0494,0.7,0.2372,0.1481,0.7,0.0088,0.0825,0.7,0.0833,0.3254,0.69,0.1647,0.0746,0.69,0.9433,0.1775,0.69,0.0538,0.0037,0.69,0.9913,0.651,0.69,0.0538,0.4972,0.69,0.16,0.081,0.68,0.0672,0.5134,0.68,0.089,0.1361,0.68,0.0487,0.3269,0.68,0.2901,0.5701,0.68,0.1939,0.8206,0.68,0.0346,0.5323,0.68,0.0396,0.1471,0.67,0.057,0.0667,0.67,0.0241,0.0119,0.67,0.5231,0.0626,0.67,0.4993,0.6577,0.67,0.2615,0.005,0.67,0.0528,0.8564,0.67,0.3006,0.222,0.67,0.0303,0.34,0.67,0.1066,0.2957,0.67,0.0286,0.2415,0.67,0.0674,0.0074,0.67,0.0539,0.0146,0.66,0.017,0.0335,0.66,0.8705,0.083,0.66,0.2594,0.1094,0.66,0.1323,0.4903,0.66,0.2364,0.0031,0.66,0.2044,0.052,0.66,0.1752,0.0688,0.66,0.9689,0.2871,0.66,0.1045,0.105,0.66,0.917,0.0527,0.66,0.9648,0.0801,0.66,0.1385,0.3443,0.66,0.0637,0.0713,0.66,0.001,0.5066,0.66,0.3131,0.0376,0.66,0.1719,0.5095,0.66,0.0635,0.3408,0.65,0.0799,0.4814,0.65,0.2401,0.0793,0.65,0.9342,0.052,0.65,0.0569,0.7936,0.65,0.5296,0.0345,0.65,0.0625,0.3922,0.65,0.9631,0.1839,0.65,0.0939,0.2875,0.65,0.0398,0.4066,0.65,0.1826,0.2824,0.65,0.1212,0.0516,0.65,0.961,0.0707,0.64,0.3308,0.0053,0.64,0.0991,0.9978,0.64];
 const glow=(()=>{const q=document.createElement('canvas');q.width=q.height=64;const z=q.getContext('2d'),r=z.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.1,'rgba(240,246,255,.6)');r.addColorStop(.35,'rgba(200,220,255,.1)');r.addColorStop(1,'rgba(200,220,255,0)');z.fillStyle=r;z.fillRect(0,0,64,64);return q})();
 const fit=()=>{const d=Math.min(devicePixelRatio||1,2);w=box.clientWidth;h=box.clientHeight;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);const iw=Math.max(w,h/R),ih=iw*R,ox=(w-iw)/2,oy=(h-ih)/2;S=[];for(let i=0;i<D.length;i+=3){const x=ox+D[i]*iw,y=oy+D[i+1]*ih;if(x>0&&x<w&&y>0&&y<h)S.push([x,y,D[i+2],i*1.7%6.28,.5+i*.37%1.9])}};
 const draw=t=>{g.clearRect(0,0,w,h);
  for(const [x,y,m,p,f] of S){const a=.5+.5*Math.sin(t*f+p)*Math.sin(t*f*.43+p*2.1),r=4+m*9*(.7+.3*a);g.globalAlpha=(.12+.6*a)*m;g.drawImage(glow,x-r,y-r,r*2,r*2)}g.globalAlpha=1;
  if(!met&&t>next){const L=Math.random()<.5,a=(L?.3:Math.PI-.3)+(Math.random()-.5)*.4;met={x:(L?.1:.9)*w+(Math.random()-.5)*w*.4,y:h*(.05+Math.random()*.5),dx:Math.cos(a),dy:Math.sin(a),n:260+Math.random()*300,t,d:.7+Math.random()*.4};next=t+8+Math.random()*9}
  if(met){const p=(t-met.t)/met.d;if(p>=1)met=null;else{const e=1-Math.pow(1-p,2),X=met.x+met.dx*met.n*e,Y=met.y+met.dy*met.n*e,T=Math.min(met.n*e,170)*(1-p*.35),f=p<.15?p/.15:Math.pow(1-p,1.1)/Math.pow(.85,1.1),q=g.createLinearGradient(X-met.dx*T,Y-met.dy*T,X,Y);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.7,`rgba(200,220,255,${.3*f})`);q.addColorStop(1,`rgba(255,255,255,${.95*f})`);g.strokeStyle=q;g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(X-met.dx*T,Y-met.dy*T);g.lineTo(X,Y);g.stroke();g.globalAlpha=f;g.drawImage(glow,X-10,Y-10,20,20);g.globalAlpha=1}}};
 fit();addEventListener('resize',fit);let s0=0;const loop=t=>{if(on){s0=s0||t;draw((t-s0)/1000);requestAnimationFrame(loop)}};new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(loop)}else on=v}).observe(hero);requestAnimationFrame(loop)})();
})();
