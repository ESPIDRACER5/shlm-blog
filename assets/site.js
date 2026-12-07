(()=>{const bar=document.querySelector('.progress');if(bar){addEventListener('scroll',()=>{const h=document.documentElement;
bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true})}
document.querySelectorAll('details.dd').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('details.dd').forEach(o=>{if(o!==d)o.open=false})}));
document.addEventListener('click',e=>{document.querySelectorAll('details.dd[open]').forEach(d=>{if(!d.contains(e.target))d.open=false})});
const res=document.getElementById('results');if(!res)return;const q=document.getElementById('q');
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
fetch('search.json').then(r=>r.json()).then(data=>{const run=()=>{const v=norm(q.value.trim());
if(!v){res.innerHTML='';return}const hits=data.filter(x=>norm(x.t+' '+x.d+' '+x.c).includes(v));
res.innerHTML=hits.length?hits.map(x=>`<a class="hit" href="${x.u}"><img src="${x.i}" alt="" width="160" height="90"><span><small>${esc(x.c)}</small><b>${esc(x.t)}</b><em>${esc(x.d)}</em></span></a>`).join(''):`<p class="muted">${esc(res.dataset.empty)}</p>`};
q.value=new URLSearchParams(location.search).get('q')||'';run();q.addEventListener('input',run);
document.getElementById('search-form').addEventListener('submit',e=>{e.preventDefault();run()})})})();
(()=>{const pop=document.getElementById('nl-pop'),art=document.querySelector('article.prose');if(!pop||!art)return;
const K='shlm_nl',DAYS=14;let st=null;try{st=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
if(st&&(st.s==='sub'||Date.now()-st.t<DAYS*864e5))return;
const save=s=>{try{localStorage.setItem(K,JSON.stringify({s,t:Date.now()}))}catch(e){}};
const inline=document.getElementById('newsletter'),consent=document.getElementById('consent');
const seen=el=>{if(!el)return false;const r=el.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0};
let shown=false,done=false,t0=Date.now();
const show=()=>{if(shown||done)return;if((consent&&!consent.hidden)||seen(inline))return;shown=true;pop.hidden=false;
requestAnimationFrame(()=>pop.classList.add('in'));removeEventListener('scroll',chk)};
const hide=s=>{done=true;save(s);pop.classList.remove('in');setTimeout(()=>{pop.hidden=true},250)};
const chk=()=>{const r=art.getBoundingClientRect();const read=(innerHeight-r.top)/r.height;
if(read>=0.5&&Date.now()-t0>15e3)show()};
addEventListener('scroll',chk,{passive:true});setInterval(()=>{if(!shown&&!done)chk()},5e3);
pop.querySelectorAll('[data-nl-close]').forEach(b=>b.addEventListener('click',()=>hide('x')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&shown&&!done)hide('x')});
pop.querySelector('form').addEventListener('submit',()=>hide('sub'))})();
document.querySelectorAll('.nl-form').forEach(f=>f.addEventListener('submit',()=>{try{localStorage.setItem('shlm_lang',document.documentElement.lang)}catch(e){}}));
