'use strict';
/* ===== Physics ===== */
const bandsFig=()=>{const col=(x,name,gap,zh)=>rc(x,190-0,130,55,'var(--acc)')+tx(x+65,222,T('valence','价带'),'middle','w')+rc(x,135-gap,130,55,'var(--si)')+tx(x+65,167-gap,T('conduction','导带'),'middle','w')+(gap>0?arrow(x+65,188,x+65,192-gap)+tx(x+74,195-gap/2,zh,'start'):'')+tx(x+65,265,name);
 return svg(480,275,col(10,T('Metal','导体'),-5,'')+col(175,T('Semiconductor','半导体'),28,'~1 eV')+col(340,T('Insulator','绝缘体'),75,'~9 eV'),'energy bands')};
const latticeFig=()=>{let s='';[['n','P','var(--n)',T('n-type: P adds an electron','N型：磷多一个电子')],['p','B','var(--p)',T('p-type: B leaves a hole','P型：硼留下空穴')]].forEach((d,k)=>{const ox=k*250;
 for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=ox+35+c*55,y=30+r*55,dp=r===1&&c===1;if(c<3)s+=ln(x+17,y,x+38,y);if(r<2)s+=ln(x,y+17,x,y+38);s+=ci(x,y,17,dp?d[2]:'var(--si)')+tx(x,y+5,dp?d[1]:'Si','middle','w')}
 s+=k?ci(ox+117,112,8,'var(--bg)','stroke="var(--p)" stroke-width="3"'):ci(ox+118,112,7,'var(--n)');s+=tx(ox+117,185,d[3])});return svg(500,195,s,'doping')};
const pnCalc=calc('pn',['Diode: current against voltage','二极管：电流与电压'],[['t','Temperature (K)','温度 (K)',250,400,5,300]],v=>{const k=8.617e-5,Vt=k*v.t,Is=1e-12*Math.pow(v.t/300,3)*Math.exp(1.12/k*(1/300-1/v.t));
 const I=x=>Is*(Math.exp(x/Vt)-1)*1000;const von=Vt*Math.log(1e-3/Is+1);
 return {svg:plot({id:'pn',x0:-.4,x1:.8,y0:-1,y1:10,xlab:'V (volts)',ylab:'I (mA)',curves:[{pts:range(-.4,.8,240).map(x=>[x,Math.min(I(x),50)])}]}),out:L(`Thermal voltage ${fmt(Vt*1000,1)} mV. About 1 mA at ${fmt(von)} V.`,`热电压 ${fmt(Vt*1000,1)} mV；约 ${fmt(von)} V 时电流达 1 mA。`)}},
 ['Ideal Shockley diode with an assumed saturation current of 1 pA at 300 K. Hotter diodes turn on at a lower voltage.','理想肖克利二极管，假设300 K时饱和电流为1 pA。温度越高，导通电压越低。']);
const mosFig=()=>{let s=rc(20,120,460,110,'var(--si)','opacity=".55"')+rc(55,120,110,55,'var(--n)')+rc(335,120,110,55,'var(--n)')+rc(165,120,170,8,'var(--hi)','class="chan"')+rc(165,104,170,16,'var(--ox)')+rc(175,55,150,49,'var(--gate)')+rc(80,60,45,60,'var(--met)')+rc(375,60,45,60,'var(--met)');
 s+=tx(102,45,T('Source','源极'))+tx(398,45,T('Drain','漏极'))+tx(250,84,T('Gate','栅极'),'middle','w')+tx(250,215,T('p-type silicon body','P型硅衬底'))+tx(110,160,'n+','middle','w')+tx(390,160,'n+','middle','w');
 s+=hot(250,38,1,'m1','Gate','栅极','The control terminal. A positive voltage here pulls electrons to the surface below. Modern gates are metal.','控制端。加正电压会把电子吸到下方表面。现代栅极用金属。')
  +hot(345,100,2,'m2','Gate dielectric','栅介质','A very thin insulator. Since 45 nm, high-k hafnium-based films replaced plain silicon dioxide to cut leakage.','极薄的绝缘层。45纳米起用铪基高k材料取代二氧化硅以减少漏电。')
  +hot(215,145,3,'m3','Channel','沟道','The thin conducting layer that forms when gate voltage exceeds the threshold.','栅压超过阈值时形成的薄导电层。')
  +hot(65,190,4,'m4','Source and drain','源漏区','Heavily doped n+ regions that supply and collect electrons.','重掺杂的n+区，负责提供和收集电子。')
  +hot(460,215,5,'m5','Body','衬底','The doped silicon underneath. Its voltage shifts the threshold (body effect).','下方的掺杂硅。其电位会改变阈值电压(体效应)。');
 return svg(500,240,s,'MOSFET cross-section')};
const mosCalc=calc('mos',['MOSFET: drain current','MOS管：漏极电流'],[['vg','Gate voltage Vgs (V)','栅压 Vgs (V)',0,1.2,.05,.8],['vt','Threshold Vth (V)','阈值 Vth (V)',.2,.6,.05,.35]],v=>{const k=2,I=(vd,vg)=>{const o=vg-v.vt;if(o<=0)return 0;return vd<o?k*(o*vd-vd*vd/2):k*o*o/2};
 const curves=[.6,.8,1,1.2].map(g=>({pts:range(0,1.2,80).map(x=>[x,I(x,g)]),color:'var(--si)',w:2}));curves.push({pts:range(0,1.2,80).map(x=>[x,I(x,v.vg)]),w:4});const o=v.vg-v.vt;
 return {svg:plot({id:'mos',x0:0,x1:1.2,y0:0,y1:1.2,xlab:'Vds (V)',ylab:'Id (mA)',curves}),out:o<=0?L('Off: gate voltage is below threshold.','关断：栅压低于阈值。'):L(`On. Saturates at Vds = ${fmt(o)} V, current ${fmt(k*o*o/2)} mA.`,`导通。Vds = ${fmt(o)} V 时进入饱和，电流 ${fmt(k*o*o/2)} mA。`)}},
 ['Long-channel square-law model with an assumed k = 2 mA/V². Real nanometre transistors are velocity-saturated and rise closer to linearly with Vgs. Grey lines: Vgs 0.6, 0.8, 1.0, 1.2 V.','长沟道平方律模型，假设 k = 2 mA/V²。纳米级器件受速度饱和影响，电流随Vgs更接近线性。灰线为 Vgs 0.6、0.8、1.0、1.2 V。']);
const powerCalc=calc('pwr',['Chip switching power','芯片动态功耗'],[['a','Activity factor α','翻转率 α',.01,.5,.01,.1],['c','Switched capacitance (nF)','开关电容 (nF)',1,400,1,100],['v','Supply voltage (V)','电源电压 (V)',.5,1.3,.01,.8],['f','Clock (GHz)','时钟 (GHz)',.5,6,.1,3]],v=>{const p=v.a*v.c*1e-9*v.v*v.v*v.f*1e9;
 return {out:L(`P = ${fmt(p,1)} W. Lowering voltage by 10% saves about 19%.`,`P = ${fmt(p,1)} W。电压降10%，功耗约省19%。`)}});

chapter('physics','#2450c8',['Physics','物理'],['Semiconductor physics','半导体物理'],['From electrons in a crystal to the switch at the heart of every chip.','从晶体中的电子，到每颗芯片核心的那只开关。'],[
sec('bands',1,['Conductors, insulators and in between','导体、绝缘体与半导体'],
 P('In a solid, electron energies form bands. In a metal there are free states right next to filled ones, so current flows easily. In an insulator a wide {{bandgap}} blocks it. A semiconductor has a small gap: heat, light or {{doping|added atoms}} can free carriers.','固体中电子能量形成能带。金属中已填态旁边就有空态，电流容易流动；绝缘体有很宽的{{bandgap}}阻挡；半导体能隙较小，热、光或{{doping|掺杂}}都能产生载流子。'),
 FIG(bandsFig(),'Band diagrams. Arrows show the energy gap.','能带示意图，箭头为能隙。'),
 TABLE([['Material','材料'],['Gap (eV, 300 K)','能隙(eV, 300 K)'],['Gap type','类型'],['Electron mobility (cm²/V·s)','电子迁移率']],[['Ge','0.66',['indirect','间接'],'~3,900'],['Si','1.12',['indirect','间接'],'~1,400'],['GaAs','1.42',['direct','直接'],'~8,500'],['4H-SiC','3.26',['indirect','间接'],'~900'],['GaN','3.4',['direct','直接'],'~1,000–2,000']]),
 P('Direct-gap materials give out light efficiently, which is why LEDs and lasers use them. Wide-gap SiC and GaN withstand high voltage and heat.','直接带隙材料发光效率高，所以LED和激光器用它们；宽禁带的SiC和GaN耐高压耐高温。')),
sec('doping',1,['Doping: n-type and p-type','掺杂：N型与P型'],
 P('Pure silicon has very few free {{carrier|carriers}}. Replacing a few atoms with phosphorus (five outer electrons) adds electrons; boron (three) creates {{hole|holes}}.','纯硅中自由{{carrier|载流子}}很少。用磷(5个外层电子)替换少数硅原子会增加电子；硼(3个)则产生{{hole|空穴}}。'),
 FIG(latticeFig(),'A flat sketch of the silicon crystal.','硅晶格的平面示意。'),
 EQ('n · p = n<sub>i</sub>²','At equilibrium the product is fixed. For silicon at room temperature n<sub>i</sub> ≈ 1×10<sup>10</sup> cm⁻³.','热平衡下两者乘积恒定。室温下硅的 n<sub>i</sub> ≈ 1×10<sup>10</sup> cm⁻³。'),
 EG('Dope silicon with 10<sup>17</sup> phosphorus atoms per cm³. Electrons n ≈ 10<sup>17</sup>, holes p = 10<sup>20</sup> / 10<sup>17</sup> = 10<sup>3</sup> cm⁻³. That is one dopant per 500,000 silicon atoms.','每立方厘米掺10<sup>17</sup>个磷原子：电子 n ≈ 10<sup>17</sup>，空穴 p = 10<sup>20</sup> / 10<sup>17</sup> = 10<sup>3</sup> cm⁻³。约每50万个硅原子才有1个杂质。')),
sec('transport',3,['How carriers move','载流子输运'],
 P('Carriers move in two ways: drift in an electric field and diffusion from high to low concentration. {{mobility}} links field to speed until, at high fields, velocity saturates near 10<sup>7</sup> cm/s in silicon.','载流子有两种运动：电场中的漂移，以及从高浓度到低浓度的扩散。{{mobility}}联系电场与速度；强场下硅中速度趋于饱和，约10<sup>7</sup> cm/s。'),
 EQ('J<sub>n</sub> = q·n·μ<sub>n</sub>·E + q·D<sub>n</sub>·dn/dx','Drift term plus diffusion term.','漂移项加扩散项。'),
 EQ('D / μ = kT / q ≈ 25.9 mV at 300 K','The Einstein relation ties the two together.','爱因斯坦关系把两者联系起来。')),
sec('pn',2,['The p-n junction','PN结'],
 P('Where p meets n, carriers diffuse across and leave charged atoms behind. This {{depletion}} holds a built-in field. Forward voltage lowers the barrier; reverse voltage raises it.','P区与N区相接时，载流子互相扩散，留下带电的原子，形成{{depletion}}和内建电场。正向偏压降低势垒，反向偏压升高势垒。'),
 FIG(svg(500,170,rc(20,40,195,90,'var(--p)')+rc(285,40,195,90,'var(--n)')+rc(215,40,70,90,'var(--si)')+tx(115,90,T('p: holes','P区：空穴'),'middle','w')+tx(385,90,T('n: electrons','N区：电子'),'middle','w')+[228,240].map(x=>[60,85,110].map(y=>tx(x,y,'−','middle','w')).join('')).join('')+[262,274].map(x=>[60,85,110].map(y=>tx(x,y,'+','middle','w')).join('')).join('')+tx(250,30,T('depletion region','耗尽层'))+arrow(280,150,220,150)+tx(300,155,'E','start'),'p-n junction'),'Ionised atoms in the middle create a field from n to p.','中间的离化原子形成由N指向P的电场。'),
 EQ('I = I<sub>S</sub> (e<sup>qV/kT</sup> − 1)','The ideal diode equation.','理想二极管方程。'),pnCalc),
sec('mosfet',1,['The MOSFET: a switch with no moving parts','MOS管：没有活动部件的开关'],
 P('A {{mosfet}} opens a conducting channel when the gate voltage passes the {{vth}}. Tap the numbers to explore each part.','当栅压超过{{vth}}时，{{mosfet}}形成导电沟道。点数字了解各部分。'),
 FIG(mosFig(),'n-channel MOSFET cross-section (planar).','N沟道MOS管截面(平面型)。'),mosCalc,
 EQ('I<sub>D,sat</sub> = ½ μC<sub>ox</sub> (W/L) (V<sub>GS</sub> − V<sub>th</sub>)²','Saturation current in the long-channel model: wider and shorter means more current.','长沟道饱和电流：越宽越短，电流越大。')),
sec('cmos',2,['CMOS logic and power','CMOS逻辑与功耗'],
 P('A {{cmos}} inverter stacks a p-transistor on an n-transistor. One is on while the other is off, so current flows mainly while switching. Tap the input.','{{cmos}}反相器由上方的p管和下方的n管组成，一开一关，主要在翻转瞬间耗电。点输入试试。'),
 `<div class="fig" data-inv></div>`,
 EQ('P = α·C·V²·f + I<sub>leak</sub>·V','Switching power plus {{leakage}}.','动态功耗加{{leakage|漏电功耗}}。'),powerCalc),
sec('limits',3,['Why shrinking got hard','缩小为什么越来越难'],
 P('Dennard scaling shrank voltage along with size. It broke down around 2005 because threshold voltage cannot fall without leakage soaring: subthreshold current changes at best about 60 mV per tenfold at room temperature.','登纳德缩放让电压随尺寸一起下降。约2005年失效，因为阈值再降漏电会暴增：室温下亚阈值摆幅最好约60 mV/十倍电流。'),
 EQ('SS = ln(10) · (kT/q) · (1 + C<sub>dep</sub>/C<sub>ox</sub>) ≥ 60 mV/dec','Better gate control (FinFET, then GAA) pushes C<sub>dep</sub>/C<sub>ox</sub> toward zero.','更强的栅控(FinFET、GAA)使 C<sub>dep</sub>/C<sub>ox</sub> 趋近零。'),
 UL([['Short-channel effects: the drain starts to control the channel.','短沟道效应：漏端开始“抢走”对沟道的控制。'],['Tunnelling through very thin insulators.','超薄绝缘层的隧穿漏电。'],['Wire resistance and capacitance now limit speed as much as transistors do.','连线电阻电容对速度的限制已不亚于晶体管。'],['Power density caps clock speed, so designers add cores and accelerators.','功率密度限制了主频，于是改用多核和加速器。']]))
]);

/* ===== IC design ===== */
const flowSteps=[
 ['Specification','规格定义','What the chip must do, how fast, at what power, cost and size.','芯片要做什么、多快、功耗、成本和面积。'],
 ['Architecture','架构设计','Split into blocks: cores, caches, interconnect, memory controllers. Performance is modelled before any logic is written.','划分模块：核心、缓存、互连、内存控制器；写逻辑前先做性能建模。'],
 ['RTL coding','RTL编码','Engineers describe behaviour in SystemVerilog or VHDL.','工程师用SystemVerilog或VHDL描述行为。'],
 ['Verification','功能验证','Simulation (often UVM), formal proofs, emulation on big hardware. Often the largest share of the effort.','仿真(常用UVM)、形式化证明、硬件仿真器；通常是工作量最大的一环。'],
 ['Synthesis + DFT','综合与可测性设计','RTL becomes standard cells; scan chains and memory self-test are inserted.','RTL映射为标准单元，插入扫描链和存储自测。'],
 ['Floorplan + place','布局规划与摆放','Big blocks and power grid are placed, then millions of cells.','先放大模块和电源网络，再摆放数以百万计的单元。'],
 ['Clock tree + route','时钟树与布线','The clock is distributed with low skew; signals are wired through many metal layers.','以小偏斜分配时钟，再用多层金属布线。'],
 ['Sign-off','签核','Timing, power integrity, DRC and LVS checks across temperature and voltage corners.','在各温压工艺角检查时序、电源完整性、DRC与LVS。'],
 ['Tape-out','流片','Final layout (GDSII or OASIS) goes to the foundry to make masks.','最终版图(GDSII/OASIS)交给代工厂制作光罩。'],
 ['Bring-up','回片调试','First silicon returns months later and is tested, debugged and characterised.','数月后首批芯片回来，测试、调试、特性化。']];
const flowFig=()=>{let s='';flowSteps.forEach((f,i)=>{const col=i<5?0:1,row=i%5,x=col*255+10,y=row*62+10;HOT['f'+i]=[f[0],f[1],f[2],f[3]];
 s+=`<g class="hot" data-hot="f${i}" tabindex="0" role="button" aria-label="${f[0]}">${rc(x,y,225,40,col?'var(--top2)':'var(--acc)')}<text x="${x+112}" y="${y+25}" text-anchor="middle" style="fill:#fff;font-weight:700">${i+1}. ${T(f[0],f[1])}</text></g>`;
 if(row<4)s+=arrow(x+112,y+41,x+112,y+61)});s+=ln(122,298,122,312)+ln(122,312,250,312)+ln(250,312,250,30)+arrow(250,30,263,30);return svg(500,320,s,'design flow')};
const gatesBox=`<div class="fig" data-gates></div>`;
const staCalc=calc('sta',['Setup timing: how fast can the clock be?','建立时间：时钟能多快？'],[['cq','Flip-flop clock-to-Q (ps)','触发器时钟到输出 (ps)',10,100,1,30],['lg','Logic delay (ps)','组合逻辑延迟 (ps)',20,800,5,220],['su','Setup time (ps)','建立时间 (ps)',5,60,1,20],['sk','Clock skew, helping (ps)','时钟偏斜(有利) (ps)',-40,40,1,0]],v=>{const tm=v.cq+v.lg+v.su-v.sk;return {out:L(`Minimum period ${tm} ps, so maximum clock ${fmt(1000/tm)} GHz. Pipelining cuts the logic delay per stage.`,`最小周期 ${tm} ps，最高时钟 ${fmt(1000/tm)} GHz。流水线可缩短每级逻辑延迟。`)}});

chapter('design','#7a3fbf',['IC design','芯片设计'],['IC design','集成电路设计'],['How an idea becomes a layout with billions of transistors.','一个想法如何变成含数十亿晶体管的版图。'],[
sec('flow',1,['From specification to tape-out','从规格到流片'],
 P('A large chip takes hundreds of engineers two or more years. The steps loop back often. Tap a box.','一颗大芯片需要数百名工程师花两年以上，各步骤经常返工。点方框查看。'),
 FIG(flowFig(),'The digital design flow, using {{eda}} tools.','数字芯片设计流程，全程使用{{eda}}工具。')),
sec('gates',1,['Logic gates','逻辑门'],
 P('All digital logic can be built from NAND gates alone. Tap inputs A and B.','只用与非门就能搭出全部数字逻辑。点输入A和B。'),gatesBox,
 EG('A half adder adds two bits: Sum = A XOR B, Carry = A AND B. Chain full adders and you have a 64-bit adder.','半加器相加两个比特：和 = A异或B，进位 = A与B。串接全加器即得64位加法器。')),
sec('rtl',2,['RTL: describing hardware in code','RTL：用代码描述硬件'],
 P('{{rtl}} says what each register holds after every clock edge. {{synthesis}} turns it into a {{netlist}}.','{{rtl}}描述每个时钟沿后各寄存器的值；{{synthesis}}把它变成{{netlist}}。'),
 `<pre>// 8-bit counter with reset  带复位的8位计数器
module counter (
  input  logic       clk, rst_n, en,
  output logic [7:0] count
);
  always_ff @(posedge clk or negedge rst_n)
    if (!rst_n)  count <= 8'd0;
    else if (en) count <= count + 8'd1;
endmodule</pre>`),
sec('timing',3,['Timing closure','时序收敛'],
 P('A signal must travel from one flip-flop to the next within a clock period (setup), and not so fast that it overwrites data too soon (hold).','信号必须在一个时钟周期内从一个触发器到达下一个(建立)，又不能快到过早覆盖数据(保持)。'),
 EQ('T<sub>clk</sub> ≥ t<sub>cq</sub> + t<sub>logic</sub> + t<sub>setup</sub> − t<sub>skew</sub>'),EQ('t<sub>cq,min</sub> + t<sub>logic,min</sub> ≥ t<sub>hold</sub> + t<sub>skew</sub>','Hold violations cannot be fixed by slowing the clock.','保持时间违例无法靠降频解决。'),staCalc),
sec('styles',2,['Ways to build a chip','芯片实现方式'],
 TABLE([['Style','方式'],['What you design','设计内容'],['Up-front cost','前期成本'],['Best for','适用']],[
  [['Full custom','全定制'],['Every transistor','每个晶体管'],['Very high','极高'],['Memory, analog, critical paths','存储、模拟、关键通路']],
  [['Standard-cell {{asic}}','标准单元ASIC'],['RTL, then tools place cells','RTL，由工具摆放单元'],['High','高'],['High volume','大批量']],
  [['{{fpga}}','FPGA'],['RTL loaded onto ready hardware','RTL烧入现成硬件'],['Low','低'],['Prototypes, low volume','原型、小批量']]].map(r=>r.map((c,i)=>i===0?[terms(c[0]),zterms(c[1])]:c)))),
sec('analog',3,['Analog, IP and tools','模拟、IP与工具'],
 P('Analog and RF circuits handle continuous signals: amplifiers, data converters, clocks and radios. They depend on careful device matching and are still designed largely by hand. Most large chips also license {{ip}} such as CPU cores, USB, PCIe and memory interfaces, and use the foundry’s {{pdk}}.','模拟与射频电路处理连续信号：放大器、数据转换器、时钟和无线电，依赖器件匹配，仍以手工设计为主。大芯片通常还授权使用{{ip}}(CPU核、USB、PCIe、内存接口)，并依赖代工厂的{{pdk}}。'),
 CARDS([[['Synopsys, Cadence, Siemens EDA','新思、楷登、西门子EDA'],['The three main EDA suppliers.','三大EDA供应商。']],[['Arm and RISC-V','Arm与RISC-V'],['Arm licenses its instruction set and cores; RISC-V is an open instruction set.','Arm授权指令集和内核；RISC-V是开放指令集。']]]))
]);
