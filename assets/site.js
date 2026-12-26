(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,D=Math.PI/180;
const poly=p=>'polygon('+p.map(([x,y])=>x.toFixed(1)+'px '+y.toFixed(1)+'px').join(',')+')';
/* a beam as a polygon: from a lamp, pointing at an angle, opening by a half-spread */
const beam=(x,y,a,h,L,r=0)=>{const A=(a-h)*D,B=(a+h)*D,n=a*D;return poly([[x-Math.sin(n)*r,y+Math.cos(n)*r],[x+Math.cos(B)*L,y+Math.sin(B)*L],[x+Math.cos(A)*L,y+Math.sin(A)*L],[x+Math.sin(n)*r,y-Math.cos(n)*r]])};
const seen=(el,f)=>new IntersectionObserver(e=>f(e[e.length-1].isIntersecting)).observe(el);

/* ---------- opening ---------- */
const hero=$('.hero');
if(hero){
 const lit=$('.lit',hero),l1=$('.say b:nth-child(1)',hero),l2=$('.say b:nth-child(2)',hero);
 let W,H,lx,ly,rest,half,L,a,from,t0=0,want=null,last=0,vis=true,run=false;
 const size=()=>{W=hero.clientWidth;H=hero.clientHeight;const h=hero.getBoundingClientRect(),r=l2.getBoundingClientRect(),fs=parseFloat(getComputedStyle(l2).fontSize);
  const small=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)').matches;
  lx=W*(small?.815:.862);ly=small?H*.635:r.top-h.top+r.height*.53;
  const w=$('.say b:nth-child(2) span',hero).getBoundingClientRect(),gap=Math.max(60,lx-(w.right-h.left));
  if(small){const at=(x,y)=>{const g=Math.atan2(y-ly,x-lx)/D;return g<0?g+360:g},T=r.top-h.top,A=at(w.left-h.left,T+r.height),B=at(w.right-h.left,T);rest=(A+B)/2;half=Math.min(30,Math.abs(B-A)/2+4)}
  else{half=Math.min(17,Math.max(10.5,Math.atan(fs*.47/gap)/D));rest=180}L=Math.hypot(W,H)*1.6;
  hero.style.setProperty('--lx',lx+'px');hero.style.setProperty('--ly',ly+'px')};
 const draw=()=>{lit.style.clipPath=beam(lx,ly,a,half,L,7);hero.style.setProperty('--out',1)};
 const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 const tick=t=>{if(!t0)t0=t;const k=(t-t0-650)/1500;
  if(k<1)a=from+(rest-from)*ease(Math.max(0,k));
  else{const g=want!==null&&t-last<1500?want:rest;a+=(g-a)*.085}
  draw();if(vis&&(k<1||want!==null&&t-last<4000))requestAnimationFrame(tick);else run=false};
 const go=()=>{if(!run){run=true;requestAnimationFrame(tick)}};
 const start=()=>{size();from=rest+62;a=calm?rest:from;draw();if(!calm)go()};
 (document.fonts&&document.fonts.ready||Promise.resolve()).then(start);
 addEventListener('resize',()=>{if(!W)return;size();if(!run){a=rest;draw()}});
 seen(hero,v=>{vis=v;if(v&&W&&!calm)go()});
 if(!calm)hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!W)return;const r=hero.getBoundingClientRect(),x=e.clientX-r.left-lx,y=e.clientY-r.top-ly;if(x>-60)return;let g=Math.atan2(y,x)/D;if(g<0)g+=360;want=Math.max(128,Math.min(232,g));last=performance.now();go()});
}

/* ---------- worries ---------- */
const wr=$$('.wr');
if(wr.length){
 const set=x=>wr.forEach(r=>r.classList.toggle('on',r===x));
 if(matchMedia('(hover:hover)').matches){wr.forEach(r=>{r.onmouseenter=()=>set(r);r.onmouseleave=()=>set(null)})}
 else{let q=0;const f=()=>{q=0;const m=innerHeight*.5,b=wr.find(r=>{const c=r.getBoundingClientRect();return c.top<=m&&c.bottom>m});set(b||null)};addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(f)},{passive:true});f()}
 wr.forEach(r=>{r.onfocus=()=>r.matches(':focus-visible')&&set(r);r.onblur=()=>set(null)});
}

/* ---------- the dial ---------- */
const proc=$('.proc');
if(proc){
 const st=$('.st',proc),run=$('.run',proc),ray=$('.ray',proc),dial=$('.dial',proc),li=$$('.dial li',proc),h3=$('.ray h3'),ul=$('.ray ul'),N=li.length;
 const steps=li.map(x=>({n:x.textContent.trim(),d:x.dataset.d.split('|')}));let cur=-1,ang=0,q=0,small;
 const show=i=>{if(i===cur)return;const first=cur<0;cur=i;const put=()=>{h3.textContent=steps[i].n;ul.innerHTML=steps[i].d.map(x=>'<li>'+x+'</li>').join('');ray.classList.remove('sw')};if(first||calm)return put();ray.classList.add('sw');clearTimeout(show.t);show.t=setTimeout(put,190)};
 const place=()=>{const W=st.clientWidth,H=st.clientHeight;small=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)').matches;
  const s=st.getBoundingClientRect(),d=dial.getBoundingClientRect(),x=d.left-s.left,y=d.top-s.top;
  ray.style.clipPath=small?beam(x,y,90,Math.atan(W*.62/(H-y))/D,H*1.5,5):beam(x,y,0,13,W*1.5,6);
  const R=small?Math.min(W*.335,H*.175):0,sp=small?360/N:24;
  li.forEach((e,i)=>{if(small){let g=(i-ang)*sp*D;e.style.transform=`translate(${(Math.sin(g)*R).toFixed(1)}px,${(Math.cos(g)*R).toFixed(1)}px)`}else{e.style.transform=`rotate(${((i-ang)*sp).toFixed(2)}deg)`}e.style.opacity=!small&&Math.abs((i-ang)*sp)>58?0:1})};
 const f=()=>{q=0;const r=run.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight||1)))*(N-1),b=Math.floor(p),u=p-b,e=Math.min(1,Math.max(0,(u-.28)/.44));ang=calm?Math.round(p):b+e*e*(3-2*e);show(Math.round(ang));place()};
 const req=()=>{if(!q)q=requestAnimationFrame(f)};addEventListener('scroll',req,{passive:true});addEventListener('resize',req);f();document.fonts&&document.fonts.ready.then(req);
}

/* ---------- the collective ---------- */
const who=$$('.who li');
if(who.length){const sl=$$('.fan .sl');const set=i=>{who.forEach((x,j)=>x.classList.toggle('on',i===j));$$('.who button').forEach((x,j)=>x.setAttribute('aria-pressed',i===j));sl.forEach((x,j)=>x.classList.toggle('on',i===j))};
 who.forEach((x,i)=>{const b=$('button',x);b.onclick=()=>set(i);b.onfocus=()=>set(i);x.onmouseenter=()=>set(i)});sl.forEach((x,i)=>{x.onclick=()=>set(i);x.onmouseenter=()=>set(i)});set(2)}

/* ---------- references: the light walks past ---------- */
const refs=$('.refs');
if(refs&&!calm){const lit=$('.lit',refs);let on=false;const f=t=>{if(!on)return;const W=refs.clientWidth,H=refs.clientHeight,p=(t/15000)%1,a=108+p*144;lit.style.clipPath=beam(W+W*.04,H*.5,a,W<760?20:11,W*2.6,6);requestAnimationFrame(f)};seen(refs,v=>{if(v&&!on){on=true;requestAnimationFrame(f)}else on=v})}

/* ---------- tabs ---------- */
const tb=$$('[role=tab]');
if(tb.length){const set=(i,fo)=>{tb.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;$('#'+b.getAttribute('aria-controls')).hidden=i!==j});if(fo)tb[i].focus()};
 tb.forEach((b,i)=>{b.onclick=()=>{set(i);history.replaceState(null,'','#'+b.dataset.k)};b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();set((i+d+tb.length)%tb.length,1)}}});
 set(Math.max(0,tb.findIndex(b=>'#'+b.dataset.k===location.hash)))}

/* ---------- video plays only while visible ---------- */
const vio=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:i})=>{if(i){if(!v.src)v.src=v.dataset.src;if(!calm)v.play().catch(()=>{})}else v.pause()}),{rootMargin:'120px'});$$('video[data-src]').forEach(v=>vio.observe(v));

/* ---------- menu ---------- */
const mb=$('.mb'),menu=$('.menu');
const tog=o=>{menu.classList.toggle('on',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''};
mb.onclick=()=>tog(!menu.classList.contains('on'));$$('a',menu).forEach(x=>x.addEventListener('click',()=>tog(false)));addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on')){tog(false);mb.focus()}});matchMedia('(min-width:1081px)').addEventListener('change',()=>tog(false));

/* ---------- header: wave and lighthouse ---------- */
(()=>{const c=$('.top canvas'),g=c.getContext('2d'),nav=$$('.top nav a'),home=()=>nav.find(a=>a.hasAttribute('aria-current'))||null;
 const P=$('.top').dataset.lh?new Image():null;if(P){P.src=$('.top').dataset.lh;P.onload=()=>go()}
 let W=0,d=1,x=0,tx=0,up=0,tu=0,run=false,ph=0,lt=0;
 const mid=a=>{const r=a.getBoundingClientRect();return r.left+r.width/2};
 const aim=a=>{if(a&&nav[0].offsetParent){const m=mid(a);if(up<.05)x=m-90;tx=m;tu=1}else tu=0;go()};
 const size=()=>{d=Math.min(2,devicePixelRatio||1);W=c.clientWidth;c.width=W*d;c.height=40*d;aim(home());draw()};
 const draw=()=>{g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,40);const v=Math.min(1,Math.abs(tx-x)/160),base=33;
  const y=X=>{const k=(X-x)/46;return base-(5+9*v)*up*Math.exp(-k*k)*Math.cos((X-x)/15+ph)*(.35+.65*v)};
  if(P&&P.complete&&up>.02){const h=29,w=h*.2716,s=Math.max(0,up*(1-v*.9)),top=base+3-h*s;
   if(s>.6){g.fillStyle='#F0BA31';g.globalAlpha=(s-.6)/.4;const ly=top+h*.232;g.beginPath();g.moveTo(x-2,ly-1);g.lineTo(x-46,ly-6);g.lineTo(x-46,ly+6);g.lineTo(x-2,ly+1);g.fill();g.globalAlpha=1}
   g.save();g.beginPath();g.rect(0,0,W,base+3);g.clip();g.drawImage(P,x-w/2,top,w,h);g.restore()}
  g.beginPath();g.moveTo(0,40);for(let X=0;X<=W;X+=4)g.lineTo(X,y(X));g.lineTo(W,40);g.closePath();g.fillStyle='#0A2541';g.fill()};
 const tick=t=>{const k=Math.min(3,(t-lt)/16.7||1);lt=t;x+=(tx-x)*(1-Math.pow(.86,k));up+=(tu-up)*(1-Math.pow(.88,k));ph+=.09*k;draw();if(Math.abs(tx-x)>.3||Math.abs(tu-up)>.004)requestAnimationFrame(tick);else{x=tx;up=tu;run=false;draw()}};
 const go=()=>{if(calm){x=tx;up=tu;draw();return}if(!run){run=true;lt=performance.now();requestAnimationFrame(tick)}};
 nav.forEach(a=>{a.addEventListener('mouseenter',()=>aim(a));a.addEventListener('focus',()=>aim(a))});$('.top nav').addEventListener('mouseleave',()=>aim(home()));
 addEventListener('resize',size);size();document.fonts&&document.fonts.ready.then(size)})();

/* ---------- footer: stars, shooting star, Chicago time ---------- */
(()=>{const c=$('.foot canvas');if(!c)return;const g=c.getContext('2d');let W,H,S=[],on=false,next=0,sh=null;
 const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;S=Array.from({length:Math.round(W*H/7500)},()=>[r()*W,r()*H,.5+r()*r()*1.7,r()*6.3,.3+r()*.7]);draw(0)};
 const draw=t=>{g.clearRect(0,0,W,H);g.fillStyle='#F7F5EF';for(const s of S){g.globalAlpha=s[4]*(.62+.38*Math.sin(t/1400*s[4]+s[3]));g.beginPath();g.arc(s[0],s[1],s[2],0,6.3);g.fill()}g.globalAlpha=1;
  if(sh){const p=(t-sh.t)/900;if(p>1){sh=null;next=t+5200}else{const X=sh.x-p*W*.34,Y=sh.y+p*W*.13,q=Math.sin(p*Math.PI),l=g.createLinearGradient(X,Y,X+190*q,Y-72*q);l.addColorStop(0,'rgba(247,245,239,'+q+')');l.addColorStop(1,'rgba(247,245,239,0)');g.strokeStyle=l;g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X+190*q,Y-72*q);g.stroke()}}else if(t>next)sh={t,x:W*(.55+.4*Math.random()),y:H*(.06+.2*Math.random())}};
 const f=t=>{if(on){draw(t);requestAnimationFrame(f)}};size();addEventListener('resize',size);if(!calm)seen(c,v=>{if(v&&!on){on=true;next=performance.now()+900;requestAnimationFrame(f)}else on=v});
 const tm=$('.foot .tm'),bye=$('.foot .bye'),clk=()=>{const n=new Date(),o={timeZone:'America/Chicago'},h=+new Intl.DateTimeFormat('en-US',{...o,hour:'numeric',hourCycle:'h23'}).format(n);bye.textContent=h>=5&&h<12?'Good morning.':h>=12&&h<17?'Good afternoon.':h>=17&&h<21?'Good evening.':'Good night.';tm.textContent='It’s '+new Intl.DateTimeFormat('en-US',{...o,hour:'numeric',minute:'2-digit'}).format(n)+' in Chicago.'};clk();setInterval(clk,2e4)})();

/* ---------- form: writes the email for you ---------- */
const fm=$('#form');
if(fm){const n=$('#f-name'),m=$('#f-email'),er=$('.err',fm),ok=$('.ok',fm),q=new URLSearchParams(location.search);let text='';
 if(q.get('combination')){const c=(q.get('colors')||'').replace(/[^\w#,\- ]/g,'').slice(0,90);$('#f-msg').value='We liked color combination '+q.get('combination').replace(/\D/g,'').slice(0,4)+(c?' ('+c+')':'')+'. ';const b=$('input[value=Branding]',fm);if(b)b.checked=true}
 if(q.get('service')){const b=$$('input[name=s]',fm).find(x=>x.value===q.get('service'));if(b)b.checked=true}
 fm.addEventListener('submit',e=>{e.preventDefault();const bad=!n.value.trim()?n:!/^\S+@\S+\.\S+$/.test(m.value.trim())?m:null;[n,m].forEach(x=>x.toggleAttribute('aria-invalid',x===bad));
  if(bad){er.textContent=bad===n?'Add your name so we know who to write back to.':'Add an email address like name@company.com.';bad.focus();return}er.textContent='';
  const s=$$('input[name=s]:checked',fm).map(x=>x.value).join(', ');text=['Name: '+n.value.trim(),'Email: '+m.value.trim(),$('#f-co').value.trim()&&'Company: '+$('#f-co').value.trim(),$('#f-tel').value.trim()&&'Phone: '+$('#f-tel').value.trim(),s&&'Interested in: '+s,'',$('#f-msg').value.trim()].filter(x=>x||x==='').join('\n');
  ok.hidden=false;location.href='mailto:hello@navynightcreative.com?subject='+encodeURIComponent('Project inquiry from '+n.value.trim())+'&body='+encodeURIComponent(text)});
 $('.ok button',fm).onclick=async e=>{try{await navigator.clipboard.writeText(text);e.target.textContent='Copied'}catch{e.target.textContent='Copy failed. Please write to hello@navynightcreative.com'}}}
})();
