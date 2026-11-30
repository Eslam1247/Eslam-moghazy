/* ===== Motion layer (shared). Reads colours from CSS vars, content from the site's own data ===== */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const NAME=(typeof site!=='undefined'&&site.company)||document.title.split(/[—-]/)[0].trim();
const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap';document.head.appendChild(f);
/* 1. italic serif accent letters */
function ital(el){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);let k=0;ns.forEach(n=>{if(n.parentElement.closest('em,.mo'))return;const fr=document.createDocumentFragment();[...n.nodeValue].forEach(c=>{if(/[oO]/.test(c)&&k++%3===1){const s=document.createElement('span');s.className='mo';s.textContent=c;fr.appendChild(s)}else fr.appendChild(document.createTextNode(c))});n.replaceWith(fr)})}
/* 2. splash wipe + fixed photo + giant name + laser */
const TAG=((typeof site!=='undefined'&&site.tag)||'.DESIGN').toUpperCase();
const root=document.documentElement;
if(!calm){
 const sp=document.createElement('div');sp.className='m-splash';
 for(let i=0;i<16;i++){const c=document.createElement('i');c.style.animationDelay=(.55+i*.05)+'s';sp.appendChild(c)}
 document.body.appendChild(sp);root.classList.add('m-ready');
 setTimeout(()=>root.classList.add('m-go'),1000);setTimeout(()=>sp.remove(),2400);
}else{root.classList.add('m-ready','m-go')}
const hero=$('.hero'),vis=$('#coVisual');
if(hero){
 hero.classList.add('m-hero');const old=hero.querySelector('h1');if(old)old.classList.add('sr');
 const t=document.createElement('div');t.className='m-title';t.setAttribute('aria-hidden','true');
 t.innerHTML=`<div class="ml"><span>${NAME.replace(/\s+/g,'').toUpperCase()}</span></div><div class="ml r"><span>${TAG.slice(0,-1)}<i class="mo">${TAG.slice(-1)}</i></span></div>`;hero.appendChild(t);
 const fit=()=>{const s=[...t.querySelectorAll('span')];s.forEach(x=>x.style.fontSize='100px');const w=s[0].offsetWidth||1,fs=Math.min(100*hero.clientWidth*.96/w,innerWidth*.125);s.forEach(x=>x.style.fontSize=fs+'px')};
 fit();addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
}
addEventListener('scroll',()=>{if(!vis)return;const p=scrollY/innerHeight,im=vis.querySelector('img');vis.style.opacity=p<.12?1:p<2.4?Math.max(.16,1-(p-.12)*.95):Math.max(0,.16*(1-(p-2.4)/.8));if(im)im.style.filter=`blur(${Math.min(5,p*5).toFixed(1)}px)`},{passive:true});
if(fine&&!calm){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('class','m-laser');
 const ln=document.createElementNS(ns,'line'),dot=document.createElementNS(ns,'circle');dot.setAttribute('r','3.5');svg.append(ln,dot);document.body.appendChild(svg);
 let tx=innerWidth*.5,ty=innerHeight*.5,x=tx,y=ty;
 addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY});
 (function tick(){x+=(tx-x)*.14;y+=(ty-y)*.14;ln.setAttribute('x1',18);ln.setAttribute('y1',64);ln.setAttribute('x2',x);ln.setAttribute('y2',y);dot.setAttribute('cx',x);dot.setAttribute('cy',y);svg.style.opacity=scrollY<innerHeight*.9?1:0;requestAnimationFrame(tick)})();
}
/* word-by-word scroll fill on the big statement */
$$('.about-h').forEach(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{const fr=document.createDocumentFragment();n.nodeValue.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p))fr.appendChild(document.createTextNode(p));else{const s=document.createElement('span');s.className='sw';s.textContent=p;fr.appendChild(s)}});n.replaceWith(fr)});
 if(calm)return;const sw=[...el.querySelectorAll('.sw')];
 const upd=()=>{const r=el.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.9-r.top)/(innerHeight*.55)));sw.forEach((s,i)=>{const k=Math.min(1,Math.max(0,p*sw.length*1.1-i));s.style.opacity=.2+.8*k})};
 addEventListener('scroll',upd,{passive:true});upd()});
$$('.about-h,.journey-co h2,.section-head h2,.contact-cta h2').forEach(ital);
/* 3. 3D curved carousel */
const sh=$('#projects .section-head');
if(sh&&typeof projects!=='undefined'&&projects.length>2){
 const st=document.createElement('div'),bar=document.createElement('div'),n=projects.length,pad=x=>String(x+1).padStart(2,'0');
 st.className='m3d';st.setAttribute('aria-label','Project carousel');bar.className='m3d-bar';
 bar.innerHTML='<button aria-label="Previous">←</button><b></b><button aria-label="Next">→</button>';
 const items=projects.map((p,i)=>{const d=document.createElement('div');d.className='m3d-item';d.innerHTML=p.cover?`<img src="${p.cover}" alt="${p.name}" draggable="false">`:`<div class="case-art" style="--casebg:${p.screen||''}">${typeof visual==='function'&&p.visual?visual(p):`<span style="font:700 90px var(--serif);color:${p.accent||'var(--accent)'}">${p.name.charAt(0)}</span>`}</div>`;st.appendChild(d);return d});
 sh.after(st);st.after(bar);let cur=0;
 function layout(){items.forEach((el,i)=>{let d=i-cur;if(d>n/2)d-=n;if(d<-n/2)d+=n;const a=Math.abs(d);el.classList.toggle('c',d===0);el.classList.toggle('side',a===1);
  el.style.transform=`translateX(${d*64}%) translateZ(${-a*260}px) rotateY(${-d*42}deg)`;el.style.opacity=a>1?0:1;el.style.pointerEvents=a>1?'none':'auto';el.style.zIndex=10-a});
  bar.querySelector('b').textContent=`${pad(cur)} / ${pad(n-1)} · ${projects[cur].name.toUpperCase()}`}
 const go=d=>{cur=(cur+d+n)%n;layout()};
 bar.firstChild.onclick=()=>go(-1);bar.lastChild.onclick=()=>go(1);
 let sx=null,moved=0;
 st.addEventListener('pointerdown',e=>{sx=e.clientX;moved=0;st.classList.add('drag')});
 addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;st.classList.remove('drag');if(Math.abs(dx)>50)go(dx<0?1:-1);else{const el=e.target.closest&&e.target.closest('.m3d-item');if(el&&st.contains(el)){const i=items.indexOf(el);if(i===cur&&typeof openCase==='function')openCase(projects[i],e);else if(i>-1){cur=i;layout()}}}});
 layout();
}
/* 4. contact: falling chips (tiny physics) + giant scrolling name */
const cta=$('.contact-cta');
if(cta){
 const glow=document.createElement('div');glow.className='m-glow';const nm=document.createElement('div');nm.className='m-name';
 const one=`<span>${NAME.toUpperCase()}</span><i>.</i>`.repeat(3);nm.innerHTML=`<div>${one}${one}</div>`;cta.append(glow,nm);
 const labels=['Research','Figma','UX','UI','Insight','Flow','Test','Wireframe','Users','Prototype','Ideas','Design'];
 const box=document.createElement('div');box.className='m-phys';cta.appendChild(box);
 let W=0,H=0;const bs=labels.map((t,i)=>{const r=(innerWidth<700?30:40)+(i%3)*7,el=document.createElement('div');el.className='m-chip';el.textContent=t;el.style.width=el.style.height=r*2+'px';box.appendChild(el);return{el,r,x:0,y:0,vx:0,vy:0,a:0,t:i}});
 let run=false,started=false,mx=-999,my=-999,raf;
 const init=()=>{W=box.clientWidth;H=box.clientHeight;bs.forEach((b,i)=>{b.x=b.r+Math.random()*(W-b.r*2);b.y=-b.r-i*110;b.vx=(Math.random()-.5)*5;b.vy=0;b.el.classList.add('on')})};
 if(calm){const o=box;o.style.position='absolute';W=box.clientWidth;H=box.clientHeight;bs.forEach((b,i)=>{b.el.classList.add('on');b.el.style.transform=`translate(${(i+.5)*W/bs.length-b.r}px,${H*.55}px)`})}
 else{
  cta.addEventListener('mousemove',e=>{const r=box.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});cta.addEventListener('mouseleave',()=>{mx=my=-999});
  const step=()=>{if(!run)return;W=box.clientWidth;H=box.clientHeight;const floor=H-8;
   bs.forEach(b=>{b.vy+=.55;const dx=b.x-mx,dy=b.y-my,d=Math.hypot(dx,dy);if(d<b.r+110){const k=(b.r+110-d)/110;b.vx+=dx/(d||1)*k*2.2;b.vy+=dy/(d||1)*k*2.2}
    b.x+=b.vx;b.y+=b.vy;b.vx*=.995;if(b.x<b.r){b.x=b.r;b.vx*=-.5}if(b.x>W-b.r){b.x=W-b.r;b.vx*=-.5}if(b.y>floor-b.r){b.y=floor-b.r;b.vy*=-.42;b.vx*=.97;if(Math.abs(b.vy)<1.2)b.vy=0}});
   for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i],c=bs[j],dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy),m=a.r+c.r;if(d<m&&d>0){const nx=dx/d,ny=dy/d,o=(m-d)/2;a.x-=nx*o;a.y-=ny*o;c.x+=nx*o;c.y+=ny*o;const rv=(c.vx-a.vx)*nx+(c.vy-a.vy)*ny;if(rv<0){const j2=-rv*.7;a.vx-=nx*j2;a.vy-=ny*j2;c.vx+=nx*j2;c.vy+=ny*j2}}}
   bs.forEach(b=>{b.a+=b.vx*.9/b.r*40;b.el.style.transform=`translate(${b.x-b.r}px,${b.y-b.r}px) rotate(${b.a}deg)`});raf=requestAnimationFrame(step)};
  new IntersectionObserver(es=>es.forEach(e=>{run=e.isIntersecting;if(run){if(!started){started=true;init()}cancelAnimationFrame(raf);step()}}),{threshold:.25}).observe(cta);
 }
}
})();
