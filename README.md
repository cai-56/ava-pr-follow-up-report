# 给开源维护者的待跟进 PR 周报

面向开源维护者的 [AVA #1131](https://github.com/antvis/AVA/issues/1131) 周报项目。以 `inclusionAI/Avernet` 为默认样例，查询最近一周的新建 Issue、PR 和本周合入的 PR，并列出仍应跟进的开放 PR。行动清单的每条记录均附 GitHub 原帖链接。

[打开公开周报](https://cai-56.github.io/ava-pr-follow-up-report/) 可在 Avernet 和 Raft Engine 两个公开仓库之间切换，查看前 5 条优先事项、筛出本期新关注的 PR，或按跟进原因、PR 编号、标题和作者检索完整清单。页面显示采集时间，数据来自最近一次成功发布的 AVA 查询快照。

每期 Markdown、Actions 摘要和公开页面的新建 Issue／PR 指标均附 GitHub 对账入口。查询自动使用该期的仓库和时间窗口，点击即可查看所统计的记录。

每次运行会在同一时间窗口独立查询 GitHub Search，逐项核对新增 Issue 和 PR 的编号，以及合入 PR 的编号和合入时间。核对通过后才发布周报。可从公开页面下载当前仓库的编号对账 JSON，也可在 Actions 的 `weekly-pr-follow-up` 产物中找到 `activity-audit.json`。

「本周值得看」为已复核的合入 PR 附上改动、受影响的人和验证范围。每条精选限定仓库和周次，运行时对照已通过对账的合入编号，旧周次可从公开页的「精选归档」打开。

## 快速验收

- [Avernet 周报](examples/avernet-2026-12-07.md) 展示实际运行结果。北京时间 11 月 30 日至 12 月 7 日新增 9 个 Issue 和 294 个 PR，可分别打开 [GitHub Issue 查询](https://github.com/inclusionAI/Avernet/issues?q=is%3Aissue+created%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z) 和 [GitHub PR 查询](https://github.com/inclusionAI/Avernet/pulls?q=is%3Apr+created%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z) 核对。 [成功运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/47730045601)
- [Raft Engine 周报](examples/raft-engine-2026-12-07.md) 用 `first_contributor_label=first-time-contributor` 实跑，可查看首次贡献者、草稿和同时命中两个条件的 PR。 [在线体验](https://cai-56.github.io/ava-pr-follow-up-report/?repo=raft-engine) · [成功运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/47730044185)
  在公开页查看 #417，可打开此前的人工批准和仍需一次 LGTM 的原帖，核对它为什么仍值得跟进。 [人工批准](https://github.com/tikv/raft-engine/pull/417#pullrequestreview-6202473922) · [PR 原帖](https://github.com/tikv/raft-engine/pull/417)
- Raft Engine 在北京时间 2026 年 11 月 2 日至 11 月 9 日的新增 Issue 和 PR 均为 0。运行仍生成了 15 条待跟进开放 PR 的快照。用 `repository=tikv/raft-engine`、`week_end=2026-11-09`、`first_contributor_label=first-time-contributor` 可复跑。 [零新增周报](examples/raft-engine-empty-week-2026-11-09.md) · [编号对账](examples/raft-engine-empty-week-2026-11-09-audit.json) · [成功运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/48730245123) · [清单也为空的样例](examples/empty-week-2026-11-30.md)

- 12 月 8 日的提前定时运行成功生成并发布了周报。发现 Avernet 的 Issue 漏计后，修复并手动重发同一统计周期，公开数据已与 GitHub 对账。 [提前定时运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/47906144937) · [更正发布](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/47966483270) · [对账记录](VERIFICATION.md#12-月-8-日定时验收及计数更正)

## 运行周报

在 GitHub 的 **Actions → Weekly PR follow-up report → Run workflow** 手动运行。

- `repository` 填公开的 `owner/name`。留空时使用仓库变量 `REPORT_REPOSITORY`，默认 `inclusionAI/Avernet`。
- `week_end` 填北京时间的周一日期 `YYYY-MM-DD` 以复跑该周。留空时使用最近已结束的完整自然周。
- `first_contributor_label` 可填目标仓库用于标识首次贡献者 PR 的标签。定时运行或手动沿用默认仓库时，可以设置仓库变量 `REPORT_FIRST_CONTRIBUTOR_LABEL`。手动切换仓库时，请按需填写该仓库自己的标签。
- 勾选 `publish_dashboard` 会手动刷新公开页面上的两个示例仓库。公开页面使用最近一个完整自然周和当次采集的开放 PR 快照。任意仓库的报告都可单独生成至 Actions 产物。

定时运行是每周一北京时间 09:30（UTC 01:30）。运行页面的 Summary 显示计数，Artifacts 中的 `weekly-pr-follow-up` 包含完整 `report.md`。 [Workflow](.github/workflows/weekly-report.yml)

首轮验证见[Avernet 首期周报](examples/avernet-2026-11-30.md)。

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

顶部最多列 5 条，依次优先看本期新开的首次贡献者 PR、本期满 14 天未更新的非草稿 PR、其他首次贡献者 PR 和其他积压。各组沿用完整清单顺序，每条给出一个可在原帖执行的下一步。

前 5 条在 AVA 筛选后通过 GitHub 的 PR 与 Reviews 接口补充审阅状态、建议和原帖证据。正式审阅以其他人类用户提交的 Review 为准。审阅请求和审批记录分别展示，旧提交上的审批单独标明。

GitHub 确认开放且非草稿的 PR 存在合并冲突时，周报保留审阅状态，将下一步改为先处理冲突，并附上 GitHub 合并状态链接。GitHub 仍在计算合并状态时，周报沿用审阅建议。审阅与合并信息读取于 AVA 快照之后。若审阅数据无法完整读取，该项标记为「审阅状态待核实」，并保留原帖链接。

完整清单先列长期未更新项，再按更新时间由早到晚、PR 编号升序排列。记录同时满足两项时保留一行并显示两个命中原因。通过仓库标签命中时，报告会注明标签名。仅有作者关系 `NONE` 或未知关系的 PR 需要具备已配置的标签才能命中首次贡献者条件。

报告头包含仓库名、统计周期、采集时间及新建 Issue／PR 数。清单输出 PR 编号和标题、GitHub 原帖链接、作者、作者关系、草稿状态、创建时间、最后更新时间、完整静置天数及命中原因。`html_url` 缺失时用已验证的仓库名和编号组成 PR 链接，其他可空字段显示「未知」。成功查询但周期计数均为零时显示「本周没有新开的 Issue 或 PR」，仍生成待跟进快照。如果两个行动筛选均为空，显示「当前没有符合条件的待跟进 PR」。加载、执行失败或结果被截断时让任务失败，并保留错误供重跑。

## 查询与验证

- [行动清单 SQL](follow-up.sql) 查询开放 PR。 [周活动 SQL](weekly-activity.sql) 按 UTC 半开区间统计新记录。AVA 连接配置的 `since` 设为周期开始前一秒，以读取全部开放记录及该时间之后更新的关闭记录。
- [验证记录](VERIFICATION.md) 包含 Avernet 实测、GitHub 对账、空周期和时间边界验证。GitHub 选题登记可查看 [AVA #1131 留言](https://github.com/antvis/AVA/issues/1131#issuecomment-7405408965)。
- AI 用于辅助拟定查询、编写生成脚本和 workflow、设计验收用例。结果由 AVA 实跑，再用 GitHub 原帖、REST 或 GraphQL 数据分别核对。仓库内测试覆盖统计周期边界、空周、PR 筛选和 Markdown 渲染。
