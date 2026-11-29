# 每日天气更新

本页旅行期为2026-11-29至2026-12-05，日本时间。天气数据是公开信息；不要读取或复制私人预约、邮件、身份或票证信息。

数据文件：仓库 zhouxixi2-droid/kyoto-autumn-guide 的 main 分支 weather-details.json。公开版与私人版均读取该文件；正常天气更新只改这个JSON，不改JS、不改共享权限，也无需重新发布私人版。

一次更新：
1. 读取当前 weather-details.json 和公开 data.js 的当天行程。已过旅行期则不再写入，并报告行程已结束。
2. 查询日本气象厅最新短期与周间预报（京都260000、奈良290000、大阪270000），按JSON timeDefines、区域和温度站点匹配日期。保留每套原始 reportDatetime。不能用周预报覆盖更近的短期数据。
3. 对当日目的地查日本气象协会 tenki.jp 的1小时／3小时预报，并记录实际发布时刻。京都含市区、岚山与洛北差异；12/2另核龟冈／保津峡，12/4奈良，12/5大阪至关西机场。没有点位预报就注明区域参考，不能把大阪市当机场或把京都市当峡谷。
4. 每日详细信息包括气温、分时降水概率、雨量、风向风速，能核实时列日出日落；若有重要天气警报则核实并写入当天advice。远期仅列日预报与可信度，不编造小时数据。保留不同机构各自数据，不平均或混合；明确缺失值。当天行程建议不擅改已预约时间。
5. 保留 schemaVersion=1、timezone=Asia/Tokyo 和现有days结构。primary字段结构、hourly.rows的time/weather/temp/pop/rain/wind/speed字段须保持兼容。对未更新日期保留原issuedAt，不能只改时间戳伪称新预报。updatedAt是本次实际核对的日本时间。
6. 使用授权GitHub工具按最新main提交创建树和提交，仅更新weather-details.json，更新ref时加expected_sha；若分支已变化，先读取新版本再合并。读取所提交JSON进行校验并确认GitHub Pages部署成功。若获取失败，保留旧数据及时间，不写假更新；报告失败原因。
7. 向用户简报当天天气、是否需要雨具／保暖、与原路线相关的调整建议和更新链接。12/5为最后一次行程天气更新。

兼容结构：days以11.29、11.30、12.01等为键，date为ISO日期，region为点位范围，primary为气象厅数据对象，hourly为分时数据对象或null，advice为字符串数组，scope为覆盖范围说明。primary.periods为time/pop对象数组，rangeHigh/rangeLow可为null或上下界数组。降水概率无数据用null，不能用0代替。
