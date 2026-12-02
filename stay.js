const STAYS=[
  {
    "dates": "11/28–12/1 · 三晚",
    "name": "大阪天满桥酒店",
    "note": "已过夜晚，保留原行程记录。"
  },
  {
    "dates": "12/1–12/2 · 一晚",
    "name": "大阪梅田酒店",
    "note": "12/2退房后转住京都。"
  },
  {
    "dates": "12/2–12/5 · 最后三晚",
    "name": "京都市役所前住宿",
    "note": "按用户12/1最新住宿变更；基点为河原町三条／京都市役所前。先寄存行李，是否提前入住由酒店确认；未重新读取或修改酒店订单。"
  }
];
function renderStayNote(i){const names=[STAYS[0].name,STAYS[0].name,STAYS[0].name,STAYS[1].name,STAYS[2].name,STAYS[2].name,STAYS[2].name,STAYS[2].name+'退房'];return '<aside class="day-conditions"><p><strong>当前住宿</strong> · '+esc(names[i])+' · <button data-view="transport">交通详情</button></p><p>12/3同步：最后三晚住京都；12/3京都逛店／奈良二选一，12/4圆光寺10点档＋瑠璃光院14:20。</p></aside>';}
function renderAirportPlan(){const d=DAYS[7];$('#content').innerHTML='<div class="section-top"><h2>12/5 · 京都至关西机场</h2><button class="btn" data-goday="7">查看返程当天</button></div><div class="notice"><strong>13:45起飞，主方案09:30 HARUKA，约11:05–11:15到T1值机区，提前约2小时30–40分。</strong><p>约08:35酒店出发，目标09:00到京都站；08:45列车仅作需要更大缓冲时的提前备选。</p></div>'+'<table class="foliage-table"><thead><tr><th>12/5周六班次</th><th>京都出发</th><th>关西机场站</th><th>预计T1值机区</th></tr></thead><tbody><tr><td>HARUKA13号 · 提前备选</td><td>08:45</td><td>10:04</td><td>10:20–10:30</td></tr><tr><td>新快速＋关空快速 · Google Maps参考</td><td>09:00</td><td>10:46</td><td>约11:00–11:10</td></tr><tr><td>HARUKA15号 · 主方案</td><td>09:30</td><td>10:50</td><td>11:05–11:15</td></tr></tbody></table><p>12/1按JR官方12/5周六逐班时刻核对：08:45至09:30间隔45分钟；之后09:30、10:00、10:30为半小时一班。列车可能临时调整，购票与出发前再核实。09:00这条在大阪站换乘：09:28到大阪、09:38换关空快速。09:00与09:30两条到值机区时均约剩2小时30–45分；当前选择09:30直达；用户接受到航站楼时约剩2小时30–40分，08:45仅作提前备选。</p>'+mapButton('return','京都酒店→京都站→关西机场')+'<div class="utility-grid">'+d.events.map(e=>'<article class="utility"><b>'+esc(e[0])+'</b><h3>'+esc(e[1])+'</h3><p>'+esc(e[2])+'</p></article>').join('')+'</div><div class="utility"><h3>酒店到站台怎么走</h3><p>'+esc(d.access)+'</p></div><p>已核对参考时刻，但尚未新增购票或确认座位；12/5实际运行、站台、座位与航站楼在购票及出发前复核。京都HARUKA优惠票符合资格成人¥2,700/人，两人¥5,400，出租车另付。</p><p><a href="https://timetable.jr-odekake.net/station-timetable/2784076001" target="_blank" rel="noopener noreferrer">JR官方京都站时刻</a> · <a href="https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/" target="_blank" rel="noopener noreferrer">HARUKA优惠票资格与价格</a></p>';}
function renderOsakaTransport(){const rows=[["12/2","大阪退房→京都寄存→岚山→京都入住","保留原行程记录；实际到访不作推定","14:30小火车原票未改"],["12/3","京都市中心逛店；或京阪／近铁去奈良","京都步行与少量地铁；奈良酒店至景点约85–105分钟","两条方案二选一；法隆寺非必去"],["12/4","三条→出町柳→一乘寺／圆光寺→八濑／瑠璃光院→三条","酒店至圆光寺约50–65分钟；一乘寺13点左右开始移往八濑","圆光寺10:00档、计划10:30到；瑠璃光院14:20"],["12/5","京都酒店→JR京都站→关西机场T1","约08:35出发、09:30 HARUKA、约11:05–11:15到值机区","13:45起飞；原交通安排保留"]];$('#content').innerHTML='<div class="section-top"><h2>京都住宿 · 剩余行程交通</h2><button class="btn" data-transport="airport">12/5机场交通</button></div><p>12/3已同步新预约与路线：最后三晚住京都，12/4集中洛北／八濑；大阪往返旧版交通增量与通票回本算法不再适用。</p><div class="small-cards">'+STAYS.map(x=>'<article class="utility"><h3>'+esc(x.name)+'</h3><b>'+esc(x.dates)+'</b><p>'+esc(x.note)+'</p></article>').join('')+'</div><div class="foliage-scroll"><table class="foliage-table"><thead><tr><th>日期</th><th>线路</th><th>交通预算</th><th>提醒</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+renderPassOverview()+'<div class="notice">以上为含步行候车的规划预算，不是已查实的逐班时刻。行李日和下雨天可以打车；所有店铺为自选。</div>';}
