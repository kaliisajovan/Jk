/* gallery.js: scripts for gallery.html */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const G=[['img/black.jpg','Smart and ready'],['img/park.jpg','Relaxing outdoors'],['img/gym.jpg','At the gym'],['img/shop.jpg','Out in town'],['img/mall.jpg','At the shopping centre']];
if($('#gl'))$('#gl').innerHTML=G.map(([s,a],i)=>`<button data-g="${i}" aria-label="Enlarge photo: ${a}"><img src="${s}" alt="${a}" loading="lazy"></button>`).join('');
const lb=$('#lb');if($('#gl'))$('#gl').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=G[b.dataset.g];$('#li').src=g[0];$('#li').alt=g[1];$('#lc').textContent=g[1];lb.showModal()};
[lb].forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));
const mt=$('.mt'),nv=$('#nv');mt.onclick=()=>{const o=nv.classList.toggle('open');mt.setAttribute('aria-expanded',o);mt.setAttribute('aria-label',o?'Close menu':'Open menu')};
$$('#nv a').forEach(a=>a.addEventListener('click',()=>{nv.classList.remove('open');mt.setAttribute('aria-expanded','false')}));
$('#yr').textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});$$('.rv').forEach(x=>io.observe(x));
