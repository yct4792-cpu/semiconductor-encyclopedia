'use strict';
/* ===== Manufacturing ===== */
/* cross-section stepper: each step draws the same slice of wafer */
const PROC=[
 ['Start: silicon wafer','起点：硅晶圆','A polished, very flat single-crystal disc.','抛光得极平的单晶圆片。'],
 ['Grow or deposit a film','生长或沉积薄膜','Oxidation, {{cvd}}, {{ald}} or sputtering adds the layer to be patterned.','氧化、{{cvd}}、{{ald}}或溅射生成待图形化的薄膜。'],
 ['Coat photoresist','涂光刻胶','A light-sensitive liquid is spun on and baked.','旋涂感光液体并烘烤。'],
 ['Expose through a mask','透过光罩曝光','The scanner projects the pattern, usually four times reduced.','光刻机把图形(通常缩小4倍)投影上去。'],
 ['Develop','显影','Exposed resist washes away (positive resist).','(正胶)曝光部分被洗掉。'],
 ['Etch','刻蚀','Plasma removes the film where it is not protected.','等离子体去除没有保护的薄膜。'],
 ['Strip resist','去胶','The mask layer is removed, leaving the pattern in the film.','去掉光刻胶，图形留在薄膜上。'],
 ['Implant','离子注入','Dopant ions enter the silicon where the film leaves it open; heat then activates them.','掺杂离子打进未被遮挡的硅，再退火激活。'],
 ['Fill with metal and polish','填金属并抛光','Metal fills the openings and {{cmp}} flattens the surface, ready for the next layer.','金属填入开口，{{cmp}}磨平，进入下一层。']];
function procSvg(i){let s=rc(20,150,460,70,'var(--si)')+tx(250,205,T('silicon','硅'),'middle','w');const gaps=[[140,200],[300,360]];
 const film=(y,h,col,open)=>{let x=20,o='';for(const g of open?gaps:[]){o+=rc(x,y,g[0]-x,h,col);x=g[1]}return o+rc(x,y,480-x,h,col)};
 if(i>=7)for(const g of gaps)s+=rc(g[0],150,60,22,'var(--n)');
 if(i>=1&&i<=4)s+=film(120,30,'var(--ox)');if(i>=5)s+=film(120,30,'var(--ox)',true);
 if(i>=2&&i<=3)s+=film(95,25,'var(--p)');if(i===4||i===5)s+=film(95,25,'var(--p)',true);
 if(i===3){s+=rc(20,30,120,14,'var(--ink)')+rc(200,30,100,14,'var(--ink)')+rc(360,30,120,14,'var(--ink)')+tx(250,22,T('mask','光罩'));for(const g of gaps)for(const x of [g[0]+15,g[0]+45])s+=`<line x1="${x}" y1="46" x2="${x}" y2="92" stroke="var(--hi)" stroke-width="5" stroke-dasharray="8 4"/>`}
 if(i===5||i===7)for(const g of gaps)for(const x of [g[0]+15,g[0]+45])s+=arrow(x,45,x,i===5?118:145);
 if(i===8)for(const g of gaps)s+=rc(g[0],120,60,30,'var(--met)');
 return svg(500,230,s,'process step')}
const PROC_BOX=`<div class="fig" data-proc></div>`;
const rayCalc=calc('ray',['Lithography: the smallest half-pitch','光刻：最小半间距'],[['wl','Wavelength (nm)','波长 (nm)',13.5,365,.5,13.5],['na','Numerical aperture','数值孔径 NA',.25,1.35,.01,.33],['k1','Process factor k1','工艺因子 k1',.25,.8,.01,.32]],v=>{const cd=v.k1*v.wl/v.na,dof=.5*v.wl/(v.na*v.na);return {out:L(`Half-pitch ≈ ${fmt(cd,1)} nm, depth of focus about ±${fmt(dof,0)} nm. Try 193 nm with NA 1.35, or EUV with NA 0.55.`,`半间距 ≈ ${fmt(cd,1)} nm，焦深约 ±${fmt(dof,0)} nm。试试 193 nm+NA 1.35，或 EUV+NA 0.55。`)}},['k2 = 0.5 is assumed for depth of focus. k1 cannot go below 0.25 in a single exposure.','焦深取 k2 = 0.5。单次曝光 k1 不可能低于 0.25。']);
const yieldCalc=calc('yld',['Die yield and cost','良率与单颗成本'],[['a','Die area (mm²)','裸片面积 (mm²)',20,850,10,150],['d','Defect density (per cm²)','缺陷密度 (个/cm²)',.03,.6,.01,.1],['w','Wafer price (US$ thousand)','晶圆价格 (千美元)',3,35,1,18]],v=>{
 const R=150,side=Math.sqrt(v.a),dpw=Math.floor(Math.PI*R*R/v.a-Math.PI*2*R/Math.sqrt(2*v.a)),y=Math.exp(-v.d*v.a/100),good=Math.max(1,Math.floor(dpw*y));
 let s=ci(160,160,150,'var(--bg)','stroke="var(--ink2)"'),n=0,seed=7;const k=side;for(let X=-R;X+k<=R;X+=k)for(let Yy=-R;Yy+k<=R;Yy+=k){if([[X,Yy],[X+k,Yy],[X,Yy+k],[X+k,Yy+k]].every(p=>p[0]*p[0]+p[1]*p[1]<=R*R)){seed=(seed*16807)%2147483647;const ok=seed/2147483647<y;s+=`<rect x="${160+X+.6}" y="${160+Yy+.6}" width="${k-1.2}" height="${k-1.2}" fill="${ok?'var(--n)':'var(--p)'}"/>`;n++}}
 return {svg:svg(320,320,s,'wafer map'),out:L(`About ${dpw} dies on a 300 mm wafer, yield ${fmt(y*100,0)}%, ${good} good ones, roughly US$${fmt(v.w*1000/good,0)} per good die.`,`300 mm晶圆约 ${dpw} 颗裸片，良率 ${fmt(y*100,0)}%，合格约 ${good} 颗，每颗合格裸片约 ${fmt(v.w*1000/good,0)} 美元。`)}},['Poisson model Y = e^(−A·D). Green dies work, pink have a defect (random illustration). Wafer prices are illustrative inputs, not quotes. Test and packaging are not included.','泊松模型 Y = e^(−A·D)。绿色合格、粉色有缺陷(随机示意)。晶圆价格仅为演示输入，不含测试封装。']);

chapter('fab','#c4571f',['Making','制造'],['Manufacturing','芯片制造'],['Hundreds to over a thousand steps turn sand into chips.','数百到上千道工序，把沙子变成芯片。'],[
sec('sand',1,['From sand to wafer','从沙子到晶圆'],
 `<ol class="steps">`+D.flow.slice(0,2).map(f=>`<li>${I(f[0])}${P(f[1][0],f[1][1])}</li>`).join('')+`</ol>`,
 FIG(svg(500,150,[['Quartz sand','石英砂'],['Polysilicon','多晶硅'],['Ingot','单晶锭'],['Wafers','晶圆']].map((a,i)=>{const x=55+i*130;return (i===0?`<polygon points="${x-40},100 ${x},35 ${x+40},100" fill="var(--hi)"/>`:i===1?rc(x-30,45,26,50,'var(--si)')+rc(x+4,55,26,40,'var(--si)'):i===2?`<path d="M${x-18} 45 L${x} 20 L${x+18} 45 V95 L${x} 108 L${x-18} 95 Z" fill="var(--si)"/>`:[0,1,2].map(k=>`<ellipse cx="${x}" cy="${55+k*18}" rx="36" ry="12" fill="var(--si)" stroke="var(--ink2)"/>`).join(''))+tx(x,135,T(a[0],a[1]))+(i<3?arrow(x+46,70,x+82,70):'')}).join(''),'sand to wafer'),'Electronic-grade silicon reaches 99.999999999% purity.','电子级硅纯度达99.999999999%。')),
sec('loop',1,['The patterning loop, step by step','图形化循环，一步一步'],
 P('A chip is built layer by layer by repeating this loop. Use the buttons.','芯片靠反复执行这个循环逐层搭建。按按钮看每一步。'),PROC_BOX),
sec('tools',2,['Who supplies each step','每一步的供应商'],
 TABLE([['Step','步骤'],['What happens','内容'],['Main suppliers','主要供应商']],D.flow.map(f=>[f[0],f[1],f[2]]))),
sec('litho',3,['Lithography physics','光刻物理'],
 EQ('CD = k<sub>1</sub> · λ / NA','The Rayleigh criterion: shorter wavelength or larger {{na}} prints finer lines.','瑞利判据：波长越短、{{na}}越大，线条越细。'),
 EQ('DOF = k<sub>2</sub> · λ / NA²','The price of higher NA is a shallower focus.','提高NA的代价是焦深变浅。'),rayCalc,
 TABLE([['Tool','类型'],['Wavelength','波长'],['Era','年代']],D.litho),
 P('{{euv}} light is made by hitting tin droplets with a laser. Everything absorbs it, so the path is in vacuum and uses mirrors. Multi-patterning with older tools reaches fine pitches at the cost of more masks and steps.','{{euv}}光由激光轰击锡滴产生。它几乎被一切物质吸收，所以光路在真空中、用反射镜。用旧设备做多重曝光也能实现细间距，但光罩和工序更多。')),
sec('beol',2,['Front end and back end of line','前段与后段工艺'],
 FIG(svg(500,250,[0,1,2,3,4].map(k=>{const y=30+k*26,n=3+k*2;return Array.from({length:n},(_,j)=>rc(30+j*(440/n)+4,y,440/n*.55,16,'var(--met)')).join('')}).reverse().join('')+Array.from({length:11},(_,j)=>rc(36+j*40,162,8,20,'var(--ink2)')+rc(28+j*40,184,26,16,'var(--gate)')).join('')+rc(20,200,460,35,'var(--si)')+tx(250,223,T('silicon + transistors (FEOL)','硅与晶体管(前段FEOL)'),'middle','w')+tx(250,18,T('10+ metal layers (BEOL)','十多层金属(后段BEOL)')),'metal stack'),'Lower wires are finest; upper wires are thick for power and clocks.','下层线最细；上层线粗，用于电源和时钟。'),
 P('{{backside|Backside power delivery}} moves the thick power wires underneath the transistors, freeing room for signals and reducing voltage drop.','{{backside|背面供电}}把粗电源线移到晶体管下方，为信号腾出空间并减少压降。')),
sec('yield',2,['Yield: why big chips cost so much','良率：大芯片为什么贵'],
 P('One defect can kill a die, so {{yield}} falls quickly with area. This is a main reason for {{chiplet|chiplets}}. Partly defective dies are often sold as lower models ({{binning}}).','一个缺陷就可能毁掉整颗裸片，面积越大{{yield}}下降越快，这是{{chiplet}}流行的主因之一。部分缺陷的芯片常降级出售({{binning}})。'),
 EQ('Y = e<sup>−A·D<sub>0</sub></sup>'),yieldCalc,
 EG('At 0.1 defects/cm², a 100 mm² die yields about 90%, an 800 mm² die about 45%. Eight 100 mm² chiplets keep far more of the wafer usable.','缺陷密度0.1/cm²时，100 mm²裸片良率约90%，800 mm²约45%。改用8颗100 mm²芯粒，晶圆利用高得多。'))
]);

/* ===== Process nodes ===== */
const shapeSvg=k=>{const S=rc(4,62,112,18,'var(--si)'),G='var(--gate)',C='var(--met)';let b;
 if(k==='planar')b=S+rc(18,52,84,10,C)+rc(42,32,36,20,G);else if(k==='fin')b=S+rc(32,22,56,40,G)+rc(54,34,12,28,C);
 else if(k==='gaa')b=S+rc(32,12,56,50,G)+[20,34,48].map(y=>rc(42,y,36,7,C)).join('');
 else b=S+rc(32,2,56,60,G)+[8,18].map(y=>rc(42,y,36,6,'var(--n)')).join('')+[38,48].map(y=>rc(42,y,36,6,C)).join('');return svg(120,82,b,k)};
const COUNTS=[['1971 4004',2.3e3,'2,300'],['1978 8086',2.9e4,'29 K'],['1985 386',2.75e5,'275 K'],['1993 Pentium',3.1e6,'3.1 M'],['2000 Pentium 4',4.2e7,'42 M'],['2006 Core 2 Duo',2.91e8,'291 M'],['2020 Apple M1',1.6e10,'16 B'],['2024 Nvidia B200',2.08e11,'208 B']];
chapter('nodes','#0f766e',['Nodes','节点'],['Process nodes','工艺节点'],['What “3 nm” and “18A” mean, and who plans what.','“3纳米”“18A”到底指什么，各家计划如何。'],[
sec('name',1,['A node is a name','节点只是名字'],
 P('Until about the late 1990s the {{node}} matched the gate length. Today it labels a generation. Engineers compare PPA: performance, power and area (plus cost), using pitches and cell height.','大约在1990年代末之前，{{node}}对应栅长；如今只是代号。工程师比较PPA：性能、功耗、面积(及成本)，看的是间距和单元高度。'),
 FIG(`<div style="padding:4px">${BARS(COUNTS.map(c=>[c[0],Math.log10(c[1])-2,c[2]]),9.4)}</div>`,'Transistors per chip, log scale: each step is ten times more. Approximate; B200 is two dies in one package.','单颗芯片晶体管数(对数刻度)。约数；B200为一个封装内两颗裸片。')),
sec('shapes',2,['Transistor shapes','晶体管结构演进'],
 P('{{finfet}} came with 22 nm (Intel) and 16/14 nm elsewhere; {{gaa}} arrives at the 3–2 nm generation.','{{finfet}}在22纳米(英特尔)和16/14纳米(其他)登场；{{gaa}}在3–2纳米这一代接棒。'),
 `<div class="grid">${D.shapes.map(s=>`<div class="card">${shapeSvg(s[0])}<b>${I(s[1])}</b><span class="tag">${s[2][0]}</span>${P(s[3][0],s[3][1])}</div>`).join('')}</div>`),
sec('road',2,['Company roadmaps','各家制程路线图'],
 P('Plans often slip. Samsung’s 2029 date for SF1.4 comes from 2025 reports and was not re-checked. Intel 14A dates differ between sources.','计划常常推迟。三星SF1.4的2029年来自2025年报道，未复核；Intel 14A时间各来源不一。'),
 TABLE([['Company','公司'],['Plan (year: node)','计划(年份: 节点)']],D.road.map(r=>[r[0],r[1].map(x=>`<span class="tag">${x[0]}: ${x[1]}</span>`).join(' ')]))),
sec('far',3,['The far roadmap','远期路线图'],
 P('From the research institute imec. Years mark when development is expected to finish, not mass production.','来自研究机构imec；年份指研发完成时间而非量产。'),
 TABLE([['Year','年份'],['Node','节点'],['Transistor','晶体管']],D.imec))
]);

/* ===== Memory ===== */
const pyramidFig=()=>{const t=[['Registers','寄存器','<1 ns','~KB'],['SRAM cache','SRAM缓存','1–40 ns','KB–100s MB'],['HBM / DRAM','HBM/DRAM','~100 ns','GB–TB'],['NAND SSD','NAND固态盘','~100 µs','TB'],['Hard disk / tape','硬盘/磁带','ms–s','TB–PB']];
 return svg(500,270,t.map((r,i)=>{const w=150+i*85,x=250-w/2,y=10+i*52;return rc(x,y,w,46,['#c4571f','#b07c1c','#0f766e','#2450c8','#5b4ab0'][i])+tx(250,y+20,T(r[0],r[1]),'middle','w')+`<text x="250" y="${y+38}" text-anchor="middle" style="fill:#fff;font-size:11px">${r[2]} · ${r[3]}</text>`}).join(''),'memory hierarchy')};
const cellsFig=()=>{const box=(x,y,w,en,zh)=>rc(x,y,w,30,'var(--card)','stroke="var(--ink2)"')+tx(x+w/2,y+20,T(en,zh));
 const sram=svg(240,150,box(20,40,80,'inv','反相器')+box(140,40,80,'inv','反相器')+arrow(100,48,140,48)+arrow(140,64,100,64)+box(20,100,60,'T','管')+box(160,100,60,'T','管')+ln(50,100,50,70)+ln(190,100,190,70)+ln(10,140,230,140)+tx(120,135,T('word line','字线'))+tx(120,20,'SRAM: 6T'),'SRAM');
 const dram=svg(240,150,tx(120,20,'DRAM: 1T1C')+box(70,55,60,'T','管')+ln(100,30,100,55)+tx(105,40,T('word','字线'),'start')+ln(20,70,70,70)+tx(20,62,T('bit','位线'),'start')+ln(130,70,170,70)+ln(170,70,170,95)+ln(150,95,190,95)+ln(150,105,190,105)+ln(170,105,170,130)+ln(155,130,185,130)+tx(195,103,'C','start'),'DRAM');
 const nand=svg(240,150,tx(120,20,T('NAND: charge trap','NAND: 电荷捕获'))+rc(30,110,180,30,'var(--si)')+rc(60,95,120,12,'var(--ox)')+rc(60,72,120,23,'var(--hi)')+[75,100,125,150,165].map(x=>tx(x,89,'−')).join('')+rc(60,60,120,12,'var(--ox)')+rc(60,35,120,25,'var(--gate)')+tx(120,53,T('control gate','控制栅'),'middle','w'),'NAND cell');
 return `<div class="grid">${[sram,dram,nand].map(s=>`<div class="fig">${s}</div>`).join('')}</div>`};
const hbmFig=()=>{let s=rc(20,190,460,24,'var(--n)')+tx(250,207,T('package substrate','封装基板'),'middle','w')+rc(40,165,420,22,'var(--si)')+tx(250,181,T('silicon interposer','硅中介层'),'middle','w')+rc(60,115,190,48,'var(--gate)')+tx(155,144,T('GPU / accelerator','GPU/加速器'),'middle','w')+rc(300,145,140,18,'var(--met)')+tx(370,159,T('base die','底层逻辑片'),'middle','w');
 for(let i=0;i<8;i++)s+=rc(300,131-i*14,140,12,'var(--p)');for(const x of [320,350,390,420])s+=ln(x,33,x,143,'stroke-dasharray="3 3"');
 return svg(500,220,s+tx(370,22,T('DRAM stack + TSVs','DRAM堆叠+TSV'))+arrow(250,150,298,150),'HBM stack')};
const bwCalc=calc('bw',['Memory bandwidth','内存带宽'],[['w','Bus width (bits)','位宽 (bit)',64,2048,64,1024],['r','Data rate per pin (Gb/s)','单引脚速率 (Gb/s)',2,12,.2,6.4],['n','Stacks or channels','堆叠/通道数',1,12,1,6]],v=>{const one=v.w*v.r/8;return {out:L(`${fmt(one,0)} GB/s each, ${fmt(one*v.n/1000)} TB/s in total.`,`单个 ${fmt(one,0)} GB/s，合计 ${fmt(one*v.n/1000)} TB/s。`)}},['Peak figure. HBM3 and HBM3E use a 1024-bit interface per stack; HBM4 doubles it to 2048.','峰值数。HBM3/3E每堆叠1024位，HBM4加倍到2048位。']);
chapter('memory','#b07c1c',['Memory','存储'],['Memory','存储器'],['Every computer trades speed against size and cost.','所有计算机都在速度、容量与成本间取舍。'],[
sec('tier',1,['The memory hierarchy','存储层次'],P('Small fast memory sits close to the processor, large slow storage further away.','小而快的存储贴近处理器，大而慢的放远处。'),FIG(pyramidFig(),'Typical orders of magnitude.','典型数量级。')),
sec('cells',2,['Three cells that run the world','撑起世界的三种单元'],
 P('{{sram}} holds a bit with two inverters. {{dram}} stores charge on a capacitor and must be refreshed, typically every 64 ms. {{nand}} traps charge in an insulated layer and keeps it with power off.','{{sram}}用两个反相器锁存一位；{{dram}}把电荷存在电容上，通常每64毫秒要刷新；{{nand}}把电荷困在绝缘层里，断电仍保存。'),
 cellsFig(),
 TABLE([['Type','类型'],['Volatile','易失'],['Relative speed','相对速度'],['Cost per bit','每比特成本'],['Scaling path','演进方向']],[['SRAM',['Yes','是'],['Fastest','最快'],['Highest','最高'],['Barely shrinking at recent nodes','近几代几乎缩不动']],['DRAM',['Yes','是'],['Fast','快'],['Medium','中'],['Finer cells, then 3D DRAM','更细的单元，再到3D DRAM']],['NAND',['No','否'],['Slow','慢'],['Low','低'],['More layers: 200–300+','层数增加：200–300层以上']]])),
sec('hbm',2,['HBM: stacking memory for AI','HBM：为AI堆叠内存'],
 P('{{hbm}} stacks DRAM dies joined by {{tsv|TSVs}} next to the processor on an {{interposer}}. Short, very wide wires give huge bandwidth.','{{hbm}}把用{{tsv}}相连的DRAM裸片堆叠起来，放在{{interposer}}上紧邻处理器。短而极宽的连线带来超高带宽。'),
 FIG(hbmFig(),'2.5D arrangement with one memory stack shown.','2.5D结构(只画一个内存堆叠)。'),bwCalc),
sec('new',3,['Emerging memories','新型存储'],
 CARDS([[['MRAM','MRAM磁阻'],['Stores a bit as magnetic direction. In production as embedded memory in microcontrollers.','用磁化方向存位，已作为MCU嵌入式存储量产。']],[['ReRAM','ReRAM阻变'],['A material switches resistance. Niche embedded use; studied for in-memory computing.','材料电阻可切换；小众嵌入式应用，并用于存算研究。']],[['PCM','PCM相变'],['Glass-like material changes phase. Intel and Micron’s 3D XPoint (Optane), widely described as PCM-based, was discontinued.','材料相变存位。英特尔与美光的3D XPoint(傲腾，普遍认为基于相变)已停产。']],[['FeRAM','FeRAM铁电'],['Ferroelectric polarisation; very low write energy, small capacities.','铁电极化存位，写入功耗极低，容量小。']]])),
sec('makers',1,['Who makes memory','谁在造存储'],
 TABLE([['Company','公司'],['Home','所在地'],['Products','产品'],['Note','特点']],[['Samsung',['Korea','韩国'],'DRAM, HBM, NAND',['Long the largest memory maker','长期的存储龙头']],['SK hynix',['Korea','韩国'],'DRAM, HBM, NAND',['Early leader in HBM','HBM先行者']],['Micron',['US','美国'],'DRAM, HBM, NAND',['Main US maker','美国主要厂商']],['Kioxia / Sandisk',['Japan / US','日/美'],'NAND',['Shared fabs','合资工厂']],['CXMT',['China','中国'],'DRAM',['China’s main DRAM maker','中国主要DRAM厂']],['YMTC',['China','中国'],'NAND',['Known for hybrid-bonded NAND','以混合键合NAND著称']]]),
 P('Memory is the most cyclical part of the industry. Micron (17 Dec 2026) expects tight supply through 2028, while TrendForce (21 Dec 2026) expects DRAM to ease in 2027 and NAND to turn to mild oversupply.','存储是行业中周期性最强的部分。美光(2026年12月17日)预计紧缺延续到2028年；TrendForce(12月21日)则认为DRAM 2027年缓解、NAND转为小幅过剩。'))
]);
