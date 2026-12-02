// Transport advice checked 2026-11-29, Asia/Tokyo. Adult ordinary fares; optional taxis excluded.
const PASS_SOURCES={
 keihan:'https://www.keihan.co.jp/traffic/valueticket/detail/osaka-kyoto1day.html',
 tenma:'https://www.keihan.co.jp/traffic/time-fare/assets/pdf/fare/020.pdf',
 tofuku:'https://www.keihan.co.jp/traffic/station/assets/pdf/fare/153.pdf',
 kyobashi:'https://www.keihan.co.jp/traffic/station/assets/pdf/fare/030.pdf',
 eizan:'https://eizandensha.co.jp/guide/fare/',
 combined:'https://www.keihan.co.jp/traffic/valueticket/detail/eizan1day.html',
 city:'https://www.city.kyoto.lg.jp/kotsu/page/0000204850.html',
 mini:'https://www.westjr.co.jp/global/en/ticket/westqr/kansaimini/',
 miniMap:'https://www.westjr.co.jp/global/en/ticket/pdf/pass_kansaimini.pdf',
 miniRules:'https://tickets.jr-odekake.net/shohindb/view/consumer/tokutoku/detail.html?shnId=125000191',
 nara:'https://www.kintetsu.co.jp/foreign/chinese-kan/ticket/krp_1day.html',
 naraFare:'https://www.kintetsu.co.jp/railway/Dia/pdf/price_limited_express_e.pdf',
 jrKyoto:'https://transit.yahoo.co.jp/search/result/大阪-京都',
 jrSaga:'https://transit.yahoo.co.jp/search/result/大阪-嵯峨嵐山',
 jrKyobashi:'https://transit.yahoo.co.jp/search/result/大阪-京橋(大阪府)',
 jrUmahori:'https://transit.yahoo.co.jp/search/result/嵯峨嵐山-馬堀'
};
const DAY_PASS_ADVICE={
  "1": {
    "title": "刷 IC · 不买京阪一日券",
    "summary": "天满桥→东福寺 ¥480＋东福寺→祇园四条 ¥180＋祇园四条／三条→天满桥 ¥490，合计 ¥1,150／人。京阪一日券 ¥1,650，单买省 ¥500／人。",
    "detail": "丹波桥如需换车，在站内换乘，不出闸另买一程。普通特急无需额外特急费；Premium Car 等付费座席另计。商圈之间以步行为主。",
    "sources": [
      "tenma",
      "tofuku",
      "keihan"
    ]
  },
  "2": {
    "title": "刷 IC · 不预买一日券",
    "summary": "取消清水寺后，回程改三条或祇园四条；实际上下车站确定后按IC实付，不沿用清水五条的旧合计。",
    "detail": "天授庵至永观堂步行为主，四条／新风馆接驳少；京都地铁巴士一日券不建议预买。京阪与出租车按实际路线支付。",
    "sources": [
      "tenma",
      "keihan",
      "city"
    ]
  },
  "3": {
    "title": "神户刷 IC · 不为今天买京都通票",
    "summary": "大阪→JR神户，三宫→大阪或阪急梅田，海边与市中心主要步行；不再计算大阪↔京都往返。",
    "detail": "原JR迷你三日券省¥440的结论已失效。神户去回混搭JR与阪急时，阪急段不受JR券覆盖；未核实完整新车费前，不建议为本路线预买通票。",
    "sources": [
      "mini"
    ]
  },
  "4": {
    "title": "转住京都 · 单买／刷IC，小火车另票",
    "summary": "大阪→京都只坐一次，之后从京都去岚山；不再按大阪↔岚山往返估算。",
    "detail": "14:30观光小火车仍用已有票；JR嵯峨岚山→马堀普通车另按区段买票。地铁／出租车不被JR券覆盖。旧版JR迷你三日券回本结论作废；已买券则按实际有效期与区间使用。",
    "sources": [
      "miniMap",
      "miniRules"
    ]
  },
  "5": {
    "title": "京都逛店少量刷IC；奈良选择后再算",
    "summary": "12/3京都市中心主线以步行为主，没有圆光寺或瑠璃光院新到访安排；奈良为替换方案。",
    "detail": "京都少量地铁与按需打车，不为通票增加乘车。若选奈良，京阪三条→丹波桥换近铁→近铁奈良，普通急行可刷IC，特急另付；无需提前购买旧大阪出发通票。",
    "sources": [
      "city",
      "nara",
      "naraFare"
    ]
  },
  "6": {
    "title": "洛北／八濑刷IC，按实际乘车考虑叡山票",
    "summary": "京阪三条→出町柳换叡山至一乘寺，午后再去八濑，最后返回三条；10:30圆光寺、14:20瑠璃光院。",
    "detail": "不购买大阪出发的京阪＋叡山联票；只走当前三段叡山时，先用IC即可。若额外往返或临时加入其他叡山站点，再按当天官方票价比较，不沿用旧版大阪往返回本数字。",
    "sources": [
      "eizan",
      "city"
    ]
  },
  "7": {
    "title": "京都出发单独买HARUKA",
    "summary": "符合资格的京都→关西机场优惠票成人¥2,700，两人¥5,400；原大阪¥1,900票价不适用。",
    "detail": "主方案09:30京都出发，10:50到机场站，约11:05–11:15到T1值机区。尚未新增购票，12/5具体时刻与座席购票时复核。出租车另付，不能只刷IC当作已含特急费。",
    "sources": [
      "city"
    ]
  }
};
function passSourceLinks(keys){return keys.map(k=>`<a href="${esc(PASS_SOURCES[k])}" target="_blank" rel="noopener noreferrer">${esc({keihan:'京阪一日券',tenma:'天满桥票价',tofuku:'东福寺票价',kyobashi:'京桥票价',eizan:'叡山票价',combined:'京阪＋叡山联票',city:'京都市交通局',mini:'JR三日券',miniMap:'JR覆盖地图',miniRules:'JR使用规则',nara:'近铁一日券',naraFare:'近铁票价',jrKyoto:'JR京都段查价',jrSaga:'JR岚山段查价',jrKyobashi:'JR京桥段查价',jrUmahori:'JR马堀段查价'}[k])} ↗</a>`).join(' · ');}
function renderDayPassAdvice(i){const p=DAY_PASS_ADVICE[i];if(!p)return '';return `<aside class="day-conditions"><div class="conditions-label"><strong>当天车票 · ${esc(p.title)}</strong><span>12/3预约调整 · 每位成人</span></div><p>${esc(p.summary)}</p><details><summary>费用范围与使用提醒</summary><p>${esc(p.detail)}</p><p class="conditions-footnote">${passSourceLinks(p.sources)}</p></details><p><button data-view="transport">全部日期与三日券比较 ↗</button></p></aside>`;}
function renderPassOverview(){return '<section class="pass-advice"><h2>当前车票建议</h2><p>最后三晚改住京都后，旧版大阪往返及JR迷你三日券回本金额均作废。当前以刷IC、少量出租车和单独机场票为主，不为通票增加乘车。</p>'+[4,5,6,7].map(i=>'<article class="utility"><h3>'+esc(DAYS[i].date)+' · '+esc(DAY_PASS_ADVICE[i].title)+'</h3><p>'+esc(DAY_PASS_ADVICE[i].summary)+'</p><p>'+esc(DAY_PASS_ADVICE[i].detail)+'</p></article>').join('')+'<p>未代购、改签或启用任何车票；已购14:30小火车保留。</p></section>';}
