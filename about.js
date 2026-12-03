/* about.js: scripts for about.html */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mt=$('.mt'),nv=$('#nv');mt.onclick=()=>{const o=nv.classList.toggle('open');mt.setAttribute('aria-expanded',o);mt.setAttribute('aria-label',o?'Close menu':'Open menu')};
$$('#nv a').forEach(a=>a.addEventListener('click',()=>{nv.classList.remove('open');mt.setAttribute('aria-expanded','false')}));
$('#yr').textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});$$('.rv').forEach(x=>io.observe(x));
