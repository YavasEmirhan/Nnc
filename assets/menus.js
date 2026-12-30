/* Four menus to choose from, only with ?menu=1 to ?menu=4 in the address. When one is chosen it moves into the page and this file goes. */
(()=>{
const root=document.documentElement,page=document.querySelector('main'),PARTS=[['services','Services','s'],['work','Work','w'],['process','Process','p'],['about','About','a'],['contact','Contact','c']],MAIL='mailto:hello@navynightcreative.com';
const $=(s,o=document)=>o.querySelector(s),el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild},flag=k=>`<svg aria-hidden="true"><use href="#flag-${k}"/></svg>`,add=(...n)=>n.forEach(e=>{e.classList.add('mn');document.body.insertBefore(e,cover)});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cover=el('<div class="m-cover" aria-hidden="true"></div>');document.body.append(cover);
/* where we are: the part under a line across the window. dark: what lies there is night */
const spots=[['hero',-1,0],['services',0,1],['work',1,1],['process',2,1],['about',3,0],['contact',4,1]].map(([i,n,d])=>[document.getElementById(i),n,d]);
const at=y=>{let hit=spots[0];for(const s of spots){const r=s[0].getBoundingClientRect();if(r.top<=y&&r.bottom>y)hit=s}/* the sheet of About lies over Process */return hit};
const here=()=>{if(scrollY+innerHeight>root.scrollHeight-60)return spots[5];return at(innerHeight*.45)};
/* the way to a part is far on this page, so the page does not run there: a short dark moment, then you are there */
const goal=id=>{const e=document.getElementById(id),y=e.getBoundingClientRect().top-page.getBoundingClientRect().top;return id==='contact'?root.scrollHeight:id==='process'?y+innerHeight*.42:y};
const go=(id,quick)=>{const jump=()=>{scrollTo({top:goal(id),behavior:'instant'});const h=$('#'+id+' h2');if(h){h.tabIndex=-1;h.style.outline='0';h.focus({preventScroll:true})}};if(quick||calm)return jump();
 cover.style.background=id==='about'||id==='contact'?'var(--sail)':id==='process'?'var(--ink)':'var(--navy)';cover.className='m-cover on';setTimeout(()=>{jump();setTimeout(()=>cover.className='m-cover off',90)},250)};
const links=(b='')=>PARTS.map(([i,n,k],j)=>`<a href="#${i}" data-go="${i}" style="--i:${j}"${b.includes('word')?' class="word"':''}>${b.includes('flag')?flag(k):''}<span>${n}</span></a>`).join('');
let stop=null;const live=()=>{const c=new AbortController,s=c.signal,fn=[];let q=0;const run=()=>{q=0;fn.forEach(f=>f())},ask=()=>{if(!q)q=requestAnimationFrame(run)};addEventListener('scroll',ask,{passive:true,signal:s});addEventListener('resize',ask,{signal:s});return{signal:s,each:f=>{fn.push(f);f()},end:()=>c.abort()}};
const mark=(box,i)=>box.querySelectorAll('[data-go]').forEach((a,j)=>{a.classList.toggle('on',j===i);j===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});

const MENUS={
1(){const l=live(),n=el(`<nav class="m1" aria-label="Main"><div class="plate"><div class="full">${links()}<a class="btn" data-talk href="${MAIL}">Start a project</a></div><button class="mini" type="button" aria-expanded="false">${flag('s')}<span>Menu</span><i class="two-lines" aria-hidden="true"></i></button></div></nav>`);add(n);
 const plate=$('.plate',n),full=$('.full',n),mini=$('.mini',n);let over=false,open=false,now='',hand=null;
 const size=()=>{const h=matchMedia('(max-width:1100px),(hover:none)').matches;if(h!==hand){hand=h;n.classList.toggle('hand',h);root.classList.toggle('has-m1h',h);open=false}
  const[,i]=here(),wide=!hand&&(i<0||over||open);n.classList.toggle('tiny',!wide&&!(hand&&open));root.classList.toggle('m1-wide',wide&&i>=0);mini.setAttribute('aria-expanded',open);
  const label=i<0?'Menu':PARTS[i][1];if(label!==now){now=label;$('span',mini).textContent=label;$('svg',mini).style.display=i<0?'none':'';$('use',mini).setAttribute('href','#flag-'+(i<0?'s':PARTS[i][2]))}
  mark(full,i);plate.style.setProperty('--w',(hand?open?Math.min(innerWidth-24,330):mini.offsetWidth:wide?full.offsetWidth:mini.offsetWidth)+'px');plate.style.setProperty('--h',(hand&&open?full.scrollHeight:48)+'px');full.inert=hand?!open:!wide;
  n.classList.toggle('nt',!!at(38)[2]&&i>=0)};
 l.each(size);document.fonts.ready.then(size);
 plate.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!hand){over=true;size()}});plate.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!hand){over=false;size()}});
 mini.addEventListener('click',()=>{open=!open;size();if(open&&!hand)$('a',full).focus()});
 plate.addEventListener('focusout',e=>{if(!plate.contains(e.relatedTarget)&&!hand){open=false;size()}});
 addEventListener('pointerdown',e=>{if(open&&!n.contains(e.target)){open=false;size()}},{signal:l.signal});addEventListener('keydown',e=>{if(e.key==='Escape'&&open){open=false;size();mini.focus()}},{signal:l.signal});
 n.addEventListener('click',e=>{const a=e.target.closest('a');if(a){open=over=false;if(a.dataset.go){e.preventDefault();go(a.dataset.go)}setTimeout(size,320)}});
 return()=>{l.end();n.remove();root.classList.remove('has-m1h','m1-wide')}},

2(){const l=live(),n=el(`<nav class="m2" aria-label="Main"><button class="knob" type="button" aria-expanded="false" aria-label="Menu">${flag('s')}</button><button class="ball" type="button" aria-label="Back to the top"></button><div class="line">${links('flag')}</div></nav>`);add(n);
 const knob=$('.knob',n),line=$('.line',n);let open=false,hand=null;const set=o=>{open=o;n.classList.toggle('open',o);knob.setAttribute('aria-expanded',o);line.inert=hand&&!o};
 l.each(()=>{const h=matchMedia('(max-width:820px),(hover:none)').matches;if(h!==hand){hand=h;n.classList.toggle('hand',h);set(false)}const[,i]=here();mark(line,i);$('use',knob).setAttribute('href','#flag-'+PARTS[Math.max(0,i)][2]);n.classList.toggle('nt',!!at(innerHeight*.5)[2])});
 knob.addEventListener('click',()=>set(!open));$('.ball',n).addEventListener('click',()=>go('hero'));
 addEventListener('pointerdown',e=>{if(open&&!n.contains(e.target))set(false)},{signal:l.signal});addEventListener('keydown',e=>{if(e.key==='Escape'&&open){set(false);knob.focus()}},{signal:l.signal});
 line.addEventListener('click',e=>{const a=e.target.closest('a');if(a){e.preventDefault();set(false);go(a.dataset.go)}});return()=>{l.end();n.remove()}},

3(){const l=live(),n=el(`<nav class="m3" id="m3" aria-label="Main" inert><div class="words">${links('word')}</div><div class="rest"><p><a class="btn" data-talk href="${MAIL}">Start a project</a><a href="tel:+16302878623">+1 (630) 287-8623</a><a href="${MAIL}">hello@navynightcreative.com</a></p><p><a href="https://www.instagram.com/navynightcreative/" rel="noopener">Instagram</a><a href="https://www.tiktok.com/@navy.night.creativ" rel="noopener">TikTok</a></p></div></nav>`),t=el('<button class="m3-tab" type="button" aria-controls="m3" aria-expanded="false">Menu</button>');add(t,n);
 let open=false,y0=0,timer;const set=(o,then)=>{if(o===open)return;if(o&&root.classList.contains('listening'))$('#tab').click();open=o;clearTimeout(timer);t.textContent=o?'Close':'Menu';t.setAttribute('aria-expanded',o);n.inert=!o;
  if(o){y0=scrollY;const s=here(),k=s[1]<0||s[1]>2?'paper':s[1]<2?'navy':'night';n.classList.remove('navy','night');if(k!=='paper')n.classList.add(k);mark(n,s[1]);root.style.setProperty('--y',scrollY+'px');root.style.setProperty('--mh',n.offsetHeight+'px');root.classList.add('cut');void page.offsetWidth;root.classList.add('pulling','pulled')}
  else{root.classList.add('pulling');root.classList.remove('pulled');timer=setTimeout(()=>{root.classList.remove('cut','pulling')},calm?0:640)}if(then)then()};
 t.addEventListener('click',()=>set(!open));page.addEventListener('click',e=>{if(open){e.preventDefault();e.stopPropagation();set(false)}},{capture:true,signal:l.signal});
 l.each(()=>{if(open){root.style.setProperty('--y',scrollY+'px');if(Math.abs(scrollY-y0)>40)set(false)}});addEventListener('keydown',e=>{if(e.key==='Escape'&&open&&!$('dialog[open]')){set(false);t.focus()}},{signal:l.signal});
 n.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();/* the page changes while it is pulled down, then it closes over the menu */scrollTo({top:goal(a.dataset.go),behavior:'instant'});y0=scrollY;root.style.setProperty('--y',scrollY+'px');mark(n,PARTS.findIndex(p=>p[0]===a.dataset.go));setTimeout(()=>set(false),calm?0:260)});
 return()=>{l.end();clearTimeout(timer);n.remove();t.remove();root.classList.remove('cut','pulling','pulled')}},

4(){const l=live(),d=el(`<dialog class="m4" aria-label="Menu"><img src="assets/light-top-b.webp" alt="" width="2400" height="1350"><div class="beam" aria-hidden="true"><i></i><i></i></div><button class="shut" type="button"><span class="key">Esc</span> <span class="to">to</span> <i>close</i></button><nav aria-label="Main">${links()}</nav><div class="foot4"><a class="btn" data-talk href="${MAIL}">Start a project</a><a href="tel:+16302878623">+1 (630) 287-8623</a></div></dialog>`),
 t=el('<button class="m4-tab" type="button" aria-haspopup="dialog"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#F0BA31" d="M1 6l20 4v3L1 17z"/><path fill="currentColor" d="M21 8h6v6h-6zM20 15h8l2 15H18z"/></svg><span>Menu</span></button>');add(t,d);root.classList.add('has-m4');
 l.each(()=>{const[,i]=here(),w=i<0?'Menu':PARTS[i][1],s=$('span',t);if(s.textContent!==w)s.textContent=w;t.setAttribute('aria-label',i<0?'Menu':'Menu, now in '+w);t.classList.toggle('nt',i>=0&&!!at(38)[2])});
 const beam=$('.beam',d),as=[...d.querySelectorAll('nav a')];let cur=0;
 const aim=i=>{cur=i;as.forEach((a,j)=>a.classList.toggle('aimed',j===i));const b=beam.getBoundingClientRect(),s=d.getBoundingClientRect(),x=beam.offsetLeft,y=beam.offsetTop,r=as[i].getBoundingClientRect(),near=innerWidth<=820||innerWidth<innerHeight?r.left+r.width*.5:r.left+r.width*.32;beam.style.setProperty('--a',Math.atan2(r.top+r.height*.55-y,near-x)*180/Math.PI+'deg')};
 const open=()=>{if(root.classList.contains('listening'))$('#tab').click();const i=Math.max(0,here()[1]);mark(d,here()[1]);beam.style.transition='none';beam.style.setProperty('--a','-74deg');as.forEach(a=>a.classList.remove('aimed'));root.style.overflow='hidden';d.showModal();void beam.offsetWidth;beam.style.transition='';setTimeout(()=>aim(i),calm?0:180)};
 t.addEventListener('click',open);$('.shut',d).addEventListener('click',()=>d.close());d.addEventListener('close',()=>{if(!$('dialog[open]'))root.style.overflow=''});
 as.forEach((a,i)=>{a.addEventListener('pointerenter',()=>aim(i));a.addEventListener('focus',()=>d.open&&aim(i))});
 d.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.dataset.go){e.preventDefault();aim(as.indexOf(a));root.style.overflow='';go(a.dataset.go,true);setTimeout(()=>d.close(),calm?0:420)}else if(a.dataset.talk!==undefined)d.close()});
 addEventListener('resize',()=>d.open&&aim(cur),{signal:l.signal});return()=>{l.end();d.remove();t.remove();root.classList.remove('has-m4');root.style.overflow=''}}
};
/* the switch */
const pick=el('<div class="m-pick" role="group" aria-label="Menu designs"><span>Menu design</span><button type="button">1</button><button type="button">2</button><button type="button">3</button><button type="button">4</button></div>');document.body.append(pick);
const show=n=>{if(stop)stop();stop=MENUS[n]();pick.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('on',i+1===n);b.setAttribute('aria-pressed',i+1===n)});const u=new URL(location);u.searchParams.set('menu',n);history.replaceState(null,'',u)};
pick.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.textContent)});
show(+new URLSearchParams(location.search).get('menu')||1);
})();
