// Manual snapshot: 2026-11-27, Asia/Shanghai. Source observation dates are kept separately.
const CONDITIONS_UPDATED = '2026-11-29';
const FOLIAGE_SOURCES = {
  jr: 'https://souda-kyoto.jp/guide/season/koyo/',
  west: 'https://kisetsu.jr-odekake.net/result/MMJ/A1005?lang=ja',
  jma: 'https://www.jma.go.jp/bosai/forecast/data/forecast/260000.json',
  kyoto: 'https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_10d.php?block_no=47759&prec_no=61',
  osaka: 'https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_10d.php?block_no=47772&prec_no=62'
};
const FOLIAGE = [
  {
    "id": "shinnyodo",
    "name": "真如堂",
    "visit": "11/30",
    "observed": "11/26",
    "status": "已见頃",
    "start": null,
    "fall": null,
    "tone": "steady",
    "tag": "保留原日",
    "advice": "11/26现场照片仍报见頃。保留11/30上午，先看树冠、三重塔和参道；雨后兼看苔地落叶。",
    "url": "https://souda-kyoto.jp/guide/season/koyo/",
    "provider": "JR东海实拍"
  },
  {
    "id": "kiyomizu",
    "name": "清水寺",
    "visit": "11/30",
    "observed": "11/27",
    "status": "见頃 · 七至八成变色",
    "start": null,
    "fall": "12/05",
    "tone": "steady",
    "tag": "窗口较合适",
    "advice": "较旧记录已推进到11/27，仍为见頃、七至八成变色；预测12/5左右开始落叶不变。11/30清水寺已移出本次路线；该红叶记录仅保留参考。",
    "url": "https://weathernews.jp/koyo/spot/26112/",
    "provider": "Weathernews",
    "forecastUrl": "https://weathernews.jp/koyo/spot/26112/",
    "forecastChecked": "11/29"
  },
  {
    "id": "tofukuji",
    "name": "东福寺",
    "visit": "11/29",
    "observed": "11/27",
    "status": "见頃 · 七至八成变色",
    "start": null,
    "fall": "12/06",
    "tone": "watch",
    "tag": "11/29午间先看",
    "advice": "机构分级仍截至11/27：见頃、七至八成变色，预测12/6左右开始落叶。11/29新增游客报告提到红黄橙绿对比良好；报告发布日不等于已核拍摄日。今天东福寺与四条购物安排保留。",
    "url": "https://weathernews.jp/koyo/spot/26111/",
    "provider": "Weathernews",
    "forecastUrl": "https://weathernews.jp/koyo/spot/26111/",
    "forecastChecked": "11/29",
    "reportDate": "11/29",
    "reportUrl": "https://weathernews.jp/koyo/report/26111/report_detail.html?repoid=124493301",
    "reportSummary": "游客新报告称红黄橙绿层次鲜明；仅作补充，不替代机构分级。"
  },
  {
    "id": "tenjuan",
    "name": "天授庵",
    "visit": "11/30",
    "observed": "11/26",
    "status": "已见頃",
    "start": null,
    "fall": null,
    "tone": "watch",
    "tag": "保留11/30",
    "advice": "11/26仍报见頃。保留11/30下午，比原12/2提前；从大阪出发后不再绕国际会馆寄存行李。",
    "url": "https://souda-kyoto.jp/guide/season/koyo/",
    "provider": "JR 东海·现场照片"
  },
  {
    "id": "eikando",
    "name": "永观堂",
    "visit": "12/01",
    "observed": "11/26",
    "status": "已见頃 · 约七至八成",
    "start": null,
    "fall": "12/05",
    "tone": "steady",
    "tag": "提前一天",
    "advice": "建议移至12/1上午，避免12/2从洛东横穿到龟冈。寺方11/26报见頃，Weathernews预测12/5前后开始落叶。",
    "url": "https://souda-kyoto.jp/guide/season/koyo/",
    "provider": "JR东海实拍／寺方供稿Weathernews",
    "forecastUrl": "https://weathernews.jp/koyo/spot/26120/",
    "forecastChecked": "11/29"
  },
  {
    "id": "rurikoin",
    "name": "瑠璃光院",
    "visit": "12/03",
    "observed": "11/26",
    "status": "已见頃",
    "start": null,
    "fall": null,
    "tone": "review",
    "tag": "保留预约",
    "advice": "11/26现场照片仍报见頃。保留12/3 10:00预约；大阪出发需留约110–135分钟，并另留入场缓冲。",
    "url": "https://souda-kyoto.jp/guide/season/koyo/",
    "provider": "JR 东海·现场照片"
  },
  {
    "id": "rengeji",
    "name": "莲华寺",
    "visit": "12/03",
    "observed": "11/26",
    "status": "已见頃",
    "start": null,
    "fall": null,
    "tone": "review",
    "tag": "顺路保留",
    "advice": "11/26现场照片报见頃。接瑠璃光院后参拜，再赴一乘寺，避免返回大阪再进京都。",
    "url": "https://souda-kyoto.jp/guide/season/koyo/",
    "provider": "JR 东海·现场照片"
  },
  {
    "id": "enkoji",
    "name": "圆光寺",
    "visit": "12/03",
    "observed": "11/28",
    "status": "见頃 · 七至八成变色",
    "start": null,
    "fall": "12/05",
    "tone": "watch",
    "tag": "保留预约",
    "advice": "11/28新记录仍为见頃、七至八成变色，比原11/26记录更新；预测12/5左右开始落叶。保留12/3 15:00预约，临近时再核树冠与地毯比例。",
    "url": "https://weathernews.jp/koyo/spot/26114/",
    "provider": "圆光寺供稿 · Weathernews",
    "forecastUrl": "https://weathernews.jp/koyo/spot/26114/",
    "forecastChecked": "11/29"
  },
  {
    "id": "houkyoin",
    "name": "宝筐院",
    "visit": "12/02",
    "observed": "11/28",
    "status": "已见頃 · 约七至八成",
    "start": null,
    "fall": "12/05",
    "tone": "steady",
    "tag": "合并岚山日",
    "advice": "11/28新一轮机构记录仍为见頃、七至八成变色，比原11/26记录新两天；预测12/5左右开始落叶不变。继续放12/2上午，与常寂光寺、小火车、天龙寺同日。",
    "url": "https://weathernews.jp/koyo/spot/26102/",
    "provider": "宝筐院供稿 · Weathernews",
    "forecastUrl": "https://weathernews.jp/koyo/spot/26102/",
    "forecastChecked": "11/29"
  },
  {
    "id": "jojakkoji",
    "name": "常寂光寺",
    "visit": "12/02",
    "observed": "11/27",
    "status": "已见頃（JR实拍记录）",
    "start": null,
    "fall": "12/10",
    "tone": "steady",
    "tag": "合并岚山日",
    "advice": "JR东海有11/27较新的实拍记录，仍标见頃。Weathernews分级仍截至11/25，预计12/10开始落叶；两来源日期分开。保留12/2 09:00，随后宝筐院。",
    "url": "https://souda-kyoto.jp/guide/season/koyo/",
    "provider": "JR东海·11/27实拍",
    "forecastUrl": "https://www.weathernews.jp/koyo/spot/26134/",
    "forecastChecked": "11/29"
  },
  {
    "id": "arashiyama",
    "name": "岚山整体",
    "visit": "12/02",
    "observed": "11/27",
    "status": "已见頃 · 约七至八成",
    "start": null,
    "fall": "11/30",
    "tone": "watch",
    "tag": "庭园优先",
    "advice": "11/27更新仍为见頃、七至八成变色，预测11/30左右开始落叶。整体预测不等同于每座庭园同步落尽；12/2优先庭园和已购小火车，天龙寺保留，临近复核。",
    "url": "https://weathernews.jp/koyo/spot/26101/",
    "provider": "嵐山保勝会供稿／Weathernews",
    "forecastUrl": "https://weathernews.jp/koyo/spot/26101/",
    "forecastChecked": "11/29"
  },
  {
    "id": "hozukyo",
    "name": "保津峡·小火车沿线",
    "visit": "12/02",
    "observed": "11/26",
    "status": "已见頃 · 小火车沿线",
    "start": null,
    "fall": null,
    "tone": "steady",
    "tag": "沿线见頃",
    "advice": "JR西日本11/26报小火车沿线见頃。12/2龟冈预报20/10°C、降雨概率20%；峡谷带防风层。",
    "url": "https://kisetsu.jr-odekake.net/result/MMJ/A1005?lang=ja",
    "provider": "JR 西日本"
  },
  {
    "id": "osakacastle",
    "name": "大阪城公园",
    "visit": "大阪空闲时可选",
    "observed": "11/27",
    "status": "已见頃 · 约七至八成",
    "start": null,
    "fall": "12/02",
    "tone": "steady",
    "tag": "大阪机动",
    "advice": "11/27较新分级仍为见頃、七至八成变色，预计12/2开始落叶。大阪空闲时自选；11/29下午仍是京都四条逛店，不再误写梅田。",
    "url": "https://weathernews.jp/koyo/spot/26207/",
    "provider": "Weathernews",
    "forecastUrl": "https://weathernews.jp/koyo/spot/26207/",
    "forecastChecked": "11/29"
  },
  {
    "id": "isuien",
    "name": "依水园",
    "visit": "12/04",
    "observed": "11/27",
    "status": "五分至见頃",
    "start": null,
    "fall": null,
    "tone": "steady",
    "tag": "改至12/4",
    "advice": "12/4上午游奈良，下午返回大阪。11/27叶况仅为当时记录，出发前复核；公园各区和不同树种进度不一。",
    "url": "https://narashikanko.or.jp/feature/naraautumnleaves",
    "provider": "奈良市观光协会"
  },
  {
    "id": "narapark",
    "name": "奈良公园",
    "visit": "12/04",
    "observed": "11/27",
    "status": "见頃 · 七至八成变色",
    "start": null,
    "fall": "12/09",
    "tone": "steady",
    "tag": "改至12/4",
    "advice": "12/4上午游奈良，下午返回大阪。11/27叶况仅为当时记录，出发前复核；公园各区和不同树种进度不一。",
    "url": "https://weathernews.jp/koyo/spot/26402/",
    "provider": "Weathernews",
    "forecastUrl": "https://weathernews.jp/koyo/spot/26402/",
    "forecastChecked": "11/29"
  },
  {
    "id": "nanzenji",
    "name": "南禅寺",
    "visit": "11/30",
    "observed": "11/26",
    "status": "已见頃（JR实拍记录）",
    "start": null,
    "fall": null,
    "tone": "steady",
    "tag": "新增叶况条目",
    "advice": "JR东海11/26实拍标见頃；本次11/29复核未查到更晚的该机构分级，不把复核日写成拍摄日。保留11/30三门、水路阁及天授庵路线。",
    "url": "https://souda-kyoto.jp/guide/season/koyo/",
    "provider": "JR东海·现场实拍"
  },
  {
    "id": "tenryuji",
    "name": "天龙寺",
    "visit": "12/02",
    "observed": "11/26",
    "status": "已见頃（JR实拍记录）",
    "start": null,
    "fall": null,
    "tone": "steady",
    "tag": "新增叶况条目",
    "advice": "JR东海11/26实拍标见頃；未核实到更新的机构观测或单寺落叶起点。保留12/2小火车后曹源池庭园，不把岚山整体预测直接当作寺内状态。",
    "url": "https://souda-kyoto.jp/guide/season/koyo/",
    "provider": "JR东海·现场实拍"
  },
  {
    "id": "philosopher",
    "name": "哲学之道",
    "visit": "12/01",
    "observed": "11/26",
    "status": "已见頃（JR实拍记录）",
    "start": null,
    "fall": null,
    "tone": "steady",
    "tag": "新增叶况条目",
    "advice": "JR东海11/26线路实拍标见頃；不等于全程都是红枫林。继续保留永观堂后的南段往返，不为追红叶强行走完全程。",
    "url": "https://souda-kyoto.jp/guide/season/koyo/",
    "provider": "JR东海·现场实拍"
  }
];
const DAY_CONDITIONS={
  "11.28": {
    "leaf": "晚间抵达，入住大阪休息。",
    "weather": "气象厅11/28 11:00：大阪市／府（抵达参考） 19/—°C，降雨概率30%（晚间）。18–24时30%；西风偏强。市区温度不等同机场实测。"
  },
  "11.29": {
    "leaf": "东福寺机构分级仍截至11/27：七至八成变色；11/29新增游客报告作补充，保留午后东福寺与四条。",
    "weather": "气象厅11/28 17:00：京都市／南部 → 大阪 11/6°C，降雨30%（京都午后）。京都06–12时60%、12–18时30%、18–24时10%；梅田14/9°C，午后与晚间10%。"
  },
  "11.30": {
    "leaf": "真如堂、南禅寺、天授庵与永观堂合并11/30；沿用各景点原来源日期，未冒充新增红叶实拍。清水寺不去。",
    "weather": "气象厅11/28 17:00：京都市／南部 16/4°C，降雨10%。晴间多云；永观堂后按体力自选逛店。"
  },
  "12.01": {
    "leaf": "换酒店后改赴神户看海与市中心逛街，今天不安排京都红叶景点。",
    "weather": "气象厅11/30 11:00：兵库南部／神户18/11°C，晴间多云，12–18及18–24时各10%；海边带防风层。"
  },
  "12.02": {
    "leaf": "宝筐院新记录为11/28七至八成变色，常寂光寺JR实拍为11/27见頃；天龙寺记录仍截至11/26。保留三寺与14:30小火车。",
    "weather": "气象厅11/28 17:00：京都市／南部 18/9°C，降雨20%（A）。晴间多云；非龟冈点位温度，14:00前到小火车龟冈站。"
  },
  "12.03": {
    "leaf": "圆光寺新记录为11/28七至八成变色；瑠璃光院、莲华寺JR实拍仍截至11/26见頃，两场预约保留。",
    "weather": "气象厅11/28 17:00：京都市／南部 17/9°C，降雨40%（B）。多云；保留预约，下雨时省略后山。"
  },
  "12.04": {
    "leaf": "奈良公园11/27七至八成变色、依水园为五分至见頃合并档；12/4临近复核，上午游览、下午回大阪。",
    "weather": "气象厅11/28 17:00：奈良市／县 18/9°C，降雨30%（B）。多云间晴；全天概率，不是小时预报。下午回大阪。"
  },
  "12.05": {
    "leaf": "大阪退房，直接前往关西机场。",
    "weather": "气象厅11/28 17:00：大阪市／府（返程参考） 18/12°C，降雨50%（C）。阴间有雨；仍可变化，不等同机场点位。"
  }
};
const TRIP_WEATHER={
  "11.28": [
    "大阪市／府（抵达参考）",
    19,
    "—",
    30,
    "晚间",
    "18–24时30%；西风偏强。市区温度不等同机场实测。"
  ],
  "11.29": [
    "京都市／南部 → 大阪",
    11,
    6,
    30,
    "京都午后",
    "京都06–12时60%、12–18时30%、18–24时10%；梅田14/9°C，午后与晚间10%。"
  ],
  "11.30": [
    "京都市／南部",
    16,
    4,
    10,
    "",
    "晴间多云；永观堂后按体力自选逛店。"
  ],
  "12.01": [
    "神户市／兵库南部",
    18,
    11,
    "分时",
    "",
    "晴间多云；先海边后市中心，日落16:48。"
  ],
  "12.02": [
    "京都市／南部",
    18,
    9,
    20,
    "A",
    "晴间多云；非龟冈点位温度，14:00前到小火车龟冈站。"
  ],
  "12.03": [
    "京都市／南部",
    17,
    9,
    40,
    "B",
    "多云；保留预约，下雨时省略后山。"
  ],
  "12.04": [
    "奈良市／县",
    18,
    9,
    30,
    "B",
    "多云间晴；全天概率，不是小时预报。下午回大阪。"
  ],
  "12.05": [
    "大阪市／府（返程参考）",
    18,
    12,
    50,
    "C",
    "阴间有雨；仍可变化，不等同机场点位。"
  ]
};
const TEMPLE_NOTICES = [
  {
    "id": "rurikoin",
    "name": "瑠璃光院",
    "type": "必须预约",
    "date": "11/13–12/6",
    "text": "秋季公开至12/13；11/13–12/6须预约。10:00–17:00，16:30停止受付；成人¥2,000。官网有二次募集入口，余位以日历为准；原预约继续保留。",
    "url": "https://rurikoin.komyoji.com/"
  },
  {
    "id": "enkoji",
    "name": "圆光寺",
    "type": "必须预约",
    "date": "11/10–12/10",
    "text": "红叶特别参拜实行日期、时段预约；成人¥1,500。出示确认邮件或打印件，停留约1小时；日期或人数变更须先取消再重订，不直接改动现有预约。",
    "url": "https://www.enkouji.jp/news/"
  },
  {
    "id": "shinnyodo",
    "name": "真如堂",
    "type": "日间现场购票",
    "date": "11/30",
    "text": "11/16官网公告：11/18–12/7，08:30–16:30境内入山费¥500，本堂、书院另¥500；室内09:00–16:00，15:45停止受付。普通个人参拜未见新增预约要求。",
    "url": "https://shin-nyo-do.jp/"
  },
  {
    "id": "tenjuan",
    "name": "天授庵",
    "type": "日间现场购票",
    "date": "11/30",
    "text": "普通个人日间参拜未见须预约要求；成人¥500，冬季至16:30。已公布的11/11下午、11/12上午休观不影响本次日期；临时法事以现场为准。",
    "url": "https://www.kyoto-kankou.or.jp/info_search/173"
  },
  {
    "id": "eikando",
    "name": "永观堂",
    "type": "普通场当日购票",
    "date": "12/1",
    "text": "日间¥1,500，09:00–16:00受付、17:00闭门；夜场¥1,000，17:30–20:30受付、21:00闭门。普通日夜场无预售、分场购票。11/11–12/6卧龙廊及千佛堂关闭，多宝塔视情况开放；带鞋袋。",
    "url": "https://www.eikando.or.jp/haikan.html"
  },
  {
    "id": "jojakkoji",
    "name": "常寂光寺",
    "type": "无需预约",
    "date": "12/2",
    "text": "庭园普通参拜无需预约；09:00–17:00，16:30停止受付，成人¥600。本堂、书院特别开放仅11/18–11/30，特别开放另¥600；12/1安排庭园、仁王门、石阶与多宝塔外观。",
    "url": "https://jojakko-ji.or.jp/"
  },
  {
    "id": "houkyoin",
    "name": "宝筐院",
    "type": "普通个人现场购票",
    "date": "12/2",
    "text": "成人¥500；12月09:00–16:00受付。未见普通个人预约要求。禁止携带三脚架、一脚架；不接待以专门摄影为目的的入寺，参拜为主，拍照服从现场指示。",
    "url": "https://www.houkyouin.jp/contents/info.html"
  },
  {
    "id": "tofukuji",
    "name": "东福寺",
    "type": "普通日间现场购票",
    "date": "11/29 午后",
    "text": "普通日间无需预约；目标12:00左右到寺，通天桥与方丈分票，16:00停止受付、16:30闭门。14:30左右离寺，去京都四条逛店。",
    "url": "https://tofukuji.jp/guide/"
  },
  {
    "id": "rengeji",
    "name": "莲华寺",
    "type": "普通个人未见须预约",
    "date": "12/3",
    "text": "京都府观光联盟列示09:00–17:00、成人¥500；未查到针对本次日期的新预约或临时闭门公告，临时法事以现场为准。导航选上高野八幡町的莲华寺。",
    "url": "https://www.kyoto-kankou.or.jp/info_search/236"
  },
  {
    "id": "kiyomizu",
    "name": "清水寺夜间",
    "type": "官网明确无需预约",
    "date": "11/30",
    "text": "2026秋季夜间特别参拜11/21–11/30；21:00停止受付、21:30闭门。11/30为最后一晚，继续保留；不挪至12月。",
    "url": "https://www.kiyomizudera.or.jp/event/yakan.php"
  },
  {
    "id": "nanzenji",
    "name": "南禅寺",
    "type": "普通日间现场购票",
    "date": "11/30",
    "text": "已加入11/30天授庵之前，默认三门外观→法堂外观→水路阁，约50分钟。普通付费拝观08:40–17:00，16:40停止受付；三门、方丈各¥600。南禅院限时公开11/30结束，想进须另加25–35分钟并减少购物；法堂内阵特开已结束。",
    "url": "https://www.nanzenji.or.jp/information/202609024"
  },
  {
    "id": "eikando-early",
    "name": "永观堂早朝 · 可选",
    "type": "需另行预约 · 未预订",
    "date": "12/1备选",
    "text": "JR东海方案11/20–12/6，08:00–09:00，08:30停止受付，¥2,300/人；EX购票需相应会员。可在结束后继续停留，堂内与寺宝展09:00起开放。余位与取消条款以产品页为准。",
    "url": "https://souda-kyoto.jp/plan/autumn_sp/index.html"
  },
  {
    "id": "shinnyodo-night",
    "name": "真如堂夜场 · 可选",
    "type": "需另行预约 · 未预订",
    "date": "11/18–12/8",
    "text": "JR东海夜间专场17:30–19:30，19:00停止受付，¥1,200/人。11/30已取消清水寺，夜间专场仍不作为必去；若另一天选择夜场，须先核对余位和返程交通。",
    "url": "https://souda-kyoto.jp/plan/autumn_sp/index.html"
  },
  {
    "id": "tenryuji",
    "name": "天龙寺",
    "type": "普通个人现场购票",
    "date": "12/2",
    "text": "庭园¥500，08:30–17:00，16:50停止受付；诸堂加¥300，16:30停止受付。云龙图秋季每日特开至12/6，另¥500，16:20停止受付。安排15:15入寺，早朝7:30开放不适用本日。",
    "url": "https://www.tenryuji.com/visit/"
  }
];
function conditionsSource(url, label) {
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
}
function foliageForecast(p) {
  const parts = [];
  if (p.start) parts.push(`见頃 ${p.start} 起`);
  if (p.fall) parts.push(`落叶 ${p.fall} 起`);
  return parts.length ? parts.join(' · ') : '暂无核实的日期预测';
}
function renderDayConditions(day) {
  const note = DAY_CONDITIONS[day.date];
  if (!note) return '';
  return `<aside class="day-conditions"><div class="conditions-label"><strong>红叶 · 天气</strong><button data-view="conditions">${esc(CONDITIONS_UPDATED.slice(5).replace('-', '/'))} 更新 ↗</button></div><p><span>红叶</span>${esc(note.leaf)}</p><p><span>天气</span>${esc(weatherSummary(day.date)||note.weather)}</p></aside>${renderDetailedWeather(day.date)}`;
}
function renderPlaceConditions(id) {
  const p = FOLIAGE.find(x => x.id === (id === 'sagano' ? 'hozukyo' : id));
  if (!p) return '';
  return `<section class="place-conditions tone-${p.tone}"><div class="conditions-label"><strong>红叶近况</strong><span>${esc(p.observed)} 实况</span></div><p><b>${esc(p.status)}</b> · ${esc(foliageForecast(p))}</p><p>${esc(p.advice)}</p>${p.reportUrl?`<p class="conditions-footnote">${conditionsSource(p.reportUrl,p.reportDate+'发布 · 游客报告')} · ${esc(p.reportSummary)}</p>`:''}<div class="conditions-links">${conditionsSource(p.url, p.provider)}<button data-view="conditions" data-close-place="true">全部近况 ↗</button></div></section>`;
}
function renderConditions() {
  $('#content').innerHTML = `
    <section class="conditions-page" aria-labelledby="conditions-title">
      <div class="section-top"><div><p class="kicker">AUTUMN WATCH / 2026</p><h2 id="conditions-title">红叶与天气</h2></div><time class="snapshot-date" datetime="${CONDITIONS_UPDATED}">红叶11/29复核 · 天气${esc(weatherStamp(weatherSnapshot.updatedAt))}</time></div>
      <p class="conditions-intro">红叶11/29复核：宝筐院／圆光寺更新至11/28，机构分级与游客报告分列。11/29东福寺＋四条 · 12/4奈良 · 天气${esc(weatherStamp(weatherSnapshot.updatedAt))}核对；红叶实况日期见各行</p>
      <div class="conditions-highlights">
        <article class="condition-card tone-steady"><h3>11/30 · 洛东与永观堂</h3><p>真如堂、天授庵与永观堂沿用原红叶记录。南禅寺、天授庵及永观堂日间顺路游览；实拍日期见各行。</p><button data-goday="2">查看当天 ↗</button></article>
        <article class="condition-card tone-steady"><h3>12/1 · 神户看海与逛街</h3><p>永观堂已移到11/30；换酒店后去神户海边，元町、旧居留地与三宫自选。</p><button data-goday="3">查看当天 ↗</button></article>
        <article class="condition-card tone-watch"><h3>11/29 · 东福寺＋四条</h3><p>10:30酒店出发，约12:00到东福寺，14:30左右转京都四条逛店、晚餐。京都午后30%，奈良仍为12/4。</p><button data-goday="1">查看当天 ↗</button></article>
      </div>
      <details class="conditions-details" open><summary>12/2 · 岚山小火车</summary>
        <p>12/2 14:30龟冈 → 14:56嵯峨，普通单程票成人2位已确认。保津峡11/26见頃；气象厅11/28预报京都市18/9°C、20%，不作为龟冈点位温度。上午两座庭园，13:00前后从JR嵯峨岚山经马堀步行到小火车龟冈，14:00前到站。</p>
        <div class="conditions-links">${conditionsSource('https://www.sagano-kanko.co.jp/train-info/','运行时刻')} · ${conditionsSource('https://weathernews.jp/onebox/tenki/kyoto/26206/week.html','龟冈天气')}</div>
      </details>
      <div class="section-top conditions-section-head"><h3>逐景点近况</h3><span class="subtle">实况日期见各行 · 行程判断为本手册建议</span></div>
      <div class="foliage-scroll"><table class="foliage-table"><caption class="visually-hidden">景点红叶实况、预测和到访建议</caption><thead><tr><th>景点 / 到访</th><th>最新实况</th><th>日期预测</th><th>行程建议</th></tr></thead><tbody>${FOLIAGE.map(p => `<tr><th scope="row">${PLACES.some(x=>x.id===p.id)?`<button data-place="${p.id}">${esc(p.name)} ↗</button>`:esc(p.name)}<small>${esc(p.visit)} 到访</small></th><td><strong>${esc(p.status)}</strong><small>${esc(p.observed)} · ${conditionsSource(p.url,p.provider)}</small>${p.reportUrl?`<small>${conditionsSource(p.reportUrl,p.reportDate+'发布 · 游客报告')}（非新分级）</small>`:''}</td><td>${esc(foliageForecast(p))}<small>${p.forecastUrl ? conditionsSource(p.forecastUrl,'Weathernews · '+p.forecastChecked+'复核') : '以现场照片与官网复核'}</small></td><td><span class="condition-tag tone-${p.tone}">${esc(p.tag)}</span><p>${esc(p.advice)}</p></td></tr>`).join('')}</tbody></table></div>
      <p class="conditions-footnote">11/29复核不代表每处都有11/29新实拍。实况日期、分级来源与游客报告分别标注；落叶起点为预估，各庭园与坡向进度不同。景点封面配图为往年实拍。</p>
      ${renderWeatherHub()}
      <details class="conditions-details"><summary>旅行期常年气温 · 打包参考</summary><div class="foliage-scroll"><table class="weather-table"><thead><tr><th>地区</th><th>时段</th><th>平均日最高</th><th>平均日最低</th></tr></thead><tbody><tr><td>京都</td><td>11 月下旬</td><td>15.3°C</td><td>6.5°C</td></tr><tr><td>京都</td><td>12 月上旬</td><td>13.3°C</td><td>4.7°C</td></tr><tr><td>大阪</td><td>11 月下旬</td><td>15.9°C</td><td>8.4°C</td></tr><tr><td>大阪</td><td>12 月上旬</td><td>13.9°C</td><td>6.7°C</td></tr></tbody></table></div><p class="conditions-footnote">1991—2020 常年值，非本次旅行逐日预报。${conditionsSource(FOLIAGE_SOURCES.kyoto,'京都')} · ${conditionsSource(FOLIAGE_SOURCES.osaka,'大阪')}</p></details>
      <div class="utility-grid conditions-utilities"><div class="utility"><div class="label">随身</div><p>保暖中层＋防风外套；夜枫、峡谷加围巾，书院带厚袜。小伞与防滑步行鞋。</p></div><div class="utility"><div class="label">风雨 / 叶量不足</div><p>强风雨前优先看树上红叶；雨后看落叶与池景。晚红叶备选：下鸭神社糺之森、建仁寺潮音庭；先看当期照片再决定。</p></div><div class="utility"><div class="label">复核时间</div><p>出门前查逐小时降雨。11/29重点看东福寺午后天气与入场；12/4复核奈良叶量与小时降雨；12/5重点看关西机场上午。</p></div></div>
      ${renderTempleAnnouncements()}
      <div class="conditions-links conditions-bottom-links">${conditionsSource(FOLIAGE_SOURCES.jr,'JR 东海·现场照片与晚红叶参考')}${conditionsSource(FOLIAGE_SOURCES.west,'JR 西日本·保津峡')}${conditionsSource('https://www.sagano-kanko.co.jp/','小火车运行公告')}</div>
    </section>`;
}

function renderPlaceAnnouncements(id) {
 const n=TEMPLE_NOTICES.find(x=>x.id===id);if(!n)return '';
 return `<section class="detail-section"><h3>公告与预约 · 11/18核对</h3><p><strong>${esc(n.type)}</strong> · ${esc(n.date)}</p><p>${esc(n.text)}</p>${conditionsSource(n.url,'官方信息')}</section>`;
}
function renderTempleAnnouncements(open=false) {
 return `<details class="conditions-details" ${open?'open':''}><summary>寺院公告与预约 · 11/18核对</summary><p class="conditions-footnote">瑠璃光院、圆光寺为本行程须预约项目；普通场与早朝、夜间专场分别核对。未购买任何新增项目。</p><div class="foliage-scroll"><table class="foliage-table"><thead><tr><th>项目 / 日期</th><th>预约要求</th><th>公告与本次安排</th></tr></thead><tbody>${TEMPLE_NOTICES.map(n=>`<tr><th scope="row">${conditionsSource(n.url,n.name)}<small>${esc(n.date)}</small></th><td>${esc(n.type)}</td><td><p>${esc(n.text)}</p></td></tr>`).join('')}</tbody></table></div></details>`;
}



