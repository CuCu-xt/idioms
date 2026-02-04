// 词库数据
const wordLibrary = [
  {
    "id": 1,
    "word": "源远流长",
    "definition": "源头很远，水流很长。比喻历史悠久，根基深厚。",
    "context1": "中华文明______，是世界上唯一未曾中断的文明。",
    "context2": "这条母亲河______，滋养了两岸千年文脉。",
    "distractor1": "博大精深",
    "distractor2": "一脉相承",
    "distractor3": "源远根深",
    "trap1": "源指起源，\"流\"指传承，不可用于新事物",
    "trap2": "易与\"博大精深\"（侧重广度深度）混淆",
    "trap3": "常修饰文化、传统、河流等具时间延续性对象",
    "example_text1": "中华文化______，积淀着中华民族最深层的精神追求",
    "example_year1": "2019",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "岭南文化______，融合中原与海外特色",
    "example_year2": "2021",
    "example_exam2": "广东省考（行测）"
  },
  {
    "id": 2,
    "word": "连绵不绝",
    "definition": "（山脉、河流、雨雪等）连续不断，无中断。",
    "context1": "远眺群山______，云雾缭绕如画卷。",
    "context2": "春雨______，润物无声至天明。",
    "distractor1": "络绎不绝",
    "distractor2": "川流不息",
    "distractor3": "绵延不绝",
    "trap1": "修饰自然景物（山/雨），\"络绎不绝\"专指人车船",
    "trap2": "绝意为断绝，不可用于抽象概念（如\"掌声连绵不绝\"错误）",
    "trap3": "注意与\"绵延不绝\"（侧重空间延伸）的语境差异",
    "example_text1": "山峦______，构成天然生态屏障",
    "example_year1": "2020",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "细雨______，青石板路泛着微光",
    "example_year2": "2022",
    "example_exam2": "广东省考（行测）"
  },
  {
    "id": 3,
    "word": "博大精深",
    "definition": "（思想、学说、文化等）广博高深，内涵丰富。",
    "context1": "中华优秀传统文化______，需深入挖掘其时代价值。",
    "context2": "这门学科体系______，非数年钻研难窥门径。",
    "distractor1": "源远流长",
    "distractor2": "浩如烟海",
    "distractor3": "高深莫测",
    "trap1": "博大指广度，\"精深\"指深度，二者缺一不可",
    "trap2": "易与\"浩如烟海\"（仅形容文献多）混淆",
    "trap3": "不可用于具体事物（如\"这本书博大精深\"错误）",
    "example_text1": "中医药学______，凝聚古人智慧结晶",
    "example_year1": "2018",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "敦煌艺术______，展现丝路文明交融",
    "example_year2": "2023",
    "example_exam2": "广东省考（行测）"
  },
  {
    "id": 4,
    "word": "历久弥新",
    "definition": "经历长久时间而更加鲜活，更具生命力。",
    "context1": "经典著作______，每读皆有新感悟。",
    "context2": "传统工艺经创新改造后______，焕发市场活力。",
    "distractor1": "老生常谈",
    "distractor2": "陈陈相因",
    "distractor3": "推陈出新",
    "trap1": "弥意为更加，强调\"时间久+价值增\"双重性",
    "trap2": "易与\"老生常谈\"（贬义，指陈腐言论）混淆",
    "trap3": "需含\"经时间检验后焕发新生\"语境",
    "example_text1": "红色基因______，激励新时代奋斗者",
    "example_year1": "2021",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "老字号品牌______，借数字化重获年轻群体青睐",
    "example_year2": "2022",
    "example_exam2": "广东事业单位统考"
  },
  {
    "id": 5,
    "word": "兼容并蓄",
    "definition": "把不同内容、风格等全都包容吸收。",
    "context1": "海派文化______，融合中西精华而成独特风貌。",
    "context2": "学术研究需______，方能突破创新瓶颈。",
    "distractor1": "博采众长",
    "distractor2": "兼收并蓄",
    "distractor3": "包罗万象",
    "trap1": "蓄含主动积累义，非简单\"包含\"",
    "trap2": "易与\"包罗万象\"（仅形容内容全）混淆",
    "trap3": "强调对异质元素的包容与整合能力",
    "example_text1": "城市发展应______，吸收全球先进治理经验",
    "example_year1": "2017",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 6,
    "word": "一脉相承",
    "definition": "从同一血统、派别世代相承流传下来。",
    "context1": "两家学说______，核心理念高度一致。",
    "context2": "工匠精神______，代代匠人坚守初心。",
    "distractor1": "薪火相传",
    "distractor2": "血脉相通",
    "distractor3": "承上启下",
    "trap1": "脉喻传承主线，需有明确源流关系",
    "trap2": "易与\"薪火相传\"（侧重主动传递）混淆",
    "trap3": "不可用于无血缘/师承关系的对象",
    "example_text1": "儒家思想与当代价值观______",
    "example_year1": "2019",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "岭南建筑风格与中原文化______",
    "example_year2": "2020",
    "example_exam2": "广东省考（行测）"
  },
  {
    "id": 7,
    "word": "血脉相通",
    "definition": "比喻关系极为密切，如同血缘相连。",
    "context1": "两岸同胞______，是打断骨头连着筋的兄弟。",
    "context2": "团队成员理念______，协作效率显著提升。",
    "distractor1": "一脉相承",
    "distractor2": "息息相关",
    "distractor3": "休戚与共",
    "trap1": "血脉为比喻，多用于民族、亲情等情感纽带",
    "trap2": "易与\"息息相关\"（仅表关联紧密）程度混淆",
    "trap3": "避免用于普通合作关系（如\"两公司血脉相通\"错误）",
    "example_text1": "中华民族______，共同守护精神家园",
    "example_year1": "2023",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 8,
    "word": "薪火相传",
    "definition": "学问、技艺、精神等通过师生/代际传递延续。",
    "context1": "非遗技艺需青年一代______，避免失传。",
    "context2": "教育使命在于知识与品德的______。",
    "distractor1": "一脉相承",
    "distractor2": "代代相传",
    "distractor3": "承前启后",
    "trap1": "薪（柴）\"火\"（ flame）喻传承载体与精神",
    "trap2": "易与\"一脉相承\"（侧重源流）混淆",
    "trap3": "强调\"主动传递\"动作，含责任意识",
    "example_text1": "红色精神需要青年______",
    "example_year1": "2022",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "师徒制使传统工艺得以______",
    "example_year2": "2021",
    "example_exam2": "广东事业单位统考"
  },
  {
    "id": 9,
    "word": "不绝如缕",
    "definition": "①声音/气息微弱；②局势危急（易误用！）。",
    "context1": "古琴余音______，萦绕梁间久久不散。",
    "context2": "企业资金链______，濒临破产边缘。",
    "distractor1": "连绵不绝",
    "distractor2": "络绎不绝",
    "distractor3": "源源不断",
    "trap1": "**高频陷阱**：常误作\"连续不断\"（正确应为\"微弱/危急\"）",
    "trap2": "语境决定含义：声音微弱 or 形势危急",
    "trap3": "现代汉语中多用于贬义语境（如\"希望不绝如缕\"）",
    "example_text1": "改革进程虽遇阻力，但希望______",
    "example_year1": "2016",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 10,
    "word": "陈陈相因",
    "definition": "沿袭老套，无创新（贬义）。",
    "context1": "部分管理方式______，难以适应新时代需求。",
    "context2": "学术研究若______，终将失去生命力。",
    "distractor1": "墨守成规",
    "distractor2": "因循守旧",
    "distractor3": "抱残守缺",
    "trap1": "**明确贬义**，不可用于中性描述",
    "trap2": "易与\"一脉相承\"（褒义）混淆",
    "trap3": "含\"重复旧法+导致停滞\"双重含义",
    "example_text1": "破除______的思维定式，方能激发创新活力",
    "example_year1": "2020",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "避免政策制定______，需结合基层实际",
    "example_year2": "2023",
    "example_exam2": "广东省考（行测）"
  },
  {
    "id": 11,
    "word": "口耳相传",
    "definition": "通过口头讲述和耳朵听闻的方式代代流传。多指没有文字记载的传承。",
    "context1": "民间故事依靠______得以保存至今。",
    "context2": "技艺秘诀曾长期靠______，未形成系统教材。",
    "distractor1": "薪火相传",
    "distractor2": "一脉相承",
    "distractor3": "耳提面命",
    "trap1": "强调“无文字”“非正式”传承方式",
    "trap2": "易与“薪火相传”（含主动传递义）混淆",
    "trap3": "多用于非遗、民俗、方言等非书面文化",
    "example_text1": "古老歌谣通过______留存于乡野",
    "example_year1": "2018",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 12,
    "word": "后继无人",
    "definition": "缺乏继承事业或技艺的人。常含忧虑语气。",
    "context1": "老匠人担忧手艺______，多年心血将失传。",
    "context2": "若青年不愿投身基础科研，恐致该领域______。",
    "distractor1": "青黄不接",
    "distractor2": "无人问津",
    "distractor3": "难以为继",
    "trap1": "**贬义/忧虑语境**，不可用于中性描述",
    "trap2": "易与“青黄不接”（暂时断层）程度混淆",
    "trap3": "主语需为“事业/技艺”，非泛指人群",
    "example_text1": "传统戏曲面临______的困境",
    "example_year1": "2020",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 13,
    "word": "难以为继",
    "definition": "难以继续下去（多因资源、动力不足）。",
    "context1": "高负债发展模式已______，亟需转型。",
    "context2": "若缺乏持续投入，该项目恐将______。",
    "distractor1": "后继无人",
    "distractor2": "举步维艰",
    "distractor3": "江河日下",
    "trap1": "强调“无法持续”，非单纯“困难”",
    "trap2": "易与“举步维艰”（行动艰难但可坚持）混淆",
    "trap3": "常与“模式”“发展”“财政”等搭配",
    "example_text1": "过度依赖补贴的产业终将______",
    "example_year1": "2021",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "乡村教育投入不足，部分学校运转______",
    "example_year2": "2022",
    "example_exam2": "广东事业单位统考"
  },
  {
    "id": 14,
    "word": "继往开来",
    "definition": "继承前人的事业，并为将来开辟道路。",
    "context1": "新时代青年应______，勇担历史使命。",
    "context2": "此次改革既要总结经验，更要______。",
    "distractor1": "承上启下",
    "distractor2": "承前启后",
    "distractor3": "推陈出新",
    "trap1": "**褒义**，含“继承+开创”双重动作",
    "trap2": "易与“承上启下”（仅连接上下文）范围混淆",
    "trap3": "多用于宏大叙事（时代、事业、文明）",
    "example_text1": "红色基因需______，融入现代化建设",
    "example_year1": "2023",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 15,
    "word": "承上启下",
    "definition": "承接上面的，引出下面的。多指写作或讲话中的过渡作用。",
    "context1": "本段在全文中起______的关键作用。",
    "context2": "会议议程设计需______，确保逻辑连贯。",
    "distractor1": "继往开来",
    "distractor2": "承前启后",
    "distractor3": "穿针引线",
    "trap1": "**专指结构/逻辑衔接**，非事业传承",
    "trap2": "易与“继往开来”（时间维度）混淆",
    "trap3": "主语常为“段落”“环节”“角色”",
    "example_text1": "该政策文件有效发挥______功能",
    "example_year1": "2019",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 16,
    "word": "另辟蹊径",
    "definition": "另外开辟一条路。比喻另创一种新风格、新方法。",
    "context1": "面对技术封锁，企业唯有______方能突围。",
    "context2": "学术研究需敢于______，突破既有范式。",
    "distractor1": "独辟蹊径",
    "distractor2": "标新立异",
    "distractor3": "别出心裁",
    "trap1": "**中性偏褒**，强调“方法创新”而非形式怪异",
    "trap2": "易与“标新立异”（含贬义风险）混淆",
    "trap3": "需含“解决困境”或“突破常规”语境",
    "example_text1": "乡村振兴需______，探索本地化路径",
    "example_year1": "2022",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 17,
    "word": "标新立异",
    "definition": "提出新奇主张，表示与众不同（常含贬义）。",
    "context1": "设计不应为______而忽视实用性。",
    "context2": "学术讨论要避免刻意______，追求哗众取宠。",
    "distractor1": "另辟蹊径",
    "distractor2": "独树一帜",
    "distractor3": "别出心裁",
    "trap1": "**常含贬义**（为不同而不同）",
    "trap2": "易与“另辟蹊径”（解决问题导向）混淆",
    "trap3": "若语境肯定创新，则可能用“独树一帜”替代",
    "example_text1": "警惕形式主义______，注重实效",
    "example_year1": "2020",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 18,
    "word": "与时俱进",
    "definition": "随时代一起进步，符合当前发展要求。",
    "context1": "理论必须______，才能指导新实践。",
    "context2": "传统文化需创造性转化，做到______。",
    "distractor1": "推陈出新",
    "distractor2": "日新月异",
    "distractor3": "与日俱增",
    "trap1": "强调“主动适应时代变化”",
    "trap2": "易与“日新月异”（形容变化快，作谓语）混淆",
    "trap3": "主语多为思想、制度、文化等抽象概念",
    "example_text1": "马克思主义中国化要求______",
    "example_year1": "2021",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "基层治理需______，运用数字技术赋能",
    "example_year2": "2023",
    "example_exam2": "广东事业单位统考"
  },
  {
    "id": 19,
    "word": "剑走偏锋",
    "definition": "比喻用别人意想不到的方法解决问题（中性或略带风险）。",
    "context1": "市场竞争激烈，公司决定______，主打小众需求。",
    "context2": "科研攻关有时需______，打破思维定势。",
    "distractor1": "另辟蹊径",
    "distractor2": "出奇制胜",
    "distractor3": "铤而走险",
    "trap1": "**含“非常规+潜在风险”双重意味**",
    "trap2": "易与“铤而走险”（贬义，不顾危险）混淆",
    "trap3": "多用于策略、战术、创意等领域",
    "example_text1": "品牌营销______，以复古风赢得年轻群体",
    "example_year1": "2019",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 20,
    "word": "不拘一格",
    "definition": "不局限于一种规格或方式。形容打破常规，灵活多样。",
    "context1": "人才选拔应______，破除唯学历论。",
    "context2": "艺术创作贵在______，展现多元风格。",
    "distractor1": "别具一格",
    "distractor2": "独具匠心",
    "distractor3": "推陈出新",
    "trap1": "强调“多样性”“打破框架”，非单指“独特”",
    "trap2": "易与“别具一格”（仅形容风格独特）范围混淆",
    "trap3": "常与“降人才”“选方法”“用机制”搭配",
    "example_text1": "要______引进高层次人才",
    "example_year1": "2017",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "基层服务需______，满足群众差异化需求",
    "example_year2": "2022",
    "example_exam2": "广东省考（行测）"
  },
  {
    "id": 21,
    "word": "匠心独运",
    "definition": "巧妙运用精巧心思进行独创性构思。多用于文学、艺术、设计等领域。",
    "context1": "园林布局______，移步换景暗合古典美学。",
    "context2": "导演以______的镜头语言，赋予老故事新生命。",
    "distractor1": "别出心裁",
    "distractor2": "独树一帜",
    "distractor3": "自出机杼",
    "trap1": "强调“精巧构思+艺术性”，不可用于普通事务安排",
    "trap2": "易与“别出心裁”（侧重形式新奇）混淆",
    "trap3": "含强烈褒义，主语多为创作者/作品",
    "example_text1": "古建筑修复需______，兼顾历史原真性与现代功能",
    "example_year1": "2020",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 22,
    "word": "别出心裁",
    "definition": "另创一种新构思或设计，形容想法新颖独特。",
    "context1": "活动策划______，将非遗体验融入市集场景。",
    "context2": "产品包装______，以环保材质赢得年轻消费者。",
    "distractor1": "匠心独运",
    "distractor2": "标新立异",
    "distractor3": "独辟蹊径",
    "trap1": "中性偏褒，侧重“形式/方法新颖”，非内容深度",
    "trap2": "易与“标新立异”（含贬义风险）混淆",
    "trap3": "需含“突破常规”语境，避免用于严肃政策表述",
    "example_text1": "宣传方案______，用短视频讲好乡村故事",
    "example_year1": "2022",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 23,
    "word": "独树一帜",
    "definition": "单独树立一面旗帜。比喻风格、主张等独特新颖，自成一家。",
    "context1": "该学派理论______，在学界引发持续讨论。",
    "context2": "品牌以水墨风设计______，区别于国际快时尚。",
    "distractor1": "自成一家",
    "distractor2": "标新立异",
    "distractor3": "别具一格",
    "trap1": "强调“形成独特体系/影响力”，非单次创新",
    "trap2": "易与“标新立异”（刻意求异）混淆",
    "trap3": "多用于学术、艺术、商业等需建立辨识度的领域",
    "example_text1": "岭南画派融汇中西______，彰显地域文化自信",
    "example_year1": "2019",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 24,
    "word": "自成一家",
    "definition": "在学问、技艺等方面形成独特体系或风格。",
    "context1": "其书法融碑帖之长，晚年______，开一代新风。",
    "context2": "该团队研发的算法体系______，获国际专利认证。",
    "distractor1": "独树一帜",
    "distractor2": "别具匠心",
    "distractor3": "成一家之言",
    "trap1": "侧重“体系成熟+独立门派”，非临时创意",
    "trap2": "易与“独树一帜”（侧重影响力）程度混淆",
    "trap3": "常与“风格”“体系”“学说”搭配",
    "example_text1": "潮汕木雕技艺经百年沉淀______",
    "example_year1": "2021",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 25,
    "word": "别开生面",
    "definition": "另外开辟新境界或新局面。形容活动、会议等有新意。",
    "context1": "读书会______，邀请读者与作者实时连线互动。",
    "context2": "乡村振兴论坛______，设置田间地头实地研讨环节。",
    "distractor1": "耳目一新",
    "distractor2": "推陈出新",
    "distractor3": "焕然一新",
    "trap1": "专指“开创性场景/形式”，非单纯“好看”",
    "trap2": "易与“耳目一新”（仅表感受）混淆",
    "trap3": "动词用法，后常接具体举措（如“别开生面地举办”）",
    "example_text1": "基层治理研讨会______，引入村民议事直播环节",
    "example_year1": "2023",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 26,
    "word": "不落窠臼",
    "definition": "不落入老套子。比喻有独创风格，突破陈规。",
    "context1": "小说叙事______，打破线性时间结构引人深思。",
    "context2": "政策解读视频______，用动漫形式化解专业壁垒。",
    "distractor1": "独出心裁",
    "distractor2": "标新立异",
    "distractor3": "别具匠心",
    "trap1": "“窠臼”指旧框架，强调“突破套路”",
    "trap2": "易与“标新立异”（为异而异）动机混淆",
    "trap3": "多用于文艺创作、传播形式等创新场景",
    "example_text1": "非遗纪录片拍摄______，采用第一人称视角叙事",
    "example_year1": "2018",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 27,
    "word": "推陈出新",
    "definition": "去掉旧的，创造新的。指在继承基础上创新发展。",
    "context1": "传统戏曲需______，融入现代舞台技术吸引新观众。",
    "context2": "政务服务要______，用“一网通办”提升效能。",
    "distractor1": "吐故纳新",
    "distractor2": "革故鼎新",
    "distractor3": "除旧布新",
    "trap1": "“推”含主动扬弃，“出新”需有实质创新",
    "trap2": "易与“吐故纳新”（侧重吸收）侧重点混淆",
    "trap3": "常与“文化”“制度”“技术”搭配，含褒义",
    "example_text1": "对待传统文化应______，激活其当代价值",
    "example_year1": "2020",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "文化传承重在______，而非简单复制",
    "example_year2": "2022",
    "example_exam2": "广东事业单位统考"
  },
  {
    "id": 28,
    "word": "吐故纳新",
    "definition": "吐出浊气，吸进新鲜空气。比喻扬弃旧的，吸收新的。",
    "context1": "企业需______，淘汰落后产能引进智能技术。",
    "context2": "学术研究要______，批判吸收国际前沿成果。",
    "distractor1": "推陈出新",
    "distractor2": "革故鼎新",
    "distractor3": "兼容并蓄",
    "trap1": "本义为生理过程，引申强调“吸收新元素”",
    "trap2": "易与“推陈出新”（侧重创造）动作混淆",
    "trap3": "多用于组织、思想、体系的动态更新过程",
    "example_text1": "乡村治理机制需______，吸纳数字治理经验",
    "example_year1": "2019",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 29,
    "word": "革故鼎新",
    "definition": "革除旧弊，建立新规。多指根本性、系统性变革。",
    "context1": "全面深化改革需______的勇气，破除体制机制障碍。",
    "context2": "司法体系______，智慧法院建设提升审判质效。",
    "distractor1": "推陈出新",
    "distractor2": "弃旧图新",
    "distractor3": "破旧立新",
    "trap1": "程度最重，含“破旧立新”的决断性与系统性",
    "trap2": "易与“推陈出新”（渐进式创新）力度混淆",
    "trap3": "常用于国家治理、制度变革等宏大语境",
    "example_text1": "新时代改革开放呼唤______的魄力",
    "example_year1": "2021",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 30,
    "word": "弃旧图新",
    "definition": "抛弃旧的，谋求新的。多指主动改变路径或方向。",
    "context1": "传统制造业唯有______，向智能制造转型方能生存。",
    "context2": "个人发展需______，跳出舒适区拥抱新挑战。",
    "distractor1": "革故鼎新",
    "distractor2": "改弦更张",
    "distractor3": "洗心革面",
    "trap1": "含“主动抉择”意味，侧重路径转换",
    "trap2": "易与“洗心革面”（侧重思想悔改）对象混淆",
    "trap3": "多用于企业转型、个人成长等具体场景",
    "example_text1": "资源型城市必须______，培育接续替代产业",
    "example_year1": "2023",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 31,
    "word": "去芜存菁",
    "definition": "除去芜杂，保留精华。比喻剔除糟粕，汲取精髓。",
    "context1": "对待传统文化需______，传承其精神内核。",
    "context2": "学术研究要______，聚焦核心问题避免枝蔓。",
    "distractor1": "去粗取精",
    "distractor2": "取精用弘",
    "distractor3": "披沙拣金",
    "trap1": "“芜”指杂乱无用，“菁”指精华，含主动筛选义",
    "trap2": "易与“去粗取精”（侧重粗细）混淆，但“芜/菁”比喻更形象",
    "trap3": "多用于文化传承、文献整理等需甄别场景",
    "example_text1": "",
    "example_year1": "",
    "example_exam1": "",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 32,
    "word": "除旧布新",
    "definition": "清除旧的，建立新的。多指制度、观念等根本性更新。",
    "context1": "全面深化改革需______的魄力，破除体制机制障碍。",
    "context2": "企业转型升级必须______，淘汰落后产能拥抱智能时代。",
    "distractor1": "革故鼎新",
    "distractor2": "推陈出新",
    "distractor3": "吐故纳新",
    "trap1": "程度重于“推陈出新”，强调“破”与“立”同步",
    "trap2": "易与“吐故纳新”（侧重吸收）动作混淆",
    "trap3": "常与“勇气”“时代要求”搭配，多用于宏观改革语境",
    "example_text1": "",
    "example_year1": "",
    "example_exam1": "",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 33,
    "word": "激浊扬清",
    "definition": "冲去污水，扬起清水。比喻抨击丑恶，褒扬正气。",
    "context1": "媒体应发挥______的作用，营造清朗舆论空间。",
    "context2": "反腐倡廉洁政建设要______，弘扬清风正气。",
    "distractor1": "惩恶扬善",
    "distractor2": "扶正祛邪",
    "distractor3": "拨乱反正",
    "trap1": "本义为水，引申需限定于社会风气、舆论等领域",
    "trap2": "避免用于中性事务（如“激浊扬清地整理文件”错误）",
    "trap3": "含强烈褒义，主语多为媒体、制度、行动",
    "example_text1": "反腐倡廉洁政建设要______，营造海晏河清的政治生态",
    "example_year1": "2020",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 34,
    "word": "墨守成规",
    "definition": "战国墨子善守城，后形容固守旧法，不肯改进（贬义）。",
    "context1": "科技创新若______，必将被时代浪潮淘汰。",
    "context2": "管理模式需与时俱进，切忌______束缚发展活力。",
    "distractor1": "因循守旧",
    "distractor2": "抱残守缺",
    "distractor3": "固步自封",
    "trap1": "**明确贬义**，与“推陈出新”构成反义",
    "trap2": "易与“按部就班”（中性）混淆，需看语境感情色彩",
    "trap3": "常与“破除”“摒弃”“不能”等否定词搭配",
    "example_text1": "面对数字化转型，企业若______，终将失去市场竞争力",
    "example_year1": "2022",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 35,
    "word": "抱残守缺",
    "definition": "抱着残缺不全之物不放。形容思想保守，拒绝新事物（贬义）。",
    "context1": "文化发展不能______，要善于吸收人类文明优秀成果。",
    "context2": "学术研究若______，难以产生突破性创新成果。",
    "distractor1": "墨守成规",
    "distractor2": "泥古不化",
    "distractor3": "故步自封",
    "trap1": "“残”“缺”强调所守之物本身不完美",
    "trap2": "易与“敝帚自珍”（中性，珍惜自有物）混淆",
    "trap3": "多用于思想、文化、技艺传承语境",
    "example_text1": "对待传统技艺，既要保护传承，也要避免______",
    "example_year1": "2019",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 36,
    "word": "因循守旧",
    "definition": "沿袭旧做法，不求改进（贬义）。",
    "context1": "基层治理需破除______的思维定式，探索数字化新路径。",
    "context2": "企业发展若______，难以适应瞬息万变的市场环境。",
    "distractor1": "墨守成规",
    "distractor2": "抱残守缺",
    "distractor3": "食古不化",
    "trap1": "“因循”侧重路径沿袭，“守旧”侧重内容保守",
    "trap2": "与“循规蹈矩”（侧重守规矩）侧重点不同",
    "trap3": "常与“破除”“摒弃”“打破”等动词搭配",
    "example_text1": "乡村振兴需创新工作机制，摒弃______的做法",
    "example_year1": "2021",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 37,
    "word": "固步自封",
    "definition": "比喻安于现状，自我封闭，不求进步（贬义）。",
    "context1": "开放合作是发展必由之路，______只会导致落后停滞。",
    "context2": "学术交流要避免______，积极借鉴国际前沿成果。",
    "distractor1": "夜郎自大",
    "distractor2": "坐井观天",
    "distractor3": "墨守成规",
    "trap1": "含“自我封闭”核心义，与“夜郎自大”（骄傲）有别",
    "trap2": "易与“故步自封”（同义）写法混淆，但“固”为规范用字",
    "trap3": "多用于国家、组织、个人发展语境",
    "example_text1": "中国坚持对外开放，因为______没有出路",
    "example_year1": "2023",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 38,
    "word": "食古不化",
    "definition": "对古代知识生搬硬套，不能结合实际灵活运用（贬义）。",
    "context1": "学习古代典籍要融会贯通，切忌______脱离现实。",
    "context2": "政策制定若______，照搬历史经验，必难解决新问题。",
    "distractor1": "泥古不化",
    "distractor2": "生搬硬套",
    "distractor3": "胶柱鼓瑟",
    "trap1": "专指对“古”（古代知识/经验）的僵化运用",
    "trap2": "易与“生搬硬套”（泛指所有僵化）范围混淆",
    "trap3": "含“不消化”隐喻，强调理解不透彻",
    "example_text1": "",
    "example_year1": "",
    "example_exam1": "",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 39,
    "word": "按部就班",
    "definition": "按部类步骤行事。①中性：有条理；②贬义：缺乏创新（需语境判断）。",
    "context1": "基础科研需______，耐得住寂寞坐得住冷板凳（中性）。",
    "context2": "工作不能总是______，要敢于尝试突破常规方法（贬义）。",
    "distractor1": "循序渐进",
    "distractor2": "循规蹈矩",
    "distractor3": "墨守成规",
    "trap1": "**一词两用**：感情色彩完全取决于上下文",
    "trap2": "易与“循序渐进”（纯褒义）混淆；贬义时近“墨守成规”",
    "trap3": "注意题干提示词：“需”（中性）vs“不能”（贬义）",
    "example_text1": "基础研究需______，夯实创新根基",
    "example_year1": "2022",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 40,
    "word": "循规蹈矩",
    "definition": "原指遵守规矩，现多指拘泥旧准则，不敢变通（贬义）。",
    "context1": "青年干部要敢于突破______的束缚，在改革一线展现担当。",
    "context2": "优化营商环境需破除______的审批流程，提升服务效能。",
    "distractor1": "按部就班",
    "distractor2": "规行矩步",
    "distractor3": "墨守成规",
    "trap1": "程度重于“按部就班”，强调“不敢越雷池一步”",
    "trap2": "易与“规行矩步”（中性，行为端正）混淆",
    "trap3": "常与“打破”“突破”“破除”搭配，含改革语境",
    "example_text1": "优化营商环境需破除______的审批流程",
    "example_year1": "2020",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 41,
    "word": "循规拘礼",
    "definition": "拘泥于旧规矩和繁文缛节（贬义）。",
    "context1": "外交礼仪需庄重，但不可______束缚创新表达。",
    "context2": "企业管理若______，难以激发员工创造力。",
    "distractor1": "循规蹈矩",
    "distractor2": "墨守成规",
    "distractor3": "抱残守缺",
    "trap1": "“拘礼”特指被礼仪形式所困，比“循规蹈矩”更强调形式主义",
    "trap2": "易与“循规蹈矩”（泛指守规矩）混淆，但程度更深、范围更窄",
    "trap3": "多用于文化、管理、外交等需平衡传统与创新的语境",
    "example_text1": "",
    "example_year1": "",
    "example_exam1": "",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 42,
    "word": "照本宣科",
    "definition": "死板地照着本子念。形容讲话、教学等呆板，缺乏发挥。",
    "context1": "政策宣讲不能______，要用群众语言讲清惠民举措。",
    "context2": "课堂教学若______，学生将失去学习兴趣。",
    "distractor1": "按部就班",
    "distractor2": "生搬硬套",
    "distractor3": "墨守成规",
    "trap1": "专指“机械复述文本”，不可用于非言语行为（如“照本宣科地做事”错误）",
    "trap2": "易与“生搬硬套”（泛指应用僵化）混淆",
    "trap3": "主语多为教师、发言人、讲解者",
    "example_text1": "理论宣传要避免______，增强感染力与说服力",
    "example_year1": "2019",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 43,
    "word": "循序渐进",
    "definition": "按一定步骤、由浅入深逐步推进。",
    "context1": "技能学习需______，急于求成反致基础不牢。",
    "context2": "改革进程应______，兼顾速度与社会承受力。",
    "distractor1": "按部就班",
    "distractor2": "稳扎稳打",
    "distractor3": "有条不紊",
    "trap1": "**纯褒义**，强调科学性与阶段性",
    "trap2": "易与“按部就班”（可中性可贬）感情色彩混淆",
    "trap3": "常与“学习”“训练”“改革”等需过程的事物搭配",
    "example_text1": "人才培养要______，夯实基础后再求突破",
    "example_year1": "2021",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 44,
    "word": "有条不紊",
    "definition": "有条理，有次序，一点也不乱。",
    "context1": "应急指挥中心______调度各方力量，高效处置突发事件。",
    "context2": "项目管理需______，确保各环节无缝衔接。",
    "distractor1": "井井有条",
    "distractor2": "从容不迫",
    "distractor3": "按部就班",
    "trap1": "侧重“秩序感”，非单纯“慢”或“谨慎”",
    "trap2": "易与“从容不迫”（侧重心态镇定）混淆",
    "trap3": "多用于组织、管理、操作等系统性场景",
    "example_text1": "疫情防控指挥部______开展流调溯源工作",
    "example_year1": "2022",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 45,
    "word": "望而生畏",
    "definition": "看见就害怕。形容事物艰险或威严令人畏惧。",
    "context1": "珠峰北坡______的冰壁令多数登山者止步。",
    "context2": "法律条文若过于晦涩，公众易______。",
    "distractor1": "望而却步",
    "distractor2": "畏葸不前",
    "distractor3": "望尘莫及",
    "trap1": "强调“因难度/威严产生恐惧心理”",
    "trap2": "易与“望尘莫及”（能力差距）混淆",
    "trap3": "主语多为具体艰险事物或抽象威严对象",
    "example_text1": "高深数学公式常令初学者______",
    "example_year1": "2020",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 46,
    "word": "望而却步",
    "definition": "看到困难或危险就后退。形容畏难退缩。",
    "context1": "高昂房价使刚需群体______，延迟置业计划。",
    "context2": "创业风险过高，部分青年因此______。",
    "distractor1": "畏葸不前",
    "distractor2": "裹足不前",
    "distractor3": "望而生畏",
    "trap1": "强调“行动上退缩”，非仅心理畏惧（vs“望而生畏”）",
    "trap2": "易与“裹足不前”（原因更广）混淆",
    "trap3": "常与“因...而”结构搭配，突出外部阻力",
    "example_text1": "融资门槛过高让小微企业______",
    "example_year1": "2023",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 47,
    "word": "畏葸不前",
    "definition": "因害怕而不敢前进（书面语，贬义）。",
    "context1": "面对技术难题，团队不应______，需攻坚克难。",
    "context2": "改革进入深水区，更要摒弃______的消极心态。",
    "distractor1": "望而却步",
    "distractor2": "裹足不前",
    "distractor3": "踟蹰不前",
    "trap1": "“葸”为书面语，程度重于“望而却步”",
    "trap2": "易与“踟蹰不前”（犹豫不决）动机混淆",
    "trap3": "多用于正式文本，强调主观怯懦",
    "example_text1": "科技创新需破除______思想，勇闯“无人区”",
    "example_year1": "2021",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 48,
    "word": "骑虎难下",
    "definition": "比喻事情进行到中途，迫于形势不能停止，又无法继续。",
    "context1": "项目已投入巨资，如今______，只能全力推进。",
    "context2": "谈判陷入僵局，双方皆______，亟需第三方斡旋。",
    "distractor1": "进退维谷",
    "distractor2": "进退两难",
    "distractor3": "左右为难",
    "trap1": "强调“被迫继续”的被动性，非单纯“难选择”",
    "trap2": "易与“进退维谷”（无路可走）状态混淆",
    "trap3": "含“既成事实+无法抽身”双重条件",
    "example_text1": "前期调研不足致项目______，追加预算恐难见效",
    "example_year1": "2018",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 49,
    "word": "进退维谷",
    "definition": "进退两难，陷入困境（无出路）。",
    "context1": "企业面临环保整改与生存压力，______。",
    "context2": "外交斡旋中，小国常因大国博弈而______。",
    "distractor1": "骑虎难下",
    "distractor2": "进退失据",
    "distractor3": "左右为难",
    "trap1": "“维谷”出自《诗经》，强调“无路可走”的绝境感",
    "trap2": "易与“骑虎难下”（还能硬撑）程度混淆",
    "trap3": "多用于战略、外交、重大决策困境",
    "example_text1": "地缘政治冲突使该国______，难以选边站队",
    "example_year1": "2022",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 50,
    "word": "进退失据",
    "definition": "前进后退都失去依据。形容处境困难，举止失措。",
    "context1": "政策突变致企业______，投资计划全面搁置。",
    "context2": "突发舆情中，若回应不当易致政府______。",
    "distractor1": "进退维谷",
    "distractor2": "手足无措",
    "distractor3": "张皇失措",
    "trap1": "强调“失去判断依据”导致行动混乱",
    "trap2": "易与“手足无措”（仅表慌乱）深度混淆",
    "trap3": "主语多为组织、机构等需策略应对的主体",
    "example_text1": "监管规则模糊使平台经济______",
    "example_year1": "2020",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 51,
    "word": "瞻前顾后",
    "definition": "形容做事谨慎，顾虑太多而犹豫不决（多含贬义）。",
    "context1": "改革需果断决策，切忌______错失战略机遇。",
    "context2": "创业初期若______，难以抓住市场窗口期。",
    "distractor1": "畏首畏尾",
    "distractor2": "犹豫不决",
    "distractor3": "踟蹰不前",
    "trap1": "强调“过度思虑导致行动迟缓”，非单纯谨慎",
    "trap2": "易与“深思熟虑”（褒义）混淆，注意语境感情色彩",
    "trap3": "常与“破除”“摒弃”“不能”等否定词搭配",
    "example_text1": "基层治理创新要避免______，敢于先行先试",
    "example_year1": "2023",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 52,
    "word": "踟蹰不前",
    "definition": "犹豫徘徊，不敢前进。",
    "context1": "面对技术转型浪潮，企业不应______，需主动求变。",
    "context2": "青年择业若______，恐错失职业发展黄金期。",
    "distractor1": "裹足不前",
    "distractor2": "望而却步",
    "distractor3": "畏葸不前",
    "trap1": "“踟蹰”为书面语，侧重心理犹豫（vs“裹足”侧重行动停滞）",
    "trap2": "易与“裹足不前”（完全停止）程度混淆",
    "trap3": "多用于个人选择、战略决策等需突破心理障碍场景",
    "example_text1": "",
    "example_year1": "",
    "example_exam1": "",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 53,
    "word": "裹足不前",
    "definition": "脚被缠住无法前进。比喻因有所顾虑而停步不前。",
    "context1": "营商环境优化若______，将阻碍经济高质量发展。",
    "context2": "科研投入不足致创新领域______，难有重大突破。",
    "distractor1": "踟蹰不前",
    "distractor2": "望而却步",
    "distractor3": "举步维艰",
    "trap1": "强调“完全停滞”，程度重于“踟蹰不前”",
    "trap2": "易与“举步维艰”（艰难前行）状态混淆",
    "trap3": "常与“因...而”结构搭配，突出外部制约因素",
    "example_text1": "融资渠道不畅使小微企业______",
    "example_year1": "2022",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 54,
    "word": "举步维艰",
    "definition": "迈步艰难。形容事情开展非常困难，但仍在进行。",
    "context1": "传统行业数字化转型______，亟需政策精准扶持。",
    "context2": "初创企业拓展市场______，每一步都需精打细算。",
    "distractor1": "寸步难行",
    "distractor2": "裹足不前",
    "distractor3": "步履维艰",
    "trap1": "强调“艰难前行”（仍在动），非“完全停滞”（vs“寸步难行”）",
    "trap2": "易与“寸步难行”（完全无法行动）程度混淆",
    "trap3": "主语多为具体事业、项目、进程",
    "example_text1": "中小企业出海面临文化壁垒，国际化之路______",
    "example_year1": "2021",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 55,
    "word": "寸步难行",
    "definition": "连一步都难以行走。形容处境极其困难，无法行动。",
    "context1": "缺乏核心专利，企业在高端市场______。",
    "context2": "诚信缺失致该平台用户流失，运营______。",
    "distractor1": "举步维艰",
    "distractor2": "进退维谷",
    "distractor3": "骑虎难下",
    "trap1": "程度最重，强调“完全无法推进”",
    "trap2": "易与“举步维艰”（尚能缓慢推进）混淆",
    "trap3": "多用于商业、社交、法律等需行动能力的场景",
    "example_text1": "数据孤岛问题未解，跨部门协作______",
    "example_year1": "2020",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 56,
    "word": "岌岌可危",
    "definition": "形容极其危险，快要倾覆或灭亡。",
    "context1": "生物多样性丧失使生态系统______。",
    "context2": "地方债高企致财政状况______，引发市场担忧。",
    "distractor1": "危如累卵",
    "distractor2": "危在旦夕",
    "distractor3": "命悬一线",
    "trap1": "“岌岌”叠词强化紧迫感，多用于系统性风险",
    "trap2": "易与“危在旦夕”（时间更短）时间尺度混淆",
    "trap3": "主语多为政权、制度、生态等宏观对象",
    "example_text1": "部分传统村落因人口流失而文化遗产保护______",
    "example_year1": "2019",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 57,
    "word": "危如累卵",
    "definition": "危险得像堆起来的蛋，极易倒塌。比喻形势极其危险。",
    "context1": "地缘冲突升级使区域和平______。",
    "context2": "核心技术受制于人，产业链安全______。",
    "distractor1": "岌岌可危",
    "distractor2": "命悬一线",
    "distractor3": "千钧一发",
    "trap1": "本义为物理不稳定，引申强调“脆弱易溃”",
    "trap2": "易与“千钧一发”（仅差毫厘）情境混淆",
    "trap3": "常与“安全”“稳定”“生存”等搭配",
    "example_text1": "关键矿产供应链______，亟需构建备份体系",
    "example_year1": "2022",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 58,
    "word": "命悬一线",
    "definition": "生命/存亡系于一线。形容情况万分危急。",
    "context1": "洪灾中被困群众______，救援队连夜驰援。",
    "context2": "企业现金流断裂致经营______，濒临破产边缘。",
    "distractor1": "危在旦夕",
    "distractor2": "千钧一发",
    "distractor3": "生死攸关",
    "trap1": "强调“存亡取决于微小因素”，含强烈紧迫感",
    "trap2": "易与“生死攸关”（重要性）侧重点混淆",
    "trap3": "多用于生命、企业存续等具象危机场景",
    "example_text1": "中小房企债务违约致资金链______",
    "example_year1": "2023",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 59,
    "word": "风雨飘摇",
    "definition": "在风雨中飘荡摇摆。比喻局势动荡不安，极不稳定。",
    "context1": "战乱中的小国政权______，民众流离失所。",
    "context2": "行业监管政策突变致市场信心______。",
    "distractor1": "岌岌可危",
    "distractor2": "动荡不安",
    "distractor3": "朝不保夕",
    "trap1": "本义为自然景象，引申专指“政治/社会动荡”",
    "trap2": "避免用于个人困境（如“他生活风雨飘摇”错误）",
    "trap3": "主语多为政权、国家、行业等宏观实体",
    "example_text1": "全球供应链格局______，企业需增强韧性",
    "example_year1": "2020",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 60,
    "word": "危在旦夕",
    "definition": "危险就在早晨和晚上。形容危险临近，随时可能发生。",
    "context1": "患者病情恶化，生命______，需立即手术。",
    "context2": "物种栖息地遭破坏，其灭绝风险______。",
    "distractor1": "命悬一线",
    "distractor2": "岌岌可危",
    "distractor3": "迫在眉睫",
    "trap1": "强调“时间极短”，危险即将发生（vs“岌岌可危”状态持续）",
    "trap2": "易与“迫在眉睫”（仅表紧迫，不含危险）混淆",
    "trap3": "多用于生命、存亡、灾难等紧急场景",
    "example_text1": "极端天气致山体滑坡风险______，村民紧急撤离",
    "example_year1": "2021",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 61,
    "word": "层出不穷",
    "definition": "接连不断地出现，没有穷尽。",
    "context1": "新技术应用______，重塑传统产业格局。",
    "context2": "社会问题______，考验基层治理能力。",
    "distractor1": "层见叠出",
    "distractor2": "络绎不绝",
    "distractor3": "纷至沓来",
    "trap1": "强调“连续不断+数量多”，主语多为抽象事物（问题/现象）",
    "trap2": "易与“络绎不绝”（专指人/车）混淆",
    "trap3": "不可用于单次事件（如“一个创意层出不穷”错误）",
    "example_text1": "新业态新模式______，为经济注入新动能",
    "example_year1": "2023",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 62,
    "word": "风起云涌",
    "definition": "大风刮起，乌云涌现。比喻事物迅速发展，声势浩大。",
    "context1": "数字化转型浪潮______，席卷各行各业。",
    "context2": "群众性文化活动______，彰显文化自信。",
    "distractor1": "如火如荼",
    "distractor2": "方兴未艾",
    "distractor3": "轰轰烈烈",
    "trap1": "本义为自然景象，引申需含“规模大+发展快”双重特征",
    "trap2": "易与“如火如荼”（侧重热烈）程度混淆",
    "trap3": "多用于社会运动、技术革命等宏大场景",
    "example_text1": "人工智能产业______，成为全球竞争焦点",
    "example_year1": "2022",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 63,
    "word": "方兴未艾",
    "definition": "事物正在兴起、发展，一时不会终止。",
    "context1": "新能源汽车产业______，市场渗透率持续提升。",
    "context2": "乡村文旅融合______，吸引资本与人才涌入。",
    "distractor1": "如日中天",
    "distractor2": "蒸蒸日上",
    "distractor3": "欣欣向荣",
    "trap1": "强调“处于上升期”，非顶峰状态（vs“如日中天”）",
    "trap2": "易与“蒸蒸日上”（侧重势头好）阶段混淆",
    "trap3": "常与“正”“尚”等字搭配，含进行时态",
    "example_text1": "数字经济______，赋能高质量发展",
    "example_year1": "2021",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 64,
    "word": "雨后春笋",
    "definition": "春天下雨后竹笋长得很多很快。比喻新事物大量涌现。",
    "context1": "社区养老服务中心如______般涌现，满足老年群体需求。",
    "context2": "跨境电商产业园______，助力外贸转型升级。",
    "distractor1": "层出不穷",
    "distractor2": "星罗棋布",
    "distractor3": "遍地开花",
    "trap1": "**必须含比喻词“如”或“般”**（规范用法），不可直接作谓语",
    "trap2": "易与“星罗棋布”（仅表分布广）混淆",
    "trap3": "主语需为具体新生事物（机构/项目/产品）",
    "example_text1": "乡村振兴示范点______，带动区域协同发展",
    "example_year1": "2020",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 65,
    "word": "横空出世",
    "definition": "形容人或物突然出现，不同凡响。",
    "context1": "国产大飞机C919______，打破国际垄断格局。",
    "context2": "青年科学家______，在量子计算领域取得突破。",
    "distractor1": "异军突起",
    "distractor2": "脱颖而出",
    "distractor3": "崭露头角",
    "trap1": "强调“突然性+震撼效果”，多用于重大成就/人物",
    "trap2": "易与“异军突起”（侧重非主流崛起）侧重点混淆",
    "trap3": "含褒义，常修饰科技、文化、人才等领域",
    "example_text1": "中国空间站______，彰显航天强国实力",
    "example_year1": "2022",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 66,
    "word": "异军突起",
    "definition": "比喻一支新生力量突然出现并取得显著成就。",
    "context1": "直播电商______，重构消费市场格局。",
    "context2": "民营航天企业______，加速商业航天进程。",
    "distractor1": "横空出世",
    "distractor2": "后来居上",
    "distractor3": "脱颖而出",
    "trap1": "强调“非主流/新兴力量崛起”，含对比意味",
    "trap2": "易与“后来居上”（原有竞争者反超）主体混淆",
    "trap3": "主语多为行业新进入者或边缘力量",
    "example_text1": "新能源车企______，抢占传统燃油车市场份额",
    "example_year1": "2023",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 67,
    "word": "应运而生",
    "definition": "适应时机而产生。",
    "context1": "共享经济模式______，解决资源闲置痛点。",
    "context2": "政务APP______，提升“互联网+政务服务”效能。",
    "distractor1": "顺势而为",
    "distractor2": "因势利导",
    "distractor3": "水到渠成",
    "trap1": "强调“时机成熟+需求驱动”的必然性",
    "trap2": "易与“水到渠成”（侧重条件完备）因果逻辑混淆",
    "trap3": "常与“随着...”“为应对...”等背景句搭配",
    "example_text1": "为破解数据孤岛，城市大脑平台______",
    "example_year1": "2021",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 68,
    "word": "高歌猛进",
    "definition": "高声歌唱，勇猛前进。形容情绪高涨，快速发展。",
    "context1": "我国高铁建设______，运营里程稳居世界第一。",
    "context2": "数字经济______，成为经济增长主引擎。",
    "distractor1": "突飞猛进",
    "distractor2": "一日千里",
    "distractor3": "势如破竹",
    "trap1": "强调“气势+速度”双重特征，含昂扬情绪",
    "trap2": "易与“突飞猛进”（仅表速度快）情感色彩混淆",
    "trap3": "多用于国家工程、产业发展等积极语境",
    "example_text1": "制造业智能化转型______，提质增效成果显著",
    "example_year1": "2020",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 69,
    "word": "如火如荼",
    "definition": "像火那样红，像荼（茅草白花）那样白。原比喻军容壮盛，现形容旺盛、热烈或激烈。",
    "context1": "乡村振兴战略实施______，乡村面貌焕然一新。",
    "context2": "全民健身活动开展得______，参与人数屡创新高。",
    "distractor1": "热火朝天",
    "distractor2": "轰轰烈烈",
    "distractor3": "风起云涌",
    "trap1": "**不可用于贬义语境**（如“腐败如火如荼”错误）",
    "trap2": "易与“热火朝天”（侧重场面热闹）书面程度混淆",
    "trap3": "需含“进行中”的动态感，多作补语/状语",
    "example_text1": "数字人民币试点推进______，覆盖场景持续扩展",
    "example_year1": "2022",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 70,
    "word": "如日中天",
    "definition": "好像中午时的太阳。比喻事物正发展到最兴盛阶段。",
    "context1": "该品牌影响力______，稳居行业榜首。",
    "context2": "中华文化国际传播力______，孔子学院遍及全球。",
    "distractor1": "方兴未艾",
    "distractor2": "蒸蒸日上",
    "distractor3": "登峰造极",
    "trap1": "强调“已达顶峰”，非上升期（vs“方兴未艾”）",
    "trap2": "易与“登峰造极”（含极致义，可褒可贬）程度混淆",
    "trap3": "多用于事业、声誉、影响力等抽象概念",
    "example_text1": "中国5G技术发展______，引领全球标准制定",
    "example_year1": "2019",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 71,
    "word": "势如破竹",
    "definition": "形势像劈竹子一样，劈开上节之后，底下的都顺着刀刃裂开了。比喻节节胜利，毫无阻碍。",
    "context1": "改革措施落地______，重点领域取得突破性进展。",
    "context2": "数字化转型进程______，企业效率显著提升。",
    "distractor1": "高歌猛进",
    "distractor2": "所向披靡",
    "distractor3": "长驱直入",
    "trap1": "强调“连续顺利推进”，需含“已取得初步成功”前提",
    "trap2": "易与“高歌猛进”（侧重气势）混淆，但“势如破竹”更重阻力消失",
    "trap3": "多用于军事、改革、技术攻关等需突破障碍的场景",
    "example_text1": "营商环境优化举措实施______，市场主体活力迸发",
    "example_year1": "2023",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 72,
    "word": "突飞猛进",
    "definition": "形容进步或发展非常迅速。",
    "context1": "人工智能技术______，应用场景不断拓展。",
    "context2": "我国高铁建设______，运营里程跃居世界首位。",
    "distractor1": "一日千里",
    "distractor2": "日新月异",
    "distractor3": "高歌猛进",
    "trap1": "强调“速度极快”，多用于具体领域（科技/基建）",
    "trap2": "易与“日新月异”（侧重变化频繁）对象混淆",
    "trap3": "主语需为可量化发展的实体（技术/产业/能力）",
    "example_text1": "5G商用部署______，赋能千行百业数字化转型",
    "example_year1": "2022",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 73,
    "word": "一日千里",
    "definition": "形容发展极快，进步神速。",
    "context1": "新能源汽车产业发展______，产销量连续翻番。",
    "context2": "算力基础设施建设______，支撑数字经济腾飞。",
    "distractor1": "突飞猛进",
    "distractor2": "日新月异",
    "distractor3": "扶摇直上",
    "trap1": "程度重于“突飞猛进”，含“超常规速度”意味",
    "trap2": "易与“扶摇直上”（侧重地位提升）范围混淆",
    "trap3": "多用于经济、科技、交通等宏观领域",
    "example_text1": "跨境电商进出口额增长______，成为外贸新引擎",
    "example_year1": "2021",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 74,
    "word": "日新月异",
    "definition": "每天每月都有新的变化。形容发展、进步很快。",
    "context1": "数字技术迭代______，催生新业态新模式。",
    "context2": "城市面貌______，智慧城市建设成效显著。",
    "distractor1": "一日千里",
    "distractor2": "瞬息万变",
    "distractor3": "推陈出新",
    "trap1": "强调“持续高频变化”，非单次飞跃（vs“一日千里”）",
    "trap2": "易与“瞬息万变”（含不稳定义）感情色彩混淆",
    "trap3": "主语多为技术、城市、社会等动态系统",
    "example_text1": "科技创新成果______，引领高质量发展",
    "example_year1": "2020",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 75,
    "word": "日渐式微",
    "definition": "事物逐渐衰落，影响力减弱。",
    "context1": "传统戏曲观众群体______，传承面临挑战。",
    "context2": "纸质媒体广告收入______，加速向数字化转型。",
    "distractor1": "每况愈下",
    "distractor2": "江河日下",
    "distractor3": "日薄西山",
    "trap1": "强调“缓慢衰落”，非急剧崩溃（vs“江河日下”）",
    "trap2": "易与“日薄西山”（仅表临近终结）过程性混淆",
    "trap3": "常与“逐渐”“日益”等词搭配，含时间延续性",
    "example_text1": "地方方言使用频率______，亟需保护性记录",
    "example_year1": "2019",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 76,
    "word": "每况愈下",
    "definition": "指情况越来越坏。",
    "context1": "部分中小企业经营状况______，现金流持续承压。",
    "context2": "生态环境质量若______，将威胁可持续发展。",
    "distractor1": "江河日下",
    "distractor2": "雪上加霜",
    "distractor3": "走下坡路",
    "trap1": "强调“持续恶化”，需含比较基准（如“比去年”）",
    "trap2": "易与“雪上加霜”（新增困难）因果逻辑混淆",
    "trap3": "多用于经济、健康、环境等可量化指标",
    "example_text1": "乡村空心化问题______，青壮年劳动力持续外流",
    "example_year1": "2022",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 77,
    "word": "江河日下",
    "definition": "江河的水一天天向下流。比喻情况一天天坏下去。",
    "context1": "若创新投入不足，产业竞争力将______。",
    "context2": "诚信缺失致平台用户信任度______，市场份额萎缩。",
    "distractor1": "每况愈下",
    "distractor2": "日渐式微",
    "distractor3": "一落千丈",
    "trap1": "程度最重，强调“不可逆的持续衰败”",
    "trap2": "易与“一落千丈”（突然暴跌）速度混淆",
    "trap3": "含强烈贬义，主语多为事业、声誉、国运等",
    "example_text1": "传统制造业附加值率______，亟需转型升级",
    "example_year1": "2021",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 78,
    "word": "水涨船高",
    "definition": "水位升高，船身也随之浮起。比喻事物随着它所凭借的基础的提高而提高。",
    "context1": "居民收入水平提升，消费品质需求______。",
    "context2": "研发投入强度加大，科技成果转化效率______。",
    "distractor1": "相辅相成",
    "distractor2": "此消彼长",
    "distractor3": "同步提升",
    "trap1": "强调“依存关系”，A升导致B升（非简单同步）",
    "trap2": "易与“此消彼长”（对立关系）逻辑混淆",
    "trap3": "必须存在明确的“基础-结果”链条",
    "example_text1": "人才集聚效应增强，区域创新能力______",
    "example_year1": "2023",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 79,
    "word": "此消彼长",
    "definition": "这个下降，那个上升。形容双方力量对比动态变化。",
    "context1": "传统能源与可再生能源市场占比______，反映转型趋势。",
    "context2": "线上与线下消费模式______，重塑零售格局。",
    "distractor1": "水涨船高",
    "distractor2": "相互消长",
    "distractor3": "交替兴衰",
    "trap1": "强调“对立消长”，非协同增长（vs“水涨船高”）",
    "trap2": "易与“交替兴衰”（周期性）时间特征混淆",
    "trap3": "多用于竞争性领域（市场/技术/观念）",
    "example_text1": "人工与智能服务边界______，推动人机协同新范式",
    "example_year1": "2020",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 80,
    "word": "波澜壮阔",
    "definition": "形容声势雄壮浩大（多用于群众运动、历史进程）。",
    "context1": "改革开放历程______，创造人类发展奇迹。",
    "context2": "长江经济带建设______，谱写高质量发展新篇章。",
    "distractor1": "气势磅礴",
    "distractor2": "浩浩荡荡",
    "distractor3": "风起云涌",
    "trap1": "专指“宏大历史/社会进程”，不可用于个人事件",
    "trap2": "易与“风起云涌”（侧重快速发展）规模混淆",
    "trap3": "主语需为国家级战略、文明演进等宏大叙事",
    "example_text1": "中华民族伟大复兴征程______，凝聚全体人民力量",
    "example_year1": "2022",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 81,
    "word": "柳暗花明",
    "definition": "形容柳树成荫、繁花似锦的景象。后比喻在困境中出现转机或希望。",
    "context1": "项目陷入僵局时，新技术突破带来______的转机。",
    "context2": "经济下行压力下，政策组合拳促成______的新局面。",
    "distractor1": "峰回路转",
    "distractor2": "绝处逢生",
    "distractor3": "否极泰来",
    "trap1": "本义为自然景致，引申需含“困境→转机”逻辑链",
    "trap2": "易与“峰回路转”（侧重过程曲折）结果混淆",
    "trap3": "不可用于无困境前提的场景（如“发展柳暗花明”错误）",
    "example_text1": "乡村振兴遇瓶颈，数字技术应用迎来______契机",
    "example_year1": "2023",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 82,
    "word": "拨云见日",
    "definition": "拨开云雾，见到太阳。比喻冲破黑暗见到光明，或消除困惑明白真相。",
    "context1": "司法公开机制有效______，提升群众司法信任度。",
    "context2": "数据透明化举措使政策效果______，消除公众疑虑。",
    "distractor1": "水落石出",
    "distractor2": "真相大白",
    "distractor3": "豁然开朗",
    "trap1": "强调“主动作为驱散迷雾”，非被动等待（vs“水落石出”）",
    "trap2": "易与“豁然开朗”（侧重思想通透）对象混淆",
    "trap3": "多用于制度建设、信息公开、学术研究等场景",
    "example_text1": "审计监督强化使财政资金流向______",
    "example_year1": "2022",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 83,
    "word": "相形见绌",
    "definition": "跟同类的人或事物比较起来显得远远不如（贬义）。",
    "context1": "传统制造模式在智能化浪潮中______，亟待升级。",
    "context2": "人工翻译效率与AI工具相比______，倒逼行业转型。",
    "distractor1": "黯然失色",
    "distractor2": "捉襟见肘",
    "distractor3": "自惭形秽",
    "trap1": "**必须含比较语境**（隐含“与...相比”）",
    "trap2": "易与“黯然失色”（侧重失去光彩）程度混淆",
    "trap3": "不可单独使用（如“他相形见绌”缺比较对象）",
    "example_text1": "部分地方政务服务在数字化浪潮中______",
    "example_year1": "2021",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 84,
    "word": "出类拔萃",
    "definition": "超出同类之上（多指品德、才能）。",
    "context1": "青年科技人才______，在关键核心技术攻关中挑大梁。",
    "context2": "该企业以______的产品质量赢得国际市场认可。",
    "distractor1": "鹤立鸡群",
    "distractor2": "卓尔不群",
    "distractor3": "超群绝伦",
    "trap1": "强调“综合能力超群”，非单点突出（vs“鹤立鸡群”）",
    "trap2": "易与“卓尔不群”（侧重个性独特）侧重点混淆",
    "trap3": "主语多为人才、成果、品质等积极对象",
    "example_text1": "基层干部中涌现出一批______的改革先锋",
    "example_year1": "2020",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 85,
    "word": "无与伦比",
    "definition": "没有能比得上的（多指事物非常完美）。",
    "context1": "中华文化包容性具有______的历史优势。",
    "context2": "该工程展现的建造精度达到______的世界水平。",
    "distractor1": "无可比拟",
    "distractor2": "举世无双",
    "distractor3": "登峰造极",
    "trap1": "强调“绝对唯一性”，程度重于“无可比拟”",
    "trap2": "易与“登峰造极”（含极致义，可含贬义）感情色彩混淆",
    "trap3": "多用于文化、工艺、成就等具历史维度的对象",
    "example_text1": "中国高铁网络规模与效率______",
    "example_year1": "2019",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 86,
    "word": "脱颖而出",
    "definition": "锥尖透过布囊显露出来。比喻人的才能全部显现出来。",
    "context1": "青年科研人员在重大专项中______，获破格晋升。",
    "context2": "市场化改革使一批创新型民企______，引领行业发展。",
    "distractor1": "崭露头角",
    "distractor2": "出类拔萃",
    "distractor3": "锋芒毕露",
    "trap1": "强调“才能从群体中显现”，需有竞争环境前提",
    "trap2": "易与“崭露头角”（初期显露）阶段混淆",
    "trap3": "常与“在...中”结构搭配（如“在竞赛中脱颖而出”）",
    "example_text1": "乡村振兴实践中，本土人才______",
    "example_year1": "2022",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 87,
    "word": "崭露头角",
    "definition": "比喻突出地显露出才能和本领（多指初期表现）。",
    "context1": "95后工程师在航天任务中______，展现新生代力量。",
    "context2": "县域电商直播新业态______，带动农产品上行。",
    "distractor1": "初露锋芒",
    "distractor2": "脱颖而出",
    "distractor3": "小荷才露",
    "trap1": "强调“初期显露”，非完全成熟（vs“脱颖而出”）",
    "trap2": "易与“初露锋芒”（仅表开始）影响力混淆",
    "trap3": "多用于青年人才、新兴事物的发展初期",
    "example_text1": "数字经济新赛道上，粤企______",
    "example_year1": "2023",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 88,
    "word": "大显身手",
    "definition": "充分显露自己的本领或才能。",
    "context1": "技能大赛为工匠们提供______的舞台。",
    "context2": "应急演练中，无人机编队______，高效完成搜救任务。",
    "distractor1": "一展身手",
    "distractor2": "大展宏图",
    "distractor3": "各显神通",
    "trap1": "强调“实践场景中的能力施展”，非单纯“有才能”",
    "trap2": "易与“大展宏图”（侧重规划远大）范围混淆",
    "trap3": "常与“在...中/为...提供”等平台性语境搭配",
    "example_text1": "新基建领域为企业______创造广阔空间",
    "example_year1": "2021",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 89,
    "word": "望其项背",
    "definition": "能够望见别人的颈项和背脊，表示赶得上或比得上（多用于否定式）。",
    "context1": "我国芯片制造工艺与国际顶尖水平仍难______。",
    "context2": "传统车企电动化转型速度尚无法______新势力品牌。",
    "distractor1": "望尘莫及",
    "distractor2": "并驾齐驱",
    "distractor3": "比肩而立",
    "trap1": "**几乎只用于否定句**（如“难以望其项背”）",
    "trap2": "易误用为肯定句（如“能望其项背”表追不上，实为错误）",
    "trap3": "公考高频陷阱！需警惕题干双重否定",
    "example_text1": "高端医疗器械国产化率低，关键技术仍难______国际巨头",
    "example_year1": "2020",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 90,
    "word": "望尘莫及",
    "definition": "只望见前面人马扬起的尘土而追赶不上。形容远远落后。",
    "context1": "研发投入强度与发达国家相比仍______。",
    "context2": "基础教育数字化水平与先进地区差距______。",
    "distractor1": "瞠乎其后",
    "distractor2": "不可企及",
    "distractor3": "相形见绌",
    "trap1": "强调“距离遥远+无法追赶”，程度重于“望其项背”",
    "trap2": "易与“瞠乎其后”（书面语）语体混淆",
    "trap3": "多用于量化指标对比（科技/教育/经济）",
    "example_text1": "人工智能专利数量与头部企业相比______",
    "example_year1": "2022",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 91,
    "word": "相提并论",
    "definition": "把不同的人或事物放在一起谈论或看待（多用于否定式）。",
    "context1": "传统手工艺的文化价值与普通商品不可______。",
    "context2": "基础科学研究周期与商业回报预期不能______。",
    "distractor1": "混为一谈",
    "distractor2": "等量齐观",
    "distractor3": "同日而语",
    "trap1": "强调“性质/层次不同”，需含否定语境（如“不可”）",
    "trap2": "易与“混为一谈”（主动混淆）动作混淆",
    "trap3": "公考高频陷阱！常以“可以相提并论”形式设错",
    "example_text1": "文化遗产保护与商业开发不可______",
    "example_year1": "2023",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 92,
    "word": "同日而语",
    "definition": "放在同一时间谈论。指相提并论（多用于否定式）。",
    "context1": "今日科技实力与十年前已不可______。",
    "context2": "改革成效与初期探索阶段不可______。",
    "distractor1": "相提并论",
    "distractor2": "等量齐观",
    "distractor3": "一概而论",
    "trap1": "强调“时间维度差异”，需含“今昔对比”语境",
    "trap2": "易与“相提并论”（泛指不同事物）范围混淆",
    "trap3": "几乎只用于否定句（如“不可同日而语”）",
    "example_text1": "当前数字治理能力与十年前相比不可______",
    "example_year1": "2022",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 93,
    "word": "等量齐观",
    "definition": "不管事物间的差异，同等看待。",
    "context1": "传统文化精华与糟粕不能______，需批判继承。",
    "context2": "不同发展阶段的经济体政策需求不可______。",
    "distractor1": "相提并论",
    "distractor2": "混为一谈",
    "distractor3": "一视同仁",
    "trap1": "强调“忽视差异性”，含贬义（vs“一视同仁”褒义）",
    "trap2": "易与“一视同仁”（公平对待）感情色彩混淆",
    "trap3": "多用于学术、政策等需区分对待的场景",
    "example_text1": "城乡发展问题复杂，不可______简单套用模式",
    "example_year1": "2021",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 94,
    "word": "一概而论",
    "definition": "用同一标准来对待或处理不同的事物（多含贬义）。",
    "context1": "区域发展差异显著，政策制定切忌______。",
    "context2": "学生个体禀赋不同，教育方法不应______。",
    "distractor1": "等量齐观",
    "distractor2": "一刀切",
    "distractor3": "以偏概全",
    "trap1": "强调“方法僵化”，常与“切忌”“不能”搭配",
    "trap2": "易与“以偏概全”（结论片面）逻辑混淆",
    "trap3": "多用于政策、教育、管理等需差异化场景",
    "example_text1": "基层治理需精准施策，避免______",
    "example_year1": "2020",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 95,
    "word": "力有未逮",
    "definition": "能力达不到（书面语，谦辞）。",
    "context1": "面对复杂舆情，基层宣传队伍______，亟需专业支持。",
    "context2": "技术攻关涉及多学科交叉，单靠企业研发______。",
    "distractor1": "力不从心",
    "distractor2": "无能为力",
    "distractor3": "鞭长莫及",
    "trap1": "“逮”读dài，书面语，多用于正式场合自谦",
    "trap2": "易与“力不从心”（主观感受）语体混淆",
    "trap3": "主语多为组织/团队，强调客观能力不足",
    "example_text1": "跨区域生态治理需协同机制，单方行动______",
    "example_year1": "2019",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 96,
    "word": "爱莫能助",
    "definition": "虽然同情，但无力帮助。",
    "context1": "对小微企业融资困境深表关切，但受限于政策权限______。",
    "context2": "群众反映历史遗留问题复杂，部门协调难度大，只能______。",
    "distractor1": "无能为力",
    "distractor2": "束手无策",
    "distractor3": "鞭长莫及",
    "trap1": "强调“主观同情+客观无能”，含无奈语气",
    "trap2": "易与“无能为力”（中性描述）情感色彩混淆",
    "trap3": "多用于人际求助、政策执行等场景",
    "example_text1": "社区工作者对居民特殊诉求常感______",
    "example_year1": "2022",
    "example_exam1": "广东事业单位统考",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 97,
    "word": "鞭长莫及",
    "definition": "原意是鞭子虽长，但打不到马腹。比喻力量达不到。",
    "context1": "跨境数据监管存在盲区，执法效力______。",
    "context2": "偏远山区公共服务覆盖成本高，政府资源______。",
    "distractor1": "力有未逮",
    "distractor2": "望洋兴叹",
    "distractor3": "爱莫能助",
    "trap1": "强调“空间/管辖范围限制”，非能力不足（vs“力有未逮”）",
    "trap2": "易与“望洋兴叹”（心理感受）侧重点混淆",
    "trap3": "主语多为政府、组织等具管辖权的主体",
    "example_text1": "国际反垄断协作中，单边措施常______",
    "example_year1": "2021",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 98,
    "word": "望洋兴叹",
    "definition": "仰望海神若而叹息。比喻要做一件事而力量不够，感到无可奈何。",
    "context1": "面对海量数据处理需求，传统IT架构只能______。",
    "context2": "中小企业参与国际标准制定时往往______。",
    "distractor1": "鞭长莫及",
    "distractor2": "力不从心",
    "distractor3": "无可奈何",
    "trap1": "强调“面对宏大目标时的无力感”，含形象化表达",
    "trap2": "易与“无可奈何”（泛指无奈）文学性混淆",
    "trap3": "多用于技术、资本、规模等差距悬殊场景",
    "example_text1": "芯片制造设备国产化之路令业界______",
    "example_year1": "2020",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 99,
    "word": "回天乏术",
    "definition": "形容局势危急或病情严重，已无法挽回。",
    "context1": "企业债务危机积重难返，重组方案______。",
    "context2": "生态系统退化至临界点，修复工作______。",
    "distractor1": "无力回天",
    "distractor2": "积重难返",
    "distractor3": "病入膏肓",
    "trap1": "程度最重，强调“完全无法挽救”",
    "trap2": "易与“积重难返”（尚可努力）可能性混淆",
    "trap3": "多用于经济、生态、健康等系统性崩溃场景",
    "example_text1": "地方财政窟窿过大，短期纾困措施______",
    "example_year1": "2023",
    "example_exam1": "国考（副省级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 100,
    "word": "捉襟见肘",
    "definition": "拉一下衣襟就露出胳膊肘。形容衣服破烂，也比喻困难重重，应付了这方面，那方面又出问题。",
    "context1": "基层编制紧张，一人多岗导致工作______。",
    "context2": "财政预算刚性支出占比高，民生投入______。",
    "distractor1": "顾此失彼",
    "distractor2": "左支右绌",
    "distractor3": "寅吃卯粮",
    "trap1": "本义为物质匮乏，引申为资源全面紧张",
    "trap2": "易与“顾此失彼”（侧重顾此失彼）表现形式混淆",
    "trap3": "常与“财政”“人力”“时间”等资源短缺搭配",
    "example_text1": "应急管理体系在多灾种并发时______",
    "example_year1": "2022",
    "example_exam1": "国考（地市级行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
  },
  {
    "id": 101,
    "word": "顾此失彼",
    "definition": "顾了这个，丢了那个。形容无法全面兼顾。",
    "context1": "多线程任务推进中，团队易出现______的窘境。",
    "context2": "政策执行若缺乏统筹，将导致______的碎片化效果。",
    "distractor1": "捉襟见肘",
    "distractor2": "左支右绌",
    "distractor3": "首尾难顾",
    "trap1": "强调“注意力/资源分配失衡”，非总量不足（vs“捉襟见肘”）",
    "trap2": "易与“首尾难顾”（空间两端）范围混淆",
    "trap3": "多用于管理、执行、协调等需全局观的场景",
    "example_text1": "基层减负需系统施策，避免______",
    "example_year1": "2021",
    "example_exam1": "广东省考（行测）",
    "example_text2": "",
    "example_year2": "",
    "example_exam2": ""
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
        // 确保ID类型一致，将wordId转换为数字进行比较
        return wordLibrary.find(word => word.id === parseInt(wordId));
    }
    
    // 然后选择已到复习时间的词语
    const dueWords = wordLibrary.filter(word => {
        const wordIdStr = word.id.toString(); // 将数字ID转换为字符串
        const status = data.wordStatus[wordIdStr];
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
    const wordId = word.id.toString(); // 统一使用字符串类型的ID
    
    // 如果是第一次学习，添加到已学列表
    if (!data.learnedWords.includes(wordId)) {
        data.learnedWords.push(wordId);
    }
    
    // 更新词语状态，设置复习时间
    const status = data.wordStatus[wordId] || { level: 0 };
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
    data.wordStatus[wordId] = status;
    
    saveLearningData(data);
    updateProgress();
    
    // 显示下一个词语
    const nextWord = getNextWord();
    renderWordDetail(nextWord);
}

// 标记词语为仍模糊
function markAsUnknown(word) {
    const data = getLearningData();
    const wordId = word.id.toString(); // 统一使用字符串类型的ID
    
    // 将词语加入复习队列
    if (!data.reviewQueue.includes(wordId)) {
        data.reviewQueue.push(wordId);
    }
    
    // 更新词语状态
    const status = data.wordStatus[wordId] || {};
    status.level = 0;
    status.reviewDate = null;
    data.wordStatus[wordId] = status;
    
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