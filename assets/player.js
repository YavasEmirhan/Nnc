/* The music player: a drawer behind the right edge of the page. M or the tab opens it, Esc closes it. The songs are listed in assets/music/tracks.json, nothing else has to change for a new one. */
(()=>{
const fresh=(document.currentScript.src.split('?')[1]||'');/* the version of the page also asks for a new list, browsers would keep the old one */
const root=document.documentElement,page=document.querySelector('main'),deck=document.getElementById('player'),tab=document.getElementById('tab');if(!deck||!tab)return;
const $=s=>deck.querySelector(s),dir='assets/music/',audio=new Audio,bar=$('.seek'),play=$('.play-pause'),list=$('.songs'),now=$('.now'),a0=$('.t0'),a1=$('.t1'),say=$('.oops');
audio.preload='none';let songs=[],at=0,open=false,held=false,came=null;
const time=s=>isFinite(s)&&s>=0?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00',length=()=>isFinite(audio.duration)&&audio.duration>0?audio.duration:(songs[at]||{}).secs||0;
/* ---------- the drawer */
const set=o=>{if(o===open)return;open=o;root.classList.add('sliding');root.classList.toggle('listening',o);deck.inert=!o;tab.setAttribute('aria-expanded',o);tab.setAttribute('aria-label',o?'Close the music player':'Open the music player');clearTimeout(set.t);set.t=setTimeout(()=>root.classList.remove('sliding'),700);
 if(o){came=document.activeElement;tone();ready.then(()=>open&&play.focus({preventScroll:true}))}else if(deck.contains(document.activeElement)||document.activeElement===document.body)came&&came!==document.body?came.focus({preventScroll:true}):document.activeElement.blur()};
tab.addEventListener('click',()=>set(!open));$('.shut').addEventListener('click',()=>set(false));
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&e.target!==bar||e.target.isContentEditable)return;
 if((e.key==='m'||e.key==='M')&&!e.repeat)set(!open);else if(e.key==='Escape'&&open){e.stopPropagation();set(false)}
 else if(open&&e.target!==bar&&deck.contains(e.target)&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();skip(e.key==='ArrowRight'?10:-10)}},true);
/* the large film of the opening needs the whole window */
const film=document.querySelector('.film .play');film&&film.addEventListener('click',()=>set(false));
/* the hint about the key shows itself once, for a few seconds */
let told=false;try{told=sessionStorage.getItem('told');sessionStorage.setItem('told','1')}catch(e){}
if(!told&&matchMedia('(hover:hover)').matches){setTimeout(()=>{if(!open&&scrollY<innerHeight*.6){tab.classList.add('hint');setTimeout(()=>tab.classList.remove('hint'),6500)}},2600)}
/* the drawer has no color of its own: it wears the ground of the section that is on screen */
const parts=[...page.querySelectorAll('.hero,.svc,.work,.proc,.about,.shore')],light=root.classList.contains('light');let worn='';
const tone=()=>{const y=innerHeight*.5;let hit=null;for(const p of parts){const r=p.getBoundingClientRect();if(r.top<=y&&r.bottom>y){hit=p;if(p.className.includes('about'))break}}
 if(!hit)return;const k=hit.matches('.hero,.about,.shore')||light&&hit.matches('.svc,.work')?'paper':hit.matches('.svc,.work')?'navy':'night';if(k!==worn){worn=k;deck.dataset.on=k}};
let queued=0;addEventListener('scroll',()=>{if(open&&!queued)queued=requestAnimationFrame(()=>{queued=0;tone()})},{passive:true});
/* ---------- the music */
const paint=()=>{const d=length(),t=held?bar.value/1000*d:audio.currentTime||0;if(!held)bar.value=d?t/d*1000:0;bar.style.setProperty('--p',(d?t/d*100:0)+'%');a0.textContent=time(t);a1.textContent=time(d);bar.setAttribute('aria-valuetext',time(t)+' of '+time(d))};
const state=()=>{const p=!audio.paused;root.classList.toggle('playing',p);play.setAttribute('aria-label',p?'Pause':'Play');play.classList.toggle('on',p);if('mediaSession'in navigator)navigator.mediaSession.playbackState=p?'playing':'paused'};
const show=()=>{const s=songs[at];now.querySelector('img').src=dir+s.cover;now.querySelector('strong').textContent=s.title;now.querySelector('span').textContent=s.artist;/* the license asks for name, artist, source and license beside every song */$('.src').href=s.source;now.classList.remove('turn');void now.offsetWidth;now.classList.add('turn');
 [...list.children].slice(0,songs.length).forEach((l,i)=>{const b=l.firstChild;l.classList.toggle('on',i===at);i===at?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});say.hidden=true;
 if('mediaSession'in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title:s.title,artist:s.artist,artwork:[{src:new URL(dir+s.cover,location).href}]})};
const pick=(i,go)=>{at=(i+songs.length)%songs.length;audio.src=dir+songs[at].file;show();paint();const l=list.children[at],t=l.offsetTop-list.offsetTop;if(t<list.scrollTop||t+l.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTo({top:t-list.clientHeight/2,behavior:'smooth'});if(go)start()};
const start=()=>{if(!audio.getAttribute('src'))audio.src=dir+songs[at].file;const p=audio.play();p&&p.catch(()=>state())},toggle=()=>audio.paused?start():audio.pause();
const seek=t=>{const d=length();if(!audio.getAttribute('src'))audio.src=dir+songs[at].file;const go=()=>{audio.currentTime=Math.max(0,Math.min(d-.2,t));paint()};if(audio.readyState>0)go();else{audio.preload='metadata';audio.addEventListener('loadedmetadata',go,{once:true});audio.load()}},skip=s=>seek((audio.currentTime||0)+s);
const back=()=>audio.currentTime>3?seek(0):pick(at-1,!audio.paused),next=()=>pick(at+1,!audio.paused);
play.addEventListener('click',toggle);$('.back').addEventListener('click',back);$('.next').addEventListener('click',next);$('.minus').addEventListener('click',()=>skip(-10));$('.plus').addEventListener('click',()=>skip(10));
bar.addEventListener('input',()=>{held=true;paint()});bar.addEventListener('change',()=>{const t=bar.value/1000*length();held=false;seek(t)});
for(const e of['play','pause'])audio.addEventListener(e,state);for(const e of['timeupdate','loadedmetadata','durationchange'])audio.addEventListener(e,paint);
audio.addEventListener('ended',()=>pick(at+1,true));audio.addEventListener('error',()=>{if(audio.getAttribute('src')){say.hidden=false;state()}});
if('mediaSession'in navigator)for(const[k,f]of[['play',start],['pause',()=>audio.pause()],['previoustrack',back],['nexttrack',()=>pick(at+1,true)],['seekbackward',()=>skip(-10)],['seekforward',()=>skip(10)],['seekto',e=>seek(e.seekTime)]])try{navigator.mediaSession.setActionHandler(k,f)}catch(e){}
/* the music goes on when somebody opens another page of the site */
const carry=()=>{try{const m=JSON.parse(sessionStorage.getItem('song'));if(m&&songs[m[0]]){at=m[0];audio.src=dir+songs[at].file;show();seek(m[1]);if(m[2])start()}}catch(e){}};
addEventListener('pagehide',()=>{if(!audio.getAttribute('src'))return;try{sessionStorage.setItem('song',JSON.stringify([at,audio.currentTime,!audio.paused]))}catch(e){}audio.pause()});addEventListener('pageshow',e=>e.persisted&&songs.length&&carry());
/* the list is fetched with the page, the pictures when the drawer is opened, the sound when somebody asks for it */
const ready=fetch(dir+'tracks.json?'+fresh).then(r=>r.json()).then(j=>{songs=j;list.replaceChildren(...songs.map((s,i)=>{const l=document.createElement('li'),b=document.createElement('button'),p=document.createElement('img'),d=document.createElement('div'),t=document.createElement('strong'),n=document.createElement('span');b.type='button';p.src=dir+s.cover;p.alt='';p.loading='lazy';p.width=p.height=44;t.textContent=s.title;n.textContent=s.artist;d.append(t,n);b.append(p,d);b.addEventListener('click',()=>i===at&&audio.getAttribute('src')?toggle():pick(i,true));l.append(b);return l}));const z=document.createElement('li');z.className='note';z.textContent='All songs were brought to the same volume. Nothing else was changed.';list.append(z);show();paint();carry()}).catch(()=>{say.hidden=false});
})();
