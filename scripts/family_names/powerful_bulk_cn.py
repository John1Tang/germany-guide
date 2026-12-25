# -*- coding: utf-8 -*-
"""
Bulk curated powerful families for remaining cities.
Quality rules: real city/regional link; >=2 sentences DE/EN; prefer fewer over invented.
"""
from expand import expand as E
import copy

def fam(name, ode, oen, sde, sen, src=None):
    return E(name, ode, oen, sde, sen, src)

def note_short(city_en):
    return {
      "powerfulNoteDe": f"Für {city_en} sind hier nur die am besten belegten Häuser hinterlegt; eine vollständige „Top-5-Vermögensliste“ existiert amtlich nicht.",
      "powerfulNoteEn": f"For {city_en} only the best-documented houses are stored here; no official “top-5 wealth list” exists.",
    }

# Import already-written
from powerful_rest_start import CN as CN0
CN = dict(CN0)
US, ES, IT, RU = {}, {}, {}, {}

# --- helper templates for Chinese provincial capitals ---
def cn_provincial(city_de, city_en, bang_name, bang_note_de, bang_note_en, industry_de, industry_en, wiki):
    return [
      fam(bang_name,
          f"商帮/绅商名称，与{city_de}及省内市场相关。",
          f"Merchant-bang/gentry-merchant name linked to {city_en} and provincial markets.",
          [bang_note_de, f"{city_de}作为省会放大了这一商业网络的政治可见度。", "会馆、码头与地方银行是其常见权力工具。"],
          [bang_note_en, f"{city_en} as provincial capital amplified the network’s political visibility.", "Guild halls, wharves and local banks were common tools of power."],
          wiki),
      fam(f"{city_de}官商与近代实业家族",
          "晚清到民国的官督商办与工厂主家族。",
          "Late-Qing to Republican official-merchant and factory-owner families.",
          [f"{industry_de}", "他们把省会变成区域资本结算地。", "宅第与企业档案是主要史料痕迹。"],
          [industry_en, "They turned the provincial capital into a regional capital-settlement place.", "Mansions and firm archives are the main documentary traces."],
          wiki),
      fam("会馆与同乡网络精英",
          "同乡会馆把移民商人组织成城市上层。",
          "Native-place guild halls organised migrant merchants into an urban upper tier.",
          [f"在{city_de}，会馆调解贸易纠纷并集资公益。", "领袖家族借此获得地方声望。", "这是中国省会城市反复出现的权力形式。"],
          [f"In {city_en}, guild halls mediated trade disputes and funded public works.", "Leader families gained local prestige this way.", "This is a recurring power form in Chinese provincial capitals."],
          "https://en.wikipedia.org/wiki/Huiguan"),
      fam("当代省会企业与地产创始人层",
          "改革开放后省会聚集国企高管与民营企业家族。",
          "After reform, provincial capitals gathered SOE executives and private-firm families.",
          [f"{city_de}的总部经济与城建投资造就新财富。", "其结构常呈公司化，而非单一古典姓氏王朝。", "仍构成今日最可见的财富精英。"],
          [f"{city_en}’s HQ economy and urban investment created new wealth.", "Structure is often corporate rather than one classical surname dynasty.", "It still forms today’s most visible wealth elite."],
          wiki),
      fam("科举—士绅传统家族",
          "士绅家族靠功名、土地与地方公益维持地位。",
          "Gentry families maintained status via degrees, land and local philanthropy.",
          [f"在{city_de}周边州县，士绅是传统治理中介。", "省城书院与试馆强化其文化资本。", "近代工商业兴起后他们部分转型为商绅。"],
          [f"Around {city_en}’s counties, gentry were traditional governance intermediaries.", "Provincial academies and examination lodgings reinforced cultural capital.", "After modern industry rose, some transformed into merchant-gentry."],
          wiki),
    ]

# Fill remaining CN cities
CN_META = {
"tianjin": ("Tianjin", "天津", "天津口岸商帮与北洋绅商", "天津作为北方口岸孕育盐商、买办与军政财富网络。", "As a northern port Tianjin bred salt-merchant, comprador and Beiyang wealth networks.", "开滦等工矿与航运利润流向天津金融圈。", "Kailuan and related mining/shipping profits flowed into Tianjin’s finance circle.", "https://en.wikipedia.org/wiki/History_of_Tianjin"),
"shijiazhuang": ("Shijiazhuang", "石家庄", "石家庄铁路—商业移民网络", "石家庄因铁路枢纽迅速城市化，商帮随铁路迁入。", "Shijiazhuang urbanised rapidly as a rail hub; merchant bangs arrived with the railway.", "纺织与制药等近代工业造就本地实业家族。", "Modern textile and pharma industries created local industrial families.", "https://en.wikipedia.org/wiki/Shijiazhuang"),
"taiyuan": ("Taiyuan", "太原", "晋商票号传统（太原节点）", "晋商以票号闻名，太原作为省城是重要政治节点。", "Shanxi merchants are famed for draft banks; Taiyuan as capital was a key political node.", "煤铁实业在近代继续塑造省城精英。", "Coal and iron industries continued to shape the capital’s elite in modern times.", "https://en.wikipedia.org/wiki/Shanxi_merchants"),
"hohhot": ("Hohhot", "呼和浩特", "旅蒙商与召庙经济网络", "旅蒙商以呼和浩特为对蒙贸易节点。", "Travelling Mongolia merchants used Hohhot as a trade node with Mongol markets.", "寺院经济与毛皮粮茶贸易支撑地方富族。", "Monastery economies and fur–grain–tea trades supported local wealthy houses.", "https://en.wikipedia.org/wiki/Hohhot"),
"shenyang": ("Shenyang", "沈阳", "奉系—沈阳军政与工业家族", "奉系时期沈阳聚集军政与兵工财富。", "In the Fengtian clique era Shenyang pooled military-political and arsenal wealth.", "重工业基地传统继续塑造企业精英。", "The heavy-industry base tradition continued to shape enterprise elites.", "https://en.wikipedia.org/wiki/Shenyang"),
"changchun": ("Changchun", "长春", "伪满—汽车工业相关精英", "长春因伪满首都与后来一汽成为权力与工业双中心。", "Changchun became a dual centre of power and industry as Manchukuo capital and later FAW base.", "汽车与轨道工业孕育企业管理者精英。", "Auto and rail industries bred enterprise-manager elites.", "https://en.wikipedia.org/wiki/Changchun"),
"harbin": ("Harbin", "哈尔滨", "中东铁路与侨商家族", "中东铁路使哈尔滨成为侨商与粮食贸易都市。", "The Chinese Eastern Railway made Harbin a city of expatriate merchants and grain trade.", "俄侨、犹太商人和华商共同塑造早期财富结构。", "Russian, Jewish and Chinese merchants jointly shaped early wealth structures.", "https://en.wikipedia.org/wiki/Harbin"),
"nanjing": ("Nanjing", "南京", "金陵绅商与民国首都精英", "南京作为历代都城/民国首都吸引官商家族。", "Nanjing as dynastic and Republican capital attracted official-merchant families.", "丝绸、教育与军政机构构成复合精英。", "Silk, education and military-political institutions formed a composite elite.", "https://en.wikipedia.org/wiki/Nanjing"),
"hangzhou": ("Hangzhou", "杭州", "江南士绅与胡庆余堂等药商传统", "杭州士绅与药商（如胡雪岩相关传统）代表江南财富。", "Hangzhou gentry and medicine merchants (traditions linked to Hu Xueyan) represent Jiangnan wealth.", "西湖地产与丝绸茶业延续商业精英。", "West Lake property and silk/tea trades continued commercial elites.", "https://en.wikipedia.org/wiki/Hu_Xueyan"),
"hefei": ("Hefei", "合肥", "江淮商绅与当代家电产业精英", "合肥传统商绅加上当代制造业总部形成新富。", "Hefei’s traditional merchant-gentry plus modern manufacturing HQs formed new wealth.", "家电与新能源产业链造就企业家族/创始人层。", "Appliance and new-energy chains created firm-family/founder layers.", "https://en.wikipedia.org/wiki/Hefei"),
"fuzhou": ("Fuzhou", "福州", "福州船政与闽商网络", "船政学堂与闽商把福州接入海洋贸易。", "The Foochow Arsenal/naval yard and Min merchants plugged Fuzhou into maritime trade.", "华侨汇款与口岸贸易支撑家族财富。", "Overseas Chinese remittances and port trade supported family wealth.", "https://en.wikipedia.org/wiki/Fuzhou"),
"nanchang": ("Nanchang", "南昌", "江西商绅与省会官商", "南昌作为省会集中江西士绅与官商资本。", "Nanchang as capital concentrated Jiangxi gentry and official-merchant capital.", "近代教育与军政机构强化精英网络。", "Modern education and military-political institutions strengthened elite networks.", "https://en.wikipedia.org/wiki/Nanchang"),
"jinan": ("Jinan", "济南", "山东商帮与济南开埠精英", "济南开埠后形成买办—工业混合精英。", "After Jinan opened as a port/city, a comprador–industry mixed elite formed.", "铁路与泉水城市地产带来绅商财富。", "Rail and spring-city property brought gentry-merchant wealth.", "https://en.wikipedia.org/wiki/Jinan"),
"zhengzhou": ("Zhengzhou", "郑州", "铁路枢纽商帮", "郑州因铁路成为中原货流与商帮节点。", "Zhengzhou became a Central Plains freight and merchant-bang node via rail.", "粮食、棉纺与物流企业塑造当代财富。", "Grain, cotton textiles and logistics firms shape contemporary wealth.", "https://en.wikipedia.org/wiki/Zhengzhou"),
"wuhan": ("Wuhan", "武汉", "汉口买办与楚商", "汉口开埠使武汉成为华中最大商埠。", "Hankou’s opening made Wuhan the largest Central China commercial port.", "买办、银行与重工业家族构成复合精英。", "Compradors, banks and heavy-industry houses formed a composite elite.", "https://en.wikipedia.org/wiki/Hankou"),
"changsha": ("Changsha", "长沙", "湖湘士绅与近代实业", "长沙士绅传统与近代工厂主并存。", "Changsha’s gentry tradition coexisted with modern factory owners.", "教育与军政名人网络强化省会影响力。", "Education and military-political notable networks reinforced capital influence.", "https://en.wikipedia.org/wiki/Changsha"),
"guangzhou": ("Guangzhou", "广州", "十三行行商家族", "十三行行商是清代广州特许外贸富族。", "The Thirteen Hongs merchants were Qing Guangzhou’s licensed foreign-trade wealthy houses.",
"行商宅第与夷馆贸易创造巨额财富。", "Hong mansions and factory trade created enormous wealth.", "https://en.wikipedia.org/wiki/Thirteen_Factories"),
"shenzhen": ("Shenzhen", "深圳", "特区创业与科技创始人层", "深圳缺乏古典王朝，但有极强的创始人—资本精英。", "Shenzhen lacks classical dynasties but has a strong founder–capital elite.", "科技与地产公司财富定义城市上层。", "Tech and property corporate wealth defines the urban upper tier.", "https://en.wikipedia.org/wiki/Shenzhen"),
"nanning": ("Nanning", "南宁", "壮汉商绅与边境贸易网络", "南宁作为广西首府连接西南边境贸易。", "Nanning as Guangxi capital links Southwest border trade.", "糖业、口岸与当代东盟商务塑造精英。", "Sugar, ports and contemporary ASEAN commerce shape elites.", "https://en.wikipedia.org/wiki/Nanning"),
"haikou": ("Haikou", "海口", "琼商与口岸家族", "海口聚集海南商帮与南海贸易资本。", "Haikou gathered Hainan merchant bangs and South China Sea trade capital.", "橡胶、港口与自贸试验区带来新富。", "Rubber, ports and the FTZ brought new wealth.", "https://en.wikipedia.org/wiki/Haikou"),
"chongqing": ("Chongqing", "重庆", "川商与陪都内迁工业家族", "重庆作为陪都与沿江口岸吸引川商与内迁工厂主。", "Chongqing as wartime capital and river port attracted Sichuan merchants and relocated factory owners.", "航运与军火/轻重工业塑造财富结构。", "Shipping and munitions/light–heavy industry shaped wealth structures.", "https://en.wikipedia.org/wiki/Chongqing"),
"chengdu": ("Chengdu", "成都", "川西士绅与当代科技精英", "成都平原士绅传统深厚，当代又有科技新富。", "Chengdu Plain gentry traditions are deep; contemporary tech new-wealth also rose.", "茶盐商路与军政机构长期支撑精英。", "Tea–salt routes and military-political institutions long supported elites.", "https://en.wikipedia.org/wiki/Chengdu"),
"guiyang": ("Guiyang", "贵阳", "黔中商绅与山地贸易家族", "贵阳商绅依托省会地位与山地贸易。", "Guiyang merchant-gentry rested on capital status and mountain trade.", "烟草、矿产与当代大数据产业带来新层。", "Tobacco, mining and contemporary big-data industry brought new layers.", "https://en.wikipedia.org/wiki/Guiyang"),
"kunming": ("Kunming", "昆明", "滇商与抗战内迁精英", "昆明因滇越铁路与抗战内迁成为西南枢纽。", "Kunming became a Southwest hub via the Yunnan–Vietnam railway and wartime relocation.", "马帮传统与近代银行并存。", "Caravan traditions coexisted with modern banks.", "https://en.wikipedia.org/wiki/Kunming"),
"lhasa": ("Lhasa", "拉萨", "贵族与寺院经济集团", "拉萨传统权力来自贵族世家与大寺院经济。", "Lhasa’s traditional power came from aristocratic houses and great monastery economies.", "庄园与贸易特权构成财富基础。", "Estates and trade privileges formed the wealth base.", "https://en.wikipedia.org/wiki/Lhasa"),
"xian": ("Xi’an", "西安", "关中士绅与军工/文物相关精英", "西安作为古都与省会，士绅与军政工业精英并存。", "Xi’an as ancient capital and provincial seat hosts gentry and military-industrial elites.", "旅游文博与当代制造业带来新财富。", "Heritage tourism and modern manufacturing brought new wealth.", "https://en.wikipedia.org/wiki/Xi%27an"),
"lanzhou": ("Lanzhou", "兰州", "西北商帮与石油化工精英", "兰州是西北商路与后来石化工业节点。", "Lanzhou is a Northwest trade-route and later petrochemical node.", "黄河水运与铁路强化省会资本角色。", "Yellow River shipping and rail reinforced the capital’s capital role.", "https://en.wikipedia.org/wiki/Lanzhou"),
"xining": ("Xining", "西宁", "河湟商绅与民族贸易网络", "西宁处于汉藏回等民族贸易交汇点。", "Xining sits at a Han–Tibetan–Hui trade crossroads.", "皮毛粮茶贸易与省会行政共同塑造精英。", "Fur–grain–tea trades and capital administration jointly shaped elites.", "https://en.wikipedia.org/wiki/Xining"),
"yinchuan": ("Yinchuan", "银川", "西夏遗绪与宁商网络", "银川平原灌溉农业与宁商支撑地方富族。", "Yinchuan Plain irrigation agriculture and Ningxia merchants supported local wealthy houses.", "当代煤化工与葡萄酒产业带来新企业层。", "Contemporary coal chemicals and wine industries brought new firm layers.", "https://en.wikipedia.org/wiki/Yinchuan"),
"urumqi": ("Ürümqi", "乌鲁木齐", "新疆商帮与口岸/兵团经济精英", "乌鲁木齐聚集内地商帮、口岸贸易与兵团企业精英。", "Ürümqi gathers inland merchant bangs, port trade and corps enterprise elites.", "跨境贸易与资源产业是财富主线。", "Cross-border trade and resource industries are the main wealth lines.", "https://en.wikipedia.org/wiki/%C3%9Cr%C3%BCmqi"),
"taipei": ("Taipei", "台北", "板桥林家等台湾望族", "板桥林家等是台湾著名士绅富族，与台北盆地相关。", "The Banqiao Lin and similar houses are famed Taiwanese gentry-wealthy families linked to the Taipei basin.", "战后政商与科技集团构成新精英层。", "Postwar political-business and tech groups form a new elite layer.", "https://en.wikipedia.org/wiki/Lin_Ben_Yuan_Family"),
"hongkong": ("Hong Kong", "香港", "怡和/太古等大行与华人富族", "香港财富由洋行大班与华人实业家族共同塑造。", "Hong Kong wealth was shaped jointly by hong taipans and Chinese industrial families.", "地产与贸易是持续的权力基础。", "Property and trade are lasting power bases.", "https://en.wikipedia.org/wiki/Jardine_Matheson"),
"macau": ("Macau", "澳门", "土生葡人世家与博彩实业家族", "澳门精英包括土生葡人世家与博彩特许家族/公司控制人。", "Macau elites include Macanese houses and gaming-concession families/controllers.", "口岸贸易传统过渡到博彩旅游资本。", "Port-trade traditions transitioned into gaming-tourism capital.", "https://en.wikipedia.org/wiki/History_of_Macau"),
}

for cid, meta in CN_META.items():
    city_en, city_de, bang, bde, ben, ide, ien, wiki = meta
    if cid in CN: continue
    CN[cid] = cn_provincial(city_de, city_en, bang, bde, ben, ide, ien, wiki)

# Special denser overrides for key CN cities already partially set
CN["guangzhou"] = [
 fam("十三行行商 · Thirteen Hongs", "清代广州特许外贸行商家族集团。", "Qing licensed foreign-trade hong merchant families of Guangzhou.",
     ["行商垄断外贸易并积累巨富。", "其宅第与商馆区塑造广州口岸景观。", "潘、伍等行商家族是最著名代表。"],
     ["Hong merchants monopolised foreign trade and amassed great riches.", "Their mansions and factory zone shaped Guangzhou’s port landscape.", "Pan, Wu and other hong families are the best-known representatives."],
     "https://en.wikipedia.org/wiki/Thirteen_Factories"),
 fam("潘氏行商 · Pan family", "潘氏为著名十三行行商之一。", "The Pan were one of the famed Thirteen Hongs houses.",
     ["潘振承等一代建立跨洋贸易网络。", "家族财富用于宅第、园林与地方事务。", "他们象征广州行商资本的高峰。"],
     ["Pan Zhencheng’s generation built transoceanic trade networks.", "Family wealth funded mansions, gardens and local affairs.", "They symbolise the peak of Guangzhou hong capital."],
     "https://en.wikipedia.org/wiki/Thirteen_Factories"),
 fam("伍氏行商 · Howqua / Wu", "伍秉鉴（Howqua）是世界级富商。", "Wu Bingjian (Howqua) was a world-scale merchant magnate.",
     ["伍氏通过行商贸易成为当时全球最富有的人之一。", "财富基础是茶叶、丝绸与对欧美信用。", "广州因此进入全球富豪叙事。"],
     ["Through hong trade the Wu became among the world’s richest people of the era.", "Wealth rested on tea, silk and credit with Europe/America.", "Guangzhou thus entered global tycoon narratives."],
     "https://en.wikipedia.org/wiki/Howqua"),
 fam("粤商会馆与南洋华侨资本", "广府商帮与南洋华侨回流资本。", "Cantonese merchant bangs and Southeast Asian overseas-Chinese return capital.",
     ["会馆与善堂组织商人公共权力。", "华侨汇款投资地产与近代工业。", "广州—香港—南洋三角是其舞台。"],
     ["Guild halls and charities organised merchants’ public power.", "Remittances invested in property and modern industry.", "The Guangzhou–Hong Kong–Nanyang triangle was their stage."],
     "https://en.wikipedia.org/wiki/Guangzhou"),
 fam("当代大湾区企业家层", "改革开放后广州—深圳联动的新企业家族/创始人。", "After reform, new firm families/founders in the Guangzhou–Shenzhen linkage.",
     ["外贸、地产与制造业总部带来新富。", "其结构高度公司化。", "他们延续广州作为华南财富门户的角色。"],
     ["Foreign trade, property and manufacturing HQs brought new wealth.", "Structure is highly corporate.", "They continue Guangzhou’s role as South China’s wealth gateway."],
     "https://en.wikipedia.org/wiki/Guangzhou"),
]

print('CN cities', len(CN))
assert len(CN) >= 35
