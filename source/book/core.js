'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const L=(en,zh)=>`<span class="en">${en}</span><span class="zh">${zh}</span>`;
const I=a=>`<span class="i">${L(a[0],a[1])}</span>`;
/* {{key}} or {{key|shown}} becomes a tappable glossary term */
const terms=s=>s.replace(/\{\{(\w+)(?:\|([^}]+))?\}\}/g,(m,k,shown)=>{const g=GLOSS[k];if(!g)return shown||k;return `<button type="button" class="term" data-term="${k}">${shown||g[0]}</button>`});
const zterms=s=>s.replace(/\{\{(\w+)(?:\|([^}]+))?\}\}/g,(m,k,shown)=>{const g=GLOSS[k];if(!g)return shown||k;return `<button type="button" class="term" data-term="${k}">${shown||g[1]}</button>`});
const P=(en,zh)=>`<p><span class="en">${terms(en)}</span><span class="zh">${zterms(zh)}</span></p>`;
const UL=items=>`<ul>${items.map(a=>`<li><span class="en">${terms(a[0])}</span><span class="zh">${zterms(a[1])}</span></li>`).join('')}</ul>`;
const H4=(en,zh)=>`<h4>${I([en,zh])}</h4>`;
const EQ=(eq,en,zh)=>`<div class="eq">${eq}</div>${en?P(en,zh):''}`;
const EG=(en,zh)=>`<div class="eg"><b>${I(['Worked example','实例'])}</b>${P(en,zh)}</div>`;
const CARDS=list=>`<div class="grid">${list.map(c=>`<div class="card"><b>${I(c[0])}</b>${P(c[1][0],c[1][1])}</div>`).join('')}</div>`;
const cell=c=>Array.isArray(c)?L(c[0],c[1]):c;
const TABLE=(head,rows)=>`<div class="scroll"><table><tr>${head.map(h=>`<th>${cell(h)}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
const FIG=(svg,en,zh)=>`<figure class="fig">${svg}${en?`<figcaption><span class="en">${terms(en)}</span><span class="zh">${zterms(zh)}</span></figcaption>`:''}</figure>`;
const BARS=(rows,max,color)=>rows.map(r=>`<div class="brow${r[3]?' f':''}"${color?` style="--c:${color}"`:''}><span>${r[0]}</span><span class="tr"><span class="fl" style="width:${Math.max(1,r[1]/max*100)}%"></span></span><span class="v">${r[2]}</span></div>`).join('');
const CHAPTERS=[];
const chapter=(id,color,tab,title,intro,secs)=>CHAPTERS.push({id,color,tab,title,intro,secs});
const sec=(id,lv,title,...html)=>({id,lv,title,html:html.join('')});
const LV={1:['Beginner','入门'],2:['Engineer','进阶'],3:['Expert','专家']};

/* ---------- SVG helpers ---------- */
const svg=(w,h,body,label)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label||'diagram'}">${body}</svg>`;
const T=(en,zh)=>`<tspan class="en">${en} </tspan><tspan class="zh">${zh}</tspan>`;
const tx=(x,y,s,a,cls)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}"${cls?` class="${cls}"`:''}>${s}</text>`;
const rc=(x,y,w,h,f,extra)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}" ${extra||''}/>`;
const ci=(x,y,r,f,extra)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra||''}/>`;
const ln=(x1,y1,x2,y2,extra)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink2)" stroke-width="2" ${extra||''}/>`;
const arrow=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),p=t=>`${x2-9*Math.cos(a+t)},${y2-9*Math.sin(a+t)}`;return ln(x1,y1,x2,y2)+`<polygon points="${x2},${y2} ${p(.45)} ${p(-.45)}" fill="var(--ink2)"/>`};
/* numbered hotspot: tap for the explanation */
const HOT={};
const hot=(x,y,n,key,en,zh,den,dzh)=>{HOT[key]=[en,zh,den,dzh];return `<g class="hot" data-hot="${key}" tabindex="0" role="button" aria-label="${en}">${ci(x,y,11,'var(--hi)')}${tx(x,y+4,n)}</g>`};
/* ---------- calculators and plots ---------- */
const CALCS={};
const calc=(id,title,inputs,fn,note)=>{CALCS[id]={title,inputs,fn,note};return `<div class="fig calc" data-calc="${id}"></div>`};
function plot(o){const W=520,H=300,m={l:52,r:14,t:14,b:44},w=W-m.l-m.r,h=H-m.t-m.b;
 const lx=o.logx,X=v=>m.l+(lx?Math.log(v/o.x0)/Math.log(o.x1/o.x0):(v-o.x0)/(o.x1-o.x0))*w,Y=v=>m.t+h-(v-o.y0)/(o.y1-o.y0)*h;
 let s=ln(m.l,m.t,m.l,m.t+h)+ln(m.l,m.t+h,m.l+w,m.t+h);
 for(let i=0;i<=4;i++){const yv=o.y0+(o.y1-o.y0)*i/4,xv=lx?o.x0*Math.pow(o.x1/o.x0,i/4):o.x0+(o.x1-o.x0)*i/4,f=v=>Math.abs(v)>=100?Math.round(v):+v.toPrecision(2);
  s+=tx(m.l-6,Y(yv)+4,f(yv),'end')+tx(X(xv),m.t+h+17,f(xv))+(i?`<line x1="${m.l}" x2="${m.l+w}" y1="${Y(yv)}" y2="${Y(yv)}" stroke="var(--line)"/>`:'')}
 const id='cl'+(o.id||'p');s+=`<clipPath id="${id}">${rc(m.l,m.t,w,h,'none')}</clipPath><g clip-path="url(#${id})">`;
 for(const c of o.curves)s+=`<polyline points="${c.pts.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="${c.color||'var(--acc)'}" stroke-width="${c.w||3}"/>`;
 for(const d of o.dots||[])s+=ci(X(d[0]),Y(d[1]),6,'var(--hi)','stroke="var(--ink)"');
 s+='</g>'+tx(m.l+w/2,H-6,o.xlab)+`<text transform="translate(12 ${m.t+h/2}) rotate(-90)" text-anchor="middle">${o.ylab}</text>`;
 return svg(W,H,s,'chart');}
const range=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
const fmt=(v,d)=>Number(v).toLocaleString('en-US',{maximumFractionDigits:d??2});
