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
 1:{title:'刷 IC · 不买京阪一日券',summary:'天满桥→东福寺 ¥480＋东福寺→祇园四条 ¥180＋祇园四条／三条→天满桥 ¥490，合计 ¥1,150／人。京阪一日券 ¥1,650，单买省 ¥500／人。',detail:'丹波桥如需换车，在站内换乘，不出闸另买一程。普通特急无需额外特急费；Premium Car 等付费座席另计。商圈之间以步行为主。',sources:['tenma','tofuku','keihan']},
 2:{title:'刷 IC · 京阪一日券不回本',summary:'天满桥→出町柳 ¥550，清水五条→天满桥 ¥490，京阪合计 ¥1,040／人；比 ¥1,650 一日券便宜 ¥610。',detail:'真如堂、南禅寺、天授庵、四条与清水寺之间的巴士、地铁或出租车另付，京阪一日券不覆盖。京都地铁／巴士一日券 ¥1,100；当前少量接驳与步行安排不建议购买，均一区间 ¥230 巴士需坐满5次才回本。',sources:['tenma','keihan','city']},
 3:{title:'JR 刷 IC；三日券可选',summary:'大阪↔京都 JR 往返 ¥1,160／人，京都地铁与出租车另计。不为少量地铁行程买一日券。',detail:'若12/1–12/3维持现有JR路线，可选 ¥3,000 的 JR 关西迷你三日券，估算三天共省 ¥440／人；为覆盖这三天，请到12/1再启用。它不覆盖京阪、叡山或京都地铁／巴士。',sources:['jrKyoto','mini','city']},
 4:{title:'JR 单买；小火车另票',summary:'大阪↔嵯峨岚山 JR 往返 ¥1,920／人；嵯峨岚山→马堀另买 ¥200 单程。观光小火车使用已有车票。',detail:'JR 关西迷你三日券在岚山方向只到保津峡，马堀在范围外。若用该券，建议把嵯峨岚山→马堀整段另买 ¥200 普通票，避免持QR券直接越出范围；已购观光小火车不被通票替代。晚间若选二条逛店，另按实际上下车复算。',sources:['jrSaga','jrUmahori','miniMap','miniRules']},
 5:{title:'刷 IC · 京阪＋叡山联票暂不买',summary:'京桥↔出町柳 ¥1,100＋叡山三段 ¥780＝¥1,880／人；联票 ¥2,100，单买省 ¥220。大阪↔京桥 JR 往返另 ¥360，两种方案都要付。',detail:'叡山按出町柳→八濑比叡山口 ¥280、三宅八幡→一乘寺 ¥280、一乘寺→出町柳 ¥220计算；八濑至莲华寺按步行或打车。若临时增加叡山乘车，额外普通车费超过 ¥220 时再考虑联票；出租车不计入回本。',sources:['kyobashi','eizan','combined','jrKyobashi']},
 6:{title:'刷 IC · 奈良以步行为主',summary:'鹤桥↔近铁奈良普通车往返 ¥1,180／人，近铁一日券 ¥1,900，当前路线单买省 ¥720。大阪↔鹤桥 JR 另付。',detail:'近铁一日券虽包含指定奈良巴士范围，但现有依水园、大佛池、南大门、浮见堂路线主要步行；零星一两程巴士不足以抵消差价。若改成多次坐巴士或增加西之京等远处景点，再重新算。',sources:['naraFare','nara']},
 7:{title:'机场使用单程票',summary:'大阪出发使用单独的机场车票；不为这一天额外买市区交通一日券。',detail:'12/1启用的三日迷你券到12/3结束，不能覆盖12/5机场行程。迷你券即使在有效期内，也不包含HARUKA特急附加费。',sources:['mini']}
};
function passSourceLinks(keys){return keys.map(k=>`<a href="${esc(PASS_SOURCES[k])}" target="_blank" rel="noopener noreferrer">${esc({keihan:'京阪一日券',tenma:'天满桥票价',tofuku:'东福寺票价',kyobashi:'京桥票价',eizan:'叡山票价',combined:'京阪＋叡山联票',city:'京都市交通局',mini:'JR三日券',miniMap:'JR覆盖地图',miniRules:'JR使用规则',nara:'近铁一日券',naraFare:'近铁票价',jrKyoto:'JR京都段查价',jrSaga:'JR岚山段查价',jrKyobashi:'JR京桥段查价',jrUmahori:'JR马堀段查价'}[k])} ↗</a>`).join(' · ');}
function renderDayPassAdvice(i){const p=DAY_PASS_ADVICE[i];if(!p)return '';return `<aside class="day-conditions"><div class="conditions-label"><strong>当天车票 · ${esc(p.title)}</strong><span>11/29核算 · 每位成人</span></div><p>${esc(p.summary)}</p><details><summary>费用范围与使用提醒</summary><p>${esc(p.detail)}</p><p class="conditions-footnote">${passSourceLinks(p.sources)}</p></details><p><button data-view="transport">全部日期与三日券比较 ↗</button></p></aside>`;}
function renderPassOverview(){const rows=[
 ['11/29','京阪3段 ¥1,150','京阪一日券 ¥1,650','刷IC，省 ¥500／人'],
 ['11/30','京阪往返 ¥1,040','京阪一日券 ¥1,650','刷IC，省 ¥610／人'],
 ['12/1','JR大阪↔京都 ¥1,160','少量地铁另付','单买；JR三日券可选'],
 ['12/2','JR大阪↔岚山 ¥1,920；马堀段另 ¥200','小火车使用已有车票','单买；JR三日券可选'],
 ['12/3','京阪＋叡山 ¥1,880；JR另 ¥360','京阪＋叡山联票 ¥2,100；JR另付','刷IC，省 ¥220／人'],
 ['12/4','近铁鹤桥↔奈良 ¥1,180；JR另付','近铁一日券 ¥1,900','刷IC，省 ¥720／人'],
 ['12/5','单独机场车票','市区一日券不适配','按原机场方案']
 ];return `<section class="pass-advice" aria-labelledby="pass-advice-title"><div class="section-top"><div><p class="kicker">TICKETS / 11.29 CHECK</p><h2 id="pass-advice-title">一日券有必要买吗？</h2></div></div><div class="notice"><strong>当前建议：各天直接刷 IC；JR 迷你三日券作为可选。</strong><br>按现有大阪住宿、景区内步行、逛店及部分打车路线核算。下列均为每位成人普通车费；出租车、门票、付费座席与已购观光小火车另计。</div><div class="foliage-scroll"><table class="foliage-table"><caption class="visually-hidden">每日普通车费与通票比较</caption><thead><tr><th>日期</th><th>当前路线车费</th><th>通票比较</th><th>建议</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><th scope="row"><button data-goday="${i+1}">${r[0]} ↗</button></th>${r.slice(1).map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><details class="conditions-details" open><summary>JR 关西迷你三日券 · 用于12/1–12/3可小额节省</summary><p>¥3,000／人，连续3天。现有可覆盖JR车费约 ¥3,440：12/1 ¥1,160＋12/2 ¥1,920＋12/3 ¥360。因此省约 <strong>¥440／人，两人 ¥880</strong>。这是按现有路线的估算；若少坐一程、改走阪急或京阪，节省会减少。</p><p>12/2嵯峨岚山→马堀的 ¥200 不计入可覆盖金额。迷你券范围只到保津峡，建议该段整段另买普通票；加上该段后，三天比较为单买约 ¥3,640，对比通票＋该段 ¥3,200，差额仍为 ¥440。观光小火车、京阪、叡山、地铁与出租车不包含。</p><p>如决定购买，选择12/1开始使用；通过海外旅行商线上购买WEST QR版本，按短期滞在等资格使用。先注册票券，当天再启用；需要联网显示乘车二维码。<strong>为了每人约¥440的差额，不必改变行程。</strong></p><p class="conditions-footnote">${passSourceLinks(['mini','miniMap','miniRules','jrKyoto','jrSaga','jrKyobashi','jrUmahori'])}</p></details><details class="conditions-details"><summary>京都市内一日券 · 什么时候再考虑？</summary><p>地铁／巴士一日券 ¥1,100，不含大阪往返。目前以步行、少量轨道接驳和出租车为主，不建议预先购买。若当天实际改成多次市内乘车，再比较；仅均一区间 ¥230 巴士需5次（¥1,150）才回本。</p><p class="conditions-footnote">${passSourceLinks(['city'])}</p></details><details class="conditions-details"><summary>逐日详细算法与票价来源</summary>${Object.entries(DAY_PASS_ADVICE).map(([i,p])=>`<article class="utility"><h3>${esc(rows[Number(i)-1][0])} · ${esc(p.title)}</h3><p>${esc(p.summary)}</p><p>${esc(p.detail)}</p><p class="conditions-footnote">${passSourceLinks(p.sources)}</p></article>`).join('')}</details><p class="conditions-footnote">核算日：2026-11-29。按官网标价；如第三方券有实际折扣，以结算价重比。此处仅为购买建议，未购买或启用任何票券。</p></section>`;}
