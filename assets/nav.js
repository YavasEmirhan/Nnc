/* The menu. On the home page it knows which part is on screen; parts are far apart there, so a click does not run down the page: a short dip into the color of the part, then you are there. */
(()=>{
const root=document.documentElement,nav=document.querySelector('.nav');if(!nav)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,name=nav.querySelector('.name'),cta=nav.querySelector('.cta'),links=[...nav.querySelectorAll('li a'),cta],home=document.getElementById('hero'),wide=matchMedia('(min-width:941px)'),id=a=>a.hash.slice(1);
/* the words again, with Contact as the last of them */
const six=()=>{const u=nav.querySelector('ul').cloneNode(true),l=document.createElement('li'),a=document.createElement('a');a.href=cta.getAttribute('href');a.textContent=cta.textContent;l.append(a);u.append(l);return u};
/* phones: the same words, large, over the whole window */
const all=document.createElement('dialog');all.className='menu-all';all.setAttribute('aria-label','Menu');const ul=six(),end=document.createElement('button'),say=document.createElement('p');end.type='button';end.className='end';end.textContent='Close';say.innerHTML='<a href="tel:+16302878623">+1 (630) 287-8623</a><a href="mailto:hello@navynightcreative.com">hello@navynightcreative.com</a>';all.append(end,ul,say);document.body.append(all);
nav.querySelector('.menu').addEventListener('click',()=>{all.showModal();root.style.overflow='hidden'});end.addEventListener('click',()=>all.close());all.addEventListener('close',()=>root.style.overflow='');
wide.addEventListener('change',e=>e.matches&&all.open&&all.close());
/* the footer carries the words once more, there the menu above has already gone */
const foot=document.querySelector('.shore .bar'),low=[];if(foot){const n=document.createElement('nav'),u=six();n.className='nav-end';n.setAttribute('aria-label','Main, once more');n.append(u);foot.append(n);low.push(...u.querySelectorAll('a'))}
const both=[name,...links,...low,...ul.querySelectorAll('a')],mark=n=>both.forEach(a=>{const on=a!==name&&id(a)===n;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
/* what lies under the words: paper or night */
const parts=[...document.querySelectorAll('.hero,.svc,.work,.proc,.about,.eve,.tale,.shore')],night=e=>root.classList.contains('dusk')||e.matches('.svc,.work,.proc,.eve,.tale,.shore')&&!root.classList.contains('light'),big=home&&home.querySelector('.mark');
let q=0,was='',y0=scrollY,run=0,away=false;const Y=34;
const look=()=>{q=0;let under=null,here=null;for(const p of parts){const r=p.getBoundingClientRect();if(r.top<=Y&&r.bottom>Y)under=p;if(r.top<=innerHeight*.45&&r.bottom>innerHeight*.45)here=p}
 if(under)nav.classList.toggle('nt',night(under));
 /* where something runs under the words they get a soft edge */
 nav.classList.toggle('veil',!!under&&under.matches('.hero,.about,.eve')&&under.getBoundingClientRect().top<(under===home?-40:-6));
 /* our name is large in the hero: the small one waits until that has gone */
 nav.classList.toggle('bare',!!big&&big.getBoundingClientRect().bottom>0);
 const d=scrollY-y0;if(Math.sign(d)!==Math.sign(run))run=0;run+=d;y0=scrollY;if(scrollY<24)away=false;else if(run>14)away=true;else if(run<-26)away=false;hide();
 if(home){const n=scrollY+innerHeight>root.scrollHeight-40?'contact':here?here.id:was;if(n!==was)mark(was=n)}};
const hide=()=>{if(nav.querySelector(':focus-visible')||root.classList.contains('listening'))away=false;nav.classList.toggle('up',away);root.classList.toggle('nav-on',!away&&(!home||scrollY>innerHeight*.5))};
addEventListener('pointermove',e=>{if(away&&e.pointerType==='mouse'&&e.clientY<70){away=false;run=0;hide()}},{passive:true});nav.addEventListener('focusin',hide);
const ask=()=>{if(!q)q=requestAnimationFrame(look)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);look();
if(!home){/* a service page: only its own footer is near */both.forEach(a=>a.addEventListener('click',e=>{const t=a.getAttribute('href')==='#contact'&&document.getElementById('contact');if(!t)return;e.preventDefault();if(all.open)all.close();t.scrollIntoView({behavior:calm?'instant':'smooth',block:'end'})}));return}
const cover=document.createElement('div');cover.className='cover';cover.setAttribute('aria-hidden','true');document.body.append(cover);
const goal=n=>{const e=document.getElementById(n),y=e.getBoundingClientRect().top-document.querySelector('main').getBoundingClientRect().top;return n==='contact'?root.scrollHeight:n==='process'?y+innerHeight*.42:y};
const jump=n=>{scrollTo({top:goal(n),behavior:'instant'});const h=document.querySelector('#'+n+' h1,#'+n+' h2');if(h){h.tabIndex=-1;h.style.outline='0';h.focus({preventScroll:true})}look()};
const go=n=>{if(calm)return jump(n);cover.style.background={services:'var(--navy)',work:'var(--navy)',process:'var(--ink)'}[n]||'var(--sail)';cover.className='cover up';setTimeout(()=>{jump(n);setTimeout(()=>cover.className='cover off',90)},230)};
both.forEach(a=>a.addEventListener('click',e=>{const n=id(a);if(!document.getElementById(n)||e.metaKey||e.ctrlKey)return;e.preventDefault();if(all.open)all.close();history.replaceState(null,'',n==='hero'?location.pathname+location.search:'#'+n);go(n)}));
/* somebody comes from another page with #work in the address: the parts get their heights from the scripts, so look for the place again when all is laid out */
const want=location.hash.slice(1);if(want&&document.getElementById(want)){if('scrollRestoration'in history)history.scrollRestoration='manual';const f=()=>jump(want);f();document.fonts.ready.then(()=>requestAnimationFrame(()=>{f();root.classList.remove('jump')}));addEventListener('load',()=>setTimeout(f,60),{once:true})}
})();
