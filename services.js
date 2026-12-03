/* services.js: scripts for services.html */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const SV=[['School website development','Clear, responsive websites that present your school and make admissions easy.'],['School management software','Platforms for records, fees, attendance and communication.'],['Custom web applications','Database-backed tools built around how your team works.'],['Android application development','Native apps with Kotlin and Jetpack Compose.'],['Educational technology solutions','Practical digital tools for classrooms and school offices.'],['Website redesign and modernisation','Fresh structure, design and performance for an existing site.'],['Database-powered digital systems','Authentication, roles and data models for institutional systems.']];
if($('#sv'))$('#sv').innerHTML=SV.map(([t,d])=>`<div class="cd sv"><h3>${t}</h3><p>${d}</p><button class="btn" data-s="${t}">Enquire</button></div>`).join('');
if($('#sv'))$('#sv').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;location.href='contact.html?s='+encodeURIComponent(b.dataset.s)};
const mt=$('.mt'),nv=$('#nv');mt.onclick=()=>{const o=nv.classList.toggle('open');mt.setAttribute('aria-expanded',o);mt.setAttribute('aria-label',o?'Close menu':'Open menu')};
$$('#nv a').forEach(a=>a.addEventListener('click',()=>{nv.classList.remove('open');mt.setAttribute('aria-expanded','false')}));
$('#yr').textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});$$('.rv').forEach(x=>io.observe(x));
