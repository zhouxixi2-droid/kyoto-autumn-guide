const SHOPPING_CATALOG=[
  {
    "id": "bal",
    "name": "京都BAL",
    "zone": "四条·河原町",
    "kind": "购物",
    "hours": "11:00–20:00",
    "closed": "无（元旦除外）",
    "closedDays": [],
    "days": [
      1,
      5,
      6
    ],
    "priority": 1,
    "note": "百货与生活方式，留60–90分钟；比19点关门的路面店晚逛。",
    "source": "https://www.bal-bldg.com/kyoto/access/",
    "verification": "官网营业信息已核",
    "query": "京都BAL 京都"
  },
  {
    "id": "human1928",
    "name": "HUMAN MADE 1928",
    "zone": "四条·河原町",
    "kind": "购物",
    "hours": "11:00–19:00",
    "closed": "未列固定休息日",
    "closedDays": [],
    "days": [
      1,
      5,
      6
    ],
    "priority": 1,
    "note": "三条御幸町・1928ビル，先于BAL，留30–45分钟；发售日可能排队。",
    "source": "https://www.humanmade.jp/en/dealers.html",
    "verification": "官网营业信息已核",
    "query": "HUMAN MADE 1928 京都"
  },
  {
    "id": "lelabomachiya",
    "name": "Le Labo 京都町家＋Cafe",
    "zone": "四条·河原町",
    "kind": "购物",
    "hours": "10:00–19:00",
    "closed": "未列固定休息日",
    "closedDays": [],
    "days": [
      1,
      5,
      6
    ],
    "priority": 1,
    "note": "木屋町下樵木町206；不是新风馆店。试香与中庭，咖啡排队长可只逛店。",
    "source": "https://www.lelabofragrances.jp/pages/lelabo-kyoto-machiya",
    "verification": "官网营业信息已核",
    "query": "Le Labo 京都町家＋Cafe 京都"
  },
  {
    "id": "shinpuhkan",
    "name": "新风馆 ShinPuhKan",
    "zone": "三条·烏丸御池",
    "kind": "购物",
    "hours": "商店11:00–20:00；餐饮各店不同",
    "closed": "各店不同",
    "closedDays": [],
    "days": [
      2,
      5,
      6
    ],
    "priority": 1,
    "note": "TRAVELER'S FACTORY在馆内1F，Stumptown与Tasuki可择一休息。",
    "source": "https://shinpuhkan.jp/access/",
    "verification": "官网营业信息已核",
    "query": "新风馆 ShinPuhKan 京都"
  },
  {
    "id": "lisn",
    "name": "LISN 京都",
    "zone": "四条·烏丸",
    "kind": "购物",
    "hours": "11:00–19:00",
    "closed": "不定休",
    "closedDays": [],
    "days": [
      2,
      5,
      6
    ],
    "priority": 1,
    "note": "COCON烏丸，和ACTUS同楼连逛，留20–30分钟。",
    "source": "https://www.lisn.co.jp/",
    "verification": "官网营业信息已核",
    "query": "LISN 京都 京都"
  },
  {
    "id": "actus",
    "name": "ACTUS 京都／NODERIUM",
    "zone": "四条·烏丸",
    "kind": "购物",
    "hours": "11:00–19:00",
    "closed": "当期公告",
    "closedDays": [],
    "days": [
      2,
      5,
      6
    ],
    "priority": 1,
    "note": "COCON烏丸1F、2F，家具、生活杂货与植物，留40–60分钟。",
    "source": "https://online.actus-interior.com/shop/kyoto/",
    "verification": "官网营业信息已核",
    "query": "ACTUS 京都／NODERIUM 京都"
  },
  {
    "id": "beamsgion",
    "name": "BEAMS JAPAN GION",
    "zone": "祇园·东山",
    "kind": "购物",
    "hours": "10:00–20:00",
    "closed": "不定休",
    "closedDays": [],
    "days": [
      1,
      2,
      5
    ],
    "priority": 1,
    "note": "祇园町南侧551，汉字博物馆1F，和四条大桥一线串联。",
    "source": "https://www.beams.co.jp/shop/jgo/",
    "verification": "官网营业信息已核",
    "query": "BEAMS JAPAN GION 京都"
  },
  {
    "id": "shugakuin",
    "name": "修学院站",
    "zone": "一乘寺·高野川",
    "kind": "交通",
    "hours": "依列车时刻",
    "closed": "无",
    "closedDays": [],
    "days": [
      6
    ],
    "priority": 3,
    "note": "叡山电铁起点候选；已有洛北预约，勿另设强制打卡。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "修学院站 京都"
  },
  {
    "id": "matsugasaki",
    "name": "松ヶ崎站",
    "zone": "一乘寺·高野川",
    "kind": "交通",
    "hours": "依列车时刻",
    "closed": "无",
    "closedDays": [],
    "days": [
      6
    ],
    "priority": 3,
    "note": "乌丸线起点候选；与修学院二选一，无须两个都走。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "松ヶ崎站 京都"
  },
  {
    "id": "takanoriver",
    "name": "松ヶ崎桥 → 高野川堤岸 → 马桥",
    "zone": "一乘寺·高野川",
    "kind": "散步",
    "hours": "公共步道，建议白天",
    "closed": "无",
    "closedDays": [],
    "days": [
      6
    ],
    "priority": 3,
    "note": "留30–45分钟；仅作午间替换，13:00左右需开始前往八濑，不挤占14:20瑠璃光院预约。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "松ヶ崎桥 → 高野川堤岸 → 马桥 京都"
  },
  {
    "id": "keiokairai",
    "name": "keiokairai building",
    "zone": "一乘寺·高野川",
    "kind": "购物",
    "hours": "14:00–20:00，19:00最晚入店",
    "closed": "周二",
    "closedDays": [
      2
    ],
    "days": [
      6
    ],
    "priority": 2,
    "note": "艺术、古着、黑胶；14:00开门，12/4午餐窗口赶不上，另择时间，不挤占瑠璃光院预约。",
    "source": "https://keiokairai.co/index.html",
    "verification": "官网营业信息已核",
    "query": "keiokairai building 京都"
  },
  {
    "id": "keibunsha",
    "name": "惠文社 一乘寺店",
    "zone": "一乘寺·高野川",
    "kind": "书店",
    "hours": "11:00–19:00",
    "closed": "元旦外无固定休息",
    "closedDays": [],
    "days": [
      6
    ],
    "priority": 2,
    "note": "独立选书、文具与小型展览，建议留35–50分钟。",
    "source": "https://www.keibunsha-store.com/",
    "verification": "官网营业信息已核",
    "query": "惠文社 一乘寺店 京都"
  },
  {
    "id": "montique",
    "name": "montique",
    "zone": "一乘寺·高野川",
    "kind": "购物",
    "hours": "11:00–18:00",
    "closed": "周三、周四及不定休",
    "closedDays": [
      3,
      4
    ],
    "days": [
      6
    ],
    "priority": 3,
    "note": "12/3周四按官网休店；保留清单，想去需另选其他日期专程。",
    "source": "https://pour-montique.com/?mode=f4&tid=2",
    "verification": "官网营业信息已核",
    "query": "montique 京都"
  },
  {
    "id": "tsubame",
    "name": "つばめ Tsubame",
    "zone": "一乘寺·高野川",
    "kind": "餐饮",
    "hours": "11:30–20:30（可能提早结束）",
    "closed": "原表：周日，需复核",
    "closedDays": [
      0
    ],
    "days": [
      6
    ],
    "priority": 2,
    "note": "一乘寺午餐候选；当前第三方休息日有冲突，出门前看店方公告。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "つばめ Tsubame 京都"
  },
  {
    "id": "pannochi",
    "name": "ぱんのちはれ Pan nochi Hare",
    "zone": "一乘寺·高野川",
    "kind": "餐饮",
    "hours": "10:00–19:00",
    "closed": "周三，以当期公告为准",
    "closedDays": [
      3
    ],
    "days": [
      6
    ],
    "priority": 3,
    "note": "吐司、野菜面包和坚果包，适合外带；不保证傍晚仍有货。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "ぱんのちはれ Pan nochi Hare 京都"
  },
  {
    "id": "mayaruka",
    "name": "Mayaruka マヤルカ古书店",
    "zone": "一乘寺·高野川",
    "kind": "书店",
    "hours": "11:00–18:00",
    "closed": "周二",
    "closedDays": [
      2
    ],
    "days": [
      6
    ],
    "priority": 2,
    "note": "一乘寺大原田町23-12；古书、文学、民艺与版画。",
    "source": "https://mayaruka.com/",
    "verification": "官网营业信息已核",
    "query": "Mayaruka マヤルカ古书店 京都"
  },
  {
    "id": "bookapartment",
    "name": "一乗寺BOOK APARTMENT",
    "zone": "一乘寺·高野川",
    "kind": "书店",
    "hours": "13:00–20:00，周五至21:00",
    "closed": "周一、周二",
    "closedDays": [
      1,
      2
    ],
    "days": [
      6
    ],
    "priority": 3,
    "note": "共享格子书架；列入一乘寺书店支线。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "一乗寺BOOK APARTMENT 京都"
  },
  {
    "id": "bastet",
    "name": "Bastet Coffee",
    "zone": "一乘寺·高野川",
    "kind": "咖啡",
    "hours": "原表：周三四8–19；周五六8–21:30；周日7:30–19；周二13–19",
    "closed": "周一",
    "closedDays": [
      1
    ],
    "days": [
      6
    ],
    "priority": 3,
    "note": "一乘寺大原田町23-11，紧邻Mayaruka；官网未列时刻，原表时间待复核。",
    "source": "https://bastetcoffee.com/",
    "verification": "官网部分信息已核；时刻见说明",
    "query": "Bastet Coffee 京都"
  },
  {
    "id": "woodnote",
    "name": "Wood Note",
    "zone": "一乘寺·高野川",
    "kind": "咖啡",
    "hours": "12:30–23:00",
    "closed": "周二",
    "closedDays": [
      2
    ],
    "days": [
      6
    ],
    "priority": 3,
    "note": "复古喫茶空间；只是咖啡候选，不与其他咖啡店全部叠加。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "Wood Note 京都"
  },
  {
    "id": "demachi",
    "name": "出町柳站",
    "zone": "出町柳·上京",
    "kind": "交通",
    "hours": "依列车时刻",
    "closed": "无",
    "closedDays": [],
    "days": [
      5
    ],
    "priority": 3,
    "note": "京阪与叡山换乘处；12/4经此往返京都洛北，不代表有充足时间逛完整支线。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "出町柳站 京都"
  },
  {
    "id": "delta",
    "name": "鸭川三角洲",
    "zone": "出町柳·上京",
    "kind": "散步",
    "hours": "公共区域，建议白天",
    "closed": "无",
    "closedDays": [],
    "days": [
      5
    ],
    "priority": 3,
    "note": "乌龟跳石受水位与湿滑影响；可替换高野川散步。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "鸭川三角洲 京都"
  },
  {
    "id": "tadasu",
    "name": "糺之森",
    "zone": "出町柳·上京",
    "kind": "散步",
    "hours": "公共步道，建议白天",
    "closed": "无",
    "closedDays": [],
    "days": [
      5
    ],
    "priority": 3,
    "note": "森林步道接下鸭神社；要保留日光时段，不能等晚间逛店后。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "糺之森 京都"
  },
  {
    "id": "shimogamo",
    "name": "下鸭神社（贺茂御祖神社）",
    "zone": "出町柳·上京",
    "kind": "散步",
    "hours": "6:30–17:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      5
    ],
    "priority": 3,
    "note": "列为午间专程替换线；往返一乘寺需另留交通，不与两场预约硬叠加。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "下鸭神社（贺茂御祖神社） 京都"
  },
  {
    "id": "kawai",
    "name": "河合神社",
    "zone": "出町柳·上京",
    "kind": "散步",
    "hours": "9:00–16:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      5
    ],
    "priority": 3,
    "note": "闭门早，圆光寺16:00结束后赶不过去；只能改午间走出町柳支线。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "河合神社 京都"
  },
  {
    "id": "masugata",
    "name": "出町桝形商店街",
    "zone": "出町柳·上京",
    "kind": "购物",
    "hours": "通道与各店营业时间不同",
    "closed": "各店不同",
    "closedDays": [],
    "days": [
      5
    ],
    "priority": 3,
    "note": "本地商店街；原表9–24不能当成全部店铺营业时间。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "出町桝形商店街 京都"
  },
  {
    "id": "dauchi",
    "name": "DA.UCHI CURRY",
    "zone": "出町柳·上京",
    "kind": "餐饮",
    "hours": "11:30–15:00；周五加18:00–21:00",
    "closed": "周三、周日",
    "closedDays": [
      3,
      0
    ],
    "days": [
      5
    ],
    "priority": 3,
    "note": "适合午间支线；11/29周日按原表休店，不安排当天。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "DA.UCHI CURRY 京都"
  },
  {
    "id": "stylecoffee",
    "name": "Style Coffee",
    "zone": "出町柳·上京",
    "kind": "咖啡",
    "hours": "9:00–17:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      5
    ],
    "priority": 3,
    "note": "上京区咖啡；只能在出町柳专程线自选，不是圆光寺门口。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "Style Coffee 京都"
  },
  {
    "id": "bakeryuki",
    "name": "Bakery uki",
    "zone": "出町柳·上京",
    "kind": "餐饮",
    "hours": "10:00–18:00",
    "closed": "周一、周日",
    "closedDays": [
      1,
      0
    ],
    "days": [
      5
    ],
    "priority": 3,
    "note": "Style Coffee附近面包房，11/29和11/30按原表休店。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "Bakery uki 京都"
  },
  {
    "id": "weekendersshin",
    "name": "WEEKENDERS COFFEE SHINMACHI",
    "zone": "四条·烏丸",
    "kind": "咖啡",
    "hours": "原表7:30–17:00",
    "closed": "原表周三，需看当期公告",
    "closedDays": [
      3
    ],
    "days": [
      2,
      5
    ],
    "priority": 2,
    "note": "官网确认新町店2026/9/30开业；早于17点，适合替换一次咖啡休息。",
    "source": "https://www.weekenderscoffee.com/",
    "verification": "官网部分信息已核；时刻见说明",
    "query": "WEEKENDERS COFFEE SHINMACHI 京都"
  },
  {
    "id": "schoolbus",
    "name": "SCHOOL BUS COFFEE BAKERS",
    "zone": "二条·寺町",
    "kind": "咖啡",
    "hours": "8:00–22:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      4,
      5
    ],
    "priority": 3,
    "note": "Hyatt Place Kyoto 1F，位于丸太町方向，晚间可作休息支线。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "SCHOOL BUS COFFEE BAKERS 京都"
  },
  {
    "id": "blend",
    "name": "Blend Kyoto",
    "zone": "二条·寺町",
    "kind": "咖啡",
    "hours": "10:00–18:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      4,
      5
    ],
    "priority": 3,
    "note": "手冲和拼配豆；需要在18点前，咖啡候选选一家即可。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "Blend Kyoto 京都"
  },
  {
    "id": "kurasu",
    "name": "Kurasu Ebisugawa",
    "zone": "二条·寺町",
    "kind": "咖啡",
    "hours": "10:00–18:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      4,
      5
    ],
    "priority": 2,
    "note": "手冲、爱乐压、买豆；17点后别再加长距离绕路。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "Kurasu Ebisugawa 京都"
  },
  {
    "id": "yugen",
    "name": "YUGEN（本店）",
    "zone": "二条·寺町",
    "kind": "咖啡",
    "hours": "11:00–18:00",
    "closed": "周四",
    "closedDays": [
      4
    ],
    "days": [
      2,
      4,
      5
    ],
    "priority": 3,
    "note": "本店在御所南、亀屋町146，不能与四条分店混用定位。12/1或12/2若想去，需留额外向北步行。",
    "source": "https://www.yugen-kyoto.com/ja-us/pages/about",
    "verification": "官网地址已核",
    "query": "YUGEN 京都市中京区亀屋町146"
  },
  {
    "id": "stumptown",
    "name": "Stumptown Coffee Roasters",
    "zone": "三条·烏丸御池",
    "kind": "咖啡",
    "hours": "7:00–19:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      2,
      5
    ],
    "priority": 2,
    "note": "Ace Hotel Kyoto 1F；与新风馆一起停留，和Tasuki择一。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "Stumptown Coffee Roasters 京都"
  },
  {
    "id": "tasuki",
    "name": "Tea and Sake Tasuki 新风馆",
    "zone": "三条·烏丸御池",
    "kind": "咖啡",
    "hours": "11:00–21:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      2,
      5
    ],
    "priority": 2,
    "note": "刨冰、茶与酒；和Stumptown同属一次休息的候选。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "Tea and Sake Tasuki 新风馆 京都"
  },
  {
    "id": "nanaya",
    "name": "Nanaya Kyoto Sanjo Shop",
    "zone": "三条·烏丸御池",
    "kind": "咖啡",
    "hours": "10:00–18:00",
    "closed": "周二",
    "closedDays": [
      2
    ],
    "days": [
      1,
      4,
      5
    ],
    "priority": 3,
    "note": "七档浓度抹茶冰淇淋；12/1周二按原表休店，留11/29或12/2。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "Nanaya Kyoto Sanjo Shop 京都"
  },
  {
    "id": "weekenderstomi",
    "name": "WEEKENDERS COFFEE TOMINOKOJI（旧址）",
    "zone": "四条·河原町",
    "kind": "咖啡",
    "hours": "旧店已结束常规营业",
    "closed": "已迁址",
    "closedDays": [],
    "days": [
      1,
      2,
      5
    ],
    "priority": 4,
    "note": "官网说明富小路店迁址；保留作避坑记录，去新町店，不导航到停车场旧址。",
    "source": "https://www.weekenderscoffee.com/news/index.html",
    "verification": "官网部分信息已核；时刻见说明",
    "query": "WEEKENDERS COFFEE TOMINOKOJI（旧址） 京都"
  },
  {
    "id": "apfr",
    "name": "APFR KYOTO",
    "zone": "二条·寺町",
    "kind": "购物",
    "hours": "11:00–19:00",
    "closed": "周二",
    "closedDays": [
      2
    ],
    "days": [
      4,
      5
    ],
    "priority": 2,
    "note": "二条御幸町附近，线香、蜡烛与室内香氛；12/1周二休店。",
    "source": "https://apfr.jp/pages/store",
    "verification": "官网营业信息已核",
    "query": "APFR KYOTO 京都"
  },
  {
    "id": "futaba",
    "name": "Futabakagu／二葉家具",
    "zone": "二条·寺町",
    "kind": "购物",
    "hours": "工作日9:30–18:00；周末10:00–18:00",
    "closed": "周二",
    "closedDays": [
      2
    ],
    "days": [
      4,
      5
    ],
    "priority": 3,
    "note": "设计家具店；18点关闭，放在当日早段。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "Futabakagu／二葉家具 京都"
  },
  {
    "id": "hiraeth",
    "name": "表現社 cozyca products shop HIRAETH",
    "zone": "二条·寺町",
    "kind": "购物",
    "hours": "12:30–19:00",
    "closed": "周一（假日顺延）",
    "closedDays": [
      1
    ],
    "days": [
      4,
      5
    ],
    "priority": 2,
    "note": "河原町夷川上指物町322；11/30周一休店，12/2可选。",
    "source": "https://cozycaproducts.net/hiraeth/hiraeth",
    "verification": "官网营业信息已核",
    "query": "表現社 cozyca products shop HIRAETH 京都"
  },
  {
    "id": "artskyoto",
    "name": "ARTS&SCIENCE Kyoto",
    "zone": "二条·寺町",
    "kind": "购物",
    "hours": "11:00–19:00",
    "closed": "周二",
    "closedDays": [
      2
    ],
    "days": [
      4,
      5
    ],
    "priority": 2,
    "note": "东生洲町482-3，和&SHOP同一片区；12/1别扑空。",
    "source": "https://arts-science.com/en/stores/",
    "verification": "官网营业信息已核",
    "query": "ARTS&SCIENCE Kyoto 京都"
  },
  {
    "id": "artsshop",
    "name": "ARTS&SCIENCE &SHOP Kyoto",
    "zone": "二条·寺町",
    "kind": "购物",
    "hours": "11:00–19:00",
    "closed": "周二",
    "closedDays": [
      2
    ],
    "days": [
      4,
      5
    ],
    "priority": 3,
    "note": "与Kyoto店同片区，想看服饰皮具可连逛。",
    "source": "https://arts-science.com/en/stores/",
    "verification": "官网营业信息已核",
    "query": "ARTS&SCIENCE &SHOP Kyoto 京都"
  },
  {
    "id": "artshin",
    "name": "HIN / Arts & Science Nijodori",
    "zone": "二条·寺町",
    "kind": "购物",
    "hours": "12:00–18:00",
    "closed": "周二",
    "closedDays": [
      2
    ],
    "days": [
      4,
      5
    ],
    "priority": 2,
    "note": "官网：2026/3迁址再开，现樋之口町459；18点关门，优先走。",
    "source": "https://arts-science.com/en/stores/hin/",
    "verification": "官网营业信息已核",
    "query": "HIN / Arts & Science Nijodori 京都"
  },
  {
    "id": "artsaneya",
    "name": "ARTS&SCIENCE Aneyakoji",
    "zone": "三条·烏丸御池",
    "kind": "购物",
    "hours": "11:00–19:00",
    "closed": "周二",
    "closedDays": [
      2
    ],
    "days": [
      4,
      5
    ],
    "priority": 3,
    "note": "丸屋町334-1；别放12/1新风馆那天，周二休店。",
    "source": "https://arts-science.com/stores/aneyakoji/",
    "verification": "官网营业信息已核",
    "query": "ARTS&SCIENCE Aneyakoji 京都"
  },
  {
    "id": "yamahon",
    "name": "Kyoto yamahon",
    "zone": "二条·寺町",
    "kind": "购物",
    "hours": "11:00–18:30",
    "closed": "展览更换休廊，以日历为准",
    "closedDays": [],
    "days": [
      4,
      5
    ],
    "priority": 2,
    "note": "延寿堂南馆2F，器皿画廊；不能当作全年无休。",
    "source": "https://gallery-yamahon.com/?page_id=532",
    "verification": "官网营业信息已核",
    "query": "Kyoto yamahon 京都"
  },
  {
    "id": "travelers",
    "name": "TRAVELER'S FACTORY KYOTO",
    "zone": "三条·烏丸御池",
    "kind": "购物",
    "hours": "11:00–20:00",
    "closed": "元旦外通常营业",
    "closedDays": [],
    "days": [
      2,
      5,
      6
    ],
    "priority": 2,
    "note": "就在新风馆1F，不是另一处绕行点；京都限定TN与内芯。",
    "source": "https://www.travelers-factory.com/access/",
    "verification": "官网营业信息已核",
    "query": "TRAVELER'S FACTORY KYOTO 京都"
  },
  {
    "id": "kamitowa",
    "name": "纸TO和 Kamitowa",
    "zone": "四条·烏丸",
    "kind": "购物",
    "hours": "原表平日部分9:30–17；周日9:30–14，须复核",
    "closed": "周三、周四；周日不定休",
    "closedDays": [
      3,
      4
    ],
    "days": [
      2,
      5
    ],
    "priority": 3,
    "note": "官网确认体验金土一二9:30–17预约优先、周日不定休；12/1若想做体验需另留60–90分钟。",
    "source": "https://www.kurauchi.co.jp/kamitowa/",
    "verification": "官网部分信息已核；时刻见说明",
    "query": "纸TO和 Kamitowa 京都"
  },
  {
    "id": "kyukyodo",
    "name": "鸠居堂 本店／别馆",
    "zone": "三条·烏丸御池",
    "kind": "购物",
    "hours": "10:00–18:00；别馆约17:50",
    "closed": "以当期公告为准",
    "closedDays": [],
    "days": [
      1,
      4,
      5
    ],
    "priority": 2,
    "note": "寺町通香品与文房，18点前去；和HUMAN MADE相邻商圈互换。",
    "source": "https://kyukyodo.co.jp/",
    "verification": "官网部分信息已核；时刻见说明",
    "query": "鸠居堂 本店／别馆 京都"
  },
  {
    "id": "45rkyoto",
    "name": "45R Kyoto 路面店",
    "zone": "三条·烏丸御池",
    "kind": "购物",
    "hours": "11:00–19:00",
    "closed": "原表无固定休息",
    "closedDays": [],
    "days": [
      1,
      4,
      5
    ],
    "priority": 3,
    "note": "服饰与包；与高岛屋／京都站专柜是不同点，按想看的货选。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "45R Kyoto 路面店 京都"
  },
  {
    "id": "kawaramachi",
    "name": "四条河原町／京都河原町站",
    "zone": "四条·河原町",
    "kind": "交通",
    "hours": "依列车与各店时刻",
    "closed": "各店不同",
    "closedDays": [],
    "days": [
      1,
      2,
      5
    ],
    "priority": 3,
    "note": "四条购物与晚餐的集合点；回天满桥可从祇园四条搭京阪。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "四条河原町／京都河原町站 京都"
  },
  {
    "id": "maruman",
    "name": "丸萬（寿司，四条小桥）",
    "zone": "四条·河原町",
    "kind": "餐饮",
    "hours": "商店街列18:00–24:00，L.O23:00",
    "closed": "商店街列不定休",
    "closedDays": [],
    "days": [
      1,
      5
    ],
    "priority": 2,
    "note": "先确认是否你指的同一家；地址含“四条町／小桥”描述有差异，电话075-221-0927；现金，未代订。",
    "source": "https://kiyamachi-k.com/maruman/",
    "verification": "官网部分信息已核；时刻见说明",
    "query": "丸萬（寿司，四条小桥） 京都"
  },
  {
    "id": "mina",
    "name": "minä perhonen Kyoto",
    "zone": "四条·河原町",
    "kind": "购物",
    "hours": "平日11:00–19:00；周末10:00–18:00",
    "closed": "周四",
    "closedDays": [
      4
    ],
    "days": [
      1,
      4,
      5
    ],
    "priority": 2,
    "note": "寿大厦1F，服饰；和5F TOBICHI同楼。11/29周日18点关门，想去请提到购物前段。",
    "source": "https://www.mina-perhonen.jp/store_information/kyoto/",
    "verification": "官网营业信息已核",
    "query": "minä perhonen Kyoto 京都"
  },
  {
    "id": "tobichi",
    "name": "TOBICHI 京都",
    "zone": "四条·河原町",
    "kind": "购物",
    "hours": "11:00–18:00，展陈可调整",
    "closed": "周四及日历休店",
    "closedDays": [
      4
    ],
    "days": [
      1,
      4,
      5
    ],
    "priority": 2,
    "note": "寿大厦5F，和minä同楼；不要排到18点后的晚餐后。",
    "source": "https://www.1101.com/tobichi_kyoto/access.html",
    "verification": "官网营业信息已核",
    "query": "TOBICHI 京都 京都"
  },
  {
    "id": "goodman",
    "name": "Goodman Roaster Kyoto",
    "zone": "四条·烏丸",
    "kind": "咖啡",
    "hours": "周一8:00–18:00；其余8:00–20:30",
    "closed": "无",
    "closedDays": [],
    "days": [
      2,
      5
    ],
    "priority": 3,
    "note": "烏丸休息候选；具体地址导航确认，不把它当河原町门口。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "Goodman Roaster Kyoto 京都"
  },
  {
    "id": "45rtakashimaya",
    "name": "45R 高岛屋专柜",
    "zone": "四条·河原町",
    "kind": "购物",
    "hours": "原表10:30–20:00",
    "closed": "随百货",
    "closedDays": [],
    "days": [
      1,
      5
    ],
    "priority": 3,
    "note": "高岛屋3F，路面店逛不够可补；不保证货品相同。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "45R 高岛屋专柜 京都"
  },
  {
    "id": "45risetan",
    "name": "45R JR京都伊势丹专柜",
    "zone": "京都站",
    "kind": "购物",
    "hours": "10:00–20:00",
    "closed": "随百货",
    "closedDays": [],
    "days": [
      2,
      4
    ],
    "priority": 3,
    "note": "京都站5F，只有途经京都站时才顺路；不与四条专柜重复强排。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "45R JR京都伊势丹专柜 京都"
  },
  {
    "id": "ricow",
    "name": "利口. / ricow",
    "zone": "五条·七条",
    "kind": "购物",
    "hours": "11:00–18:00",
    "closed": "周三、周四",
    "closedDays": [
      3,
      4
    ],
    "days": [
      1,
      2
    ],
    "priority": 3,
    "note": "vintage与杂货；12/2、12/3按原表休店，想去选11/29或12/1。 位于五条附近，不是四条河原町店群的相邻门店。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "利口 ricow 京都市下京区本塩竈町534"
  },
  {
    "id": "cite",
    "name": "cité coffee roastery & vintage shop",
    "zone": "五条·七条",
    "kind": "咖啡",
    "hours": "8:30–12:00、13:00–17:00",
    "closed": "周二、周三",
    "closedDays": [
      2,
      3
    ],
    "days": [
      1,
      2
    ],
    "priority": 3,
    "note": "中古Arabia器皿，12–13午休；只能替换当天早段，晚餐后去不了。 位于七条附近，与四条相隔一段路，列为专程替换线。",
    "source": "https://cite-kyoto.myshopify.com/pages/about-us",
    "verification": "官网地址已核；营业时刻沿用原表",
    "query": "cité coffee 京都市下京区紺屋町375-4"
  },
  {
    "id": "bluebottle",
    "name": "Blue Bottle Coffee Kyoto Cafe",
    "zone": "祇园·东山",
    "kind": "咖啡",
    "hours": "8:00–18:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      2,
      5
    ],
    "priority": 2,
    "note": "南禅寺旁町屋；天授庵结束后只选一次咖啡休息。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "Blue Bottle Coffee Kyoto Cafe 京都"
  },
  {
    "id": "gokago",
    "name": "GOKAGO",
    "zone": "祇园·东山",
    "kind": "咖啡",
    "hours": "10:30–18:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      2,
      5
    ],
    "priority": 2,
    "note": "清水2丁目抹茶外带；11/30夜枫前可选。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "GOKAGO 京都"
  },
  {
    "id": "herekiyomizu",
    "name": "here Kyoto Kiyomizu（2号店）",
    "zone": "祇园·东山",
    "kind": "咖啡",
    "hours": "8:30–18:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      2,
      5
    ],
    "priority": 3,
    "note": "清水区域较宽敞的休息候选。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "here Kyoto Kiyomizu（2号店） 京都"
  },
  {
    "id": "arabica",
    "name": "% ARABICA Kyoto Higashiyama",
    "zone": "祇园·东山",
    "kind": "咖啡",
    "hours": "9:00–18:00",
    "closed": "无",
    "closedDays": [],
    "days": [
      2,
      5
    ],
    "priority": 3,
    "note": "东山首店，若排队长就换here或GOKAGO，三家不用都喝。",
    "source": "",
    "verification": "按你提供的表格；时刻待复核",
    "query": "% ARABICA Kyoto Higashiyama 京都"
  },
  {
    "id": "kobeumie",
    "name": "Harborland／umie MOSAIC",
    "zone": "神户·海边／元町／三宫",
    "kind": "海景／商场",
    "hours": "物贩10:00–20:00；餐饮依店铺",
    "closed": "室外无；商业设施看门店公告",
    "closedDays": [],
    "days": [
      3
    ],
    "priority": 3,
    "note": "港口海侧步道、午餐与避风候选；别把看海时间都花在室内。",
    "source": "https://umie.jp/static-pages/opening-hours",
    "verification": "11/30官网资料核对；街区内各店营业不同",
    "query": "Harborland／umie MOSAIC 神戸"
  },
  {
    "id": "kobemeriken",
    "name": "美利坚公园／BE KOBE",
    "zone": "神户·海边／元町／三宫",
    "kind": "海边散步",
    "hours": "室外步道全天；设施各有开放时间",
    "closed": "室外无；商业设施看门店公告",
    "closedDays": [],
    "days": [
      3
    ],
    "priority": 3,
    "note": "沿港塔外侧→BE KOBE→东侧出口，港口海景；不是沙滩。",
    "source": "https://www.feel-kobe.jp/area-guide/",
    "verification": "11/30官网资料核对；街区内各店营业不同",
    "query": "美利坚公园／BE KOBE 神戸"
  },
  {
    "id": "kobenankin",
    "name": "南京町／元町",
    "zone": "神户·海边／元町／三宫",
    "kind": "街区／小吃",
    "hours": "街道全天；店铺各自营业",
    "closed": "室外无；商业设施看门店公告",
    "closedDays": [],
    "days": [
      3
    ],
    "priority": 3,
    "note": "自选小吃与散步，不必重复吃一顿午餐。",
    "source": "https://www.feel-kobe.jp/area-guide/sannomiya-motomachi/",
    "verification": "11/30官网资料核对；街区内各店营业不同",
    "query": "南京町／元町 神戸"
  },
  {
    "id": "kobekyoryuchi",
    "name": "神户旧居留地",
    "zone": "神户·海边／元町／三宫",
    "kind": "路面店／街景",
    "hours": "街区全天；路面店依各店公告",
    "closed": "室外无；商业设施看门店公告",
    "closedDays": [],
    "days": [
      3
    ],
    "priority": 3,
    "note": "从大丸周边选一两条街慢走，服饰与建筑自选；不要求打卡全部店。",
    "source": "https://www.feel-kobe.jp/area-guide/sannomiya-motomachi/",
    "verification": "11/30官网资料核对；街区内各店营业不同",
    "query": "神户旧居留地 神戸"
  },
  {
    "id": "kobda",
    "name": "大丸神户店",
    "zone": "神户·海边／元町／三宫",
    "kind": "百货／服饰",
    "hours": "B2–2F 10:00–20:00；3–9F至19:00；餐厅11:00–21:00",
    "closed": "室外无；商业设施看门店公告",
    "closedDays": [],
    "days": [
      3
    ],
    "priority": 3,
    "note": "高楼层想逛的先去；低楼层与周边路面店可晚一些，临时营业以店铺为准。",
    "source": "https://www.daimaru.co.jp/kobe/hours.html",
    "verification": "11/30官网资料核对；街区内各店营业不同",
    "query": "大丸神户店 神戸"
  },
  {
    "id": "kobebal",
    "name": "BAL神户 & Annex",
    "zone": "神户·海边／元町／三宫",
    "kind": "香氛／生活方式",
    "hours": "11:00–20:00",
    "closed": "室外无；商业设施看门店公告",
    "closedDays": [],
    "days": [
      3
    ],
    "priority": 2,
    "note": "顺路优先：LE LABO、Aēsop、TODAY’S SPECIAL、Madu、Edition、Ron Herman等按兴趣选；不同于京都BAL。",
    "source": "https://www.bal-bldg.com/kobe/information/",
    "verification": "11/30官网资料核对；街区内各店营业不同",
    "query": "BAL神户 & Annex 神戸"
  },
  {
    "id": "kobesannomiya",
    "name": "三宫中心街／三宫站区",
    "zone": "神户·海边／元町／三宫",
    "kind": "商店街／晚餐",
    "hours": "商店街各店不同；晚餐现选",
    "closed": "室外无；商业设施看门店公告",
    "closedDays": [],
    "days": [
      3
    ],
    "priority": 3,
    "note": "最后向三宫站收尾，便于JR或阪急返回大阪；不把商场营业时间当末班保证。",
    "source": "https://www.feel-kobe.jp/area-guide/sannomiya-motomachi/",
    "verification": "11/30官网资料核对；街区内各店营业不同",
    "query": "三宫中心街／三宫站区 神戸"
  }
];
const SHOPPING_ROUTES=[
  {
    "id": "shijo",
    "day": 1,
    "title": "11/29 · 东福寺之后：祇园 → 木屋町 → 三条河原町",
    "window": "约14:50–19:30，晚餐后回大阪",
    "core": [
      "beamsgion",
      "lelabomachiya",
      "human1928",
      "bal"
    ],
    "all": [
      "mina",
      "tobichi",
      "kyukyodo",
      "45rkyoto",
      "45rtakashimaya",
      "nanaya",
      "maruman"
    ],
    "note": "10:30酒店出发，约12:00到东福寺；14:30左右离寺，京阪到祇园四条。先去19点关门的路面店，BAL留后面。寿大厦两店若想去，安排在18点前，替换部分逛店时间。",
    "walk": [
      "BEAMS JAPAN GION 京都",
      "ルラボ 京都町家 木屋町206",
      "HUMAN MADE 1928 京都",
      "京都BAL"
    ]
  },
  {
    "id": "cocon",
    "day": 2,
    "title": "11/30 · 永观堂后自选：LISN／ACTUS",
    "window": "16:30以后，永观堂日间参拜优先",
    "core": [
      "lisn",
      "actus"
    ],
    "all": [
      "weekendersshin",
      "goodman",
      "bluebottle",
      "gokago",
      "herekiyomizu",
      "arabica"
    ],
    "note": "永观堂后可打车到四条烏丸；LISN与ACTUS同楼。想保留哲学之道南端就稍晚到，按体力取舍；清水寺已取消。东山咖啡仍留完整清单，不必绕去。",
    "walk": [
      "COCON KARASUMA 京都",
      "リスン 京都 COCON",
      "アクタス 京都店"
    ],
    "mapIds": [
      "lisn",
      "actus",
      "weekendersshin",
      "goodman"
    ]
  },
  {
    "id": "shinpuhkan",
    "day": 2,
    "title": "11/30 · 另选新风馆，保留原京都候选",
    "window": "永观堂之后自选；不再放在12/1",
    "core": [
      "shinpuhkan"
    ],
    "all": [
      "travelers",
      "stumptown",
      "tasuki",
      "kamitowa",
      "weekendersshin",
      "goodman",
      "ricow"
    ],
    "note": "TRAVELER’S FACTORY、新风馆咖啡或COCON烏丸按兴趣选择；两片区步行约15–20分钟。原京都完整清单保留，未强制塞入一天。11/30周一纸品店和小店休息提示按各卡片。",
    "walk": [
      "新風館 京都",
      "TRAVELERS FACTORY KYOTO 新風館"
    ],
    "mapIds": [
      "shinpuhkan",
      "travelers",
      "stumptown",
      "tasuki",
      "kamitowa",
      "weekendersshin",
      "goodman"
    ]
  },
  {
    "id": "nijo",
    "day": 4,
    "title": "12/2 · 京都入住后：二条／三条酒店周边",
    "window": "约17:30以后；早点关门的先看",
    "core": [
      "artshin",
      "yamahon",
      "apfr",
      "hiraeth"
    ],
    "all": [
      "artskyoto",
      "artsshop",
      "artsaneya",
      "futaba",
      "kurasu",
      "blend",
      "schoolbus",
      "nanaya",
      "45rkyoto",
      "kyukyodo",
      "mina",
      "tobichi",
      "45risetan",
      "yugen"
    ],
    "note": "天龙寺后直接回京都酒店，不再回大阪。HIN与二葉家具18点关，赶不上不硬赶；Yamahon至18:30、APFR／HIRAETH等看原卡片。全清单保留，只选1–2家。",
    "walk": [
      "HIN Arts Science Nijodori 京都 樋之口町459",
      "京都やまほん 榎木町95",
      "APFR KYOTO",
      "cozyca products shop HIRAETH"
    ],
    "mapIds": [
      "artshin",
      "yamahon",
      "apfr",
      "hiraeth",
      "artskyoto",
      "artsshop",
      "artsaneya",
      "futaba",
      "kurasu",
      "blend",
      "schoolbus",
      "nanaya",
      "kyukyodo",
      "45rkyoto",
      "yugen"
    ]
  },
  {
    "id": "ichijoji",
    "day": 6,
    "title": "12/4 · 两寺之间：一乘寺午餐与自选店",
    "window": "约11:45–12:50；13:00左右开始移往八濑",
    "core": [
      "keibunsha",
      "tsubame"
    ],
    "all": [
      "tsubame",
      "mayaruka",
      "bastet",
      "bookapartment",
      "woodnote",
      "pannochi",
      "montique",
      "takanoriver",
      "shugakuin",
      "matsugasaki"
    ],
    "note": "圆光寺后午餐，再选惠文社等已开门的店；14:20瑠璃光院已预约。keiokairai 14:00才开门，不适合午餐前后窗口；若仍想去可另择时间，不将它设为必逛。montique原表周五可营业，临时以门店公告为准，全部候选保留。",
    "walk": [
      "恵文社一乗寺店 京都",
      "keiokairai building 一乗寺高槻町28-2",
      "マヤルカ古書店 京都"
    ],
    "mapIds": [
      "keibunsha",
      "keiokairai",
      "tsubame",
      "mayaruka",
      "bastet",
      "bookapartment",
      "woodnote",
      "pannochi",
      "montique"
    ]
  },
  {
    "id": "demachi",
    "day": 5,
    "title": "专程替换线 · 出町柳／下鸭／上京",
    "window": "需安排白天；河合神社按原表16点关门",
    "core": [],
    "all": [
      "demachi",
      "delta",
      "tadasu",
      "shimogamo",
      "kawai",
      "masugata",
      "dauchi",
      "stylecoffee",
      "bakeryuki"
    ],
    "note": "完整候选保留，不要求全部到访。12/3若选京都、雨小且想看出町柳，可替换市中心逛店；12/4仅为往洛北换乘区，不在两个预约间再绕完整下鸭线。",
    "walk": [
      "出町柳駅 京都",
      "鴨川デルタ",
      "河合神社 京都",
      "下鴨神社 京都"
    ],
    "mapRecommended": [
      "demachi",
      "delta",
      "kawai",
      "shimogamo"
    ]
  },
  {
    "id": "eastcoffee",
    "day": 2,
    "title": "11/30 · 东山咖啡分布：南禅寺与清水一带",
    "window": "按当天体力选一家；地图显示两片区域",
    "core": [],
    "all": [
      "bluebottle",
      "gokago",
      "herekiyomizu",
      "arabica"
    ],
    "note": "Blue Bottle在南禅寺附近；其余三家在清水、东山片区。地图用于看距离，不代表四家要连喝。清水寺本次不去，这些店只作保留候选。",
    "walk": [
      "Blue Bottle Coffee 京都 南禅寺草川町64",
      "here Kyoto Kiyomizu 清水2-226",
      "GOKAGO 京都 清水2-258"
    ]
  },
  {
    "id": "southshops",
    "day": 1,
    "title": "自选支线 · 五条与七条",
    "window": "只能替换部分四条逛店，不能视作相邻店铺",
    "core": [],
    "all": [
      "cite",
      "ricow"
    ],
    "mapRecommended": [
      "cite",
      "ricow"
    ],
    "note": "cité在七条附近、ricow在五条附近；若想去，可从东福寺北上时选择这一支线，再往四条。cité约17点结束，须排在前面；其他店铺停留相应减少。",
    "walk": [
      "cité coffee 京都 紺屋町375-4",
      "利口 ricow 京都 本塩竈町534"
    ]
  },
  {
    "id": "kobe-city",
    "day": 3,
    "title": "12/1 · 看海后：元町 → 旧居留地 → BAL → 三宫",
    "window": "约14:15–19:30；你决定停哪些店",
    "core": [
      "kobenankin",
      "kobekyoryuchi",
      "kobda",
      "kobebal",
      "kobesannomiya"
    ],
    "all": [
      "kobeumie",
      "kobemeriken"
    ],
    "mapIds": [
      "kobeumie",
      "kobemeriken",
      "kobenankin",
      "kobekyoryuchi",
      "kobda",
      "kobebal",
      "kobesannomiya"
    ],
    "mapRecommended": [
      "kobenankin",
      "kobekyoryuchi",
      "kobda",
      "kobebal",
      "kobesannomiya"
    ],
    "walk": [
      "南京町 神戸",
      "旧居留地 神戸",
      "大丸神戸店",
      "BAL神戸",
      "三宮センター街"
    ],
    "note": "先在海边看港景，再沿元町和旧居留地逛街，最后三宫用餐与返大阪。BAL优先，其他全是自选。若15点入住后才出门，海边只选美利坚公园，购物同步缩短。"
  },
  {
    "id": "kyoto-hotel-5",
    "day": 5,
    "title": "12/3 · 京都室内闲逛主线：三条／新风馆／四条",
    "window": "约10:30–18:00或晚餐前，自由删减",
    "core": [
      "shinpuhkan",
      "travelers",
      "human1928",
      "lelabomachiya",
      "bal"
    ],
    "all": [
      "lisn",
      "actus",
      "beamsgion"
    ],
    "mapIds": [
      "shinpuhkan",
      "travelers",
      "human1928",
      "lelabomachiya",
      "bal",
      "lisn",
      "actus",
      "beamsgion"
    ],
    "walk": [
      "Le Labo 京都町家",
      "HUMAN MADE 1928 京都",
      "京都BAL"
    ],
    "note": "12/3没有新的寺院到访安排；圆光寺与瑠璃光院均在12/4。按街区选店：新风馆／三条、河原町BAL、四条COCON，祇园为替换候选；各店营业和休店提示独立列示。选择奈良则替换整天京都主线。"
  },
  {
    "id": "kyoto-hotel-6",
    "day": 6,
    "title": "12/4 · 洛北返回后：酒店附近补逛",
    "window": "约17:00–19:30；次日机场早出发",
    "core": [
      "lelabomachiya",
      "human1928",
      "bal"
    ],
    "all": [
      "shinpuhkan",
      "travelers",
      "lisn",
      "actus"
    ],
    "mapIds": [
      "lelabomachiya",
      "human1928",
      "bal",
      "shinpuhkan",
      "travelers",
      "lisn",
      "actus"
    ],
    "walk": [
      "Le Labo 京都町家",
      "HUMAN MADE 1928 京都",
      "京都BAL"
    ],
    "note": "瑠璃光院约15:40结束，再经八濑、出町柳回三条；晚间只选附近想去的店，未开或已关就跳过。12/5约08:35出发去机场，晚上留时间整理行李。"
  }
];

let shopDay='all',shopZone='all',shopOnly='all',shopQuery='';let shopChoices={};
try{shopChoices=JSON.parse(localStorage.getItem('kyoto-shop-choices-v1')||'{}')}catch{}
const shopById=id=>SHOPPING_CATALOG.find(x=>x.id===id);
function shopMapUrl(s){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.query)}
function shopWalkUrl(r){const a=r.walk;return 'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(a[0])+'&destination='+encodeURIComponent(a[a.length-1])+(a.length>2?'&waypoints='+encodeURIComponent(a.slice(1,-1).join('|')):'')+'&travelmode=walking'}
function shopClosed(s,day){if(day==='all')return '';const i=Number(day),week=[6,0,1,2,3,4,5,6][i];return s.closedDays.includes(week)?'该日按常规休店；保留参考':''}
function shopCard(s,day='all'){const selected=!!shopChoices[s.id],closed=shopClosed(s,day);const priority=s.priority===1?'你点名的优先店':s.priority===2?'顺路推荐':s.priority===4?'旧址避坑':'按兴趣自选';return `<article class="shop-card ${selected?'shop-selected':''} ${closed?'shop-closed':''}" data-shop-id="${s.id}"><div class="shop-card-top"><span class="shop-priority priority-${s.priority}">${priority}</span><button class="shop-save" data-shop-save="${s.id}" aria-pressed="${selected}">${selected?'♥ 已选想去':'♡ 想去'}</button></div><h3><a href="${shopMapUrl(s)}" target="_blank" rel="noopener noreferrer">${esc(s.name)} ↗</a></h3><p class="shop-meta">${esc(s.zone)} · ${esc(s.kind)}</p><dl><div><dt>营业</dt><dd>${esc(s.hours)}</dd></div><div><dt>休息</dt><dd>${esc(s.closed)}</dd></div></dl>${closed?`<p class="shop-warning">${closed}</p>`:''}<p class="shop-note">${esc(s.note)}</p><div class="shop-card-bottom"><small>${esc(s.verification)}</small><a href="${shopMapUrl(s)}" target="_blank" rel="noopener noreferrer">定位导航 ↗</a>${s.source?`<a href="${esc(s.source)}" target="_blank" rel="noopener noreferrer">来源 ↗</a>`:''}</div></article>`}
function shopRoute(r){return `<article class="shop-route"><p class="kicker">${esc(r.window)}</p><h3>${esc(r.title)}</h3><div class="shop-route-stops">${(r.core.length?r.core:r.all).map(id=>`<a href="${shopMapUrl(shopById(id))}" target="_blank" rel="noopener noreferrer">${esc(shopById(id).name)} ↗</a>`).join('<span>→</span>')}</div><p>${esc(r.note)}</p>${shopMiniMap(r)}<a class="btn" href="${shopWalkUrl(r)}" target="_blank" rel="noopener noreferrer">打开局部步行路线 ↗</a></article>`}
function renderShoppingDay(i){const rs=SHOPPING_ROUTES.filter(r=>r.day===i);if(!rs.length)return '';const rows=SHOPPING_CATALOG.filter(s=>s.days.includes(i));return `<section class="shopping-day"><div class="section-top"><div><p class="kicker">CHOOSE YOUR OWN STOPS</p><h3>顺路逛店 · 由你决定去不去</h3></div><button class="btn" data-shop-showday="${i}">当天完整清单 · ${rows.length}项 ↗</button></div>${rs.map(shopRoute).join('')}<details class="shop-day-list"><summary>展开当天全部店铺／散步候选（${rows.length}项，休店也保留）</summary><div class="shop-grid">${rows.map(s=>shopCard(s,String(i))).join('')}</div></details></section>`}
function renderShopping(){const zones=[...new Set(SHOPPING_CATALOG.map(s=>s.zone))];const selected=Object.keys(shopChoices).filter(k=>shopChoices[k]).length;const rows=SHOPPING_CATALOG.filter(s=>(shopDay==='all'||s.days.includes(Number(shopDay)))&&(shopZone==='all'||s.zone===shopZone)&&(shopOnly==='all'||shopOnly==='saved'&&shopChoices[s.id]||shopOnly==='priority'&&s.priority===1)&&(!shopQuery||(s.name+s.zone+s.kind+s.note).toLowerCase().includes(shopQuery.toLowerCase())));$('#content').innerHTML=`<section class="shopping-hub"><div class="section-top"><div><p class="kicker">KYOTO + KOBE / SHOPS & WALKS</p><h2>逛店·咖啡·散步</h2><p>你的整份清单全部保留，共${SHOPPING_CATALOG.length}项；优先级只是建议。点“想去”收藏，由你决定当天去哪里。</p></div><span class="pill">♥ 已选 ${selected} 项</span></div><div class="shop-notice">咖啡店是休息候选，店铺是自选停留，并非要求全部打卡。7家点名店已核官网营业信息；其他条目逐项标注“官网已核／部分已核／原表待复核”。“该日休店”按常规休息日计算，临时营业仍看店方公告。</div><div class="shop-filters"><label>日期<select aria-label="日期" data-shop-filter="day"><option value="all">全部日期</option>${[1,2,3,4,5,6].map(i=>`<option value="${i}" ${shopDay===String(i)?'selected':''}>${DAYS[i].date} · ${DAYS[i].week}</option>`).join('')}</select></label><label>区域<select aria-label="区域" data-shop-filter="zone"><option value="all">全部区域</option>${zones.map(z=>`<option ${shopZone===z?'selected':''}>${esc(z)}</option>`).join('')}</select></label><label>选择<select aria-label="选择" data-shop-filter="only"><option value="all" ${shopOnly==='all'?'selected':''}>完整清单</option><option value="priority" ${shopOnly==='priority'?'selected':''}>7家优先店</option><option value="saved" ${shopOnly==='saved'?'selected':''}>我选的想去</option></select></label><form class="shop-search"><label>搜索<input name="shop-query" value="${esc(shopQuery)}" placeholder="店名、区域、文具、咖啡…"></label><button class="btn" type="submit">搜索</button></form><button class="btn" data-shop-reset="true">显示全部</button></div>${shopOverviewMap(rows)}<details class="shop-plan" ${shopOnly==='all'&&!shopQuery?'open':''}><summary>建议路线与时间窗口 · 可自由取舍</summary><div class="shop-route-grid">${SHOPPING_ROUTES.filter(r=>shopDay==='all'||r.day===Number(shopDay)).map(shopRoute).join('')}</div></details><p class="shop-count">显示 ${rows.length} / ${SHOPPING_CATALOG.length} 项 · ${shopDay==='all'?'选择日期可查看常规休店提示':'休店项目仍保留在清单内'}</p><div class="shop-grid">${rows.map(s=>shopCard(s,shopDay)).join('')}</div>${rows.length?'':'<p class="shop-empty">当前筛选没有项目，可点“显示全部”。</p>'}<p class="shop-footnote">神户新增资料核对：2026/11/30；原京都资料：2026/11/29日本时间。标“按你提供”的条目保留原表信息，尚未独立核实营业时间；咖啡与小店的临时休息、展览换展另看当期公告。收藏保存在当前浏览器，不会同步到另一设备或另一个网页版。</p></section>`}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.shopSave){const id=b.dataset.shopSave;shopChoices[id]=!shopChoices[id];try{localStorage.setItem('kyoto-shop-choices-v1',JSON.stringify(shopChoices))}catch{}b.setAttribute('aria-pressed',String(!!shopChoices[id]));b.textContent=shopChoices[id]?'♥ 已选想去':'♡ 想去';b.closest('.shop-card').classList.toggle('shop-selected',!!shopChoices[id]);if(view==='shopping')renderShopping();return}if(b.dataset.shopShowday!==undefined){shopDay=b.dataset.shopShowday;shopZone='all';shopOnly='all';shopQuery='';view='shopping';history.replaceState(null,'','#shopping');render();return}if(b.dataset.shopReset){shopDay='all';shopZone='all';shopOnly='all';shopQuery='';render();}});
document.addEventListener('change',e=>{const k=e.target.dataset.shopFilter;if(!k)return;if(k==='day')shopDay=e.target.value;if(k==='zone')shopZone=e.target.value;if(k==='only')shopOnly=e.target.value;render();});
document.addEventListener('submit',e=>{if(!e.target.matches('.shop-search'))return;e.preventDefault();shopQuery=e.target.querySelector('input').value.trim();render();});


