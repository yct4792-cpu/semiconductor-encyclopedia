'use strict';
/* ===== History ===== */
const ERAC=['#5b4ab0','#2450c8','#0f766e','#b07c1c','#c4571f','#b02a5b'];
const treeHtml=n=>`<li><div class="node"><b>${n[0]}</b><span>${L(n[1][0],n[1][1])}</span></div>${n[2]&&n[2].length?`<ul>${n[2].map(treeHtml).join('')}</ul>`:''}</li>`;
chapter('history','#8a3b12',['History','历史'],['History and people','历史与人物'],['From Faraday’s odd material to the AI boom.','从法拉第的怪材料到AI浪潮。'],[
sec('timeline',1,['Timeline, 1833 to today','时间线：1833年至今'],
 `<div class="chips" id="eras"><button type="button" class="chip" data-era="all" aria-pressed="true">${I(['All','全部'])}</button>${D.eras.map(e=>`<button type="button" class="chip" data-era="${e[0]}" aria-pressed="false">${e[1]}</button>`).join('')}</div>`,
 D.eras.map((e,k)=>`<div data-eblock="${e[0]}" style="--c:${ERAC[k]}"><h4>${I(e[2])} <span class="tag">${e[1]}</span></h4><div class="etl">${e[3].map(v=>`<div class="ev${v[3]?' key':''}"><span class="yr">${v[0]}</span><b>${I(v[1])}</b>${P(v[2][0],v[2][1])}</div>`).join('')}</div></div>`).join('')),
sec('tree',1,['Who came from whom','谁从哪里来'],P('People, licences and spin-offs moving from one firm to the next. Lines do not mean ownership.','人员、专利授权与分拆的传承；连线不代表持股。'),`<ul class="tree">${treeHtml(D.tree)}</ul>`),
sec('people',1,['Key people','关键人物'],`<div class="grid">${D.people.map((p,i)=>`<button type="button" class="card" data-person="${i}"><b>${p[0]} · ${p[1]}</b><span class="small">${p[2]}</span></button>`).join('')}</div>`)
]);

/* ===== Industry ===== */
const MX=l=>(l+180)*2,MY=a=>(78-a)*2;
const chainFig=()=>{const b=[['EDA + IP','EDA与IP',10,10,'var(--acc)'],['Chip design','芯片设计',185,10,'var(--acc)'],['Equipment','设备',10,110,'var(--top2)'],['Wafer fab','晶圆制造',185,110,'var(--gate)'],['Materials','材料',360,110,'var(--top2)'],['Assembly + test','封装测试',185,210,'var(--n)'],['Customers','下游客户',360,210,'var(--p)']];
 return svg(500,270,b.map(x=>rc(x[2],x[3],130,46,x[4])+tx(x[2]+65,x[3]+28,T(x[0],x[1]),'middle','w')).join('')+arrow(141,33,183,33)+arrow(250,57,250,108)+arrow(141,133,183,133)+arrow(358,133,317,133)+arrow(250,157,250,208)+arrow(316,233,358,233),'supply chain flow')};
const coNames=D.cos.map(c=>c[0]);
chapter('industry','#0e7490',['Industry','产业'],['Industry ecosystem','产业生态'],['Who does what, where, and how big the business is.','谁做什么、在哪里、规模多大。'],[
sec('chain',1,['The supply chain','产业链'],FIG(chainFig(),'How the pieces connect.','各环节如何衔接。'),
 TABLE([['Stage','环节'],['Companies','代表公司'],['Where','地区']],D.layers.map(l=>[l[0],l[1],l[2]])),
 CARDS([[['{{idm}}','{{idm}}'].map((x,i)=>i?zterms(x):terms(x)),['Designs and makes its own chips: Intel, Samsung, TI, Infineon.','自己设计自己制造：英特尔、三星、TI、英飞凌。']],[['Fabless','无晶圆厂'],['Designs only: Nvidia, AMD, Qualcomm, MediaTek.','只做设计：英伟达、AMD、高通、联发科。']],[['Foundry','代工厂'],['Makes for others: TSMC, SMIC, UMC, GlobalFoundries.','替人制造：台积电、中芯、联电、格芯。']],[['OSAT','封测厂'],['Packages and tests: ASE, Amkor, JCET.','封装测试：日月光、安靠、长电。']]])),
sec('foundries',2,['Three leading-edge foundries compared','三大先进代工对比'],
 TABLE([['','项目'].map((x,i)=>i?'对比':'Item'),'TSMC','Samsung','Intel'],[
  [['In volume now','当前量产'],'N2','SF2','18A'],
  [['Next step','下一步'],'A16 (2027), A14 (2028)','SF1.4 (2029*)','14A (2028–29)'],
  [['Backside power','背面供电'],['With A16','A16引入'],['Planned with SF2Z*','计划SF2Z引入*'],['In 18A','18A已有']],
  [['High-NA EUV','High-NA EUV'],['Not planned for A13/A12 (reported)','据报A13/A12不用'],['—','—'],['Used on some 18A layers','部分18A层已用']],
  [['Foundry share, Q3 2026','代工市占 2026Q3'],'74%','5.4%',['Not in top ten','未进前十']]]),
 P('*From earlier company announcements and reports, not re-checked.','*来自早前公司公告与报道，未复核。')),
sec('share',1,['Foundry market share','代工市场份额'],P('Share of top-ten foundry revenue, July to September 2026 (TrendForce).','2026年第三季十大代工厂营收占比(TrendForce)。'),BARS(D.share.map(s=>[s[0],s[1],s[1]+'%']),100)),
sec('companies',1,['Companies','主要公司'],
 `<div class="chips" id="models">${['All','Foundry','Fabless','IDM','Memory','Equipment','IP'].map((m,i)=>`<button type="button" class="chip" data-model="${m}" aria-pressed="${!i}">${m}</button>`).join('')}</div><div class="grid" id="cos">${D.cos.map((c,i)=>`<button type="button" class="card" data-company="${i}" data-m="${c[3]}"><b>${c[0]}</b><span class="small">${c[1]} · ${c[2]} · ${c[3]}</span></button>`).join('')}</div>`),
sec('compare',2,['Compare two companies','两家公司对比'],`<div class="tools"><select class="chip" id="cmpA" aria-label="Company A">${coNames.map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select><select class="chip" id="cmpB" aria-label="Company B">${coNames.map((n,i)=>`<option value="${i}"${i===1?' selected':''}>${n}</option>`).join('')}</select></div><div id="cmp"></div>`),
sec('map',1,['World map','全球地图'],P('Tap a dot or a name.','点圆点或名称。'),
 `<div class="fig"><svg id="map" viewBox="30 20 690 210" role="img" aria-label="Map of chip hubs"><path d="${LAND}" fill="var(--si)" opacity=".55"/>${D.hubs.map((p,i)=>`<g class="pin" data-hub="${i}"><circle cx="${MX(p[2])}" cy="${MY(p[1])}" r="7"><title>${p[0]}</title></circle></g>`).join('')}</svg></div><div class="card" id="hub" aria-live="polite"></div><div class="chips">${D.hubs.map((p,i)=>`<button type="button" class="chip" data-hub="${i}">${p[0]}</button>`).join('')}</div>`),
sec('policy',2,['Policy and geography','政策与地缘'],CARDS(D.policy.map(p=>[p[0],p[1]]))),
sec('penang',1,['Penang and Malaysia','槟城与马来西亚'],P('Intel’s 1972 Penang plant helped start the local industry. Penang and Kulim are now a major back-end hub with about 13% of world assembly, test and packaging. Intel’s new Penang advanced packaging plant began operating in 2026; an official opening is reported for January 2027.','1972年英特尔槟城厂开启本地产业；如今槟城与居林是重要后道基地，约占全球封测13%。英特尔新的槟城先进封装厂2026年开始运作，据报2027年1月正式启用。')),
sec('market',1,['Market size and cycles','市场规模与周期'],
 P('World chip sales in US$ billion. Before 2025: approximate, from background knowledge. 2025: WSTS. Striped bars: WSTS forecasts.','全球芯片销售额(十亿美元)。2025年前为约数(凭已有知识)；2025年为WSTS数据；斜纹为WSTS预测。'),
 BARS(D.market.map(m=>[m[0]+(m[2]==='a'?' ≈':m[2]==='f'?' F':''),m[1],fmt(m[1],0),m[2]==='f']),2599),
 H4('Downturns','下行周期'),UL(D.cycles.map(c=>[`${c[0]}: ${c[1][0]}`,`${c[0]}：${c[1][1]}`])),
 H4('By product (WSTS, autumn 2026)','分产品(WSTS 2026秋季)'),TABLE([['US$ billion','十亿美元'],'2025','2026 F','2027 F'],D.cats),
 H4('Equipment sales (SEMI, Dec 2026)','设备销售(SEMI 2026年12月)'),BARS([['2025',135,'$135B'],['2026 F',182,'$182B',1],['2027 F',240,'$240B',1],['2028 F',279,'$279B',1]],279))
]);

/* ===== Future ===== */
chapter('future','#3f7d20',['Future','未来'],['Future technologies','未来技术'],['What is coming, with forecasts marked as forecasts.','即将到来的技术；预测均标明为预测。'],[
sec('next',1,['Technologies to watch','值得关注的技术'],P('Timing is an estimate, not a promise.','时间为估计。'),`<div class="grid">${D.next.map(n=>`<div class="card"><b>${I(n[0])}</b><span class="tag">${L(n[1][0],n[1][1])}</span>${P(n[2][0],n[2][1])}</div>`).join('')}</div>`),
sec('beyond',3,['Beyond today’s transistor','超越今天的晶体管'],
 CARDS([[['2D channels','二维沟道'],['Atom-thin materials such as MoS₂ keep gate control at very short lengths. Hurdles: low-resistance contacts and uniform growth on wafers.','MoS₂等原子级薄材料在极短沟道仍可控。难点：低阻接触和整片晶圆均匀生长。']],[['Silicon photonics','硅光'],['Light carries data between chips using less energy per bit over distance.','用光在芯片间传数据，远距离每比特能耗更低。']],[['In-memory computing','存内计算'],['Do arithmetic where data is stored, to avoid moving it. Precision and programming are the hurdles.','在存储处直接计算，减少搬运；难点在精度与编程。']],[['Quantum','量子计算'],['Qubits for particular problems, run beside classical computers. Error correction is the main hurdle.','量子比特解决特定问题，与经典计算机配合；主要难关是纠错。']]])),
sec('open',2,['Open questions','未定问题'],CARDS(D.watch.map(w=>[w[0],w[1]])))
]);

/* ===== Glossary and sources ===== */
chapter('glossary','#475569',['Glossary','术语'],['Glossary','术语表'],['Tap a term.','点术语查看。'],[
sec('terms',1,['All terms','全部术语'],`<div class="chips">${Object.entries(GLOSS).sort((a,b)=>a[1][0].localeCompare(b[1][0])).map(([k,g])=>`<button type="button" class="chip" data-term="${k}">${L(g[0],g[1])}</button>`).join('')}</div>`)
]);
chapter('sources','#475569',['Sources','资料'],['What was checked','核查与资料'],['Public information only. Nothing here is inside knowledge of any company or investment advice.','仅使用公开信息，不含任何公司内部信息，也不构成投资建议。'],[
sec('checked',1,['Checked and not checked','已核查与未核查'],
 H4('Checked on the web, 27 December 2026','2026年12月27日网上核查'),P('Market and equipment forecasts, foundry share, TSMC, Intel and Rapidus plans, the imec roadmap, the memory outlook, the trade truce, export bill and tariff, High-NA EUV and the Penang plant. Several come from news summaries rather than the original release.','市场与设备预测、代工市占、台积电/英特尔/Rapidus计划、imec路线、存储展望、休战与出口法案、关税、High-NA EUV、槟城厂。部分来自媒体转述而非原始公告。'),
 H4('Not re-checked','未复核'),P('Physics, design, manufacturing, memory, AI and packaging explanations, accelerator specifications, history before 2025, people, company founding years, older market figures and transistor counts rest on established background knowledge. Calculators are simplified textbook models. China’s EUV progress is unproven. Intel has not named its first outside 18A customer. 14A dates differ between sources.','物理、设计、制造、存储、AI与封装讲解、加速器规格、2025年前历史、人物、公司成立年份、早期市场数据和晶体管数基于公认背景知识。计算器为简化的教科书模型。中国EUV进展未经证实。英特尔未公布首个18A外部客户；14A时间各来源不一。')),
sec('links',1,['Sources','来源链接'],`<ul>${D.sources.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul>`)
]);
