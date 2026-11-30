/* V7: project page redesign + home showcase + new sections. Loads after all other scripts. */
(function(){
const esc=s=>String(s||'').replace(/</g,'&lt;');
const pad=n=>String(n+1).padStart(2,'0');
const ICON={instagram:'Instagram',facebook:'Facebook',youtube:'YouTube',behance:'Behance',linkedin:'LinkedIn',figma:'Figma',tiktok:'TikTok',link:'Link'};
/* Optional per-project fields: refs:[{type:'instagram',url:'https://...'}], research:{text,images:[]}, challengeImages:[], solutionImages:[], more:[{title,html}] */
function refs(p){const l=(p.refs||[]).concat(window.PROJECT_LINKS&&PROJECT_LINKS[p.id]?Object.entries(PROJECT_LINKS[p.id]).filter(e=>e[1]).map(e=>({type:e[0]==='live'?'link':e[0],url:e[1],label:e[0]==='live'?'Live project':null})):[]);
 return l.length?`<div class="v7-refs"><span>See it elsewhere</span>${l.map(r=>`<a href="${r.url}" target="_blank" rel="noopener">${r.label||ICON[r.type]||'Link'}</a>`).join('')}</div>`:''}
function embed(u){let m=/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/.exec(u||'');if(m)return 'https://www.youtube-nocookie.com/embed/'+m[1];m=/vimeo\.com\/(\d+)/.exec(u||'');return m?'https://player.vimeo.com/video/'+m[1]:''}
function hero(p){const s=(p.heroImages&&p.heroImages.length?p.heroImages:(p.gallery||[])).slice(0,2);const side=(x,i)=>x?`<figure class="v7-side s${i}"><img src="${x}" alt="" loading="lazy" data-zoom></figure>`:'';
 return `<div class="v7-hero${s.length?'':' solo'}">${side(s[0],0)}<div class="v7-stage">${stage(p)}</div>${side(s[1],1)}</div>`}
function stage(p){
 const em=embed(p.video);if(em)return `<iframe class="v7-vid" src="${em}" title="${esc(p.name)} film" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
 if(p.video)return `<video class="v7-vid" src="${p.video}" ${p.poster?`poster="${p.poster}"`:''} controls playsinline preload="metadata"></video>`;
 if(p.heroCover||p.cover)return `<img class="v7-vid" src="${p.heroCover||p.cover}" alt="${esc(p.name)}">`;
 return `<div class="v7-stage-art" style="--casebg:${p.screen}">${p.visual?visual(p,true):''}<div class="v7-soon"><span>▶</span><b>Project film coming soon</b></div></div>`}
function imgs(a,c){return a&&a.length?`<figure class="v7-imgs n${a.length}">${a.map(s=>`<img src="${s}" alt="" loading="lazy" data-zoom>`).join('')}${c?`<figcaption>${esc(c)}</figcaption>`:''}</figure>`:''}
const first=s=>{s=String(s||'').trim();const m=/^.+?[.!?](\s|$)/.exec(s);return m?m[0].trim():s};
function nums(p){return p.stats&&p.stats.length?`<section class="v7-nums"><h2>In numbers</h2><div>${p.stats.map(i=>`<div><b>${esc(i.n)}</b><span>${esc(i.l)}</span></div>`).join('')}</div></section>`:''}
function full(p){return p.full&&p.full.length?`<section class="v7-full"><h2>The full project</h2>${p.full.map(s=>`<figure><img src="${s}" alt="${esc(p.name)} design" loading="lazy" data-zoom></figure>`).join('')}</section>`:''}
function glance(p){const g=p.glance||{};const it=[['Overview',g.overview||p.desc],['The problem',g.problem||first(p.challenge)],['The result',g.result||g.goal||first(p.solution)]].filter(x=>x[1]);
 return it.length?`<section class="v7-glance" aria-label="Project at a glance">${it.map((x,i)=>`<div><span>${x[0]}</span><p>${esc(x[1])}</p></div>`).join('')}</section>`:''}
function story(p){
 const rows=[];
 rows.push(['The idea','What it is and what happened',`<p>${esc(p.desc)}</p>`,[]]);
 if(p.research||p.insight)rows.push(['Research','What I found',`<p>${esc((p.research&&p.research.text)||p.insight)}</p>${p.research?'':(/concept/i.test(p.status||'')?'<p class="v7-note">A design hypothesis. To be validated with research and usability testing.</p>':'')}`,(p.research&&p.research.images)||[]]);
 if(p.challenge||p.problems)rows.push(['The problems','What was going wrong',`${p.challenge?`<p>${esc(p.challenge)}</p>`:''}${p.problems?`<ul class="v7-list">${p.problems.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}`,p.challengeImages||[]]);
 if(p.solution){const f=(p.flow||[]).map((s,i)=>`<li><i>${i+1}</i>${esc(s)}</li>`).join('');rows.push(['The solution','What I designed',`<p>${esc(p.solution)}</p>${f?`<ol class="v7-flow">${f}</ol>`:''}`,p.solutionImages||[]])}
 (p.sections||[]).forEach(s=>rows.push([s.label||'Detail',s.title||'',s.text?`<p>${esc(s.text)}</p>`:'',s.image?[s.image]:(s.images||[]),s.caption]));
 if(p.myRole)rows.push(['My role','What I did',`<p>${esc(p.myRole)}</p>`,[]]);
 if(p.decision)rows.push(['Decision','The call that shaped it',`<p>${esc(p.decision)}</p>`,[]]);
 if(p.outcome)rows.push(['Outcome','What happened',`<p>${esc(p.outcome)}</p>`,[]]);
 return rows.map((r,i)=>`<section class="v7-row${r[3].length?' has-img':''}"><div class="v7-k"><span>${r[0]}</span></div><div class="v7-c"><div class="v7-t"><h2>${r[1]}</h2>${r[2]}</div>${imgs(r[3],r[4])}</div></section>`).join('')}
function more(p){
 const items=[];
 const blocks=[...(p.blocks||[]),...(p.visual?defaultBlocks(p):[])];
 if(blocks.length)items.push(['Visual system & flow',`<div class="cs-blocks">${blocks.map(b=>blk(b,p)).join('')}</div>`]);
 (p.more||[]).forEach(m=>items.push([m.title,m.html||`<div class="v7-ref${m.image?' has':''}">${m.image?`<img src="${m.image}" alt="" loading="lazy" data-zoom>`:''}<div>${m.text?`<p>${esc(m.text)}</p>`:''}${m.caption?`<small>${esc(m.caption)}</small>`:''}</div></div>`]));
 const meta=[['Type',p.type],['Role',p.role],['Duration',p.duration],['Tools',p.tools],['Status',p.status],['Result',p.result]].filter(r=>r[1]);
 items.push(['Project details',`<dl class="v7-dl">${meta.map(r=>`<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>`]);
 return `<section class="v7-more"><h2>More details</h2><p>Press + to open a part with its image and notes.</p>${items.map((i,k)=>`<div class="v7-acc"><button type="button" aria-expanded="false" aria-controls="v7a${k}">${i[0]}<i>+</i></button><div class="v7-acc-p" id="v7a${k}"><div><div class="v7-acc-in">${i[1]}</div></div></div></div>`).join('')}</section>`}
function render(p){
 const n=projects.length,nx=projects[(csCur+1)%n];
 const chips=[p.kind,p.role,(/concept/i.test(p.status||'')?'':p.duration),p.status].filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('');
 caseContent.innerHTML=`<article class="v7-case" style="--cg:${p.glow};--ca:${p.accent}"><header class="v7-head"><div class="v7-head-l"><p class="v7-cat">${esc(p.category)}</p><h1>${esc(p.name)}</h1></div><div class="v7-head-r"><p class="v7-lede">${esc(p.desc)}</p><ul class="v7-chips">${chips}</ul></div></header>${hero(p)}${refs(p)}${glance(p)}<div class="v7-fullhead"><h2>The full story</h2><p>Details for anyone who wants to go deeper.</p></div><div class="v7-story">${story(p)}</div>${nums(p)}${full(p)}${p.gallery&&p.gallery.length?`<section class="v7-shots"><h2>The screens</h2><div class="v7-strip">${p.gallery.map((g,i)=>`<img src="${g}" alt="${esc(p.name)} screen ${i+1}" loading="lazy" data-zoom>`).join('')}</div></section>`:''}${more(p)}<button class="v7-next"><span>Next project</span><b>${esc(nx.name)}</b><i>→</i></button></article>`;
 caseContent.querySelector('.v7-next').addEventListener('click',()=>openCase(nx));
 caseContent.querySelectorAll('.v7-acc button').forEach(b=>b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.parentElement.classList.toggle('open',o)}));
}
const _open=openCase;
openCase=function(p,ev,h){_open(p,ev,h);render(p);caseModal.querySelectorAll('.m-step,.m-bubble').forEach(x=>x.remove());const sh=caseModal.querySelector('.cs-shell');sh.scrollTop=0};

/* Home: flat horizontal showcase with real video on each card */
(function(){
 document.querySelectorAll('.m3d,.m3d-bar').forEach(x=>x.remove());
 const vt=document.querySelector('.view-toggle');if(vt)vt.remove();
 const sb=document.querySelector('.sc-bar');if(sb)sb.remove();
 grid.classList.remove('showcase');grid.classList.add('v7-rail');
 grid.querySelectorAll('.project-card').forEach(c=>c.classList.remove('is-active','enter-l','enter-r'));
 const p0=id=>projects.find(p=>p.id===id);
 grid.querySelectorAll('.project-card').forEach(c=>{const p=p0(c.dataset.id);if(!p||!p.video||embed(p.video))return;const box=c.querySelector('.project-visual');if(box&&!box.querySelector('.v7-card-vid'))box.insertAdjacentHTML('afterbegin',`<video class="v7-card-vid" src="${p.video}" ${p.poster?`poster="${p.poster}"`:''} muted loop playsinline autoplay></video>`)});
 const nav=document.createElement('div');nav.className='v7-rail-nav';nav.innerHTML='<button aria-label="Previous">←</button><span class="v7-rail-bar"><i></i></span><button aria-label="Next">→</button>';grid.after(nav);
 const step=()=>(grid.querySelector('.project-card')||{offsetWidth:400}).offsetWidth+24;
 nav.children[0].onclick=()=>grid.scrollBy({left:-step(),behavior:'smooth'});nav.children[2].onclick=()=>grid.scrollBy({left:step(),behavior:'smooth'});
 const bar=nav.querySelector('i');grid.addEventListener('scroll',()=>{const m=grid.scrollWidth-grid.clientWidth;bar.style.width=(20+(m>0?grid.scrollLeft/m*80:80))+'%'},{passive:true});
})();

/* Home: new sections built only from real copy */
(function(){
 const proc=document.getElementById('process');if(!proc)return;
 const s=document.createElement('section');s.className='v7-skills section';s.id='skills';
 s.innerHTML=`<span class="eyebrow">WHAT I DO</span><h2>One thread, from the first question to the final screen.</h2><div class="v7-skill-grid"><article><h3>UX research</h3><p>Interviews, synthesis and usability testing to find what people actually need.</p></article><article><h3>Product thinking</h3><p>Framing the problem, choosing what to build, and removing what is not needed.</p></article><article><h3>Interface design</h3><p>Clear hierarchy, systems and flows for apps, websites and dashboards.</p></article></div>`;
 proc.before(s);
 const w=document.createElement('section');w.className='v7-work-stat section';
 w.innerHTML=`<div><b>${projects.length}</b><span>case studies inside</span></div><div><b>3</b><span>disciplines: research, UX, UI</span></div><a class="gold-btn" href="#projects">Open the work <span>↘</span></a>`;
 const pr=document.getElementById('projects');pr.before(w);
})();

/* Contact: replace falling chips with a small brief builder */
(function(){
 const cta=document.getElementById('contact');if(!cta)return;
 cta.querySelectorAll('.m-phys,.m-name,.m-glow').forEach(x=>x.remove());
 const mail=(typeof site!=='undefined'&&site.email)||'your.email@example.com';
 cta.className='v7-contact section';cta.id='contact';
 cta.innerHTML=`<div class="v7-ct-l"><h2>Have a product that needs a closer look?</h2><p>Tell me what you are working on. I will reply with how I would approach it.</p></div><form class="v7-brief" novalidate><fieldset><legend>What do you need?</legend><div class="v7-opts">${['User research','UX review','Interface design','Product thinking','Not sure yet'].map(t=>`<button type="button" aria-pressed="false">${t}</button>`).join('')}</div></fieldset><label>In one line, what are you building?<textarea rows="2" placeholder="A savings app for students…"></textarea></label><button type="submit" class="gold-btn">Send this brief <span>↗</span></button><small>Opens your email app with the brief filled in.</small></form>`;
 const f=cta.querySelector('form');
 f.querySelector('.v7-opts').addEventListener('click',e=>{const b=e.target.closest('button');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')});
 f.addEventListener('submit',e=>{e.preventDefault();const t=[...f.querySelectorAll('[aria-pressed=true]')].map(b=>b.textContent).join(', ')||'General enquiry';const m=f.querySelector('textarea').value.trim();location.href='mailto:'+mail+'?subject='+encodeURIComponent('Project enquiry: '+t)+'&body='+encodeURIComponent('Hi Islam,\n\nI need: '+t+'\n\nAbout the project: '+m+'\n')})
})();

/* Cursor: small dot + soft ring, with a short label over projects and images */
(function(){
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 document.documentElement.classList.add('v7-cur-on');
 const d=document.createElement('i'),r=document.createElement('b');d.className='v7-dot';r.className='v7-ring';document.body.append(r,d);
 let x=-100,y=-100,rx=x,ry=y;addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;d.style.transform=`translate(${x}px,${y}px)`;d.classList.add('on');r.classList.add('on')});
 document.addEventListener('mouseleave',()=>{d.classList.remove('on');r.classList.remove('on')});
 (function tick(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;r.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(tick)})();
 document.addEventListener('mouseover',e=>{const t=e.target.closest&&e.target.closest('.project-card,.v7-next,img[data-zoom],a,button,summary,[role=button],input,textarea');let lab='',k='';
  if(t){if(t.matches('.project-card'))lab='View';else if(t.matches('img[data-zoom]'))lab='Zoom';k=lab?'label':'link'}
  r.className='v7-ring on '+k;r.dataset.l=lab})
})();

/* Socials: rebuild the two messy rows as one clean row of labelled pills */
(function(){
 const old=document.querySelector('.m-social');if(!old)return;
 const items=[...old.querySelectorAll('a')].map(a=>{let l=(a.getAttribute('aria-label')||a.getAttribute('title')||a.textContent.trim()).split(/[:\-–—]/)[0].trim();if(!l){try{l=new URL(a.href).hostname.replace(/^www\./,'').split('.')[0]}catch(e){l='Link'}}l=l.replace(/^./,c=>c.toUpperCase());return {l,h:a.getAttribute('href')||'#',ext:/^(https?:|mailto:|tel:)/.test(a.getAttribute('href')||'')}}).filter(i=>i.ext||/^mailto:/.test(i.h));
 if(!items.length)return;
 const w=document.createElement('div');w.className='v7-socials';
 w.innerHTML=items.map(i=>`<a href="${i.h}" ${i.ext?'target="_blank" rel="noopener"':''}>${i.l}<i>↗</i></a>`).join('');
 const fs=document.querySelector('.footer-socials');(fs||old).after(w);
})();

/* Mobile menu: full-screen overlay with every section */
(function(){
 const btn=document.getElementById('menuBtn');if(!btn)return;
 const links=[...document.querySelectorAll('.pill-nav a')].map(a=>({t:a.textContent.trim(),h:a.getAttribute('href')}));
 if(!links.length)return;
 const m=document.createElement('div');m.className='v7-menu';m.setAttribute('aria-hidden','true');
 m.innerHTML=`<nav>${links.map((l,i)=>`<a href="${l.h}" style="--i:${i}"><small>${String(i+1).padStart(2,'0')}</small>${l.t}</a>`).join('')}</nav><a class="gold-btn v7-menu-cta" href="#contact">Get in touch <span>↗</span></a>`;
 document.body.appendChild(m);
 const set=o=>{m.classList.toggle('open',o);m.setAttribute('aria-hidden',!o);btn.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''};
 btn.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();set(!m.classList.contains('open'))},true);
 m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
 matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)set(false)});
})();
})();
