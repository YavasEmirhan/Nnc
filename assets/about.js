/* The film of the page (services film on the home page, one of its own on every service page). It is fetched when the page comes near, starts from its first picture when the window is really in view, and rests out of sight. */
(()=>{
const box=document.getElementById('tour');if(!box)return;
const v=box.querySelector('video'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tall=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)');
let seen=false;const from=+box.dataset.from||.58;/* how much of the window must be in view before the film starts */
/* bytes a second of the videos that have already arrived; without one, the browser's own guess */
const line=()=>{const e=performance.getEntriesByType('resource').filter(r=>/\.mp4/.test(r.name)&&r.transferSize>25e4&&r.responseStart>0);return e.length?Math.max(...e.map(r=>r.transferSize/(r.responseEnd-r.responseStart)*1000)):((navigator.connection||{}).downlink||9)*1.25e5};
const still=()=>{v.poster=tall.matches?v.dataset.stillTall:v.dataset.still};
const pick=()=>{const n=navigator.connection;return tall.matches?v.dataset.tall:n&&n.saveData||line()<6e5||box.clientWidth*(devicePixelRatio||1)<1000?v.dataset.small:v.dataset.src};
const load=()=>{const s=pick();if(v.getAttribute('src')===s)return;const t=v.currentTime||0;v.muted=true;v.preload='auto';v.src=s;if(t)v.currentTime=t};
/* a browser that refuses to play on its own (phones that save power) shows the still picture */
const go=()=>{if(seen){load();const p=v.play();p&&p.catch(()=>{if(seen&&v.paused)still()})}else v.pause()};
v.addEventListener('error',still);
/* whoever asked for less motion gets the still picture only */
if(calm){still();tall.addEventListener('change',still);return}
new IntersectionObserver((e,o)=>{if(e.at(-1).isIntersecting){o.disconnect();load()}},{rootMargin:'120% 0px'}).observe(box);
new IntersectionObserver(e=>{const r=e.at(-1).intersectionRatio;if(!seen&&r>=from){seen=true;go()}else if(seen&&r<.04){seen=false;go()}},{threshold:[0,.04,from]}).observe(box);
tall.addEventListener('change',()=>{if(v.src){load();go()}});
})();
