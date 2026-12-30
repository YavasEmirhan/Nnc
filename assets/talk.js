/* "Start a project": every link with data-talk opens the sheet. Without this script the links still open a mail to us. */
(()=>{
const box=document.getElementById('talk');if(!box||!box.showModal)return;
const MAIL='hello@navynightcreative.com',root=document.documentElement,form=box.querySelector('form'),done=box.querySelector('.done'),send=form.querySelector('[type=submit]'),key=form.dataset.key;
const f=form.elements,val=n=>(f[n].value||'').trim();
const wrong=(n,t)=>{const e=box.querySelector('#e-'+n),i=f[n];if(e.textContent!==t)e.textContent=t;t?(i.setAttribute('aria-invalid','true'),i.setAttribute('aria-describedby',e.id)):(i.removeAttribute('aria-invalid'),i.removeAttribute('aria-describedby'));return!t};
const MAILISH=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,check=()=>{const bad=[['message',val('message')?'':'A sentence or two is enough.'],['email',MAILISH.test(val('email'))?'':val('email')?'This address looks incomplete.':'We need an address to write back to.']].filter(([n,t])=>!wrong(n,t));if(bad.length)f[bad[0][0]].focus();return!bad.length};
/* ---------- what is sent */
const letter=()=>({subject:'New project',body:val('message')+'\n\n'+val('email')});
const link=(t,h)=>{const a=document.createElement('a');a.textContent=t;a.href=h;return a};
const mailto=l=>`mailto:${MAIL}?subject=${encodeURIComponent(l.subject)}&body=${encodeURIComponent(l.body)}`;
const copy=l=>{const b=document.createElement('button');b.type='button';b.className='btn';b.textContent='Copy the text';b.onclick=()=>navigator.clipboard.writeText(l.body).then(()=>b.textContent='Copied',()=>b.textContent='Copying is blocked');return b};
const end=(h,p,...g)=>{done.querySelector('h3').textContent=h;done.querySelector('p').replaceChildren(...p);done.querySelector('.go').replaceChildren(...g);form.hidden=true;done.hidden=false;done.focus({preventScroll:true});box.scrollTop=0};
const again=t=>{const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=t;b.onclick=()=>{form.hidden=false;done.hidden=true;send.focus()};return b};
form.addEventListener('submit',async e=>{e.preventDefault();if(!check()||f.botcheck.checked)return;const l=letter();
 if(!key){location.href=mailto(l);end('Your email is ready.',['We opened it in your mail program with everything filled in. Press send there. If nothing opened, copy the text and send it to ',link(MAIL,'mailto:'+MAIL),'.'],copy(l),again('Go back'));return}
 send.disabled=true;send.textContent='Sending';
 try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:key,subject:'New project: '+val('email'),from_name:'navynightcreative.com',email:val('email'),message:val('message')})});
  if(!r.ok||!(await r.json()).success)throw 0;const to=val('email');form.reset();end('Thank you.',['We got your message and will write back to ',to,'.'])}
 catch{end('That did not reach us.',['The connection failed, but your text is still here. Try again, or send it to ',link(MAIL,mailto(l)),' from your own mail.'],again('Try again'),copy(l))}
 send.disabled=false;send.textContent='Send'});
form.addEventListener('input',e=>{const n=e.target.name;if(e.target.getAttribute('aria-invalid')&&(n!=='email'||MAILISH.test(val('email')))&&val(n))wrong(n,'')});
/* ---------- opening and closing. The films behind the sheet stand still meanwhile */
let paused=[];
const open=()=>{if(box.open)return;form.hidden=false;done.hidden=true;const gap=innerWidth-root.clientWidth;root.style.overflow='hidden';if(gap)root.style.paddingRight=gap+'px';paused=[...document.querySelectorAll('main video')].filter(v=>!v.paused);paused.forEach(v=>v.pause());box.showModal();if(matchMedia('(hover:hover)').matches)f.message.focus();else box.querySelector('.sheet').focus({preventScroll:true})};
box.addEventListener('close',()=>{root.style.overflow='';root.style.paddingRight='';paused.forEach(v=>{const r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})});paused=[]});
box.querySelector('.shut').addEventListener('click',()=>box.close());
let down=null;box.addEventListener('pointerdown',e=>down=e.target);box.addEventListener('click',e=>{if(e.target===box&&down===box)box.close()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-talk]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();open()});
})();
