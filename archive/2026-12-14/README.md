# 2026 年 12 月 14 日周报

[在线阅读与三条精选 PR 解读](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-14/) · [下载原始归档 ZIP](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-14/AVA-1131-weekly-2026-12-14.zip) · [定时运行](https://github.com/cai-56/ava-pr-follow-up-report/actions/runs/49331742923)

统计区间为北京时间 12 月 7 日 00:00 至 12 月 14 日 00:00，不含结束时刻。原定 12 月 14 日 09:30 执行，实际于 12 月 15 日 00:12:46 启动，00:13:49 发布。下表链接保留了定时发布时的文件。

| 原始周报 | 新建 Issue | 新建 PR | 合入 PR | 对账文件 |
|---|---:|---:|---:|---|
| [Avernet](reports/avernet.md) | 12 | 247 | 176 | [编号与时间](reports/avernet-activity-audit.json) |
| [Raft Engine](reports/raft-engine.md) | 1 | 0 | 0 | [编号与时间](reports/raft-engine-activity-audit.json) |

Avernet 当周新开并合入了 161 条 PR。另有 15 条合入来自往周。采集时，Avernet [#4295](https://github.com/inclusionAI/Avernet/pull/4295) 仍待首轮人工审阅，Raft Engine 的首次贡献者 [#408](https://github.com/tikv/raft-engine/pull/408) 已收到修改请求。

## 12 月 15 日补充的 Avernet 解读

- [#5121 从旧模板新建 AgentCoding Bot 时修复默认模型配置](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-14/#pr-5121)
- [#5079 从待办详情直接返回 Dima 原工单](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-14/#pr-5079)
- [#5051 工作流通知区分平台受理、送达和已读](https://cai-56.github.io/ava-pr-follow-up-report/archive/2026-12-14/#pr-5051)

解读与来源保存在[分周选稿](../../weekly-highlights.json)中，未改动原始快照。解读描述合入时的实现和测试范围，实际部署情况请查阅上游发布记录。

## 如何复核

- [发布快照](reports.json) 的 `runUrl` 指向原定时运行。两个仓库的 `activityLinks` 都可直接打开 GitHub 查询，合入总数取 `weeklyMerged.count`。
- [独立查询记录](github-baseline.json)使用相同的时间窗口。与对账文件按编号和事件时间逐条核对，新增按创建时间统计，合入按合并时间统计。
- 在仓库根目录运行 `node --test test/dated-archive.test.mjs`，可离线核对七个文件的 [SHA-256](SHA256SUMS.txt)、六组事件和三条解读。ZIP 内含两个 GitHub Actions 原始产物和各自的校验值。
