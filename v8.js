/* ===== V8: motion + toolkit canvas + social dock + presentation mode ===== */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const S=(b)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${b}</svg>`;
const st='fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const SOC={
 linkedin:S(`<rect x="3" y="3" width="18" height="18" rx="4" ${st}/><rect x="7" y="10" width="2" height="7" fill="currentColor"/><circle cx="8" cy="7.2" r="1.2" fill="currentColor"/><path d="M11.5 17v-7h2v1c.5-.8 1.4-1.2 2.3-1.2 1.7 0 2.7 1 2.7 3.1V17h-2v-3.6c0-1-.4-1.6-1.3-1.6s-1.7.6-1.7 1.7V17z" fill="currentColor"/>`),
 instagram:S(`<rect x="3" y="3" width="18" height="18" rx="5.5" ${st}/><circle cx="12" cy="12" r="4.2" ${st}/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/>`),
 youtube:S(`<rect x="2.5" y="5.5" width="19" height="13" rx="4" ${st}/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>`),
 facebook:S(`<path d="M13.2 21v-7.4h2.4l.4-2.9h-2.8V9c0-.8.3-1.4 1.5-1.4H16V5.1c-.3 0-1.2-.1-2.1-.1-2.2 0-3.7 1.3-3.7 3.8v2H7.8v2.9h2.4V21z" fill="currentColor"/>`),
 whatsapp:S(`<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" ${st}/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .7a4 4 0 0 1-2-2l.7-1-1-2z" fill="currentColor"/>`),
 email:S(`<rect x="3" y="5" width="18" height="14" rx="3" ${st}/><path d="M4 7.5l8 6 8-6" ${st}/>`)
};
const COL={linkedin:'#0a66c2',instagram:'#e1306c',youtube:'#ff0033',facebook:'#1877f2',whatsapp:'#25d366',email:'#f4a801'};
const TOOLS=[
 ['Figma',S(`<path d="M8 3h4v6H8a3 3 0 0 1 0-6z" fill="#F24E1E"/><path d="M12 3h4a3 3 0 0 1 0 6h-4z" fill="#FF7262"/><path d="M8 9h4v6H8a3 3 0 0 1 0-6z" fill="#A259FF"/><circle cx="15" cy="12" r="3" fill="#1ABCFE"/><path d="M8 15h4v3a3 3 0 1 1-4-2.8z" fill="#0ACF83"/>`),'https://www.figma.com/'],
 ['Miro',S(`<rect x="2" y="2" width="20" height="20" rx="6" fill="#FFD02F"/><path d="M6.5 16.5l2.2-9 3 6.5 2.8-7 2 9.5" stroke="#050038" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),'https://miro.com/'],
 ['Notion',S(`<rect x="3" y="3" width="18" height="18" rx="3" fill="#fff" stroke="#111" stroke-width="1.6"/><path d="M8 17V7l8 10V7" stroke="#111" stroke-width="2" fill="none" stroke-linejoin="round"/>`),'https://www.notion.so/'],
 ['Webflow',S(`<rect x="2" y="2" width="20" height="20" rx="6" fill="#146EF5"/><path d="M5.5 9l2 7 2.5-5.5 2.5 5.5 2-7M15 9l3.5 7" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),'https://webflow.com/'],
 ['Penpot',S(`<rect x="2" y="2" width="20" height="20" rx="6" fill="#7EFFF5"/><path d="M9 18V6h4a3.2 3.2 0 0 1 0 6.4H9" stroke="#1f1f1f" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),'https://penpot.app/'],
 ['Jira',S(`<path d="M12 2l10 10-10 10L2 12z" fill="#2684FF"/><path d="M12 7l5 5-5 5-5-5z" fill="#fff" opacity=".9"/>`),'https://www.atlassian.com/software/jira'],
 ['Adobe XD',S(`<rect x="2" y="2" width="20" height="20" rx="6" fill="#FF61F6"/><path d="M6.5 8.5l5 7m0-7l-5 7M14.5 15.5v-7h1.6a2.2 2.2 0 0 1 0 4.4h-1.6" stroke="#470137" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),'https://www.adobe.com/products/xd.html'],
 ['Claude',S(`<circle cx="12" cy="12" r="11" fill="#fff"/><g stroke="#D97757" stroke-width="2.4" stroke-linecap="round">${[0,45,90,135].map(a=>`<path transform="rotate(${a} 12 12)" d="M12 3.5v17"/>`).join('')}${[22,67,112,157].map(a=>`<path transform="rotate(${a} 12 12)" d="M12 6v12"/>`).join('')}</g>`),'https://claude.ai/']
];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function socials(){const s=window.site||{},o=[];
 if(s.linkedin)o.push(['linkedin','LinkedIn',s.linkedin]);
 (s.socials||[]).forEach(x=>{const k=(x.label||'').toLowerCase();if(SOC[k])o.push([k,x.label,x.url])});
 if(s.whatsapp)o.push(['whatsapp','WhatsApp','https://wa.me/'+String(s.whatsapp).replace(/\D/g,'')]);
 if(s.email)o.push(['email','Email','mailto:'+s.email]);return o}
function dock(){return `<div class="v8-dock">${socials().map(([k,l,u])=>`<a href="${esc(u)}" ${k==='email'?'':'target="_blank" rel="noopener"'} data-l="${l}" aria-label="${l}" style="--c:${COL[k]}">${SOC[k]}</a>`).join('')}</div>`}
/* 1. social icons: footer, contact, orbit */
const fs=$('.footer-socials');if(fs)fs.innerHTML=dock();
const cta=$('#contact .cta-row');if(cta)cta.insertAdjacentHTML('afterend',dock());
const ol=$('.orbit-links');if(ol)ol.innerHTML=TOOLS.map(([n,i,u])=>`<a href="${u}" target="_blank" rel="noopener"><i>${i}</i><b>${n}</b></a>`).join('');
const op=$('.orbit-panel p');if(op)op.textContent='The tools I design with';
/* 2. professional copy */
const sp=$('#projects .section-head p');if(sp&&window.projects)sp.innerHTML=`${projects.length} products, apps and websites,<br>from the first question to the final interface.`;
/* 3. hero cursors */
const hero=$('.co-hero');if(hero&&!reduce){const cur=`<svg viewBox="0 0 24 24"><path d="M4 3l16 7-7 2-3 8z" fill="var(--c)" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
 hero.insertAdjacentHTML('beforeend',`<div class="v8-cur a">${cur}<b>Islam</b></div><div class="v8-cur b">${cur}<b>Users</b></div>`)}
/* 4. toolkit canvas */
const proc=$('#process');if(proc){
 const pos=[[6,14],[30,8],[56,16],[78,10],[10,56],[36,62],[62,54],[82,60]];
 const notes=[['Research','#ffe66d',4,'18%','31%'],['Insights','#ff9ecb',-5,'47%','33%'],['Ship it','#9be7ff',6,'74%','31%']];
 proc.insertAdjacentHTML('afterend',`<section class="tools-v8 section" id="toolkit"><span class="eyebrow">MY TOOLKIT</span><h2>Where ideas<br><em>take shape.</em></h2><p>Drag things around. This is how my canvas feels.</p><div class="tc" id="tc">${TOOLS.map((t,i)=>`<div class="tc-chip" style="left:${pos[i][0]}%;top:${pos[i][1]}%;--dl:${-i*.7}s">${t[1]}<span>${t[0]}</span></div>`).join('')}${notes.map((n,i)=>`<div class="tc-note" style="background:${n[1]};--r:${n[2]}deg;left:${n[3]};top:${n[4]};--dl:${-i*1.3}s">${n[0]}</div>`).join('')}<div class="tc-bar"><i>➤</i><i>▢</i><i>T</i><i>✎</i><i>💬</i></div></div></section>`);
 const tc=$('#tc');let cur=null,ox=0,oy=0;
 tc.addEventListener('pointerdown',e=>{const c=e.target.closest('.tc-chip');if(!c)return;cur=c;const r=c.getBoundingClientRect();ox=e.clientX-r.left;oy=e.clientY-r.top;c.classList.add('drag');c.setPointerCapture(e.pointerId);e.preventDefault()});
 tc.addEventListener('pointermove',e=>{if(!cur)return;const t=tc.getBoundingClientRect(),r=cur.getBoundingClientRect();let x=e.clientX-t.left-ox,y=e.clientY-t.top-oy;x=Math.max(0,Math.min(t.width-r.width,x));y=Math.max(0,Math.min(t.height-r.height,y));cur.style.left=x+'px';cur.style.top=y+'px'});
 const up=()=>{if(cur)cur.classList.remove('drag');cur=null};tc.addEventListener('pointerup',up);tc.addEventListener('pointercancel',up)}
/* 4b. stats strip */
const pj=$('#projects');if(pj&&window.projects){const yrs=parseInt((window.site&&site.experience)||'3')||3;
 pj.insertAdjacentHTML('beforebegin',`<section class="v8-stats" aria-label="Highlights"><div><b data-n="350" data-s="+">0</b><span>screens designed</span></div><div><b data-n="${yrs}" data-s="+">0</b><span>years in product design</span></div><div><b data-n="3">0</b><span>platforms: iOS, Android &amp; web</span></div><div><b data-n="2">0</b><span>languages: English &amp; Arabic</span></div></section>`);
 const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;so.unobserve(e.target);$$('b',e.target).forEach(b=>{const n=+b.dataset.n,s=b.dataset.s||'';if(reduce){b.textContent=n+s;return}setTimeout(()=>b.textContent=n+s,1600);const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1400);b.textContent=Math.round(n*(1-Math.pow(1-k,3)))+(k===1?s:'');if(k<1)requestAnimationFrame(f)})(t0)})}),{threshold:.4});so.observe($('.v8-stats'))}
/* 4c. magnetic buttons + card parallax/glare (mouse only) */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
 $$('.cta-row a,.hero-cta a,a.btn,button.btn,.nav-cta').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
 document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.project-card');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.style.setProperty('--px',(x-.5)*24);c.style.setProperty('--py',(y-.5)*16)})}
/* 5. scroll reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v8-in');io.unobserve(e.target)}}),{threshold:.12});
function rv(root){$$('.section h2,.section .eyebrow,.proc-list li,.jr-list li,.about-body>*,.section-head p,.tc,.v7-case>*,.v7-case .v7-blk,.v8-mod,.v8-shot',root||document).forEach((el,i)=>{if(el.classList.contains('v8-rv'))return;el.classList.add('v8-rv');el.style.setProperty('--d',(i%4)*.08+'s');io.observe(el)})}
if(!reduce)rv();
/* 6. case modal hook + presentation */
const cc=$('#caseContent'),top=$('.cs-top-r');
function curProject(){const n=($('#csName')||{}).textContent;return window.projects&&(projects.find(p=>p.name===n)||projects[typeof csCur!=='undefined'?csCur:0])}
if(top&&!$('#csPres')){top.insertAdjacentHTML('afterbegin','<button class="cs-pres" id="csPres" aria-label="Open presentation mode">▶ Present</button>');$('#csPres').addEventListener('click',()=>present(curProject()))}
function shots(p,arr,cls){const w=p.screenType==='web';return `<div class="v8-strip"><button class="v8-nav pv" aria-label="Previous">‹</button><div class="v8-shots ${w?'web':''} ${cls||''}">${arr.map(s=>`<figure class="v8-shot">${w?'<i class="v8-bar"><b></b><b></b><b></b></i>':''}<div class="v8-sc"><img src="${esc(s)}" alt="${esc(p.name)}" loading="lazy"></div></figure>`).join('')}</div><button class="v8-nav nx" aria-label="Next">›</button><span class="v8-cnt">1 / ${arr.length}</span></div>`}
const li=a=>`<ul>${(a||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
function modules(p){let h='';
 if(p.persona){const q=p.persona;h+=`<section class="v8-mod"><p class="ps-k">The user</p><div class="v8-persona"><div class="v8-pav">${esc(q.name.split(' ').map(x=>x[0]).join(''))}</div><div class="v8-pbio"><h3>${esc(q.name)}</h3><small>${esc(q.age)} years · ${esc(q.loc)}</small><p>${esc(q.bio)}</p></div><div><h4>Goals</h4>${li(q.goals)}</div><div><h4>Pain points</h4>${li(q.pains)}</div></div></section>`}
 if(p.empathy){const e=p.empathy;h+=`<section class="v8-mod"><p class="ps-k">Empathy map</p><div class="v8-emp">${[['Says',e.says],['Thinks',e.thinks],['Does',e.does],['Feels',e.feels]].map(x=>`<div><h4>${x[0]}</h4>${li(x[1])}</div>`).join('')}</div></section>`}
 if(p.process&&p.process.length&&typeof p.process[0]==='object'){h+=`<section class="v8-mod"><p class="ps-k">Process</p><div class="v8-proc">${p.process.map((x,i)=>`<div><b>${String(i+1).padStart(2,'0')}</b><h4>${esc(x[0])}</h4><p>${esc(x[1])}</p></div>`).join('')}</div>${p.compare?`<small class="v8-note">${esc(p.compare)}</small>`:''}</section>`}
 if(p.design){const d=p.design;h+=`<section class="v8-mod"><p class="ps-k">${d.font?'Design system':'Colour'}</p><div class="v8-ds${d.font?'':' nofont'}">${d.font?`<div class="v8-type"><span style="font-family:'${esc(d.font)}',Inter,sans-serif">Aa</span><div><h4>${esc(d.font)}</h4><p>${d.weights.map(w=>`<i>${esc(w)}</i>`).join('')}</p></div></div>`:''}<div class="v8-sw">${d.colors.map(c=>`<span style="background:${c}"><em>${c.toUpperCase()}</em></span>`).join('')}</div></div>${d.note?`<p class="v8-why">${esc(d.note)}</p>`:''}</section>`}
 return h}
function addCase(){const p=curProject(),art=$('.v7-case',cc);if(!p||!art||$('.v8-extra',art))return;
 const imgs=(p.screens&&p.screens.length)?p.screens:null,pr=(p.process&&p.process.length&&typeof p.process[0]==='string')?p.process:null,u=embeds(p);
 let mh=modules(p),vh='';
 if(pr)vh+=`<section class="v8-mod"><p class="ps-k">The research</p>${shots(p,pr,'slides')}<small class="v8-note">${pr.length} slides · scroll sideways, tap to enlarge</small></section>`;
 if(imgs)vh+=`<section class="v8-mod"><p class="ps-k">The screens</p>${shots(p,imgs)}<small class="v8-note">${imgs.length} screens · scroll sideways, tap to enlarge</small></section>`;
 else if(u.length)vh+=`<section class="v8-mod"><p class="ps-k">The screens</p>${u.map(s=>`<iframe class="v8-frame" src="${s}" loading="lazy" allowfullscreen></iframe>`).join('')}</section>`;
 if(!mh&&!vh)return;const wrap=x=>`<div class="v8-extra" style="--accent:${p.accent}">${x}</div>`;
 const nx=$('.v7-next',art),gl=$('.v7-glance',art),st=$('.v7-story',art);
 if(vh){(gl?gl.insertAdjacentHTML('afterend',wrap(vh)):nx?nx.insertAdjacentHTML('beforebegin',wrap(vh)):art.insertAdjacentHTML('beforeend',wrap(vh)))}
 if(mh){(st?st.insertAdjacentHTML('afterend',wrap(mh)):nx?nx.insertAdjacentHTML('beforebegin',wrap(mh)):art.insertAdjacentHTML('beforeend',wrap(mh)))}
 initStrips($$('.v8-shots',art));drift($$('.v8-shots',art))}
/* gentle auto-scroll of screen strips until the visitor touches them */
function initStrips(els){els.forEach(el=>{const cnt=el.parentNode.querySelector('.v8-cnt'),n=el.children.length;const upd=()=>{const f=el.firstElementChild;if(!f)return;const i=Math.min(n,Math.round(el.scrollLeft/(f.offsetWidth+18))+1);if(cnt)cnt.textContent=i+' / '+n};el.addEventListener('scroll',upd,{passive:true});upd()})}
document.addEventListener('click',e=>{const b=e.target.closest('.v8-nav');if(!b)return;const el=b.parentNode.querySelector('.v8-shots');el.dataset.stop=1;el.scrollBy({left:(b.classList.contains('nx')?1:-1)*el.clientWidth*.8,behavior:'smooth'})});
function drift(els){if(reduce)return;els.forEach(el=>{let on=false,stop=false,dir=1;['pointerdown','wheel','touchstart','keydown'].forEach(ev=>el.addEventListener(ev,()=>stop=true,{passive:true}));
 new IntersectionObserver(es=>on=es[0].isIntersecting).observe(el);
 (function tick(){if(on&&!stop&&!el.dataset.stop){const m=el.scrollWidth-el.clientWidth;if(m>0){el.scrollLeft+=.6*dir;if(el.scrollLeft>=m-1)dir=-1;else if(el.scrollLeft<=0)dir=1}}requestAnimationFrame(tick)})()})}
if(cc)new MutationObserver(()=>{addCase();if(!reduce)rv(cc)}).observe(cc,{childList:true});
function embeds(p){const f=(window.FIGMA_FRAMES||{})[p.id];if(!window.FIGMA_EMBED||!f)return[];return[].concat(f.nodes||f.node).map(n=>`https://embed.figma.com/design/${f.fileKey}/Portfolio?node-id=${String(n).replace(':','-')}&embed-host=share`)}
function embed(p){return embeds(p)[0]||''}
function media(src){if(/youtu\.?be/.test(src)){const m=src.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);return m?`<iframe class="ps-frame" src="https://www.youtube.com/embed/${m[1]}" allowfullscreen></iframe>`:''}
 if(/vimeo/.test(src)){const m=src.match(/(\d{6,})/);return m?`<iframe class="ps-frame" src="https://player.vimeo.com/video/${m[1]}" allowfullscreen></iframe>`:''}
 return `<video class="ps-vid" src="${esc(src)}" controls playsinline></video>`}
function slides(p){const id=p.id,b=`assets/projects/${id}/`,L=(window.PROJECT_LINKS||{})[id]||{},a=[];let n=0;
 const sl=(k,h,t)=>a.push({t:t||k,h:h.replace(/data-st/g,()=>`data-st style="--i:${n++}"`)}),R=()=>{n=0};
 R();sl('cover',`<div class="ps-in ps-cover"><img data-st src="${p.cover}" alt=""><div><p class="ps-k" data-st>${esc(p.category)}</p><h2 class="ps-h" data-st>${esc(p.name)}</h2><p class="ps-p" data-st>${esc(p.desc)}</p><p class="ps-k ps-role" data-st>${esc(p.role||'')}</p></div></div>`,'Cover');
 const g=p.glance;if(g){R();sl('o',`<div class="ps-in"><p class="ps-k" data-st>The idea</p><h2 class="ps-h" data-st>${esc(g.overview||p.desc)}</h2><div class="ps-3" style="margin-top:26px">${g.problem?`<div class="ps-card" data-st><h3>Problem</h3><p>${esc(g.problem)}</p></div>`:''}${g.result?`<div class="ps-card" data-st><h3>Where we got</h3><p>${esc(g.result)}</p></div>`:''}</div></div>`,'Idea')}
 if(p.challenge||p.insight||p.solution){R();sl('c',`<div class="ps-in"><p class="ps-k" data-st>The thinking</p><h2 class="ps-h" data-st>From problem to solution.</h2><div class="ps-3">${[['Challenge',p.challenge],['Insight',p.insight],['Solution',p.solution]].filter(x=>x[1]).map(x=>`<div class="ps-card" data-st><h3>${x[0]}</h3><p>${esc(x[1])}</p></div>`).join('')}</div></div>`,'Thinking')}
 if(p.flow&&p.flow.length){R();sl('f',`<div class="ps-in"><p class="ps-k" data-st>User flow</p><h2 class="ps-h" data-st>How people move through it.</h2><div class="ps-flow" data-st>${p.flow.map((x,i)=>(i?'<i class="ps-arrow"></i>':'')+`<span class="ps-node">${esc(x)}</span>`).join('')}</div></div>`,'Flow')}
 if(p.persona){const q=p.persona,e=p.empathy;R();sl('u',`<div class="ps-in"><p class="ps-k" data-st>The user</p><h2 class="ps-h" data-st>${esc(q.name)}, ${esc(q.age)}.</h2><p class="ps-p" data-st>${esc(q.bio)}</p><div class="ps-3" style="margin-top:26px"><div class="ps-card" data-st><h3>Goals</h3>${li(q.goals)}</div><div class="ps-card" data-st><h3>Pain points</h3>${li(q.pains)}</div>${e?`<div class="ps-card" data-st><h3>Feels</h3>${li(e.feels)}</div>`:''}</div></div>`,'User')}
 if(p.process&&p.process.length&&typeof p.process[0]==='string'){R();sl('r',`<div class="ps-in"><p class="ps-k" data-st>The research</p><div class="ps-shots" data-st>${p.process.map(x=>`<img src="${esc(x)}" alt="">`).join('')}</div></div>`,'Research')}
 R();sl('i',`<div class="ps-in"><p class="ps-k" data-st>Brand &amp; colour</p><h2 class="ps-h" data-st>The identity.</h2><div class="ps-id"><img data-st src="${b}logo.svg" alt="${esc(p.name)} logo"><img data-st src="${b}palette.svg" alt="Colour palette"></div></div>`,'Identity');
 const em=embeds(p),sh=(p.screens||p.full||[]).concat(p.gallery||[]);
 if(em.length||sh.length){R();sl('s',`<div class="ps-in"><p class="ps-k" data-st>The screens</p>${sh.length?`<div class="ps-shots" data-st>${sh.map(x=>`<img src="${esc(x)}" alt="">`).join('')}</div>`:em.map(u=>`<iframe class="ps-frame" data-st src="${u}" allowfullscreen loading="lazy"></iframe>`).join('')}</div>`,'Screens')}
 if(p.video){R();sl('v',`<div class="ps-in"><p class="ps-k" data-st>Prototype</p><div data-st>${media(p.video)}</div></div>`,'Prototype')}
 const ln=Object.entries(L).filter(e=>e[1]).map(([k,v],i)=>`<a ${i?'class="o"':''} href="${esc(v)}" target="_blank" rel="noopener">${k==='live'?'Open project':k==='behance'?'View on Behance':k==='figma'?'View in Figma':'Prototype'} ↗</a>`).join('');
 R();sl('e',`<div class="ps-in"><p class="ps-k" data-st>Thank you</p><h2 class="ps-h" data-st>Want to see more?</h2><div class="ps-links" data-st>${ln}<a class="o" href="#projects" data-close>All projects</a></div></div>`,'End');
 return a}
let pr=null,idx=0,sd=[];
function show(i){idx=Math.max(0,Math.min(sd.length-1,i));$$('.ps-s',pr).forEach((s,j)=>s.classList.toggle('on',j===idx));$$('.ps-dot',pr).forEach((d,j)=>d.classList.toggle('on',j===idx));$('.ps-bar',pr).style.width=((idx+1)/sd.length*100)+'%';$('.ps-cnt',pr).textContent=String(idx+1).padStart(2,'0')+' / '+String(sd.length).padStart(2,'0')+' · '+sd[idx].t.toUpperCase()}
function closeP(){if(!pr)return;pr.classList.remove('open');pr.querySelectorAll('video').forEach(v=>v.pause());if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});document.removeEventListener('keydown',key)}
function key(e){if(e.key==='Escape')closeP();else if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){e.preventDefault();show(idx+1)}else if(e.key==='ArrowLeft'||e.key==='PageUp')show(idx-1)}
function present(p){if(!p)return;sd=slides(p);if(!pr){pr=document.createElement('div');pr.className='pres';pr.setAttribute('role','dialog');pr.setAttribute('aria-label','Project presentation');document.body.appendChild(pr)}
 pr.style.setProperty('--a',p.accent);pr.style.setProperty('--g',p.glow);
 pr.innerHTML=`<i class="ps-bar"></i><div class="ps-top"><span class="ps-cnt"></span><div><button class="ps-btn" data-fs>⛶ Fullscreen</button><button class="ps-btn" data-x>Close ✕</button></div></div>${sd.map(s=>`<section class="ps-s">${s.h}</section>`).join('')}<div class="ps-bot"><button class="ps-btn" data-p>← Prev</button><div>${sd.map((s,i)=>`<button class="ps-dot" data-i="${i}" aria-label="Slide ${i+1}"></button>`).join('')}</div><button class="ps-btn" data-n>Next →</button></div>`;
 pr.onclick=e=>{const t=e.target.closest('button,a');if(!t)return;if(t.dataset.x!==undefined||t.dataset.close!==undefined)closeP();else if(t.dataset.p!==undefined)show(idx-1);else if(t.dataset.n!==undefined)show(idx+1);else if(t.dataset.i)show(+t.dataset.i);else if(t.dataset.fs!==undefined){(document.fullscreenElement?document.exitFullscreen():pr.requestFullscreen&&pr.requestFullscreen()).catch&&0}};
 let sx=0;pr.ontouchstart=e=>sx=e.touches[0].clientX;pr.ontouchend=e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60)show(idx+(d<0?1:-1))};
 pr.classList.add('open');show(0);document.addEventListener('keydown',key)}
document.addEventListener('click',e=>{const im=e.target.closest('.v8-sc img');if(!im)return;const list=$$('img',im.closest('.v8-shots')).map(x=>x.src);let i=list.indexOf(im.src);
 const o=document.createElement('div');o.className='v8-lb';o.innerHTML=`<button class="x" aria-label="Close">✕</button><button class="pv" aria-label="Previous">‹</button><button class="nx" aria-label="Next">›</button><div class="v8-lbs"><img alt=""></div><span>${i+1} / ${list.length}</span>`;
 const show=n=>{i=(n+list.length)%list.length;o.querySelector('img').src=list[i];o.querySelector('span').textContent=(i+1)+' / '+list.length;o.querySelector('.v8-lbs').scrollTop=0};
 const close=()=>{o.remove();document.removeEventListener('keydown',k)};const k=ev=>{if(ev.key==='Escape')close();else if(ev.key==='ArrowRight')show(i+1);else if(ev.key==='ArrowLeft')show(i-1)};
 o.addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t){if(ev.target===o||ev.target.classList.contains('v8-lbs'))close();return}if(t.classList.contains('x'))close();else show(i+(t.classList.contains('nx')?1:-1))});
 let sx=0;o.addEventListener('touchstart',ev=>sx=ev.touches[0].clientX,{passive:true});o.addEventListener('touchend',ev=>{const d=ev.changedTouches[0].clientX-sx;if(Math.abs(d)>70)show(i+(d<0?1:-1))});
 document.addEventListener('keydown',k);document.body.appendChild(o);show(i)});
window.presentProject=present;
})();
