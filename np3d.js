/* np3d.js — منتقي أسماء ثلاثي الأبعاد (البصمة الذكية) — محطة كهرباء الموصل الغازية
   NP3D.open({title, items:[{v,name,sub,grp}], selected, onPick(v)})
   NP3D.btn(item|null, placeholder) → HTML لزر الاختيار المجسّم
   NP3D.av(name, grp, size) → HTML للأفاتار الملوّن */
(function(){
'use strict';
if(window.NP3D)return;
const E=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nrm=t=>String(t||'').replace(/[ً-ْـ]/g,'').replace(/^\s*(م\s*\.|م\/|ر\.|ف\.|المهندس|مهندس|السيد)\s*/,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,' ').trim();
const PAL=[['#3b82f6','#1e3a8a'],['#22c55e','#14532d'],['#f59e0b','#78350f'],['#a855f7','#4c1d95'],['#f43f5e','#881337'],['#06b6d4','#164e63'],['#eab308','#713f12'],['#10b981','#064e3b'],['#ec4899','#831843']];
const FIX={'الوجبة الأولى':0,'الوجبة الثانية':1,'الوجبة الثالثة':3,'الوجبة الرابعة':4,'الإدارة':6,'الورشة':2,'السيطرة والنظم':5,'الاتصالات':8,'المختبر':7,'الدوام الصباحي':5};
function col(g){g=String(g||'');if(g in FIX)return PAL[FIX[g]];let h=0;for(let i=0;i<g.length;i++)h=(h*31+g.charCodeAt(i))>>>0;return PAL[h%PAL.length]}
function ini(n){const w=nrm(n).split(' ').filter(Boolean);return (w[0]||'؟').charAt(0)+(w[1]?w[1].charAt(0):'')}
function av(n,g,s){const c=col(g);s=s||46;return `<span class="np-av" style="--a:${c[0]};--b:${c[1]};width:${s}px;height:${s}px;font-size:${Math.round(s*.36)}px">${E(ini(n))}</span>`}
const CSS=`
.np-av{flex:none;border-radius:50%;display:inline-grid;place-items:center;font-family:Cairo,sans-serif;font-weight:900;color:#fff;letter-spacing:-.5px;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.55) 0,rgba(255,255,255,0) 38%),linear-gradient(160deg,var(--a),var(--b));box-shadow:0 4px 0 rgba(0,0,0,.28),0 6px 10px rgba(0,0,0,.25),inset 0 -3px 6px rgba(0,0,0,.3),0 0 0 2.5px #fff,0 0 0 4px #d4af37;text-shadow:0 2px 2px rgba(0,0,0,.45)}
.np-btn{width:100%;display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:18px;border:2.5px solid #d4af37;background:linear-gradient(180deg,#fff,#f6ecd0);box-shadow:0 6px 0 #8a6a12,0 10px 18px rgba(0,0,0,.3),inset 0 2px 0 #fff;font-family:Cairo,sans-serif;text-align:right;cursor:pointer;color:#0b2447;transition:transform .1s,box-shadow .1s}
.np-btn:active{transform:translateY(5px);box-shadow:0 1px 0 #8a6a12,0 3px 6px rgba(0,0,0,.3)}
.np-btn .np-t{flex:1;min-width:0}.np-btn .np-t b{display:block;font-size:17px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.np-btn .np-t small{display:block;font-size:12.5px;font-weight:700;color:#5a6b8c}
.np-btn .np-ch{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#2a57a3,#12315a);color:#ffe9a6;font-size:18px;box-shadow:0 3px 0 #8a6a12}
.np-btn.empty .np-t b{color:#8a6a12}
.np-btn.empty .np-ph{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#2a57a3,#12315a);box-shadow:0 4px 0 #8a6a12,0 0 0 2.5px #fff,0 0 0 4px #d4af37;color:#ffe9a6;font-size:22px;animation:npPulse 1.6s ease-in-out infinite}
@keyframes npPulse{50%{transform:scale(1.08)}}
#npOv{position:fixed;inset:0;z-index:20000;display:flex;flex-direction:column;background:radial-gradient(120% 70% at 50% 0%,#21468a 0%,#12315a 45%,#071a36 100%);font-family:Cairo,sans-serif;direction:rtl;animation:npIn .22s ease-out}
@keyframes npIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
#npOv .np-h{display:flex;align-items:center;gap:10px;padding:calc(12px + env(safe-area-inset-top)) 14px 12px;background:linear-gradient(180deg,#2a57a3,#12315a);border-bottom:2px solid #d4af37;box-shadow:0 6px 0 #8a6a12,0 12px 22px rgba(0,0,0,.45)}
#npOv .np-h b{flex:1;font-size:19px;color:#ffe9a6;text-shadow:0 2px 0 #5c470c,0 4px 8px rgba(0,0,0,.6)}
#npOv .np-x{font:800 15px Cairo;padding:8px 14px;border-radius:12px;border:2px solid #d4af37;background:#fff;color:#0b2447;box-shadow:0 4px 0 #8a6a12}
#npOv .np-x:active{transform:translateY(3px);box-shadow:none}
#npOv .np-s{padding:14px 14px 4px}
#npOv .np-s input{width:100%;box-sizing:border-box;font:800 17px Cairo;padding:12px 44px 12px 14px;border-radius:16px;border:2.5px solid #d4af37;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='%2312315a' stroke-width='2.4' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-4-4'/%3E%3C/svg%3E") no-repeat right 12px center;box-shadow:inset 0 3px 6px rgba(11,36,71,.2),0 4px 0 #8a6a12;color:#0b2447}
#npOv .np-g{display:flex;gap:7px;overflow-x:auto;padding:10px 14px 6px;scrollbar-width:none}
#npOv .np-g::-webkit-scrollbar{display:none}
#npOv .np-c{flex:none;font:800 13.5px Cairo;padding:7px 14px;border-radius:999px;border:2px solid #d4af37;background:linear-gradient(180deg,#2a57a3,#12315a);color:#ffe9a6;box-shadow:0 3px 0 #8a6a12}
#npOv .np-c.on{background:linear-gradient(180deg,#ffe9a6,#d4af37);color:#0b2447;transform:translateY(2px);box-shadow:0 1px 0 #8a6a12}
#npOv .np-c i{font-style:normal;opacity:.75;margin-right:4px}
#npOv .np-l{flex:1;overflow:auto;padding:6px 14px calc(24px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch;display:grid;gap:12px;align-content:start}
@media(min-width:700px){#npOv .np-l{grid-template-columns:1fr 1fr;max-width:900px;width:100%;margin:0 auto;box-sizing:border-box}}
#npOv .np-i{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:18px;border:2px solid #d4af37;background:linear-gradient(165deg,#fff 0%,#fbf5e4 60%,#f1e3b8 100%);box-shadow:0 6px 0 #8a6a12,0 10px 16px rgba(0,0,0,.35),inset 0 2px 0 #fff;text-align:right;font-family:Cairo,sans-serif;color:#0b2447;cursor:pointer;transition:transform .1s,box-shadow .1s;animation:npCard .3s ease-out both}
@keyframes npCard{from{opacity:0;transform:translateY(10px) scale(.97)}to{opacity:1;transform:none}}
#npOv .np-i:active{transform:translateY(5px);box-shadow:0 1px 0 #8a6a12,0 3px 6px rgba(0,0,0,.3)}
#npOv .np-i .np-t{flex:1;min-width:0}#npOv .np-i b{display:block;font-size:16.5px;font-weight:900;line-height:1.35}#npOv .np-i small{display:block;font-size:12.5px;font-weight:700;color:#5a6b8c}
#npOv .np-i.sel{border-color:#15803d;background:linear-gradient(165deg,#f0fdf4,#bbf7d0);box-shadow:0 6px 0 #14532d,0 10px 16px rgba(0,0,0,.35)}
#npOv .np-ok{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#22c55e,#15803d);color:#fff;font-weight:900;box-shadow:0 3px 0 #14532d}
#npOv .np-e{color:#dbe6f6;text-align:center;font-weight:800;padding:30px 10px}
#npOv .np-i.pick{animation:npPick .28s ease-out forwards}
@keyframes npPick{50%{transform:scale(1.04)}100%{transform:scale(1)}}
@media(prefers-reduced-motion:reduce){#npOv,#npOv .np-i,.np-btn.empty .np-ph{animation:none!important}}
`;
function css(){if(document.getElementById('npCss'))return;const s=document.createElement('style');s.id='npCss';s.textContent=CSS;document.head.appendChild(s)}
function btn(it,ph){css();return it?`${av(it.name,it.grp,46)}<span class="np-t"><b>${E(it.name)}</b><small>${E(it.sub||it.grp||'')}</small></span><span class="np-ch">⌄</span>`:`<span class="np-ph">☝</span><span class="np-t"><b>${E(ph||'اضغط واختر اسمك')}</b><small>بحث سريع بالاسم أو حسب القسم والوجبة</small></span><span class="np-ch">⌄</span>`}
function open(o){css();const items=o.items||[];let G='الكل',Q='';
  const groups=['الكل'];items.forEach(i=>{if(i.grp&&!groups.includes(i.grp))groups.push(i.grp)});
  const old=document.getElementById('npOv');if(old)old.remove();
  const ov=document.createElement('div');ov.id='npOv';ov.setAttribute('role','dialog');
  ov.innerHTML=`<div class="np-h"><b>${E(o.title||'اختر الاسم')}</b><button class="np-x" type="button">✕ إغلاق</button></div>
   <div class="np-s"><input type="search" placeholder="ابحث بالاسم…" autocomplete="off"></div>
   <div class="np-g">${groups.map(g=>`<button class="np-c${g===G?' on':''}" data-g="${E(g)}" type="button">${E(g)}<i>${g==='الكل'?items.length:items.filter(i=>i.grp===g).length}</i></button>`).join('')}</div>
   <div class="np-l"></div>`;
  document.body.appendChild(ov);const L=ov.querySelector('.np-l'),inp=ov.querySelector('input');
  const prevOv=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
  const close=()=>{ov.remove();document.documentElement.style.overflow=prevOv;window.removeEventListener('popstate',onPop)};
  const onPop=()=>close();try{history.pushState({np:1},'');window.addEventListener('popstate',onPop)}catch(e){}
  const back=()=>{try{if(history.state&&history.state.np)history.back();else close()}catch(e){close()}};
  function draw(){const q=nrm(Q),qs=q.replace(/ /g,'');
    const F=items.filter(i=>(G==='الكل'||i.grp===G)&&(!q||nrm(i.name).includes(q)||nrm(i.name).replace(/ /g,'').includes(qs)));
    L.innerHTML=F.length?F.map((i,k)=>`<button class="np-i${i.v===o.selected?' sel':''}" data-v="${E(i.v)}" type="button" style="animation-delay:${Math.min(k,14)*18}ms">${av(i.name,i.grp,48)}<span class="np-t"><b>${E(i.name)}</b><small>${E(i.sub||i.grp||'')}</small></span>${i.v===o.selected?'<span class="np-ok">✓</span>':''}</button>`).join(''):'<div class="np-e">لا يوجد اسم مطابق</div>'}
  draw();
  ov.querySelector('.np-x').onclick=back;
  inp.oninput=()=>{Q=inp.value;draw()};
  ov.querySelector('.np-g').onclick=e=>{const c=e.target.closest('.np-c');if(!c)return;G=c.dataset.g;ov.querySelectorAll('.np-c').forEach(x=>x.classList.toggle('on',x===c));draw()};
  L.onclick=e=>{const b=e.target.closest('.np-i');if(!b)return;b.classList.add('pick','sel');try{navigator.vibrate&&navigator.vibrate(15)}catch(_){}
    setTimeout(()=>{back();setTimeout(()=>o.onPick&&o.onPick(b.dataset.v),30)},170)};
  if(!window.matchMedia||!matchMedia('(pointer:coarse)').matches)setTimeout(()=>inp.focus(),60)}
window.NP3D={open,btn,av,nrm,col};
})();
