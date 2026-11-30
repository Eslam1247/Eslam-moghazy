/* Project page v3: Nodpod (clean, numbered, readable) x MoneyTank (stepper, colour shifts, hard-shadow cards, bubble) */
(function(){
if(typeof openCase!=='function')return;
const modal=document.getElementById('caseModal'),shell=modal.querySelector('.cs-shell');
const NAME=(typeof site!=='undefined'&&site.company)||'';
const hex=h=>{const m=/^#([0-9a-f]{6})$/i.exec((h||'').trim());return m?[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)):[1,36,56]};
const hue=([r,g,b])=>{r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;if(!d)return 200;const h=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;return(h*60+360)%360};
const MSG={top:'Welcome to the case study!',brief:'Here’s the problem I started with.',signal:'What I learned from people.',response:'This is how I approached it.',role:'My part in this project.',decision:'The call that shaped everything.',screens:'Have a look at the screens.',outcome:'And here’s what happened.',work:'The work itself.'};
function enhance(p){
 modal.querySelectorAll('.m-step,.m-bubble').forEach(x=>x.remove());
 const T=['','color-mix(in srgb,var(--bg) 93%,var(--accent) 7%)','color-mix(in srgb,var(--bg) 40%,var(--surface) 60%)','color-mix(in srgb,var(--bg) 88%,var(--accent) 12%)','var(--surface)','color-mix(in srgb,var(--surface) 90%,var(--accent) 10%)'];const tint=i=>T[i%6];
 const C=document.getElementById('caseContent'),hero=C.querySelector('.cs-hero');if(hero)hero.id='cs-top';
 /* gallery -> pill tabs */
 C.querySelectorAll('.gal').forEach(g=>{const ims=[...g.querySelectorAll('img')];if(ims.length<2)return;const t=document.createElement('div');t.className='m-tabs';
  t.innerHTML=ims.map((im,i)=>`<button class="${i?'':'on'}">${(im.alt||'').replace(p.name,'').trim()||'Screen '+(i+1)}</button>`).join('');g.before(t);g.classList.add('m-gal');ims[0].classList.add('on');
  t.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=[...t.children].indexOf(b);[...t.children].forEach((x,i)=>x.classList.toggle('on',i===k));ims.forEach((im,i)=>im.classList.toggle('on',i===k))})});
 /* more case studies + contact */
 const nx=C.querySelector('.cs-next'),at=projects.indexOf(p),oth=[1,2,3].map(k=>projects[(at+k)%projects.length]).filter((q,i,a)=>q!==p&&a.indexOf(q)===i);
 if(nx&&oth.length){const em=(window.SOCIAL&&SOCIAL.email)||(typeof site!=='undefined'&&site.email)||'';
  const s=document.createElement('section');s.className='m-more';
  s.innerHTML=`<h3>Read more case studies</h3><div class="m-more-grid">${oth.map(q=>`<button class="m-card" data-id="${q.id}"><div class="th">${q.cover?`<img src="${q.cover}" alt="">`:`<div class="case-art" style="--casebg:${q.screen||''}">${q.visual&&typeof visual==='function'?visual(q):''}</div>`}</div><b>${q.name}</b><p>${q.desc}</p></button>`).join('')}</div><div class="m-touch"><span>Get in touch</span>${em?`<a class="m-mail" href="mailto:${em}">${em}</a>`:''}<button class="m-btn pri" data-contact>Contact me <b>↗</b></button></div>`;
  nx.before(s);
  s.addEventListener('click',e=>{const c=e.target.closest('.m-card');if(c){openCase(projects.find(q=>q.id===c.dataset.id),e);return}
   if(e.target.closest('[data-contact]')){closeCase();setTimeout(()=>{const t=document.getElementById('contact');if(t)t.scrollIntoView({behavior:'smooth'})},300)}})}
 /* stepper */
 const secs=[...C.querySelectorAll('.cs-sec,.cs-work')],items=[{id:'cs-top',key:'top',label:'Overview'}].concat(secs.map(x=>{const h=x.querySelector('.cs-sec-head');return{id:x.id,key:x.id.replace('cs-',''),label:x.id==='cs-work'?'The work':(h&&h.childNodes[1]?h.childNodes[1].textContent.trim():x.id)}}));
 const st=document.createElement('nav');st.className='m-step';st.setAttribute('aria-label','Project sections');
 st.innerHTML='<ol>'+items.map((x,i)=>`<li><button data-t="${x.id}" class="${i?'':'on'}"><i></i><span>${x.label}</span></button></li>`).join('')+'</ol>';
 const L=(window.PROJECT_LINKS||{})[p.id]||{},pr=L.prototype||L.figma||L.live;
 if(pr)st.insertAdjacentHTML('beforeend',`<a class="m-proto" href="${pr}" target="_blank" rel="noopener">${L.prototype?'Prototype':L.figma?'Figma':'Open project'} ↗</a>`);
 modal.appendChild(st);
 st.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=document.getElementById(b.dataset.t);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})});
 /* bubble */
 const bb=document.createElement('div');bb.className='m-bubble';
 bb.innerHTML=`<div class="m-bub"><em>${NAME||'Case study'}</em><p>Welcome to ${p.name}!</p><button aria-label="Close">×</button></div><svg class="m-mascot" viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="8" width="48" height="48" rx="14" fill="var(--accent)"/><circle cx="24" cy="28" r="4" fill="#06101a"/><circle cx="40" cy="28" r="4" fill="#06101a"/><path d="M22 40q10 9 20 0" stroke="#06101a" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`;
 modal.appendChild(bb);bb.querySelector('button').onclick=()=>bb.remove();
 /* scroll spy: active step, background colour shift, bubble message */
 const btns=[...st.querySelectorAll('button')],msg=bb.querySelector('p');let cur=-1;
 const fn=()=>{const top=shell.getBoundingClientRect().top,lim=shell.clientHeight*.4;let k=0;items.forEach((x,i)=>{const t=document.getElementById(x.id);if(t&&t.getBoundingClientRect().top-top<=lim)k=i});
  if(k===cur)return;cur=k;btns.forEach((b,i)=>b.classList.toggle('on',i===k));
  if(tint(k))modal.style.setProperty('--cs-tint',tint(k));else modal.style.removeProperty('--cs-tint');
  if(msg&&msg.isConnected)msg.textContent=k?(MSG[items[k].key]||'Keep scrolling!'):'Welcome to '+p.name+'!'};
 if(shell._m)shell.removeEventListener('scroll',shell._m);shell._m=fn;shell.addEventListener('scroll',fn,{passive:true});modal.style.removeProperty('--cs-tint');fn();
}
const o=openCase;window.openCase=function(p){const r=o.apply(this,arguments);try{enhance(p)}catch(e){console.warn(e)}return r};
if(modal.classList.contains('open')&&typeof csCur==='number'&&projects[csCur])try{enhance(projects[csCur])}catch(e){console.warn(e)}
const c=window.closeCase;if(c)window.closeCase=function(){modal.style.removeProperty('--cs-tint');return c.apply(this,arguments)};
})();
