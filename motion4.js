/* Experimental cursor, scroll atmosphere, reveal and project-card depth */
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const coarse=matchMedia('(pointer: coarse)').matches;
 const hero=document.querySelector('.co-hero');
 // The primary custom cursor is managed by script.js; avoid rendering a duplicate.
 // Scroll color atmosphere: sections gently influence the global tone without abrupt jumps.
 let raf=false;const updateScroll=()=>{if(raf)return;raf=true;requestAnimationFrame(()=>{const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);const v=Math.max(0,Math.min(1,scrollY/max));document.documentElement.style.setProperty('--scroll-tone',v.toFixed(3));raf=false})};window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();
 // Reveal non-critical sections as they enter view.
 if(!reduce&&'IntersectionObserver'in window){const revealSelectors='.section-head,.about-grid,.proc-list,.jr-list,.project-card,.contact-cta h2';document.querySelectorAll(revealSelectors).forEach(el=>el.classList.add('x-reveal'));const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('x-in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.x-reveal').forEach(el=>io.observe(el));}
 // Lightweight pointer tilt for project cards; touch and reduced-motion users get a static card.
 if(!reduce&&!coarse&&innerWidth>800){document.querySelectorAll('.project-card').forEach(card=>{card.classList.add('x-tilt');card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${(-dy*3).toFixed(2)}deg) rotateY(${(dx*3).toFixed(2)}deg) translateY(-3px)`},{passive:true});card.addEventListener('mouseleave',()=>card.style.transform='')})}
})();
