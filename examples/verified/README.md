# 五次可复核的周报运行

这五次手动运行使用[相同的生成器版本](https://github.com/cai-56/ava-pr-follow-up-report/tree/c508f8bc6d8daa6d2b6b2503de0e1e6c050d300a)。表中日期是北京时间周一 00:00 的截止日，不含该时刻。数字依次为新增 Issue、新增 PR、合入 PR。报告中的当前状态采集于 2026 年 12 月 12 日。

| 仓库 | 截止日 | 三项统计 | 读报告 | 核对编号和时间 | Actions |
|---|---|---|---|---|---|
| inclusionAI/Avernet | 2026-12-07 | 9 / 294 / 212 | [新 PR 去向](avernet/report.md) | [JSON](avernet/activity-audit.json) | [48981629321](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/48981629321) |
| antvis/AVA | 2026-12-07 | 10 / 10 / 5 | [空行动清单](ava/report.md) | [JSON](ava/activity-audit.json) | [48981702992](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/48981702992) |
| tikv/raft-engine | 2026-12-07 | 0 / 1 / 0 | [首次贡献者](raft/report.md) | [JSON](raft/activity-audit.json) | [48981693616](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/48981693616) |
| tikv/raft-engine | 2026-11-09 | 0 / 0 / 0 | [真实空周](empty/report.md) | [JSON](empty/activity-audit.json) | [48981670097](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/48981670097) |
| cai-56/ava-pr-follow-up-report | 2026-11-30 | 尚未建仓 | [时间覆盖说明](pre/report.md) | [JSON](pre/activity-audit.json) | [48981679694](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/48981679694) |

## 本地核验

在仓库根目录使用 Node.js 22.13 或更高版本，执行以下命令。无需安装依赖、登录或联网。

```sh
node --test test/receipts.test.mjs
```

[独立检查脚本](../../test/receipts.test.mjs)不导入生成程序。它先检查十个文件的 SHA-256，再比对 AVA 和 GitHub 的编号、事件是否落在当周、去向与合入编号交集是否相符，最后检查报告原帖链接及分组计数。建仓前样例单独检查仓库建立时间和状态。

[校验清单](manifest.json)记录每次运行的编号、Artifact ID、ZIP 的 SHA-256 和两个原文件的 SHA-256。归档时已按 GitHub 提供的摘要校验下载的 ZIP，再原样保存 `report.md` 与 `activity-audit.json`。离线复核只能检查文件与清单、记录之间的一致性，不能证明 GitHub 当前状态仍相同。

## 在线重跑

按[说明](../../README.md#运行周报)将表中仓库和截止日填入 Actions。两个 Raft Engine 示例另填 `first_contributor_label=first-time-contributor`。比较历史事件请使用相同起止时间。开放清单、周后合入、审阅与冲突信息会随重跑时间变化。
