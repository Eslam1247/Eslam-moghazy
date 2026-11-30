/* V17: adds hero fix helper + IA / user flow / research plan to every case study. Runs after v7/v8. */
(function(){
 const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const S=()=>window.PROJECT_STRUCT||{};
 const pad=n=>String(n).padStart(2,'0');
 function ia(d){
  return `<section class="v17-sec v17-ia" id="ia"><header><div><span class="v17-tag">Structure</span><h2>Information architecture</h2></div><p>How the product is organised, taken from the final screens: what lives where, and what people can reach from each area.</p></header>
  <div class="v17-ia-root"><b>${esc(d.root)}</b>${d.note?`<small>${esc(d.note)}</small>`:''}</div>
  <div class="v17-ia-grid">${d.branches.map((b,i)=>`<div class="v17-ia-b"><h3><i>${pad(i+1)}</i>${esc(b.t)}</h3><ul>${b.c.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>`}
 function flow(p,d,web){
  const sc=p.screens||[];
  return `<section class="v17-sec v17-flow${web?' is-web':''}" id="user-flow"><header><div><span class="v17-tag">Journey</span><h2>User flow</h2></div><p>The main paths through the product, step by step. Tap a screen to open it full size.</p></header>
  ${d.map(l=>`<div class="v17-lane"><h3>${esc(l.t)}</h3><div class="v17-steps">${l.steps.map((st,i)=>{const src=sc[st.s-1];return src?`<figure class="v17-step"><div class="v17-fr"><span class="v17-shot"><img src="${src}" alt="${esc(st.l)}" loading="lazy" data-zoom></span><i class="v17-arr">→</i></div><b><em>${pad(i+1)}</em><br>${esc(st.l)}</b></figure>`:''}).join('')}</div></div>`).join('')}</section>`}
 function research(d){
  const col=(t,a)=>a&&a.length?`<div><h3>${t}</h3><ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:'';
  const rv=d.reviews&&d.reviews.length?`<section class="v17-sec" id="reviews"><header><div><span class="v17-tag">Voices</span><h2>What users said</h2></div><p>Real feedback collected during the project.</p></header><div class="v17-rev">${d.reviews.map(r=>`<blockquote>${esc(r.q)}<cite>${esc(r.who||'')}${r.src?' · '+esc(r.src):''}</cite></blockquote>`).join('')}</div></section>`:'';
  return `<section class="v17-sec" id="research-plan"><header><div><span class="v17-tag">Research</span><h2>Research plan</h2></div><p>What I wanted to learn, what I assumed, and how I would check it.</p></header><div class="v17-rs">${col('Questions',d.q)}${col('Hypotheses to validate',d.h)}${col('Methods',d.m)}</div><p class="v17-note">These are hypotheses, not findings. They get replaced by real results once the research is done.</p></section>${rv}`}
 function inject(p){
  const d=S()[p.id]; const root=document.querySelector('#caseContent .v7-case'); if(!root)return;
  const web=p.screenType==='web';
  const hero=root.querySelector('.v7-hero'); if(hero&&web)hero.classList.add('is-web');
  if(!d||root.querySelector('.v17-sec'))return;
  const html=(d.ia?ia(d.ia):'')+(d.flow?flow(p,d.flow,web):'')+(d.q||d.h||d.m?research(d):'');
  const anchor=root.querySelector('.v7-fullhead'); if(anchor)anchor.insertAdjacentHTML('beforebegin',html);else root.insertAdjacentHTML('beforeend',html);
 }
 const _o=openCase;
 openCase=function(p,ev,h){_o(p,ev,h);try{inject(p)}catch(e){console.error(e)}};
})();
