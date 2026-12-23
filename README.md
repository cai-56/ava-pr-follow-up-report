# 给开源维护者的待跟进 PR 周报

[打开周报](https://cai-56.github.io/ava-pr-follow-up-report/) · [12 月 21 日刊](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-21/) · [定时运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/50753654864) · [手动生成](https://github.com/cai-56/ava-pr-follow-up-report/actions/workflows/weekly-report.yml) · [离线核验](examples/verified/)

打开周报，先看仓库和周期下方的首条建议。点编号进入原帖，点「跟进建议与依据」查看审阅、冲突和讨论证据。Markdown、对账文件和样例在「资料与核对」中。

周报通过 [AVA 的 GitHub 数据源](https://ava.antv.vision/zh/documentation/data/online-services/github/)执行[周活动 SQL](weekly-activity.sql) 和[待跟进 SQL](follow-up.sql)。GitHub Actions 每周一北京时间 09:30 计划运行，也能手动换仓。公开页免登录，显示最近成功采集的快照。

## 12 月 21 日刊 · 哪些 PR 还需要人跟进？

统计区间为北京时间 2026 年 12 月 14 日 00:00 至 21 日 00:00，不含结束时刻。下表链接指向当期原件，审阅状态以采集时为准。

| 仓库周报 | 新建 Issue | 新开 PR | 合入 PR | 逐条核对 |
|---|---:|---:|---:|---|
| [Avernet](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-21/reports/avernet.md) | 4 | 314 | 223 | [编号和时间](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-21/reports/avernet-activity-audit.json) |
| [Raft Engine](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-21/reports/raft-engine.md) | 0 | 1 | 1 | [编号和时间](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-21/reports/raft-engine-activity-audit.json) |

- **Avernet** 的 223 条合入中，202 条当周新开，21 条来自往周。优先跟进的 5 条中，4 条已获人工批准但仍有冲突。例如 [#4620 的批准记录](https://github.com/inclusionAI/Avernet/pull/4620#pullrequestreview-6124545081)对应当时的提交，下一步是请作者同步分支、处理冲突，再确认审阅状态。
- **Raft Engine** 本期唯一合入的 [#417](https://github.com/tikv/raft-engine/pull/417) 提交于 12 月 4 日。当周新开的 [#419](https://github.com/tikv/raft-engine/pull/419) 带有首次贡献者标签，采集时仍开放，只有机器人审阅。维护者可先确认谁来做首轮人工评审。

[定时发布原始 ZIP](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-21/AVA-1131-weekly-2026-12-21.zip) · [校验值](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-21/SHA256SUMS.txt) · [同日手动运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/50716902320) · [发布验证记录](VERIFICATION.md)

## [本周变化](https://cai-56.github.io/ava-pr-follow-up-report/#weekly-brief)

交互版可[查看仍开放的新 PR](https://cai-56.github.io/ava-pr-follow-up-report/?repo=avernet&outcome=open#outcomes)或[切换到首次贡献者案例](https://cai-56.github.io/ava-pr-follow-up-report/?repo=raft-engine)，内容随最新一期更新。

**[GPT-Vis 换仓实跑](examples/gpt-vis-2026-12-14/report.md)** · [Actions 运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/49711621378) · [对账文件](examples/gpt-vis-2026-12-14/activity-audit.json)

12 月 14 日刊有 10 条合入，分为新增功能 4 条、问题修复 3 条、文档 1 条和其他 2 条。[#458 的普通评论](https://github.com/antvis/GPT-Vis/pull/458#issuecomment-7274566196) 提到了超长标签、字符切分和字体测量。采集时未见正式人工审阅，周报把评论与当前提交分别列出，建议先向作者确认处理进度。

展开「新增功能」「问题修复」「文档」「其他」，可查看该组的全部合入 PR 和原帖。分类先看标题前缀，如 `feat`、`fix`、`docs`，再看标签能否确定唯一类别。未能确定的一律列入其他。合入不代表已发布。[分类规则](src/weekly-brief.mjs)

新建 Issue 最多展示三条。优先列出仍开放的记录，再按评论数和创建时间降序排列。即使没有合入，也能像 [Raft Engine](https://cai-56.github.io/ava-pr-follow-up-report/?repo=raft-engine#weekly-brief) 一样直接读到新问题。每周自动生成这部分，人工精选的源码解读另列。

## [历期周报](https://cai-56.github.io/ava-pr-follow-up-report/archive/)

首页打开就能读到两个仓库的统计周期、三项活动数字和优先跟进建议。交互版载入后可以切换仓库和筛选 PR。网络较慢、脚本被拦截或数据请求失败时，摘要、原帖链接和下载入口仍可使用。

每个刊期都有固定地址。可对照 [12 月 7 日刊](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-07/)、[12 月 14 日刊](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-14/) 和 [12 月 21 日刊](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-21/)，查看连续三周的合入构成和维护建议。刊期是统计截止日，采集和发布时间另列。

### 12 月 14 日刊 · 定时发布归档

[阅读两库周报](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-14/) · [三条精选 PR 解读](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-14/#weekly-highlights) · [下载原始归档 ZIP](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-14/AVA-1131-weekly-2026-12-14.zip) · [逐条复核](archive/2026-12-14/)

12 月 7 日至 14 日，Avernet 合入了 176 条 PR，其中 161 条当周新开，15 条来自往周。Raft Engine 当周没有合入 PR，仍有首次贡献者等待跟进。点击归档中的数字可查看对应的 GitHub 查询。

归档保留[定时运行原件](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/49331742923)。三条解读于 12 月 15 日补充。首页刷新时开放状态可能变化，归档保留采集时的快照。

## 读一份真实周报

[Avernet 这期](examples/verified/avernet/report.md)在北京时间 2026 年 11 月 30 日至 12 月 7 日新开 **294** 条 PR、合入 **212** 条。按编号求交，**197** 条在当周新开并合入，其余 **15** 条合入来自更早的提交。因此 212 ÷ 294 不能表示这批新 PR 的当周合入比例。

| 12 月 12 日采集时，这 294 条 PR 去了哪里？ | 数量 | 原帖示例 |
|---|---:|---|
| 仍开放，可能已有评审 | 57 | [#4612](https://github.com/inclusionAI/Avernet/pull/4612) |
| 当周合入 | 197 | [#4572](https://github.com/inclusionAI/Avernet/pull/4572) |
| 周后合入 | 13 | [#4623](https://github.com/inclusionAI/Avernet/pull/4623) |
| 关闭未合入 | 27 | [#4590](https://github.com/inclusionAI/Avernet/pull/4590) |

点击公开页去向图下的非零数字可列出该组原帖，复制地址即可分享当前仓库和分组。链接跟随每期更新，复核上表请用[当次对账文件](examples/verified/avernet/activity-audit.json)和[运行记录](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/48981629321)。

**先看哪一条？** 当次 Avernet 五条优先项中，前面三条已确认有合并冲突。[#4064](https://github.com/inclusionAI/Avernet/pull/4064) 已请求审阅，值得先确认首轮安排。换到 [Raft Engine](examples/verified/raft/report.md)，首次贡献者的 [#417](https://github.com/tikv/raft-engine/pull/417) 已有[人工批准](https://github.com/tikv/raft-engine/pull/417#pullrequestreview-6311319313)，采集时仍带 `needs-1-more-lgtm` 标签，需要确认谁能补充审阅。

### 快速复核

- [antvis/AVA 实跑](examples/verified/ava/report.md)只改仓库名即可复用。10 条新 PR 中有 3 条仍开放，未达到长期未更新或首次贡献者筛选条件，行动清单为空。
- [真实空周](examples/verified/empty/report.md)用 `tikv/raft-engine`、`week_end=2026-11-09` 和 `first_contributor_label=first-time-contributor`。新增 Issue、PR 和合入均为 0，采集时仍有 15 条去重后的待跟进记录。[建仓前的窗口](examples/verified/pre/report.md)单独说明，不报零。
- 克隆仓库后可直接运行 `node --test test/receipts.test.mjs`，无需令牌、网络或安装依赖。该命令校验五次 Actions 的文件摘要并从事件明细复算分类。重新读取 GitHub 请按下节运行。
- [提前定时运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/47906144937)验证了自动触发。首轮 Issue 漏计的原因和[更正记录](VERIFICATION.md#12-月-8-日定时验收及计数更正)保留在验证文档。

## 运行周报

在 GitHub 的 **Actions → Weekly PR follow-up report → Run workflow** 手动运行。

- `repository` 填公开的 `owner/name`。留空时使用仓库变量 `REPORT_REPOSITORY`，默认 `inclusionAI/Avernet`。
- `week_end` 填北京时间的周一日期 `YYYY-MM-DD` 以复跑该周。留空时使用最近已结束的完整自然周。
- `first_contributor_label` 可填目标仓库用于标识首次贡献者 PR 的标签。定时运行或手动沿用默认仓库时，可以设置仓库变量 `REPORT_FIRST_CONTRIBUTOR_LABEL`。手动切换仓库时，请按需填写该仓库自己的标签。
- 勾选 `publish_dashboard` 会手动刷新公开页面上的两个示例仓库。公开页面使用最近一个完整自然周和当次采集的开放 PR 快照。任意仓库的报告都可单独生成至 Actions 产物。

定时运行是每周一北京时间 09:30（UTC 01:30）。运行页面的 Summary 显示计数，Artifacts 中的 `weekly-pr-follow-up` 包含完整 `report.md`。 [Workflow](.github/workflows/weekly-report.yml)

本项目的公开站点从 [weekly-archive 数据分支](https://github.com/cai-56/ava-pr-follow-up-report/tree/weekly-archive/weeks) 读取旧刊。北京时间周一手动发布只刷新首页，给可能延迟的定时运行保留当期归档位置。周二起如仍缺本期归档，手动发布也可补存，来源标为手动发布。

含新归档的页面部署成功后，独立的 `retain` 任务追加当期两份 Markdown、对账 JSON、发布快照、来源说明、ZIP 和 SHA-256 清单。同周再次发布只刷新首页，历史解读可随校订更新。读取历史数据或核验失败会阻止发布。只有归档任务需要写入本仓库，查询任务仍为只读。单独换仓生成周报无需数据分支。

本地需要 Node.js 22.13 或更高版本。安装依赖后运行 `npm test` 和 `npm run report`，周报写入 `output/report.md`。

```powershell
npm ci
npm test
$env:REPORT_REPOSITORY = 'inclusionAI/Avernet'
npm run report
```

公开仓库可以匿名查询，遇到限流时可在本地提供 `GH_TOKEN` 或 `GITHUB_TOKEN`。在 Actions 中默认使用运行自带的令牌。固定 `@antv/ava@4.0.6`，数据装载使用 AVA GitHub 数据源，统计和筛选均由 AVA 的 DuckDB 引擎执行。 [数据源文档](https://ava.antv.vision/zh/documentation/data/online-services/github/)

## 周期与输出

统计周期采用北京时间上一个完整自然周，周一 00:00（含）到本周一 00:00（不含）。例如 2026 年 12 月 4 日手动运行，周期是 11 月 23 日 00:00 至 11 月 30 日 00:00，北京时间。对应 SQL 的 UTC 时间是 `2026-11-22 16:00:00` 至 `2026-11-29 16:00:00`。`weekly-activity.sql` 分别按创建时间统计新建 Issue 和 PR，按合入时间统计合入 PR。周报展示最近合入的最多五条及 GitHub 原帖，完整合入编号与时间在对账文件中。

行动清单使用本次 AVA 采集的 GitHub 快照。以采集完成时的 UTC 时间计算静置天数，按完整 24 小时取整。周报同时标出统计周期与采集时间，历史周重跑时行动清单反映重跑时的开放记录。PR 在采集期间状态变化时，公开原帖上的状态也可能与快照不同。

| 指标 | SQL 口径 | 建议动作 |
| --- | --- | --- |
| 长期未更新 | `state = 'open'`、`is_draft IS FALSE`、距离最后更新至少 14 天（含） | 回看更新记录，补充下一步或请相关人员跟进 |
| 首次贡献者 | 开放 PR 中，`author_is_bot IS FALSE`，且 GitHub 作者关系为 `FIRST_TIME_CONTRIBUTOR` 或 `FIRST_TIMER`，或 PR 带有已配置的仓库标签。包含草稿并显示其状态 | 回看讨论，确认贡献者是否得到明确的下一步 |

周报把已经存在的积压和本期值得新关注的 PR 分开。本期满 14 天未更新按「最后更新时间 + 14 天」落在统计周期内计算，且该 PR 在采集时仍开放、非草稿。本期新开的首次贡献者 PR 按创建时间落在周期内计算，且采集时仍开放。页面可用「本期新关注」筛出这两类。

### [优先跟进如何从 12 条候选选出 5 条](https://cai-56.github.io/ava-pr-follow-up-report/?repo=avernet#priority-reviews)

1. **选取候选。** 优先取本期新开的首次贡献者 PR，再取本期满 14 天未更新的非草稿 PR、其他首次贡献者 PR 和其他积压。同组沿用完整清单的顺序，最多取 12 条。
2. **核实进度。** 每批最多查 4 条 PR，分别读取当前提交、合并状态、正式审阅和普通评论。正式结论以其他人工审阅者各自最后的有效决定为准，分开标明旧提交的结论、待处理的审阅请求和当前提交的批准。最多附两条当前批准的原帖链接。
3. **展示下一步。** 排除复查时已关闭或合入的候选。优先选择已核实的项目，同组依次看当前修改请求、已批准但有冲突的 PR、明确的讨论建议、其他当前批准或人工审阅反馈、其余冲突、旧结论和待审请求。证据相同时优先人工提交、合并状态已返回的项。机器人提交仍可入选。最多展示 5 条，首条与「建议先看」一致。其余候选可在列表下方展开，完整清单保留 AVA 采集时的全部命中项。[筛选规则](src/priority.mjs)

若多条入选 PR 的下一步完全相同，网页和 Markdown 只写一次共同建议。点网页中的编号可定位到各自的标题和证据。合并建议保留原来的优先顺序，每条 PR 的原始动作也保留在 JSON 中。

普通评论另查 PR 会话。跳过机器人、作者自己的初始说明、命令和简短致谢，展示其他用户最近一条有效评论的摘录、时间和原帖。对明确的修改措辞，结合后续作者回复、当前提交的提交者时间，提示确认进度、查看回复或核对新改动。时间比较使用评论的最后更新时间，提交时间无法证明实际推送时间或问题已经解决。评论按固定规则筛选，可能漏掉隐含意见，不能代替正式审阅。每项最多读取三页评论，每页 100 条，未核齐时显示提示并保留正式审阅状态。[讨论规则](src/discussion.mjs)

GitHub 确认开放且非草稿的 PR 存在合并冲突时，周报保留审阅状态，将下一步改为先处理冲突，并附上 GitHub 合并状态链接。GitHub 还在计算合并状态时，周报稍后再读一次。仍无结论就标明待确认。审阅与合并信息读取于 AVA 快照之后。若审阅数据无法完整读取，该项标记为「审阅状态待核实」，并保留原帖链接。

完整清单先列长期未更新项，再按更新时间由早到晚、PR 编号升序排列。记录同时满足两项时保留一行并显示两个命中原因。通过仓库标签命中时，报告会注明标签名。仅有作者关系 `NONE` 或未知关系的 PR 需要具备已配置的标签才能命中首次贡献者条件。

报告头包含仓库名、统计周期、采集时间及新建 Issue／PR 数。清单输出 PR 编号和标题、GitHub 原帖链接、作者、作者关系、草稿状态、创建时间、最后更新时间、完整静置天数及命中原因。`html_url` 缺失时用已验证的仓库名和编号组成 PR 链接，其他可空字段显示「未知」。成功查询但周期计数均为零时显示「本周没有新开的 Issue 或 PR」，仍生成待跟进快照。如果两个行动筛选均为空，显示「当前没有符合条件的待跟进 PR」。加载、执行失败或结果被截断时让任务失败，并保留错误供重跑。

## 如何判定去向和优先项

- 新增 Issue、新增 PR 和合入 PR 都用同一时间窗独立读取 GitHub Search，按编号和事件时间逐条核对。分页不完整、编号或时间不符会阻止发布。当前仓库的对账 JSON 可从公开页下载，也保存在 Actions 的 `weekly-pr-follow-up` 产物中。
- 新开 PR 按采集时读取到的状态分组。已合入用 `merged_at` 与周一截点比较。仍开放含草稿。关闭未合入使用当前关闭时间，无法还原全部关闭和重开过程。若 AVA 与 Search 读到的状态或相关时间有差异，保留核对过的创建事件，并把去向单列为「状态待核」。仓库在周中建立时标出建仓时间。
- 审阅信息未核齐的候选只能在已核实项不足时补位，并标明待核实。全部待核或没有可跟进项时，首屏显示「暂无建议」和原因。已批准的 PR 若有冲突，建议先同步分支，再确认审阅和其他合入条件。工具只读，不代替维护者发评论或分派工作。
- 「本周值得看」的解读和来源限定仓库、周次与已对账合入编号。换周后不沿用旧解读，可从[精选归档](https://cai-56.github.io/ava-pr-follow-up-report/reports/highlights.md)查阅。自动统计和跟进建议每期独立生成。

## 查询与验证

- [行动清单 SQL](follow-up.sql) 查询开放 PR。 [周活动 SQL](weekly-activity.sql) 按 UTC 半开区间统计新记录。AVA 连接配置的 `since` 设为周期开始前一秒，以读取全部开放记录及该时间之后更新的关闭记录。
- [验证记录](VERIFICATION.md) 包含 Avernet 实测、GitHub 对账、空周期和时间边界验证。GitHub 选题登记可查看 [AVA #1131 留言](https://github.com/antvis/AVA/issues/1131#issuecomment-7405408965)。
- AI 用于辅助拟定查询、编写生成脚本和 workflow、设计验收用例。结果由 AVA 实跑，再用 GitHub 原帖、REST 或 GraphQL 数据分别核对。仓库内测试覆盖统计周期边界、空周、PR 筛选和 Markdown 渲染。
