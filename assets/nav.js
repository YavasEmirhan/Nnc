/* The menu. On the home page it knows which part is on screen; parts are far apart there, so a click does not run down the page: a short dip into the color of the part, then you are there. */
(()=>{
const root=document.documentElement,nav=document.querySelector('.nav');if(!nav)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,links=[...nav.querySelectorAll('a')],home=document.getElementById('hero'),last=document.querySelector('.about'),id=a=>a.hash.slice(1);
/* phones: the same words, large, over the whole window */
const all=document.createElement('dialog');all.className='menu-all';all.setAttribute('aria-label','Menu');const ul=nav.querySelector('ul').cloneNode(true),end=document.createElement('button'),say=document.createElement('p');end.type='button';end.className='end';end.textContent='Close';say.innerHTML='<a href="tel:+16302878623">+1 (630) 287-8623</a><a href="mailto:hello@navynightcreative.com">hello@navynightcreative.com</a>';all.append(end,ul,say);document.body.append(all);
nav.querySelector('.menu').addEventListener('click',()=>{all.showModal();root.style.overflow='hidden'});end.addEventListener('click',()=>all.close());all.addEventListener('close',()=>root.style.overflow='');
matchMedia('(min-width:941px)').addEventListener('change',e=>e.matches&&all.open&&all.close());
/* the footer carries the words once more, there the menu above has already gone */
const foot=document.querySelector('.shore .bar'),low=[];if(foot){const n=document.createElement('nav'),u=nav.querySelector('ul').cloneNode(true);n.className='nav-end';n.setAttribute('aria-label','Main, once more');n.append(u);foot.append(n);low.push(...u.querySelectorAll('a'))}
const both=[...links,...low,...ul.querySelectorAll('a')],mark=n=>both.forEach(a=>{const on=id(a)===n;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
/* what lies under the words: paper or night. In About the menu is part of the sheet and leaves with it, so it never lies on the text below */
const parts=[...document.querySelectorAll('.hero,.svc,.work,.proc,.about,.shore')],night=e=>e.matches('.svc,.work,.proc,.shore')&&!root.classList.contains('light');
let q=0,was='';const look=()=>{q=0;const y=(parseFloat(getComputedStyle(nav).top)||30)+12;let under=null,here=null;for(const p of parts){const r=p.getBoundingClientRect();if(r.top<=y&&r.bottom>y)under=p;if(r.top<=innerHeight*.45&&r.bottom>innerHeight*.45)here=p}
 if(under)nav.classList.toggle('nt',night(under));if(last)nav.style.setProperty('--ny',Math.min(0,last.getBoundingClientRect().top)+'px');
 if(home&&here){const n=scrollY+innerHeight>root.scrollHeight-40?'contact':here.id;if(n!==was)mark(was=n)}};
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
