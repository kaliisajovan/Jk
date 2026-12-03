const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const MK={a:'<div class="mk"><div class="dots"><i></i><i></i><i></i></div><div class="m1"><div class="sb"><i></i><i></i><i></i><i></i><i></i></div><div class="mn"><b></b><b></b><b></b><div class="ch"><u style="height:40%"></u><u style="height:65%"></u><u style="height:50%"></u><u style="height:85%"></u><u style="height:60%"></u><u style="height:75%"></u></div></div></div></div>',
b:'<div class="mk"><div class="dots"><i></i><i></i><i></i></div><div class="m2"><small>KITOVU HILL, MASAKA</small><strong>Discipline for Knowledge and Wisdom</strong><em></em></div></div>',
c:'<div class="mk"><div class="m3"><div class="ph"><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>'};
const P=[
{id:'access',n:'ACCESS UG SCH',t:'School management platform',c:['edu','web','app'],cat:'Educational technology · Web application',s:'Live',m:'a',stack:['JavaScript','Supabase','Role-based dashboards'],live:'https://jovankaliisa.github.io/AccessUg/',
d:'A school management platform that brings administration, teachers, students and parents into one connected workspace.',
cs:[['The problem','Schools coordinate admissions, attendance, fees, timetables, report cards and announcements. When those live in separate places, leaders, teachers, students and parents each see a different version of the truth.'],
['The idea','Give every role its own dashboard, all reading from the same live school data.'],
['The solution','Separate portals for school leadership, teachers, students and parents, plus sign-in for more staff roles such as bursars, secretaries and nurses. Schools register with email verification, and new users set a private username and password on first login.'],
['My contribution','I designed and developed the platform, from the interface and portal flows to the Supabase-backed data and authentication.'],
['Important features',['Admissions and student records','Fee structures with payment codes','Timetables and attendance','QR check-in','Report cards','Messaging across portals','Mobile money and card options (preview)']],
['Technologies used',['JavaScript, HTML and CSS','Supabase for authentication and data']],
['Technical decisions','One shared data model feeds every dashboard, so a change made by one role shows up for the others. First-login credential setup keeps accounts private from day one.'],
['Challenges','Designing clear workflows for many different roles inside one product, without making any dashboard feel crowded.'],
['Future improvements','Payment options currently appear as a checkout preview. Connecting live mobile money and card payments is the next major step.']]},
{id:'arch',n:'Archbishop Kiwanuka Secondary School',t:'Institutional school website',c:['web','edu'],cat:'Web development · Educational technology',s:'Live',m:'b',stack:['HTML','CSS','JavaScript'],live:'https://jovankaliisa.github.io/archbishopkiwanukass/',
d:'A complete website for a Catholic-founded school on Kitovu Hill, Masaka, covering identity, academics, student life, a gallery and online admissions.',
cs:[['The problem','Parents, learners and the wider community need clear information about a school: who it is, what it teaches, how to apply and how to reach it.'],
['The idea','Give the school one trustworthy digital home that reflects its identity and answers questions quickly.'],
['The solution','A multi-page site with history and heritage, mission and values, leadership, academics, student life, a photo gallery, a multi-step admissions flow and contact details with a map link.'],
['My contribution','I designed and built the whole website, including structure, content layout and interactions.'],
['Important features',['School history, values and leadership','O-Level and A-Level academics','Gallery with an expanded photo viewer','Online admissions steps with document upload','Light and dark mode','Contact page with map link']],
['Technologies used',['HTML, CSS and JavaScript','Hosted on GitHub Pages']],
['Technical decisions','Navigation is grouped under one About menu so a large amount of content stays easy to scan, and the layout adapts to phones, where many families will visit.'],
['Challenges','Organising a lot of institutional content into a simple, predictable structure.'],
['Future improvements','The news section currently reads "coming soon". Publishing official school updates there is the next step.']]},
{id:'proca',n:'PROCA',t:'Managed Android device launcher',c:['android','edu','app'],cat:'Android development · Educational technology',s:'Repository on GitHub',m:'c',stack:['Kotlin','Jetpack Compose','Android Device Owner'],live:'',gh:'https://github.com/jovankaliisa/PROCA',
d:'An Android managed-device launcher for school tablets and phones, built with Kotlin and Jetpack Compose.',
cs:[['The problem','Shared school tablets and phones are easy to get distracted on. Schools need devices that stay focused on their intended use.'],
['The idea','Replace the normal home screen with a launcher that controls what the device shows and allows.'],
['The solution','A launcher built around Android Device Owner concepts, with managed Chrome restrictions and a safe test mode.'],
['My contribution','I am building the launcher and its Android interface.'],
['Important features',['Managed launcher experience','Managed Chrome restrictions','Safe test mode']],
['Technologies used',['Kotlin','Jetpack Compose','Android Device Owner APIs']],
['Technical decisions','Device Owner mode gives the launcher the system-level control a normal app cannot have, which is what managed devices need.'],
['Challenges','Managed-device features depend on how the device is provisioned, so behaviour has to be tested on real hardware.'],
['Future improvements','Check the repository README for the current status, setup steps and what is planned next.']]}];
const SV=[['School website development','Clear, responsive websites that present your school and make admissions easy.'],['School management software','Platforms for records, fees, attendance and communication.'],['Custom web applications','Database-backed tools built around how your team works.'],['Android application development','Native apps with Kotlin and Jetpack Compose.'],['Educational technology solutions','Practical digital tools for classrooms and school offices.'],['Website redesign and modernisation','Fresh structure, design and performance for an existing site.'],['Database-powered digital systems','Authentication, roles and data models for institutional systems.']];
const G=[['img/black.jpg','Smart and ready'],['img/park.jpg','Relaxing outdoors'],['img/gym.jpg','At the gym'],['img/shop.jpg','Out in town'],['img/mall.jpg','At the shopping centre']];
const pg=$('#pg');
if(pg)pg.innerHTML=P.map(p=>`<article class="pj" data-c="${p.c.join(' ')}">${MK[p.m]}<div class="pi"><span class="cat">${p.cat}</span><h3>${p.n}</h3><span class="st">${p.s}</span><p>${p.d}</p><div class="tg">${p.stack.map(x=>`<span>${x}</span>`).join('')}</div><div class="pa"><button class="btn p" data-o="${p.id}">View project</button>${p.live?`<a class="btn" href="${p.live}" target="_blank" rel="noopener">Live demo</a>`:''}${p.gh?`<a class="btn" href="${p.gh}" target="_blank" rel="noopener">GitHub</a>`:''}</div></div></article>`).join('');
$$('.f').forEach(b=>b.onclick=()=>{$$('.f').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;let k=0;
$$('.pj').forEach(c=>{const show=f==='all'||c.dataset.c.split(' ').includes(f);if(show)k++;
if(show&&c.hidden){c.hidden=false;c.classList.add('out');requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.remove('out')))}
else if(!show&&!c.hidden){c.classList.add('out');setTimeout(()=>{c.hidden=true},220)}});$('#n').textContent=k});
const cs=$('#cs');
function openP(id){const p=P.find(x=>x.id===id);const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
cs.innerHTML=`<div class="dh"><span class="mu">Case study</span><button class="x" aria-label="Close case study" data-close>×</button></div><div class="db"><div><span class="cat">${p.cat}</span><h2 id="cst" style="margin-top:10px">${p.n}</h2></div>${MK[p.m]}<div class="mg"><div><small>Category</small>${p.t}</div><div><small>Status</small>${p.s}</div><div><small>Stack</small>${p.stack.join(', ')}</div></div><div class="cs">${p.cs.map(([h,b])=>`<div><h3>${h}</h3>${Array.isArray(b)?li(b):`<p>${b}</p>`}</div>`).join('')}</div><div class="pa">${p.live?`<a class="btn p" href="${p.live}" target="_blank" rel="noopener">Open live project</a>`:''}${p.gh?`<a class="btn ${p.live?'':'p'}" href="${p.gh}" target="_blank" rel="noopener">View repository</a>`:''}</div></div>`;
cs.showModal();cs.scrollTop=0}
if(pg)pg.onclick=e=>{const b=e.target.closest('[data-o]');if(b)openP(b.dataset.o)};
if($('#sv'))$('#sv').innerHTML=SV.map(([t,d])=>`<div class="cd sv"><h3>${t}</h3><p>${d}</p><button class="btn" data-s="${t}">Enquire</button></div>`).join('');
if($('#sv'))$('#sv').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;location.href='contact.html?s='+encodeURIComponent(b.dataset.s)};
if($('#gl'))$('#gl').innerHTML=G.map(([s,a],i)=>`<button data-g="${i}" aria-label="Enlarge photo: ${a}"><img src="${s}" alt="${a}" loading="lazy"></button>`).join('');
const lb=$('#lb');if($('#gl'))$('#gl').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=G[b.dataset.g];$('#li').src=g[0];$('#li').alt=g[1];$('#lc').textContent=g[1];lb.showModal()};
[cs,lb].forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));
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
