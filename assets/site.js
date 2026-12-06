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
