# 待跟进 PR 周报

- 仓库为 [tikv/raft-engine](https://github.com/tikv/raft-engine)。
- 统计周期为 2026-12-14 00:00:00（含）至 2026-12-21 00:00:00（不含），北京时间。
- 开放 PR 快照采集完成于 2026-12-21 15:44:47（北京时间）。

**建议先看 [#419](https://github.com/tikv/raft-engine/pull/419)** · 本期新开的首次贡献者 PR · 未见正式人工审阅。

## 本周变化

新增 0 条 Issue、1 条 PR。合入 1 条 PR，其中问题修复 1 条。

合入按标题前缀分类，缺少明确前缀时参考标签，无法确定的归入其他。合入记录不代表已发布。

- **问题修复** · 最近合入 [#417](https://github.com/tikv/raft-engine/pull/417) fix(file\_pipe\_log): avoid panicking on sync error in SinglePipe::drop

## 新开 PR 去向

本周合入的 1 条 PR 中，0 条是本周新开，1 条在本周之前提交。

截至采集时，本周新开的 1 条 PR 中，仍开放 1 条，当周合入 0 条，周后合入 0 条，关闭未合入 0 条。

## 优先跟进

截至采集时仍开放的 PR 中，本期满 14 天未更新的非草稿 PR **0** 个，本期新开的首次贡献者 PR **1** 个。

从 15 条待跟进 PR 中选取 12 条候选，结合审阅、冲突和讨论列出 5 条。

**共同建议** · `#419`、`#397`  
打开原帖核对讨论与检查结果，再决定是否分配审阅。

- [#419](https://github.com/tikv/raft-engine/pull/419) fix(file\_pipe\_log): persist initial log file headers and preserve format on recovery — **本期新开的首次贡献者（仓库标签 first-time-contributor）**，静置 0 天。 **未见正式人工审阅**。见共同建议。 [PR 原帖](https://github.com/tikv/raft-engine/pull/419)
- [#408](https://github.com/tikv/raft-engine/pull/408) fix: remove recycled log files leaked by unclean shutdown — **首次贡献者（仓库标签 first-time-contributor）、长期未更新**，静置 102 天。 **已有修改请求**。查看修改请求，确认作者是否已处理，并约定复审。 [人工修改请求](https://github.com/tikv/raft-engine/pull/408#pullrequestreview-5047743433)
- [#397](https://github.com/tikv/raft-engine/pull/397) Gate lz4-sys behind an optional lz4-compression feature — **首次贡献者（仓库标签 first-time-contributor）、长期未更新**，静置 232 天。 **未见正式人工审阅**。见共同建议。 [PR 原帖](https://github.com/tikv/raft-engine/pull/397)
- [#389](https://github.com/tikv/raft-engine/pull/389) Example: Use raft engine as wal — **首次贡献者（仓库标签 first-time-contributor）**，静置 341 天。 **草稿待就绪**。确认作者需要哪些帮助才能转为可评审。 [PR 原帖](https://github.com/tikv/raft-engine/pull/389)
- [#286](https://github.com/tikv/raft-engine/pull/286) read entries using AIO — **长期未更新**，静置 1366 天。 **已有人工审阅反馈**。 **存在合并冲突**。先在原帖定位冲突并同步目标分支，处理完再按审阅状态跟进。 [人工审阅反馈](https://github.com/tikv/raft-engine/pull/286#pullrequestreview-1338278340) · [普通评论](https://github.com/tikv/raft-engine/pull/286#issuecomment-1455837667) · [作者后续回复](https://github.com/tikv/raft-engine/pull/286#issuecomment-1459603673) · [当前提交](https://github.com/tikv/raft-engine/pull/286/commits/a732d5218eb4bc16eaa270dae0d7a970766ca221) · [GitHub 合并状态](https://api.github.com/repos/tikv/raft-engine/pulls/286)
  - [普通评论摘录](https://github.com/tikv/raft-engine/pull/286#issuecomment-1455837667) · 2023-03-06 18:07:16（北京时间） · 作者随后有回复，最新提交晚于评论。
    - is still not addressed. Is there any confusion?

## 本周动态

新建 Issue **0** 个，新建 PR **1** 个。

新增 Issue 和 PR 已按编号和创建时间与 GitHub 对账。

[在 GitHub 核对新建 Issue](https://github.com/tikv/raft-engine/issues?q=is%3Aissue+created%3A2026-12-13T16%3A00%3A00Z..2026-12-20T15%3A59%3A59Z) · [在 GitHub 核对新建 PR](https://github.com/tikv/raft-engine/pulls?q=is%3Apr+created%3A2026-12-13T16%3A00%3A00Z..2026-12-20T15%3A59%3A59Z)

### 本周合入

本周合入 **1** 个 PR。
合入记录已按 PR 编号和时间与 GitHub 对账。

- [#417](https://github.com/tikv/raft-engine/pull/417) fix(file\_pipe\_log): avoid panicking on sync error in SinglePipe::drop · 2026-12-16 16:56:56（北京时间）

[在 GitHub 核对本周合入的 PR](https://github.com/tikv/raft-engine/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-12-13T16%3A00%3A00Z..2026-12-20T15%3A59%3A59Z)

## 待跟进 PR

长期未更新的非草稿 PR **13** 个，首次贡献者的开放 PR **4** 个，去重后 **15** 个。

长期未更新以距 GitHub 最后更新满 14 × 24 小时为准。首次贡献者沿用 GitHub 作者关系，包含仍开放的草稿。
本期也采用仓库的 first-time-contributor 标签识别首次贡献者。

| PR | 标题 | 作者 | 作者关系 | 草稿 | 创建时间（UTC） | 更新时间（UTC） | 静置天数 | 跟进原因 |
| --- | --- | --- | --- | --- | --- | --- | ---: | --- |
| [#286](https://github.com/tikv/raft-engine/pull/286) | read entries using AIO | ustc-wxy | NONE | 否 | 2022-12-05 10:40:23 | 2023-03-25 14:46:18 | 1366 | 长期未更新 |
| [#354](https://github.com/tikv/raft-engine/pull/354) | Update clap requirement from 3.1 to 4.5 | dependabot\[bot\] | CONTRIBUTOR | 否 | 2024-02-09 14:47:40 | 2024-06-07 14:10:46 | 926 | 长期未更新 |
| [#323](https://github.com/tikv/raft-engine/pull/323) | Introduce double write file system | Connor1996 | MEMBER | 否 | 2023-07-07 02:01:51 | 2024-11-05 12:02:48 | 775 | 长期未更新 |
| [#61](https://github.com/tikv/raft-engine/pull/61) | Fast encode and compress | hicqu | CONTRIBUTOR | 否 | 2020-10-20 10:06:10 | 2024-11-05 12:13:54 | 775 | 长期未更新 |
| [#52](https://github.com/tikv/raft-engine/pull/52) | Async IO for write data | Little-Wallace | CONTRIBUTOR | 否 | 2020-09-25 09:51:15 | 2024-11-05 12:17:55 | 775 | 长期未更新 |
| [#398](https://github.com/tikv/raft-engine/pull/398) | Update ctor requirement from 0.2 to 0.10 | dependabot\[bot\] | CONTRIBUTOR | 否 | 2026-04-27 18:33:42 | 2026-04-27 18:33:58 | 237 | 长期未更新 |
| [#399](https://github.com/tikv/raft-engine/pull/399) | Update nix requirement from 0.26 to 0.31 | dependabot\[bot\] | CONTRIBUTOR | 否 | 2026-04-27 18:34:35 | 2026-04-27 18:34:51 | 237 | 长期未更新 |
| [#397](https://github.com/tikv/raft-engine/pull/397) | Gate lz4-sys behind an optional lz4-compression feature | humancto | NONE | 否 | 2026-04-24 13:41:43 | 2026-05-03 01:48:44 | 232 | 首次贡献者（仓库标签 first-time-contributor）、长期未更新 |
| [#332](https://github.com/tikv/raft-engine/pull/332) | Update criterion requirement from 0.4 to 0.5 | dependabot\[bot\] | CONTRIBUTOR | 否 | 2023-09-01 15:07:26 | 2026-08-27 14:13:21 | 115 | 长期未更新 |
| [#408](https://github.com/tikv/raft-engine/pull/408) | fix: remove recycled log files leaked by unclean shutdown | waterWang | NONE | 否 | 2026-08-27 14:13:45 | 2026-09-10 02:09:10 | 102 | 首次贡献者（仓库标签 first-time-contributor）、长期未更新 |
| [#351](https://github.com/tikv/raft-engine/pull/351) | Update env\_logger requirement from 0.10 to 0.11 | dependabot\[bot\] | CONTRIBUTOR | 否 | 2024-01-22 14:36:47 | 2026-11-19 17:17:55 | 31 | 长期未更新 |
| [#318](https://github.com/tikv/raft-engine/pull/318) | support switching disk | tabokie | MEMBER | 否 | 2023-06-19 07:52:15 | 2026-11-19 17:17:56 | 31 | 长期未更新 |
| [#284](https://github.com/tikv/raft-engine/pull/284) | support save point | tabokie | MEMBER | 否 | 2022-12-02 06:07:54 | 2026-11-19 17:17:58 | 31 | 长期未更新 |
| [#389](https://github.com/tikv/raft-engine/pull/389) | Example: Use raft engine as wal | trungda | NONE | 是 | 2026-01-13 19:01:58 | 2026-01-13 19:02:15 | 341 | 首次贡献者（仓库标签 first-time-contributor） |
| [#419](https://github.com/tikv/raft-engine/pull/419) | fix(file\_pipe\_log): persist initial log file headers and preserve format on recovery | spoonnotfound | NONE | 否 | 2026-12-18 09:28:04 | 2026-12-21 04:57:36 | 0 | 本期新开的首次贡献者（仓库标签 first-time-contributor） |

## 合入分类明细

合入按标题前缀分类，缺少明确前缀时参考标签，无法确定的归入其他。合入记录不代表已发布。

<details>
<summary>问题修复（1）</summary>

- [#417](https://github.com/tikv/raft-engine/pull/417) fix(file\_pipe\_log): avoid panicking on sync error in SinglePipe::drop · 标题

</details>

## PR 去向明细

时间为北京时间。合入项显示合入时间，关闭未合入项显示关闭时间，其余显示创建时间。仍开放含草稿，不能据此判断是否收到过评审。

<details>
<summary>仍开放（1）</summary>

- [#419](https://github.com/tikv/raft-engine/pull/419) fix(file\_pipe\_log): persist initial log file headers and preserve format on recovery · 2026-12-18 17:28:04

</details>

<details>
<summary>往周提交、本周合入（1）</summary>

- [#417](https://github.com/tikv/raft-engine/pull/417) fix(file\_pipe\_log): avoid panicking on sync error in SinglePipe::drop · 2026-12-16 16:56:56

</details>
