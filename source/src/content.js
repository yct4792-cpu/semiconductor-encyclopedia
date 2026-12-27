/* Semiconductor history content. Every text is [English, 中文]. */
const D = {};
D.eras = [
 ["sci","1833–1946",["The science","科学奠基"],[
  ["1833",["Faraday finds an odd material","法拉第发现怪材料"],["Silver sulfide conducts better when heated, the opposite of a metal. It is the first recorded semiconductor behaviour.","硫化银越热导电越好，和金属相反。这是最早记录到的半导体现象。"]],
  ["1874",["Braun's one-way current","布劳恩的单向电流"],["Ferdinand Braun sees current pass more easily one way through metal sulfide crystals: the first rectifier.","布劳恩发现电流通过金属硫化物晶体时偏向一个方向：最早的整流器。"]],
  ["1886",["Germanium is discovered","发现锗"],["Clemens Winkler isolates germanium, the material of the first transistors.","温克勒分离出锗，它后来成为第一批晶体管的材料。"]],
  ["1901",["Crystal detectors","晶体检波器"],["J.C. Bose files a patent for a galena detector. Pickard patents a silicon detector in 1906. Early radios use them.","博斯为方铅矿检波器申请专利，皮卡德1906年申请硅检波器专利。早期收音机靠它们。"]],
  ["1904",["Vacuum tubes take over","真空管时代"],["Fleming's diode (1904) and De Forest's triode (1906) run electronics for 40 years: big, hot and fragile.","弗莱明二极管(1904)和德福雷斯特三极管(1906)统治电子工业约40年：大、热、易坏。"]],
  ["1925",["A transistor on paper","纸上的晶体管"],["Julius Lilienfeld files patents for a field-effect device. Materials are too impure to build it.","利林费尔德为场效应器件申请专利，但当时材料纯度不够，做不出来。"]],
  ["1931",["Band theory","能带理论"],["Alan Wilson uses quantum mechanics to explain why some solids are semiconductors.","威尔逊用量子力学解释了半导体为什么是半导体。"]],
  ["1940",["The p-n junction","发现PN结"],["Russell Ohl at Bell Labs finds that a cracked silicon sample makes voltage under light: two differently doped regions meet.","贝尔实验室的奥尔发现一块有裂缝的硅受光会产生电压：两种掺杂区域相接。"]]
 ]],
 ["tr","1947–1959",["Transistor and IC","晶体管与集成电路"],[
  ["1947",["First transistor","第一只晶体管"],["In December, Bardeen and Brattain at Bell Labs amplify a signal with a germanium point-contact transistor. Shockley designs the sturdier junction transistor weeks later. The three share the 1956 Nobel Prize.","12月，贝尔实验室的巴丁和布拉顿用锗点接触晶体管放大了信号。几周后肖克利设计出更可靠的结型晶体管。三人分享1956年诺贝尔奖。"],1],
  ["1954",["Silicon transistors","硅晶体管"],["Bell Labs and then Texas Instruments make silicon transistors; TI sells them first. Silicon survives heat better than germanium and wins.","贝尔实验室和德州仪器先后做出硅晶体管，TI率先量产。硅比锗耐热，最终胜出。"]],
  ["1956",["Shockley moves west","肖克利西迁"],["Shockley opens his lab in Mountain View, near Stanford. It plants silicon in what becomes Silicon Valley.","肖克利在斯坦福附近的山景城开实验室，把“硅”带到了后来的硅谷。"]],
  ["1957",["The Traitorous Eight","“八叛逆”"],["Eight engineers quit Shockley's lab and found Fairchild Semiconductor, including Noyce, Moore and Hoerni. Fairchild's alumni later start dozens of chip firms.","八位工程师离开肖克利，创办仙童半导体，其中有诺伊斯、摩尔和霍尼。仙童出来的人后来创办了几十家芯片公司。"],1],
  ["1958",["Kilby's integrated circuit","基尔比的集成电路"],["At TI, Jack Kilby builds a whole circuit in one piece of germanium.","TI的基尔比在一块锗上做出完整电路。"],1],
  ["1959",["Planar process and Noyce's chip","平面工艺与诺伊斯的芯片"],["Hoerni's planar process protects the surface with oxide. Noyce uses it to wire a silicon chip that can be mass produced.","霍尼的平面工艺用氧化层保护表面，诺伊斯借此做出可量产的硅集成电路。"],1],
  ["1959",["MOSFET","MOS场效应管"],["Atalla and Kahng at Bell Labs invent the MOSFET (shown in 1960). It becomes the most manufactured device in history.","贝尔实验室的阿塔拉和姜大元发明MOSFET(1960年发布)，它成为人类制造数量最多的器件。"],1]
 ]],
 ["si","1961–1979",["Silicon Valley","硅谷时代"],[
  ["1961",["Chips go on sale","芯片开始出售"],["Fairchild ships commercial ICs. Missile and Apollo programmes are the first big buyers.","仙童出货商用集成电路，导弹和阿波罗计划是最早的大客户。"]],
  ["1963",["CMOS","CMOS电路"],["Wanlass and Sah show a logic style that uses almost no power when idle. It takes over in the 1980s.","万拉斯和萨支唐提出静态几乎不耗电的逻辑结构，1980年代成为主流。"]],
  ["1965",["Moore's law","摩尔定律"],["Gordon Moore predicts the number of components on a chip will double every year; in 1975 he revises it to every two years. It is an industry target, not a law of physics.","摩尔预测芯片上的元件数每年翻倍，1975年改为约每两年。它是行业目标，不是物理定律。"],1],
  ["1967",["DRAM and floating gate","DRAM与浮栅"],["Dennard files the one-transistor DRAM cell. Kahng and Sze show the floating gate, the root of flash memory.","登纳德申请单管DRAM单元专利；姜大元和施敏提出浮栅，是闪存的源头。"]],
  ["1968",["Intel is founded","英特尔成立"],["Noyce and Moore leave Fairchild to start Intel; Andy Grove joins at once. Jerry Sanders starts AMD in 1969.","诺伊斯和摩尔离开仙童创办英特尔，格鲁夫随即加入。桑德斯1969年创办AMD。"],1],
  ["1970",["Intel 1103 memory","Intel 1103存储器"],["The first successful commercial DRAM starts replacing magnetic core memory.","首款成功的商用DRAM开始取代磁芯存储。"]],
  ["1971",["Intel 4004","Intel 4004"],["A processor on one chip, about 2,300 transistors. Designed by Faggin, Hoff, Mazor and Shima.","单芯片处理器，约2300个晶体管。由法金、霍夫、梅泽尔和嶋正利设计。"],1],
  ["1972",["Intel comes to Penang","英特尔落户槟城"],["Intel opens its first offshore assembly plant in Penang. Malaysia grows into a world centre for assembly and test.","英特尔在槟城开设首个海外封装厂，马来西亚逐步成为全球封测重镇。"],1],
  ["1974",["Dennard scaling","登纳德缩放"],["Smaller transistors run faster at the same power density. The free ride lasts about 30 years.","晶体管越小越快，功率密度不变。这个“免费午餐”持续约30年。"]],
  ["1978",["8086 and Micron","8086与美光"],["Intel's 8086 starts the x86 line. Micron is founded in Boise.","英特尔8086开启x86架构；美光在博伊西成立。"]]
 ]],
 ["glo","1980–1999",["Going global","全球化分工"],[
  ["1980",["Flash memory","闪存"],["Fujio Masuoka at Toshiba invents flash (presented 1984). It later powers phones and SSDs.","东芝的舛冈富士雄发明闪存(1984年发表)，日后支撑手机和固态硬盘。"]],
  ["1981",["IBM PC","IBM个人电脑"],["IBM picks Intel's 8088. x86 becomes the PC standard.","IBM选用英特尔8088，x86成为PC标准。"]],
  ["1983",["Samsung bets on DRAM","三星押注DRAM"],["Lee Byung-chul commits Samsung to memory. By 1992–93 it leads the world.","李秉喆决定进军存储器，1992–93年三星登顶。"]],
  ["1984",["ASML starts","ASML成立"],["A small Philips and ASM International venture in the Netherlands. It later becomes the only maker of EUV machines.","飞利浦与ASM在荷兰的小合资公司，日后成为唯一的EUV光刻机供应商。"],1],
  ["1985",["Japan wins memory","日本赢得存储战"],["Japanese makers overtake the US in DRAM. Intel quits DRAM to focus on processors.","日本厂商在DRAM超过美国，英特尔退出DRAM，专注处理器。"]],
  ["1986",["US–Japan chip agreement","美日半导体协议"],["Trade pressure on Japan changes the balance; Korea gains ground.","对日贸易压力改变格局，韩国趁势崛起。"]],
  ["1987",["TSMC and the foundry model","台积电与代工模式"],["Morris Chang starts a company that only makes other firms' designs. It lets fabless designers exist.","张忠谋创办只替别人代工的公司，让“无晶圆厂”设计公司得以存在。"],1],
  ["1990",["Arm is founded","Arm成立"],["A low-power processor design company in Cambridge. Its designs now sit in nearly all phones.","剑桥的低功耗处理器IP公司，如今几乎所有手机都用它的架构。"]],
  ["1993",["Pentium and Nvidia","奔腾与英伟达"],["Intel launches Pentium. Jensen Huang, Chris Malachowsky and Curtis Priem start Nvidia.","英特尔推出奔腾；黄仁勋等三人创办英伟达。"]],
  ["1997",["Copper wiring","铜互连"],["IBM brings copper interconnects to production, replacing aluminium in advanced chips.","IBM将铜互连投入生产，取代先进芯片中的铝线。"]],
  ["1999",["The GPU","GPU登场"],["Nvidia markets GeForce 256 as the first GPU.","英伟达以“首款GPU”名义推出GeForce 256。"]]
 ]],
 ["mob","2000–2019",["Mobile and the physics wall","移动时代与物理极限"],[
  ["2000",["Dot-com peak, SMIC starts","互联网泡沫与中芯国际"],["Chip sales top $200B then fall by about a third in 2001. SMIC is founded in Shanghai.","芯片销售额突破2000亿美元后，2001年下跌约三分之一。中芯国际在上海成立。"]],
  ["2003",["Strained silicon","应变硅"],["Once shrinking alone stops helping, new tricks and materials carry progress. Intel uses strained silicon at 90 nm.","单靠缩小不够了，改靠新结构和新材料。英特尔90纳米采用应变硅。"]],
  ["2006",["CUDA","CUDA"],["Nvidia opens its GPUs to general computing. This later becomes the base of the AI boom.","英伟达让GPU做通用计算，成为日后AI浪潮的根基。"],1],
  ["2007",["High-k metal gate and iPhone","高k金属栅与iPhone"],["Intel replaces the leaking silicon-oxide gate insulator at 45 nm. The iPhone starts the smartphone era.","英特尔45纳米用高k材料替换漏电的二氧化硅栅介质；iPhone开启智能手机时代。"]],
  ["2009",["AMD goes fabless","AMD剥离晶圆厂"],["AMD's fabs become GlobalFoundries.","AMD的工厂独立为格芯。"]],
  ["2011",["FinFET","FinFET立体晶体管"],["Intel announces 3D 'Tri-Gate' transistors at 22 nm, shipping in 2012.","英特尔宣布22纳米3D三栅晶体管，2012年出货。"],1],
  ["2012",["AlexNet","AlexNet"],["A neural network trained on two gaming GPUs wins ImageNet by a wide margin.","用两张游戏显卡训练的神经网络以大优势赢得ImageNet。"]],
  ["2016",["Custom AI chips","专用AI芯片"],["Google reveals its TPU. Big cloud firms start designing their own silicon.","谷歌公开TPU，云巨头开始自研芯片。"]],
  ["2019",["EUV reaches volume; Huawei listed","EUV量产与华为清单"],["13.5 nm extreme ultraviolet light enters high-volume production. The US adds Huawei to its Entity List.","13.5纳米极紫外光刻进入量产；美国把华为列入实体清单。"],1]
 ]],
 ["ai","2020–2026",["AI and geopolitics","AI与地缘政治"],[
  ["2020",["Shortage and Apple M1","缺芯与苹果M1"],["A pandemic-era shortage halts car lines. Apple moves Macs to its own Arm chips. US rules cut Huawei off from TSMC.","疫情期间缺芯，汽车停线；苹果Mac改用自研Arm芯片；美国新规切断华为与台积电。"]],
  ["2022",["CHIPS Act, export controls, ChatGPT","芯片法案、出口管制、ChatGPT"],["The US funds domestic fabs (August), restricts advanced chips and tools to China (October), and ChatGPT sets off demand for AI chips (November).","美国8月立法补贴本土晶圆厂，10月限制对华先进芯片和设备，11月ChatGPT点燃AI芯片需求。"],1],
  ["2023",["Huawei's 7 nm phone","华为7纳米手机"],["The Mate 60 Pro shows SMIC can make 7 nm-class chips without EUV. Japan and the Netherlands tighten equipment exports.","Mate 60 Pro显示中芯不用EUV也能做7纳米级芯片；日本和荷兰收紧设备出口。"]],
  ["2025",["Intel resets","英特尔重整"],["Lip-Bu Tan becomes CEO (March). SoftBank and Nvidia invest, and the US government takes about a 10% stake.","陈立武3月出任CEO；软银和英伟达入股，美国政府取得约10%股份。"],1],
  ["2025",["The 2 nm class arrives","2纳米级量产"],["TSMC starts N2 volume production and Intel ramps 18A. Both use gate-all-around nanosheets; 18A adds backside power.","台积电N2量产，英特尔18A爬坡。两者都用环绕栅极纳米片，18A还加入背面供电。"],1],
  ["Jan 2026",["US chip tariff","美国芯片关税"],["A 25% Section 232 tariff on certain advanced computing chips, with exemptions for US uses such as data centres.","对部分先进算力芯片加征25%的232条款关税，美国本土数据中心等用途豁免。"]],
  ["Jul 2026",["High-NA EUV makes products","High-NA EUV出产品"],["ASML says Intel is using High-NA EUV on some 18A layers of Panther Lake, the first high-volume logic product made with it.","ASML宣布英特尔在Panther Lake的部分18A层使用High-NA EUV，是首个量产逻辑产品。"],1],
  ["Nov 2026",["Intel's first outside 18A customer","18A首个外部客户"],["Intel announces an external customer for 18A-P. It has not named the company.","英特尔宣布18A-P拿到首个外部客户，未公布名字。"]],
  ["Dec 2026",["Truce extended, new export law passes","休战延长、出口法案通过"],["The US and China extend their trade truce to 10 July 2027. Congress passes a new chip export control bill; the reports I read did not yet show it signed.","中美贸易休战延至2027年7月10日；美国国会通过新的芯片出口管制法案，我查到的报道还未显示已签署。"]]
 ]]
];

D.people = [
 ["William Shockley","肖克利","1910–1989",["Junction transistor; his lab seeded Silicon Valley. His later views on race and eugenics were widely condemned.","结型晶体管发明人，其实验室催生硅谷；晚年的种族与优生言论广受谴责。"]],
 ["John Bardeen","巴丁","1908–1991",["Co-invented the transistor; the only person with two physics Nobels.","晶体管共同发明人，唯一两次获诺贝尔物理学奖者。"]],
 ["Walter Brattain","布拉顿","1902–1987",["The experimenter who made the first transistor work.","让第一只晶体管工作起来的实验高手。"]],
 ["Jack Kilby","基尔比","1923–2005",["First integrated circuit at TI; Nobel 2000.","TI首块集成电路；2000年诺贝尔奖。"]],
 ["Robert Noyce","诺伊斯","1927–1990",["Practical silicon IC; co-founded Fairchild and Intel.","实用硅集成电路；仙童和英特尔联合创始人。"]],
 ["Gordon Moore","摩尔","1929–2023",["Moore's law; co-founded Fairchild and Intel.","摩尔定律；仙童和英特尔联合创始人。"]],
 ["Jean Hoerni","霍尼","1924–1997",["Planar process, still the basis of chip making.","平面工艺，至今仍是制造基础。"]],
 ["Andy Grove","格鲁夫","1936–2016",["Led Intel out of memory into processors; 'Only the paranoid survive'.","带英特尔从存储转向处理器；名言“只有偏执狂才能生存”。"]],
 ["Mohamed Atalla & Dawon Kahng","阿塔拉与姜大元","MOSFET",["Invented the transistor type in almost every chip today.","发明了今天几乎所有芯片里的晶体管类型。"]],
 ["Robert Dennard","登纳德","1932–2024",["One-transistor DRAM and the scaling rules.","单管DRAM与缩放定律。"]],
 ["Federico Faggin","法金","1941–",["Silicon-gate technology and the 4004; later founded Zilog.","硅栅技术与4004；后创办Zilog。"]],
 ["Carver Mead & Lynn Conway","米德与康威","VLSI",["Wrote the design method that let many engineers design big chips.","建立让大批工程师能设计大芯片的方法学。"]],
 ["Morris Chang","张忠谋","1931–",["Invented the pure-play foundry with TSMC.","以台积电开创纯代工模式。"]],
 ["Lee Byung-chul","李秉喆","1910–1987",["Took Samsung into chips.","带领三星进入芯片业。"]],
 ["Fujio Masuoka","舛冈富士雄","1943–",["Inventor of flash memory.","闪存发明人。"]],
 ["Sophie Wilson","苏菲·威尔逊","1957–",["Designed the first Arm instruction set.","设计了最早的Arm指令集。"]],
 ["Jensen Huang","黄仁勋","1963–",["Nvidia co-founder and CEO; GPUs into AI computing.","英伟达联合创始人兼CEO，把GPU带进AI计算。"]],
 ["Lisa Su","苏姿丰","1969–",["AMD CEO since 2014; turned the company around.","2014年起任AMD CEO，带公司翻身。"]],
 ["Martin van den Brink","范登布林克","ASML",["Drove ASML's lithography roadmap to EUV.","主导ASML光刻路线直至EUV。"]],
 ["Lip-Bu Tan","陈立武","Intel CEO",["Born in Malaysia; former Cadence CEO; leads Intel since March 2025.","生于马来西亚，曾任Cadence CEO，2025年3月起执掌英特尔。"]]
];

/* family tree: [name, note en, note zh, children] */
D.tree = ["Bell Labs",["1947 transistor, licensed widely from 1952","1947年晶体管，1952年起广泛授权"],[
  ["Shockley Semiconductor",["1956","1956"],[
    ["Fairchild",["1957, the Traitorous Eight","1957，八叛逆"],[
      ["Intel",["1968, Noyce and Moore","1968，诺伊斯与摩尔"],[["Zilog",["1974, Faggin","1974，法金"],[]]]],
      ["AMD",["1969, Sanders","1969，桑德斯"],[["GlobalFoundries",["2009 spin-off","2009分拆"],[]]]],
      ["National Semiconductor",["rebuilt from 1967 under Sporck","1967年起由Sporck重整"],[]],
      ["LSI Logic",["1980, Corrigan","1980，Corrigan"],[]],
      ["Kleiner Perkins",["1972 venture firm, Kleiner","1972年风投，Kleiner"],[]]
    ]]
  ]],
  ["Texas Instruments",["licensee; Kilby's IC 1958","获授权；1958基尔比IC"],[
    ["TSMC",["1987, Morris Chang (ex-TI); Philips invested","1987，张忠谋(曾任职TI)，飞利浦投资"],[]],
    ["SMIC",["2000, Richard Chang (ex-TI)","2000，张汝京(曾任职TI)"],[]]
  ]],
  ["Sony",["licensee; transistor radios","获授权；晶体管收音机"],[]]
]];

D.shapes = [
 ["planar",["Planar","平面"],["1960s–2011","1960年代–2011"],["The gate sits on top of a flat channel.","栅极盖在平面沟道上方。"]],
 ["fin",["FinFET","鳍式"],["2012–","2012起"],["The channel stands up as a fin; the gate wraps three sides.","沟道立成鳍片，栅极包三面。"]],
 ["gaa",["Gate-all-around","环绕栅极"],["2022–","2022起"],["Stacked sheets, wrapped on all four sides. Samsung shipped first at 3 nm; 2 nm and 18A use it.","堆叠纳米片，四面包裹。三星3纳米首发，2纳米与18A采用。"]],
 ["cfet",["CFET","互补堆叠"],["2030s (forecast)","2030年代(预测)"],["n-type stacked on p-type to save area.","n管叠在p管上以省面积。"]]
];

D.basics = [
 [["Semiconductor","半导体"],["A material between conductor and insulator. Electrons need a small energy jump (the band gap) to move; silicon's is 1.12 eV.","导电性介于导体与绝缘体之间。电子需跨过一个小能隙才能移动，硅约1.12 eV。"]],
 [["Doping","掺杂"],["Adding a few impurity atoms. Phosphorus gives extra electrons (n-type); boron leaves holes (p-type).","掺入少量杂质：磷带来多余电子(n型)，硼留下空穴(p型)。"]],
 [["p-n junction","PN结"],["Where the two types meet, current flows one way. This makes diodes, LEDs and solar cells.","两型相接处电流单向通过，构成二极管、LED和太阳能电池。"]],
 [["MOSFET","MOS管"],["A voltage on the gate opens or closes a channel: an electrically controlled switch with two states, 1 and 0.","栅极电压打开或关闭沟道：一个电控开关，即1和0。"]],
 [["Logic","逻辑电路"],["Pairs of switches make gates; billions of gates make a processor.","开关组成逻辑门，数十亿个门组成处理器。"]],
 [["'2 nm' is a name","“2纳米”只是代号"],["Node names no longer measure any one feature. Compare density, speed and power instead.","节点名称已不对应任何实际尺寸，应比较密度、速度和功耗。"]]
];

/* step, what, tools/companies */
D.flow = [
 [["Sand to silicon","沙到硅"],["Quartz is refined to 99.999999999% (11N) polysilicon.","石英提纯为11个9的多晶硅。"],"Wacker, Hemlock, Tongwei"],
 [["Crystal and wafer","拉晶与晶圆"],["A single crystal ingot is pulled (Czochralski), sliced and polished. 300 mm is the leading size.","直拉单晶硅锭，切片抛光，主流为300毫米。"],"Shin-Etsu, SUMCO, GlobalWafers"],
 [["Design and masks","设计与光罩"],["Engineers design with EDA software; the pattern is written onto masks.","用EDA软件设计，图形写到光罩上。"],"Synopsys, Cadence, Siemens EDA; Toppan, DNP"],
 [["Deposition and oxidation","沉积与氧化"],["Thin films are grown or laid down, some one atomic layer at a time.","生长或沉积薄膜，有的一次一个原子层。"],"Applied Materials, Lam, Tokyo Electron, ASM"],
 [["Lithography","光刻"],["Light prints the pattern into photoresist. The most expensive step.","用光把图形印到光刻胶上，最昂贵的一步。"],"ASML, Nikon, Canon; resist: JSR, TOK"],
 [["Etch","刻蚀"],["Plasma removes material where the pattern says.","等离子体按图形去除材料。"],"Lam, Tokyo Electron, Applied Materials, AMEC"],
 [["Implant and anneal","离子注入与退火"],["Dopants are fired in and then activated by heat.","打入掺杂原子，再加热激活。"],"Applied Materials, Axcelis"],
 [["Polish and wire","抛光与布线"],["CMP flattens the wafer; many layers of metal connect the transistors. Steps 4–8 repeat hundreds to thousands of times.","化学机械抛光整平，多层金属连线。第4–8步重复数百至上千次。"],"Applied Materials, Ebara"],
 [["Inspect and test","检测与测试"],["Defects are found and each die is probed. Yield is the share that works.","查缺陷、逐颗测试，良率即合格比例。"],"KLA, ASML, Advantest, Teradyne"],
 [["Package and ship","封装与出货"],["Dies are cut, joined and sealed. Advanced packaging now links many chiplets and HBM memory.","切割、互连、封装。先进封装把多个小芯片和HBM拼在一起。"],"ASE, Amkor, TSMC, Intel; Penang and Kulim are key sites"]
];

D.litho = [
 ["g-line","436 nm","1970s–80s"],["i-line","365 nm","1980s–90s"],["KrF","248 nm","1990s"],["ArF","193 nm","2000s"],["ArF immersion","193 nm + water","2007–"],["EUV","13.5 nm, NA 0.33","2019–"],["High-NA EUV","13.5 nm, NA 0.55","2026– (first products)"]
];

D.materials = [
 ["Si",["Silicon: cheap, plentiful, good oxide. The great majority of chips.","硅：便宜、丰富、氧化层好，绝大多数芯片用它。"]],
 ["Ge / SiGe",["Germanium: the first transistors; SiGe now speeds up channels.","锗：最早的晶体管材料；硅锗用来提升沟道速度。"]],
 ["GaAs, InP",["Radio front-ends, lasers and optical links.","射频前端、激光器与光通信。"]],
 ["GaN",["Fast chargers, radar, blue and white LEDs.","快充、雷达、蓝光与白光LED。"]],
 ["SiC",["High voltage power: electric cars, solar inverters.","高压功率器件：电动车、光伏逆变器。"]],
 ["2D (MoS₂…)",["Atom-thin channels, a research candidate for the 2040s.","原子级薄沟道，2040年代的研究候选。"]],
 [["Also needed","还需要"],["Ultra-pure water and gases, neon, photoresists, copper, cobalt, ruthenium, rare earths for polishing and magnets.","超纯水与气体、氖气、光刻胶、铜、钴、钌，以及用于抛光和磁体的稀土。"]]
];

D.types = [
 [["Logic","逻辑"],["CPU, GPU, AI accelerators, FPGA, ASIC, phone SoC","CPU、GPU、AI加速器、FPGA、ASIC、手机SoC"]],
 [["Memory","存储"],["DRAM (working memory), NAND flash (storage), HBM (stacked DRAM for AI), SRAM (on-chip)","DRAM(运行内存)、NAND闪存(储存)、HBM(AI用堆叠内存)、SRAM(片上)"]],
 [["Micro","微控制器"],["MCUs in cars, appliances and toys","汽车、家电、玩具里的MCU"]],
 [["Analog","模拟"],["Power management, amplifiers, data converters","电源管理、放大器、数据转换"]],
 [["Power discrete","功率分立"],["MOSFETs, IGBTs, SiC and GaN devices","MOSFET、IGBT、SiC与GaN器件"]],
 [["Sensors and opto","传感与光电"],["Image sensors, MEMS, LEDs, lasers","图像传感器、MEMS、LED、激光器"]]
];

D.layers = [
 [["Design software and IP","设计软件与IP"],"Synopsys, Cadence, Siemens EDA, Arm",["Mostly US and UK","以美英为主"]],
 [["Chip design (fabless)","芯片设计(无厂)"],"Nvidia, AMD, Broadcom, Qualcomm, MediaTek, Apple, HiSilicon",["US, Taiwan, China","美、台、中"]],
 [["Equipment","设备"],"ASML, Applied Materials, Lam, Tokyo Electron, KLA",["Netherlands, US, Japan","荷、美、日"]],
 [["Materials","材料"],"Shin-Etsu, SUMCO, JSR, TOK, Merck, Entegris",["Japan leads","日本领先"]],
 [["Wafer fabrication","晶圆制造"],"TSMC, Samsung, Intel, SMIC, UMC, GlobalFoundries",["Leading edge mostly in Taiwan","最先进产能多在台湾"]],
 [["Memory","存储制造"],"Samsung, SK hynix, Micron, Kioxia, CXMT, YMTC",["Korea leads","韩国领先"]],
 [["Assembly, test, packaging","封装测试"],"ASE, Amkor, JCET, Intel; Inari, Unisem (Malaysia)",["Taiwan, China, Malaysia","台、中、马"]],
 [["Customers","下游客户"],"Cloud, phones, PCs, cars, industry, defence",["Worldwide","全球"]]
];

/* name, founded, home, model, note */
D.cos = [
 ["Intel",1968,"US","IDM + Foundry",["x86 CPUs; rebuilding process leadership with 18A and 14A; sells manufacturing and packaging to others. Intel has said Tesla agreed to use 14A.","x86处理器；靠18A和14A重夺制程领先，对外提供代工与封装。英特尔称特斯拉已同意采用14A。"]],
 ["TSMC",1987,"Taiwan","Foundry",["Makes most of the world's advanced chips.","全球多数先进芯片由它制造。"]],
 ["Samsung",1969,"Korea","IDM + Foundry",["Long the largest memory maker; second in foundry.","长期的存储龙头，代工第二。"]],
 ["SK hynix",1983,"Korea","Memory",["Early leader in HBM for AI.","AI用HBM的先行者。"]],
 ["Micron",1978,"US","Memory",["The main US memory maker.","美国主要存储厂。"]],
 ["Nvidia",1993,"US","Fabless",["AI accelerators and the CUDA software base.","AI加速器与CUDA生态。"]],
 ["AMD",1969,"US","Fabless",["CPUs and GPUs; main rival to Intel and Nvidia.","CPU与GPU，英特尔和英伟达的主要对手。"]],
 ["Broadcom",1991,"US","Fabless",["Networking and custom AI chips.","网络芯片与定制AI芯片。"]],
 ["Qualcomm",1985,"US","Fabless",["Phone processors and modems.","手机处理器与基带。"]],
 ["MediaTek",1997,"Taiwan","Fabless",["High-volume phone and device chips.","大量出货的手机与设备芯片。"]],
 ["Apple",1976,"US","Fabless (in-house)",["Designs its own A and M series.","自研A系列与M系列。"]],
 ["Arm",1990,"UK","IP",["Licenses processor designs.","授权处理器架构。"]],
 ["ASML",1984,"Netherlands","Equipment",["Only supplier of EUV lithography.","EUV光刻机唯一供应商。"]],
 ["Applied Materials",1967,"US","Equipment",["Broadest range of fab tools.","产品线最广的设备商。"]],
 ["Lam Research",1980,"US","Equipment",["Etch and deposition.","刻蚀与沉积。"]],
 ["Tokyo Electron",1963,"Japan","Equipment",["Coaters/developers, etch, deposition.","涂胶显影、刻蚀、沉积。"]],
 ["KLA",1975,"US","Equipment",["Inspection and measurement.","检测与量测。"]],
 ["Texas Instruments",1930,"US","IDM",["Analog leader; birthplace of the IC.","模拟龙头，集成电路诞生地。"]],
 ["Infineon",1999,"Germany","IDM",["Car and power chips; big site in Kulim.","车用与功率芯片，居林有大厂。"]],
 ["SMIC",2000,"China","Foundry",["China's largest foundry.","中国大陆最大代工厂。"]],
 ["Huawei / HiSilicon",2004,"China","Fabless+",["Leads China's push for a domestic chain.","带动中国本土产业链。"]]
];

/* Q3 2026 foundry revenue share, TrendForce 10 Dec 2026 */
D.share = [["TSMC",74],["Samsung",5.4],["SMIC",5.1],["UMC",3.7],["GlobalFoundries",3],["Huahong",2.2]];

/* name, lat, lon, note */
D.hubs = [
 ["Silicon Valley",37.4,-122.0,["Birthplace; design, EDA, Intel HQ, Nvidia, AMD.","发源地；设计、EDA、英特尔总部、英伟达、AMD。"]],
 ["Oregon",45.5,-122.9,["Intel's main process development site.","英特尔主要制程研发基地。"]],
 ["Arizona",33.4,-112.0,["Intel 18A fabs; TSMC's US fabs.","英特尔18A工厂；台积电美国厂。"]],
 ["Texas",30.3,-97.7,["TI; Samsung's Austin and Taylor fabs.","TI；三星奥斯汀与泰勒厂。"]],
 ["New York",43.0,-74.0,["GlobalFoundries, Albany research; Micron's planned megafab.","格芯、奥尔巴尼研发；美光规划大厂。"]],
 ["Veldhoven, NL",51.4,5.4,["ASML.","ASML。"]],
 ["Dresden",51.05,13.7,["Europe's biggest chip cluster; a TSMC joint-venture fab is being built.","欧洲最大芯片集群；台积电合资厂在建。"]],
 ["Israel",31.8,34.9,["Intel Kiryat Gat fab; many design centres.","英特尔Kiryat Gat厂；大量设计中心。"]],
 ["India",22.3,72.2,["New fabs and packaging in Gujarat.","古吉拉特新建晶圆与封装项目。"]],
 ["Shanghai",31.2,121.5,["SMIC, Huahong, equipment makers.","中芯、华虹与设备商。"]],
 ["Hsinchu",24.8,121.0,["TSMC, UMC, MediaTek.","台积电、联电、联发科。"]],
 ["Korea",37.2,127.1,["Samsung and SK hynix memory.","三星与SK海力士存储。"]],
 ["Japan",35.7,139.7,["Materials, equipment; TSMC Kumamoto, Rapidus Hokkaido.","材料与设备；台积电熊本、Rapidus北海道。"]],
 ["Penang & Kulim",5.35,100.4,["Intel, AMD, Micron, Infineon; assembly and test hub.","英特尔、AMD、美光、英飞凌；封测重镇。"]],
 ["Singapore",1.35,103.8,["GlobalFoundries, Micron, UMC fabs.","格芯、美光、联电工厂。"]],
 ["Vietnam",10.8,106.7,["Intel's large assembly and test plant.","英特尔大型封测厂。"]]
];

D.policy = [
 [["United States","美国"],["CHIPS Act subsidies (2022), export controls on China (2022 onward), 25% tariff on some advanced chips (Jan 2026), a new export control bill passed in Dec 2026, and a stake in Intel.","芯片法案补贴(2022)、对华出口管制(2022起)、部分先进芯片25%关税(2026年1月)、2026年12月通过新出口管制法案，并持股英特尔。"]],
 [["China","中国"],["Heavy state funding for a domestic chain. It can restrict gallium, germanium and rare earths; its October 2025 rare earth curbs are suspended to 10 July 2027. A home-grown EUV prototype has been reported, not proven.","国家大力扶持本土产业链。可限制镓、锗和稀土；2025年10月的稀土管制暂停至2027年7月10日。国产EUV原型机仅见报道，未经证实。"]],
 [["Taiwan","台湾"],["Holds most leading-edge capacity; this 'silicon shield' is also the industry's biggest single risk.","握有多数最先进产能；这面“硅盾”也是全行业最大单点风险。"]],
 [["Korea, Japan","韩国、日本"],["Korea backs memory clusters; Japan funds TSMC Kumamoto and its own Rapidus.","韩国扶持存储集群；日本补贴台积电熊本厂和本土Rapidus。"]],
 [["Europe, India","欧洲、印度"],["EU Chips Act (2023); India subsidises its first fabs and packaging plants.","欧盟芯片法案(2023)；印度补贴首批晶圆与封测厂。"]],
 [["Malaysia","马来西亚"],["About 13% of world assembly, test and packaging. The National Semiconductor Strategy (2024) aims to move up into design and advanced packaging.","约占全球封测13%。2024年国家半导体战略目标是向设计与先进封装升级。"]]
];

/* USD billion. kind: a = approximate history (not re-checked), c = checked, f = forecast */
D.market = [[1990,51,"a"],[1995,144,"a"],[2000,204,"a"],[2001,139,"a"],[2005,227,"a"],[2009,226,"a"],[2010,298,"a"],[2015,335,"a"],[2018,469,"a"],[2019,412,"a"],[2021,556,"a"],[2023,527,"a"],[2024,630,"a"],[2025,796,"c"],[2026,1803,"f"],[2027,2599,"f"]];
/* category 2025, 2026F, 2027F */
D.cats = [[["Memory","存储"],230,1023,1535],[["Logic","逻辑"],300,465,691],[["Micro","微处理/控制"],85,107,143],[["Analog","模拟"],87,104,116],[["Discrete, opto, sensors","分立、光电、传感"],95,104,114]];
D.cycles = [["1985",["PC slump and Japan price war","PC低迷与日本价格战"]],["2001",["Dot-com bust","互联网泡沫破裂"]],["2009",["Global financial crisis","全球金融危机"]],["2019",["Memory glut","存储过剩"]],["2023",["Post-pandemic inventory glut","疫情后库存过剩"]]];

/* roadmap: maker, [year, text] ; status text */
D.road = [
 ["TSMC",[["2025","N2"],["2027","A16"],["2028","N2U, A14"],["2029","A13, A12"]]],
 ["Intel",[["2025","18A"],["2026","18A-P (risk, June)"],["2027–28","14A risk"],["2028–29","14A volume"]]],
 ["Samsung",[["2025","SF2"],["2027","SF2 variants"],["2029","SF1.4*"]]],
 ["Rapidus",[["FY2027","2 nm standard"],["FY2028+","2 nm high-performance"],["later","1.4 nm"]]]
];
D.imec = [["2025","N2","Nanosheet"],["2028","A14","Nanosheet"],["2031","A10","Nanosheet"],["2034","A7","CFET"],["2037","A5","CFET"],["2040","A3","CFET"],["2043","A2","2D FET"],["2046","<A2","2D CFET"]];

D.next = [
 [["Advanced packaging and chiplets","先进封装与小芯片"],["Now",  "现在"],["Many small dies act as one chip. Packaging capacity limits AI supply.","多颗小芯片当一颗用；封装产能限制AI供货。"]],
 [["Backside power","背面供电"],["2025–27","2025–27"],["Power wires move under the transistors. Intel first (18A); TSMC in A16.","电源线移到晶体管背面。英特尔18A先行，台积电A16跟进。"]],
 [["HBM4 and beyond","HBM4及以后"],["2026–28","2026–28"],["Taller memory stacks with a logic base die.","更高的内存堆叠，底层用逻辑芯片。"]],
 [["Co-packaged optics","共封装光学"],["2026–29","2026–29"],["Light replaces copper between AI chips.","AI芯片之间用光替代铜线。"]],
 [["Glass substrates","玻璃基板"],["2027–30","2027–30"],["Flatter, bigger packages.","更平、更大的封装载板。"]],
 [["SiC and GaN","碳化硅与氮化镓"],["Now–2030","现在–2030"],["Power chips for EVs, grids and AI data centres.","用于电动车、电网和AI数据中心。"]],
 [["CFET and 2D channels","CFET与二维材料"],["2030s–40s","2030–40年代"],["The next transistor shapes, still in research.","下一代晶体管结构，仍在研发。"]],
 [["Quantum and neuromorphic","量子与类脑"],["Uncertain","不确定"],["Special-purpose machines, not replacements for today's chips. No firm timeline.","是专用机器，不取代现有芯片，时间表不确定。"]]
];

D.watch = [
 [["Can AI spending keep paying off?","AI投资能否持续回本？"],["The forecasts rest mostly on memory prices and data-centre spending. Either can turn fast, as past cycles show.","预测主要靠存储价格和数据中心开支，两者都可能急转，历史周期已证明。"]],
 [["Memory: tight or easing?","存储：继续紧缺还是缓解？"],["Micron (17 Dec 2026) expects tight supply through 2028. TrendForce (21 Dec 2026) sees DRAM easing in 2027 and NAND turning to mild oversupply.","美光(2026年12月17日)预计紧缺延续到2028年；TrendForce(12月21日)认为DRAM在2027年缓解、NAND转为小幅过剩。"]],
 [["Who besides TSMC?","台积电之外还有谁？"],["Watch named outside customers for Intel 18A/14A, Samsung 2 nm orders and Rapidus yields. An Apple deal with Intel has been reported; neither company has confirmed it.","关注英特尔18A/14A的具名客户、三星2纳米订单和Rapidus良率。有报道称苹果与英特尔达成代工协议，双方均未证实。"]],
 [["US–China after July 2027","2027年7月后的中美"],["The truce has an end date; rules under the new export law are still to be written.","休战有期限，新出口法的细则尚未制定。"]],
 [["Power and water","电力与用水"],["Fabs and AI data centres are limited by grid connections and water as much as by chips.","晶圆厂和AI数据中心同样受电网接入和用水限制。"]]
];

D.sources = [
 ["WSTS autumn 2026 forecast, as summarised by vlsi.kr","https://www.vlsi.kr/en/wsts-autumn-2026-forecast-flash-en/"],
 ["SEMI year-end equipment forecast, as summarised by vlsi.kr","https://www.vlsi.kr/en/semi-equipment-forecast-279bn-2028-en/"],
 ["TrendForce: foundry ranking Q3 2026","https://www.trendforce.com/presscenter/news/20261210-13349.html"],
 ["TrendForce: TSMC roadmap","https://www.trendforce.com/news/2026/11/30/news-tsmcs-latest-roadmap-signals-most-customers-may-stay-on-2nm-until-a14-with-a16-mainly-for-ai-chips"],
 ["TrendForce: Intel Penang plant","https://www.trendforce.com/news/2026/12/11/news-intel-sets-january-opening-for-penang-plant-inside-its-global-advanced-packaging-push/"],
 ["ASML: High-NA EUV milestone","https://investor.asml.com/news-releases/news-release-details/high-na-euv-reaches-new-readiness-milestone"],
 ["CEO Economy: Intel's first outside 18A customer","https://ceoeconomy.com/article/intel-first-external-18a-foundry-customer"],
 ["Wccftech: Intel 14A timing","https://wccftech.com/intel-ceo-lip-bu-tans-execution-is-leading-to-intact-foundry-business-performance-says-analyst-with-14a-chip-tech-on-track-for-2028-production/"],
 ["Wccftech: imec roadmap","https://wccftech.com/sub-1nm-process-node-technology-wont-arrive-till-2034-logic-roadmap-2dfets-sub-0-2nm-2046/"],
 ["BigGo: Rapidus schedule","https://finance.biggo.com/news/6a080cf0-8521-47a1-bb22-03fbdf2cd375"],
 ["vlsi.kr: memory outlook 2027","https://www.vlsi.kr/en/trendforce-2027-memory-demand-cut-en/"],
 ["Asia Times: truce extension and export bill","https://asiatimes.com/2026/12/us-china-trade-truce-extension-dispels-fears-of-rare-earth-ban/"],
 ["Gibson Dunn: January 2026 tariff","https://www.gibsondunn.com/trump-administration-new-tariffs-on-and-export-licensing-requirements-for-advanced-semiconductors-create-challenging-new-cross-currents-new-opportunities-for-us-manufacturers/"],
 ["Yahoo Finance: Intel and Tesla on 14A","https://finance.yahoo.com/technology/articles/intel-intc-lands-major-customer-151209880.html"],
 ["CRN Asia: Malaysia and Intel","https://www.crnasia.com/news/2026/components-and-peripherals/intel-s-malaysian-packaging-complex-set-for-first-phase-oper"]
];
