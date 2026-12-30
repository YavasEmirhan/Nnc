/* "Start a project": every link with data-talk opens the sheet. Without this script the links still open a mail to us. */
(()=>{
const box=document.getElementById('talk');if(!box||!box.showModal)return;
const MAIL='hello@navynightcreative.com',root=document.documentElement,form=box.querySelector('form'),done=box.querySelector('.done'),days=box.querySelector('.days div'),send=form.querySelector('[type=submit]'),key=form.dataset.key;
const f=form.elements,val=n=>(f[n].value||'').trim(),way=()=>f.way.value;
/* the next five working days, counted in Chicago. The first is tomorrow: nobody waits for a call today */
const fill=()=>{const[y,m,d]=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago'}).format(new Date).split('-').map(Number),kept=f.day&&f.day.value,out=[];
 for(let i=1;out.length<5;i++){const t=new Date(Date.UTC(y,m-1,d+i)),w=t.getUTCDay(),md=t.getUTCMonth()*100+t.getUTCDate();if(w===0||w===6||md===1||md===1125||md===604)continue;
  const say=o=>t.toLocaleDateString('en-US',{timeZone:'UTC',...o}),v=say({weekday:'long',month:'long',day:'numeric'});out.push([v,say({weekday:'short'}),say({month:'short',day:'numeric'})])}
 days.replaceChildren(...out.map(([v,a,b])=>{const l=document.createElement('label'),i=document.createElement('input'),s=document.createElement('span'),k=document.createElement('b');i.type='radio';i.name='day';i.value=v;i.checked=v===kept;i.setAttribute('aria-label',v);s.append(a);k.textContent=b;s.append(k);l.append(i,s);return l}))};
const turn=()=>{form.classList.toggle('meet',way()==='meet');form.classList.toggle('write',way()==='write');['name','email','day','message'].forEach(n=>wrong(n,''))};
const wrong=(n,t)=>{const e=box.querySelector('#e-'+n),i=n==='day'?null:f[n];if(e.textContent!==t)e.textContent=t;if(i){t?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');t?i.setAttribute('aria-describedby',e.id):i.removeAttribute('aria-describedby')}return!t};
const check=()=>{const ok=[['name',val('name')?'':'Please tell us your name.'],['email',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email'))?'':val('email')?'This address looks incomplete.':'We need an address to write back to.'],
 ['day',way()!=='meet'||f.day.value?'':'Pick the day that suits you best.'],['message',way()!=='write'||val('message')?'':'A sentence or two is enough.']].filter(([n,t])=>!wrong(n,t));
 if(ok.length){const n=ok[0][0];(n==='day'?days.querySelector('input'):f[n]).focus()}return!ok.length};
/* ---------- what is sent */
const letter=()=>{const m=way()==='meet';return{subject:(m?'Let’s meet: ':'New project: ')+val('name'),body:[m?`I would like to meet on ${f.day.value}, in the ${f.time.value.toLowerCase()} (Chicago time).`:'',val('message'),val('name')+'\n'+val('email')].filter(Boolean).join('\n\n')}};
const link=(t,h)=>{const a=document.createElement('a');a.textContent=t;a.href=h;return a};
const mailto=l=>`mailto:${MAIL}?subject=${encodeURIComponent(l.subject)}&body=${encodeURIComponent(l.body)}`;
const copy=l=>{const b=document.createElement('button');b.type='button';b.className='btn';b.textContent='Copy the text';b.onclick=()=>navigator.clipboard.writeText(l.body).then(()=>b.textContent='Copied',()=>b.textContent='Copying is blocked');return b};
const end=(h,p,...g)=>{done.querySelector('h3').textContent=h;done.querySelector('p').replaceChildren(...p);done.querySelector('.go').replaceChildren(...g);form.hidden=true;done.hidden=false;done.focus({preventScroll:true});box.scrollTop=0};
const again=t=>{const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=t;b.onclick=()=>{form.hidden=false;done.hidden=true;send.focus()};return b};
form.addEventListener('submit',async e=>{e.preventDefault();if(!check()||f.botcheck.checked)return;const l=letter(),who=val('name').split(/\s+/)[0];
 if(!key){location.href=mailto(l);end('Your email is ready.',['We opened it in your mail program with everything filled in. Press send there. If nothing opened, copy the text and send it to ',link(MAIL,'mailto:'+MAIL),'.'],copy(l),again('Go back'));return}
 send.disabled=true;send.textContent='Sending';
 try{const m=way()==='meet',r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:key,subject:l.subject,from_name:'navynightcreative.com',name:val('name'),email:val('email'),...(m?{wants:'A video call',day:f.day.value,time:f.time.value+', Chicago time'}:{wants:'An answer by email'}),message:val('message')||'(no message)'})});
  if(!r.ok||!(await r.json()).success)throw 0;const to=val('email');form.reset();fill();turn();end(`Thank you, ${who}.`,[m?'We got your request. The link for the call goes to ':'We got your message. Our answer goes to ',to,'.'])}
 catch{end('That did not reach us.',['The connection failed, but your text is still here. Try again, or send it to ',link(MAIL,mailto(l)),' from your own mail.'],again('Try again'),copy(l))}
 send.disabled=false;send.textContent='Send'});
form.addEventListener('change',e=>{if(e.target.name==='way')turn();if(e.target.name==='day')wrong('day','')});
form.addEventListener('input',e=>{const n=e.target.name;if(e.target.getAttribute('aria-invalid')&&(n!=='email'||/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email')))&&val(n))wrong(n,'')});
/* ---------- opening and closing. The films behind the sheet stand still meanwhile */
let paused=[];
const open=()=>{if(box.open)return;fill();form.hidden=false;done.hidden=true;const gap=innerWidth-root.clientWidth;root.style.overflow='hidden';if(gap)root.style.paddingRight=gap+'px';paused=[...document.querySelectorAll('main video')].filter(v=>!v.paused);paused.forEach(v=>v.pause());box.showModal();if(matchMedia('(hover:hover)').matches)f.name.focus();else box.querySelector('.sheet').focus({preventScroll:true})};
box.addEventListener('close',()=>{root.style.overflow='';root.style.paddingRight='';paused.forEach(v=>{const r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})});paused=[]});
box.querySelector('.shut').addEventListener('click',()=>box.close());
let down=null;box.addEventListener('pointerdown',e=>down=e.target);box.addEventListener('click',e=>{if(e.target===box&&down===box)box.close()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-talk]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();open()});
turn();
})();
