/* contact.js: scripts for contact.html */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mt=$('.mt'),nv=$('#nv');mt.onclick=()=>{const o=nv.classList.toggle('open');mt.setAttribute('aria-expanded',o);mt.setAttribute('aria-label',o?'Close menu':'Open menu')};
$$('#nv a').forEach(a=>a.addEventListener('click',()=>{nv.classList.remove('open');mt.setAttribute('aria-expanded','false')}));
$('#yr').textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});$$('.rv').forEach(x=>io.observe(x));
const cf=$('#cf');
if(cf){const q=new URLSearchParams(location.search).get('s');if(q)$('#sj').value='Enquiry: '+q;
const fs=$('#fs'),btn=cf.querySelector('button[type=submit]');
cf.addEventListener('submit',async e=>{e.preventDefault();let ok=true,first=null;
const chk=(id,eid,test,msg)=>{const i=$('#'+id),v=i.value.trim(),bad=!test(v);i.setAttribute('aria-invalid',bad);$('#'+eid).textContent=bad?msg:'';if(bad){ok=false;first=first||i}};
chk('nm','e-nm',v=>v.length>1,'Enter your name.');chk('em','e-em',v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),'Enter a valid email address, like name@example.com.');chk('sj','e-sj',v=>v.length>2,'Add a short subject.');chk('ms','e-ms',v=>v.length>9,'Write at least a few words about your project.');
fs.className='fs';
if(!ok){fs.className='fs show bad';fs.textContent='Some fields need attention. Fix the highlighted fields and try again.';first.focus();return}
if(cf._honey&&cf._honey.value)return;
btn.disabled=true;const t=btn.textContent;btn.textContent='Sending…';
try{const r=await fetch('https://formsubmit.co/ajax/jkaliisa75@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:$('#nm').value.trim(),email:$('#em').value.trim(),_replyto:$('#em').value.trim(),_subject:'Portfolio: '+$('#sj').value.trim(),message:$('#ms').value.trim(),_template:'table',_captcha:'false'})});
const d=await r.json().catch(()=>({}));
if(r.ok&&(d.success===true||d.success==='true')){fs.className='fs show ok';fs.textContent='Message sent. Thank you, Jovan will reply to your email address.';cf.reset()}
else throw new Error(d.message||'failed')}
catch(err){fs.className='fs show bad';fs.innerHTML='Your message was not sent. Check your connection and try again, or email <a class="gold" href="mailto:jkaliisa75@gmail.com">jkaliisa75@gmail.com</a> or use <a class="gold" href="https://wa.me/256741246589">WhatsApp</a>.'}
finally{btn.disabled=false;btn.textContent=t}})}
