# 周报验证记录

## 2026 年 12 月 21 日 · 双仓定时发布

北京时间 09:30 计划运行的 [第 45 次工作流](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/50753654864) 于 15:43:32 在 `main` 由 `schedule` 触发，15:45:45 完成，首次运行成功。[报告生成](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/50753654864/job/156616090297)、[Pages 部署](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/50753654864/job/156616729928) 和[归档](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/50753654864/job/156616977807)均成功。[上午手动刷新](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/50716902320)保留了本期归档位置。[原始快照](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-21/reports.json)的 `runUrl` 与[数据分支提交](https://github.com/cai-56/ava-pr-follow-up-report/commit/132afb74c1cfe7a260c832aa73bf1afcf7a738b5)均指向下午的定时运行。

12 月 23 日按[当期周报](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-21/)中的六条 GitHub 查询重新分页核对。北京时间 12 月 14 日 00:00 至 21 日 00:00（不含），Avernet 新建 Issue、新开 PR、合入 PR 分别为 4、314、223，Raft Engine 分别为 0、1、1。每条事件的编号和时间均与当期对账文件一致。Avernet 的新增功能 76 条、问题修复 135 条、文档 2 条、其他 10 条，合计 223 条，按编号检查无重复、无遗漏。

[校验清单](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-21/SHA256SUMS.txt)覆盖六个原始文件和归档 ZIP。下载到同一目录后，每个文件都可按清单核验。ZIP 的 SHA-256 为 `9e85e25ec4e0b3b93259b0b7da958321e5888c43667daff1fa0ef99f007df15c`。

## 2026 年 12 月 23 日 · 评论摘录回归

在仓库根目录执行 `node --test test/discussion.test.mjs`。用构造的评论验证 `Node <18 或 >22`、`@antv/ava@4.0.7` 等文本，检查 JSON 中的原文和 Markdown、Actions 摘要中的转义。独立的用户提及、引用和围栏代码继续过滤。此次修复用于后续生成，12 月 21 日的原件保持不变。

## 2026 年 12 月 16 日 · 自动摘要和普通评论

[GPT-Vis 手动运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/49711621378) 在功能分支 [6890c9f](https://github.com/cai-56/ava-pr-follow-up-report/commit/6890c9f7754b838331d3e806c0d4de1ead594502) 上执行，未刷新公开双仓页。[周报](examples/gpt-vis-2026-12-14/report.md) 和[对账 JSON](examples/gpt-vis-2026-12-14/activity-audit.json) 取自该次 Actions 产物。下载的 ZIP 文件 SHA-256 为 `4c4f89cb8ccc5c7730c23a2acbede4ed650ba910b52be7b259a2d8153e6c1e74`。

北京时间 12 月 7 日至 14 日零点前，新建 [Issue #475](https://github.com/antvis/GPT-Vis/issues/475) 和 13 条 PR，合入 [#476 至 #485 共 10 条](https://github.com/antvis/GPT-Vis/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-12-06T16%3A00%3A00Z..2026-12-13T15%3A59%3A59Z)。三组事件的编号与时间均和本地复核一致。#458 属于跨周积压，[普通评论](https://github.com/antvis/GPT-Vis/pull/458#issuecomment-7274566196) 和[当时的提交](https://github.com/antvis/GPT-Vis/pull/458/commits/a3ff78196c3c8e7f22da1d1dde16d55c44f81399) 分别提供讨论内容和时间依据。

本地另测了 antvis/AVA 的 11 条合入、Raft Engine 仅新增 [#418](https://github.com/tikv/raft-engine/issues/418) 的一周，以及 11 月 2 日至 9 日的真实空周。历史归档保留当次发布原件。

## 2026 年 12 月 15 日 · 历期周报与静态摘要

[12 月 7 日刊](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-07/)使用 [12 月 12 日的手动发布快照](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/48982907203)，[12 月 14 日刊](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-14/)保留[定时发布快照](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/49331742923)。两期均按编号与时间复核新增 Issue、新增 PR 和合入 PR。两期 Avernet 的三项数字分别为 9、294、212 和 12、247、176，Raft Engine 分别为 0、1、0 和 1、0、0。

- 安装依赖后运行 `node --test test/dated-archive.test.mjs test/weekly-snapshots.test.mjs`。覆盖跨年排序、同周刷新、空周、校验失败与历史原件保留。进入数据分支中某一期的目录，可以用 `sha256sum -c SHA256SUMS.txt` 检查文件。
- 本地浏览器分别阻断 `dashboard.js`、阻断 `reports.json` 和停用 JavaScript，确认摘要、六个 GitHub 统计链接及两期归档均可访问。恢复正常加载后检查仓库切换、去向列表、按编号搜索及精选解读。

## 2026 年 12 月 12 日 · 同周新开与合入

[五次 Actions 原始产物和复核方法](examples/verified/)覆盖三个公开仓库的同周报告、真实空周和建仓前窗口。新增 Issue 和 PR 对账同时检查编号和创建时间。合入对账继续检查编号和合入时间。四类去向按每一条新 PR 的状态和事件时间计算，前五项中另选一条显示可执行的下一步。

以 [Avernet](examples/verified/avernet/report.md) 为例，2026 年 11 月 30 日至 12 月 7 日（北京时间，结束时刻不含）共有 294 条新建记录，其中 197 条当期合入。另有 15 条合入来自更早提交，包括 [#3997](https://github.com/inclusionAI/Avernet/pull/3997)。12 月 12 日的未关闭数量仅对应当时的采集快照。

**修正空周口径。** 早期测试使用的本仓库于 12 月 4 日建立。11 月 30 日结束的窗口没有覆盖仓库存续时间。旧文件仅作为流程调试记录，空周验收请用 [Raft Engine 11 月 2 日至 9 日](examples/verified/empty/report.md)。公开页原空周下载地址已指向该样例。

## 2026 年 12 月 4 日 · 首轮查询验证


环境为 Node.js `22.23.1`、`@antv/ava@4.0.6`、AVA 的 `github` 数据源和 `duckdb-sql` 引擎。源配置使用统计周期起点前一秒作为 `since`。GitHub 原记录使用原帖或公开 API 独立核对。

## 数据表

用 `ava schema` 实际读到 `issues` 和 `pull_requests`。两表均以 `number` 为主键，`number` 为 `INTEGER`，`title`、`author` 和 `html_url` 为 `VARCHAR`，`state` 为含 `closed`、`open` 的枚举，`author_association` 为含 `FIRST_TIMER` 和 `FIRST_TIME_CONTRIBUTOR` 的枚举，`author_is_bot` 为 `BOOLEAN`，`created_at` 和 `updated_at` 为 UTC `TIMESTAMP`。`pull_requests.is_draft` 为可空 `BOOLEAN`。这些是首轮使用的字段。后续运行也使用了标签、关闭和合入时间。 [AVA GitHub 数据源](https://ava.antv.vision/zh/documentation/data/online-services/github/)

## `inclusionAI/Avernet` 首个样例

采集完成于北京时间 16:15:48（UTC 08:15:48）。AVA SDK 实际执行 `source`、`schema`、最小 `SELECT` 和两份准备 SQL。CLI 多次达到 110 秒的 GitHub 分页时限。成功的本地 SDK 验证为 GitHub 公开 REST 请求增加了单次超时和进程内重试缓存，本次成功运行用时约 102 秒，所有 12 页均为这次运行直接从 `api.github.com` 取得的 HTTP 200。表的装载及 SQL 执行均由 AVA 完成。 [AVA API](https://ava.antv.vision/zh/documentation/reference/api/)

- 快照有 347 个开放 PR，`follow-up.sql` 返回 175 个长期未更新的非草稿 PR，首次贡献者条件命中 0 个。347 个开放 PR 的总数也与 GitHub 搜索结果一致。 [GitHub 开放 PR](https://github.com/inclusionAI/Avernet/pulls?q=is%3Apr+is%3Aopen)
- 对照使用 GitHub GraphQL 的 `pullRequests` 按 `updatedAt` 升序读取 200 个去重开放 PR，末条更新时间晚于静置上限 `2026-11-20 08:15:48` UTC，直接对 `isDraft` 和 `updatedAt` 应用同一规则，结果也是 175 个。复查时 GraphQL 返回 346 个开放 PR。GitHub 搜索的 `draft:false updated:<=…` 返回 177 个，验收复核采用逐条读取 PR 字段的 GraphQL 结果。 [GitHub GraphQL 仓库参考](https://docs.github.com/en/graphql/reference/repos#repository)
- 北京时间 11 月 23 日 00:00 至 11 月 30 日 00:00 的 `weekly-activity.sql` 返回 `new_issues=22`、`new_prs=251`。GitHub 搜索 API 用同一窗口分别返回 22、251，均未标记结果不完整。 [GitHub Issue 对照](https://github.com/inclusionAI/Avernet/issues?q=is%3Aissue+created%3A2026-11-22T16%3A00%3A00Z..2026-11-29T15%3A59%3A59Z) · [GitHub PR 对照](https://github.com/inclusionAI/Avernet/pulls?q=is%3Apr+created%3A2026-11-22T16%3A00%3A00Z..2026-11-29T15%3A59%3A59Z)
- 下列抽样记录的编号、状态、草稿标记、作者、作者关系、创建时间、最后更新时间和原帖链接均与 `gh api repos/inclusionAI/Avernet/pulls/<number>` 相符。两条都是 `open`、`draft=false`、`author_association=NONE`，在快照时均已超过 14 天。

| PR | 作者 | GitHub 最后更新时间（UTC） | AVA 静置天数 |
| --- | --- | --- | ---: |
| [#892](https://github.com/inclusionAI/Avernet/pull/892) | `chenxushao` | `2026-08-10 02:22:42` | 116 |
| [#954](https://github.com/inclusionAI/Avernet/pull/954) | `qiudl` | `2026-08-12 13:51:31` | 113 |

## `antvis/AVA` 对照

北京时间 16:02:40 至 16:03:08 完成加载，用最小查询读到 #1134。AVA 的 `number=1134`、`state=open`、`is_draft=false`、`author=DoubleCore`、`author_association=CONTRIBUTOR`、`updated_at=2026-12-04 02:48:11` UTC 及原帖链接，分别与 GitHub API 的 `number`、`state`、`draft`、`user.login`、`author_association`、`updated_at` 和 `html_url` 相符。 [PR #1134](https://github.com/antvis/AVA/pull/1134) · [原始 API 记录](https://api.github.com/repos/antvis/AVA/pulls/1134)

- 两份准备 SQL 都执行成功。按该时点采集的 5 个开放 PR，两个行动条件的命中行均为 0。
- 北京时间 11 月 23 日至 11 月 30 日半开区间的结果是 `new_issues=3`、`new_prs=3`。GitHub 搜索分页接口分别返回 Issue #1124、#1125、#1126 和 PR #1127、#1128、#1129，均未标记结果不完整。 [GitHub Issue 对照](https://github.com/antvis/AVA/issues?q=is%3Aissue+created%3A2026-11-22T16%3A00%3A00Z..2026-11-29T15%3A59%3A59Z) · [GitHub PR 对照](https://github.com/antvis/AVA/pulls?q=is%3Apr+created%3A2026-11-22T16%3A00%3A00Z..2026-11-29T15%3A59%3A59Z)

## 空周期与边界

- `weekly-activity.sql` 在仓库创建前的周期实测返回一行 `new_issues=0`、`new_prs=0`。`follow-up.sql` 的真实空清单返回 `data: []` 和 `rowCount: 0`。
- 在 AVA 中用 SQL `VALUES` 构造固定边界样例，实际返回三行。14 天整的开放非草稿命中静置，一个同时符合静置和首次贡献的 PR 只出现一次，首次贡献者的开放草稿命中首次贡献条件。差一秒到 14 天的 PR、普通草稿、已关闭 PR、已标记机器人和作者关系未知的草稿均排除。窗口边界样例返回 `new_issues=1`、`new_prs=1`，验证了起点计入、终点排除。

## 首次 GitHub Actions 交付

- 以 Avernet 手动运行成功，周期为北京时间 2026 年 11 月 23 日 00:00 至 11 月 30 日 00:00。首期周报显示新建 Issue 22 个、新建 PR 251 个，和上述 GitHub 搜索核对一致。16:36:28 的快照显示长期未更新且非草稿的 PR 176 个，首次贡献者开放 PR 0 个。仓库中的样例来自本次运行产物。 [成功运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/47298927493) · [首期周报](examples/avernet-2026-11-30.md)
- 用同一 workflow 手动切换到 `cai-56/ava-pr-follow-up-report`，设置 `week_end=2026-11-30`。运行成功并生成完整 Markdown，两个周活动计数均为 0，行动清单为 0 条。GitHub 搜索在相同的截止窗口内返回 0 个新 Issue 和 0 个新 PR，均标记为完整结果。 [原始 Markdown](examples/empty-week-2026-11-30.md) · [换库与空周运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/47299081461) · [GitHub Issue 对照](https://github.com/cai-56/ava-pr-follow-up-report/issues?q=is%3Aissue+created%3A2026-11-22T16%3A00%3A00Z..2026-11-29T15%3A59%3A59Z) · [GitHub PR 对照](https://github.com/cai-56/ava-pr-follow-up-report/pulls?q=is%3Apr+created%3A2026-11-22T16%3A00%3A00Z..2026-11-29T15%3A59%3A59Z)

## 12 月 7 日优先跟进与首次贡献者验证

- Avernet 在北京时间 11 月 30 日至 12 月 7 日的周期内统计到 9 个新 Issue 和 294 个新 PR。GitHub 搜索 API 按相同时间窗口返回 9 和 294，均标记为完整结果。开放 PR 快照的首屏列出 5 条带原帖和建议动作的 PR，完整表格保留 177 条。 [运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/47730045601) · [周报](examples/avernet-2026-12-07.md) · [GitHub Issue 对照](https://github.com/inclusionAI/Avernet/issues?q=is%3Aissue+created%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z) · [GitHub PR 对照](https://github.com/inclusionAI/Avernet/pulls?q=is%3Apr+created%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z)
- Raft Engine 以同一周为统计周期，设置 `first_contributor_label=first-time-contributor`。AVA 找到 4 个开放 PR 命中该标签，分别是 #397、#408、#389、#417。GitHub 搜索 API 在开放 PR 中返回相同的 4 个编号，均为普通用户，作者关系字段均为 `NONE`。其中 #417 也由 GitHub 搜索确认是该作者在仓库中唯一可见的 PR。 [运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/47730044185) · [周报](examples/raft-engine-2026-12-07.md) · [仓库标签](https://github.com/tikv/raft-engine/labels/first-time-contributor) · [PR #417](https://github.com/tikv/raft-engine/pull/417)
- 两份公开样例来自对应运行的原始 Markdown 产物，下载时核对了 Actions 提供的 SHA-256。测试覆盖优先项排序、5 条上限、完整表格保留、标签精确匹配和机器人排除。

## 本期新关注的独立对照

以北京时间 2026 年 11 月 30 日 00:00 至 12 月 7 日 00:00 为统计周期。把这个窗口往前移 14 天，用 GitHub 搜索限定开放、非草稿 PR 的最后更新时间。这样可独立核对 AVA SQL 计算的「本期满 14 天」清单。

- Avernet 采集时有 177 个长期未更新的非草稿 PR，其中 34 个在本期满 14 天。AVA SQL 返回的 34 个 PR 编号与 GitHub 搜索逐项一致。以 [#4022](https://github.com/inclusionAI/Avernet/pull/4022) 为例，最后更新为 2026 年 11 月 15 日 17:50:16 UTC，满 14 天是北京时间 11 月 30 日 01:50:16，落在该期。 [GitHub 对照](https://github.com/inclusionAI/Avernet/pulls?q=is%3Apr+is%3Aopen+draft%3Afalse+updated%3A2026-11-15T16%3A00%3A00Z..2026-11-22T15%3A59%3A59Z)
- Raft Engine 的同口径 GitHub 对照返回 #351、#318、#284，与 AVA SQL 的结果逐项一致。把创建时间限定在本期并筛选开放 PR 的首次贡献者标签，得到 [#417](https://github.com/tikv/raft-engine/pull/417)。它在北京时间 12 月 4 日 23:45:23 创建，是 AVA SQL 筛出的唯一本期新开的首次贡献者 PR。优先列表将它放在首位，便于确认贡献者是否已收到首轮反馈。 [满 14 天对照](https://github.com/tikv/raft-engine/pulls?q=is%3Apr+is%3Aopen+draft%3Afalse+updated%3A2026-11-15T16%3A00%3A00Z..2026-11-22T15%3A59%3A59Z) · [首次贡献者对照](https://github.com/tikv/raft-engine/pulls?q=is%3Apr+is%3Aopen+label%3Afirst-time-contributor+created%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z)
- 测试覆盖满 14 天恰好落在周期起点、结束前一秒和结束时，以及首次贡献者 PR 分别在起点和终点创建。两类均按起点包含、终点排除计算。

可在[公开周报](https://cai-56.github.io/ava-pr-follow-up-report/)切换仓库，选择「本期新关注」，再打开 PR 原帖复核。

## 前五条审阅状态的十条原帖复核

复核于北京时间 2026 年 12 月 7 日进行。选用 Avernet 和 Raft Engine 当期各自的前 5 条。对每条单独读取 GitHub 的 PR 详情及完整 Reviews，核对仍在等待的请求、人工评审状态与提交 SHA。上一版建议按首次贡献或静置时长生成，因此同组条目收到相同建议。

| 样例 | GitHub 原帖证据 | 新版状态和下一步 |
| --- | --- | --- |
| Avernet [#4022](https://github.com/inclusionAI/Avernet/pull/4022) | 3 项待审阅请求，无正式人工审阅。 | 等待首轮人工审阅。核对请求及审阅安排。 |
| Avernet [#4025](https://github.com/inclusionAI/Avernet/pull/4025) | 2 项待审阅请求，无正式人工审阅。 | 等待首轮人工审阅。核对这两项请求。 |
| Avernet [#4038](https://github.com/inclusionAI/Avernet/pull/4038) | 5 项待审阅请求，无正式人工审阅。 | 等待首轮人工审阅。确认首轮安排。 |
| Avernet [#4062](https://github.com/inclusionAI/Avernet/pull/4062) | 4 项待审阅请求，已有的一条正式评论来自 [Codex 机器人](https://github.com/inclusionAI/Avernet/pull/4062#pullrequestreview-5920013653)。 | 等待首轮人工审阅。查看当前请求。 |
| Avernet [#4064](https://github.com/inclusionAI/Avernet/pull/4064) | 4 项待审阅请求，无正式人工审阅。 | 等待首轮人工审阅。查看当前请求。 |
| Raft Engine [#417](https://github.com/tikv/raft-engine/pull/417) | 当前提交已有 [tabokie 的批准](https://github.com/tikv/raft-engine/pull/417#pullrequestreview-6202473922)。请求 LykxSassinator 审阅，原帖标记还需 1 次 LGTM。 | 已有人工批准，仍待审阅。查看现有审阅请求。 |
| Raft Engine [#351](https://github.com/tikv/raft-engine/pull/351) | 无待审阅请求，无正式人工审阅。 | 未见正式人工审阅。先核对原帖再决定是否分配。 |
| Raft Engine [#318](https://github.com/tikv/raft-engine/pull/318) | 无待审阅请求，无正式人工审阅。 | 未见正式人工审阅。先核对原帖再决定是否分配。 |
| Raft Engine [#284](https://github.com/tikv/raft-engine/pull/284) | 无待审阅请求，无正式人工审阅。 | 未见正式人工审阅。先核对原帖再决定是否分配。 |
| Raft Engine [#397](https://github.com/tikv/raft-engine/pull/397) | 无待审阅请求，正式评审评论来自 [CodeRabbit 机器人](https://github.com/tikv/raft-engine/pull/397#pullrequestreview-4215732697)。 | 未见正式人工审阅。先核对讨论及检查结果。 |

十条公开样例的证据和判定逐项一致。修改请求、旧提交审批、撤销、草稿、合入与接口失败另由回归测试覆盖。 [判定与接口测试](test/review-status.test.mjs)

## 合并冲突优先于继续审阅

2026 年 12 月 7 日核对 Raft Engine 优先清单。GitHub PR 详情在 #351、#318、#284 上给出 mergeable=false 和 mergeable_state=dirty。三条仍保留「未见正式人工审阅」的记录，并指出应先处理合并冲突，再确认审阅安排。 [#351 合并状态](https://api.github.com/repos/tikv/raft-engine/pulls/351) · [#318 合并状态](https://api.github.com/repos/tikv/raft-engine/pulls/318) · [#284 合并状态](https://api.github.com/repos/tikv/raft-engine/pulls/284)

#417 的 mergeable=true，当前有人工批准和待审阅请求。#397 的 mergeable=true，原帖仍开放。两条保持各自的审阅建议。Avernet 当次返回 mergeable=null 的条目继续显示审阅建议，GitHub 的合并状态稍后才会算出。测试覆盖三类响应，以及审阅接口失败时仍保留已确认的冲突。 [#417 审批](https://github.com/tikv/raft-engine/pull/417#pullrequestreview-6202473922) · [#397 合并状态](https://api.github.com/repos/tikv/raft-engine/pulls/397) · [GitHub 合并状态说明](https://docs.github.com/en/rest/pulls/pulls#get-a-pull-request)

## 12 月 8 日定时验收及计数更正

北京时间 2026 年 12 月 8 日，默认分支的 `schedule` 事件成功完成 `report` 和 `deploy`。原始产物中 Avernet 的新增 Issue 为 0，而 GitHub 同期记录为 9 条。为工作流补上 `issues: read` 后，手动运行同一周期，测试、AVA 查询和 Pages 发布均成功。 [提前定时运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/47906144937) · [修复 PR](https://github.com/cai-56/ava-pr-follow-up-report/pull/13) · [更正发布](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/47966483270)

复核窗口为北京时间 11 月 30 日 00:00（含）至 12 月 7 日 00:00（不含）。从公开页面读取发布数据，并用相同的时间窗独立查询 GitHub，两个仓库的统计均一致。

| 仓库 | 新建 Issue（AVA / GitHub） | 新建 PR（AVA / GitHub） | GitHub 原始记录 |
| --- | ---: | ---: | --- |
| Avernet | 9 / 9 | 294 / 294 | [Issue](https://github.com/inclusionAI/Avernet/issues?q=is%3Aissue+created%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z) · [PR](https://github.com/inclusionAI/Avernet/pulls?q=is%3Apr+created%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z) |
| Raft Engine | 0 / 0 | 1 / 1 | [Issue](https://github.com/tikv/raft-engine/issues?q=is%3Aissue+created%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z) · [PR](https://github.com/tikv/raft-engine/pulls?q=is%3Apr+created%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z) |
