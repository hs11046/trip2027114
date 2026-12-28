// 2027年1月 日本冬季【超過酷】極寒8泊9日！日本三名泉を完全踏破する本州横断の旅！

const TRIP_META = {
  title: '【超過酷】極寒8泊9日！日本三名泉を完全踏破する本州横断の旅！',
  subtitle: '东京 · 草津 · 富山 · 下吕 · 大阪',
  dates: '2027/01/14 (周四) – 01/22 (周五)',
  duration: '8泊9日',
  pax: 2,
  tempRange: '-7°C ～ 10°C',
  network: '中国境内租用移动 Wi-Fi（双人共享，随身携带充电宝；手机保留原卡收短信验证）',
  agodaShareUrl: 'https://www.agoda.com/trips/shared/0fb74a11-b265-404a-b6c7-591dbb2fa775',
  packingTips: [
    '草津(-7°C~0°C)与富山(0°C~5°C)降雪且路面易结暗冰，务必穿防滑防水雪地靴或带冰爪',
    '东京/大阪室内与电车暖气极足，采用「洋葱式穿衣法」：防风防水羽绒服 + 保暖抓绒/毛衣 + 发热内衣',
    '温泉连泡 3 处（草津强酸性、下吕碱性美人汤、有马金银泉），备好保湿面霜、润唇膏与小毛巾',
    '有马温泉「太阁之汤套票」需在「スルッとQRtto」官网用信用卡购买 QR 电子票，保持移动 Wi-Fi 电量充足',
    '东京/大阪二奢购物退税需携带护照原件（多数店 11:00 开门、20:00 关门，避开临关门结账）'
  ],
  qrPassGuide: [
    '套票名称：阪神版「有马温泉 太阁之汤优惠套票」¥3,150/人',
    '包含内容：阪神电车往返 + 神户市营地铁(三宫↔谷上) + 神户电铁(谷上↔有马温泉) + 太阁之汤入馆券',
    '乘车提醒：因入住 RIHGA Place 肥后桥，从「阪神大阪梅田站」出发比难波站更近更省时（四桥线仅1站至西梅田）',
    '换乘铁律：神户三宫 → 神户市营地铁至「谷上」→ 同站台换乘神户电铁至「有马口」→ 有马温泉站（切勿走新开地！）',
    '馆内加购：可现场预约私汤岩盘浴「ひょうたん夢蒸楽」¥2,420/2人·50分钟'
  ]
};

const HOTELS = {
  tokyo: {
    id: 'hotel-tokyo',
    name: 'Cocts Akihabara（秋叶原科茨酒店）',
    jpName: 'Cocts Akihabara',
    city: '东京 · 浅草桥/秋叶原',
    nights: '1/14 – 1/16（2泊）',
    checkIn: '1/14 15:00',
    checkOut: '1/16 10:00',
    room: 'Superior Triple Room（高级三人间）',
    status: 'confirmed',
    lat: 35.699478,
    lng: 139.781379,
    address: '东京都台东区浅草桥 5-2-7 (Asakusabashi 5-2-7, Taito-ku)',
    image: 'https://pix8.agoda.net/hotelImages/23165113/344217209/df944ad965357d74f86209dc4714e43c.jpeg?s=450x293',
    tips: '位置极佳：步行至浅草桥站约7分钟（成田Access特急直达）、至秋叶原站约8分钟，去两国国技馆仅1站、去上野叙々苑约15分钟。',
    days: [1, 2, 3]
  },
  kusatsu: {
    id: 'hotel-kusatsu',
    name: '草津温泉 ふたばや（Futabaya）',
    jpName: 'Kusatsu Onsen Futabaya',
    city: '群马 · 草津温泉',
    nights: '1/16 – 1/17（1泊）',
    checkIn: '1/16 15:00',
    checkOut: '1/17 10:00',
    room: 'Semi Double（半双人房）',
    status: 'confirmed',
    lat: 36.622122,
    lng: 138.597332,
    address: '群马县吾妻郡草津町草津 142-1',
    image: 'https://pix8.agoda.net/hotelImages/3590388/0/19efdbd83e72e54fca6211151e9620da.jpeg?ce=2&s=450x338',
    tips: '紧邻核心地标「汤畑」（步行仅1-2分钟！），夜间看汤畑点灯、逛热乃汤与吃烤串极其方便。从草津巴士总站步行约6分钟。',
    days: [3, 4]
  },
  toyama: {
    id: 'hotel-toyama',
    name: 'Hotel LiveMax Toyama（富山利夫马克斯酒店）',
    jpName: 'ホテルリブマックス富山',
    city: '富山 · 富山站前',
    nights: '1/17 – 1/19（2泊）',
    checkIn: '1/17 15:00',
    checkOut: '1/19 10:00',
    room: 'Twin Room - Non-Smoking（禁烟双床房）',
    status: 'confirmed',
    lat: 36.697372,
    lng: 137.214722,
    address: '富山县富山市新樱町 5-2',
    image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/239040791.jpg?k=594ce8e89e2eb683352b81abec0d44e9b0c1fdcbf6042b8aa784d0308f6b181a&o=',
    tips: '距 JR 富山站南口步行约5-6分钟，往南步行即达富山城址公园与玻璃美术馆，早起搭冰见线或下午搭特急飞驒号都非常从容。',
    days: [4, 5, 6]
  },
  gero: {
    id: 'hotel-gero',
    name: '下吕温泉 小川屋（Gero Onsen Ogawaya）',
    jpName: '下呂温泉 小川屋',
    city: '岐阜 · 下吕温泉',
    nights: '1/19 – 1/20（1泊）',
    checkIn: '1/19 15:00',
    checkOut: '1/20 11:00',
    room: 'Japanese-style Room 渓観荘（和室）',
    status: 'confirmed',
    lat: 35.808643,
    lng: 137.241882,
    address: '岐阜县下吕市汤之岛 570',
    image: 'https://pix8.agoda.net/hotelImages/9075650/858489852/08efa4690445f3ae0df82d652ffdff05.jpeg?ce=0&s=450x338',
    tips: '下吕名宿！以百叠榻榻米浴场「畳風呂」闻名，紧邻飞驒川，退房时间宽裕至 11:00。从下吕站过白鹭桥步行约8分钟（亦有接驳车）。',
    days: [6, 7]
  },
  osaka: {
    id: 'hotel-osaka',
    name: 'RIHGA Place Higobashi（大阪肥后桥丽嘉广场酒店）',
    jpName: 'リーガプレイス肥後橋',
    city: '大阪 · 肥后桥（西区）',
    nights: '1/20 – 1/22（2泊）',
    checkIn: '1/20 15:00',
    checkOut: '1/22 11:00',
    room: 'Compact Twin Non-Smoking（禁烟双床房）',
    status: 'confirmed',
    lat: 34.692170,
    lng: 135.495910,
    address: '大阪府大阪市西区江户堀 1-13-10（四桥线肥后桥站10号出口直达）',
    image: 'https://pix8.agoda.net/hotelImages/6404/77925866/89757d14cf1ef1a4765f07491c64619c.jpeg?ce=2&s=450x302',
    tips: '重要交通贴士：酒店位于地铁四桥线「肥后桥站」旁！北上1站即达西梅田/大阪站（去有马温泉坐阪神大阪梅田更顺！），南下2站即达四桥/心斋桥二奢区，3站达难波！',
    days: [7, 8, 9]
  }
};

const CATEGORY_META = {
  hotel:     { label: '已订住宿', icon: '🏨', color: '#c98624', soft: 'rgba(201,134,36,0.14)' },
  confirmed: { label: '已定行程', icon: '⭐', color: '#c8432b', soft: 'rgba(200,67,43,0.12)' },
  food:      { label: '推荐美食', icon: '🍜', color: '#d96b38', soft: 'rgba(217,107,56,0.13)' },
  onsen:     { label: '温泉体验', icon: '♨️', color: '#1b7a8c', soft: 'rgba(27,122,140,0.13)' },
  sight:     { label: '景点推荐', icon: '🏔️', color: '#2b6cb0', soft: 'rgba(43,108,176,0.13)' },
  shopping:  { label: '二奢购物', icon: '🛍️', color: '#7b4b94', soft: 'rgba(123,75,148,0.13)' },
  transit:   { label: '交通枢纽', icon: '🚉', color: '#3d4f6f', soft: 'rgba(61,79,111,0.12)' }
};

const DAYS = [
  // ===================== DAY 1 =====================
  {
    day: 1,
    date: '1/14',
    weekday: '周四',
    shortCity: '成田→东京站',
    title: '抵达东京 · 东京站西园寺圣地巡礼',
    subtitle: '16:00 抵达成田 → 入住 Cocts Akihabara → 晚赴东京站买 JAGA BOULDE 薯片 & 吃食堂车传统牛肉烩饭',
    weather: '晴 · 2°C ~ 10°C',
    weatherIcon: '☀️',
    color: '#2b6cb0',
    hotelKey: 'tokyo',
    defaultRouteId: 'd1-access',
    routes: [
      {
        id: 'd1-access',
        label: '方案A · 京成Access特急直达 + 晚赴东京站',
        badge: '推荐·省钱直达',
        badgeType: 'rec',
        recommended: true,
        mode: '电铁直达+JR往返',
        duration: '机场→酒店65分 / 往返东京站10分',
        costPerPerson: 1680,
        color: '#2b6cb0',
        summary: '原计划推荐：Access特急直达浅草桥站先放行李，轻装从秋叶原坐2站JR（4分钟，¥150）进东京站改札内，一站搞定 JAGA BOULDE 薯片与食堂车牛肉烩饭！',
        steps: [
          '16:00 成田机场落地、入境取行李、开启移动 Wi-Fi',
          '乘京成电铁「Access 特急（羽田空港/西马込方向）」直达浅草桥站（约60–65分，¥1,380）',
          '17:45 步行 7 分钟至 Cocts Akihabara 办理入住放行李',
          '18:30 步行至 JR 秋叶原站乘山手线/京滨东北线 2 站至 JR 东京站（4分钟，¥150），先不出检票口！',
          '18:45 站内 1F 买「JAGA BOULDE」厚切薯片 → B1F「STATION RESTAURANT THE CENTRAL」享用食堂车传统牛肉烩饭',
          '20:30 从丸之内口出站顺路拍夜景红砖东京站，再刷卡坐 2 站回秋叶原酒店（¥150）'
        ],
        waypoints: [
          [35.7720, 140.3929],
          [35.7805, 140.2650],
          [35.7920, 140.1350],
          [35.7740, 139.9680],
          [35.7470, 139.8580],
          [35.7105, 139.7960],
          [35.6974, 139.7860],
          [35.6995, 139.7814],
          [35.6984, 139.7731],
          [35.6812, 139.7671]
        ]
      },
      {
        id: 'd1-skyliner',
        label: '方案B · 京成Skyliner+换乘 + 晚赴东京站',
        badge: '备选·最快对号座',
        badgeType: 'alt',
        recommended: false,
        mode: '特急+JR/打车',
        duration: '机场→酒店50分',
        costPerPerson: 3040,
        color: '#0f766e',
        summary: '全程对号入座、行李架宽敞舒适；提早约15分钟入住酒店后从容前往东京站打卡 JAGA BOULDE 与食堂车牛肉烩饭。',
        steps: [
          '成田机场乘京成「Skyliner」对号特急至日暮里或京成上野（36–41分钟，¥2,570）',
          '上野站乘JR山手线至秋叶原（¥150）或直接打车 5 分钟直达酒店放行李',
          '轻装乘 JR 2 站赴东京站改札内买 JAGA BOULDE + 吃 THE CENTRAL 牛肉烩饭（往返¥300）'
        ],
        waypoints: [
          [35.7720, 140.3929],
          [35.7920, 140.1350],
          [35.7780, 139.9200],
          [35.7320, 139.7710],
          [35.7120, 139.7740],
          [35.6995, 139.7814],
          [35.6812, 139.7671]
        ]
      },
      {
        id: 'd1-nex',
        label: '方案C · JR 成田特快 N\'EX 直抵东京站先逛再回酒店',
        badge: '备选·落地直奔东京站',
        badgeType: 'alt',
        recommended: false,
        mode: 'JR特急直达东京站',
        duration: '约 58 分钟直抵东京站',
        costPerPerson: 3070,
        color: '#64748b',
        summary: 'N\'EX 直达 JR 东京站检票口内！约18:00落地东京站可直接站内寄存大箱子（或直接进店），先逛 JAGA BOULDE & 吃食堂车烩饭，吃完坐2站JR到秋叶原入住，不走回头路！',
        steps: [
          '成田机场乘 JR N\'EX 直达东京站（约58分钟，¥3,070，含东京都区内免费换乘至秋叶原！）',
          '不出检票口直接买 JAGA BOULDE 薯片 + B1F THE CENTRAL 吃食堂车传统牛肉烩饭',
          '餐后持同一张 N\'EX 车票直接换乘 JR 山手线/总武线至秋叶原/浅草桥步行入住'
        ],
        waypoints: [
          [35.7720, 140.3929],
          [35.6450, 140.1200],
          [35.6850, 139.9600],
          [35.6812, 139.7671],
          [35.6984, 139.7731],
          [35.6995, 139.7814]
        ]
      }
    ],
    stops: [
      {
        id: 'd1-narita',
        name: '成田国际机场 (NRT)',
        jpName: '成田国際空港',
        category: 'transit',
        status: 'confirmed',
        timeSlot: '16:00 抵达',
        lat: 35.7720,
        lng: 140.3929,
        address: '千叶县成田市古込1-1',
        hours: '24小时',
        price: '—',
        description: '国际航班抵达，入境取行李后前往地下B1铁道乘车口购买京成电铁车票或直接刷 Suica/Pasmo。',
        highlights: ['Access特急约40分钟一班', '建议提前绑定Apple Pay Suica'],
        tips: '移动 Wi-Fi 开机测试连网；在机场便利店可顺手买热饮或补充现金。'
      },
      {
        id: 'd1-asakusabashi-sta',
        name: '浅草桥站（都营浅草线 / JR总武线）',
        jpName: '浅草橋駅',
        category: 'transit',
        status: 'recommended',
        timeSlot: '约 17:45 到达',
        lat: 35.6974,
        lng: 139.7860,
        address: '东京都台东区浅草桥1丁目',
        hours: '首班~末班车',
        price: '—',
        description: '京成 Access 特急直达站，出A4/东口步行约7分钟即可到达 Cocts Akihabara。',
        highlights: ['直达免换乘', '下町风情街区'],
        tips: '带大行李箱请留意站内电梯出口（A3出口有电梯）。'
      },
      {
        id: 'd1-jagaboulde',
        name: 'JAGA BOULDE 东京站店（进化系厚切薯片）',
        jpName: 'じゃがボルダ JR東京駅グランスタ東京店',
        category: 'food',
        status: 'confirmed',
        timeSlot: '18:45 [已定·东京站1F改札内]',
        lat: 35.6820,
        lng: 139.7679,
        address: 'JR东京站 1F 检票口内 Gransta Tokyo（八重洲北口/新干线北换乘口 吹き抜けエリア）',
        hours: '周一～周六 08:00 – 22:00（周四营业至22点！）',
        price: '约 ¥993 – ¥1,100 / 盒（4袋入）',
        description: '【已定打卡】卡乐比（Calbee+）× 东京芭娜娜强强联手的高端厚切薯片专门店，由和食名店「广尾 小野木」监修调味！必尝「鰹と昆布のうまみだし（鲣鱼昆布高汤）」、「貝だしとあおさ（贝汤海苔）」等限定口味。',
        crowd: {
          level: 'medium',
          waitNote: '傍晚返程高峰排约 5–15 分钟，结账快',
          bestTime: '工作日 10:30–11:30 或 19:30 以后最顺',
          reservation: '外带伴手礼专柜（无需预约）',
          slots: [
            { t: '10:00', v: 2 }, { t: '12:30', v: 3 }, { t: '15:00', v: 3 },
            { t: '17:30', v: 4 }, { t: '19:00', v: 2 }, { t: '21:00', v: 1 }
          ]
        },
        highlights: ['已定心愿清单', '东京站限定厚切薯片', '位于改札内·营业至22:00'],
        tips: '就在 JR 检票口内！从秋叶原坐 JR 来东京站后先别出闸机，1F 买完薯片直接下 B1F 吃牛肉烩饭超顺路！'
      },
      {
        id: 'd1-the-central',
        name: 'STATION RESTAURANT THE CENTRAL（西园寺圣地·食堂车牛肉烩饭）',
        jpName: 'ステーション レストラン ザ セントラル グランスタ東京',
        category: 'food',
        status: 'confirmed',
        timeSlot: '19:15 晚餐 [已定·东京站B1F改札内]',
        lat: 35.6808,
        lng: 139.7668,
        address: 'JR东京站 B1F 检票口内 Gransta Tokyo（Square Zero 广场旁）',
        hours: '周一～周六 10:00 – 22:00（周四营业至22点）',
        price: '传统特选牛肉烩饭 约 ¥2,500 – ¥2,800 / 人',
        description: '【已定·西园寺同款圣地】西园寺在《东京站24小时生活》等视频多次光顾的铁道迷梦中情店！店内完美复刻日本国铁/JR 经典豪华卧铺列车「北斗星」「仙后座号」食堂车厢，招牌「伝統のスペシャルハヤシライス（食堂车传统牛肉烩饭）」传承 80 余年秘制多明格拉斯酱，配国产牛里脊与马斯卡彭芝士中途换味，浓郁惊艳！',
        crowd: {
          level: 'medium',
          waitNote: '工作日 18:30–19:30 约排 15–25 分钟，翻台较稳',
          bestTime: '17:30 前提前吃 或 20:00 后入座最宽松',
          reservation: '支持部分席位线上预约（食堂车厢座建议早到）',
          slots: [
            { t: '11:30', v: 3 }, { t: '13:00', v: 4 }, { t: '15:00', v: 1 },
            { t: '17:30', v: 2 }, { t: '19:00', v: 3 }, { t: '20:30', v: 2 }
          ]
        },
        highlights: ['西园寺视频同款圣地', '传承80年寝台特急食堂车秘方', '复刻复古食堂车厢座位'],
        tips: '同样在 JR 东京站改札内（与 JAGA BOULDE 同站内上下楼）！吃完从丸之内口出站赏红砖东京站夜景再刷卡回秋叶原，避免 Suica 同站进出锁卡。'
      },
      {
        id: 'd1-rikyu-tokyo',
        name: '牛たん炭焼 利久 东京站店（仙台厚切牛舌·改札内）',
        jpName: '牛たん炭焼 利久 東京駅グランスタ',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '东京站改札内晚餐备选①',
        lat: 35.6815,
        lng: 139.7662,
        address: 'JR东京站 1F/B1F Gransta 东京站内',
        hours: '10:00 – 22:00',
        price: '¥2,400 – ¥3,500 / 人',
        description: '如果 THE CENTRAL 排队偏长或想换炭烤口味，同在东京站内的仙台牛舌名店「利久」现烤极厚牛舌配麦饭与牛尾汤，出餐快且稳不踩雷！',
        crowd: {
          level: 'medium',
          waitNote: '饭点排约 10–20 分钟，翻台快',
          bestTime: '17:30 前或 20:00 后基本随到随吃',
          reservation: '现场排队（无需预约）',
          slots: [
            { t: '11:30', v: 3 }, { t: '12:30', v: 4 }, { t: '15:00', v: 1 },
            { t: '17:30', v: 2 }, { t: '19:00', v: 3 }, { t: '20:30', v: 1 }
          ]
        },
        highlights: ['极厚炭烤牛舌定食', '东京站内同楼层无缝备选'],
        tips: '点「極（极厚）」定食口感脆弹多汁，配牛尾清汤冬天超暖胃。'
      },
      {
        id: 'd1-rokuringya',
        name: '六厘舎 东京拉面街（东京站最强浓厚沾面）',
        jpName: '六厘舎 東京ラーメンストリート',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '东京站B1F改札外备选②',
        lat: 35.6802,
        lng: 139.7686,
        address: 'JR东京站八重洲地下中央口外 B1F 东京拉面一番街',
        hours: '07:30–09:45 / 10:00–23:00（L.O. 22:30）',
        price: '¥1,050 – ¥1,450 / 人',
        description: '东京站拉面街永远的排头兵！超浓厚豚骨鱼介高汤搭配弹牙粗面，最后加清爽高汤（スープ割り）喝完浑身冒汗。注意在八重洲改札外！',
        crowd: {
          level: 'high',
          waitNote: '全天常排 25–45 分钟（但翻台极快）',
          bestTime: '20:45 以后排队最短（约15分）',
          reservation: '不可预约（先买券再排队）',
          slots: [
            { t: '11:30', v: 4 }, { t: '13:00', v: 4 }, { t: '15:30', v: 3 },
            { t: '18:00', v: 4 }, { t: '19:30', v: 4 }, { t: '21:00', v: 2 }
          ]
        },
        highlights: ['东京拉面街顶流沾面', '营业至23:00夜宵友好'],
        tips: '如果六厘舎队太长，同街隔壁的「斑鳩」或「そらのいろ」排队短一半！'
      },
      {
        id: 'd1-marugo',
        name: 'とんかつ 丸五（秋叶原炸猪排老铺·备选）',
        jpName: 'とんかつ 丸五 秋葉原',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '秋叶原晚餐备选③',
        lat: 35.6970,
        lng: 139.7705,
        address: '东京都千代田区外神田 1-8-14（秋叶原步行4分）',
        hours: '11:30–15:00 / 17:00–20:00（周一及第1/3周二休）',
        price: '¥2,200 – ¥3,200 / 人',
        description: '秋叶原常年霸榜 Tabelog 百名店与米其林必比登的传奇炸猪排！若落地太累不想去东京站，可作为酒店周边近距离优质晚餐备选。',
        crowd: {
          level: 'high',
          waitNote: '晚市常排 30–50 分钟，19:15 后易截单',
          bestTime: '17:00 开门前15分钟到最稳',
          reservation: '不可预约（现场排队）',
          slots: [
            { t: '11:30', v: 4 }, { t: '13:00', v: 4 }, { t: '15:30', v: 0 },
            { t: '17:15', v: 3 }, { t: '18:45', v: 4 }, { t: '20:30', v: 0 }
          ]
        },
        highlights: ['米其林必比登', '特选厚切炸猪排', '步行约12分钟'],
        tips: '周四晚间售罄会提前截单，去的话务必 19:00 前排队。'
      },
      {
        id: 'd1-honda',
        name: '麺処 ほん田 秋叶原本店（顶级酱油拉面）',
        jpName: '麺処 ほん田 秋葉原本店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '秋叶原夜宵/晚餐备选④',
        lat: 35.6996,
        lng: 139.7745,
        address: '东京都千代田区神田花冈町 1-19（秋叶原高架下）',
        hours: '11:30–15:00 / 18:00–21:30（周三休）',
        price: '¥1,300 – ¥1,900 / 人',
        description: '东京拉面界顶流名店！招牌酱油拉面与盐味拉面鲜味层次丰富，从东京站坐 JR 回到秋叶原出站即见，亦可作为回酒店前的热汤夜宵备选。',
        crowd: {
          level: 'high',
          waitNote: '晚间约排 25–45 分钟',
          bestTime: '20:30 后排队缩短至约 15 分钟',
          reservation: '不可预约（先买食券再排队）',
          slots: [
            { t: '11:30', v: 4 }, { t: '13:00', v: 4 }, { t: '15:30', v: 0 },
            { t: '18:00', v: 4 }, { t: '19:30', v: 3 }, { t: '20:45', v: 2 }
          ]
        },
        highlights: ['东京顶级酱油拉面', '距酒店步行8分钟', '冬夜暖胃'],
        tips: '先在自动售票机买食券再站队。'
      },
      {
        id: 'd1-kikanbo',
        name: 'カラシビ味噌らー麺 鬼金棒 神田本店（辣麻味噌拉面）',
        jpName: 'カラシビ味噌らー麺 鬼金棒 神田本店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '神田/秋叶原夜宵备选⑤',
        lat: 35.6932,
        lng: 139.7728,
        address: '东京都千代田区锻冶町 2-10-9（神田站东口步行2分）',
        hours: '11:00 – 21:30（无休）',
        price: '¥1,100 – ¥1,500 / 人',
        description: '中国胃超爱的热血花椒辣麻味噌拉面！可选辣度（カラ）与麻度（シビ），一大块入口即化的厚炖角煮叉烧配浓厚红味噌，冬夜吃一碗爽翻。',
        crowd: {
          level: 'high',
          waitNote: '晚餐高峰约排 25–40 分钟',
          bestTime: '15:00–17:00 或 20:45 后排队较短',
          reservation: '不可预约（先买食券）',
          slots: [
            { t: '11:30', v: 3 }, { t: '13:00', v: 4 }, { t: '15:30', v: 2 },
            { t: '18:00', v: 3 }, { t: '19:30', v: 4 }, { t: '21:00', v: 2 }
          ]
        },
        highlights: ['超人气辣麻味噌+厚角煮', '位置在东京站与酒店正中间'],
        tips: '正常吃辣选「普通+普通」或「増し+増し」就非常够味。'
      },
      {
        id: 'd1-hasegawa',
        name: '浅草桥本地居酒屋街（免排长队·近酒店）',
        jpName: '浅草橋 居酒屋',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '酒店旁夜宵备选⑥',
        lat: 35.6978,
        lng: 139.7842,
        address: '东京都台东区浅草桥1丁目周边',
        hours: '17:00 – 23:00',
        price: '¥2,500 – ¥4,000 / 人',
        description: '回到酒店周边若想免排队轻松小酌，浅草桥站西口/东口下町红灯笼烤串与关东煮小店林立，吃完走路 5 分钟回房休息。',
        crowd: {
          level: 'low',
          waitNote: '周四晚多数小店随到随坐（0–10分）',
          bestTime: '20:30 以后上班族散场最空',
          reservation: '可直接进店',
          slots: [
            { t: '11:30', v: 0 }, { t: '13:00', v: 0 }, { t: '15:30', v: 0 },
            { t: '18:00', v: 2 }, { t: '19:30', v: 3 }, { t: '21:00', v: 1 }
          ]
        },
        highlights: ['离酒店仅5分钟', '几乎不用排长队', '地道下町氛围'],
        tips: '顺路在酒店旁便利店买好明早牛奶与饭团。'
      }
    ]
  },

  // ===================== DAY 2 =====================
  {
    day: 2,
    date: '1/15',
    weekday: '周五',
    shortCity: '东京市区',
    title: '土屋鞄选夹 · 两国大相扑 · 叙々苑',
    subtitle: '全程核心已定日！日本桥挑手工皮具 → 观战初场所第六日 → 上野烧肉',
    weather: '晴 · 2°C ~ 10°C',
    weatherIcon: '☀️',
    color: '#c8432b',
    hotelKey: 'tokyo',
    defaultRouteId: 'd2-nihonbashi',
    routes: [
      {
        id: 'd2-nihonbashi',
        label: '方案A · 日本桥店为主（顺路最优）',
        badge: '推荐·动线最顺',
        badgeType: 'rec',
        recommended: true,
        mode: '地铁+JR总武线+山手线',
        duration: '市内短途合计约 40 分',
        costPerPerson: 700,
        color: '#c8432b',
        summary: '酒店 → 日本桥 COREDO 室町（11:00开门直奔）→ JR总武线直达两国国技馆 → 赛后往上野不忍口叙々苑，全天环线最顺畅。',
        steps: [
          '10:35 浅草桥站乘都营浅草线至日本桥/人形町或步行+银座线至三越前（约15分，¥180）',
          '11:00–12:30 土屋鞄制造所 日本桥店（COREDO 室町 Terrace 1F）选购长夹',
          '12:45 新日本桥/神田/秋叶原转 JR 总武线直达两国站西口（约15-20分，¥170）',
          '14:00–18:00 两国国技馆观看大相扑初场所第六日（横纲战约17:55结束）',
          '18:15 两国 → 秋叶原转 JR 山手线至上野站不忍口（约15分，¥170），19:00 准时叙々苑晚餐'
        ],
        waypoints: [
          [35.6995, 139.7814],
          [35.6880, 139.7724],
          [35.6984, 139.7731],
          [35.6969, 139.7935],
          [35.6984, 139.7731],
          [35.7106, 139.7754],
          [35.6995, 139.7814]
        ]
      },
      {
        id: 'd2-double-store',
        label: '方案B · 日本桥+丸之内双店对比',
        badge: '备选·款全对比',
        badgeType: 'alt',
        recommended: false,
        mode: '步行连逛+JR',
        duration: '多加步行约 12 分钟',
        costPerPerson: 700,
        color: '#7b4b94',
        summary: '如果日本桥店缺少心仪皮色或款式，步行10-12分钟即可到新丸之内大厦4F丸之内店看现货，再从东京站→秋叶原→两国。',
        steps: [
          '11:00 先逛日本桥店（COREDO 室町 Terrace 1F）',
          '11:45 步行约 12 分钟至新丸之内大厦 4F「土屋鞄 丸之内店」核对现货',
          '12:40 东京站乘 JR 中央/山手线→秋叶原换总武线至两国站西口',
          '14:00–18:00 两国国技馆观赛 → 19:00 叙々苑上野不忍口店'
        ],
        waypoints: [
          [35.6995, 139.7814],
          [35.6880, 139.7724],
          [35.6827, 139.7643],
          [35.6812, 139.7671],
          [35.6969, 139.7935],
          [35.7106, 139.7754],
          [35.6995, 139.7814]
        ]
      }
    ],
    stops: [
      {
        id: 'd2-tsuchiya-nihonbashi',
        name: '土屋鞄制造所 日本桥店',
        jpName: '土屋鞄製造所 日本橋店（COREDO室町テラス 1F）',
        category: 'confirmed',
        status: 'confirmed',
        timeSlot: '11:00 – 12:00 [已定]',
        lat: 35.687957,
        lng: 139.772447,
        address: '东京都中央区日本桥室町 3-2-1 COREDO室町Terrace 1F',
        hours: '11:00 – 20:00',
        price: '长夹约 ¥30,000 – ¥65,000',
        description: '【已确定行程】日本顶级手工皮具老铺，主打 Bridle 马缰革、Cordovan 马臀皮与油蜡牛皮长夹。日本桥店空间雅致、灯光好，非常适合细看皮质纹理。',
        highlights: ['已确定行程', '支持现场免税（需护照）', '推荐看 Cordovan / Bridle 系列'],
        tips: '记得随身带护照原件办理免税！如果某款断货可请店员直接查询丸之内店库存。'
      },
      {
        id: 'd2-tsuchiya-marunouchi',
        name: '土屋鞄制造所 丸之内店（备选）',
        jpName: '土屋鞄製造所 丸の内店（新丸ビル 4F）',
        category: 'confirmed',
        status: 'confirmed',
        timeSlot: '11:45 – 12:30 [双店备选]',
        lat: 35.682691,
        lng: 139.764344,
        address: '东京都千代田区丸之内 1-5-1 新丸之内大厦 4F',
        hours: '11:00 – 21:00',
        price: '同上',
        description: '【双店备选】距离日本桥店步行仅12分钟，位于东京站正对面新丸之内大厦4F，商务皮具与长夹陈列齐全。',
        highlights: ['双店库存互补', '东京站正对面'],
        tips: '顺路还可看一眼丸之内红砖东京站全景。'
      },
      {
        id: 'd2-lunch-nihonbashi',
        name: 'COREDO室町轻午餐 / 日本桥 天丼 金子半之助',
        jpName: '日本橋 天丼 金子半之助 本店',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '12:15 午餐推荐①',
        lat: 35.6866,
        lng: 139.7745,
        address: '日本桥室町 1-11-15（金子半之助本店，距土屋鞄步行3分）',
        hours: '11:00 – 21:30',
        price: '¥1,400 – ¥1,800 / 人',
        description: '就在土屋鞄日本桥店旁！超高性价比江户前穴子天妇罗盖饭名店；如果不想排队或想留肚子给晚上叙々苑，COREDO 室町馆内也有快速清爽荞麦面与饭团。',
        crowd: {
          level: 'high',
          waitNote: '金子半之助午市 12:00 排队约 40–60 分钟！COREDO 馆内仅约 10 分钟',
          bestTime: '若吃金子半之助需 11:00 前到，12:15 建议优先选 COREDO 馆内或两国站内快餐',
          reservation: '不可预约（现场排队）',
          slots: [
            { t: '11:00', v: 3 }, { t: '12:15', v: 4 }, { t: '14:00', v: 3 },
            { t: '17:30', v: 2 }, { t: '19:00', v: 3 }, { t: '20:30', v: 2 }
          ]
        },
        highlights: ['距土屋鞄步行3分钟', '午市排队极长需注意赶14:00相扑'],
        tips: '14:00 要进两国国技馆看相扑，12:15 若见金子半之助长龙，果断转去 COREDO 室町轻食或直接去两国吃！'
      },
      {
        id: 'd2-tsujihan',
        name: '日本桥 海鲜丼 つじ半（辻半 · 奢侈海鲜丼）',
        jpName: '日本橋海鮮丼 つじ半 日本橋本店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '12:00 午餐备选②',
        lat: 35.6813,
        lng: 139.7726,
        address: '东京都中央区日本桥 3-1-15（土屋鞄步行8分）',
        hours: '11:00 – 21:00',
        price: '¥1,450 – ¥2,400 / 人',
        description: '东京海鲜盖饭天花板！金枪鱼泥、海胆、鲑鱼籽与甜虾堆成小山，吃到剩三分之一时加滚烫鲷鱼高汤变身茶泡饭，一碗两吃超惊艳。',
        crowd: {
          level: 'high',
          waitNote: '周五午市 12:00 排队通常 45–75 分钟',
          bestTime: '10:30 提前排首轮（或改选其他天下午15点错峰）',
          reservation: '不可预约（仅现场排队）',
          slots: [
            { t: '11:00', v: 4 }, { t: '12:30', v: 4 }, { t: '15:00', v: 2 },
            { t: '17:30', v: 3 }, { t: '19:00', v: 4 }, { t: '20:30', v: 2 }
          ]
        },
        highlights: ['一碗两吃鲷鱼高汤茶泡饭', '日本桥排队传奇'],
        tips: '周五中午白领+游客极多，注意把控时间别耽误 14:00 大相扑！'
      },
      {
        id: 'd2-maruzen-cafe',
        name: 'MARUZEN café 日本桥店（元祖早矢仕牛肉烩饭发源店）',
        jpName: 'MARUZEN café 日本橋店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '12:15 午餐备选③（免长队！）',
        lat: 35.6809,
        lng: 139.7745,
        address: '东京都中央区日本桥 2-3-10 丸善日本桥店 3F',
        hours: '09:30 – 20:30',
        price: '¥1,350 – ¥1,800 / 人',
        description: '如果 Day 1 晚上没吃上东京站牛肉烩饭，或想对比历史另一支流——丸善书店创始人早矢仕有的正是日本「早矢仕饭（ハヤシライス）」鼻祖！环境安静典雅、翻台快不赶时间。',
        crowd: {
          level: 'low',
          waitNote: '周五午市约等 0–15 分钟，比周边网红店轻松得多',
          bestTime: '11:45 前或 13:00 后几乎免等',
          reservation: '可直接入座',
          slots: [
            { t: '10:30', v: 1 }, { t: '12:15', v: 2 }, { t: '14:00', v: 2 },
            { t: '16:00', v: 2 }, { t: '18:00', v: 1 }, { t: '19:30', v: 1 }
          ]
        },
        highlights: ['日本元祖早矢仕烩饭发源地', '几乎不用排长队·赶相扑最稳'],
        tips: '离日本桥与东京站都很近，吃完从容搭 JR 去两国！'
      },
      {
        id: 'd2-chanko-tomoegata',
        name: 'ちゃんこ巴潟 & 两国江户NOREN（相扑火锅老铺）',
        jpName: 'ちゃんこ巴潟 両国',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '13:00 赛前两国午餐备选④',
        lat: 35.6948,
        lng: 139.7931,
        address: '东京都墨田区两国 2-17-6（JR两国站西口步行3分，紧邻国技馆）',
        hours: '11:30 – 14:00 / 17:00 – 22:00',
        price: '午市套餐 ¥1,500 – ¥2,800 / 人',
        description: '大相扑开赛前直接到两国吃最应景的「相扑火锅（ちゃんこ鍋）」！由前相扑力士创立的巴潟用浓郁鸡汤/味噌炖煮海鲜肉丸与蔬菜，吃完走 3 分钟直接进国技馆！',
        crowd: {
          level: 'medium',
          waitNote: '大相扑举办日 12:30–13:30 观众集中，约等 15–25 分钟',
          bestTime: '12:00 前到或提前预约午市座位',
          reservation: '建议提前网上/电话预约',
          slots: [
            { t: '11:30', v: 2 }, { t: '12:45', v: 4 }, { t: '14:30', v: 0 },
            { t: '17:30', v: 3 }, { t: '19:00', v: 4 }, { t: '21:00', v: 2 }
          ]
        },
        highlights: ['大相扑赛前最地道体验', '就在国技馆旁步行3分钟'],
        tips: '如赶时间，两国站直连的「-両国- 江戸NOREN」里还有相扑火锅「霧島」与江户前寿司，且国技馆内地下现烤的「国技馆やきとり」烤鸡串也必买！'
      },
      {
        id: 'd2-kokugikan',
        name: '两国国技馆 · 大相扑初场所第六日',
        jpName: '両国国技館（大相撲一月場所 六日目）',
        category: 'confirmed',
        status: 'confirmed',
        timeSlot: '14:00 – 18:00 [已定]',
        lat: 35.696876,
        lng: 139.793457,
        address: '东京都墨田区横网 1-3-28（JR两国站西口步行2分）',
        hours: '幕内土俵入约 15:40 / 横纲战至 17:55',
        price: '门票已定',
        description: '【已确定行程】东京一年一度大相扑初场所！14:00 进场可先逛一楼相扑博物馆与周边纪念品店，体验十两与幕内入场仪式，16:00–17:55 迎来全场最高潮的幕内对决与两场横纲战。',
        highlights: ['已确定核心体验', '15:40 幕内土俵入', '17:55 弓取式结束', '馆内周边店'],
        tips: '散场瞬间人潮极大，17:55 弓取式结束后立刻快步出西口搭车，确保 19:00 准时到上野叙々苑。'
      },
      {
        id: 'd2-jojoen',
        name: '叙々苑 上野不忍口店',
        jpName: '叙々苑 上野不忍口店',
        category: 'confirmed',
        status: 'confirmed',
        timeSlot: '19:00 晚餐 [已定]',
        lat: 35.710629,
        lng: 139.775362,
        address: '东京都台东区上野公园 1-57 UENO3153 2F（JR上野站不忍口步行1分）',
        hours: '11:30 – 22:30',
        price: '¥10,000 – ¥16,000 / 人',
        description: '【已确定晚餐】日本国民高级烧肉名店！招牌「叙々苑沙拉」、盐葱牛舌（タン塩）、特选和牛カルビ与壶渍牛肋条必点，服务细腻，餐后还附心形抹茶/香草冰淇淋。',
        crowd: {
          level: 'high',
          waitNote: '周五晚 18:30–20:30 未预约基本满席，现场等位 45–60 分+',
          bestTime: '已预订 19:00 准时入席即可，无需现场排队',
          reservation: '已定 / 必须提前预约',
          slots: [
            { t: '11:30', v: 2 }, { t: '13:00', v: 3 }, { t: '15:30', v: 1 },
            { t: '18:00', v: 3 }, { t: '19:30', v: 4 }, { t: '21:00', v: 2 }
          ]
        },
        highlights: ['已确定晚餐', '招牌叙々苑沙拉', '盐葱牛舌 & 特选和牛'],
        tips: '距酒店 Cocts Akihabara 仅两站（JR山手线至秋叶原或打车约5分钟），酒足饭饱轻松回房休息。'
      }
    ]
  },

  // ===================== DAY 3 =====================
  {
    day: 3,
    date: '1/16',
    weekday: '周六',
    shortCity: '东京→草津',
    title: '进山泡名汤 · 东京 → 草津温泉',
    subtitle: '前往日本三大名泉之首！逛汤畑源泉、看热乃汤揉汤、夜游西之河原露天风吕',
    weather: '小雪 · -7°C ~ -1°C',
    weatherIcon: '❄️',
    color: '#1b7a8c',
    hotelKey: 'kusatsu',
    defaultRouteId: 'd3-bus',
    backupTransits: [
      {
        id: 'd3-town-bus',
        icon: '🚌',
        title: '草津温泉町内巡回巴士（A巡回 · 100日元！）',
        mode: '町内路线巴士',
        badge: '均一¥100',
        fare: '大人一律 ¥100（建议备硬币）',
        timetables: [
          { dir: '主要停靠站（复古小巴）', times: ['巴士总站', '湯畑(白旗の湯)', '西之河原公园', '草津滑雪场'] }
        ],
        note: '1月零下积雪易结暗冰，泡完西之河原露天风吕或拖行李走不动时，可从公园停车场直接搭 100 日元巡回小巴回汤畑/巴士总站（约每小时1班，站牌查看具体发车分钟）。'
      },
      {
        id: 'd3-jr-bus-kusatsu',
        icon: '🚍',
        title: 'JR巴士「志贺草津高原线」（长野原草津口 ↔ 草津）',
        mode: 'JR接驳巴士',
        badge: '约25分钟',
        fare: '¥710（支持 Suica / PASMO）',
        timetables: [
          { dir: '衔接节奏', times: ['配合每班JR特急/吾妻线', '无缝发车', '约每30–60分1班'] }
        ],
        note: '走方案B全铁路线时完全无需担心衔接：JR 巴士会在长野原草津口站前等特急「草津・四万号」到站后统一发车。'
      }
    ],
    routes: [
      {
        id: 'd3-bus',
        label: '方案A · 东京站八重洲南口高速巴士直达',
        badge: '推荐·直达高性价比',
        badgeType: 'rec',
        recommended: true,
        mode: '高速巴士直达',
        duration: '约 3.5 – 4 小时',
        costPerPerson: 3500,
        color: '#1b7a8c',
        summary: '从酒店去东京站八重洲南口仅10分钟（比去新宿 Busta 近很多！），大件行李放车底，一路直达草津温泉巴士总站。',
        steps: [
          '约 09:00 酒店退房 → 乘 JR 至东京站八重洲南口巴士总站（或新宿 Busta）',
          '乘 JR 巴士关东「东京汤巡号 / 上州汤巡号」直达草津温泉（约¥3,300–3,800，建议提前网订座位）',
          '约 13:30–14:00 抵达草津温泉巴士总站 → 步行 6 分钟至「草津温泉 ふたばや」寄放行李/入住'
        ],
        waypoints: [
          [35.6995, 139.7814],
          [35.6806, 139.7681],
          [35.7550, 139.6200],
          [35.9500, 139.4000],
          [36.2000, 139.1800],
          [36.4950, 138.9800],
          [36.5600, 138.7800],
          [36.6213, 138.5988],
          [36.6221, 138.5973]
        ]
      },
      {
        id: 'd3-rail',
        label: '方案B · 上野乘特急「草津・四万号」+巴士',
        badge: '备选·周六不堵车',
        badgeType: 'alt',
        recommended: false,
        mode: 'JR特急+JR巴士',
        duration: '约 3 小时 5 分钟',
        costPerPerson: 5900,
        color: '#2b6cb0',
        summary: '1/16 是周六，高速可能略堵；改从上野搭特急「草津・四万号」到长野原草津口换乘无缝衔接的 JR 巴士，时间精准可控！',
        steps: [
          '酒店乘 JR/打车至上野站（仅 10 分钟！）',
          '上野乘 JR 特急「草津・四万号」至长野原草津口站（约2h20m，自由席 ¥5,190，现多为全车指定席约¥5,700请留意）',
          '站前无缝换乘 JR 巴士至草津温泉巴士总站（25分钟，¥710）'
        ],
        waypoints: [
          [35.6995, 139.7814],
          [35.7138, 139.7773],
          [35.9062, 139.6240],
          [36.3224, 139.0127],
          [36.4926, 139.0056],
          [36.5480, 138.6470],
          [36.6213, 138.5988],
          [36.6221, 138.5973]
        ]
      },
      {
        id: 'd3-shinkansen',
        label: '方案C · 北陆新干线经轻井泽+草轻巴士',
        badge: '备选·最快最稳',
        badgeType: 'alt',
        recommended: false,
        mode: '新干线+路线巴士',
        duration: '约 2 小时 40 分钟',
        costPerPerson: 7930,
        color: '#6366f1',
        summary: '雪天最稳妥方案：上野坐北陆新干线1小时到轻井泽，再转草轻巴士上山。若暴雪封路优先考虑铁路线。',
        steps: [
          '上野站乘北陆新干线至轻井泽站（约60分钟，约¥5,690）',
          '轻井泽站北口乘草轻交通/西武巴士至草津温泉（约1h20m，¥2,240）'
        ],
        waypoints: [
          [35.6995, 139.7814],
          [35.7138, 139.7773],
          [36.3224, 139.0127],
          [36.3426, 138.6350],
          [36.4600, 138.5900],
          [36.6213, 138.5988],
          [36.6221, 138.5973]
        ]
      }
    ],
    stops: [
      {
        id: 'd3-kusatsu-bt',
        name: '草津温泉巴士总站',
        jpName: '草津温泉バスターミナル',
        category: 'transit',
        status: 'recommended',
        timeSlot: '约 14:00 抵达',
        lat: 36.6213,
        lng: 138.5988,
        address: '群马县吾妻郡草津町草津28',
        hours: '07:00 – 19:00',
        price: '—',
        description: '草津温泉交通核心，东京直达高速巴士、JR巴士与明日去轻井泽的路线巴士均在此发车。',
        highlights: ['站内有足汤与行李寄存', '步行6分钟至ふたばや'],
        tips: '下车即可顺便确认明日去轻井泽的巴士站台与首末班时刻！'
      },
      {
        id: 'd3-yubatake',
        name: '草津 汤畑（源泉 & 夜间点灯）',
        jpName: '草津温泉 湯畑',
        category: 'onsen',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '15:00 & 19:30 夜间点灯',
        lat: 36.622939,
        lng: 138.596730,
        address: '群马县吾妻郡草津町草津（距酒店仅100米！）',
        hours: '全天开放（点灯约日落–24:00）',
        price: '免费',
        description: '草津温泉的灵魂象征！每分钟涌出约4,000升热腾腾的翡翠色强酸性硫磺泉，冬季零下气温中白雾缭绕，夜晚彩灯映雪极度梦幻。',
        highlights: ['离入住的ふたばや仅步行1分钟', '白雪+硫磺热雾夜景', '免费汤けむり亭足汤'],
        tips: '木栈道结霜微滑，拍照时注意脚下防滑。'
      },
      {
        id: 'd3-netsunoyu',
        name: '热乃汤 · 传统揉汤表演（汤もみ）',
        jpName: '熱乃湯（湯もみと踊りショー）',
        category: 'sight',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '15:30 / 16:00 / 16:30 场次',
        lat: 36.6227,
        lng: 138.5960,
        address: '汤畑正前方（草津町草津414）',
        hours: '下午场：15:30 / 16:00 / 16:30（每场约20分钟）',
        price: '¥700 / 人',
        description: '草津流传数百年的降温传统：不加水稀释，由当地职人唱着草津节用长木板搅动滚烫源泉，现场节奏感十足，非常值得一看。',
        highlights: ['提前20分钟买票入场', '就在汤畑旁边'],
        tips: '周六下午人较多，建议先放行李就来买 15:30 或 16:00 场次门票。'
      },
      {
        id: 'd3-sainokawara',
        name: '西之河原露天风吕（雪见超大露天池）',
        jpName: '西の河原露天風呂',
        category: 'onsen',
        status: 'recommended',
        defaultSelected: true,
        transitIds: ['d3-town-bus'],
        timeSlot: '17:00 日落雪见泡汤',
        lat: 36.624302,
        lng: 138.589495,
        address: '群马县吾妻郡草津町草津521-3（汤畑步行约15分）',
        hours: '冬季 09:00 – 20:00（最终入场19:30）',
        price: '¥800 / 人（毛巾可租/自备）',
        description: '面积达 500㎡ 的震撼级森林露天大温泉！1月傍晚在飘雪与点灯的松林环抱中泡汤，是此行最难忘的冬日体验之一。',
        highlights: ['500㎡超大露天雪见池', '沿途西之河原公园夜间点灯绝美'],
        tips: '这里没有淋浴洗发设施（纯泡汤）；强酸性泉水请摘下银饰/金属表带，避免入眼！'
      },
      {
        id: 'd3-mikuniya',
        name: '石臼挽蕎麦 三国家（手工荞麦面）',
        jpName: '石臼挽蕎麦 三国家 草津',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '14:30 迟午/早晚推荐①',
        lat: 36.6219,
        lng: 138.5955,
        address: '草津町草津386（汤畑步行2分）',
        hours: '11:00–15:00 / 17:30–20:00（售罄早关）',
        price: '¥1,500 – ¥2,400 / 人',
        description: '草津超人气石磨手打荞麦面名店，用当地雪融水制作，搭配群马名产炸舞茸菇天妇罗（舞茸天ぷら）香气四溢。',
        crowd: {
          level: 'high',
          waitNote: '周六午市排 40–60 分钟，晚市刚开排 20–30 分钟',
          bestTime: '17:20 提前排晚市首轮，或 14:00 午市尾声碰运气',
          reservation: '不可预约（售完即止）',
          slots: [
            { t: '11:30', v: 4 }, { t: '13:00', v: 4 }, { t: '14:30', v: 2 },
            { t: '16:00', v: 0 }, { t: '17:45', v: 3 }, { t: '19:30', v: 3 }
          ]
        },
        highlights: ['群马名物舞茸天妇罗', '三國そば木桶拼盘'],
        tips: '周六容易提前售罄，若关门可无缝转去「釜饭 いいやま亭」或「暖」。'
      },
      {
        id: 'd3-yakitori-shizuka',
        name: 'やきとり 静 & やきとり居酒屋 香心（炭火烤串）',
        jpName: 'やきとり 静 草津温泉',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '19:00 晚餐/夜宵推荐②',
        lat: 36.6224,
        lng: 138.5970,
        address: '汤畑南侧（静，紧邻酒店ふたばや）/ 巴士站旁（香心）',
        hours: '16:00 – 售罄（静）；17:30 – 22:30（香心）',
        price: '¥1,500 – ¥3,500 / 人',
        description: '泡完露天风吕后，在汤畑旁买一盒备长炭现烤的「やきとり 静」鸡肉丸/葱鸡串（或去「香心」坐下喝热清酒吃伊达鸡白肝烧鸟），冬夜幸福感爆棚！',
        crowd: {
          level: 'high',
          waitNote: '周六晚「静」外带常排 30–50 分钟（20点后常售罄）；「香心」建议预约',
          bestTime: '16:15 刚开摊先买一盒「静」解馋，正餐坐室内吃「香心」',
          reservation: '静不可预约 / 香心建议提前预约',
          slots: [
            { t: '12:00', v: 0 }, { t: '14:00', v: 0 }, { t: '16:30', v: 3 },
            { t: '18:00', v: 4 }, { t: '19:30', v: 4 }, { t: '21:00', v: 2 }
          ]
        },
        highlights: ['备长炭现烤烧鸟', '汤畑热雾旁大快朵颐', '距酒店步行1分钟'],
        tips: '「静」仅限外带，天冷零下几度建议买完立刻回 1 分钟外的ふたばや房间里配啤酒趁热吃！'
      },
      {
        id: 'd3-iiyamatei',
        name: '釜めし処 いいやま亭（草津现煮土锅釜饭）',
        jpName: '釜めし処 いいやま亭 草津温泉',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '18:00 晚餐推荐③（暖胃热饭）',
        lat: 36.6215,
        lng: 138.5968,
        address: '群马县吾妻郡草津町草津383-1（汤畑步行2分）',
        hours: '11:00–14:00 / 17:00–20:30（售完即止）',
        price: '¥1,600 – ¥2,400 / 人',
        description: '草津少有的现点现炊釜饭专门店！严选上州牛、群马特产花豆（花いんげん）与舞茸菇一锅一锅现焖，揭盖米饭焦香扑鼻，零下冬夜吃超暖和。',
        crowd: {
          level: 'high',
          waitNote: '现焖每锅需约20分钟故翻台慢，周六晚高峰排 30–45 分钟',
          bestTime: '17:00 晚市开门立刻进去坐第一轮几乎免等！',
          reservation: '不可预约（先到先得）',
          slots: [
            { t: '11:30', v: 4 }, { t: '13:00', v: 3 }, { t: '15:00', v: 0 },
            { t: '17:15', v: 2 }, { t: '18:30', v: 4 }, { t: '20:00', v: 2 }
          ]
        },
        highlights: ['上州牛/舞茸现炊釜饭', '紧邻汤畑与酒店'],
        tips: '泡完西之河原露天风吕若在 18:30 后才吃，需预留等位与焖饭时间。'
      },
      {
        id: 'd3-dan',
        name: 'お食事処 暖（汤畑正前方 · 招牌极厚生姜烧）',
        jpName: 'お食事処 暖 草津温泉',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '19:30 晚餐推荐④（营业到较晚）',
        lat: 36.6231,
        lng: 138.5961,
        address: '群马县吾妻郡草津町草津111-1（汤畑正前方）',
        hours: '09:00–15:30 / 17:00–22:00（周四休，周六正常营业！）',
        price: '¥1,600 – ¥2,800 / 人',
        description: '汤畑最核心位置的人气定食屋！招牌「あの生姜焼き」像厚切猪排一样的极厚多汁生姜烧猪肉，配热米饭与地酒超解馋，且周六营业到 22 点以后不怕没饭吃。',
        crowd: {
          level: 'medium',
          waitNote: '周六晚 18:00–20:00 约等 20–35 分钟',
          bestTime: '20:15 以后或 14:30 迟午较宽松',
          reservation: '不可预约（现场登记候位）',
          slots: [
            { t: '12:00', v: 4 }, { t: '14:30', v: 2 }, { t: '16:00', v: 0 },
            { t: '17:30', v: 3 }, { t: '19:00', v: 4 }, { t: '20:45', v: 2 }
          ]
        },
        highlights: ['招牌极厚切生姜烧', '汤畑正前方·营业至22点'],
        tips: '草津很多店 20:00 就打烊，「暖」是周六晚泡完夜汤后最靠谱的兜底食堂！'
      },
      {
        id: 'd3-tonka',
        name: 'とんかつの店 とん香（上州麦豚炸猪排）',
        jpName: 'とんかつの店 とん香 草津温泉',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '17:30 晚餐推荐⑤',
        lat: 36.6238,
        lng: 138.5979,
        address: '群马县吾妻郡草津町草津486-2（中央通沿线，汤畑步行3分）',
        hours: '11:00–14:00 / 17:00–19:30（周二/三休，周六营业！）',
        price: '¥1,700 – ¥2,500 / 人',
        description: '坚持不用冷冻肉，选用群马县产优质「上州麦豚」现炸！外皮金黄酥脆、油脂清甜，还有搭配本地味噌酱的炸猪排定食。',
        crowd: {
          level: 'medium',
          waitNote: '仅约30席，周六 18:00–19:00 易满座约等 15–30 分',
          bestTime: '17:00 刚开晚餐档直奔基本不用等',
          reservation: '不可预约',
          slots: [
            { t: '11:30', v: 3 }, { t: '13:00', v: 3 }, { t: '15:00', v: 0 },
            { t: '17:15', v: 2 }, { t: '18:30', v: 4 }, { t: '20:00', v: 0 }
          ]
        },
        highlights: ['群马县产上州麦豚', '分量扎实本地好评'],
        tips: '注意晚上 19:30 很早截单，适合泡完 17:00 西之河原前/后早吃。'
      },
      {
        id: 'd3-kusatsu-sweets',
        name: '草津温泉布丁 & 松むら饅頭（下午茶点）',
        jpName: '草津温泉プリン / 松むら饅頭',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '15:00 汤畑逛吃甜品',
        lat: 36.6234,
        lng: 138.5949,
        address: '草津町草津407（西之河原通沿线，去露天风吕必经！）',
        hours: '09:00 – 18:00（松むら馒头售完早关）',
        price: '¥150（馒头）/ ¥450（布丁）',
        description: '往西之河原露天风吕走一定会路过！必吃「松むら饅頭」热气腾腾现蒸黑糖红豆温泉馒头，再尝一杯梦幻变色「汤畑蓝/夜之汤畑」草津布丁！',
        crowd: {
          level: 'low',
          waitNote: '外带窗口周转极快，约 3–10 分钟',
          bestTime: '下午 15:00–16:30 顺路买最合适',
          reservation: '外带无需预约',
          slots: [
            { t: '10:00', v: 2 }, { t: '12:00', v: 3 }, { t: '14:30', v: 3 },
            { t: '16:30', v: 2 }, { t: '18:30', v: 0 }, { t: '20:00', v: 0 }
          ]
        },
        highlights: ['去西之河原必经之路', '现蒸热馒头零下吃超赞'],
        tips: '松むら馒头 16:00 后容易卖光，看到冒热气赶紧先买两个！'
      }
    ]
  },

  // ===================== DAY 4 =====================
  {
    day: 4,
    date: '1/17',
    weekday: '周日',
    shortCity: '草津→轻井泽→富山',
    title: '穿越信越雪国 · 草津 → 轻井泽 → 富山',
    subtitle: '巴士下山经轻井泽转北陆新干线，傍晚抵富山大啖寒鰤鱼与白虾',
    weather: '阴转雪 · 0°C ~ 5°C',
    weatherIcon: '🌨️',
    color: '#0284c7',
    hotelKey: 'toyama',
    defaultRouteId: 'd4-karuizawa',
    backupTransits: [
      {
        id: 'd4-kusakaru-tt',
        icon: '🚌',
        title: '草轻交通巴士（草津温泉⑦站台 → 轻井泽站北口）冬季时刻',
        mode: '冬季唯一路线巴士',
        badge: '西武冬停运!',
        fare: '¥2,240（车程约1h20m，备现金/PayPay）',
        timetables: [
          { dir: '草津温泉发 → 轻井泽站北口着（冬季上午黄金班次）', times: ['09:50→11:15', '10:10→11:35', '10:30→11:55', '10:50急行→12:08', '11:30→12:55'] }
        ],
        note: '⚠️ 重要避坑：西武观光巴士草津↔轻井泽线在冬季全线停运！1月只有「草轻交通」在草津巴士总站⑦号站台发车。10:00 退房后赶 10:30 或 10:50 急行班次最完美！'
      },
      {
        id: 'd4-takasaki-backup',
        icon: '🚆',
        title: '错车/大雪备选：JR巴士 → 长野原草津口 → 吾妻线 → 高崎',
        mode: 'JR巴士+在来线',
        badge: '抗雪保底线',
        fare: 'JR巴士 ¥710 + 吾妻线至高崎 ¥1,170',
        timetables: [
          { dir: '草津发 JR 巴士节奏', times: ['约每30–60分1班', '25分抵长野原草津口', '无缝接吾妻线'] }
        ],
        note: '若万一错过上午草轻巴士或遇暴雪山路限行，立即改乘 JR 巴士下山到长野原草津口转吾妻线至高崎站换乘北陆新干线！'
      }
    ],
    routes: [
      {
        id: 'd4-karuizawa',
        label: '方案A · 经轻井泽转北陆新干线「はくたか」',
        badge: '推荐·最快最顺畅',
        badgeType: 'rec',
        recommended: true,
        mode: '巴士+北陆新干线',
        duration: '约 3 小时 15 分钟',
        costPerPerson: 10240,
        color: '#0284c7',
        summary: '原计划推荐！草津乘巴士1h20m至轻井泽站北口，换乘北陆新干线「はくたか」1h40m直抵富山（提前在 JR-EAST/えきねっと抢早鸟可省约¥2,000）。',
        steps: [
          '10:00 ふたばや退房，可早起再泡一轮晨汤或逛汤畑买手信',
          '草津温泉巴士总站⑦号站台乘「草轻交通巴士」→ 轻井泽站北口（约1h20m，¥2,240；注：西武巴士冬季停运！）',
          '（可选）轻井泽站南口王子奥特莱斯快速午餐/逛1-2小时，站内可寄存行李',
          '轻井泽站乘北陆新干线「はくたか (Hakutaka)」→ 富山站（约1h40m，早鸟约¥7,200–8,000 / 自由席¥9,480）',
          '富山站步行5分钟至 Hotel LiveMax Toyama 办理入住'
        ],
        waypoints: [
          [36.6221, 138.5973],
          [36.4600, 138.5900],
          [36.3426, 138.6350],
          [36.6431, 138.1886],
          [37.1140, 138.2480],
          [37.0434, 137.8615],
          [36.8730, 137.4820],
          [36.7016, 137.2133],
          [36.6974, 137.2147]
        ]
      },
      {
        id: 'd4-takasaki',
        label: '方案B · 经长野原草津口+高崎转新干线',
        badge: '备选·大雪替代线',
        badgeType: 'alt',
        recommended: false,
        mode: 'JR巴士+吾妻线+新干线',
        duration: '约 4 小时 15 分钟',
        costPerPerson: 11900,
        color: '#64748b',
        summary: '若遇极端降雪导致轻井泽山路巴士停运，可走 JR 巴士至长野原草津口→JR吾妻线至高崎→北陆新干线至富山。',
        steps: [
          '草津温泉乘 JR 巴士至长野原草津口（25分，¥710）',
          '乘 JR 吾妻线至高崎站（约1h25m，¥1,170）',
          '高崎站换乘北陆新干线直达富山站（约1h55m，自由席 ¥10,020）'
        ],
        waypoints: [
          [36.6221, 138.5973],
          [36.5480, 138.6470],
          [36.4926, 139.0056],
          [36.3224, 139.0127],
          [36.3426, 138.6350],
          [36.6431, 138.1886],
          [37.1140, 138.2480],
          [36.7016, 137.2133],
          [36.6974, 137.2147]
        ]
      }
    ],
    stops: [
      {
        id: 'd4-karuizawa-sta',
        name: '轻井泽站（换乘 & 午餐顺游）',
        jpName: '軽井沢駅 / 軽井沢・プリンスショッピングプラザ',
        category: 'transit',
        status: 'recommended',
        transitIds: ['d4-kusakaru-tt', 'd4-takasaki-backup'],
        timeSlot: '12:30 – 14:30 中转',
        lat: 36.3426,
        lng: 138.6350,
        address: '长野县北佐久郡轻井泽町轻井泽1178',
        hours: '奥莱 10:00 – 19:00',
        price: '—',
        description: '巴士下客点在北口，新干线站内即可无缝换乘。若时间宽裕，出南口即达轻井泽王子购物广场（奥特莱斯），可吃个信州荞麦面或泽村面包。',
        highlights: ['可顺路吃川上庵荞麦/泽村Bakery', '南口雪景草坪奥莱'],
        tips: '草轻巴士在轻井泽北口下车；注意「かがやき (Kagayaki)」全车指定席且部分不停轻井泽，买「はくたか (Hakutaka)」最稳。'
      },
      {
        id: 'd4-kawakamian',
        name: '軽井沢 川上庵 / 沢村 Bakery（轻井泽中转午餐）',
        jpName: '軽井沢 川上庵 せきれい橋',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        routeIds: ['d4-karuizawa'],
        timeSlot: '12:45 轻井泽换乘午餐',
        lat: 36.3408,
        lng: 138.6368,
        address: '轻井泽站南口 王子购物广场内（距车站步行4分）',
        hours: '11:00 – 21:00',
        price: '¥1,800 – ¥2,800 / 人',
        description: '如果巴士到轻井泽后预留 1.5 小时顺逛奥莱吃午饭，推荐信州荞麦名店「川上庵（大虾天妇罗荞麦）」或轻井泽人气欧包餐厅「沢村 Bakery & Restaurant」！',
        crowd: {
          level: 'high',
          waitNote: '周日午市 12:00–13:30 奥莱餐厅排 25–45 分钟',
          bestTime: '13:45 以后或选奥莱美食广场（味之街）免排长队',
          reservation: '不可预约（现场取号）',
          slots: [
            { t: '11:00', v: 2 }, { t: '12:30', v: 4 }, { t: '14:00', v: 3 },
            { t: '16:00', v: 1 }, { t: '18:00', v: 3 }, { t: '20:00', v: 1 }
          ]
        },
        highlights: ['信州手打荞麦面', '顺游雪景奥莱吃顿好的再上新干线'],
        tips: '若新干线衔接紧，直接在轻井泽站内买一份「峠の釜めし（荻野屋铁道釜饭便当）」带上北陆新干线吃更有铁道味！'
      },
      {
        id: 'd4-toyama-sta',
        name: 'JR 富山站（とやマルシェ 美食城）',
        jpName: 'JR 富山駅 / きときと市場 とやマルシェ',
        category: 'transit',
        status: 'recommended',
        timeSlot: '约 16:30 抵达',
        lat: 36.7016,
        lng: 137.2133,
        address: '富山县富山市明轮町1-227',
        hours: '商店 08:30 – 20:30 / 餐厅至 21:30',
        price: '—',
        description: '北陆门户枢纽！站内 1F「とやマルシェ」云集了白虾亭、廻る富山湾すし玉及各种富山清酒、鳟鱼寿司便当。',
        highlights: ['出站即达美食集聚区', '步行5分钟到 LiveMax 酒店'],
        tips: '明日若去雨晴海岸，可先确认爱之风富山铁道乘车口位置。'
      },
      {
        id: 'd4-sushitama',
        name: '廻る富山湾 すし玉 富山站店',
        jpName: '廻る富山湾 すし玉 富山駅店',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '18:00 晚餐推荐①（寒鰤鱼必吃！）',
        lat: 36.7012,
        lng: 137.2125,
        address: '富山站 1F とやマルシェ内',
        hours: '11:00 – 21:00（L.O. 20:30）',
        price: '¥3,000 – ¥5,000 / 人',
        description: '1月正值富山湾「寒鰤鱼（寒ぶり）」油脂最丰美的巅峰季！这家是富山本地口碑神级回转寿司，板前现握，必点寒鰤鱼腹、白虾军舰、红楚蟹与喉黑鱼（のどぐろ）。',
        crowd: {
          level: 'high',
          waitNote: '周日晚 17:30–19:30 排队约 30–50 分钟',
          bestTime: '16:45 刚下新干线趁非饭点直接吃，或 19:45 后排最短',
          reservation: '不可预约（现场排队）',
          slots: [
            { t: '11:30', v: 4 }, { t: '13:00', v: 4 }, { t: '15:30', v: 2 },
            { t: '17:30', v: 4 }, { t: '19:00', v: 4 }, { t: '20:15', v: 2 }
          ]
        },
        highlights: ['1月巅峰季寒鰤鱼', '富山湾白虾 & 喉黑鱼', '平日免费味噌汤'],
        tips: '如果 16:30 下新干线放完行李 17:00 立刻过来，能完美避开周日晚饭大排长龙！'
      },
      {
        id: 'd4-toyamazushi',
        name: '廻転とやま鮨 富山駅前店（可手机取号！）',
        jpName: '廻転とやま鮨 富山駅前店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '18:00 晚餐推荐②（支持EPARK叫号）',
        lat: 36.7000,
        lng: 137.2143,
        address: '富山县富山市樱町 1-4-9（富山站南口步行3分，距酒店仅2分钟！）',
        hours: '11:00–14:30 / 17:00–22:00',
        price: '¥3,000 – ¥5,000 / 人',
        description: '紧邻酒店的超人气富山湾寿司名店！与すし玉齐名，红醋寿司饭配冰见寒鰤鱼、炙烤喉黑鱼与富山清酒，最大优势是**支持 EPARK 手机实时看排队并线上取号**！',
        crowd: {
          level: 'high',
          waitNote: '饭点排 20–40 分钟，但可用手机 EPARK 远程取号不干等',
          bestTime: '17:00 刚开晚市 或 20:00 后最宽松',
          reservation: '支持 EPARK 手机在线排队取号',
          slots: [
            { t: '11:30', v: 3 }, { t: '13:00', v: 4 }, { t: '15:30', v: 0 },
            { t: '17:15', v: 2 }, { t: '19:00', v: 4 }, { t: '20:45', v: 2 }
          ]
        },
        highlights: ['支持EPARK手机取号', '离 LiveMax 酒店步行2分钟', '红醋饭+冰见寒鰤'],
        tips: '如果すし玉排太长，走 2 分钟过来用手机取号简直爽歪歪！'
      },
      {
        id: 'd4-shiroebitei',
        name: '白えび亭（富山湾宝石白虾盖饭）',
        jpName: '白えび亭 富山駅店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '18:30 晚餐/快餐推荐③',
        lat: 36.7014,
        lng: 137.2138,
        address: '富山站 1F とやマルシェ内',
        hours: '10:00 – 21:00',
        price: '¥1,600 – ¥3,200 / 人',
        description: '白虾天妇罗盖饭的发源店！来一碗手工剥壳的「白虾刺身丼（白えび刺身丼）」或香脆「白虾天丼」配富山湾刺身拼盘，翻台速度比寿司快很多。',
        crowd: {
          level: 'medium',
          waitNote: '高峰约排 15–25 分钟，盖饭翻台很快',
          bestTime: '15:00–17:00 或 19:45 以后几乎免等',
          reservation: '不可预约（外带窗口几乎不排队）',
          slots: [
            { t: '11:30', v: 3 }, { t: '13:00', v: 4 }, { t: '15:30', v: 1 },
            { t: '18:00', v: 3 }, { t: '19:30', v: 2 }, { t: '20:30', v: 1 }
          ]
        },
        highlights: ['手剥生白虾盖饭', '元祖白虾天丼', '翻台快'],
        tips: '也可留到 Day 6 坐飞驒号前当快捷午餐，或买外带白虾天妇罗上列车吃！'
      },
      {
        id: 'd4-itosho',
        name: '糸庄 本店（富山灵魂美食 · 砂锅牛杂乌冬）',
        jpName: 'もつ煮込みうどん 糸庄 本店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '19:30 晚餐推荐④（周日晚好排！）',
        lat: 36.6805,
        lng: 137.2141,
        address: '富山市太郎丸本町 1-7-6（路面电车西中野站步行8分/打车8分）',
        hours: '周日全天 11:00 – 22:30（周二休）',
        price: '¥1,050 – ¥1,400 / 人',
        description: '富山本地人心中的冬季第一灵魂美食！滚烫土锅里的劲道冰见乌冬吸满浓厚蒜香味噌牛杂汤底，再加一只半熟蛋与炸虾天妇罗，零下雪夜吃完整个人发光！',
        crowd: {
          level: 'high',
          waitNote: '午市常排 45–60 分钟，但**周日晚 19:30 后游客减少常仅排 10–20 分钟**！',
          bestTime: '周日晚 19:30–21:00 是全周最神错峰窗口！',
          reservation: '不可预约（先买食券）',
          slots: [
            { t: '11:30', v: 4 }, { t: '13:00', v: 4 }, { t: '15:30', v: 3 },
            { t: '18:00', v: 4 }, { t: '19:45', v: 2 }, { t: '21:15', v: 1 }
          ]
        },
        highlights: ['富山市民灵魂冬日砂锅乌冬', '周日晚间反向错峰好排'],
        tips: '加点「たまご（生鸡蛋）」和一碗白米饭最后拌汤吃，是富山老饕标准吃法！'
      },
      {
        id: 'd4-kansui-park',
        name: '富岩运河环水公园（世界最美星巴克夜景）',
        jpName: '富岩運河環水公園（スターバックス）',
        category: 'sight',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '20:00 饭后散步推荐',
        lat: 36.7096,
        lng: 137.2135,
        address: '富山站北口步行约9分钟',
        hours: '公园全天 / 星巴克 08:00 – 22:30',
        price: '免费',
        description: '从富山站北口散步过去仅9分钟，天门桥与玻璃星巴克在冬季运河夜景灯光下倒映如画，非常适合饭后消食打卡。',
        highlights: ['全球最美星巴克之一', '天门桥冬季点灯'],
        tips: '河边夜晚风较冷，带好帽子手套。'
      }
    ]
  },

  // ===================== DAY 5 =====================
  {
    day: 5,
    date: '1/18',
    weekday: '周一',
    shortCity: '富山一日游',
    title: '富山精华一日游（晴雪双方案切换）',
    subtitle: '晴天冲雨晴海岸看海上立山雪峰 + 冰见鱼市场；阴雪天切换市内玻璃美术馆 + 岩濑酒造',
    weather: '晴/雪看当天 · -1°C ~ 5°C',
    weatherIcon: '🏔️',
    color: '#0ea5e9',
    hotelKey: 'toyama',
    defaultRouteId: 'd5-sunny',
    backupTransits: [
      {
        id: 'd5-himi-rail-tt',
        icon: '🚆',
        title: 'JR 冰见线 平日时刻表（高冈 ↔ 雨晴 ↔ 冰见）',
        mode: 'JR 沿海铁道',
        badge: '约1小时1班',
        fare: '高冈→雨晴 ¥240 / 雨晴→冰见 ¥190（支持 ICOCA/Suica）',
        timetables: [
          { dir: '【去程】高冈发 → 雨晴(+20分) → 冰见(+31分)', times: ['08:07', '08:43', '09:43', '10:24', '11:16', '12:10', '13:47', '14:25', '15:23', '16:22'] },
          { dir: '【返程】冰见发 → 雨晴(+9分) → 高冈(+32分)', times: ['09:29', '10:21', '11:56', '12:46', '14:23', '16:08', '17:12', '18:01'] },
          { dir: '【返程】雨晴发 → 高冈行（上行）', times: ['09:38', '10:30', '12:05', '12:55', '14:32', '16:17', '17:21', '18:10'] }
        ],
        note: '推荐节奏：高冈搭 08:43（09:03到雨晴）→ 拍完雪景搭 10:44 或 11:36 续赴冰见！注意 10:30–12:05、12:55–14:32、14:32–16:17 返程间隔长达 1.5 小时，错车直接看下面加越能巴士！'
      },
      {
        id: 'd5-kaetsuno-bus-tt',
        icon: '🚌',
        title: '【错车救星】加越能巴士 冰见线（高冈 ↔ 雨晴駅前/岩崎 ↔ 冰见）',
        mode: '沿海路线巴士（仅现金!）',
        badge: '填补JR空档',
        fare: '雨晴↔高冈 约 ¥350 / 雨晴↔冰见 约 ¥280（⚠️ 仅收现金零钱!）',
        timetables: [
          { dir: '雨晴駅前发 → 伏木/高冈駅前行（平日参考）', times: ['08:36', '10:41', '10:48', '11:53', '13:18', '13:49', '14:32', '15:48', '16:01', '16:19', '17:12'] },
          { dir: '雨晴駅前 / 岩崎(道の駅雨晴门口) ↔ 冰见方向', times: ['双向对开', '约15–20分抵冰见駅口/冰见中央', '完美补位JR间隔'] }
        ],
        note: '巴士站就在「雨晴駅前」与「岩崎（道の駅雨晴正门口）」！注意加越能普通路线巴士大多不支持西瓜卡/ICOCA，务必随身备现金与 100 日元硬币！若天太冷不想等，雨晴直接打车到冰见番屋街仅 12 分钟（约 ¥2,500–¥3,000，2人分摊也超值）。'
      },
      {
        id: 'd5-himi-loop-bus',
        icon: '🚐',
        title: '冰见站 ↔ 冰见番屋街 · 市街地周游巴士（¥100）& 打车',
        mode: '周游巴士 / 出租车',
        badge: '均一¥100',
        fare: '周游巴士 ¥100（12分）/ 出租车约 ¥900（5分）',
        timetables: [
          { dir: '冰见駅前发 → 冰见番屋街着（平日时刻）', times: ['08:50→09:02', '09:25→09:37', '10:17→10:40', '12:40→12:52', '14:20→14:32', '16:05→16:17'] }
        ],
        note: '⚠️ 注意空档：10:17 到 12:40 之间没有周游巴士！如果你搭 JR 约 11:46 抵达冰见站，千万别在寒风里等 12:40，直接站前打车 5 分钟（约 ¥900，2人均摊仅¥450）直冲番屋街吃海鲜丼！'
      },
      {
        id: 'd5-toyama-tram-tt',
        icon: '🚊',
        title: '【阴雪方案B】富山路面电车 & 富山港线轻轨 (Portram)',
        mode: '市内轻轨/电车',
        badge: '每10–15分1班',
        fare: '单程一律 ¥210 / 一日券 ¥650（支持 IC 卡）',
        timetables: [
          { dir: '富山站 ↔ 玻璃美术馆（环状线 Centram）', times: ['约每10分钟1班', '车程约10分', '西町/グランドプラザ前下'] },
          { dir: '富山站北 ↔ 东岩濑/岩濑滨（富山港线 Portram）', times: ['白天每15分钟1班', '车程约24分', '随到随走不用查表'] }
        ],
        note: '阴雪天切回市内方案完全零焦虑，电车与轻轨班次极密且站台有顶棚遮雪！'
      }
    ],
    routes: [
      {
        id: 'd5-sunny',
        label: '晴天方案A · JR冰见线 雨晴海岸 + 冰见鱼市场',
        badge: '晴天首选·海上雪峰',
        badgeType: 'sunny',
        recommended: true,
        mode: '爱之风铁道+JR冰见线',
        duration: '往返车程约 1h40m',
        costPerPerson: 1360,
        color: '#0ea5e9',
        summary: '北陆冬季终极奇观！乘海滨列车看3,000米立山连峰漂浮在富山湾海面之上，中午直奔冰见番屋街吃现切寒鰤鱼海鲜丼！',
        steps: [
          '08:15 富山站乘「爱之风富山铁道」至高冈站（18分钟，¥380）',
          '08:43 高冈站换乘「JR 冰见线」沿海列车 → 09:03 抵达「雨晴站」（¥240）',
          '09:05–10:40 雨晴海岸（女岩+道之驿雨晴观景台）拍海上立山雪峰',
          '10:44（或 11:36）续乘冰见线至「冰见站」（10分，¥190）→ 打车5分(¥900)或乘周游巴士(¥100)至「冰见番屋街」',
          '12:00–14:00 冰见鱼市场寒鰤鱼海鲜丼 + 海景足汤 → 搭 14:23 或 16:08 冰见线返高冈回富山'
        ],
        waypoints: [
          [36.6974, 137.2147],
          [36.7016, 137.2133],
          [36.7418, 137.0150],
          [36.7900, 137.0550],
          [36.8147, 137.0372],
          [36.8548, 136.9863],
          [36.8640, 136.9871]
        ]
      },
      {
        id: 'd5-bus-hybrid',
        label: '晴天备选 · 错车补位「加越能沿海巴士 + 周游巴士/打车」',
        badge: '错车救星·路线巴士',
        badgeType: 'alt',
        recommended: false,
        mode: '爱之风铁道+加越能巴士',
        duration: '灵活衔接免傻等1小时',
        costPerPerson: 1580,
        color: '#0d9488',
        summary: '万一在雨晴海岸拍太久错过 JR 冰见线（或不想傻等 1–1.5 小时下一班列车），直接从「道の駅雨晴」门口「岩崎 / 雨晴駅前」站乘加越能巴士沿海国道 415 号直通冰见或回高冈！',
        steps: [
          '雨晴海岸错过 JR 列车时：在「雨晴駅前」或道の駅门口「岩崎」站搭加越能巴士冰见线（⚠️ 仅收现金零钱！）',
          '往冰见方向约 15–20 分钟直达冰见市区/冰见駅口，再转 ¥100 周游巴士或打车 5 分钟至番屋街',
          '往高冈返程方向（平日 10:41/11:53/13:18/15:48 等）完美填补 JR 冰见线 1.5 小时大空档！',
          '极寒应急：雨晴海岸直接打车到冰见番屋街仅 12 分钟（约 ¥2,500–¥3,000）'
        ],
        waypoints: [
          [36.6974, 137.2147],
          [36.7016, 137.2133],
          [36.7418, 137.0150],
          [36.7795, 137.0430],
          [36.8095, 137.0405],
          [36.8147, 137.0372],
          [36.8375, 137.0080],
          [36.8599, 136.9889],
          [36.8640, 136.9871]
        ]
      },
      {
        id: 'd5-snow',
        label: '阴雪方案B · 玻璃美术馆 + 富山城 + 岩濑酒造',
        badge: '阴雪备选·艺术清酒',
        badgeType: 'snow',
        recommended: false,
        mode: '市内路面电车+轻轨',
        duration: '市内悠闲一日',
        costPerPerson: 650,
        color: '#6366f1',
        summary: '北陆1月多云雪，若早上查「雨晴Live摄像头」看不到立山，立刻切换市内深度游！隈研吾玻璃美术馆+岩濑古街满寿泉品酒，质感满分。',
        steps: [
          '购买富山路面电车一日券（¥650，或酒店步行出发）',
          '10:00 富山市玻璃美术馆（隈研吾设计 TOYAMA KIRARI，震撼光影木格栅与玻璃艺术）',
          '12:00 富山城址公园雪景漫步 & 市中心午餐（推荐富山黑拉面或当地海鲜居酒屋）',
          '14:00 富山站北口乘富山港线轻轨（Portram）至「东岩濑 / 岩濑滨」',
          '14:30–17:00 岩濑古街北前船商宅漫步 + 桝田酒造店「满寿泉」沙石清酒品鉴'
        ],
        waypoints: [
          [36.6974, 137.2147],
          [36.6883, 137.2149],
          [36.6924, 137.2116],
          [36.7016, 137.2133],
          [36.7310, 137.2220],
          [36.7554, 137.2296]
        ]
      }
    ],
    stops: [
      {
        id: 'd5-amaharashi',
        name: '雨晴海岸 & 道の駅 雨晴（晴天必去）',
        jpName: '雨晴海岸 / 道の駅 雨晴',
        category: 'sight',
        status: 'recommended',
        defaultSelected: true,
        routeIds: ['d5-sunny', 'd5-bus-hybrid'],
        transitIds: ['d5-himi-rail-tt', 'd5-kaetsuno-bus-tt'],
        timeSlot: '09:30 – 11:15 [晴天方案]',
        lat: 36.8147,
        lng: 137.0372,
        address: '富山县高冈市太田24-74（JR雨晴站步行5分）',
        hours: '道之驿 09:00 – 19:00',
        price: '免费',
        description: '入选「日本渚百选」，越过女岩礁石与深蓝富山湾，正面仰望海拔3,000米白雪皑皑的立山连峰。2楼咖啡厅落地窗也能暖和地赏景！',
        highlights: ['海上3000米雪峰奇观', 'JR冰见线海边列车同框', '2F暖气观景咖啡厅'],
        tips: '出发前务必搜「雨晴海岸 ライブカメラ」看实时能见度！上午顺光拍立山最清晰。'
      },
      {
        id: 'd5-himi-banyagai',
        name: '冰见番屋街（番屋亭 / 廻転寿司 粋鮨）',
        jpName: 'ひみ番屋街 氷見',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        routeIds: ['d5-sunny', 'd5-bus-hybrid'],
        transitIds: ['d5-himi-loop-bus', 'd5-himi-rail-tt'],
        timeSlot: '12:00 – 14:30 [晴天午餐①]',
        lat: 36.864050,
        lng: 136.987056,
        address: '富山县冰见市北大町25-5（冰见站巴士5分）',
        hours: '08:30 – 18:00（餐饮约 11:00 起）',
        price: '¥2,000 – ¥3,800 / 人',
        description: '以传统渔夫小屋为灵感的渔港市场！1月正是冰见寒鰤鱼最肥的黄金期，内设「番屋亭」「廻転寿司 粋鮨」及冰见乌冬、冰见牛可乐饼等多家店铺，还能免费泡面海足汤！',
        crowd: {
          level: 'medium',
          waitNote: '1/18 周一工作日舒适得多！12:00–13:00 约等 10–20 分钟',
          bestTime: '11:30 前或 13:30 后基本随到随吃',
          reservation: '不可预约（市场内多店可灵活选）',
          slots: [
            { t: '09:30', v: 1 }, { t: '11:30', v: 2 }, { t: '12:30', v: 3 },
            { t: '14:00', v: 2 }, { t: '16:00', v: 1 }, { t: '18:30', v: 0 }
          ]
        },
        highlights: ['冰见寒鰤鱼原产地', '海景免费足汤', '周一工作日人少好逛'],
        tips: '注意冰见线班次约每小时1班，提前看好返程列车时间。'
      },
      {
        id: 'd5-himi-shokudo',
        name: '氷見魚市場食堂（冰见渔港2F · 土锅鱼汤+海鲜丼）',
        jpName: '氷見魚市場食堂',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        routeIds: ['d5-sunny', 'd5-bus-hybrid'],
        transitIds: ['d5-himi-loop-bus'],
        timeSlot: '11:30 [晴天午餐② · EPARK取号]',
        lat: 36.8599,
        lng: 136.9889,
        address: '富山县冰见市比美町435 冰见渔港2F（距番屋街步行7分）',
        hours: '周一 06:30 – 15:00',
        price: '¥2,200 – ¥3,500 / 人',
        description: '直接开在冰见渔港拍卖场楼上的超传奇食堂！招牌「冰见滨丼」附带一整只滚烫小土锅熬煮的鲜鱼味噌汤（つみれ汁），新鲜度无敌！',
        crowd: {
          level: 'high',
          waitNote: '周末常排 1–2 小时，周一工作日约排 20–40 分钟（支持EPARK取号）',
          bestTime: '一到冰见先领 EPARK 电子号，边逛番屋街边等叫号！',
          reservation: '支持 EPARK 手机取号叫号',
          slots: [
            { t: '07:30', v: 2 }, { t: '09:30', v: 2 }, { t: '11:30', v: 4 },
            { t: '13:00', v: 4 }, { t: '14:15', v: 2 }, { t: '16:00', v: 0 }
          ]
        },
        highlights: ['渔港直营现捞冰见寒鰤', '每份送滚烫土锅鱼汤', '支持EPARK叫号'],
        tips: '15:00 关门且热门寒鰤盖饭下午易售罄，想吃建议 12:30 前取号！'
      },
      {
        id: 'd5-kaizuya',
        name: '海津屋（日本三大乌冬 · 冰见手延乌冬老铺）',
        jpName: '氷見うどん 海津屋',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        routeIds: ['d5-sunny', 'd5-bus-hybrid'],
        timeSlot: '12:30 [晴天午餐③ · 暖胃免长队]',
        lat: 36.8635,
        lng: 136.9866,
        address: '冰见番屋街内 / 冰见市上泉',
        hours: '11:00 – 15:00（番屋街内至17:00）',
        price: '¥900 – ¥1,500 / 人',
        description: '如果海鲜吃多了想换一口滑溜弹牙的热汤面，冰见乌冬与赞岐、稻庭并称日本三大乌冬，手延工艺久煮不烂，冷吃热吃都极爽滑！',
        crowd: {
          level: 'low',
          waitNote: '周一工作日基本等 0–10 分钟，翻台极快',
          bestTime: '全天都很轻松',
          reservation: '可直接入座',
          slots: [
            { t: '10:30', v: 0 }, { t: '11:30', v: 2 }, { t: '12:30', v: 2 },
            { t: '14:00', v: 1 }, { t: '15:30', v: 1 }, { t: '18:00', v: 0 }
          ]
        },
        highlights: ['日本三大乌冬名产', '翻台快不排队'],
        tips: '还可顺手买两袋冰见手延乌冬干面带回家当伴手礼。'
      },
      {
        id: 'd5-glass-museum',
        name: '富山市玻璃美术馆（隈研吾设计）',
        jpName: '富山市ガラス美術館（TOYAMA KIRARI）',
        category: 'sight',
        status: 'recommended',
        defaultSelected: true,
        routeIds: ['d5-snow'],
        timeSlot: '10:00 – 11:45 [阴雪方案/下午顺游]',
        lat: 36.688346,
        lng: 137.214941,
        address: '富山县富山市西町5-1（距酒店步行约10分）',
        hours: '09:30 – 18:00（第1/3周三休，周一正常开放！）',
        price: '常设展 ¥200 / 人',
        description: '建筑大师隈研吾用立山杉木板与玻璃打造的艺术殿堂！6F的戴尔·奇胡利（Dale Chihuly）玻璃庭园炫目惊艳，室内温暖且极具设计感。',
        highlights: ['隈研吾光影木构建筑', '6F奇胡利玻璃花园', '周一正常营业'],
        tips: '即使走晴天方案，下午回富山有时间也非常推荐顺路来看，离酒店仅步行10分钟！'
      },
      {
        id: 'd5-nishicho-taiki',
        name: '西町大喜 西町本店（元祖富山黑拉面）',
        jpName: '西町大喜 西町本店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        routeIds: ['d5-snow'],
        timeSlot: '12:00 [阴雪午餐① · 紧邻玻璃美术馆]',
        lat: 36.6890,
        lng: 137.2156,
        address: '富山县富山市太田口通り 1-1-7（玻璃美术馆步行2分！）',
        hours: '11:00 – 20:00（周三休，周一正常营业！）',
        price: '¥950 – ¥1,300 / 人',
        description: '就在隈研吾玻璃美术馆隔壁街口！昭和22年创业的「富山黑拉面」始祖，重口浓黑酱油汤底配粗面与大量粗磨黑胡椒、大葱叉烧，标准吃法是一定要配一碗白米饭！',
        crowd: {
          level: 'medium',
          waitNote: '周一午市约排 10–20 分钟，拉面翻台很快',
          bestTime: '11:15 前或 13:30 后基本免等',
          reservation: '不可预约（先买食券）',
          slots: [
            { t: '11:15', v: 2 }, { t: '12:30', v: 3 }, { t: '14:00', v: 1 },
            { t: '16:00', v: 1 }, { t: '18:30', v: 2 }, { t: '20:30', v: 0 }
          ]
        },
        highlights: ['玻璃美术馆步行2分钟', '富山黑拉面元祖总店'],
        tips: '汤头偏咸是特色（昔日劳动者下饭面），建议配生鸡蛋（生卵）+ 白米饭一起吃才地道！'
      },
      {
        id: 'd5-castle',
        name: '富山城址公园',
        jpName: '富山城址公園',
        category: 'sight',
        status: 'recommended',
        defaultSelected: false,
        routeIds: ['d5-snow'],
        timeSlot: '12:45 – 13:30 [阴雪方案]',
        lat: 36.6924,
        lng: 137.2116,
        address: '富山县富山市本丸1（酒店与美术馆正中间）',
        hours: '公园全天 / 乡土博物馆 09:00 – 17:00',
        price: '公园免费 / 天守阁 ¥210',
        description: '位于酒店与玻璃美术馆之间，冬季雪覆盖在古石垣与天守阁上，清幽雅致。',
        highlights: ['酒店顺路可达', '冬雪石垣与护城河'],
        tips: '园内日式庭园雪景很出片。'
      },
      {
        id: 'd5-iwase',
        name: '岩濑古街 & 桝田酒造店「满寿泉 沙石」',
        jpName: '沙石 満寿泉 岩瀬',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        routeIds: ['d5-snow'],
        timeSlot: '14:30 – 17:00 [阴雪品酒/下午茶]',
        lat: 36.755435,
        lng: 137.229622,
        address: '富山县富山市东岩濑町269（轻轨东岩濑站步行8分）',
        hours: '沙石品酒馆 10:00 – 17:00',
        price: '品酒 ¥500 – ¥2,000 / 人',
        description: '昔日北前船繁荣商港老街，保留黑格子木屋与古老酒藏。在名酒「满寿泉」的品酒空间「沙石 (SASEKI)」可按杯品鉴几十款限定清酒与橡木桶熟成清酒！同街还有手打荞麦名店「そば処 丹霞」与捷克精酿馆「KOBO Brew Pub」。',
        crowd: {
          level: 'low',
          waitNote: '周一古街清幽雅致，品酒基本免排队',
          bestTime: '下午 14:00–16:30 最悠闲',
          reservation: '品酒可直接进店（丹霞荞麦建议午市早到）',
          slots: [
            { t: '10:30', v: 1 }, { t: '12:30', v: 2 }, { t: '14:30', v: 2 },
            { t: '16:00', v: 1 }, { t: '18:00', v: 0 }, { t: '20:00', v: 0 }
          ]
        },
        highlights: ['百年清酒「满寿泉」品鉴', '北前船历史古街', '周一几乎不拥挤'],
        tips: '岩濑还有米其林二星怀石「御料理 ふじ居」与古民家咖啡馆，文艺氛围拉满！'
      },
      {
        id: 'd5-dinner-toyama',
        name: '吟魚 / 居酒屋 だい人（富山站前 · 寒鰤鱼涮涮锅）',
        jpName: '吟魚 富山駅前',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '18:30 晚餐推荐①（冬季隐藏王牌！）',
        lat: 36.6992,
        lng: 137.2130,
        address: '富山站南口〜新富町一带（距酒店步行3分钟）',
        hours: '17:00 – 23:00',
        price: '¥4,500 – ¥6,500 / 人',
        description: '1月来富山必吃的冬季王牌料理——「寒鰤鱼涮涮锅（ぶりしゃぶ）」！厚切粉嫩寒鰤鱼片在昆布高汤里轻涮 3 秒，油脂化开配橙醋与富山清酒，鲜美到词穷！',
        crowd: {
          level: 'high',
          waitNote: '本地人气海鲜居酒屋，18:30–20:30 极易满座',
          bestTime: '17:00 刚开门冲第一轮，或提前 1–2 周预约座位',
          reservation: '强烈建议提前预约（Tabelog/HotPepper）',
          slots: [
            { t: '12:00', v: 0 }, { t: '14:00', v: 0 }, { t: '17:15', v: 2 },
            { t: '18:45', v: 4 }, { t: '20:15', v: 3 }, { t: '21:45', v: 1 }
          ]
        },
        highlights: ['1月限定「寒鰤鱼涮涮锅」', '富山地酒超全', '酒店步行3分钟'],
        tips: '如果「吟魚」满座，附近「だい人」「親爺（おやじ）」与「粋宏閣」也都是本地高分海鲜居酒屋！'
      }
    ]
  },

  // ===================== DAY 6 =====================
  {
    day: 6,
    date: '1/19',
    weekday: '周二',
    shortCity: '富山→下吕',
    title: '飞驒峡谷雪景列车 · 富山 → 下吕温泉',
    subtitle: '乘 JR 特急「飞驒 14 号」直达下吕 → 入住名宿「小川屋」泡百叠榻榻米汤、吃飞驒牛',
    weather: '晴转多云 · -3°C ~ 4°C',
    weatherIcon: '♨️',
    color: '#d97706',
    hotelKey: 'gero',
    defaultRouteId: 'd6-hida14',
    backupTransits: [
      {
        id: 'd6-hida-tt',
        icon: '🚆',
        title: 'JR 特急「飞驒号 (Hida)」富山发 → 下吕 1日4班时刻表',
        mode: 'JR 高山本线特急',
        badge: '1日仅4班直达',
        fare: '自由席约 ¥4,500（指定席约 ¥5,030）',
        timetables: [
          { dir: '富山发 → 下吕着（直达班次）', times: ['07:58(6号)→10:26', '09:54(8号)→12:22', '13:08(14号)→15:31', '17:14(20号)→19:29'] }
        ],
        note: '⚠️ 富山直达下吕每天只有这 4 班！万一错过 13:08 飞驒 14 号，备选：① 等 17:14 飞驒 20 号；② 乘高山本线普通车至猪谷→高山换乘高山始发的飞驒 16/18 号（16:30/17:32到下吕）！'
      },
      {
        id: 'd6-gero-shuttle',
        icon: '🚐',
        title: '下吕站 ↔ 下吕温泉 小川屋 短途接驳',
        mode: '免费接驳 / 步行 / 出租车',
        badge: '步行仅8分',
        fare: '旅馆联合接驳车免费 / 出租车约 ¥700（3分）',
        timetables: [
          { dir: '站前衔接方式', times: ['配合每班特急发车', '步行过白鹭桥8分钟', '打车3分钟约¥700'] }
        ],
        note: '小川屋就在白鹭桥东头，拉行李箱如果遇到下雪结冰，出站直接坐旅馆接驳小巴或打车 3 分钟最省力！'
      }
    ],
    routes: [
      {
        id: 'd6-hida14',
        label: '方案A · 13:08 特急「飞驒 14 号」直达下吕',
        badge: '推荐·轻松直达',
        badgeType: 'rec',
        recommended: true,
        mode: 'JR特急直达',
        duration: '2 小时 23 分钟',
        costPerPerson: 4500,
        color: '#d97706',
        summary: '原计划推荐！上午在富山睡到自然醒、补逛或吃白虾亭午餐，13:08 搭新型 HC85 混动特急「飞驒 14 号」全景大窗赏飞驒川雪峡，15:31 精准衔接小川屋入住！',
        steps: [
          '10:00 Hotel LiveMax 退房寄存行李 → 上午富山站补买伴手礼 / 吃白虾亭或源氏鳟鱼寿司便当',
          '13:08 富山站发车 · JR 特急「飞驒 14 号 (Hida 14)」自由席直达（约 ¥4,500）',
          '沿途高山本线穿越飞驒古川、高山、下吕峡谷雪景（推荐坐行进方向右侧或左侧观河谷）',
          '15:31 抵达 JR 下吕站 → 步行 8 分钟过白鹭桥（或乘旅馆接驳车）入住「下吕温泉 小川屋」'
        ],
        waypoints: [
          [36.6974, 137.2147],
          [36.7016, 137.2133],
          [36.5610, 137.2050],
          [36.4300, 137.2350],
          [36.2380, 137.1890],
          [36.1408, 137.2513],
          [35.9800, 137.2300],
          [35.8058, 137.2396],
          [35.8086, 137.2419]
        ]
      },
      {
        id: 'd6-takayama-stop',
        label: '方案B · 早出发顺游「飞驒高山古街」再赴下吕',
        badge: '备选·顺游高山',
        badgeType: 'alt',
        recommended: false,
        mode: 'JR特急分段',
        duration: '高山游玩 4.5 小时',
        costPerPerson: 5200,
        color: '#b45309',
        summary: '如果精力充沛想顺路打卡「小京都」飞驒高山，可 08:00 坐飞驒6号到高山寄存行李逛三町古街与宫川朝市，14:43 再搭飞驒14号抵达下吕（同点入住！）。',
        steps: [
          '08:00 富山站乘 JR 特急「飞驒 6 号」→ 09:32 抵达高山站',
          '09:45–14:15 高山站存包，逛宫川朝市、上三之町江户古街、吃飞驒牛握寿司',
          '14:43 高山站乘 JR 特急「飞驒 14 号」→ 15:31 抵达下吕站，无缝入住小川屋'
        ],
        waypoints: [
          [36.6974, 137.2147],
          [36.7016, 137.2133],
          [36.4300, 137.2350],
          [36.1408, 137.2513],
          [36.1425, 137.2605],
          [36.1408, 137.2513],
          [35.8058, 137.2396],
          [35.8086, 137.2419]
        ]
      }
    ],
    stops: [
      {
        id: 'd6-takayama-opt',
        name: '飞驒高山 · 上三之町古街（仅方案B经停）',
        jpName: '飛騨高山 古い町並み',
        category: 'sight',
        status: 'recommended',
        defaultSelected: false,
        routeIds: ['d6-takayama-stop'],
        timeSlot: '09:45 – 14:15 [方案B可选]',
        lat: 36.1425,
        lng: 137.2605,
        address: '岐阜县高山市上一之町〜上三之町',
        hours: '09:00 – 17:00',
        price: '免费',
        description: '若选择方案B早出发，可顺路打卡江户风貌木造古街，品尝「こって牛」飞驒牛炙烤寿司与高山清酒试饮。',
        highlights: ['方案B顺游亮点', '不走回头路'],
        tips: '高山站投币存包柜数量充足。'
      },
      {
        id: 'd6-takayama-maruaki',
        name: '味蔵天国 / 飛騨牛 丸明 高山店（方案B高山午餐）',
        jpName: '飛騨牛 焼肉 丸明 飛騨高山店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        routeIds: ['d6-takayama-stop'],
        timeSlot: '11:30 方案B高山午餐',
        lat: 36.1421,
        lng: 137.2555,
        address: '岐阜县高山市天满町6-8（高山站步行5分）',
        hours: '11:00 – 20:30',
        price: '¥2,800 – ¥5,000 / 人',
        description: '若选择方案B早起顺游高山，精肉店直营的「丸明」或 JA 飞驒直营「味蔵天国」可以用极高性价比吃到 A5 飞驒牛烧肉/寿喜烧，古街口还有「こって牛」炙烤飞驒牛握寿司！',
        crowd: {
          level: 'high',
          waitNote: '午市 11:30–13:30 约排 25–45 分钟',
          bestTime: '11:00 开门直奔坐首轮最省时',
          reservation: '现场取号机取号',
          slots: [
            { t: '11:00', v: 2 }, { t: '12:15', v: 4 }, { t: '14:00', v: 2 },
            { t: '17:30', v: 3 }, { t: '19:00', v: 4 }, { t: '20:30', v: 0 }
          ]
        },
        highlights: ['精肉店直营高性价比A5飞驒牛', '距高山站步行5分'],
        tips: '注意 14:43 赶飞驒 14 号去下吕，11:00 提前吃午饭最从容！'
      },
      {
        id: 'd6-gero-sta',
        name: 'JR 下吕站',
        jpName: 'JR 下呂駅',
        category: 'transit',
        status: 'recommended',
        transitIds: ['d6-hida-tt', 'd6-gero-shuttle'],
        timeSlot: '15:31 抵达',
        lat: 35.805815,
        lng: 137.239551,
        address: '岐阜县下吕市幸田1393',
        hours: '—',
        price: '—',
        description: '下吕温泉门户！出站过「白鹭桥」即可看到飞驒川河畔的「小川屋」与下吕温泉街。',
        highlights: ['步行8分钟即达小川屋', '车站有温泉旅馆联合接驳车'],
        tips: '下吕站内即可顺便查看明日早上飞驒4号(08:45)或飞驒6号(10:27)的发车月台。'
      },
      {
        id: 'd6-footbath-street',
        name: '下吕温泉街足汤巡游 & 下吕布丁',
        jpName: '下呂温泉 湯めぐり足湯 / 下呂プリン',
        category: 'onsen',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '16:00 – 17:30 温泉街散步',
        lat: 35.8098,
        lng: 137.2436,
        address: '岐阜县下吕市汤之岛（白鹭之汤・汤之岛足汤周边）',
        hours: '足汤全天 / 下吕布丁 10:00 – 17:00',
        price: '足汤免费 / 布丁 ¥450',
        description: '下吕与草津、有马并称日本三大名泉！泉质呈碱性滑润如丝（美人汤）。穿着旅馆浴衣逛白鹭坂，打卡「下吕布丁（蛙logo）」与多处免费足汤。',
        highlights: ['日本三大名泉打卡第2处', '下吕布丁', '免费足汤'],
        tips: '16:30前先买下吕布丁，很多甜品店17:00关门！小川屋大浴场的百叠榻榻米浴池务必早晚各泡一次。'
      },
      {
        id: 'd6-yuamiya',
        name: 'ゆあみ屋（足汤温玉软雪糕 · 温泉街甜品）',
        jpName: '下呂温泉 ゆあみ屋',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '16:00 下午甜品',
        lat: 35.8089,
        lng: 137.2427,
        address: '岐阜县下吕市汤之岛801-2（白鹭桥头，距小川屋步行1分！）',
        hours: '09:00 – 18:00',
        price: '¥450 – ¥650 / 份',
        description: '就在小川屋隔壁白鹭桥头！门口自带免费足汤，招牌「温玉ソフト（温泉蛋软雪糕）」把滑嫩温泉蛋拌进浓郁牛奶冰淇淋与玄米脆片里，出乎意料的香醇！',
        crowd: {
          level: 'low',
          waitNote: '周二下午几乎免排队（3–8分钟）',
          bestTime: '15:45 办完入住出门顺路吃最爽',
          reservation: '外带/足汤边吃无需预约',
          slots: [
            { t: '10:00', v: 1 }, { t: '12:00', v: 2 }, { t: '14:00', v: 3 },
            { t: '16:00', v: 2 }, { t: '17:30', v: 1 }, { t: '19:00', v: 0 }
          ]
        },
        highlights: ['距小川屋步行1分钟', '边泡足汤边吃温玉雪糕'],
        tips: '还有热呼呼的「ほんわかプリン（热温泉布丁）」冬天超治愈！'
      },
      {
        id: 'd6-yushimaan',
        name: '湯島庵（A5 飞驒牛握寿司）',
        jpName: '湯島庵 下呂温泉',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '16:15 下午解馋推荐',
        lat: 35.8094,
        lng: 137.2431,
        address: '岐阜县下吕市汤之岛845（距小川屋步行3分钟）',
        hours: '10:00 – 17:00（周三休，周二正常营业！）',
        price: '¥900 – ¥1,400 / 份',
        description: '百年精肉店直营！现炙的 A5 级飞驒牛霜降握寿司盛在香脆虾饼上，入口即化，下吕温泉街第一人气小吃。',
        crowd: {
          level: 'medium',
          waitNote: '周二下午约排 5–15 分钟（周末可排30分）',
          bestTime: '16:00 前去确保还有 A5 珠玉三贯拼盘',
          reservation: '外带无需预约',
          slots: [
            { t: '10:30', v: 2 }, { t: '12:30', v: 4 }, { t: '14:30', v: 3 },
            { t: '16:15', v: 2 }, { t: '17:30', v: 0 }, { t: '19:00', v: 0 }
          ]
        },
        highlights: ['百年肉铺直营A5飞驒牛', '距离小川屋仅3分钟'],
        tips: '周二正常营业！建议 16:30 前去买，免得提前售罄。'
      },
      {
        id: 'd6-wako',
        name: '焼肉ハウス 和光（飞驒牛炭烤晚餐）',
        jpName: '焼肉ハウス和光 下呂',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '18:30 飞驒牛晚餐推荐①',
        lat: 35.8065,
        lng: 137.2408,
        address: '岐阜县下吕市幸田1363（下吕站步行3分，距小川屋约7分）',
        hours: '17:00 – 21:00',
        price: '¥4,500 – ¥8,000 / 人',
        description: '若小川屋订的是素泊（不含餐），强烈推荐到「焼肉ハウス和光」大口炭烤顶级飞驒牛拼盘（上カルビ、里脊、牛舌），分量实在、本地口碑极佳！',
        crowd: {
          level: 'medium',
          waitNote: '周二晚 18:00–19:30 易满席，建议提前约',
          bestTime: '17:15 早吃或请小川屋前台帮忙电话订 18:30 位',
          reservation: '建议提前电话预约',
          slots: [
            { t: '12:00', v: 0 }, { t: '15:00', v: 0 }, { t: '17:15', v: 2 },
            { t: '18:30', v: 4 }, { t: '20:00', v: 2 }, { t: '21:30', v: 0 }
          ]
        },
        highlights: ['素泊首选飞驒牛炭烤', '本地老字号不坑游客'],
        tips: '如果小川屋房型已含一泊二食会席，晚餐直接在旅馆吃即可！'
      },
      {
        id: 'd6-mimatsu',
        name: '割烹 美松（飞驒牛朴叶味噌烧 · 隐世割烹）',
        jpName: '割烹 美松 下呂温泉',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '18:30 飞驒牛晚餐推荐②',
        lat: 35.8091,
        lng: 137.2442,
        address: '岐阜县下吕市汤之岛545-1（距小川屋步行4分钟）',
        hours: '11:00–14:00 / 16:00–21:00（周三休，周二营业！）',
        price: '¥3,000 – ¥6,000 / 人',
        description: '下吕温泉街里的雅致板前割烹！招牌「飞驒牛朴叶味噌烧」把大理石花纹牛肉与甘甜飞驒味噌在枯朴叶上炭火烤香，配飞驒地酒堪称一绝。',
        crowd: {
          level: 'medium',
          waitNote: '座位温馨雅致，周二晚 18:00–19:30 较容易满座',
          bestTime: '17:00 错峰或提前预约个室/吧台位',
          reservation: '建议提前预约（可请旅馆协助）',
          slots: [
            { t: '12:00', v: 3 }, { t: '14:30', v: 0 }, { t: '16:30', v: 1 },
            { t: '18:30', v: 3 }, { t: '20:00', v: 2 }, { t: '21:30', v: 0 }
          ]
        },
        highlights: ['地道飞驒牛朴叶味噌烧', '距离小川屋步行4分钟', '周二营业'],
        tips: '下吕很多餐厅周三休，1/19 周二正好避开公休日！'
      },
      {
        id: 'd6-teppan88',
        name: '鉄板 dining 88（A5 飞驒牛现煎铁板牛排）',
        jpName: '鉄板dining88 下呂',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '18:30 飞驒牛晚餐推荐③',
        lat: 35.8079,
        lng: 137.2432,
        address: '岐阜县下吕市森1075-1（距小川屋步行5分）',
        hours: '17:30 – 21:30',
        price: '¥6,000 – ¥10,000 / 人',
        description: '氛围极佳的现煎铁板烧，主厨在眼前煎制 A5 飞驒牛西冷/菲力牛排，适合2人约会仪式感晚餐。',
        crowd: {
          level: 'medium',
          waitNote: '吧台席位少，未预约现场较难有空位',
          bestTime: '提前预约 18:00 或 19:30 场次',
          reservation: '必须提前预约（Tabelog / 电话）',
          slots: [
            { t: '12:00', v: 2 }, { t: '15:00', v: 0 }, { t: '17:45', v: 3 },
            { t: '19:00', v: 4 }, { t: '20:30', v: 2 }, { t: '22:00', v: 0 }
          ]
        },
        highlights: ['A5飞驒牛铁板牛排', '约会氛围极佳'],
        tips: '提前订座体验最佳。'
      },
      {
        id: 'd6-suginoko',
        name: '杉の子（下吕名物「鸡ちゃん烧」平价人气店）',
        jpName: '杉の子 下呂 けいちゃん',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '18:00 平价乡土晚餐推荐④',
        lat: 35.8069,
        lng: 137.2401,
        address: '岐阜县下吕市幸田1368（下吕站步行2分）',
        hours: '11:00 – 19:30（注意较早关门！）',
        price: '¥1,200 – ¥1,800 / 人',
        description: '除了飞驒牛，下吕另一大国民名物就是铁板蒜香味噌炒鸡肉「鸡ちゃん（Keichan）」！配大量卷心菜与炒面（焼きそば）香气四溢、平价又下饭。',
        crowd: {
          level: 'low',
          waitNote: '周二傍晚约等 0–15 分钟',
          bestTime: '17:30–18:30 去最合适（19:30 打烊）',
          reservation: '直接进店',
          slots: [
            { t: '11:30', v: 3 }, { t: '13:00', v: 3 }, { t: '15:30', v: 1 },
            { t: '17:30', v: 2 }, { t: '18:45', v: 2 }, { t: '20:00', v: 0 }
          ]
        },
        highlights: ['下吕平价灵魂美食「鸡ちゃん」', '不吃大餐的绝佳轻松选择'],
        tips: '如果小川屋没订晚餐又不想吃太油腻昂贵，来吃个热铁板炒鸡肉超接地气！'
      }
    ]
  },

  // ===================== DAY 7 =====================
  {
    day: 7,
    date: '1/20',
    weekday: '周三',
    shortCity: '下吕→宇治→大阪',
    title: '抹茶古韵转关西 · 下吕 → 宇治 → 大阪',
    subtitle: '全程铁路经名古屋/京都，寄存行李轻装游宇治平等院+中村藤吉，傍晚入住肥后桥并开启心斋桥二奢首轮踩点',
    weather: '多云 · 3°C ~ 10°C',
    weatherIcon: '🍵',
    color: '#15803d',
    hotelKey: 'osaka',
    defaultRouteId: 'd7-uji',
    backupTransits: [
      {
        id: 'd7-gero-hida-tt',
        icon: '🚆',
        title: 'JR 特急「飞驒号」下吕发 → 名古屋 参考时刻',
        mode: 'JR 高山本线特急',
        badge: '约1小时1班',
        fare: '自由席 ¥4,170（车程约1h35m）',
        timetables: [
          { dir: '下吕发 → 名古屋行（上午至下午）', times: ['07:31(2号)', '09:12(4号)', '10:26(6号)', '11:36(8号)', '13:07(10号)', '14:12(12号)', '15:31(14号)'] }
        ],
        note: '如果 09:12（原4号）起不来，无缝顺延 10:26（6号）或 11:36（8号）都很充裕！'
      },
      {
        id: 'd7-uji-transit',
        icon: '🚃',
        title: '京都 ↔ 宇治 双铁道互备（JR奈良线 vs 京阪宇治线）',
        mode: 'JR快速 / 京阪电铁',
        badge: '每10–15分1班',
        fare: 'JR奈良线 ¥240（17分）/ 京阪电铁 ¥220–¥320',
        timetables: [
          { dir: '【主选】JR 奈良线（京都站直达 JR 宇治）', times: ['约每15分钟1班', 'みやこ路快速17分', '普通车25分'] },
          { dir: '【备选】京阪宇治线（宇治桥对岸 · 通圓茶屋门口！）', times: ['每10–15分钟1班', '中书岛换乘直达伏见稻荷/祇园', '或换近铁回京都站'] }
        ],
        note: '如果 JR 奈良线临时延误，或想从宇治直接顺路去伏见稻荷大社/大阪淀屋桥（直达肥后桥隔壁！），直接在通圓茶屋门口坐「京阪宇治线 → 中书岛换京阪本线特急」竟可一路直达大阪「淀屋桥站」（步行8分钟回肥后桥酒店！）'
      }
    ],
    routes: [
      {
        id: 'd7-uji',
        label: '方案A · 经停宇治半日游 → 大阪肥后桥',
        badge: '推荐·抹茶古迹',
        badgeType: 'rec',
        recommended: true,
        mode: '特急+新干线+JR+地铁',
        duration: '下吕→宇治约3h / 宇治→大阪约1h',
        costPerPerson: 10590,
        color: '#15803d',
        summary: '原计划推荐！08:45 飞驒4号出发最从容（约12:15到宇治），下午逛平等院+中村藤吉，17:15入住 RIHGA Place 肥后桥后直冲心斋桥二奢首轮踩点！',
        steps: [
          '08:45（推荐飞驒4号）或 10:27（飞驒6号）下吕站 → 名古屋站（约1h40m，自由席 ¥4,170）',
          '名古屋站换乘东海道新干线至京都站（34分钟，自由席 ¥5,170）',
          '京都站寄存大件行李（B1/中央口储物柜或人工寄存）→ JR 奈良线快速往返宇治（单程17分，¥240×2）',
          '12:15–15:45 游览宇治平等院、宇治川、中村藤吉平等院店/本店品抹茶甜品与茶荞麦面',
          '16:15 京都站取行李 → JR 新快速至大阪站（29分，¥580）→ 地铁四桥线(西梅田→肥后桥 1站 ¥190) 入住 RIHGA Place 肥后桥',
          '18:00–20:00 肥后桥乘四桥线2站至四桥/心斋桥站，二奢首轮踩点！'
        ],
        waypoints: [
          [35.8086, 137.2419],
          [35.8058, 137.2396],
          [35.4650, 137.0150],
          [35.1709, 136.8815],
          [35.3150, 136.2900],
          [34.9858, 135.7588],
          [34.8909, 135.8065],
          [34.9858, 135.7588],
          [34.7024, 135.4959],
          [34.6922, 135.4959],
          [34.6733, 135.5010]
        ]
      },
      {
        id: 'd7-kyoto-city',
        label: '方案B · 改逛京都伏见稻荷 / 河原町锦市场',
        badge: '备选·京都风物',
        badgeType: 'alt',
        recommended: false,
        mode: '特急+新干线+JR',
        duration: '交通同方案A',
        costPerPerson: 10410,
        color: '#b91c1c',
        summary: '若 10:27 晚出发觉得宇治偏赶，或更想看千本鸟居/京都锦市场，可在京都站存包后仅坐 2 站 JR 奈良线到伏见稻荷大社（5分钟）或地铁至四条河原町。',
        steps: [
          '10:27 下吕乘飞驒6号 → 名古屋 → 新干线至京都站（约13:05抵）',
          '京都站寄存行李 → JR 奈良线 2 站（5分钟，¥150）游伏见稻荷大社千本鸟居',
          '16:15 京都站取行李 → JR 新快速至大阪站 → 四桥线1站入住肥后桥酒店'
        ],
        waypoints: [
          [35.8086, 137.2419],
          [35.1709, 136.8815],
          [34.9858, 135.7588],
          [34.9671, 135.7727],
          [34.9858, 135.7588],
          [34.7024, 135.4959],
          [34.6922, 135.4959]
        ]
      },
      {
        id: 'd7-direct-osaka',
        label: '方案C · 不停京都直达大阪（早逛心斋桥）',
        badge: '备选·血拼优先',
        badgeType: 'alt',
        recommended: false,
        mode: '特急+新干线直达新大阪',
        duration: '下吕→大阪约 3 小时',
        costPerPerson: 10300,
        color: '#7b4b94',
        summary: '若想在小川屋赖床泡晨汤到10点退房，且把下午黄金时段全部留给心斋桥+南船场二奢淘宝，直接新干线到新大阪最轻松！',
        steps: [
          '10:27 下吕乘飞驒6号 → 名古屋 → 新干线直达新大阪（约50分钟，自由席 ¥5,940）',
          '约 13:30 抵新大阪 → 地铁/JR至大阪站转四桥线至肥后桥入住',
          '14:30–20:00 整整 5.5 小时深度扫荡心斋桥 & 南船场二奢店！'
        ],
        waypoints: [
          [35.8086, 137.2419],
          [35.1709, 136.8815],
          [34.9858, 135.7588],
          [34.7335, 135.5003],
          [34.6922, 135.4959],
          [34.6733, 135.5010]
        ]
      }
    ],
    stops: [
      {
        id: 'd7-nagoya',
        name: '名古屋站（特急→新干线换乘）',
        jpName: 'JR 名古屋駅',
        category: 'transit',
        status: 'recommended',
        timeSlot: '约 10:30 / 12:10 中转',
        lat: 35.1709,
        lng: 136.8815,
        address: '爱知县名古屋市中村区名站1-1-4',
        hours: '—',
        price: '—',
        description: '飞驒号在来线换乘东海道新干线站内走「新干线换乘口」约 5-8 分钟，班次极密（几分钟一班のぞみ/ひかり），买自由席随到随走。',
        highlights: ['换乘高效顺畅', '顺手可买名古屋鳗鱼饭便当或天妇罗饭团'],
        tips: '买「のぞみ (Nozomi)」最快仅34分钟直达京都。'
      },
      {
        id: 'd7-kyoto-sta',
        name: '京都站（行李寄存点）',
        jpName: 'JR 京都駅 手荷物一時預かり所',
        category: 'transit',
        status: 'recommended',
        timeSlot: '11:30 存包 / 16:15 取包',
        lat: 34.9858,
        lng: 135.7588,
        address: '京都站 B1F 中央口手荷物寄存处',
        hours: '08:00 – 20:00',
        price: '¥700 – ¥1,000 / 件',
        description: '前往宇治前务必把大行李存在京都站！除电子储物柜外，B1F 有人工行李寄存处，不怕大箱子塞不下。',
        highlights: ['B1F人工寄存不挑箱型', 'JR奈良线在8-10号月台'],
        tips: '坐「みやこ路快速」仅17分钟直达宇治站（普通车慢10分钟）。'
      },
      {
        id: 'd7-byodoin',
        name: '宇治 平等院（凤凰堂 & 表参道）',
        jpName: '世界遺産 平等院 鳳凰堂',
        category: 'sight',
        status: 'recommended',
        defaultSelected: true,
        routeIds: ['d7-uji'],
        transitIds: ['d7-uji-transit'],
        timeSlot: '12:30 – 13:45 [方案A]',
        lat: 34.890994,
        lng: 135.806523,
        address: '京都府宇治市宇治莲华116（JR宇治站步行10分）',
        hours: '庭园 08:45 – 17:30 / 凤翔馆 09:00 – 17:00',
        price: '庭园+博物馆 ¥700 / 凤凰堂内部另加 ¥300',
        description: '印在10日元硬币上的国宝级建筑！倒映在阿字池中的凤凰堂与极富现代感的「凤翔馆」博物馆都极为精彩，沿途表参道满街烘焙焙茶香气。',
        highlights: ['10日元硬币同款世界遗产', '凤翔馆国宝云中供养菩萨', '表参道焙茶香'],
        tips: '先去中村藤吉拿叫号牌再去逛平等院，可以完美省掉排队时间！'
      },
      {
        id: 'd7-nakamura',
        name: '中村藤吉 平等院店（宇治川河景抹茶）',
        jpName: '中村藤吉本店 平等院店',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        routeIds: ['d7-uji'],
        timeSlot: '13:30 宇治午餐&甜品① [方案A]',
        lat: 34.8914,
        lng: 135.8075,
        address: '京都府宇治市宇治莲华5-1（平等院表参道旁宇治川畔）',
        hours: '10:00 – 17:00（L.O. 16:30）',
        price: '¥1,500 – ¥2,500 / 人',
        description: '百年茶商在宇治川畔由古料亭改装的绝景茶屋！可同时解决午餐（热腾腾的茶荞麦面/抹茶乌冬）和招牌甜品「生茶果冻 (生茶ゼリイ)」与平等院限定抹茶芭菲。',
        crowd: {
          level: 'high',
          waitNote: '周三工作日 12:30–15:00 仍常排 40–70 分钟（15:30后易截号！）',
          bestTime: '12:15 一到宇治先来门口机器取号，利用等待的1小时逛平等院最丝滑！',
          reservation: '不可预约（现场电子取号机）',
          slots: [
            { t: '10:30', v: 2 }, { t: '12:00', v: 4 }, { t: '13:30', v: 4 },
            { t: '15:00', v: 4 }, { t: '16:15', v: 2 }, { t: '17:30', v: 0 }
          ]
        },
        highlights: ['宇治川绝美河景窗位', '必吃生茶果冻 & 茶荞麦面', '先取号再逛平等院'],
        tips: '若平等院店等位超 90 分钟，立刻转去「伊藤久右卫门」或「通圓」免耽误行程！'
      },
      {
        id: 'd7-itohkyuemon',
        name: '伊藤久右卫门 宇治本店・茶房（抹茶芭菲 & 茶荞麦）',
        jpName: '伊藤久右衛門 宇治本店 茶房',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        routeIds: ['d7-uji'],
        timeSlot: '13:30 宇治午餐&甜品② [方案A备选]',
        lat: 34.8975,
        lng: 135.8108,
        address: '京都府宇治市莵道荒槙19-3（过宇治桥北侧，或平等院表参道店）',
        hours: '10:00 – 18:00（茶房 L.O. 17:30）',
        price: '¥1,400 – ¥2,200 / 人',
        description: '宇治另一大百年抹茶名门！冬季限定草莓抹茶芭菲、抹茶咖喱乌冬与现磨抹茶荞麦面都非常出彩，且比中村藤吉营业多 1 小时。',
        crowd: {
          level: 'high',
          waitNote: '周三午后排 25–45 分钟（发号后可逛旁边巨大手信店）',
          bestTime: '14:30 后或利用取号系统边买手信边等',
          reservation: '不可预约（现场取号支持手机提醒）',
          slots: [
            { t: '10:30', v: 2 }, { t: '12:30', v: 4 }, { t: '14:00', v: 4 },
            { t: '15:30', v: 3 }, { t: '17:00', v: 2 }, { t: '18:30', v: 0 }
          ]
        },
        highlights: ['营业至18:00更宽裕', '冬季限定草莓抹茶芭菲'],
        tips: '平等院表参道上也有分店方便外带抹茶大福与冰淇淋。'
      },
      {
        id: 'd7-tsuen',
        name: '通圓 宇治本店（创业860年日本最古老茶屋·轻松不排长队）',
        jpName: '通圓 宇治本店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        routeIds: ['d7-uji'],
        timeSlot: '13:00 宇治茶屋③ [方案A免长队]',
        lat: 34.8925,
        lng: 135.8058,
        address: '京都府宇治市宇治东内1（宇治桥东畔）',
        hours: '09:30 – 17:30（茶房 L.O. 约 16:00）',
        price: '¥900 – ¥1,600 / 人',
        description: '平安时代末期（1160年）创业、历经24代传人的日本最古老茶屋！丰臣秀吉与德川家康都曾喝过这里的茶。热腾腾茶荞麦面、宇治抹茶团子配窗外宇治桥景，雅致且排队少很多！',
        crowd: {
          level: 'low',
          waitNote: '周三工作日一般仅等 0–15 分钟',
          bestTime: '11:30–14:30（注意茶房 16:00 左右截单！）',
          reservation: '可直接进店',
          slots: [
            { t: '10:00', v: 1 }, { t: '12:00', v: 2 }, { t: '14:00', v: 3 },
            { t: '15:30', v: 2 }, { t: '16:30', v: 0 }, { t: '18:00', v: 0 }
          ]
        },
        highlights: ['860年历史日本最古茶屋', '免排长队·赶新快速去大阪最稳'],
        tips: '如果当天想轻松逛完宇治准时去大阪踩点二奢，选「通圓」最不浪费时间在排队上！'
      },
      {
        id: 'd7-fushimi-opt',
        name: '伏见稻荷大社（仅方案B备选）',
        jpName: '伏見稲荷大社',
        category: 'sight',
        status: 'recommended',
        defaultSelected: false,
        routeIds: ['d7-kyoto-city'],
        timeSlot: '13:30 – 15:30 [方案B可选]',
        lat: 34.9671,
        lng: 135.7727,
        address: '京都市伏见区深草薮之内町68',
        hours: '全天开放',
        price: '免费',
        description: '若改走方案B，距京都站仅5分钟车程，漫步朱红千本鸟居，轻松不赶路。',
        highlights: ['京都站2站直达', '绵延千本鸟居'],
        tips: '走到半山腰「四ツ辻」观景台折返即可，耗时约1.5小时。'
      },
      {
        id: 'd7-shinsaibashi-scout',
        name: '心斋桥 / 南船场 二奢首轮踩点',
        jpName: '心斎橋筋・南船場 ヴィンテージショップ巡り',
        category: 'shopping',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '18:00 – 20:00 首轮摸底',
        lat: 34.6733,
        lng: 135.5010,
        address: '大阪市中央区心斋桥筋1丁目〜南船场一带',
        hours: '多数二奢店 11:00 – 20:00（注意20点关门！）',
        price: '按需',
        description: '入住 RIHGA Place 肥后桥后，乘四桥线仅2站直达四桥/心斋桥！今晚先用2小时把 KOMEHYO、ALLU、Watchnian、Brand Off、大黑屋扫一遍记下成色与价格，方便后天终极补货。',
        highlights: ['肥后桥站四桥线2站直达', '先踩点比价不冲动', '周三全员营业'],
        tips: '二奢店多在 20:00 准时闭店，建议 18:00 前准时开逛；20:00 后去道顿堀/心斋桥吃晚餐！'
      },
      {
        id: 'd7-osaka-dinner',
        name: '味乃家 本店（米其林必比登 · 大阪烧老铺）',
        jpName: '味乃家 本店 難波',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '20:15 晚餐推荐①',
        lat: 34.6682,
        lng: 135.5024,
        address: '大阪市中央区难波 1-7-16（法善寺横丁旁，心斋桥步行6分）',
        hours: '11:30 – 22:00（L.O. 21:15，周一休）',
        price: '¥2,000 – ¥3,200 / 人',
        description: '逛完二奢步行几分钟到古韵石板路法善寺横丁！连续多年米其林必比登推荐，招牌「味乃家ミックス（海鲜猪肉混合大阪烧）」与葱烧现场铁板现煎，松软焦香！',
        crowd: {
          level: 'high',
          waitNote: '18:30–20:00 高峰排 35–60 分钟；20:15 后缩至约 15–25 分钟',
          bestTime: '刚好 20:15 逛完二奢过来错开第一波晚餐高峰！',
          reservation: '不可预约（现场排队）',
          slots: [
            { t: '12:00', v: 4 }, { t: '14:30', v: 2 }, { t: '17:30', v: 3 },
            { t: '19:00', v: 4 }, { t: '20:30', v: 3 }, { t: '21:30', v: 1 }
          ]
        },
        highlights: ['米其林必比登大阪烧', '法善寺横丁石板夜景'],
        tips: '吃完直接从难波坐地铁四桥线 3 站直达肥后桥酒店门口！'
      },
      {
        id: 'd7-hokkyokusei',
        name: '北极星 心斋桥本店（日本元祖蛋包饭 · 古宅庭园）',
        jpName: '北極星 心斎橋本店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '20:00 晚餐推荐②（就在二奢区旁）',
        lat: 34.6716,
        lng: 135.4991,
        address: '大阪市中央区西心斋桥 2-7-27（心斋桥步行4分）',
        hours: '11:30 – 21:30（L.O. 21:00）',
        price: '¥1,300 – ¥2,000 / 人',
        description: '大正11年创立的「日本蛋包饭发源店」！走进昭和风数寄屋造纯日式榻榻米老宅俯瞰庭园，吃一口滑嫩蛋皮包裹番茄鸡肉炒饭+炸虾，氛围极佳。',
        crowd: {
          level: 'medium',
          waitNote: '18:30–19:30 约排 20–30 分钟，20:00 后约等 5–15 分钟',
          bestTime: '20:00 二奢关门后走过来基本很快入座',
          reservation: '现场候位（座位多翻台快）',
          slots: [
            { t: '12:00', v: 3 }, { t: '14:30', v: 1 }, { t: '17:30', v: 2 },
            { t: '19:00', v: 3 }, { t: '20:15', v: 2 }, { t: '21:15', v: 1 }
          ]
        },
        highlights: ['蛋包饭发源百年古宅', '距心斋桥二奢区步行4分钟'],
        tips: '离四桥线四桥站也只有 4 分钟，吃完 2 站秒回肥后桥！'
      },
      {
        id: 'd7-itto-yakiniku',
        name: '板前焼肉 一斗 心斋桥东店（肉铺直营A5黑毛和牛）',
        jpName: '板前焼肉 一斗 心斎橋東店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '20:15 晚餐推荐③（大口吃肉）',
        lat: 34.6742,
        lng: 135.5048,
        address: '大阪市中央区东心斋桥 1-7-21（心斋桥步行5分）',
        hours: '17:00 – 23:00（营业至深夜！）',
        price: '¥5,500 – ¥8,500 / 人',
        description: '大阪口碑超稳的精肉店直营和牛烧肉！橱窗现切黑毛和牛稀少部位（特选牛舌、横膈膜、沙朗），营业到 23 点完全不赶。',
        crowd: {
          level: 'medium',
          waitNote: '周三晚 19:00–20:30 热门席位易满，20:30 后较宽松',
          bestTime: '建议提前网上订 20:15 座位，逛完二奢直接开烤',
          reservation: '支持 Tabelog / 官网提前预约',
          slots: [
            { t: '12:00', v: 0 }, { t: '15:00', v: 0 }, { t: '17:30', v: 2 },
            { t: '19:15', v: 4 }, { t: '20:45', v: 2 }, { t: '22:00', v: 1 }
          ]
        },
        highlights: ['肉铺直营A5黑毛和牛', '营业至23:00不赶时间'],
        tips: '若预算想更轻盈，心斋桥旁「肥后桥站江户堀」也有许多免排队的本地上班族平价居酒屋和拉面店！'
      },
      {
        id: 'd7-higobashi-local',
        name: '肥后桥 / 江户堀本地美食街（酒店楼下免排队）',
        jpName: '肥後橋 江戸堀 グルメ',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '20:30 酒店旁轻松备选④',
        lat: 34.6914,
        lng: 135.4946,
        address: '大阪市西区江户堀1丁目（RIHGA Place 肥后桥步行2分钟！）',
        hours: '17:30 – 23:00',
        price: '¥1,500 – ¥3,500 / 人',
        description: '从下吕→宇治→大阪奔波一天如果累了，肥后桥/江户堀其实是大阪隐藏的美食宝藏区（如「鶏soba 座銀 肥后桥本店」鸡白汤拉面、精致小酒馆与关东煮），就在酒店楼下 2 分钟！',
        crowd: {
          level: 'low',
          waitNote: '江户堀多为本地白领区，20:30 后基本免等（座银拉面约排15分）',
          bestTime: '20:15 后下班族散场最舒适',
          reservation: '可直接进店',
          slots: [
            { t: '12:00', v: 3 }, { t: '15:00', v: 0 }, { t: '18:00', v: 3 },
            { t: '19:30', v: 3 }, { t: '21:00', v: 1 }, { t: '22:15', v: 1 }
          ]
        },
        highlights: ['酒店楼下步行2分钟', '推荐「鶏soba 座銀」浓厚鸡白汤拉面'],
        tips: '「鶏soba 座銀」的炸牛蒡鸡白汤拉面在大阪评价超高，且离 RIHGA Place 肥后桥走路只要 3 分钟！'
      }
    ]
  },

  // ===================== DAY 8 =====================
  {
    day: 8,
    date: '1/21',
    weekday: '周四',
    shortCity: '大阪↔有马温泉',
    title: '日本三大名泉收官 · 有马温泉日归',
    subtitle: '阪神版「太阁之汤套票」一次泡齐金泉/银泉/碳酸泉 + 汤本坂吃神户牛可乐饼与5秒生碳酸煎饼',
    weather: '晴 · 2°C ~ 9°C',
    weatherIcon: '♨️',
    color: '#9333ea',
    hotelKey: 'osaka',
    defaultRouteId: 'd8-hanshin-umeda',
    backupTransits: [
      {
        id: 'd8-taiko-shuttle',
        icon: '🚐',
        title: '有马温泉站 ↔ 太阁之汤 免费接驳小巴 & 步行',
        mode: '免费接驳巴士',
        badge: '1日29班',
        fare: '免费（车程2分钟）/ 步行上坡约7分钟',
        timetables: [
          { dir: '接驳车发车频率（10:00–21:00）', times: ['约每20分钟1班', '车程仅2分钟', '有马温泉站前候车'] }
        ],
        note: '有马温泉站到太阁之汤有一段上坡，搭免费接驳小巴最轻松；如果刚好差 15 分钟发车，也可以顺坡慢走 7 分钟直达。'
      },
      {
        id: 'd8-arima-bus-backup',
        icon: '🚌',
        title: '有马温泉 ⇄ 大阪梅田/神户三宫 路线与高速巴士备选',
        mode: '神户电铁 / 高速巴士',
        badge: '免换乘备选',
        fare: '神户电铁含套票内 / 阪急高速巴士回梅田 ¥1,400（60分）',
        timetables: [
          { dir: '【电铁主线】神户电铁（有马温泉 → 有马口 → 谷上）', times: ['白天每15分钟1班', '谷上同站台换地铁', '绝不走新开地'] },
          { dir: '【懒人备选】太阁桥巴士站 → 梅田/三宫直达巴士', times: ['往梅田约每30–60分1班', '往三宫(神姬/阪急)约每30分1班'] }
        ],
        note: '如果泡完温泉太放松懒得换乘三次电车，也可以从太阁桥站买一张直达梅田/三宫的巴士票一觉睡回市中心（注：阪急也有含高速巴士往返+太阁之汤的「大阪梅田巴士版套票」）。'
      }
    ],
    routes: [
      {
        id: 'd8-hanshin-umeda',
        label: '方案A · 阪神大阪梅田线（肥后桥出发最优！）',
        badge: '强烈推荐·比难波更近',
        badgeType: 'rec',
        recommended: true,
        mode: '地铁1站+阪神套票QR',
        duration: '单程约 70 分钟',
        costPerPerson: 3530,
        color: '#9333ea',
        summary: '专为 RIHGA Place 肥后桥优化！北上1站到西梅田走「阪神大阪梅田站」，同样完美适用阪神版「太阁之汤套票 ¥3,150/人」（含往返车资+太阁之汤入馆券）！',
        steps: [
          '09:00 肥后桥站乘四桥线1站至西梅田（¥190）→ 步行3分钟至「阪神大阪梅田站」刷 QR 电子票进站',
          '乘阪神直通特急至「神户三宫站」（31分钟）',
          '换乘神户市营地铁西神・山手/北神线至「谷上站」（10分钟）',
          '谷上站【同站台对面无缝换乘】神户电铁有马线至「有马口」→ 换支线1站至「有马温泉站」（切勿走新开地！）',
          '10:20–12:00 汤本坂老街吃神户牛可乐饼 & 生碳酸煎饼 → 12:15–15:45 太阁之汤泡齐金银泉',
          '16:00 原路返回，回程可直接坐到阪神难波或梅田，傍晚顺路心斋桥二奢补逛'
        ],
        waypoints: [
          [34.6922, 135.4959],
          [34.7007, 135.4972],
          [34.7180, 135.3800],
          [34.7150, 135.2800],
          [34.6940, 135.1955],
          [34.7595, 135.1715],
          [34.7985, 135.2225],
          [34.7995, 135.2465],
          [34.7978, 135.2512]
        ]
      },
      {
        id: 'd8-hanshin-namba',
        label: '方案B · 阪神大阪难波线（原计划线路）',
        badge: '备选·难波始发',
        badgeType: 'alt',
        recommended: false,
        mode: '地铁3站+阪神套票QR',
        duration: '单程约 85 分钟',
        costPerPerson: 3530,
        color: '#2563eb',
        summary: '按原计划从阪神大阪难波站出发，乘快速急行至神户三宫，同样使用阪神版「太阁之汤套票 ¥3,150/人」。回程到难波站正好直接进心斋桥逛街！',
        steps: [
          '肥后桥乘四桥线3站至难波（¥190）→ 步行至阪神大阪难波站刷 QR 票进站',
          '乘阪神难波线快速急行直达神户三宫（约42分钟）',
          '神户三宫 → 神户市营地铁至谷上 → 有马口 → 有马温泉站（切勿走新开地）',
          '小妙招：去程走梅田更快，回程可坐到难波直接逛心斋桥，一套阪神QR票都覆盖！'
        ],
        waypoints: [
          [34.6922, 135.4959],
          [34.6669, 135.4995],
          [34.6920, 135.4450],
          [34.7180, 135.3800],
          [34.6940, 135.1955],
          [34.7595, 135.1715],
          [34.7985, 135.2225],
          [34.7995, 135.2465],
          [34.7978, 135.2512]
        ]
      },
      {
        id: 'd8-highway-bus',
        label: '方案C · 梅田直达高速巴士（免换乘）',
        badge: '备选·懒人直达',
        badgeType: 'alt',
        recommended: false,
        mode: '高速巴士+单买入馆',
        duration: '单程约 60 分钟',
        costPerPerson: 5550,
        color: '#64748b',
        summary: '不想换乘三次电车的话，从梅田阪急三番街坐直达高速巴士一觉睡到有马温泉！但成本较高（往返巴士¥2,800 + 太阁之汤平日门票¥2,750）。',
        steps: [
          '梅田阪急三番街巴士总站乘阪急/JR高速巴士直达有马温泉（约60分钟，单程¥1,400，需提前预约）',
          '现场另购太阁之汤平日入馆券（¥2,750）'
        ],
        waypoints: [
          [34.6922, 135.4959],
          [34.7060, 135.4985],
          [34.7650, 135.4200],
          [34.8150, 135.3100],
          [34.7978, 135.2512]
        ]
      }
    ],
    stops: [
      {
        id: 'd8-sannomiya',
        name: '神户三宫站（核心换乘枢纽）',
        jpName: '阪神 神戸三宮駅 ↔ 神戸市営地下鉄 三宮駅',
        category: 'transit',
        status: 'recommended',
        timeSlot: '去程/回程换乘点',
        lat: 34.6940,
        lng: 135.1955,
        address: '兵库县神户市中央区',
        hours: '—',
        price: '含在套票内',
        description: '阪神电车抵达神户三宫后，跟随指示牌步行约5分钟换乘「神户市营地铁（往谷上方向）」。切记不要坐去新开地！',
        highlights: ['回程也可顺路在三宫逛街吃神户牛'],
        tips: '用「スルッとQRtto」电子票过闸机时，找贴有 QR 二维码扫描器的专用闸机通道。'
      },
      {
        id: 'd8-yumotozaka',
        name: '汤本坂老街（竹中肉店可乐饼 & 5秒生碳酸煎饼）',
        jpName: '竹中肉店 有馬温泉',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '10:30 – 11:30 边逛边吃',
        lat: 34.7975,
        lng: 135.2478,
        address: '神户市北区有马町 汤本坂（有马温泉站步行6分）',
        hours: '09:30 – 17:30（周四全员正常营业！）',
        price: '小吃约 ¥300 – ¥800 / 份',
        description: '石板坡道两旁木造老铺林立！必吃80年老铺「竹中肉店」现炸神户牛可乐饼&肉饼、体验「汤之花堂本铺」仅5秒赏味期的温热软糯「生碳酸煎饼」与「三ツ森本舗」温泉馒头！',
        crowd: {
          level: 'medium',
          waitNote: '周四上午 10:30 仅排 5–10 分钟；12:00–14:30 竹中肉店约排 15–25 分钟',
          bestTime: '10:30 刚到有马先逛汤本坂人最少！',
          reservation: '街边现炸/现烤小吃（无需预约）',
          slots: [
            { t: '10:00', v: 1 }, { t: '11:00', v: 2 }, { t: '12:30', v: 4 },
            { t: '14:00', v: 4 }, { t: '15:30', v: 2 }, { t: '17:00', v: 1 }
          ]
        },
        highlights: ['竹中肉店神户牛可乐饼', '5秒赏味期生碳酸煎饼', '周四无公休最友好'],
        tips: '有马很多店周二/周三公休，1/21 周四全员营业！日本讲究在店门口定点吃完再继续走。'
      },
      {
        id: 'd8-dosanjin',
        name: '土山人 有马店（米其林必比登 · 招牌酸橘荞麦面）',
        jpName: '土山人 有馬店',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '11:30 有马午餐推荐①',
        lat: 34.7966,
        lng: 135.2485,
        address: '神户市北区有马町1056（汤本坂步行2分）',
        hours: '11:00–15:00 / 17:00–20:00（周三休，周四营业！）',
        price: '¥1,500 – ¥2,400 / 人',
        description: '关西顶尖荞麦名店「土山人」有马分店！铺满翠绿薄切酸橘片的「すだち蕎麦（酸橘荞麦面）」与热腾腾鸭肉南蛮荞麦（鴨汁そば）清爽绝美，泡汤前吃轻盈不撑胃！',
        crowd: {
          level: 'high',
          waitNote: '周四午市 12:00–13:30 约等 25–40 分钟（可留电话先逛街）',
          bestTime: '11:00 开门第一轮或先在门口登记簿写名字再逛 20 分钟汤本坂！',
          reservation: '午市不可预约（门口手写登记簿）',
          slots: [
            { t: '11:00', v: 2 }, { t: '12:15', v: 4 }, { t: '13:30', v: 3 },
            { t: '15:30', v: 0 }, { t: '17:30', v: 2 }, { t: '19:00', v: 3 }
          ]
        },
        highlights: ['米其林必比登荞麦名店', '招牌酸橘荞麦/热鸭肉荞麦', '周四正常营业'],
        tips: '写好名字后去旁边买个神户牛可乐饼和生碳酸煎饼回来刚好叫号！'
      },
      {
        id: 'd8-kutsurogiya',
        name: 'あり釜めし くつろぎ家（有马超人气古民家釜饭）',
        jpName: 'あり釜めし くつろぎ家 有馬温泉',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '11:00 有马午餐推荐②（需抢早！）',
        lat: 34.7972,
        lng: 135.2468,
        address: '神户市北区有马町839-2（金之汤附近步行2分）',
        hours: '11:00 – 售完 / 17:00 – 19:00（周二/三休，周四营业！）',
        price: '¥1,800 – ¥2,800 / 人',
        description: '有马第一排队网红古民家釜饭！用有马本地山泉与高汤现焖鲷鱼、星鳗、蟹肉或山菜釜饭，一锅三吃（原味→拌调料→高汤茶泡饭），热气腾腾暖心暖胃。',
        crowd: {
          level: 'high',
          waitNote: '不拼桌+现焖翻台慢，11:30 后常排 45–90 分钟！',
          bestTime: '想吃务必 10:35–10:45 就在门口排队坐 11:00 首轮！',
          reservation: '完全不可预约（现场排队）',
          slots: [
            { t: '10:45', v: 3 }, { t: '11:30', v: 4 }, { t: '13:00', v: 4 },
            { t: '14:30', v: 3 }, { t: '17:30', v: 3 }, { t: '19:30', v: 0 }
          ]
        },
        highlights: ['有马头牌古民家釜饭', '周四正常营业（避开周二/三休）'],
        tips: '如果 11:30 才来看到长龙，直接去「土山人」或太阁之汤馆内餐厅吃，免得耽误泡汤！'
      },
      {
        id: 'd8-stagione',
        name: 'Arima Gelateria Stagione（日本冠军手工意式冰淇淋）',
        jpName: 'Arima Gelateria Stagione 有馬温泉',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '11:45 / 15:45 泡汤前后甜品',
        lat: 34.7963,
        lng: 135.2471,
        address: '神户市北区有马町1163（汤本坂旁）',
        hours: '10:00 – 17:00（周二/三休，周四营业！）',
        price: '¥550 – ¥750 / 份',
        description: '荣获日本 Gelato 世界大赛冠军的宝藏小店！用神户六甲山牧场鲜奶现做「六甲鲜奶」「有马苹果酒」「开心果」与冬季限定焦糖/草莓口味，泡完热汤吃一口冰火两重天！',
        crowd: {
          level: 'low',
          waitNote: '周四外带排队很快，约 3–10 分钟',
          bestTime: '上午 11:00 或下午 15:45 泡完汤回车站顺路吃',
          reservation: '无需预约',
          slots: [
            { t: '10:30', v: 1 }, { t: '12:30', v: 3 }, { t: '14:00', v: 3 },
            { t: '15:30', v: 2 }, { t: '16:30', v: 1 }, { t: '18:00', v: 0 }
          ]
        },
        highlights: ['日本冠军Gelato名店', '六甲山牧场鲜奶现制'],
        tips: '二楼还有温暖的木质小茶座可以歇脚！'
      },
      {
        id: 'd8-taikonoyu',
        name: '有马温泉 · 太阁之汤（金泉+银泉+碳酸泉）',
        jpName: '有馬温泉 太閤の湯',
        category: 'onsen',
        status: 'recommended',
        defaultSelected: true,
        transitIds: ['d8-taiko-shuttle', 'd8-arima-bus-backup'],
        timeSlot: '12:15 – 15:45 泡汤+休整',
        lat: 34.797813,
        lng: 135.251156,
        address: '兵库县神户市北区有马町池之尻292-2（有马温泉站免费接驳车2分）',
        hours: '10:00 – 22:00（1/21周四正常营业）',
        price: '入馆已含在 ¥3,150 套票内',
        description: '集齐日本三大名泉收官站！馆内拥有26种浴池与岩盘浴，一次泡齐富含铁盐的赤褐色「金泉」、无色透明「银泉」与人工碳酸泉。馆内自带餐厅也能随时补充简餐，还可加购双人私汤岩盘浴「ひょうたん夢蒸楽」（¥2,420/2人·50分）。',
        highlights: ['一次泡齐金泉/银泉/碳酸泉', '可加购2人私汤岩盘浴', '提供馆内衣与毛巾免自备'],
        tips: '金泉含铁易染色，勿把浅色毛巾或贴身衣物浸入池中；16:00前坐接驳车回有马温泉站刚好错峰回大阪！'
      },
      {
        id: 'd8-shinsaibashi-round2',
        name: '心斋桥二奢补逛（南船场 / 美国村中古）',
        jpName: '心斎橋・南船場 夕方ショッピング',
        category: 'shopping',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '17:30 – 20:00 补逛',
        lat: 34.6748,
        lng: 135.4998,
        address: '心斋桥筋〜南船场一带',
        hours: '二奢至 20:00',
        price: '按需',
        description: '从有马返回刚好17:30，回程坐阪神至大阪难波站直出逛心斋桥/南船场，把昨天没来得及看的小众中古店（如 Amore / Qoo / Rinkan）补齐。',
        highlights: ['回程坐到难波站最顺', '南船场潮牌与小众中古聚集'],
        tips: '逛完 20:00 正好在道顿堀/难波吃大阪地道晚餐！'
      },
      {
        id: 'd8-imai-udon',
        name: '道顿堀 今井 本店（百年关西昆布高汤豆皮乌冬）',
        jpName: '道頓堀 今井 本店',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '19:45 晚餐推荐①（泡汤后绝配！）',
        lat: 34.6686,
        lng: 135.5029,
        address: '大阪市中央区道顿堀 1-7-22（心斋桥步行5分）',
        hours: '11:30 – 21:00（L.O. 20:30，周三休，周四正常营业！）',
        price: '¥1,200 – ¥2,400 / 人',
        description: '泡完有马温泉回来喝一口清澈鲜甜的关西昆布柴鱼高汤，简直太治愈！招牌「きつねうどん（甜煮油豆腐乌冬）」与锅烧乌冬+亲子丼是大阪人心中永远的白月光。',
        crowd: {
          level: 'medium',
          waitNote: '楼层多座位足，周四晚约排 10–20 分钟',
          bestTime: '19:30–20:15 翻台极快（注意 20:30 截单！）',
          reservation: '现场候位（无需预约）',
          slots: [
            { t: '12:00', v: 3 }, { t: '14:30', v: 2 }, { t: '17:30', v: 2 },
            { t: '19:00', v: 3 }, { t: '20:15', v: 2 }, { t: '21:15', v: 0 }
          ]
        },
        highlights: ['百年关西高汤天花板', '泡完温泉暖胃轻盈', '周四正常营业'],
        tips: '注意 L.O. 是 20:30，最晚 20:00 进店点单！'
      },
      {
        id: 'd8-daruma',
        name: '串かつ だるま 法善寺/道顿堀店（大阪元祖串炸）',
        jpName: '元祖串かつ だるま 道頓堀店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '20:15 晚餐推荐②（热血串炸配啤酒）',
        lat: 34.6689,
        lng: 135.5015,
        address: '大阪市中央区道顿堀 1-6-4（法善寺店在旁边更少人！）',
        hours: '11:00 – 22:30（L.O. 22:00）',
        price: '¥2,200 – ¥3,500 / 人',
        description: '大阪代表性平民美食！细面包糠炸得酥脆不油的牛肉串、年糕、芦笋、鹌鹑蛋与虾，配冰生啤和无限续脆卷心菜，热闹痛快！',
        crowd: {
          level: 'high',
          waitNote: '道顿堀店 19:00–21:00 排 25–45 分钟；转角「法善寺店」常少排一半！',
          bestTime: '20:30 后或直接走 2 分钟去法善寺分店',
          reservation: '不可预约（法善寺店更宽松）',
          slots: [
            { t: '12:00', v: 3 }, { t: '15:00', v: 2 }, { t: '18:00', v: 4 },
            { t: '19:30', v: 4 }, { t: '21:00', v: 3 }, { t: '22:00', v: 1 }
          ]
        },
        highlights: ['营业至22:30不赶时间', '大阪必吃招牌串炸'],
        tips: '道顿堀店门口有生气大叔巨型招牌拍照，但吃饭建议优先选 100 米外的法善寺店少排队！'
      }
    ]
  },

  // ===================== DAY 9 =====================
  {
    day: 9,
    date: '1/22',
    weekday: '周五',
    shortCity: '心斋桥→西园寺广场→KIX',
    title: '心斋桥二奢扫货 · 大阪站「西园寺广场」· 晚班机返程',
    subtitle: '21:00+ 航班时间充裕！11:00 心斋桥终极补货 → 15:00 大阪站西园寺广场圣地巡礼 → 17:20 赴关西机场',
    weather: '晴 · 3°C ~ 10°C',
    weatherIcon: '🛍️',
    color: '#7b4b94',
    hotelKey: 'osaka',
    defaultRouteId: 'd9-haruka-bus',
    routes: [
      {
        id: 'd9-haruka-bus',
        label: '方案A · 心斋桥 → 西园寺广场 → JR Haruka/梅田利木津大巴',
        badge: '推荐·最顺晚班机',
        badgeType: 'rec',
        recommended: true,
        mode: '地铁+JR特急/机场大巴',
        duration: '赴机场约 47–55 分钟',
        costPerPerson: 2180,
        color: '#0284c7',
        summary: '专为「肥后桥酒店 + 打卡大阪站西园寺广场 + 21:00+ 晚班机」定制的最顺动线！行李免费寄在肥后桥酒店，下午逛完西园寺广场直接走梅田/大阪站直达关西机场，免走回头路！',
        steps: [
          '10:30 RIHGA Place 肥后桥退房（11:00前），免费把大件行李寄存在酒店前台',
          '11:00–14:30 乘四桥线2站至心斋桥/南船场五大二奢终极扫货、退税 + 午餐',
          '15:00–16:45 乘四桥线回肥后桥取战利品寄存或直接北上至西梅田 → 步行至 JR 大阪站打卡「西园寺广场（LUCUA 3F）」+ 梅田大丸/LUCUA买551蓬莱/芝士蛋糕伴手礼',
          '17:00 肥后桥酒店取行李装箱（距大阪站仅1站地铁或打车3分钟！）',
          '17:20 从 JR 大阪站（うめきた地下月台）乘关空特急 Haruka（47分直达KIX，外籍优惠票约¥2,200–2,400）或梅田利木津大巴（55分直达T1，¥1,800）',
          '约 18:25 抵达关西国际机场（KIX），从容值机、退税、逛免税店，衔接 21:00+ 航班！'
        ],
        waypoints: [
          [34.6922, 135.4959],
          [34.6733, 135.5010],
          [34.6922, 135.4959],
          [34.7027, 135.4959],
          [34.6400, 135.4300],
          [34.5000, 135.3850],
          [34.4347, 135.2441]
        ]
      },
      {
        id: 'd9-nankai',
        label: '方案B · 心斋桥 → 西园寺广场 → 难波乘南海电铁',
        badge: '备选·省钱南海线',
        badgeType: 'alt',
        recommended: false,
        mode: '地铁+南海电铁直达KIX',
        duration: '难波→KIX 45分（Rapi:t 34分）',
        costPerPerson: 1540,
        color: '#7b4b94',
        summary: '原计划南海电铁线：若早上退房后将行李存在难波站储物柜，或想坐造型酷炫的南海电铁「特急 Rapi:t（¥1,490）」/ 空港急行（¥970）直达关西机场，选此方案最省钱！',
        steps: [
          '10:15 RIHGA Place 肥后桥退房 → 乘四桥线至难波站寄存大件行李（或先免费寄在酒店）',
          '11:00–14:30 心斋桥二奢五大名店终极补货+退税 + 午餐',
          '15:00–16:30 地铁赴 JR 大阪站打卡「西园寺广场（LUCUA 3F 俯瞰站台通路）」',
          '16:45 乘地铁回难波站取行李 → 17:30 南海难波站乘空港急行（45分，¥970）或特急 Rapi:t（34分，¥1,490）',
          '约 18:15 抵达关西机场，从容衔接 21:00+ 航班'
        ],
        waypoints: [
          [34.6922, 135.4959],
          [34.6733, 135.5010],
          [34.7027, 135.4959],
          [34.6645, 135.5018],
          [34.5730, 135.4680],
          [34.4600, 135.3750],
          [34.4120, 135.3150],
          [34.4347, 135.2441]
        ]
      }
    ],
    stops: [
      {
        id: 'd9-komehyo',
        name: 'KOMEHYO 心斋桥店（日本最大二奢连锁）',
        jpName: 'コメ兵 心斎橋店',
        category: 'shopping',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '11:00 第1站',
        lat: 34.6736,
        lng: 135.5012,
        address: '大阪市中央区心斋桥筋 1-5-31 La Scene Bldg. 1F–3F',
        hours: '11:00 – 20:00',
        price: '支持现场免税 10%',
        description: '日本规模最大、鉴定体系最严苛的上市二奢龙头！1–3层涵盖包袋、名表与珠宝，成色分级透明、货量极全，适合作为心斋桥扫货第一站定基准价。',
        highlights: ['全品类货量最稳', '大丸百货旁黄金位置', '有中文导购'],
        tips: '记得带护照原件；退税商品若含消耗品会封袋，包表类可直接随身或装箱。'
      },
      {
        id: 'd9-allu',
        name: 'ALLU 心斋桥店 & Annex（高颜值中古选品）',
        jpName: 'ALLU 心斎橋店 / Annex',
        category: 'shopping',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '11:45 第2站',
        lat: 34.6719,
        lng: 135.5011,
        address: '大阪市中央区心斋桥筋 2-1-19（Annex在 1-2-14）',
        hours: '11:00 – 20:00',
        price: '支持现场免税',
        description: '审美极佳的精品中古店，Hermès、Chanel、LV 与小众复古饰品选品品味在线，陈列像精品买手店，非常容易淘到成色极好的稀有款！',
        highlights: ['Hermès & Chanel 选品极佳', '距 KOMEHYO 步行2分钟'],
        tips: '主店与 Annex 都在心斋桥筋上，顺路全看一遍不费脚。'
      },
      {
        id: 'd9-watchnian',
        name: 'WATCHNIAN 心斋桥店（名表 & 顶奢包）',
        jpName: 'ウォッチニアン 心斎橋店',
        category: 'shopping',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '12:30 第3站',
        lat: 34.6733,
        lng: 135.5015,
        address: '大阪市中央区心斋桥筋 1-5-18 Fujii Bldg. 1F',
        hours: '11:00 – 20:00',
        price: '支持现场免税',
        description: '腕表爱好者天堂！Rolex、Omega、Cartier 等二手名表库存极深、价格有竞争力，同街亦有包袋专门分店。',
        highlights: ['名表专精高口碑', '步行1分钟串联大黑屋'],
        tips: '买表可仔细核对保卡年份、表带节数与走时质保。'
      },
      {
        id: 'd9-brandoff-daikokuya',
        name: 'BRAND OFF & 大黑屋 心斋桥大丸前店',
        jpName: 'ブランドオフ 1-4-12 / 大黒屋 1-5-27',
        category: 'shopping',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '13:10 第4站',
        lat: 34.6739,
        lng: 135.5008,
        address: '心斋桥筋 1-4-12 B1F（Brand Off）/ 1-5-27（大黑屋）',
        hours: '11:00 – 20:00',
        price: '支持现场免税',
        description: '两家老牌中古巨头与 KOMEHYO 几乎门对门！大黑屋常有价格惊喜款，Brand Off 的爱马仕与经典包袋陈列丰富，最后货比三家直接敲定！',
        highlights: ['五大二奢全在300米半径内', '最后比价闭眼冲'],
        tips: '五大名店全部集中在心斋桥大丸百货周边300米内，效率极高！'
      },
      {
        id: 'd9-harijyu',
        name: 'はり重 道顿堀本店 / グリル（百年黑毛和牛寿喜烧 & 洋食）',
        jpName: 'はり重 道頓堀本店',
        category: 'food',
        status: 'recommended',
        defaultSelected: true,
        timeSlot: '13:30 扫货后收官午餐①',
        lat: 34.6685,
        lng: 135.5005,
        address: '大阪市中央区道顿堀 1-9-17（心斋桥二奢区步行5分）',
        hours: '11:30 – 21:00（周二休，周五正常营业！）',
        price: '洋食グリル ¥2,500–4,500 / 寿喜烧 ¥9,000+',
        description: '大正8年创业的大阪传奇百年黑毛和牛老铺！想吃正统关西风和牛寿喜烧上 2F 日本料理部；想高性价比又超满足，1F「はり重グリル」的招牌和牛牛肉烩饭/炸菲力牛排三明治/咖喱饭简直绝了！',
        crowd: {
          level: 'medium',
          waitNote: '周五 12:00–13:15 略等 15–25 分钟；13:30 扫货完来刚好错峰！',
          bestTime: '13:30–14:30 午市错峰几乎免等',
          reservation: '寿喜烧建议预约 / 1F 洋食可直接入座',
          slots: [
            { t: '11:30', v: 2 }, { t: '12:30', v: 4 }, { t: '13:45', v: 2 },
            { t: '15:30', v: 1 }, { t: '18:30', v: 4 }, { t: '20:00', v: 2 }
          ]
        },
        highlights: ['百年大阪黑毛和牛老铺', '1F洋食炸牛排三明治神级美味', '13:30完美错峰'],
        tips: '心斋桥五大二奢 11:00 开逛，13:30 拎着战利品来吃一顿体面的收官午餐，再北上去西园寺广场！'
      },
      {
        id: 'd9-meijiken',
        name: '明治轩 心斋桥本店（百年洋食蛋包饭 + 炸牛串）',
        jpName: '明治軒 心斎橋本店',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '13:15 心斋桥午餐②（就在商店街内）',
        lat: 34.6725,
        lng: 135.5014,
        address: '大阪市中央区心斋桥筋 1-5-32（就在 KOMEHYO 旁边！）',
        hours: '11:00 – 20:00（周三休，周五营业！）',
        price: '¥1,300 – ¥1,900 / 人',
        description: '昭和元年创业的心斋桥地标洋食屋！位置就在 KOMEHYO 和大黑屋隔壁，招牌「オムライス＆串カツセット（秘制酱蛋包饭+现炸嫩牛串）」快捷又怀旧。',
        crowd: {
          level: 'medium',
          waitNote: '12:00–13:00 约排 15–20 分钟，13:30 后翻台快几乎免等',
          bestTime: '11:15 或 13:30 以后最顺',
          reservation: '不可预约（翻台快）',
          slots: [
            { t: '11:15', v: 2 }, { t: '12:30', v: 3 }, { t: '13:45', v: 2 },
            { t: '15:30', v: 1 }, { t: '18:00', v: 3 }, { t: '19:30', v: 1 }
          ]
        },
        highlights: ['紧邻 KOMEHYO 步行10秒', '蛋包饭+炸牛串经典套餐'],
        tips: '如果扫货花时间较久想快速解决午饭，选这家零绕路！'
      },
      {
        id: 'd9-saionji-plaza',
        name: 'JR大阪站「西园寺广场」（西園寺広場 · LUCUA 3F）',
        jpName: 'JR大阪駅 3F連絡橋コンコース・LUCUA外側通路（通称：西園寺広場）',
        category: 'sight',
        status: 'confirmed',
        timeSlot: '15:00 – 16:30 [已定·西园寺圣地]',
        lat: 34.7027,
        lng: 135.4959,
        address: 'JR大阪站 3F 大屋顶下 · LUCUA / LUCUA 1100 外侧俯瞰列车月台通路',
        hours: '全天开放（LUCUA 商场 10:30 – 20:30）',
        price: '免费',
        description: '【已定·西园寺圣地巡礼收官！】铁道系 YouTuber 西园寺无数企划开场/结尾的经典机位！注意它既不是 5F 时空广场，也不是北侧地面梅北广场，而是 JR 大阪站 3F 沿 LUCUA 外侧、正下方能俯瞰电车进站月台的安静挑空通道，用这里为「超過酷 8泊9日三名泉踏破の旅」画上完美句点！',
        highlights: ['西园寺视频经典开场机位', '俯瞰JR大阪站列车月台', '顺逛LUCUA与梅田伴手礼'],
        tips: '怎么走最准：到 JR 大阪站 2F「連絡橋出口」出站后立刻右转 → 直行至案内所前再右转 → 进入 LUCUA 3F 外侧沿站台上空的通路即达！（旁边 5F 时空广场金/银时钟也可顺便一眼打卡）'
      },
      {
        id: 'd9-lucua-barchika',
        name: 'LUCUA B2F バルチカ美食街（赤白法式关东煮 / 551蓬莱）',
        jpName: 'ルクア大阪 バルチカ 紅白 コウハク',
        category: 'food',
        status: 'recommended',
        defaultSelected: false,
        timeSlot: '15:45 西园寺广场楼下早晚餐/外带',
        lat: 34.7031,
        lng: 135.4954,
        address: 'JR大阪站 LUCUA B2F（就在西园寺广场正下方楼层！）',
        hours: '11:00 – 23:00',
        price: '¥1,500 – ¥3,000 / 人',
        description: '打卡完 3F 西园寺广场直接坐电梯下到 LUCUA B2F「バルチカ」！大阪排队神话「フレンチおでん 赤白（法式白酱牛肝菌萝卜关东煮）」、神户牛/海鲜立吞寿司一应俱全，大丸梅田 B1F 还能顺手买 551 蓬莱肉包与 Rikuro 老爷爷芝士蛋糕！',
        crowd: {
          level: 'medium',
          waitNote: '赤白 17:30 后常排 45–60 分钟！但**15:30–16:30 下午错峰仅排 10–20 分钟**！',
          bestTime: '15:30–16:30 逛完西园寺广场直接下楼，完美避开周五晚高峰！',
          reservation: '不可预约（现场排队）',
          slots: [
            { t: '11:30', v: 3 }, { t: '13:00', v: 4 }, { t: '15:45', v: 2 },
            { t: '17:30', v: 4 }, { t: '19:30', v: 4 }, { t: '21:30', v: 2 }
          ]
        },
        highlights: ['就在西园寺广场楼下', '招牌法式牛肝菌萝卜关东煮', '15:45绝佳错峰时段'],
        tips: '吃完早晚餐再去肥后桥拿行李坐 Haruka，到关西机场完全不用吃贵价机场餐！'
      },
      {
        id: 'd9-kix',
        name: '关西国际机场（KIX）· 21:00+ 航班返程',
        jpName: '関西国際空港（KIX）',
        category: 'transit',
        status: 'confirmed',
        timeSlot: '约 18:30 抵达 · 21:00+ 起飞',
        lat: 34.4347,
        lng: 135.2441,
        address: '大阪府泉佐野市泉州空港北1',
        hours: '24小时',
        price: '—',
        description: '21:00+ 晚班机非常从容！建议 18:20–18:40 抵达关西机场办理值机、托运、海关免税核验与安检，机场内还可悠闲吃顿晚餐、补买白色恋人/Royce生巧/清酒，圆满结束【超過酷】8泊9日日本三名泉踏破之旅！',
        highlights: ['21:00+ 晚班机时间充裕', '提前2.5小时到机场不慌张'],
        tips: '记得收好中国租用的移动 Wi-Fi 设备（回国后归还），免税大件包表注意随身/托运海关规定！'
      }
    ]
  }
];
