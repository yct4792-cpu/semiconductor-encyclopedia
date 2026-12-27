'use strict';
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const main=$('main'),tabs=$('tabs'),root=document.documentElement;
const readable=CHAPTERS.filter(c=>c.id!=='glossary'&&c.id!=='sources');
let level=0;

/* build pages */
const overview=`<section class="view" id="v-home" style="--c:var(--top2)">
<h2>${L('Sand to super-intelligent machines','从一粒沙到智能机器')}</h2>
<p class="lead">${L('Tap a block to open a chapter. Each topic is tagged Beginner, Engineer or Expert.','点任意色块进入章节。每个主题标有“入门、进阶、专家”。')}</p>
<div class="ribbon">${CHAPTERS.map((c,i)=>`<button type="button" style="--c:${c.color}" data-go="${c.id}"><b>${I(c.title)}</b><i>${c.secs.length} ${L('topics','个主题')}</i></button>`).join('')}</div>
<div class="stats">${[['1947',['first transistor','第一只晶体管']],['208 B',['transistors in one 2024 AI chip','2024年一颗AI芯片的晶体管']],['$1.8T',['2026 chip sales forecast (WSTS)','2026年芯片销售预测']],['13.5 nm',['wavelength of EUV light','EUV光波长']]].map(s=>`<div class="stat"><b>${s[0]}</b><span>${I(s[1])}</span></div>`).join('')}</div>
<h3>${I(['Three ways in','三条学习路线'])}</h3>
<div class="grid">${[[['Beginner','入门'],1,'history'],[['Engineer','进阶'],2,'fab'],[['Expert','专家'],3,'physics']].map(p=>`<button type="button" class="card" data-path="${p[1]}" data-goto="${p[2]}"><b>${I(p[0])}</b><span class="small">${I([['Start with the story and the basics','For design, process and product engineers','Equations, models and trade-offs'][p[1]-1],['先看故事和基础','面向设计、工艺与产品工程师','公式、模型与取舍'][p[1]-1]])}</span></button>`).join('')}</div>
</section>
<section class="view" id="v-search"><h2>${L('Search the book','全书搜索')}</h2><div class="tools"><input type="search" id="q" placeholder="Search 搜索: MOSFET, 光刻, HBM, TSMC…" aria-label="Search"></div><div class="small" id="qn"></div><div id="hits"></div></section>`;
const levelBar=()=>`<div class="levels">${[[0,['All levels','全部']],[1,LV[1]],[2,LV[2]],[3,LV[3]]].map(l=>`<button type="button" class="chip" data-level="${l[0]}" aria-pressed="${l[0]===0}">${I(l[1])}</button>`).join('')}</div>`;
main.innerHTML=overview+CHAPTERS.map((c,i)=>`<section class="view" id="v-${c.id}" style="--c:${c.color}">
<div class="chaphead"><div class="chapnum">${i<10?'CHAPTER '+(i+1):'APPENDIX'}</div><h2>${L(c.title[0],c.title[1])}</h2><p class="lead">${L(c.intro[0],c.intro[1])}</p></div>
${readable.includes(c)?levelBar():''}
<div class="chips">${c.secs.map(s=>`<button type="button" class="chip" data-jump="s-${c.id}-${s.id}">${I(s.title)}</button>`).join('')}</div>
${c.secs.map(s=>`<article class="sec" id="s-${c.id}-${s.id}" data-lv="${s.lv}"><span class="lv">${I(LV[s.lv])}</span><h3>${I(s.title)}</h3>${s.html}</article>`).join('')}
<div class="chips">${i>0?`<button type="button" class="chip" data-go="${CHAPTERS[i-1].id}">‹ ${I(CHAPTERS[i-1].title)}</button>`:''}${i<CHAPTERS.length-1?`<button type="button" class="chip" data-go="${CHAPTERS[i+1].id}">${I(CHAPTERS[i+1].title)} ›</button>`:''}</div></section>`).join('');
const order=[{id:'home',tab:['Contents','目录']},{id:'search',tab:['Search','搜索']},...CHAPTERS];
tabs.innerHTML=order.map(c=>`<button type="button" role="tab" data-v="${c.id}" aria-selected="false">${c.id==='search'?'🔍 ':''}${I(c.tab)}</button>`).join('');

function show(v,keep){if(!order.some(c=>c.id===v))v='home';
 document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
 tabs.querySelectorAll('button').forEach(b=>{const on=b.dataset.v===v;b.setAttribute('aria-selected',on);if(on&&b.scrollIntoView)tabs.scrollLeft=b.offsetLeft-tabs.clientWidth/2+b.offsetWidth/2});
 if(!keep){const nav=document.querySelector('nav.tabs');if(window.scrollY>nav.offsetTop)window.scrollTo(0,nav.offsetTop)}
 store.set('book-tab',v);try{history.replaceState(null,'','#'+v)}catch(e){}}
function jump(id){const el=$(id);if(!el)return;show(el.closest('.view').id.slice(2),true);if(el.classList.contains('hide'))setLevel(0);el.scrollIntoView({block:'start'})}
function setLevel(n){level=n;document.querySelectorAll('[data-level]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.level===n));
 readable.forEach(c=>c.secs.forEach(s=>$(`s-${c.id}-${s.id}`).classList.toggle('hide',n>0&&s.lv!==n)));
 readable.forEach(c=>{const v=$('v-'+c.id);let e=v.querySelector('.nolv');const none=n>0&&!c.secs.some(s=>s.lv===n);if(none&&!e){e=document.createElement('p');e.className='nolv small';e.innerHTML=L('Nothing at this level here. Choose “All levels”.','本章没有该级别内容，请选“全部”。');v.querySelector('.levels').after(e)}else if(!none&&e)e.remove()})}

/* pop-ups */
const modal=$('modal'),stack=[];let opener=null;
const wiki=(en,zh)=>`<p><a target="_blank" rel="noopener" href="https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(en)}">Wikipedia ↗</a> · <a target="_blank" rel="noopener" href="https://zh.wikipedia.org/w/index.php?search=${encodeURIComponent(zh)}">中文维基 ↗</a></p>`;
function draw(){const p=stack[stack.length-1];$('mttl').innerHTML=p[0];$('mbody').innerHTML=p[1];$('mBack').style.visibility=stack.length>1?'visible':'hidden'}
function open(title,body){if(!modal.classList.contains('on'))opener=document.activeElement;stack.push([title,body]);draw();modal.classList.add('on');document.body.classList.add('lock');$('mClose').focus()}
function close(){stack.length=0;modal.classList.remove('on');document.body.classList.remove('lock');opener&&opener.focus&&opener.focus()}
$('mClose').onclick=close;$('mBack').onclick=()=>{stack.pop();draw()};
modal.addEventListener('click',e=>{if(e.target===modal)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();const h=e.target.closest&&e.target.closest('[data-hot]');if(h&&(e.key==='Enter'||e.key===' ')){e.preventDefault();h.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
const openTerm=k=>{const g=GLOSS[k];open(L(g[0],g[1]),P(g[2],g[3])+wiki(g[0].replace(/\s*\(.*\)/,''),g[1]))};
const openPerson=i=>{const p=D.people[i];open(`${p[0]} · ${p[1]}`,`<p class="small">${p[2]}</p>${P(p[3][0],p[3][1])}${wiki(p[0],p[1])}`)};
const openCo=i=>{const c=D.cos[i];open(c[0],`<p><span class="tag">${c[1]}</span><span class="tag">${c[2]}</span><span class="tag">${c[3]}</span></p>${P(c[4][0],c[4][1])}${wiki(c[0],c[0])}`)};

/* widgets */
function initCalc(box){const c=CALCS[box.dataset.calc];box.innerHTML=`<b>${I(c.title)}</b>${c.inputs.map(x=>`<label class="ctl"><span>${L(x[1],x[2])}</span><input type="range" min="${x[3]}" max="${x[4]}" step="${x[5]}" value="${x[6]}" data-k="${x[0]}"><output></output></label>`).join('')}<div class="res" aria-live="polite"></div><div class="pl"></div>${c.note?P(c.note[0],c.note[1]).replace('<p>','<p class="small">'):''}`;
 const run=()=>{const v={};box.querySelectorAll('input').forEach(i=>{v[i.dataset.k]=+i.value;i.nextElementSibling.textContent=i.value});const r=c.fn(v);box.querySelector('.res').innerHTML=r.out;box.querySelector('.pl').innerHTML=r.svg||''};box.addEventListener('input',run);run()}
document.querySelectorAll('[data-calc]').forEach(initCalc);
document.querySelectorAll('[data-inv]').forEach(box=>{let a=0;const draw=()=>{const on=c=>c?'var(--n)':'var(--si)';box.innerHTML=svg(500,260,ln(250,20,250,60)+tx(250,16,'V<tspan dy="3" font-size="9">DD</tspan>')+rc(210,60,80,44,on(!a))+tx(250,87,T(a?'pMOS off':'pMOS on',a?'p管关':'p管开'),'middle','w')+ln(250,104,250,156)+rc(210,156,80,44,on(a))+tx(250,183,T(a?'nMOS on':'nMOS off',a?'n管开':'n管关'),'middle','w')+ln(250,200,250,235)+ln(230,235,270,235)+tx(285,240,'GND','start')+ln(150,82,210,82)+ln(150,178,210,178)+ln(150,82,150,178)+ln(100,130,150,130)+ln(250,130,390,130)+ci(75,130,26,a?'var(--acc)':'var(--card)','stroke="var(--acc)" stroke-width="3"')+`<text x="75" y="136" text-anchor="middle" style="font-size:20px;font-weight:700;${a?'fill:#fff':''}">${a}</text>`+ci(415,130,26,a?'var(--card)':'var(--top2)','stroke="var(--top2)" stroke-width="3"')+`<text x="415" y="136" text-anchor="middle" style="font-size:20px;font-weight:700;${a?'':'fill:#fff'}">${1-a}</text>`+tx(75,175,T('input','输入'))+tx(415,175,T('output','输出')),'CMOS inverter')+`<div class="chips"><button type="button" class="chip">${I(['Flip the input','翻转输入'])}</button></div>`;box.querySelector('button').onclick=()=>{a=1-a;draw()};box.querySelector('circle').onclick=()=>{a=1-a;draw()}};draw()});
document.querySelectorAll('[data-gates]').forEach(box=>{let a=0,b=0;const draw=()=>{box.innerHTML=`<div class="chips"><button type="button" class="chip" data-in="a" aria-pressed="${!!a}">A = ${a}</button><button type="button" class="chip" data-in="b" aria-pressed="${!!b}">B = ${b}</button></div>`+TABLE([['Gate','门'],['Rule','规则'],['Output','输出']],[['AND',['1 only if both are 1','全1才为1'],a&b],['OR',['1 if either is 1','有1即1'],a|b],['NOT A',['Opposite of A','取反'],1-a],['NAND',['Not AND','与非'],1-(a&b)],['NOR',['Not OR','或非'],1-(a|b)],['XOR',['1 if they differ','不同为1'],a^b]].map(r=>[r[0],r[1],`<b>${r[2]}</b>`]));box.querySelectorAll('button').forEach(x=>x.onclick=()=>{if(x.dataset.in==='a')a^=1;else b^=1;draw()})};draw()});
document.querySelectorAll('[data-proc]').forEach(box=>{let i=0;const draw=()=>{const s=PROC[i];box.innerHTML=`<b>${i+1} / ${PROC.length} · ${I([s[0],s[1]])}</b>${procSvg(i)}${P(s[2],s[3])}<div class="chips"><button type="button" class="chip" data-s="-1">‹ ${I(['Back','上一步'])}</button><button type="button" class="chip" data-s="1">${I(['Next','下一步'])} ›</button></div>`;box.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{i=(i+ +x.dataset.s+PROC.length)%PROC.length;draw()})};draw()});
/* systolic 3×3 matrix multiply, computed step by step */
document.querySelectorAll('[data-sys]').forEach(box=>{const A=[[1,2,0],[0,1,3],[2,0,1]],B=[[2,1,0],[1,0,2],[0,3,1]],n=3;let t=0;const draw=()=>{let s='';for(let i=0;i<n;i++){for(let j=0;j<n;j++){let v=0,on=false;for(let k=0;k<n;k++){const at=i+j+k;if(at<t)v+=A[i][k]*B[k][j];if(at===t-1)on=true}s+=rc(90+j*75,60+i*65,60,50,on?'var(--top2)':'var(--card)','stroke="var(--ink2)"')+`<text x="${120+j*75}" y="${91+i*65}" text-anchor="middle" style="font-size:18px;font-weight:700;${on?'fill:#fff':''}">${v}</text>`}s+=arrow(55,85+i*65,86,85+i*65)+tx(30,89+i*65,'a'+(i+1))}for(let j=0;j<n;j++)s+=arrow(120+j*75,30,120+j*75,56)+tx(120+j*75,22,'b col '+(j+1));
 box.innerHTML=svg(330,260,s,'systolic array')+`<p class="small">A = ${JSON.stringify(A)} · B = ${JSON.stringify(B)}</p><p class="res">${t>=3*n-2?L('Done: the cells now hold A × B.','完成：格子里就是 A × B。'):L(`Clock ${t}. Orange cells are working.`,`第 ${t} 拍，橙色格子在计算。`)}</p><div class="chips"><button type="button" class="chip">${t>=3*n-2?I(['Restart','重来']):I(['Next clock','下一拍'])}</button></div>`;box.querySelector('button').onclick=()=>{t=t>=3*n-2?0:t+1;draw()}};draw()});
function hub(i){const p=D.hubs[i];$('hub').innerHTML=`<b>${p[0]}</b>${P(p[3][0],p[3][1])}`;document.querySelectorAll('#map .pin').forEach(g=>g.classList.toggle('on',g.dataset.hub==i))}
function compare(){const a=D.cos[$('cmpA').value],b=D.cos[$('cmpB').value];$('cmp').innerHTML=TABLE(['',a[0],b[0]],[[['Founded','成立'],String(a[1]),String(b[1])],[['Home','总部'],a[2],b[2]],[['Model','模式'],a[3],b[3]],[['Role','角色'],a[4],b[4]]])}
$('cmpA').onchange=$('cmpB').onchange=compare;compare();hub(13);

/* search */
function search(){const q=$('q').value.trim().toLowerCase(),out=$('hits');if(!q){out.innerHTML='';$('qn').textContent='';return}
 const hits=[];CHAPTERS.forEach(c=>c.secs.forEach(s=>{if(c.id==='glossary')return;const el=$(`s-${c.id}-${s.id}`),text=el.textContent,at=text.toLowerCase().indexOf(q);if(at>=0)hits.push(`<button type="button" class="card" style="--c:${c.color};margin:6px 0" data-jump="${el.id}"><b>${I(c.title)} › ${I(s.title)}</b><span class="small">…${esc(text.slice(Math.max(0,at-40),at+80))}…</span></button>`)}));
 const gl=Object.entries(GLOSS).filter(([k,g])=>g.join(' ').toLowerCase().includes(q)).map(([k,g])=>`<button type="button" class="chip" data-term="${k}">${L(g[0],g[1])}</button>`);
 $('qn').innerHTML=hits.length||gl.length?L(`${hits.length} topics, ${gl.length} terms`,`${hits.length} 个主题，${gl.length} 个术语`):L('Nothing found. Try a shorter word.','没有结果，换个短一点的词。');
 out.innerHTML=(gl.length?`<div class="chips">${gl.join('')}</div>`:'')+hits.join('')}
$('q').addEventListener('input',search);

/* one click handler for the whole book */
document.addEventListener('click',e=>{const on=s=>e.target.closest(s);let x;
 if(x=on('[data-v]'))return show(x.dataset.v);
 if(x=on('[data-term]'))return openTerm(x.dataset.term);
 if(x=on('[data-hot]')){const h=HOT[x.dataset.hot];return open(L(h[0],h[1]),P(h[2],h[3]))}
 if(x=on('[data-person]'))return openPerson(x.dataset.person);
 if(x=on('[data-company]'))return openCo(x.dataset.company);
 if(x=on('[data-hub]'))return hub(x.dataset.hub);
 if(x=on('[data-go]'))return show(x.dataset.go);
 if(x=on('[data-jump]'))return jump(x.dataset.jump);
 if(x=on('[data-path]')){setLevel(+x.dataset.path);return show(x.dataset.goto)}
 if(x=on('[data-level]'))return setLevel(+x.dataset.level);
 if(x=on('[data-era]')){const k=x.dataset.era;document.querySelectorAll('[data-era]').forEach(b=>b.setAttribute('aria-pressed',b===x));document.querySelectorAll('[data-eblock]').forEach(b=>b.classList.toggle('hide',k!=='all'&&b.dataset.eblock!==k));return}
 if(x=on('[data-model]')){const m=x.dataset.model;document.querySelectorAll('[data-model]').forEach(b=>b.setAttribute('aria-pressed',b===x));document.querySelectorAll('#cos [data-m]').forEach(c=>c.classList.toggle('hide',m!=='All'&&!c.dataset.m.includes(m)))}
});

/* language and theme */
function lang(l){root.dataset.lang=l;root.lang=l==='en'?'en':'zh-Hans';document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));store.set('book-lang',l)}
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>lang(b.dataset.l));lang(store.get('book-lang')||'bi');
function theme(d){root.classList.toggle('dark',d);$('themeBtn').setAttribute('aria-pressed',d);store.set('book-theme',d?'dark':'light')}
$('themeBtn').onclick=()=>theme(!root.classList.contains('dark'));theme(store.get('book-theme')==='dark');
show((location.hash||'').slice(1)||store.get('book-tab')||'home',true);
