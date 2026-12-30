/* Two trial menus. 1: three words, our name, three words; the big name of the hero shrinks into its place. 2: name on the left, the words as one sentence, a gold key on the right. ?m=1 or 2 */
(()=>{
const root=document.documentElement,old=document.querySelector('.nav');if(!old)return;const M=(location.search.match(/[?&]m=([12])/)||[])[1]||root.dataset.menu||'1';root.classList.add('my','my'+M);
const src=[...old.querySelectorAll('ul a')],hero=document.getElementById('hero'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-width:941px)');
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e},NAME=document.getElementById('name-only').innerHTML;
const go=i=>e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();src[i].click()},word=i=>{const l=el('li'),a=el('a','',`<span>${src[i].textContent}</span>`);a.href=src[i].getAttribute('href');a.addEventListener('click',go(i));l.append(a);as[i]=a;return l},as=[];
const box=el('header','top'),nav=el('nav'),name=el('a','name',NAME),row=(...n)=>{const u=el('ul');n.forEach(i=>u.append(word(i)));return u};nav.setAttribute('aria-label','Main');name.href=src[0].getAttribute('href');name.setAttribute('aria-label','Navy Night Creative, home');name.addEventListener('click',go(0));
const key=el('button','more-key','<i></i><span>Menu</span>');key.type='button';key.setAttribute('aria-haspopup','dialog');key.addEventListener('click',()=>old.querySelector('.menu').click());
if(M==='1')nav.append(row(0,1,2),name,row(3,4,5));else{nav.append(name,row(0,1,2,3,4));const a=el('a','cta','<i></i><span>Contact</span>');a.href=src[5].getAttribute('href');a.addEventListener('click',go(5));as[5]=a;nav.append(a)}
nav.append(key);box.append(nav);document.body.append(box);
/* which word, and paper or night: the old menu knows both */
const mark=()=>{as.forEach((a,k)=>{const on=src[k].classList.contains('on');a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});look()};new MutationObserver(mark).observe(old,{attributes:true,subtree:true,attributeFilter:['class']});
/* the big name of the hero and its gold twin inside the film go the same way, so the film keeps coloring the part it covers */
const dark=hero&&hero.querySelector('.mark.dark'),lit=hero&&hero.querySelector('.mark.lit'),film=document.getElementById('film'),tags=hero?[...hero.querySelectorAll('.mark .tag')]:[],sheets=[...document.querySelectorAll('.about,.eve')],eve=document.querySelector('.eve');if(hero)box.classList.add('home');
const ez=t=>1-(1-t)**2.2,mix=(a,b,t)=>a+(b-a)*t;let L=null,q=0,y0=scrollY,run=0,hid=false;
const measure=()=>{if(!dark)return;dark.style.translate=dark.style.scale='';const r=dark.getBoundingClientRect(),n=name.getBoundingClientRect();L={x:r.left,y:r.top+scrollY,w:r.width,nw:name.offsetWidth,ny:n.top+(box.classList.contains('up')?0:0),W:root.clientWidth}};
const shrink=()=>{if(!L)return;const D=L.y+innerHeight*.26,p=calm?+(scrollY>D*.8):Math.min(1,scrollY/D),e=ez(Math.min(1,p/.74)),sm=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)},rise=sm((p-.46)/.54),on=M==='1'&&wide.matches;
 if(on){const w=mix(L.w,L.nw,e),s=w/L.w,X=(L.W-w)/2,Y=mix(L.y,L.ny,rise)+scrollY,dx=X-L.x,dy=Y-L.y,done=p>=1;dark.style.transformOrigin=lit.style.transformOrigin='0 0';dark.style.translate=`${dx}px ${dy}px`;dark.style.scale=s;
  const m=new DOMMatrixReadOnly(getComputedStyle(lit).transform);lit.style.translate=`${dx+(1-s)*m.m41}px ${dy+(1-s)*m.m42}px`;lit.style.scale=s;tags.forEach(t=>t.style.opacity=Math.max(0,1-p*2.6));
  dark.style.visibility=lit.style.visibility=done?'hidden':'';box.style.setProperty('--g',sm((p-.5)/.4).toFixed(3));name.style.visibility=done?'':'hidden'}
 else{dark.style.translate=dark.style.scale=lit.style.translate=lit.style.scale=dark.style.visibility=lit.style.visibility=name.style.visibility='';tags.forEach(t=>t.style.opacity='');box.classList.toggle('bare',scrollY<L.y+L.w*.17)}};
const look=()=>{q=0;shrink();const f=film&&film.getBoundingClientRect(),cy=34;box.classList.toggle('dim',!!f&&f.top<cy&&f.bottom>cy);
 /* text runs under the words only on the long sheets: there they get a soft edge */
 box.classList.toggle('veil',sheets.some(e=>{const r=e.getBoundingClientRect();return r.top<-6&&r.bottom>cy}));const v=eve&&eve.getBoundingClientRect();box.classList.toggle('nt',v?v.bottom>cy:old.classList.contains('nt'));
 /* 2 and phones: away while you go down, back as soon as you turn around */
 const d=scrollY-y0;if(Math.sign(d)!==Math.sign(run))run=0;run+=d;y0=scrollY;if(M==='2'||!wide.matches){const top=scrollY<24;if(top)hid=false;else if(run>14)hid=true;else if(run<-26)hid=false;if(root.classList.contains('listening')||box.matches(':focus-within')&&box.querySelector(':focus-visible'))hid=false}else hid=false;
 box.classList.toggle('up',hid);root.classList.toggle('my-on',!hid&&(M==='2'||!wide.matches)&&scrollY>innerHeight*.5)};
const ask=()=>{if(!q)q=requestAnimationFrame(look)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{measure();ask()});wide.addEventListener('change',()=>{measure();ask()});
box.addEventListener('focusin',ask);addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&e.clientY<70&&hid){run=-30;hid=false;box.classList.remove('up');root.classList.toggle('my-on',scrollY>innerHeight*.5)}},{passive:true});
measure();mark();document.fonts.ready.then(()=>{measure();look()});addEventListener('load',()=>{measure();look()});
})();
