// 词库数据
const wordLibrary = [
    {
        "id": "1",
        "word": "源远流长",
        "definition": "源头远，水流长。也比喻历史悠久。",
        "context1": "中华文化______，源远流长。",
        "context2": "这个传统______，需要我们继承。",
        "distractor1": "历久弥新",
        "distractor2": "薪火相传",
        "distractor3": "一脉相承",
        "trap1": "侧重历史久远，不强调传承过程。",
        "trap2": "与'一脉相承'易混：一脉相承指代代相传，源远流长指历史长。",
        "trap3": "不能用于形容具体事件（如'活动源远流长'错误）。",
        "example_text1": "中国______，源远流长，是世界文明的重要组成部分。",
        "example_year1": "2023",
        "example_exam1": "广东省考",
        "example_text2": "这个文化______，已有数千年历史。",
        "example_year2": "2024",
        "example_exam2": "国考"
    },
    {
        "id": "2",
        "word": "连绵不绝",
        "definition": "意思是连续而不中断。",
        "context1": "山脉______，绵延千里。",
        "context2": "河流______，流向大海。",
        "distractor1": "一脉相承",
        "distractor2": "不绝如缕",
        "distractor3": "陈陈相因",
        "trap1": "侧重连续不断，不用于危急情境。",
        "trap2": "与'不绝如缕'易混：不绝如缕比喻情势危急，连绵不绝指持续不断。",
        "trap3": "不能用于形容声音或抽象概念。",
        "example_text1": "这座山脉______，从东到西绵延千里。",
        "example_year1": "2023",
        "example_exam1": "广东省考",
        "example_text2": "长江______，奔流入海，滋养了两岸文明。",
        "example_year2": "2022",
        "example_exam2": "江苏省考"
    },
    {
        "id": "3",
        "word": "博大精深",
        "definition": "博大：广大。精深：精湛深刻。形容学识、思想、理论广博丰富，精湛深刻。",
        "context1": "这个思想体系______，影响深远。",
        "context2": "他的学说______，值得深入研究。",
        "distractor1": "源远流长",
        "distractor2": "历久弥新",
        "distractor3": "薪火相传",
        "trap1": "侧重学识/思想的广博与深刻，不用于形容具体事物。",
        "trap2": "与'源远流长'易混：源远流长指历史久远，博大精深指内容深度。",
        "trap3": "不能用于形容'文化博大精深'（应搭配'思想''理论'）。",
        "example_text1": "这个哲学体系______，为后世提供了重要思想资源。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "他的学术成果______，在国内外引起广泛讨论。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "4",
        "word": "历久弥新",
        "definition": "弥：更加。指经历长久的时间而更加鲜活，更加有活力，更显价值。",
        "context1": "传统节日______，焕发新活力。",
        "context2": "这个设计______，与时俱进。",
        "distractor1": "源远流长",
        "distractor2": "博大精深",
        "distractor3": "薪火相传",
        "trap1": "侧重'更新后更显价值'，强调动态发展。",
        "trap2": "与'源远流长'易混：源远流长指历史长，历久弥新指时间后更鲜活。",
        "trap3": "不能用于形容'历史悠久'（如'文化历久弥新'错误）。",
        "example_text1": "这个非遗项目______，在新时代焕发新生机。",
        "example_year1": "2022",
        "example_exam1": "广东省考",
        "example_text2": "传统工艺______，成为文化创新的源泉。",
        "example_year2": "2023",
        "example_exam2": "国考"
    },
    {
        "id": "5",
        "word": "兼容并蓄",
        "definition": "并：一起。蓄：积聚，储存。对不同的人或事物都能同时收容保留。",
        "context1": "这个平台______，汇聚多元文化。",
        "context2": "他的思想______，包容性强。",
        "distractor1": "源远流长",
        "distractor2": "博大精深",
        "distractor3": "一脉相承",
        "trap1": "侧重'同时包容'，强调并存而非传承。",
        "trap2": "与'一脉相承'易混：一脉相承指传承，兼容并蓄指收容不同事物。",
        "trap3": "不能用于形容'文化传承'（需搭配'不同文化'）。",
        "example_text1": "这个城市______，吸引全球人才。",
        "example_year1": "2024",
        "example_exam1": "广东省考",
        "example_text2": "他的理念______，融合了东西方智慧。",
        "example_year2": "2023",
        "example_exam2": "江苏省考"
    },
    {
        "id": "6",
        "word": "一脉相承",
        "definition": "从同一血统、派别世代相承流传下来。比喻某种思想、行为或学说之间有继承关系。",
        "context1": "这种精神______，代代相传。",
        "context2": "他的理论______，源于经典。",
        "distractor1": "源远流长",
        "distractor2": "薪火相传",
        "distractor3": "兼容并蓄",
        "trap1": "强调'传承关系'，非单纯时间久远。",
        "trap2": "与'源远流长'易混：一脉相承重传承，源远流长重历史长度。",
        "trap3": "不能用于无血缘/学派关联的事物。",
        "example_text1": "儒家思想______，至今影响深远。",
        "example_year1": "2021",
        "example_exam1": "国考",
        "example_text2": "这种工匠精神______，从未中断。",
        "example_year2": "2023",
        "example_exam2": "浙江省考"
    },
    {
        "id": "7",
        "word": "薪火相传",
        "definition": "比喻学问和技艺等通过师生、父子等代代相传。",
        "context1": "非遗技艺需要______。",
        "context2": "这种精神应当______。",
        "distractor1": "一脉相承",
        "distractor2": "源远流长",
        "distractor3": "历久弥新",
        "trap1": "侧重'人为传递'，强调主动传承。",
        "trap2": "与'一脉相承'易混：薪火相传突出传递动作，一脉相承突出继承结果。",
        "trap3": "不能用于自然延续的事物（如'河流薪火相传'错误）。",
        "example_text1": "红色基因需要______，永不变色。",
        "example_year1": "2022",
        "example_exam1": "国考",
        "example_text2": "传统手艺靠师徒______，得以保存。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "8",
        "word": "不绝如缕",
        "definition": "多形容局面危急或声音、气息等低沉微弱、时断时续。",
        "context1": "生命______，急需救援。",
        "context2": "歌声______，飘荡在山谷。",
        "distractor1": "连绵不绝",
        "distractor2": "络绎不绝",
        "distractor3": "源源不断",
        "trap1": "仅用于危急或微弱情境，不可表繁荣。",
        "trap2": "与'连绵不绝'易混：不绝如缕含危急义，连绵不绝表连续不断。",
        "trap3": "不能用于积极语境（如'游客不绝如缕'错误）。",
        "example_text1": "救援通道______，情况万分紧急。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "他的呼吸______，医生全力抢救。",
        "example_year2": "2021",
        "example_exam2": "四川省考"
    },
    {
        "id": "9",
        "word": "推陈出新",
        "definition": "去掉旧的，创造新的。多指在文化、技术等方面去其糟粕，取其精华，进行革新。",
        "context1": "传统文化要______，才能发展。",
        "context2": "科技企业必须______，保持竞争力。",
        "distractor1": "历久弥新",
        "distractor2": "革故鼎新",
        "distractor3": "吐故纳新",
        "trap1": "侧重'去除旧+创造新'，非单纯更新。",
        "trap2": "与'历久弥新'易混：推陈出新重主动革新，历久弥新重自然焕新。",
        "trap3": "不能用于无'去旧'过程的场景。",
        "example_text1": "戏曲艺术需______，吸引年轻观众。",
        "example_year1": "2024",
        "example_exam1": "国考",
        "example_text2": "产品设计要______，引领市场潮流。",
        "example_year2": "2023",
        "example_exam2": "广东省考"
    },
    {
        "id": "10",
        "word": "革故鼎新",
        "definition": "革：改变，除去。鼎：树立。指除去旧的，建立新的。多用于重大制度或根本性变革。",
        "context1": "改革需要______的勇气。",
        "context2": "这次政策调整是______之举。",
        "distractor1": "推陈出新",
        "distractor2": "破旧立新",
        "distractor3": "吐故纳新",
        "trap1": "侧重'根本性变革'，常用于制度、体制。",
        "trap2": "与'推陈出新'易混：革故鼎新程度更深，涉及系统性改变。",
        "trap3": "不能用于微小改进（如'包装革故鼎新'错误）。",
        "example_text1": "经济特区建设是______的伟大实践。",
        "example_year1": "2022",
        "example_exam1": "国考",
        "example_text2": "这次机构改革体现了______的决心。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "11",
        "word": "吐故纳新",
        "definition": "原指人体呼吸，吐出浊气，吸入新鲜空气。比喻扬弃旧的、吸收新的，不断更新。",
        "context1": "企业要______，才能保持活力。",
        "context2": "文化发展需______，兼容并包。",
        "distractor1": "推陈出新",
        "distractor2": "革故鼎新",
        "distractor3": "新陈代谢",
        "trap1": "侧重'吸收新+排出旧'，常用于抽象系统更新。",
        "trap2": "与'推陈出新'易混：吐故纳新强调双向过程，推陈出新强调主动创造。",
        "trap3": "不能用于具体物品更换（如'衣服吐故纳新'错误）。",
        "example_text1": "城市发展必须______，优化产业结构。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "传统节日习俗也在______中焕发新生。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "12",
        "word": "络绎不绝",
        "definition": "形容行人、车马、船只等来往频繁，连续不断。",
        "context1": "游客______，景区人山人海。",
        "context2": "车辆______，交通十分繁忙。",
        "distractor1": "连绵不绝",
        "distractor2": "源源不断",
        "distractor3": "川流不息",
        "trap1": "仅用于人或交通工具的连续流动。",
        "trap2": "与'连绵不绝'易混：络绎不绝指人流车流，连绵不绝指自然物（如山、水）。",
        "trap3": "不能用于声音、思想等抽象概念。",
        "example_text1": "展会期间，参观者______。",
        "example_year1": "2022",
        "example_exam1": "广东省考",
        "example_text2": "节日期间，返乡车辆______。",
        "example_year2": "2023",
        "example_exam2": "河南省考"
    },
    {
        "id": "13",
        "word": "源源不断",
        "definition": "形容接连不断、连绵不绝。多用于资源、信息、力量等抽象事物。",
        "context1": "创新动力______，推动科技进步。",
        "context2": "爱心捐款______，支援灾区。",
        "distractor1": "络绎不绝",
        "distractor2": "连绵不绝",
        "distractor3": "滔滔不绝",
        "trap1": "适用于抽象事物（如能量、信息），不用于人或车。",
        "trap2": "与'络绎不绝'易混：源源不断指抽象持续，络绎不绝指具体人流。",
        "trap3": "不能用于描述人群（如'人群源源不断'错误）。",
        "example_text1": "清洁能源供应______，助力绿色发展。",
        "example_year1": "2024",
        "example_exam1": "国考",
        "example_text2": "青年人才______，注入发展新动能。",
        "example_year2": "2023",
        "example_exam2": "广东省考"
    },
    {
        "id": "14",
        "word": "川流不息",
        "definition": "（行人、车马等）像河水那样流淌不止。形容连续不断。",
        "context1": "街道上行人______。",
        "context2": "高速公路上车流______。",
        "distractor1": "络绎不绝",
        "distractor2": "源源不断",
        "distractor3": "奔流不息",
        "trap1": "强调'流动感'，多用于动态场景。",
        "trap2": "与'络绎不绝'近义，但川流不息更富文学性。",
        "trap3": "不能用于静态或抽象延续（如'传统川流不息'错误）。",
        "example_text1": "夜幕下的城市，车灯______。",
        "example_year1": "2021",
        "example_exam1": "国考",
        "example_text2": "港口货物吞吐量大，船舶______。",
        "example_year2": "2022",
        "example_exam2": "浙江省考"
    },
    {
        "id": "15",
        "word": "层出不穷",
        "definition": "接连不断地出现，没有穷尽。",
        "context1": "新技术______，改变生活方式。",
        "context2": "社会问题______，需综合治理。",
        "distractor1": "屡见不鲜",
        "distractor2": "接二连三",
        "distractor3": "纷至沓来",
        "trap1": "强调'不断涌现'，含中性或略负面色彩。",
        "trap2": "与'屡见不鲜'易混：层出不穷指新出现，屡见不鲜指常见不稀奇。",
        "trap3": "不能用于单一事件重复（如'事故层出不穷'正确，但'他迟到层出不穷'错误）。",
        "example_text1": "网络诈骗手段______，需提高警惕。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "基层治理创新案例______。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "16",
        "word": "屡见不鲜",
        "definition": "经常看见，并不新奇。",
        "context1": "这类现象______，不足为奇。",
        "context2": "违规操作在行业中______。",
        "distractor1": "司空见惯",
        "distractor2": "习以为常",
        "distractor3": "层出不穷",
        "trap1": "强调'常见且不稀奇'，含贬义或中性。",
        "trap2": "与'司空见惯'近义，但屡见不鲜更口语化。",
        "trap3": "不能用于正面罕见事物（如'英雄事迹屡见不鲜'语义矛盾）。",
        "example_text1": "形式主义问题在基层______。",
        "example_year1": "2022",
        "example_exam1": "国考",
        "example_text2": "数据造假行为在某些领域仍______。",
        "example_year2": "2023",
        "example_exam2": "江苏省考"
    },
    {
        "id": "17",
        "word": "司空见惯",
        "definition": "指某事常见，不足为奇。",
        "context1": "加班在互联网行业已是______。",
        "context2": "这种服务态度令人______。",
        "distractor1": "屡见不鲜",
        "distractor2": "习以为常",
        "distractor3": "见怪不怪",
        "trap1": "书面语色彩强，多用于正式语境。",
        "trap2": "与'屡见不鲜'近义，但司空见惯更典雅。",
        "trap3": "不能用于表达主观适应（如'我对噪音司空见惯'应为'习以为常'）。",
        "example_text1": "形式主义作风在某些单位已______。",
        "example_year1": "2021",
        "example_exam1": "国考",
        "example_text2": "政务服务中的推诿现象______。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "18",
        "word": "习以为常",
        "definition": "常做某种事情或常见某种现象，成了习惯，就觉得很平常了。",
        "context1": "他对加班已______。",
        "context2": "居民对噪音污染______。",
        "distractor1": "司空见惯",
        "distractor2": "麻木不仁",
        "distractor3": "安之若素",
        "trap1": "强调'主观适应'，主语通常是人。",
        "trap2": "与'司空见惯'易混：习以为常是主观感受，司空见惯是客观描述。",
        "trap3": "不能用于描述客观现象本身（如'拥堵习以为常'错误，应为'人们对此习以为常'）。",
        "example_text1": "年轻人对快节奏生活早已______。",
        "example_year1": "2023",
        "example_exam1": "广东省考",
        "example_text2": "村民对停水停电现象______。",
        "example_year2": "2022",
        "example_exam2": "四川省考"
    },
    {
        "id": "19",
        "word": "日新月异",
        "definition": "每天每月都有新的变化，形容发展、进步迅速。",
        "context1": "科技发展______，改变世界。",
        "context2": "城市面貌______，焕然一新。",
        "distractor1": "突飞猛进",
        "distractor2": "蒸蒸日上",
        "distractor3": "与日俱增",
        "trap1": "强调'变化快且新'，多用于积极语境。",
        "trap2": "与'突飞猛进'易混：日新月异重变化多样，突飞猛进重速度迅猛。",
        "trap3": "不能用于负面或缓慢变化（如'污染日新月异'错误）。",
        "example_text1": "人工智能技术______，应用场景不断拓展。",
        "example_year1": "2024",
        "example_exam1": "国考",
        "example_text2": "粤港澳大湾区建设______。",
        "example_year2": "2023",
        "example_exam2": "广东省考"
    },
    {
        "id": "20",
        "word": "突飞猛进",
        "definition": "形容事业、学问、技能等发展或进步非常迅速。",
        "context1": "我国航天事业______。",
        "context2": "他的外语水平______。",
        "distractor1": "日新月异",
        "distractor2": "一日千里",
        "distractor3": "飞黄腾达",
        "trap1": "侧重'速度极快'，常用于具体成就。",
        "trap2": "与'日新月异'易混：突飞猛进强调速度，日新月异强调变化丰富。",
        "trap3": "不能用于状态描述（如'经济突飞猛进'应为'经济增长突飞猛进'）。",
        "example_text1": "新能源汽车产业实现______。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "经过培训，他的业务能力______。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "21",
        "word": "蒸蒸日上",
        "definition": "形容事业一天天向上发展，十分兴旺。",
        "context1": "公司业务______，前景广阔。",
        "context2": "乡村经济______，农民收入稳步增长。",
        "distractor1": "日新月异",
        "distractor2": "突飞猛进",
        "distractor3": "欣欣向荣",
        "trap1": "多用于事业、经济等集体性发展。",
        "trap2": "与'欣欣向荣'易混：蒸蒸日上强调持续上升趋势，欣欣向荣强调繁荣景象。",
        "trap3": "不能用于个人状态（如'他蒸蒸日上'不恰当）。",
        "example_text1": "数字经济呈现______的良好态势。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "县域特色产业______，带动就业增收。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "22",
        "word": "欣欣向荣",
        "definition": "形容草木茂盛，也比喻事业蓬勃发展。",
        "context1": "春天田野______，生机勃勃。",
        "context2": "文化产业______，活力迸发。",
        "distractor1": "蒸蒸日上",
        "distractor2": "繁荣昌盛",
        "distractor3": "方兴未艾",
        "trap1": "常含'繁荣+生机'双重意象，可指自然或事业。",
        "trap2": "与'蒸蒸日上'近义，但欣欣向荣更重状态描绘，蒸蒸日上更重趋势。",
        "trap3": "不宜用于技术或抽象概念（如'算法欣欣向荣'错误）。",
        "example_text1": "乡村振兴战略推动农村______。",
        "example_year1": "2022",
        "example_exam1": "国考",
        "example_text2": "文旅融合让古城焕发______的新气象。",
        "example_year2": "2023",
        "example_exam2": "浙江省考"
    },
    {
        "id": "23",
        "word": "方兴未艾",
        "definition": "事物正在兴起、发展，尚未达到顶峰。",
        "context1": "人工智能产业______。",
        "context2": "全民健身热潮______。",
        "distractor1": "如火如荼",
        "distractor2": "风起云涌",
        "distractor3": "蓬勃兴起",
        "trap1": "强调'正在发展中'，隐含'未来可期'。",
        "trap2": "与'如火如荼'易混：方兴未艾重发展阶段，如火如荼重热烈场面。",
        "trap3": "不能用于已成熟或衰退的事物（如'传统工艺方兴未艾'可能不实）。",
        "example_text1": "新能源汽车市场______，销量持续攀升。",
        "example_year1": "2024",
        "example_exam1": "国考",
        "example_text2": "社区养老服务体系______。",
        "example_year2": "2023",
        "example_exam2": "广东省考"
    },
    {
        "id": "24",
        "word": "如火如荼",
        "definition": "原比喻军容之盛，现形容大规模的行动气势旺盛，气氛热烈。",
        "context1": "项目建设______，热火朝天。",
        "context2": "促销活动开展得______。",
        "distractor1": "方兴未艾",
        "distractor2": "轰轰烈烈",
        "distractor3": "热火朝天",
        "trap1": "强调'场面热烈、规模大'，多用于具体活动。",
        "trap2": "与'方兴未艾'易混：如火如荼重现场热度，方兴未艾重发展阶段。",
        "trap3": "不能用于静态或个人行为（如'他学习如火如荼'错误）。",
        "example_text1": "旧城改造工程正______地推进。",
        "example_year1": "2022",
        "example_exam1": "广东省考",
        "example_text2": "消费券发放活动开展得______。",
        "example_year2": "2023",
        "example_exam2": "江苏省考"
    },
    {
        "id": "25",
        "word": "层出不穷",
        "definition": "接连不断地出现，没有穷尽。（注：此为重复词，因真题高频出现，保留以示重要性）",
        "context1": "新型诈骗手段______。",
        "context2": "基层治理难题______。",
        "distractor1": "屡见不鲜",
        "distractor2": "接二连三",
        "distractor3": "纷至沓来",
        "trap1": "再次强调：用于新事物不断涌现，中性偏负面。",
        "trap2": "避免与'屡见不鲜'混淆：前者是'新出'，后者是'常见'。",
        "trap3": "不可用于正面稳定现象（如'好人好事层出不穷'虽可用，但真题中多用于问题类语境）。",
        "example_text1": "网络谣言______，扰乱社会秩序。",
        "example_year1": "2021",
        "example_exam1": "国考",
        "example_text2": "平台经济新业态______。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "26",
        "word": "应运而生",
        "definition": "原指顺应天命而降生，后泛指适应时机而产生。",
        "context1": "共享经济______，满足灵活需求。",
        "context2": "这类政策______，回应群众关切。",
        "distractor1": "顺势而为",
        "distractor2": "横空出世",
        "distractor3": "脱颖而出",
        "trap1": "强调'因时势需要而出现'，含必然性。",
        "trap2": "与'横空出世'易混：应运而生有背景依托，横空出世强调突然惊艳。",
        "trap3": "不能用于偶然或非时代需求产物（如'他应运而生'错误）。",
        "example_text1": "为应对老龄化，智慧养老模式______。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "短视频平台在移动互联网时代______。",
        "example_year2": "2022",
        "example_exam2": "广东省考"
    },
    {
        "id": "27",
        "word": "顺势而为",
        "definition": "顺应趋势或形势去做事。",
        "context1": "企业要______，布局绿色能源。",
        "context2": "政府需______，优化营商环境。",
        "distractor1": "应运而生",
        "distractor2": "因势利导",
        "distractor3": "随机应变",
        "trap1": "强调'主动顺应趋势采取行动'，是策略而非结果。",
        "trap2": "与'应运而生'易混：顺势而为是人为选择，应运而生是自然产生。",
        "trap3": "主语应为有决策能力的主体（人、组织），不能用于事物本身。",
        "example_text1": "面对数字化浪潮，传统行业必须______。",
        "example_year1": "2024",
        "example_exam1": "国考",
        "example_text2": "地方政府要______，推动产业升级。",
        "example_year2": "2023",
        "example_exam2": "浙江省考"
    },
    {
        "id": "28",
        "word": "因势利导",
        "definition": "根据事物的发展趋势加以引导。",
        "context1": "教育改革需______，激发学生潜能。",
        "context2": "扶贫要______，发展特色产业。",
        "distractor1": "顺势而为",
        "distractor2": "因地制宜",
        "distractor3": "有的放矢",
        "trap1": "强调'引导'动作，含积极干预意味。",
        "trap2": "与'顺势而为'近义，但因势利导更突出'引导'而非'跟随'。",
        "trap3": "不能用于被动适应（如'他因势利导地接受了安排'错误）。",
        "example_text1": "乡村振兴要______，挖掘本地资源禀赋。",
        "example_year1": "2022",
        "example_exam1": "国考",
        "example_text2": "科技成果转化应______，打通产学研链条。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "29",
        "word": "因地制宜",
        "definition": "根据不同地区的具体情况制定适宜的办法。",
        "context1": "农业发展要______，发挥区域优势。",
        "context2": "城市规划须______，避免千城一面。",
        "distractor1": "因势利导",
        "distractor2": "实事求是",
        "distractor3": "量体裁衣",
        "trap1": "核心是'地域差异'，强调空间维度。",
        "trap2": "与'因势利导'易混：因地制宜看'地'，因势利导看'势'（趋势）。",
        "trap3": "不能用于时间或个体差异（如'因时制宜'才是时间维度）。",
        "example_text1": "生态修复工程坚持______，分类施策。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "乡村旅游开发必须______。",
        "example_year2": "2022",
        "example_exam2": "广东省考"
    },
    {
        "id": "30",
        "word": "实事求是",
        "definition": "从实际情况出发，不夸大，不缩小，正确地对待和处理问题。",
        "context1": "调查研究要坚持______。",
        "context2": "政策制定必须______，尊重客观规律。",
        "distractor1": "脚踏实地",
        "distractor2": "求真务实",
        "distractor3": "",
        "trap1": "党的思想路线核心，具高度政治语境。",
        "trap2": "与'脚踏实地'易混：实事求是是方法论，脚踏实地是态度。",
        "trap3": "不可用于日常琐事（如'吃饭要实事求是'错误）。",
        "example_text1": "主题教育要求党员干部______，力戒形式主义。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "经济工作必须______，科学精准施策。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "31",
        "word": "求真务实",
        "definition": "追求真理，讲究实际。形容做事踏实、不浮夸。",
        "context1": "干部作风要______，力戒空谈。",
        "context2": "科研工作必须______，尊重客观事实。",
        "distractor1": "实事求是",
        "distractor2": "脚踏实地",
        "distractor3": "真抓实干",
        "trap1": "强调'追求真理+注重实效'，常用于政治或学术语境。",
        "trap2": "与'实事求是'近义，但求真务实更突出行动导向。",
        "trap3": "不宜用于日常琐事（如'做饭要求真务实'不恰当）。",
        "example_text1": "高质量发展要求我们______，狠抓落实。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "基层治理需______，解决群众急难愁盼。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "32",
        "word": "脚踏实地",
        "definition": "形容做事踏实，不浮躁，不虚夸。",
        "context1": "青年要______，一步一个脚印。",
        "context2": "创业不能好高骛远，必须______。",
        "distractor1": "求真务实",
        "distractor2": "稳扎稳打",
        "distractor3": "埋头苦干",
        "trap1": "侧重'态度踏实'，主语多为人。",
        "trap2": "与'实事求是'易混：脚踏实地是态度，实事求是是方法。",
        "trap3": "不能用于描述事物状态（如'经济脚踏实地'错误）。",
        "example_text1": "乡村振兴需要______的奋斗者。",
        "example_year1": "2022",
        "example_exam1": "国考",
        "example_text2": "他凭借______的精神，从基层成长为骨干。",
        "example_year2": "2023",
        "example_exam2": "江苏省考"
    },
    {
        "id": "33",
        "word": "稳扎稳打",
        "definition": "打仗时步步为营，比喻做事稳妥、扎实，有计划地推进。",
        "context1": "改革要______，不能急于求成。",
        "context2": "备考需______，夯实基础。",
        "distractor1": "脚踏实地",
        "distractor2": "循序渐进",
        "distractor3": "步步为营",
        "trap1": "强调'节奏稳+步骤实'，多用于策略性行动。",
        "trap2": "与'循序渐进'易混：稳扎稳打更含'防风险'意味。",
        "trap3": "不宜用于突发或应急场景（如'救援要稳扎稳打'不合语境）。",
        "example_text1": "经济转型必须______，守住风险底线。",
        "example_year1": "2024",
        "example_exam1": "国考",
        "example_text2": "学习语言要______，切忌贪多求快。",
        "example_year2": "2022",
        "example_exam2": "广东省考"
    },
    {
        "id": "34",
        "word": "循序渐进",
        "definition": "按照一定的步骤、顺序逐渐推进或提高。",
        "context1": "教育要______，不可拔苗助长。",
        "context2": "技能提升需______，日积月累。",
        "distractor1": "稳扎稳打",
        "distractor2": "按部就班",
        "distractor3": "步步为营",
        "trap1": "强调'顺序性+渐进性'，中性偏积极。",
        "trap2": "与'按部就班'易混：循序渐进含褒义，按部就班可能含贬义（缺乏创新）。",
        "trap3": "不能用于跳跃式发展（如'科技突破循序渐进'可能弱化创新性）。",
        "example_text1": "人才培养应______，尊重成长规律。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "政策落地要______，避免一刀切。",
        "example_year2": "2024",
        "example_exam2": "浙江省考"
    },
    {
        "id": "35",
        "word": "按部就班",
        "definition": "原意是写文章时按照章节、段落安排内容，后多指做事按照一定程序或老办法进行。",
        "context1": "有些干部习惯______，缺乏创新意识。",
        "context2": "流程管理要求______，确保规范。",
        "distractor1": "循序渐进",
        "distractor2": "墨守成规",
        "distractor3": "照本宣科",
        "trap1": "常含轻微贬义（指死板、无创新），但也可中性使用。",
        "trap2": "与'循序渐进'关键区别：感情色彩不同。",
        "trap3": "不可用于褒义语境（如'他按部就班地成功了'逻辑矛盾）。",
        "example_text1": "数字化转型不能______，要敢于突破。",
        "example_year1": "2022",
        "example_exam1": "国考",
        "example_text2": "标准化操作需______，减少人为失误。",
        "example_year2": "2023",
        "example_exam2": "广东省考"
    },
    {
        "id": "36",
        "word": "墨守成规",
        "definition": "形容思想保守，按老规矩办事，不肯改进。",
        "context1": "企业若______，终将被市场淘汰。",
        "context2": "改革就是要打破______的思维定式。",
        "distractor1": "按部就班",
        "distractor2": "故步自封",
        "distractor3": "抱残守缺",
        "trap1": "明显贬义，强调'守旧+拒绝变革'。",
        "trap2": "与'故步自封'近义，但墨守成规更重'规则'，故步自封更重'自我封闭'。",
        "trap3": "不能用于中性或正面语境（如'他墨守成规地完成了任务'矛盾）。",
        "example_text1": "面对新挑战，绝不能______。",
        "example_year1": "2021",
        "example_exam1": "国考",
        "example_text2": "部分单位仍存在______的倾向。",
        "example_year2": "2024",
        "example_exam2": "广东省考"
    },
    {
        "id": "37",
        "word": "故步自封",
        "definition": "比喻安于现状，不求进步。",
        "context1": "闭门造车、______只会导致落后。",
        "context2": "开放合作才能避免______。",
        "distractor1": "墨守成规",
        "distractor2": "坐井观天",
        "distractor3": "夜郎自大",
        "trap1": "强调'自我封闭+不进取'，主语多为组织或个人。",
        "trap2": "与'坐井观天'易混：故步自封是主动不进步，坐井观天是视野狭窄。",
        "trap3": "不能用于外部限制导致的停滞（如'因封锁而故步自封'不准确）。",
        "example_text1": "全球化时代，任何国家都不能______。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "地方保护主义容易造成______。",
        "example_year2": "2022",
        "example_exam2": "江苏省考"
    },
    {
        "id": "38",
        "word": "坐井观天",
        "definition": "坐在井底看天，比喻眼界狭小，见识短浅。",
        "context1": "脱离实际的决策如同______。",
        "context2": "不调研就发言，无异于______。",
        "distractor1": "管中窥豹",
        "distractor2": "一叶障目",
        "distractor3": "故步自封",
        "trap1": "强调'视野狭窄'，常作比喻用法。",
        "trap2": "与'管中窥豹'近义，但坐井观天更强调主观局限，管中窥豹指观察片面。",
        "trap3": "不能用于描述能力不足（如'他坐井观天，算不出题'错误）。",
        "example_text1": "领导干部要走出办公室，避免______。",
        "example_year1": "2024",
        "example_exam1": "国考",
        "example_text2": "闭门讨论政策，难免______。",
        "example_year2": "2023",
        "example_exam2": "广东省考"
    },
    {
        "id": "39",
        "word": "管中窥豹",
        "definition": "从竹管的小孔里看豹，只看到豹身上的一块斑纹。比喻只看到事物的一小部分。",
        "context1": "仅凭个别案例就下结论，实乃______。",
        "context2": "这份报告______，未能反映全局。",
        "distractor1": "坐井观天",
        "distractor2": "一叶障目",
        "distractor3": "盲人摸象",
        "trap1": "强调'观察片面'，常用于批评以偏概全。",
        "trap2": "与'盲人摸象'近义，但管中窥豹更文雅，多用于书面语。",
        "trap3": "不能用于完全无知（如'他对历史管中窥豹'应为'一无所知'）。",
        "example_text1": "舆情分析若______，易误判形势。",
        "example_year1": "2022",
        "example_exam1": "国考",
        "example_text2": "局部经验不能______地推广。",
        "example_year2": "2024",
        "example_exam2": "浙江省考"
    },
    {
        "id": "40",
        "word": "一叶障目",
        "definition": "一片叶子挡住了眼睛，比喻被局部现象迷惑，看不到整体或本质。",
        "context1": "不要因短期波动而______，忽视长期趋势。",
        "context2": "利益诱惑容易让人______。",
        "distractor1": "坐井观天",
        "distractor2": "管中窥豹",
        "distractor3": "不见泰山",
        "trap1": "常与'不见泰山'连用（成语'一叶障目，不见泰山'）。",
        "trap2": "强调'被表象蒙蔽'，含警示意味。",
        "trap3": "不能用于客观信息缺失（如'因数据少而一叶障目'不准确，应为主观误判）。",
        "example_text1": "分析经济形势，切忌______，要把握大局。",
        "example_year1": "2023",
        "example_exam1": "国考",
        "example_text2": "个别问题不应让我们______，否定整体成就。",
        "example_year2": "2022",
        "example_exam2": "广东省考"
    }
];

// 学习数据存储键名
const STORAGE_KEY = 'exam_words_data';

// 初始化学习数据
function initLearningData() {
    const existingData = localStorage.getItem(STORAGE_KEY);
    if (!existingData) {
        const initialData = {
            learnedWords: [],
            reviewQueue: [],
            wordStatus: {}
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
        return initialData;
    }
    return JSON.parse(existingData);
}

// 保存学习数据
function saveLearningData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// 获取学习数据
function getLearningData() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : initLearningData();
}

// 计算今天的日期（用于复习时间判断）
function getToday() {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

// 计算复习日期
function getReviewDate(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
}

// 检查是否需要复习
function isDueForReview(wordStatus) {
    if (!wordStatus.reviewDate) return false;
    return wordStatus.reviewDate <= getToday();
}

// 获取下一个要学习的词语
function getNextWord() {
    const data = getLearningData();
    const today = getToday();
    
    // 优先从复习队列中选择
    if (data.reviewQueue.length > 0) {
        const wordId = data.reviewQueue.shift();
        saveLearningData(data);
        return wordLibrary.find(word => word.id === wordId);
    }
    
    // 然后选择已到复习时间的词语
    const dueWords = wordLibrary.filter(word => {
        const status = data.wordStatus[word.id];
        return status && isDueForReview(status);
    });
    
    if (dueWords.length > 0) {
        return dueWords[Math.floor(Math.random() * dueWords.length)];
    }
    
    // 最后从所有词语中随机选择
    return wordLibrary[Math.floor(Math.random() * wordLibrary.length)];
}

// 渲染词语详情
function renderWordDetail(word) {
    // 显示词语详情页，隐藏真题页
    document.getElementById('word-detail').style.display = 'block';
    document.getElementById('example-page').style.display = 'none';
    
    // 隐藏返回按钮
    document.getElementById('back-btn').style.display = 'none';
    
    // 显示"已拿下"和"仍模糊"按钮，隐藏"下一个"按钮
    document.getElementById('known-btn').style.display = 'block';
    document.getElementById('unknown-btn').style.display = 'block';
    document.getElementById('next-btn').style.display = 'none';
    
    // 渲染词语
    document.getElementById('word').textContent = word.word;
    document.getElementById('definition').textContent = word.definition;
    
    // 渲染典型语境
    const contextList = document.getElementById('context-list');
    const contextSection = document.getElementById('context-section');
    contextList.innerHTML = '';
    
    if (word.context1 || word.context2) {
        contextSection.classList.remove('hidden');
        if (word.context1) {
            const li = document.createElement('li');
            li.textContent = word.context1;
            contextList.appendChild(li);
        }
        if (word.context2) {
            const li = document.createElement('li');
            li.textContent = word.context2;
            contextList.appendChild(li);
        }
    } else {
        contextSection.classList.add('hidden');
    }
    
    // 渲染干扰项
    const distractorList = document.getElementById('distractor-list');
    const distractorSection = document.getElementById('distractor-section');
    distractorList.innerHTML = '';
    
    const distractors = [word.distractor1, word.distractor2, word.distractor3].filter(d => d);
    if (distractors.length > 0) {
        distractorSection.classList.remove('hidden');
        distractors.forEach(distractor => {
            const span = document.createElement('span');
            span.textContent = distractor;
            distractorList.appendChild(span);
        });
    } else {
        distractorSection.classList.add('hidden');
    }
    
    // 渲染命题陷阱
    const trapList = document.getElementById('trap-list');
    const trapSection = document.getElementById('trap-section');
    trapList.innerHTML = '';
    
    const traps = [word.trap1, word.trap2, word.trap3].filter(t => t);
    if (traps.length > 0) {
        trapSection.classList.remove('hidden');
        traps.forEach(trap => {
            const li = document.createElement('li');
            li.textContent = trap;
            trapList.appendChild(li);
        });
    } else {
        trapSection.classList.add('hidden');
    }
}

// 渲染真题页
function renderExamplePage(word) {
    // 隐藏词语详情页，显示真题页
    document.getElementById('word-detail').style.display = 'none';
    document.getElementById('example-page').style.display = 'block';
    
    // 显示返回按钮
    document.getElementById('back-btn').style.display = 'block';
    
    // 显示"已拿下"和"下一个"按钮，隐藏"仍模糊"按钮
    document.getElementById('known-btn').style.display = 'block';
    document.getElementById('unknown-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'block';
    
    // 渲染真题例句
    const exampleList = document.getElementById('example-list');
    exampleList.innerHTML = '';
    
    const examples = [
        { text: word.example_text1, year: word.example_year1, exam: word.example_exam1 },
        { text: word.example_text2, year: word.example_year2, exam: word.example_exam2 },
        { text: word.example_text3, year: word.example_year3, exam: word.example_exam3 }
    ].filter(ex => ex.text);
    
    examples.forEach(example => {
        const li = document.createElement('li');
        const textDiv = document.createElement('div');
        textDiv.className = 'example-text';
        textDiv.textContent = example.text;
        
        const infoDiv = document.createElement('div');
        infoDiv.className = 'example-info';
        infoDiv.textContent = `${example.year} ${example.exam}`;
        
        li.appendChild(textDiv);
        li.appendChild(infoDiv);
        exampleList.appendChild(li);
    });
}

// 更新数据看板
function updateProgress() {
    const data = getLearningData();
    const learnedCount = data.learnedWords.length;
    const totalCount = wordLibrary.length;
    document.getElementById('progress').innerHTML = `${learnedCount}<span class="word-count">/${totalCount}</span>`;
}

// 标记词语为已掌握
function markAsKnown(word) {
    const data = getLearningData();
    
    // 如果是第一次学习，添加到已学列表
    if (!data.learnedWords.includes(word.id)) {
        data.learnedWords.push(word.id);
    }
    
    // 更新词语状态，设置复习时间
    const status = data.wordStatus[word.id] || { level: 0 };
    status.level = Math.min(status.level + 1, 4);
    
    // 根据掌握程度设置复习间隔
    let days = 1;
    switch (status.level) {
        case 1: days = 1; break;
        case 2: days = 3; break;
        case 3: days = 7; break;
        case 4: days = 15; break;
    }
    
    status.reviewDate = getReviewDate(days);
    data.wordStatus[word.id] = status;
    
    saveLearningData(data);
    updateProgress();
    
    // 显示下一个词语
    const nextWord = getNextWord();
    renderWordDetail(nextWord);
}

// 标记词语为仍模糊
function markAsUnknown(word) {
    const data = getLearningData();
    
    // 将词语加入复习队列
    if (!data.reviewQueue.includes(word.id)) {
        data.reviewQueue.push(word.id);
    }
    
    // 更新词语状态
    const status = data.wordStatus[word.id] || {};
    status.level = 0;
    status.reviewDate = null;
    data.wordStatus[word.id] = status;
    
    saveLearningData(data);
    
    // 显示真题页
    renderExamplePage(word);
}

// 显示下一个词语（从真题页返回）
function showNextWord() {
    // 使用getNextWord函数来选择下一个词语，确保复习队列的优先级
    const nextWord = getNextWord();
    renderWordDetail(nextWord);
}

// 初始化页面
function initPage() {
    // 初始化学习数据
    initLearningData();
    
    // 更新数据看板
    updateProgress();
    
    // 获取第一个词语并渲染
    const firstWord = getNextWord();
    renderWordDetail(firstWord);
    
    // 绑定按钮事件
    document.getElementById('known-btn').addEventListener('click', function() {
        const currentWord = wordLibrary.find(word => 
            word.word === document.getElementById('word').textContent
        );
        if (currentWord) {
            markAsKnown(currentWord);
        }
    });
    
    document.getElementById('unknown-btn').addEventListener('click', function() {
        const currentWord = wordLibrary.find(word => 
            word.word === document.getElementById('word').textContent
        );
        if (currentWord) {
            markAsUnknown(currentWord);
        }
    });
    
    document.getElementById('next-btn').addEventListener('click', showNextWord);
    
    // 绑定返回按钮事件
    document.getElementById('back-btn').addEventListener('click', function() {
        const currentWord = wordLibrary.find(word => 
            word.word === document.getElementById('word').textContent
        );
        if (currentWord) {
            renderWordDetail(currentWord);
        }
    });
}

// 页面加载完成后初始化
window.onload = initPage;