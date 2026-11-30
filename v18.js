/* V18: home polish. Uses only real data from `site` and `projects`. */
(function(){
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 const S=typeof site!=='undefined'?site:{},P=typeof projects!=='undefined'?projects:[];

 /* 1. readable name: ISLAM MOGHAZY (two words) */
 const t=$('.m-title .ml span');
 if(t){t.textContent='ISLAM MOGHAZY';dispatchEvent(new Event('resize'));setTimeout(()=>dispatchEvent(new Event('resize')),1200)}

 /* 2. hero: second CTA */
 const acts=$('.hero-actions');
 if(acts){
  const mail=S.email?'mailto:'+S.email:'#contact';
  acts.insertAdjacentHTML('beforeend',`<a class="v18-ghost" href="${esc(mail)}">Contact me <span>↗</span></a>${S.cv?`<a class="v18-ghost" href="${esc(S.cv)}" download>Download CV <span>↓</span></a>`:''}`);
 }

 /* 3. trust strip after the hero */
 const hero=$('.hero');
 if(hero&&P.length){
  const apps=P.filter(p=>p.kind==='App').length,webs=P.filter(p=>p.kind==='Website').length;
  const yrs=/(\d+)/.exec(S.experience||'');
  const stats=[[P.length,'','Case studies'],[apps,'','Mobile apps'],[webs,'','Websites']];
  if(yrs)stats.push([+yrs[1],'+','Years of experience']);
  const tools=['Figma','Miro','Notion','Webflow','Penpot','Jira'];
  hero.insertAdjacentHTML('afterend',`<section class="v18-proof" aria-label="At a glance"><div class="v18-proof-grid">${stats.map(s=>`<div class="v18-stat"><b data-n="${s[0]}" data-suf="${s[1]}">0</b><span>${s[2]}</span></div>`).join('')}</div><div class="v18-tools"><em>Daily tools</em>${tools.map(x=>`<span>${x}</span>`).join('')}</div></section>`);
  const run=el=>{const n=+el.dataset.n,suf=el.dataset.suf;if(calm){el.innerHTML=n+(suf?`<i>${suf}</i>`:'');return}let st=null;const d=1100;(function f(ts){st=st||ts;const k=Math.min(1,(ts-st)/d),e=1-Math.pow(1-k,3);el.innerHTML=Math.round(n*e)+(suf?`<i>${suf}</i>`:'');if(k<1)requestAnimationFrame(f)})(performance.now())};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){run(e.target);io.unobserve(e.target)}}),{threshold:.6});
  $$('.v18-stat b').forEach(b=>io.observe(b));
 }

 /* 4. project cards: problem -> result on hover + light spotlight */
 const decorate=()=>$$('.project-card').forEach(c=>{
  if(c.dataset.v18)return;c.dataset.v18=1;
  const p=P.find(x=>x.id===c.dataset.id),g=p&&p.glance;
  const info=c.querySelector('.project-info>div:first-child');
  if(g&&info&&(g.problem||g.result))info.insertAdjacentHTML('beforeend',`<div class="v18-pr"><div>${g.problem?`<p><b>Problem</b>${esc(g.problem)}</p>`:''}${g.result?`<p><b>Result</b>${esc(g.result)}</p>`:''}</div></div>`);
  if(fine&&!calm)c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')});
 });
 decorate();setTimeout(decorate,1500);

 /* 5. find-me panel: real links only (was generic tool home pages) */
 const lab=$('.orbit-label');if(lab)lab.textContent='FIND ME';
 const head=$('.orbit-panel-head span');if(head)head.textContent='FIND ME';
 const ol=$('.orbit-links');
 if(ol){
  const L=[];(S.socials||[]).forEach(s=>L.push([s.label,s.url]));
  if(S.linkedin)L.push(['LinkedIn',S.linkedin]);if(S.behance)L.push(['Behance',S.behance]);
  if(S.whatsapp)L.push(['WhatsApp','https://wa.me/'+S.whatsapp]);if(S.email)L.push(['Email','mailto:'+S.email]);
  if(L.length){ol.innerHTML=L.map(l=>`<a href="${esc(l[1])}" target="_blank" rel="noopener"><i>${esc(l[0].slice(0,2))}</i><b>${esc(l[0])}</b></a>`).join('');const pp=$('.orbit-panel>p');if(pp)pp.textContent='Where to find me'}
 }

 /* 6. magnetic buttons */
 if(fine&&!calm)$$('.gold-btn,.v18-ghost,.nav-cta,.theme-toggle,.orbit-trigger').forEach(b=>{
  b.dataset.mag=1;
  b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)*.22,y=(e.clientY-r.top-r.height/2)*.3;b.style.transform=`translate(${x}px,${y}px)`});
  b.addEventListener('pointerleave',()=>{b.style.transform=''});
 });
})();
