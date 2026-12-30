(()=>{
const $=s=>document.querySelector(s),hero=$('#hero'),film=$('#film'),lit=$('.lit'),white=$('.dark'),play=$('.play'),close=$('.close'),foot=$('.foot');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tall=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)');

/* ---------- the videos. They play one after another, in the small window and in the opened one.
   To add a video, add a line. rest = light file for the small window, full = file for the opened window; wide for laptops,
   tall for phones. upright = true for a vertical video: the window first turns to 9:16, then the video comes in. ---------- */
const LIST=[
 {rest:{wide:'voyage-2-s',tall:'voyage-2-tall-s'},full:{wide:'voyage-2',tall:'voyage-2-tall'},cover:true},
 {rest:{wide:'newyear-s',tall:'newyear-s'},full:{wide:'newyear',tall:'newyear-s'},upright:true}];
const FADE=450,TURN=950,wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
let open=false,at=0,job=0,on=null,vis=true;
const reel=LIST.map(c=>{const mk=()=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='none';v.tabIndex=-1;v.setAttribute('aria-hidden','true');lit.before(v);return v};return{r:mk(),f:mk()}});
const clip=(i,o=open)=>o?reel[i].f:reel[i].r;
const cue=(i,o=open)=>{const v=clip(i,o),n=(o?LIST[i].full:LIST[i].rest)[tall.matches?'tall':'wide'];if(v.dataset.n!==n){v.dataset.n=n;if(LIST[i].cover&&!o)v.poster='assets/'+n+(calm?'-end':'')+'.jpg';v.src='assets/'+n+'.mp4'}v.preload='auto';return v};
/* bring a video in: t = where to start. The one before it stays until this one really plays */
const enter=(v,t,my)=>new Promise(done=>{const old=on;let ok=false;try{v.currentTime=t}catch{}
 const go=()=>{if(ok||my!==job)return;ok=true;v.classList.add('show');on=v;reel.forEach(c=>[c.r,c.f].forEach(o=>{if(o!==v&&(o===old||o.classList.contains('show')||!o.paused)){o.classList.remove('show');setTimeout(()=>{if(on!==o)o.pause()},FADE+80)}}));done()};
 v.addEventListener('playing',go,{once:true});v.play().catch(()=>{});if(!v.paused&&v.readyState>2&&!t)go()});
const next=async()=>{const my=++job,i=(at+1)%LIST.length,v=cue(i);if(on){on.classList.remove('show')}await wait(FADE);if(my!==job)return;if(on){on.pause();on=null}
 at=i;const was=upTo;turn(LIST[i].upright);if(was!==upTo)await wait(TURN);if(my!==job)return;enter(v,0,my)};
reel.forEach((c,i)=>[c.r,c.f].forEach(v=>{v.addEventListener('timeupdate',()=>{if(v!==on||!v.duration)return;const left=v.duration-v.currentTime;if(left<6)cue((i+1)%LIST.length);if(left<FADE/1000+.12)next()});v.addEventListener('ended',()=>{if(v===on)next()})}));
/* opening and closing keep the video that is on screen; a vertical one goes on from the same second */
const swap=o=>{const my=++job,from=on,v=cue(at,o);turn(LIST[at].upright);if(!o&&calm){if(from){from.classList.remove('show');from.pause()}on=clip(at,false);on.classList.add('show');return}enter(v,LIST[at].upright&&from?from.currentTime:0,my)};
const load=()=>{const v=cue(at);if(calm&&!open){on=v;v.classList.add('show');return}if(on!==v||v.paused){v.classList.add('show');enter(v,0,++job)}};

/* ---------- the film window. k: 0 resting, 1 open. up: 0 lying, 1 upright (9:16) ---------- */
let k=0,from=0,t0=0,W=0,H=0,base={},baseUp={},big={},bigUp={},say=null,mx=0,my=0,x=0,y=0,rise=calm?0:1,riseT=0,raf=0,logo={},up=0,upF=0,upT=0,upTo=0;
const ease=t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2,out=t=>1-Math.pow(1-t,4);
const size=()=>{W=hero.clientWidth;H=hero.clientHeight;film.classList.remove('js');film.style.cssText='';const h=hero.getBoundingClientRect(),f=film.getBoundingClientRect(),l=white.getBoundingClientRect();
 base={x:f.left-h.left,y:f.top-h.top,w:f.width,h:f.height};logo={x:l.left-h.left,y:l.top-h.top};
 const vh=Math.min(innerHeight,H),g=Math.max(10,Math.min(W,vh)*.028);big={x:g,y:g,w:W-2*g,h:vh-2*g};
 const pw=Math.min(big.w,big.h*9/16),ph=pw*16/9;bigUp={x:big.x+(big.w-pw)/2,y:big.y+(big.h-ph)/2,w:pw,h:ph};film.classList.add('js');stand();place()};
/* the upright window keeps its top edge and grows sideways and down. When the slogan can part, the window goes between its halves
   down to the foot of the page; otherwise the slogan steps down as one line and the window stops above it */
const stand=()=>{let h=base.h;if(say)h=(say.split?say.floor:say.line)-base.y;const w=Math.min(tall.matches?W*.92:base.w,h*9/16);baseUp={x:(W-w)/2,y:base.y,w,h:w*16/9}};
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,w:a.w+(b.w-a.w)*t,h:a.h+(b.h-a.h)*t});
/* turn the window upright for vertical videos, and back */
const turn=o=>{o=+!!o;if(upTo===o)return;upTo=o;upF=up;upT=performance.now();run()};
const place=()=>{const s=1-k,a=mix(base,baseUp,up);a.x+=x*s;a.y+=y*s+rise*H*.16;const c=mix(a,mix(big,bigUp,up),k);
 film.style.cssText=`left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px`;lit.style.transform=`translate(${logo.x-c.x}px,${logo.y-c.y}px)`};
const tick=t=>{raf=0;let go=false;
 if(t0){const p=Math.min(1,(t-t0)/(calm?1:850)),z=open?1:0;k=from+(z-from)*ease(p);if(p<1)go=true;else t0=0}
 if(upT){const p=Math.min(1,(t-upT)/(calm?1:TURN));up=upF+(upTo-upF)*ease(p);if(p<1)go=true;else upT=0}
 if(riseT){const p=Math.min(1,Math.max(0,(t-riseT)/1500));rise=1-out(p);if(p<1)go=true;else riseT=0}
 x+=(mx-x)*.07;y+=(my-y)*.07;if(Math.abs(mx-x)+Math.abs(my-y)>.1)go=true;
 place();if(go)run()};
const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const set=o=>{if(o===open)return;open=o;from=k;t0=performance.now();film.classList.toggle('open',o);hero.classList.toggle('on',o);close.hidden=!o;play.setAttribute('aria-label',o?'Close the film':'Watch the film, large');foot.inert=o;
 document.documentElement.style.overflow=o?'hidden':'';if(o)scrollTo({top:0,behavior:'instant'});swap(o);(o?close:play).focus({preventScroll:true});run()};
play.onclick=()=>set(!open);close.onclick=()=>set(false);addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
if(!calm)hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=(e.clientX/W-.5)*10;my=(e.clientY/H-.5)*18;run()});
let wasTall=tall.matches;addEventListener('resize',()=>{size();if(wasTall!==tall.matches){wasTall=tall.matches;load()}});size();load();if(!calm){riseT=performance.now()+250;run()}
new IntersectionObserver(e=>{vis=e.at(-1).isIntersecting;if(calm||open||!on)return;vis?on.play().catch(()=>{}):on.pause()}).observe(film);

/* ---------- slogan: the letters are windows onto a night sky with falling stars. Drawn live, so it is sharp at any size and never loops ---------- */
(()=>{const box=$('.say'),c=box.querySelector('canvas'),g=c.getContext('2d'),mk=()=>document.createElement('canvas'),mask=mk(),rim=mk(),thin=mk(),base0=mk(),ONE=['Ideas with direction.'],TWO=['Ideas','with direction.'];
 const FONT=s=>'800 expanded '+s+'px "Anek Latin", sans-serif',GAP=.94,CAP=.7;const PLATE=new Image,SKYDATA=[2640,1131,[[2287,577,1.0],[442,382,1.0],[1037,817,1.0],[914,538,1.0],[592,393,1.0],[2145,733,1.0],[2552,323,1.0],[681,16,1.0],[697,723,1.0],[1011,311,1.0],[370,879,1.0],[1926,258,1.0],[12,757,1.0],[2428,783,1.0],[1645,961,1.0],[504,70,1.0],[727,84,1.0],[1759,650,1.0],[515,437,1.0],[653,266,1.0],[1738,863,1.0],[2130,617,1.0],[1186,224,1.0],[456,422,1.0],[1417,921,1.0],[531,344,1.0],[954,484,1.0],[1434,668,1.0],[1619,1060,1.0],[1049,298,1.0],[617,513,1.0],[1670,989,1.0],[592,308,1.0],[2588,732,1.0],[716,589,1.0],[2479,375,1.0],[969,723,1.0],[506,418,1.0],[2313,429,1.0],[992,182,1.0],[445,365,1.0],[2198,522,1.0],[1227,488,1.0],[1021,1113,1.0],[2263,250,1.0],[636,356,1.0],[1232,489,1.0],[1024,578,1.0],[2200,639,1.0],[2551,548,1.0],[158,648,1.0],[423,323,1.0],[746,710,1.0],[1423,684,1.0],[824,146,1.0],[2306,546,1.0],[673,1001,1.0],[1856,561,1.0],[487,327,1.0],[2135,400,1.0],[2013,122,1.0],[422,329,1.0],[1072,204,1.0],[2388,213,1.0],[1304,1105,1.0],[2017,548,1.0],[2258,1122,1.0],[246,729,1.0],[2401,176,1.0],[2308,345,1.0],[1809,1083,1.0],[2602,131,1.0],[672,278,1.0],[2567,679,1.0],[296,65,1.0],[1951,299,1.0],[2127,1130,1.0],[2489,481,1.0],[1742,476,1.0],[2319,902,1.0],[383,290,1.0],[1007,131,1.0],[729,359,1.0],[299,381,1.0],[734,578,1.0],[775,621,1.0],[2034,609,1.0],[2250,496,1.0],[740,487,1.0],[506,149,1.0],[2401,436,1.0],[1686,591,1.0],[1565,847,1.0],[739,692,1.0],[1601,849,1.0],[1530,855,1.0],[148,302,1.0],[883,702,1.0],[552,75,1.0],[2391,496,1.0],[1936,1016,1.0],[1560,265,1.0],[1646,591,1.0],[2107,541,1.0],[1151,162,1.0],[2138,430,1.0],[900,359,1.0],[965,501,1.0],[1898,1076,1.0],[295,120,1.0],[2554,904,1.0],[112,432,1.0],[782,596,1.0],[386,415,1.0],[1458,70,1.0],[883,680,1.0],[704,930,1.0],[912,552,1.0],[920,509,1.0],[475,69,1.0],[1151,575,1.0],[337,1127,1.0],[792,839,1.0],[1821,958,1.0],[1222,447,1.0],[1715,938,1.0],[616,16,1.0],[1495,774,1.0],[1683,862,1.0],[1773,992,1.0],[1288,1080,1.0],[609,556,1.0],[2345,525,1.0],[426,311,1.0],[2135,251,1.0],[2612,807,1.0],[2201,527,1.0],[848,136,1.0],[450,316,1.0],[1843,956,1.0],[580,137,1.0],[983,623,1.0],[367,613,1.0],[1020,563,1.0],[1010,188,1.0],[2052,1083,1.0],[2582,865,1.0],[845,201,1.0],[521,901,1.0],[730,236,1.0],[1051,858,1.0],[1916,797,1.0],[735,911,1.0],[1458,63,1.0],[1573,984,1.0],[996,897,1.0],[576,546,1.0],[756,423,1.0],[520,516,1.0],[971,862,1.0],[1463,656,1.0],[34,87,1.0],[2594,282,1.0],[519,520,1.0],[2223,459,1.0],[2614,955,1.0],[1162,807,1.0],[719,598,1.0],[1514,839,1.0],[789,688,1.0],[4,797,1.0],[1006,607,1.0],[2225,740,1.0],[423,714,1.0],[2212,494,1.0],[1600,966,1.0],[2474,790,1.0],[1846,1031,1.0],[881,10,1.0],[1345,568,1.0],[336,300,1.0],[213,56,1.0],[1171,34,1.0],[2302,413,1.0],[1688,870,1.0],[2068,45,1.0],[1852,507,1.0],[1428,677,1.0],[2245,23,1.0],[796,868,1.0]]];let sky0=0;
 let w=0,h=0,d=1,lines=1,cw=0,fs=0,f1=0,part=[0,0],seen=-1,on=true,T=0,last=0,S=[],M=[],next=.5,px,py,a0,span;
 const wide=L=>{g.font=FONT(100);if('letterSpacing' in g)g.letterSpacing='-3px';return Math.max(...L.map(t=>g.measureText(t).width))/100};
 const night=(q,m)=>{const w=cw;const v=m.createLinearGradient(0,0,0,h);v.addColorStop(0,'#071726');v.addColorStop(1,'#0C2C4E');m.fillStyle=v;m.fillRect(0,0,w,h)};
 const soft=t=>t*t*(3-2*t);
 /* the letters, as a mask and as a rim. When the window stands up, the two halves move apart to let it through */
 const letters=()=>{const o=say?up*(1-k):0;if(Math.abs(o-seen)<.0008)return;seen=o;box.style.transform=say.split?'':`translateY(${say.drop*o}px)`;const s=fs;
  for(const q of [mask]){const m=q.getContext('2d');m.setTransform(1,0,0,1,0,0);m.globalCompositeOperation='source-over';m.clearRect(0,0,q.width,q.height);m.scale(d,d);m.font=FONT(s);if('letterSpacing' in m)m.letterSpacing=-.03*s+'px';m.textBaseline='alphabetic';m.lineWidth=Math.max(2.4,s*.04);m.lineJoin='round';m.fillStyle=m.strokeStyle='#000';const put=(t,X,Y)=>m[q===mask?'fillText':'strokeText'](t,X,Y);
   if(say.split){m.textAlign='left';const L=(cw-w)/2+2,R=L+w-4-part[1],half=baseUp.w/2+26;put('Ideas with',L+(cw/2-half-part[0]-L)*o,(CAP+.05)*s);put('direction.',R+(cw/2+half-R)*o,(CAP+.05)*s)}
   else{/* two lines become one: first the words shrink and slide apart, then the first one drops beside the second */
    m.textAlign='left';const a=soft(Math.min(1,o/.62)),b=soft(Math.max(0,(o-.42)/.58)),z=s+(f1-s)*a,t=['Ideas','with direction.'],n=wide(ONE),n0=lines>1?0:n*s,end=h-(.12-.05)*f1;
    m.font=FONT(z);if('letterSpacing' in m)m.letterSpacing=-.03*z+'px';m.lineWidth=Math.max(2.4,z*.04);
    t.forEach((q,i)=>{const v=part[i],x0=lines>1?(cw-v*s)/2:i?(cw+n0)/2-v*s:(cw-n0)/2,x1=i?(cw+n*f1)/2-v*f1:(cw-n*f1)/2,y0=(CAP+(lines>1?i*GAP:0)+.05)*s;put(q,x0+(x1-x0)*a,y0+(end-y0)*b)})}
   }
  {const m=rim.getContext('2d'),r=Math.max(1.1,s*.017)*d;m.setTransform(1,0,0,1,0,0);thin.width=mask.width;thin.height=mask.height;const n=thin.getContext('2d');n.drawImage(mask,0,0);n.globalCompositeOperation='destination-in';for(let i=0;i<8;i++)n.drawImage(mask,Math.cos(i*.7854)*r,Math.sin(i*.7854)*r);m.globalCompositeOperation='source-over';m.clearRect(0,0,rim.width,rim.height);m.drawImage(mask,0,0);m.globalCompositeOperation='destination-out';m.drawImage(thin,0,0);m.scale(d,d);m.globalCompositeOperation='source-in';night(rim,m)}};
 const fit=()=>{const H0=hero.getBoundingClientRect(),top=base.y+base.h,bot=foot.getBoundingClientRect().top-H0.top,gap=bot-top,lw=white.getBoundingClientRect().width;d=Math.min(devicePixelRatio||1,2);
  /* one line as wide as the film, or two lines when there is room for them; never wider than the logo */
  const one={L:ONE,s:Math.min(Math.max(base.w,tall.matches?lw:0)/wide(ONE),gap*.62/CAP)},two={L:TWO,s:Math.min(lw/wide(TWO),gap*.56/(GAP+CAP))},p=two.s>one.s*1.12?two:one,s=p.s;lines=p.L.length;
  w=Math.ceil(wide(p.L)*s)+4;h=Math.ceil((CAP+(lines-1)*GAP+.12)*s);fs=s;const y0=top+(gap-h)/2+s*.03,P=(q=>{q.selectNodeContents(foot.children[0]);return Math.max(...[...q.getClientRects()].filter(r=>r.width<foot.children[0].clientWidth-1).map(r=>r.right),0)})(document.createRange())-H0.left||W,A=foot.children[1].getBoundingClientRect().left-H0.left;
  /* how far down the window may go: as far to the foot of the page as it fits between the text and the button */
  const side=Math.min(W/2-P,A-W/2)-16,floor=Math.max(bot-18,Math.min(H-20,base.y+side*32/9)),room=Math.min(base.w,(floor-base.y)*9/16)+56;
  /* one line and enough width: the slogan can part in the middle */
  const split=lines===1&&w+room+40<W&&floor>=y0+h+10;f1=split?s:Math.min(s,lw/wide(ONE));const sill=bot-Math.max(18,Math.min(30,H*.027)),h1=(CAP+.12)*f1;
  say={split,floor,drop:sill-y0-h,line:sill-h1-Math.max(16,Math.min(24,H*.022))};stand();place();cw=split?Math.ceil(w+room+24):w;part=split?[wide(['Ideas with'])*s,wide(['direction.'])*s]:[wide(['Ideas']),wide(['with direction.'])];
  box.style.cssText=`left:${(W-cw)/2}px;top:${y0}px;width:${cw}px;height:${h}px`;
  for(const q of [c,mask,rim,base0]){q.width=cw*d;q.height=h*d}
  seen=-1;letters();
  const b=base0.getContext('2d');b.scale(d,d);night(base0,b);
  /* stars travel on wide arcs around a point high above the words */
  px=cw*.62;py=-cw*1.5;const lo=-py,hi=Math.hypot(cw*.62,h-py),aL=Math.atan2(-py,-px),aR=Math.atan2(-py,cw-px);a0=aR-.01;span=aL-aR+.02;let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647;
  S=Array.from({length:Math.min(3600,Math.round(cw*(hi-lo)/78))},()=>{const m=Math.pow(r(),5);return[lo+r()*(hi-lo),r()*span,.42+m*1.15,.42+r()*.45+m*.4,r()*6.3,.7+r()*2.6,r()<.22?'#BFD2FF':'#fff']});M=[];draw()};
 const fall=()=>{const a=(lines>1?.62:.36)+(Math.random()-.5)*.16,n=(lines>1?.36:.3)*w*(.75+Math.random()*.6);M.push({t:T,d:.8+Math.random()*.45,x:Math.random()*cw*.92-cw*.05,y:-h*.15+Math.random()*h*(lines>1?.6:.35),cx:Math.cos(a),cy:Math.sin(a),n,b:.75+Math.random()*.25})};
 const draw=()=>{letters();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(base0,0,0);g.setTransform(d,0,0,d,0,0);
  /* a photograph of the night drifts behind the letters, its brightest stars breathe */
  if(PLATE.naturalWidth){sky0=Math.min(1,sky0+(calm?1:.03));const z=Math.max(cw*1.16/SKYDATA[0],h*1.5/SKYDATA[1],.5/d*1.1),fx=SKYDATA[0]*z-cw,fy=SKYDATA[1]*z-h,X=-fx*(.5+.5*Math.sin(T*.021-.6)),Y=-fy*(.5+.42*Math.sin(T*.016+.5));
   g.globalAlpha=sky0;g.imageSmoothingQuality='high';g.drawImage(PLATE,X,Y,SKYDATA[0]*z,SKYDATA[1]*z);
   if(!calm){g.globalCompositeOperation='lighter';SKYDATA[2].forEach(([a,b,c],i)=>{const x=X+a*z,y=Y+b*z;if(x<-9||x>cw+9||y<-9||y>h+9)return;const v=Math.pow(.5+.5*Math.sin(T*(.8+i%7*.27)+i*2.4),3)*c*sky0;if(v<.05)return;const r=(2.2+c*3.4)*(.7+.5*v),e=g.createRadialGradient(x,y,0,x,y,r);e.addColorStop(0,`rgba(255,255,255,${(v*.95).toFixed(3)})`);e.addColorStop(.28,`rgba(214,230,255,${(v*.42).toFixed(3)})`);e.addColorStop(1,'rgba(170,205,255,0)');g.globalAlpha=1;g.fillStyle=e;g.fillRect(x-r,y-r,r*2,r*2)});g.globalCompositeOperation='source-over'}}
  const turn=T*20/(cw*1.6);if(sky0<1)for(const [R,a,r,b,p,f,col] of S){const A=a0+(((a-turn)%span)+span)%span,x=px+Math.cos(A)*R,y=py+Math.sin(A)*R;if(y<-2||y>h+2)continue;g.globalAlpha=Math.min(1,b*(.72+.28*Math.sin(T*f+p)))*(1-sky0);g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,6.3);g.fill()}
  if(!calm&&T>next){fall();if(Math.random()<.25)fall();next=T+.3+Math.random()*.6}
  M=M.filter(m=>T-m.t<m.d);for(const m of M){const p=(T-m.t)/m.d,e=1-Math.pow(1-p,1.6),D=m.n*1.5*e,L=Math.min(D,m.n)*(p>.6?(1-p)/.4:1),X=m.x+m.cx*D,Y=m.y+m.cy*D,tx=X-m.cx*L,ty=Y-m.cy*L,v=g.createLinearGradient(tx,ty,X,Y);v.addColorStop(0,'rgba(200,220,255,0)');v.addColorStop(.7,'rgba(232,241,255,.72)');v.addColorStop(1,'#fff');
   g.globalAlpha=m.b*(p<.12?p/.12:p>.7?(1-p)/.3:1);g.fillStyle=v;const k=(lines>1?2.1:1.6);g.beginPath();g.moveTo(tx,ty);g.lineTo(X-m.cy*k,Y+m.cx*k);g.arc(X,Y,k,Math.atan2(m.cx,-m.cy),Math.atan2(-m.cx,m.cy),true);g.closePath();g.fill()}
  g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.setTransform(1,0,0,1,0,0);g.drawImage(mask,0,0);
  /* a thin rim without stars keeps the letter edges clean */
  g.globalCompositeOperation='source-atop';g.drawImage(rim,0,0)};
 /* phones: thirty pictures a second are plenty for a sky that hardly moves, the rest belongs to the scrolling */
 const lazy=matchMedia('(hover:none)').matches;const loop=t=>{if(!on){last=0;return}if(lazy&&last&&t-last<30){requestAnimationFrame(loop);return}if(last)T+=Math.min(.1,(t-last)/1000);last=t;draw();requestAnimationFrame(loop)};
 const go=()=>{fit();PLATE.onload=()=>{if(calm){draw()}};PLATE.src=innerWidth<=500?'assets/slogan-sky-p.webp':'assets/slogan-sky.webp';addEventListener('resize',fit);if(calm)return;new IntersectionObserver(e=>{const v=e.at(-1).isIntersecting;if(v&&!on){on=true;requestAnimationFrame(loop)}else on=v}).observe(box);requestAnimationFrame(loop)};
 (document.fonts?document.fonts.load(FONT(60),'Ideas'):Promise.resolve()).then(go,go)})();
})();
