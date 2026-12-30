/* The page that builds itself. p runs from 0 to 1 with the scroll: words, lamp, the beam that brings the night, the phone.
   One canvas holds the picture: the pencil drawing and the film of the sea lie exactly on each other, so the beam can turn one into the other. */
(()=>{
const make=document.querySelector('.make');if(!make)return;
const $=(s,r=make)=>r.querySelector(s),$$=(s,r=make)=>[...r.querySelectorAll(s)],pin=$('.pin'),cv=$('canvas'),day=$('.coat.day'),night=$('.coat.night'),sketch=$('.sketch'),rest=$('.rest'),phone=$('.phone'),glass=$('.glass');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,up=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ph=(t,a,b)=>cl((t-a)/(b-a)),io=t=>t<.5?4*t**3:1-(-2*t+2)**3/2,s2=t=>t*t*(3-2*t),o3=t=>1-(1-t)**3,TAU=Math.PI*2;
/* ---- where things stand ---- */
const LAMP=[.5,.325];/* the lamp in the picture */
let W=0,H=0,dpr=1,A,B,scr;
const place=()=>{W=pin.clientWidth;H=pin.clientHeight;dpr=Math.min(devicePixelRatio||1,W*H>2.6e6?1.25:W*H>1.6e6?1.5:2);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 if(up.matches){const h=Math.max(H*1.1,W*.5625),w=h*16/9,ly=H*.27;A={w,h,x:W/2-w/2,y:Math.min(0,ly-LAMP[1]*h)};B=A;scr=null}
 else{const lx=W*.715,h=Math.max(W*.715*2*9/16,H*1.12),w=h*16/9,y=cl(H*.315-LAMP[1]*h,H-h,0);A={w,h,x:lx-w/2,y};
  const P=Math.min(H*.80,860),u=P/146.6,px=lx,py=H*.53,pt=u*.16565,sw=393*pt,sh=852*pt;scr={x:px-sw/2,y:py-sh/2,w:sw,h:sh,r:55*pt};const bh=sh*.98,bw=bh*16/9;B={w:bw,h:bh,x:px-bw/2,y:scr.y+sh*.265-LAMP[1]*bh};if(B.y>scr.y)B.y=scr.y;
  for(const[k,v]of[['--ph',P],['--px',px],['--py',py],['--sx',scr.x],['--sy',scr.y]])pin.style.setProperty(k,v+'px')}
 {const o=pin.getBoundingClientRect(),q=s=>$(s,day).getBoundingClientRect(),h=q('.text h1'),t=q('.text p'),b=q('.text .btn');for(const[k,v]of[['--hy',h.top-o.top],['--ty',t.top-o.top],['--by',b.top-o.top],['--bh',b.height],['--bw',b.width+34]])pin.style.setProperty(k,v.toFixed(1)+'px')}
 pin.style.setProperty('--lx',A.x+LAMP[0]*A.w+'px');pin.style.setProperty('--ly',A.y+LAMP[1]*A.h+'px');pin.style.setProperty('--fw',A.w+'px')};
/* ---- the picture ---- */
const gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});let P=null,U={};
const film=document.createElement('video');film.muted=true;film.loop=true;film.playsInline=true;film.preload='auto';film.setAttribute('muted','');let live=false,fresh=false;
const crop=()=>up.matches?[.30,.51875]:[0,1];
if(gl){
 const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',fs=`precision highp float;uniform vec2 R,lamp;uniform vec4 pic;uniform vec2 cut;uniform float drawn,lit,sweep,beam,lim,fade,t,isUp;uniform sampler2D pen,ord,sea;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),f=(p-pic.xy)/pic.zw;vec2 d=p-lamp;float r=length(d)/pic.w;
 float a=1.-texture2D(pen,f).r;a=clamp((a-.045)*1.09,0.,1.);float o=texture2D(ord,f).r;a*=smoothstep(o-.035,o+.035,drawn*1.12-.05);
 if(f.x<0.||f.x>1.||f.y<0.||f.y>1.)a=0.;
 a*=mix(smoothstep(lim,lim+.17,p.x/R.x+.035*sin(p.y*.021)+.02*sin(p.y*.057)),1.-smoothstep(.39,.55,p.y/R.y+.02*sin(p.x*.03)),isUp);
 vec3 ink=vec3(.212,.220,.236);
 /* the lamp lights up on the paper */
 float g=lit*(.80*exp(-pow(r/.036,2.))+.30*exp(-pow(r/.10,2.))+.13*exp(-pow(r/.30,2.)));vec3 gold=mix(vec3(.965,.735,.24),vec3(1.,.93,.74),exp(-pow(r/.028,2.)));
 vec4 c=vec4(gold*g,g);c=vec4(ink*a,a)+c*(1.-a*.86);
 /* the beam goes round, behind it is the night */
 float an=mod(atan(d.y,d.x)+.22,6.2831853),lag=sweep-an,soft=.05+.02/(r+.12);
 float n=sweep<=0.?0.:sweep>=6.2831?1.:smoothstep(0.,soft,lag)*smoothstep(0.,.045,an+max(0.,sweep-5.2)*.05);
 if(n>0.){vec2 q=vec2((f.x-cut.x)/cut.y,f.y);vec3 s=texture2D(sea,clamp(q,.001,.999)).rgb;s=mix(s,s*vec3(1.05,1.05,1.08),.6);
  s*=mix(1.-.42*(1.-smoothstep(.10,.62,p.x/R.x)),1.-.80*smoothstep(.40,.74,p.y/R.y),isUp)*mix(1.,1.,fade)+0.;c=mix(c,vec4(s,1.),n);}
 float w=beam*(exp(-pow((lag-.05)/.10,2.))*.85+exp(-pow((lag-.10)/.30,2.))*.42)/(1.+r*.9);w*=.94+.06*sin(r*30.-t*3.);w=clamp(w,0.,1.);
 vec3 warm=vec3(1.,.86,.52);c.rgb=mix(c.rgb+warm*w*.62*(1.-c.a)*.9,c.rgb+warm*w*.60,n);c.a=max(c.a,w*.62*(1.-n));
 c.rgb+=(h1(gl_FragCoord.xy+fract(t)*91.)-.5)*.018*c.a;gl_FragColor=clamp(c,0.,1.);}`;
 const sh=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x};
 P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,vs));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);gl.useProgram(P);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const at=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
 for(const n of['R','lamp','pic','cut','drawn','lit','sweep','beam','lim','fade','t','isUp','pen','ord','sea'])U[n]=gl.getUniformLocation(P,n)}
const TX=[];const put=(i,src)=>{gl.activeTexture(gl.TEXTURE0+i);if(!TX[i]){TX[i]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,TX[i]);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b)}else gl.bindTexture(gl.TEXTURE_2D,TX[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src)};
/* the edges of the sheet, ruled by hand for this window */
const rule=()=>{const e=$('.edge');e.setAttribute('viewBox',`0 0 ${W} ${H}`);const w=(a,n)=>Math.sin(n*2.1+a)*1.6+Math.sin(n*5.3+a*2)*.8,go=(x0,y0,x1,y1,a)=>{let d='';for(let i=0;i<=14;i++){const t=i/14,up=Math.abs(x1-x0)<Math.abs(y1-y0);d+=(i?'L':'M')+(mix(x0,x1,t)+(up?w(a,t*3):0)).toFixed(1)+' '+(mix(y0,y1,t)+(up?0:w(a,t*3))).toFixed(1)}return d},m=13,q=[[4,m,W-7,m+3,1],[W-m,5,W-m-2,H-6,2],[W-3,H-m,8,H-m+2,3],[m,H-3,m+2,6,4]];e.querySelectorAll('path').forEach((p,i)=>p.setAttribute('d',go(...q[i])))};
const load=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});
/* ---- the sketch draws itself once, then the hand stops ---- */
let t0=1e15,ready=false,cur=calm?1:0,goal=cur,last=0,seen=true,sig='';
const heads=$$('.head span'),wipes=$$('.sketch .wipe'),paths=$$('.sketch path'),dl=$$('.text h1 span,.text p span',day),btn=$('.text .btn',day),steps=$$('.log',pin);
const outs=$$('[data-out]',sketch).map(e=>[e,+e.dataset.out]),caps=[...document.querySelectorAll('.make .log')].map(l=>[$$('p span',l),$$('li',l)]);
const len=()=>Math.max(1,make.offsetHeight-H);
const at=()=>{const r=make.getBoundingClientRect();goal=calm?.68:cl(-r.top/len())};
const poly=(sw,box)=>{const L=[A.x+LAMP[0]*A.w,A.y+LAMP[1]*A.h],R=Math.hypot(W,H)*1.2,n=Math.max(2,Math.ceil(sw/.6)),q=[[L[0],L[1]]];for(let i=0;i<=n;i++){const a=-.22+sw*i/n;q.push([L[0]+Math.cos(a)*R,L[1]+Math.sin(a)*R])}return'polygon('+q.map(v=>v[0].toFixed(1)+'px '+v[1].toFixed(1)+'px').join(',')+')'};
const T={words:[.03,.27],lamp:[.29,.36],sweep:[.35,.64],phone:[.72,.92]};
const set=(e,k,v)=>{if(e['_'+k]!==v){e['_'+k]=v;k[0]==='-'?e.style.setProperty(k,v):e.style[k]=v}};
const draw=now=>{const t=now/1000,p=cur,I=calm?9:(now-t0)/1000,ip=(a,b)=>s2(ph(I,a,b));
 /* 1 the sketch, by the clock */
 heads.forEach((e,i)=>{set(e,'--in',ip(.35+i*.55,1.0+i*.55).toFixed(3));set(e,'--out',io(ph(p,T.words[0]+i*.045,T.words[0]+.075+i*.045)).toFixed(3))});
 paths.forEach(e=>{const a=+e.dataset.a||0,d=+e.dataset.d||.5;set(e,'--d',ip(a,a+d).toFixed(3))});
 wipes.forEach(e=>{const a=+e.dataset.a||0;set(e,'--in',ip(a,a+.5).toFixed(3))});
 outs.forEach(([e,k])=>set(e,'opacity',(1-s2(ph(p,k,k+.045))).toFixed(3)));
 /* 2 the words, by the scroll */
 dl.forEach((e,i)=>{const a=T.words[0]+[0,.045,.115][i];set(e,'--in',io(ph(p,a,a+.08)).toFixed(3))});set(btn,'opacity',s2(ph(p,.205,.25)).toFixed(3));
 /* 3 the lamp and the beam */
 const lit=o3(ph(p,...T.lamp)),sw=io(ph(p,...T.sweep)*.86+.07),sweep=p<=T.sweep[0]?0:p>=T.sweep[1]?TAU:TAU*cl((sw-io(.07))/(1-2*io(.07))),beam=Math.min(s2(ph(p,T.sweep[0]-.035,T.sweep[0]+.03)),1-s2(ph(p,T.sweep[1]-.035,T.sweep[1]+.02)));
 set(night,'visibility',sweep>0&&(!scr||p<T.phone[1])?'visible':'hidden');
 /* 4 the phone */
 const k=scr?io(ph(p,...T.phone)):0,nt=1-s2(ph(p,T.phone[0],T.phone[0]+.05));
 set(night,'opacity',scr?nt.toFixed(3):'1');set(night,'clipPath',sweep>=TAU?'none':poly(sweep));night.classList.toggle('up',sweep>=TAU&&(!scr||nt>.5));
 set(day,'visibility',sweep>=TAU&&k<=0?'hidden':'visible');$('.text',day).style.visibility=k>0?'hidden':'visible';
 if(scr){set(cv,'clipPath',k<=0?'none':`inset(${(scr.y*k).toFixed(1)}px ${((W-scr.x-scr.w)*k).toFixed(1)}px ${((H-scr.y-scr.h)*k).toFixed(1)}px ${(scr.x*k).toFixed(1)}px round ${(scr.r*Math.min(1,k*3)).toFixed(1)}px)`);const g=s2(ph(p,.875,.95));set(glass,'opacity',g.toFixed(3));glass.classList.toggle('up',g>.6);const vis=k>0?'visible':'hidden';set(phone,'visibility',vis);set(rest,'visibility',vis);set(rest,'opacity',s2(ph(p,.80,.90)).toFixed(3))}else if(cv._clipPath!=='none')set(cv,'clipPath','none');
 const n=p<.10?0:p<.34?1:p<.76?2:3;caps.forEach(([s,l])=>{s.forEach((e,i)=>e.classList.toggle('on',i===n));l.forEach((e,i)=>e.classList.toggle('on',i===n))});
 /* the film rests until it is needed */
 if(film.src){const need=seen&&sweep>0;if(need&&film.paused)film.play().catch(()=>{});else if(!need&&!film.paused)film.pause()}
 if(!P||!ready)return false;const m=n=>mix(A[n],B[n],k),x=m('x'),y=m('y'),w=m('w'),h=m('h'),moving=I<4.2||(sweep>0&&live)||(beam>0);
 if(live&&fresh){put(2,film);fresh=false;U.live=1}
 gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.lamp,(x+LAMP[0]*w)*dpr,(y+LAMP[1]*h)*dpr);gl.uniform4f(U.pic,x*dpr,y*dpr,w*dpr,h*dpr);const c=U.live?crop():[0,1];gl.uniform2f(U.cut,c[0],c[1]);
 gl.uniform1f(U.drawn,calm?1:s2(ph(I,.15,3.6))*.35+.65*ph(I,.15,3.6));gl.uniform1f(U.lit,lit);gl.uniform1f(U.sweep,sweep);gl.uniform1f(U.beam,beam);gl.uniform1f(U.lim,.37);gl.uniform1f(U.fade,k);gl.uniform1f(U.t,t%60);gl.uniform1f(U.isUp,up.matches?1:0);gl.uniform1i(U.pen,0);gl.uniform1i(U.ord,1);gl.uniform1i(U.sea,2);
 gl.drawArrays(gl.TRIANGLES,0,3);return moving};
let run=0;const tick=now=>{run=0;const dt=Math.min(.05,(now-last)/1000||.016);last=now;const d=goal-cur;cur=Math.abs(d)<2e-4?goal:cur+d*(1-Math.exp(-dt*9));const more=draw(now);if(seen&&(more||cur!==goal||(now-t0)<4400))ask()};
const ask=()=>{if(!run)run=requestAnimationFrame(tick)};
addEventListener('scroll',()=>{at();ask()},{passive:true});let rz=0;const size=()=>{place();if(!calm)rule();at();ask()};addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(size)});up.addEventListener('change',()=>{pick();size()});
new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen){last=performance.now();ask()}else film.pause()},{rootMargin:'10% 0px'}).observe(make);
const pick=()=>{const c=navigator.connection||{},s=up.matches?'assets/light-sea-p.mp4':c.saveData||(c.downlink||9)<4?'assets/light-sea-c-s.mp4':'assets/light-sea-c.mp4';if(film.getAttribute('src')!==s){live=false;film.src=s}};
const got=()=>{live=true;fresh=true;ask()};if('requestVideoFrameCallback'in film){const f=()=>{got();film.requestVideoFrameCallback(f)};film.requestVideoFrameCallback(f)}else film.addEventListener('timeupdate',got);
place();if(!calm)rule();at();cur=goal;
Promise.all([load('assets/build-pencil.webp'),load('assets/build-order.webp'),load('assets/build-night.webp'),document.fonts.load('40px Hand','Fc'),document.fonts.ready]).then(([a,b,c])=>{place();if(P){put(0,a);put(1,b);put(2,c)}ready=true;t0=performance.now()-(cur>.02?9000:0);make.classList.add('on');if(!calm)pick();ask()}).catch(()=>{make.classList.add('on')});
})();
