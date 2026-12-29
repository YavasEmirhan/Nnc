(()=>{
/* the menu is the logo at work: a small lighthouse, and its beam runs over the words to the part of the page you are in */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],nav=$('#nav'),ray=$('.lamp i',nav),lamp=$('.lamp',nav),links=$$('nav a',nav),sheet=$('#sheet'),menu=$('.menu',nav),hero=$('.hero'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* a part inside a pinned scene tells itself how far down the page it is */
const topOf=e=>e.at?e.at()-scrollY:e.getBoundingClientRect().top;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),page=links.findIndex(a=>a.getAttribute('aria-current')==='page'),own=links.map(a=>{const h=a.getAttribute('href');return h[0]==='#'?$(h):null}),heads=$$('.bar').filter(b=>!b.closest('[hidden]'));
let on=-1,hot=-1,ends=[],y0=0,rest=0,raf=0;
/* how far the beam reaches: to the end of the lit word */
const reach=()=>{const i=hot>=0?hot:on;ray.style.transform=`scaleX(${i<0?0:ends[i]})`;links.forEach((a,k)=>a.classList.toggle('on',k===i))};
const measure=()=>{const r=ray.getBoundingClientRect(),b=nav.getBoundingClientRect(),w=ray.offsetWidth,l=lamp.getBoundingClientRect().right;ends=links.map(a=>(a.getBoundingClientRect().right-l)/w);y0=b.top;rest=(nav.offsetHeight-30)/2;reach();see()};
const see=()=>{raf=0;const H=innerHeight;
 /* the page is paper down to the end of the hero and night below it: the words change colour exactly on that line */
 nav.style.setProperty('--cut',(hero?hero.getBoundingClientRect().bottom:0)+'px');
 /* the bar is bare while a scene stands still under it, and gets a ground of its own as soon as something passes below */
 let d=hero?Math.abs(hero.getBoundingClientRect().top):1e4;heads.forEach(b=>{d=Math.min(d,Math.abs(b.firstElementChild.getBoundingClientRect().top-rest))});$$('[data-still]').forEach(b=>{const r=b.getBoundingClientRect();if(r.top<1&&r.bottom>H-1)d=0});nav.style.setProperty('--solid',cl((d-6)/34).toFixed(3));nav.classList.toggle('solid',d>24);
 if(page<0||own[4]){let k=page;own.forEach((e,i)=>{if(e&&topOf(e)<H*.45)k=i});if(k!==on){on=k;reach()}}};
const ask=()=>{if(!raf)raf=requestAnimationFrame(see)};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',measure);measure();document.fonts&&document.fonts.ready.then(measure);addEventListener('load',measure);
links.forEach((a,i)=>{a.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;hot=i;reach();/* who points at a word will soon be there */if(own[i]&&own[i].early)own[i].early()});a.addEventListener('focus',()=>{if(a.matches(':focus-visible')){hot=i;reach()}});a.addEventListener('blur',()=>{hot=-1;reach()})});$('nav',nav).addEventListener('pointerleave',()=>{hot=-1;reach()});
/* jumps do not run through everything in between: the page dims for a moment and is there */
const main=$('main');const go=(e,h)=>{const t=$(h);if(!t)return;e.preventDefault();const jump=()=>{scrollTo({top:h==='#hero'?0:topOf(t)+scrollY,behavior:'instant'});history.replaceState(null,'',h==='#hero'?location.pathname+location.search:h);if(t.tabIndex<0)t.tabIndex=-1;t.focus({preventScroll:true})};if(calm)return jump();
 main.animate([{opacity:1},{opacity:0}],{duration:170,easing:'ease-out',fill:'forwards'}).onfinish=a=>{jump();requestAnimationFrame(()=>requestAnimationFrame(()=>{a.target.cancel();main.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'})}))}};
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const h=a.getAttribute('href');open(false,false);go(e,h)}));
/* phones: the beam opens over the page and carries the same five words */
const open=(o,back=true)=>{if(!sheet.hidden===o)return;menu.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';if(o){sheet.hidden=false;$$('a',sheet).forEach((a,i)=>a.classList.toggle('on',i===on));void sheet.offsetWidth;sheet.classList.add('in');$('.shut',sheet).focus({preventScroll:true})}else{sheet.classList.remove('in');setTimeout(()=>{sheet.hidden=true},calm?0:380);if(back)menu.focus({preventScroll:true})}};
menu.onclick=()=>open(true);$('.shut',sheet).onclick=()=>open(false);addEventListener('keydown',e=>{if(e.key==='Escape')open(false);if(e.key==='Tab'&&!sheet.hidden){const f=$$('a,button',sheet),i=f.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===f.length-1){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}});
matchMedia('(min-width:901px)').addEventListener('change',()=>open(false,false));
/* the note: until the site has a server of its own, it is handed over to the visitor's email app. Nothing is stored or sent from here */
const form=$('#note');if(form)form.addEventListener('submit',e=>{e.preventDefault();const v=n=>form.elements[n].value.trim();location.href='mailto:hello@navynightcreative.com?subject='+encodeURIComponent('A project for '+v('name'))+'&body='+encodeURIComponent(v('message')+'\n\n'+v('name')+'\n'+v('email'));$('#note-say').textContent='Your email app should be open now. If not, write to hello@navynightcreative.com.'});
/* the lamp of the closing scene swells when the light comes round */
const end=$('.end');if(end)new IntersectionObserver(e=>end.classList.toggle('lit-up',e.at(-1).isIntersecting)).observe(end);
/* arriving from the other page at a part of this one: the parts above get their height only after loading */
if(location.hash.length>1){const t=$(location.hash);if(t){const f=()=>scrollTo({top:topOf(t)+scrollY,behavior:'instant'});addEventListener('load',()=>{f();document.fonts.ready.then(()=>setTimeout(f,60))})}}
})();
