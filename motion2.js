/* Icons, social row, project links, Uxperia logo fix */
(function(){
const P={
linkedin:'<rect x="2.5" y="2.5" width="19" height="19" rx="4.5"/><circle cx="8" cy="8.2" r="1.2" fill="currentColor" stroke="none"/><path d="M6.9 10.8h2.2V17H6.9zM11 10.8h2.1v.9c.5-.7 1.2-1.1 2.2-1.1 1.9 0 2.7 1.2 2.7 3.2V17h-2.2v-2.8c0-1-.3-1.6-1.2-1.6-.9 0-1.4.6-1.4 1.6V17H11z" fill="currentColor" stroke="none"/>',
behance:'<rect x="2.5" y="2.5" width="19" height="19" rx="4.5"/><text x="12" y="15.6" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor" stroke="none" font-family="Arial,sans-serif">Bē</text>',
instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/>',
figma:'<path d="M9 3h3v6H9a3 3 0 010-6zM12 3h3a3 3 0 010 6h-3zM9 9h3v6H9a3 3 0 010-6zM9 15h3v3a3 3 0 11-3-3z"/><circle cx="15" cy="12" r="3"/>',
dribbble:'<circle cx="12" cy="12" r="9"/><path d="M5.5 6.5c5 1.5 9 5 11.5 12M3.2 11c5 .3 9.5-.6 13.3-4.8M9 3.3c3.4 3.4 5.4 8 6.2 13"/>',
whatsapp:'<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z"/>',
email:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>'};
const svg=k=>P[k]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]}</svg>`:'';
const S=window.SOCIAL||{},sx=typeof site!=='undefined'?site:{},wa=S.whatsapp||sx.whatsapp,em=S.email||sx.email;
const url={linkedin:S.linkedin||sx.linkedin,behance:S.behance||sx.behance,instagram:S.instagram,figma:S.figma,dribbble:S.dribbble,whatsapp:wa?'https://wa.me/'+String(wa).replace(/\D/g,''):'',email:em?'mailto:'+em:''};
const names={linkedin:'LinkedIn',behance:'Behance',instagram:'Instagram',figma:'Figma',dribbble:'Dribbble',whatsapp:'WhatsApp',email:'Email'};
const social=()=>{const d=document.createElement('div');d.className='m-social';d.innerHTML=Object.keys(names).map(k=>url[k]?`<a href="${url[k]}" target="_blank" rel="noopener" aria-label="${names[k]}" title="${names[k]}">${svg(k)}</a>`:`<a class="off" aria-disabled="true" title="${names[k]}: add the link in project-links.js">${svg(k)}</a>`).join('');return d};
const row=document.querySelector('.contact-cta .cta-row');if(row)row.after(social());
const ft=document.querySelector('footer');if(ft)ft.appendChild(social());
/* Uxperia: use the clean X mark (no wordmark) behind the hero */
const mk=document.querySelector('#coVisual img.mark');if(mk)mk.src='assets/logo-mark.png';
/* project links: Open project / Figma / Behance / Prototype */
const PL=window.PROJECT_LINKS||{};
function decorate(p){const host=document.querySelector('.cs-hero-l');if(!host||!p)return;const L=PL[p.id]||{},it=[];
 if(L.live)it.push(['live','Open project',L.live]);if(L.figma)it.push(['figma','View in Figma',L.figma]);if(L.behance)it.push(['behance','Behance case study',L.behance]);if(L.prototype)it.push(['prototype','Try the prototype',L.prototype]);
 (p.links||[]).forEach(l=>it.push(['link',l.label,l.url]));
 const old=host.querySelector('.cs-links');if(old)old.remove();if(!it.length)return;
 const d=document.createElement('div');d.className='cs-links';
 d.innerHTML=it.map((x,i)=>`<a class="m-btn${i?'':' pri'}" href="${x[2]}" target="_blank" rel="noopener">${svg(x[0])}<span>${x[1]}</span><b>↗</b></a>`).join('');host.appendChild(d)}
if(typeof openCase==='function'){if(document.getElementById('caseModal').classList.contains('open')&&typeof csCur==='number')decorate(projects[csCur]);const o=openCase;window.openCase=function(p){const r=o.apply(this,arguments);decorate(p);return r}}
})();
