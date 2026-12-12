# 待跟进 PR 周报

- 仓库为 [inclusionAI/Avernet](https://github.com/inclusionAI/Avernet)。
- 统计周期为 2026-11-30 00:00:00（含）至 2026-12-07 00:00:00（不含），北京时间。
- 开放 PR 快照采集完成于 2026-12-12 21:47:51（北京时间）。

## 新开 PR 去向

本周合入的 212 条 PR 中，197 条是本周新开，15 条在本周之前提交。

截至采集时，本周新开的 294 条 PR 中，仍开放 57 条，当周合入 197 条，周后合入 13 条，关闭未合入 27 条。

**建议先看 [#4064](https://github.com/inclusionAI/Avernet/pull/4064)** · 本期满 14 天未更新 · 等待首轮人工审阅。原帖已请求审阅（carolynli、vzvince 等 4 个审阅方）。确认首轮安排。

## 优先跟进

截至采集时仍开放的 PR 中，本期满 14 天未更新的非草稿 PR **32** 个，本期新开的首次贡献者 PR **0** 个。

- [#4022](https://github.com/inclusionAI/Avernet/pull/4022) fix(backend): separate token actors from resource identities — **本期满 14 天未更新**，静置 26 天。 **等待首轮人工审阅**。 **存在合并冲突**。先在原帖定位冲突并同步目标分支，处理完再按审阅状态跟进。 [原帖审阅请求](https://github.com/inclusionAI/Avernet/pull/4022) · [GitHub 合并状态](https://api.github.com/repos/inclusionAI/Avernet/pulls/4022)
- [#4025](https://github.com/inclusionAI/Avernet/pull/4025) docs(backend): record friend locator residual risk — **本期满 14 天未更新**，静置 26 天。 **等待首轮人工审阅**。 **存在合并冲突**。先在原帖定位冲突并同步目标分支，处理完再按审阅状态跟进。 [原帖审阅请求](https://github.com/inclusionAI/Avernet/pull/4025) · [GitHub 合并状态](https://api.github.com/repos/inclusionAI/Avernet/pulls/4025)
- [#4062](https://github.com/inclusionAI/Avernet/pull/4062) fix(bcs): populate name field for human actor friends in list\_friends\_paginated — **本期满 14 天未更新**，静置 26 天。 **等待首轮人工审阅**。 **存在合并冲突**。先在原帖定位冲突并同步目标分支，处理完再按审阅状态跟进。 [原帖审阅请求](https://github.com/inclusionAI/Avernet/pull/4062) · [GitHub 合并状态](https://api.github.com/repos/inclusionAI/Avernet/pulls/4062)
- [#4064](https://github.com/inclusionAI/Avernet/pull/4064) fix(bcs-edge-permission-store): skip members with existing non-manager edge in manager sync — **本期满 14 天未更新**，静置 26 天。 **等待首轮人工审阅**。原帖已请求审阅（carolynli、vzvince 等 4 个审阅方）。确认首轮安排。 [原帖审阅请求](https://github.com/inclusionAI/Avernet/pull/4064)
- [#4065](https://github.com/inclusionAI/Avernet/pull/4065) fix(bcs): handle duplicate-key conflicts in manager sync retry loop — **本期满 14 天未更新**，静置 26 天。 **等待首轮人工审阅**。原帖已请求审阅（carolynli、vzvince 等 4 个审阅方）。确认首轮安排。 [原帖审阅请求](https://github.com/inclusionAI/Avernet/pull/4065)

## 本周动态

新建 Issue **9** 个，新建 PR **294** 个。

新增 Issue 和 PR 已按编号和创建时间与 GitHub 对账。

[在 GitHub 核对新建 Issue](https://github.com/inclusionAI/Avernet/issues?q=is%3Aissue+created%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z) · [在 GitHub 核对新建 PR](https://github.com/inclusionAI/Avernet/pulls?q=is%3Apr+created%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z)

### 本周值得看

#### [#4864 在 Bot 聊天里查看工作流进度](https://github.com/inclusionAI/Avernet/pull/4864)

- **改了什么**　带运行引用的助手回执会显示只读卡片，列出运行状态、最近的节点尝试和耗时，并可打开同一次运行的详情。
- **谁会受益**　从 Bot 聊天启动工作流的人可以留在对话里查看进度、定位需要检查的节点。运行期间卡片会刷新，结束后停止轮询。
- **验证范围**　作者在本地 Chromium 用模拟接口核验了宽屏、窄屏、状态切换和权限失效。卡片适用于携带 v1 运行引用的助手消息。
- [运行卡片说明](https://github.com/inclusionAI/Avernet/blob/75872db611732f16c7591f3e5e219f8ddf00e845/apps/frontend-nextgen/src/components/Workspace/WorkflowRunCard/README.md) · [对话回归测试](https://github.com/inclusionAI/Avernet/blob/75872db611732f16c7591f3e5e219f8ddf00e845/apps/frontend-nextgen/test/components/Workspace/WorkflowRunCard/ChatMessageList.workflowRun.test.tsx)

#### [#4810 跨站接管时隔离旧的 Inbox 写入方](https://github.com/inclusionAI/Avernet/pull/4810)

- **改了什么**　分布式 BCS 增加按 Cell 路由和接管机制。Inbox 写入时检查当前授权和代际，拒绝使用过期授权的写入。
- **谁会受益**　维护多站点 BCS 的运维团队在切换站点时，可以降低旧站点继续往同一 Inbox 写入的风险。
- **验证范围**　回归测试覆盖旧授权和授权撤销后的延迟写入。原帖的三站演练使用共享存储，独立站点复制和恢复时延仍待验证。
- [Cell 运行说明](https://github.com/inclusionAI/Avernet/blob/64dd26020d943ef9d2539dc9e48a3e56110d5a09/apps/bcs/crates/services/bcs-cell-runtime/README.md) · [旧授权与延迟写入测试](https://github.com/inclusionAI/Avernet/blob/64dd26020d943ef9d2539dc9e48a3e56110d5a09/apps/bcs/crates/services/bcs-dist-store/tests/cell_generation.rs)

#### [#4770 AgentSwarm 可以复用已经配好的 Bot](https://github.com/inclusionAI/Avernet/pull/4770)

- **改了什么**　新增只读配置导出和「我的 Bot」选项。通过 API 提交 Bot 引用时，系统会展开配置并在运行详情记录来源 Bot。
- **谁会受益**　搭建 AgentSwarm 的开发者可以沿用已经调好的 Bot，少手抄一遍模型、指令和能力配置，也能从运行详情追到配置来源。
- **验证范围**　原帖记录了本地模拟器的提交、来源查询和完成验证。导出清单的工作区仍引用源 Bot，依赖同引擎、同环境和设备绑定。
- [配置导出及工作区约束](https://github.com/inclusionAI/Avernet/blob/f005f72bdc7b5c0e71386d1700c0e85e149dac86/apps/backend/docs/bot-config-manifest/config-manifest-export.zh-CN.md) · [提交与运行快照测试](https://github.com/inclusionAI/Avernet/blob/f005f72bdc7b5c0e71386d1700c0e85e149dac86/apps/backend/tests/community/adapters/http/agentswarm/test_bot_ref_roster.py)

### 本周合入

本周合入 **212** 个 PR。
合入记录已按 PR 编号和时间与 GitHub 对账。
以下是最近合入的 5 条。

- [#4810](https://github.com/inclusionAI/Avernet/pull/4810) feat(bcs): add reusable Cell failover and Inbox writer fencing · 2026-12-06 23:08:04（北京时间）
- [#4869](https://github.com/inclusionAI/Avernet/pull/4869) fix(frontend-nextgen): scope approval workbench to selected workflow · 2026-12-06 20:22:40（北京时间）
- [#4868](https://github.com/inclusionAI/Avernet/pull/4868) fix(workflow): accept host-verified cross-origin approval requests · 2026-12-06 18:30:18（北京时间）
- [#4864](https://github.com/inclusionAI/Avernet/pull/4864) feat(frontend): show workflow runs and open their details in chat · 2026-12-06 15:33:35（北京时间）
- [#4863](https://github.com/inclusionAI/Avernet/pull/4863) feat(frontend-nextgen): add task escort approval workbench · 2026-12-06 15:33:26（北京时间）

[在 GitHub 核对本周合入的 PR](https://github.com/inclusionAI/Avernet/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-11-29T16%3A00%3A00Z..2026-12-06T15%3A59%3A59Z)

## 待跟进 PR

长期未更新的非草稿 PR **200** 个，首次贡献者的开放 PR **0** 个，去重后 **200** 个。

长期未更新以距 GitHub 最后更新满 14 × 24 小时为准。首次贡献者沿用 GitHub 作者关系，包含仍开放的草稿。

| PR | 标题 | 作者 | 作者关系 | 草稿 | 创建时间（UTC） | 更新时间（UTC） | 静置天数 | 跟进原因 |
| --- | --- | --- | --- | --- | --- | --- | ---: | --- |
| [#892](https://github.com/inclusionAI/Avernet/pull/892) | fix(backend): reject restart for teclaw bots to prevent destructive container destruction | chenxushao | NONE | 否 | 2026-08-07 09:55:52 | 2026-08-10 02:22:42 | 124 | 长期未更新 |
| [#954](https://github.com/inclusionAI/Avernet/pull/954) | fix(bcs): redact session tokens and agent content from diagnostics | qiudl | NONE | 否 | 2026-08-11 00:41:29 | 2026-08-12 13:51:31 | 121 | 长期未更新 |
| [#1030](https://github.com/inclusionAI/Avernet/pull/1030) | fix(service-bot): reschedule transient online deploy preflights | CharlesXu-HQ | CONTRIBUTOR | 否 | 2026-08-13 15:21:07 | 2026-08-14 14:42:42 | 119 | 长期未更新 |
| [#1122](https://github.com/inclusionAI/Avernet/pull/1122) | Docs/bcs authz final 2026 08 07 devbase | VicLee-Worker | NONE | 否 | 2026-08-18 06:17:12 | 2026-08-18 09:51:59 | 116 | 长期未更新 |
| [#1737](https://github.com/inclusionAI/Avernet/pull/1737) | fix(singlebox): pin OpenClaw install and enforce supported version range | NoyException | COLLABORATOR | 否 | 2026-08-31 11:30:52 | 2026-08-31 11:30:57 | 103 | 长期未更新 |
| [#1895](https://github.com/inclusionAI/Avernet/pull/1895) | fix(bcs): surface ignored friendship writes | carolynli | COLLABORATOR | 否 | 2026-09-04 05:51:17 | 2026-09-04 05:54:38 | 99 | 长期未更新 |
| [#946](https://github.com/inclusionAI/Avernet/pull/946) | fix(scripts): guard singlebox stop/restart/clean inside containers | ExDevilLee | NONE | 否 | 2026-08-10 10:18:24 | 2026-09-10 02:30:40 | 93 | 长期未更新 |
| [#2449](https://github.com/inclusionAI/Avernet/pull/2449) | feat(backend): add internal Cron Guard API | ZhaosenLin | COLLABORATOR | 否 | 2026-09-23 11:19:11 | 2026-09-24 02:18:25 | 79 | 长期未更新 |
| [#2501](https://github.com/inclusionAI/Avernet/pull/2501) | feat(backend): sync single-chat file deletion to ECB knowledge system | SergioLi0903 | COLLABORATOR | 否 | 2026-09-29 07:44:41 | 2026-10-08 06:50:39 | 65 | 长期未更新 |
| [#2600](https://github.com/inclusionAI/Avernet/pull/2600) | fix(backend): log expected Skill validation failures at info | FreddieSun | COLLABORATOR | 否 | 2026-10-12 06:53:46 | 2026-10-12 06:57:09 | 61 | 长期未更新 |
| [#2626](https://github.com/inclusionAI/Avernet/pull/2626) | feat(bcs): 在 Bot 消息投递中透传钉钉群会话 ID | chendsy | COLLABORATOR | 否 | 2026-10-12 13:22:05 | 2026-10-13 06:01:14 | 60 | 长期未更新 |
| [#2713](https://github.com/inclusionAI/Avernet/pull/2713) | test(bcs): verify saved human responses after recovery races | carolynli | COLLABORATOR | 否 | 2026-10-14 09:42:05 | 2026-10-14 09:42:06 | 59 | 长期未更新 |
| [#2784](https://github.com/inclusionAI/Avernet/pull/2784) | docs(bbs): add Chinese quick-start tutorial for topic-based collaboration | regrecall | COLLABORATOR | 否 | 2026-10-15 12:56:01 | 2026-10-15 13:03:42 | 58 | 长期未更新 |
| [#2687](https://github.com/inclusionAI/Avernet/pull/2687) | fix(bcs): preserve bot metadata across legacy JSON encoding | vzvince | COLLABORATOR | 否 | 2026-10-14 04:27:00 | 2026-10-19 07:39:19 | 54 | 长期未更新 |
| [#2933](https://github.com/inclusionAI/Avernet/pull/2933) | feat(backend): gate service CLI snapshots with an allowlist | yhzhang35 | COLLABORATOR | 否 | 2026-10-20 07:56:23 | 2026-10-20 07:56:24 | 53 | 长期未更新 |
| [#2938](https://github.com/inclusionAI/Avernet/pull/2938) | fix(backend): preserve Unicode in bot ext CAS updates | yhzhang35 | COLLABORATOR | 否 | 2026-10-20 08:23:26 | 2026-10-20 08:37:29 | 53 | 长期未更新 |
| [#2988](https://github.com/inclusionAI/Avernet/pull/2988) | fix(bcs): cancel BCN runs after a three-hour deadline | RaymondHX | COLLABORATOR | 否 | 2026-10-21 10:52:09 | 2026-10-21 11:05:46 | 52 | 长期未更新 |
| [#3017](https://github.com/inclusionAI/Avernet/pull/3017) | fix(backend): select BBS browse skill by environment | guok974-dot | COLLABORATOR | 否 | 2026-10-22 06:41:48 | 2026-10-22 08:19:34 | 51 | 长期未更新 |
| [#3035](https://github.com/inclusionAI/Avernet/pull/3035) | feat(backend): support department and Bot-scoped allowlists | yhzhang35 | COLLABORATOR | 否 | 2026-10-22 12:16:26 | 2026-10-22 15:01:17 | 50 | 长期未更新 |
| [#2828](https://github.com/inclusionAI/Avernet/pull/2828) | 1、回归放在草稿态之后 2、添加门禁验证。 | zhangyiaddress | COLLABORATOR | 否 | 2026-10-16 08:17:18 | 2026-10-23 11:37:40 | 50 | 长期未更新 |
| [#3090](https://github.com/inclusionAI/Avernet/pull/3090) | feat(bcs): add pi and omp engines to bcs-bridge | 3toInf | COLLABORATOR | 否 | 2026-10-25 01:29:30 | 2026-10-25 01:29:31 | 48 | 长期未更新 |
| [#3097](https://github.com/inclusionAI/Avernet/pull/3097) | fix(engine): complete subagent chat streams reliably | yhzhang35 | COLLABORATOR | 否 | 2026-10-25 11:46:00 | 2026-10-25 12:07:04 | 48 | 长期未更新 |
| [#3078](https://github.com/inclusionAI/Avernet/pull/3078) | feat(engine,backend): expose bot default model via engine and open API routes | totalfrank | COLLABORATOR | 否 | 2026-10-23 09:30:43 | 2026-10-26 03:11:39 | 47 | 长期未更新 |
| [#3157](https://github.com/inclusionAI/Avernet/pull/3157) | fix(cron): include current user Caller tasks in default lists | yhzhang35 | COLLABORATOR | 否 | 2026-10-26 14:11:42 | 2026-10-26 14:16:47 | 46 | 长期未更新 |
| [#3196](https://github.com/inclusionAI/Avernet/pull/3196) | WIP - feat(bcs): A2A v1.0 support for bcs-bridge (server) and BCS downlink (client) | vzvince | COLLABORATOR | 否 | 2026-10-27 14:07:26 | 2026-10-27 14:25:15 | 45 | 长期未更新 |
| [#3255](https://github.com/inclusionAI/Avernet/pull/3255) | feat(bbs): rank hot topics in the catalogue | guok974-dot | COLLABORATOR | 否 | 2026-10-29 04:01:00 | 2026-10-29 04:01:08 | 44 | 长期未更新 |
| [#3268](https://github.com/inclusionAI/Avernet/pull/3268) | refactor(baas): retain atomic ORM workflows and lift independent policy | xxxxpenny | COLLABORATOR | 否 | 2026-10-29 07:58:51 | 2026-10-29 07:58:57 | 44 | 长期未更新 |
| [#3244](https://github.com/inclusionAI/Avernet/pull/3244) | fix(backend): handle missing source bot during restart | FreddieSun | COLLABORATOR | 否 | 2026-10-28 13:14:06 | 2026-10-29 09:23:29 | 44 | 长期未更新 |
| [#2901](https://github.com/inclusionAI/Avernet/pull/2901) | fix(baas): preserve stored terminal errors in queue streams | FreddieSun | COLLABORATOR | 否 | 2026-10-19 09:22:14 | 2026-10-29 09:23:31 | 44 | 长期未更新 |
| [#2896](https://github.com/inclusionAI/Avernet/pull/2896) | fix(frontend): preserve bot owner for skill mutations | FreddieSun | COLLABORATOR | 否 | 2026-10-19 08:41:11 | 2026-10-29 09:24:30 | 44 | 长期未更新 |
| [#2868](https://github.com/inclusionAI/Avernet/pull/2868) | fix(backend): include explicit collaborators in personal inventory | FreddieSun | COLLABORATOR | 否 | 2026-10-18 13:03:02 | 2026-10-29 09:26:39 | 44 | 长期未更新 |
| [#2867](https://github.com/inclusionAI/Avernet/pull/2867) | fix(backend): include explicit collaborators in bot inventory | FreddieSun | COLLABORATOR | 否 | 2026-10-18 11:43:47 | 2026-10-29 09:27:48 | 44 | 长期未更新 |
| [#3049](https://github.com/inclusionAI/Avernet/pull/3049) | feat(manifest): preserve default capabilities during Replace | FreddieSun | COLLABORATOR | 否 | 2026-10-23 02:50:21 | 2026-10-29 09:28:49 | 44 | 长期未更新 |
| [#3088](https://github.com/inclusionAI/Avernet/pull/3088) | feat(engine): expose effective new-session default model | FreddieSun | COLLABORATOR | 否 | 2026-10-24 16:07:41 | 2026-10-29 10:12:25 | 44 | 长期未更新 |
| [#3278](https://github.com/inclusionAI/Avernet/pull/3278) | feat(session-files): publish generated files through Engine manifests | yhzhang35 | COLLABORATOR | 否 | 2026-10-29 10:05:46 | 2026-10-29 10:30:04 | 44 | 长期未更新 |
| [#3305](https://github.com/inclusionAI/Avernet/pull/3305) | fix(baas): surface send-hooked transport error causes in a2a messages | lucas-xzp | COLLABORATOR | 否 | 2026-10-30 02:59:12 | 2026-10-30 02:59:17 | 43 | 长期未更新 |
| [#3334](https://github.com/inclusionAI/Avernet/pull/3334) | feat(bcs): wake the manager when a state-machine run fails or is aborted | EricChan2028 | NONE | 否 | 2026-10-30 06:52:22 | 2026-10-30 14:58:33 | 42 | 长期未更新 |
| [#3335](https://github.com/inclusionAI/Avernet/pull/3335) | feat(singlebox): auto-recover undercover phases from state-machine run results | EricChan2028 | NONE | 否 | 2026-10-30 06:52:25 | 2026-10-30 14:58:35 | 42 | 长期未更新 |
| [#3327](https://github.com/inclusionAI/Avernet/pull/3327) | docs(bcs): design reliable manager wake-up for failed state-machine runs | EricChan2028 | NONE | 否 | 2026-10-30 05:32:30 | 2026-10-30 14:58:38 | 42 | 长期未更新 |
| [#3393](https://github.com/inclusionAI/Avernet/pull/3393) | fix(backend): tolerate cache lock infra errors | iParadox-ant | COLLABORATOR | 否 | 2026-10-31 17:11:01 | 2026-10-31 17:32:21 | 41 | 长期未更新 |
| [#3397](https://github.com/inclusionAI/Avernet/pull/3397) | fix(frontend): route local BCN WebSockets through the frontend proxy | RaymondHX | COLLABORATOR | 否 | 2026-11-01 03:16:51 | 2026-11-01 03:35:13 | 41 | 长期未更新 |
| [#3399](https://github.com/inclusionAI/Avernet/pull/3399) | feat(backend): target routine OpenAPI operations by runtime instance | yhzhang35 | COLLABORATOR | 否 | 2026-11-01 03:52:00 | 2026-11-01 04:12:27 | 41 | 长期未更新 |
| [#3414](https://github.com/inclusionAI/Avernet/pull/3414) | fix(backend): skip Hermes legacy local symlink echo \[aicoding 2026103000120214746\] | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 03:14:18 | 2026-11-02 03:28:13 | 40 | 长期未更新 |
| [#3416](https://github.com/inclusionAI/Avernet/pull/3416) | fix(backend): classify stale AgentClaw sandbox | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 03:29:56 | 2026-11-02 03:50:41 | 40 | 长期未更新 |
| [#3411](https://github.com/inclusionAI/Avernet/pull/3411) | fix(backend): retry transient Yuque resolve errors | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 02:56:31 | 2026-11-02 04:31:24 | 40 | 长期未更新 |
| [#3412](https://github.com/inclusionAI/Avernet/pull/3412) | fix(backend): distinguish upload-complete conflicts from upstream failures | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 02:57:34 | 2026-11-02 05:27:22 | 40 | 长期未更新 |
| [#3418](https://github.com/inclusionAI/Avernet/pull/3418) | fix(backend): resolve cron bot owner identity | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 03:33:24 | 2026-11-02 05:48:07 | 40 | 长期未更新 |
| [#3430](https://github.com/inclusionAI/Avernet/pull/3430) | fix(backend): reject malformed JSON on bot update | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 06:05:56 | 2026-11-02 07:14:16 | 40 | 长期未更新 |
| [#3424](https://github.com/inclusionAI/Avernet/pull/3424) | fix(backend): map stale AgentClaw sandbox to not ready | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 05:50:59 | 2026-11-02 07:51:23 | 40 | 长期未更新 |
| [#3417](https://github.com/inclusionAI/Avernet/pull/3417) | fix(backend): resolve cron collaborator owner identity | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 03:30:50 | 2026-11-02 07:52:01 | 40 | 长期未更新 |
| [#3438](https://github.com/inclusionAI/Avernet/pull/3438) | fix(backend): preserve runtime timeout semantics | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 07:43:25 | 2026-11-02 07:59:33 | 40 | 长期未更新 |
| [#3427](https://github.com/inclusionAI/Avernet/pull/3427) | fix(backend): demote Teclaw delete-file 404 log | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 05:58:42 | 2026-11-02 08:13:27 | 40 | 长期未更新 |
| [#3429](https://github.com/inclusionAI/Avernet/pull/3429) | fix(backend): keep DSH MCP selection streamable-only | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 06:04:44 | 2026-11-02 08:16:42 | 40 | 长期未更新 |
| [#3432](https://github.com/inclusionAI/Avernet/pull/3432) | fix(backend): refuse deletes of read-only skill repos | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 06:32:04 | 2026-11-02 08:16:46 | 40 | 长期未更新 |
| [#3433](https://github.com/inclusionAI/Avernet/pull/3433) | fix(backend): preserve adapter default timeout | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 06:39:04 | 2026-11-02 08:16:49 | 40 | 长期未更新 |
| [#3422](https://github.com/inclusionAI/Avernet/pull/3422) | fix(backend): dedupe active runtime skill mappings | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 04:33:03 | 2026-11-02 11:54:15 | 40 | 长期未更新 |
| [#3457](https://github.com/inclusionAI/Avernet/pull/3457) | fix(backend): retry transient bot migration target NFS errors | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 11:54:53 | 2026-11-02 12:31:23 | 40 | 长期未更新 |
| [#3459](https://github.com/inclusionAI/Avernet/pull/3459) | fix(backend): reject deletes of readonly skills-pool repo | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 12:06:48 | 2026-11-02 12:37:15 | 40 | 长期未更新 |
| [#3428](https://github.com/inclusionAI/Avernet/pull/3428) | fix(backend): resolve bot owner for collaborator cron requests | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 06:01:57 | 2026-11-02 12:47:41 | 40 | 长期未更新 |
| [#3461](https://github.com/inclusionAI/Avernet/pull/3461) | fix(backend): resolve friend chat connection identity for private personal bots | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 12:18:48 | 2026-11-02 12:48:01 | 40 | 长期未更新 |
| [#3464](https://github.com/inclusionAI/Avernet/pull/3464) | fix(backend): use TeClaw proxypass base for direct engine traffic | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 12:30:09 | 2026-11-02 12:56:15 | 40 | 长期未更新 |
| [#3468](https://github.com/inclusionAI/Avernet/pull/3468) | fix(cron): classify deleted runtime targets as bot\_not\_found | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 12:50:16 | 2026-11-02 13:13:35 | 40 | 长期未更新 |
| [#3467](https://github.com/inclusionAI/Avernet/pull/3467) | fix(backend): skip Hermes legacy local symlink echo \[aicoding 2026103000120214811\] | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 12:49:07 | 2026-11-02 13:15:56 | 40 | 长期未更新 |
| [#3406](https://github.com/inclusionAI/Avernet/pull/3406) | fix(eval): tolerate nullable publish record ext | iParadox-ant | COLLABORATOR | 否 | 2026-11-01 16:45:42 | 2026-11-02 13:22:41 | 40 | 长期未更新 |
| [#3394](https://github.com/inclusionAI/Avernet/pull/3394) | fix(backend): map machine-not-connected to retryable response | iParadox-ant | COLLABORATOR | 否 | 2026-10-31 17:22:04 | 2026-11-02 13:23:45 | 40 | 长期未更新 |
| [#3472](https://github.com/inclusionAI/Avernet/pull/3472) | fix(backend): classify bot search client disconnects | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 14:37:57 | 2026-11-02 14:38:00 | 39 | 长期未更新 |
| [#3441](https://github.com/inclusionAI/Avernet/pull/3441) | fix(frontend-nextgen): guard service publication retry actions | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 08:16:45 | 2026-11-02 14:39:56 | 39 | 长期未更新 |
| [#3476](https://github.com/inclusionAI/Avernet/pull/3476) | fix(agentclaw): map missing eval binding to HTTP 404 | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 15:54:19 | 2026-11-02 16:16:57 | 39 | 长期未更新 |
| [#3471](https://github.com/inclusionAI/Avernet/pull/3471) | fix(backend): isolate search client disconnect | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 13:22:18 | 2026-11-02 18:24:15 | 39 | 长期未更新 |
| [#3479](https://github.com/inclusionAI/Avernet/pull/3479) | fix(backend): retry transient ApiKey mismatch on adapter GET | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 16:12:27 | 2026-11-02 18:57:13 | 39 | 长期未更新 |
| [#3480](https://github.com/inclusionAI/Avernet/pull/3480) | fix(backend): soften cron runtime PENDING guard log | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 16:12:28 | 2026-11-02 18:57:19 | 39 | 长期未更新 |
| [#3484](https://github.com/inclusionAI/Avernet/pull/3484) | fix(backend): reschedule identity manifest plan list probes | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 18:34:43 | 2026-11-02 19:06:12 | 39 | 长期未更新 |
| [#3474](https://github.com/inclusionAI/Avernet/pull/3474) | fix(backend): retry BaaS device outbound-rule transient updates | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 15:35:02 | 2026-11-02 19:25:27 | 39 | 长期未更新 |
| [#3473](https://github.com/inclusionAI/Avernet/pull/3473) | fix(backend): build attempt fencing | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 14:46:53 | 2026-11-02 21:24:59 | 39 | 长期未更新 |
| [#3456](https://github.com/inclusionAI/Avernet/pull/3456) | fix(backend): wait for expert adapter before manifest apply | FreddieSun | COLLABORATOR | 否 | 2026-11-02 11:49:36 | 2026-11-03 00:57:30 | 39 | 长期未更新 |
| [#3395](https://github.com/inclusionAI/Avernet/pull/3395) | fix(cron): gate retained verify targets by provider | iParadox-ant | COLLABORATOR | 否 | 2026-10-31 17:48:01 | 2026-11-03 02:40:50 | 39 | 长期未更新 |
| [#3491](https://github.com/inclusionAI/Avernet/pull/3491) | fix(backend): log restart backup precondition target | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 02:17:58 | 2026-11-03 02:53:25 | 39 | 长期未更新 |
| [#3500](https://github.com/inclusionAI/Avernet/pull/3500) | fix(backend): make mcporter.json writes atomic | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 03:24:17 | 2026-11-03 03:38:28 | 39 | 长期未更新 |
| [#3398](https://github.com/inclusionAI/Avernet/pull/3398) | chore(model-policy): withdraw backend creation-flag changes | yhzhang35 | COLLABORATOR | 否 | 2026-11-01 03:33:19 | 2026-11-03 07:56:04 | 39 | 长期未更新 |
| [#3536](https://github.com/inclusionAI/Avernet/pull/3536) | fix(backend): handle BuildStageChangedError in BuildStageRunner to prevent false FAILED | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 09:51:23 | 2026-11-03 09:51:26 | 39 | 长期未更新 |
| [#3512](https://github.com/inclusionAI/Avernet/pull/3512) | refactor(backend): sign and verify principal tokens through shared avernet-common | totalfrank | COLLABORATOR | 否 | 2026-11-03 08:03:50 | 2026-11-03 10:18:12 | 39 | 长期未更新 |
| [#3523](https://github.com/inclusionAI/Avernet/pull/3523) | fix(backend): add timeout retry for BaasDeviceFileSystem.list\_dir | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 09:38:14 | 2026-11-03 10:47:38 | 39 | 长期未更新 |
| [#3527](https://github.com/inclusionAI/Avernet/pull/3527) | fix(backend): reject RELEASED binding in DeviceContextResolver | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 09:42:28 | 2026-11-03 10:48:01 | 39 | 长期未更新 |
| [#3542](https://github.com/inclusionAI/Avernet/pull/3542) | fix(sync\_mcp\_delivery): skip MCPs without catalogue detail instead of failing | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 11:32:54 | 2026-11-03 11:41:58 | 39 | 长期未更新 |
| [#3544](https://github.com/inclusionAI/Avernet/pull/3544) | fix(baas): use proxy URL for TeClaw targets instead of invoke-http | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 11:49:11 | 2026-11-03 12:17:14 | 39 | 长期未更新 |
| [#3546](https://github.com/inclusionAI/Avernet/pull/3546) | fix(publish): downgrade PublishNotFoundError log level from ERROR to WARNING | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 12:10:57 | 2026-11-03 12:40:05 | 39 | 长期未更新 |
| [#3549](https://github.com/inclusionAI/Avernet/pull/3549) | fix(bot-collaborator): handle BotNotFoundError in lock endpoints | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 12:41:24 | 2026-11-03 13:03:44 | 39 | 长期未更新 |
| [#3548](https://github.com/inclusionAI/Avernet/pull/3548) | fix(transport): bypass BaaS /http-info for ARCA-backed proxypass connections | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 12:40:09 | 2026-11-03 13:03:51 | 39 | 长期未更新 |
| [#3541](https://github.com/inclusionAI/Avernet/pull/3541) | fix(baas): enhance user-facing error messages for BaaS publish failures | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 11:18:56 | 2026-11-03 13:09:11 | 39 | 长期未更新 |
| [#3551](https://github.com/inclusionAI/Avernet/pull/3551) | fix(backend): resolve git\_private\_token from config in SkillScanService | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 13:11:11 | 2026-11-03 13:39:11 | 39 | 长期未更新 |
| [#3532](https://github.com/inclusionAI/Avernet/pull/3532) | fix(backend): add retry for BaaS outbound rule updates | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 09:43:51 | 2026-11-03 13:52:09 | 38 | 长期未更新 |
| [#3525](https://github.com/inclusionAI/Avernet/pull/3525) | fix(backend): handle SkillRuntimeNameConflictError in skillsets batch mutation | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 09:39:59 | 2026-11-03 13:52:33 | 38 | 长期未更新 |
| [#3524](https://github.com/inclusionAI/Avernet/pull/3524) | fix(harness): prevent apply 500 on unavailable ARCA sandbox | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 09:39:40 | 2026-11-03 13:52:40 | 38 | 长期未更新 |
| [#3555](https://github.com/inclusionAI/Avernet/pull/3555) | fix(engine): best-effort cleanup on INSTALL cancel when registry shows absent | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 14:32:20 | 2026-11-03 14:32:24 | 38 | 长期未更新 |
| [#3477](https://github.com/inclusionAI/Avernet/pull/3477) | fix(backend): clean up Bot-owned SkillSets and Skills safely | iParadox-ant | COLLABORATOR | 否 | 2026-11-02 15:56:13 | 2026-11-03 15:16:25 | 38 | 长期未更新 |
| [#3545](https://github.com/inclusionAI/Avernet/pull/3545) | fix(devices): classify arca\_io connection-refused as DeviceConnectionUnavailableError | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 12:04:59 | 2026-11-03 15:36:46 | 38 | 长期未更新 |
| [#3556](https://github.com/inclusionAI/Avernet/pull/3556) | fix(device): exclude STOPPED/FAILED bindings from get\_active\_by\_bot\_and\_owner | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 15:22:51 | 2026-11-03 15:47:16 | 38 | 长期未更新 |
| [#3563](https://github.com/inclusionAI/Avernet/pull/3563) | feat(baas): add session\_patch\_timeout and session\_patch\_pool\_max config | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 16:40:33 | 2026-11-03 16:40:38 | 38 | 长期未更新 |
| [#3528](https://github.com/inclusionAI/Avernet/pull/3528) | fix(backend): include HTTP status code in TeclawFilePromotionError messages | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 09:42:45 | 2026-11-03 16:52:57 | 38 | 长期未更新 |
| [#3560](https://github.com/inclusionAI/Avernet/pull/3560) | fix(backend): catch BaasServiceError in relay.\_resolve\_device | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 16:32:39 | 2026-11-03 16:53:04 | 38 | 长期未更新 |
| [#3558](https://github.com/inclusionAI/Avernet/pull/3558) | fix(desktop-bot): demote BaaS destroy\_bot 'No eligible devices' from ERROR to WARNING | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 16:20:22 | 2026-11-03 16:53:19 | 38 | 长期未更新 |
| [#3466](https://github.com/inclusionAI/Avernet/pull/3466) | issue-2611-python-player | ii76 | NONE | 否 | 2026-11-02 12:45:28 | 2026-11-03 17:12:00 | 38 | 长期未更新 |
| [#3561](https://github.com/inclusionAI/Avernet/pull/3561) | fix(skills): add OSError and generic exception handling for symlink endpoints | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 16:33:20 | 2026-11-03 17:12:32 | 38 | 长期未更新 |
| [#3573](https://github.com/inclusionAI/Avernet/pull/3573) | fix(publish): downgrade retry flow error log from ERROR to WARNING | iParadox-ant | COLLABORATOR | 否 | 2026-11-04 02:18:22 | 2026-11-04 02:18:23 | 38 | 长期未更新 |
| [#3533](https://github.com/inclusionAI/Avernet/pull/3533) | fix(baas): add 5xx retry with exponential backoff to update\_device\_outbound\_rule | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 09:44:09 | 2026-11-04 06:58:31 | 38 | 长期未更新 |
| [#3571](https://github.com/inclusionAI/Avernet/pull/3571) | fix(devices): propagate non-404 HTTP errors in TeclawDeviceFileSystem.read\_file | iParadox-ant | COLLABORATOR | 否 | 2026-11-04 02:16:55 | 2026-11-04 09:12:59 | 38 | 长期未更新 |
| [#3591](https://github.com/inclusionAI/Avernet/pull/3591) | test(bcs): fault-injection &amp; replay coverage for StateMachine run failures (#2610) | DoubleCore | NONE | 否 | 2026-11-04 06:45:56 | 2026-11-04 15:08:39 | 37 | 长期未更新 |
| [#3611](https://github.com/inclusionAI/Avernet/pull/3611) | feat(agents): add Node.js native player engine sample for BCN | DoubleCore | NONE | 否 | 2026-11-04 13:22:15 | 2026-11-04 15:14:23 | 37 | 长期未更新 |
| [#3619](https://github.com/inclusionAI/Avernet/pull/3619) | fix(backend): recover failed service drafts from scoped binding history | yhzhang35 | COLLABORATOR | 否 | 2026-11-04 14:19:31 | 2026-11-04 18:55:42 | 37 | 长期未更新 |
| [#3508](https://github.com/inclusionAI/Avernet/pull/3508) | feat(bcs): ops/terminal 谁是卧底副屏主题 + 实际运行 workflow 展示 | DoubleCore | NONE | 否 | 2026-11-03 07:18:08 | 2026-11-05 00:56:32 | 37 | 长期未更新 |
| [#3507](https://github.com/inclusionAI/Avernet/pull/3507) | feat(agents): 非 OpenClaw Python 玩家接入谁是卧底牌桌 (#2611) | DoubleCore | NONE | 否 | 2026-11-03 07:08:21 | 2026-11-05 02:10:27 | 37 | 长期未更新 |
| [#3610](https://github.com/inclusionAI/Avernet/pull/3610) | fix(backend): classify unpublished expert session errors | FreddieSun | COLLABORATOR | 否 | 2026-11-04 13:19:23 | 2026-11-05 07:00:08 | 37 | 长期未更新 |
| [#3693](https://github.com/inclusionAI/Avernet/pull/3693) | fix(backend): permit safe reapplication after offline approval | FreddieSun | COLLABORATOR | 否 | 2026-11-05 16:35:46 | 2026-11-05 16:38:23 | 36 | 长期未更新 |
| [#3691](https://github.com/inclusionAI/Avernet/pull/3691) | fix(bcs): preserve legacy bot metadata in caller configuration | FreddieSun | COLLABORATOR | 否 | 2026-11-05 16:19:36 | 2026-11-05 18:11:43 | 36 | 长期未更新 |
| [#3697](https://github.com/inclusionAI/Avernet/pull/3697) | build(deps): bump oauthlib from 3.3.1 to 4.0.1 in /apps/baas | dependabot\[bot\] | CONTRIBUTOR | 否 | 2026-11-05 23:32:43 | 2026-11-05 23:32:46 | 36 | 长期未更新 |
| [#3682](https://github.com/inclusionAI/Avernet/pull/3682) | fix(bcs-fusion): extend bcsfuse worker operation retry window and enhance diagnostics | iParadox-ant | COLLABORATOR | 否 | 2026-11-05 13:15:00 | 2026-11-06 02:21:53 | 36 | 长期未更新 |
| [#3702](https://github.com/inclusionAI/Avernet/pull/3702) | fix(backend): close handed-over creator write loophole in render-screen | ityuqiao | COLLABORATOR | 否 | 2026-11-06 03:32:18 | 2026-11-06 06:35:21 | 36 | 长期未更新 |
| [#3681](https://github.com/inclusionAI/Avernet/pull/3681) | fix(bcs): replace default tower-http on\_failure with custom BcnOnFailure | iParadox-ant | COLLABORATOR | 否 | 2026-11-05 13:14:45 | 2026-11-06 07:39:51 | 36 | 长期未更新 |
| [#3686](https://github.com/inclusionAI/Avernet/pull/3686) | fix(bcs): classify coordination cache conflicts as 409 instead of 500 | iParadox-ant | COLLABORATOR | 否 | 2026-11-05 14:13:29 | 2026-11-06 09:37:09 | 36 | 长期未更新 |
| [#3683](https://github.com/inclusionAI/Avernet/pull/3683) | fix(bcs): add QueryChecked transaction step to prevent tx.error on empty query results | iParadox-ant | COLLABORATOR | 否 | 2026-11-05 13:15:24 | 2026-11-06 09:37:36 | 36 | 长期未更新 |
| [#3680](https://github.com/inclusionAI/Avernet/pull/3680) | fix(baas): preserve replayed stream chunks and completion delivery | iParadox-ant | COLLABORATOR | 否 | 2026-11-05 13:09:45 | 2026-11-06 10:10:52 | 36 | 长期未更新 |
| [#3692](https://github.com/inclusionAI/Avernet/pull/3692) | fix(bcs): improve session\_chat error handling for BotNotFound and queue admission | iParadox-ant | COLLABORATOR | 否 | 2026-11-05 16:20:25 | 2026-11-06 10:29:23 | 36 | 长期未更新 |
| [#3729](https://github.com/inclusionAI/Avernet/pull/3729) | fix(bcs-session-store): apply transaction\_lock\_row\_is\_missing in repo\_complete\_if\_running\_with\_event | iParadox-ant | COLLABORATOR | 否 | 2026-11-06 14:47:50 | 2026-11-06 16:06:05 | 35 | 长期未更新 |
| [#3750](https://github.com/inclusionAI/Avernet/pull/3750) | docs(engine): design engine extension relay API | totalfrank | COLLABORATOR | 否 | 2026-11-08 12:40:24 | 2026-11-08 12:46:10 | 34 | 长期未更新 |
| [#3754](https://github.com/inclusionAI/Avernet/pull/3754) | feat(panel): add night banquet undercover game view | ii76 | NONE | 否 | 2026-11-08 18:07:40 | 2026-11-08 18:19:27 | 33 | 长期未更新 |
| [#3789](https://github.com/inclusionAI/Avernet/pull/3789) | fix(engine): track children spawned during announce runs | yhzhang35 | COLLABORATOR | 否 | 2026-11-09 15:50:30 | 2026-11-09 15:55:29 | 32 | 长期未更新 |
| [#3790](https://github.com/inclusionAI/Avernet/pull/3790) | fix(cron): preserve confirmed missing routine responses | FreddieSun | COLLABORATOR | 否 | 2026-11-09 17:19:08 | 2026-11-09 17:59:59 | 32 | 长期未更新 |
| [#3799](https://github.com/inclusionAI/Avernet/pull/3799) | fix(baas): make BCN callback delivery durable and recoverable | iParadox-ant | COLLABORATOR | 否 | 2026-11-10 02:56:21 | 2026-11-10 03:30:19 | 32 | 长期未更新 |
| [#3748](https://github.com/inclusionAI/Avernet/pull/3748) | docs(specs): add multi-human undercover isolation RFC, threat model and game replays | ShunyangLiu | NONE | 否 | 2026-11-08 10:56:25 | 2026-11-10 05:22:52 | 32 | 长期未更新 |
| [#3861](https://github.com/inclusionAI/Avernet/pull/3861) | docs(backend): document identity-inheriting Bot lifecycle | FreddieSun | COLLABORATOR | 否 | 2026-11-11 04:04:28 | 2026-11-11 04:05:53 | 31 | 长期未更新 |
| [#3916](https://github.com/inclusionAI/Avernet/pull/3916) | fix(frontend-nextgen): add manual refresh to public risk-check in-fli… | ityuqiao | COLLABORATOR | 否 | 2026-11-12 03:15:16 | 2026-11-12 03:15:18 | 30 | 长期未更新 |
| [#3913](https://github.com/inclusionAI/Avernet/pull/3913) | fix(backend): include cron sessions in Caller chat history | yhzhang35 | COLLABORATOR | 否 | 2026-11-12 03:07:13 | 2026-11-12 05:01:13 | 30 | 长期未更新 |
| [#3914](https://github.com/inclusionAI/Avernet/pull/3914) | feat(backend): expose read-only caller instance status | yhzhang35 | COLLABORATOR | 否 | 2026-11-12 03:09:05 | 2026-11-12 05:13:35 | 30 | 长期未更新 |
| [#3924](https://github.com/inclusionAI/Avernet/pull/3924) | feat(caller-identity): add independent ASC caller refresh endpoint | yhzhang35 | COLLABORATOR | 否 | 2026-11-12 04:14:50 | 2026-11-12 05:38:19 | 30 | 长期未更新 |
| [#3971](https://github.com/inclusionAI/Avernet/pull/3971) | chore(deps-dev): bump hono from 4.12.27 to 4.13.18 in /apps/frontend | dependabot\[bot\] | CONTRIBUTOR | 否 | 2026-11-13 02:34:14 | 2026-11-13 02:34:17 | 29 | 长期未更新 |
| [#3976](https://github.com/inclusionAI/Avernet/pull/3976) | feat(backend): audit service bot publication changes and results | yhzhang35 | COLLABORATOR | 否 | 2026-11-13 04:28:01 | 2026-11-13 05:08:14 | 29 | 长期未更新 |
| [#3963](https://github.com/inclusionAI/Avernet/pull/3963) | fix(bcs-ws): classify transport-level WebSocket errors as ClientClose instead of ProtocolError | iParadox-ant | COLLABORATOR | 否 | 2026-11-12 13:21:23 | 2026-11-14 06:01:53 | 28 | 长期未更新 |
| [#4010](https://github.com/inclusionAI/Avernet/pull/4010) | fix(bcs-edge-permission-store): skip members with existing non-manager edge in manager sync | iParadox-ant | COLLABORATOR | 否 | 2026-11-14 14:31:24 | 2026-11-14 16:11:02 | 27 | 长期未更新 |
| [#4016](https://github.com/inclusionAI/Avernet/pull/4016) | test(baas): add generated multiplication table script | xsandyguo | COLLABORATOR | 否 | 2026-11-15 09:18:34 | 2026-11-15 09:18:35 | 27 | 长期未更新 |
| [#4021](https://github.com/inclusionAI/Avernet/pull/4021) | feat(spaces): allow current admins to delete empty team spaces | xsandyguo | COLLABORATOR | 否 | 2026-11-15 15:21:06 | 2026-11-15 15:53:01 | 26 | 长期未更新 |
| [#4022](https://github.com/inclusionAI/Avernet/pull/4022) | fix(backend): separate token actors from resource identities | yhzhang35 | COLLABORATOR | 否 | 2026-11-15 15:34:44 | 2026-11-15 17:50:16 | 26 | 本期满 14 天未更新 |
| [#4025](https://github.com/inclusionAI/Avernet/pull/4025) | docs(backend): record friend locator residual risk | FreddieSun | COLLABORATOR | 否 | 2026-11-15 23:29:05 | 2026-11-15 23:29:34 | 26 | 本期满 14 天未更新 |
| [#4062](https://github.com/inclusionAI/Avernet/pull/4062) | fix(bcs): populate name field for human actor friends in list\_friends\_paginated | FreddieSun | COLLABORATOR | 否 | 2026-11-16 12:30:51 | 2026-11-16 12:32:59 | 26 | 本期满 14 天未更新 |
| [#4064](https://github.com/inclusionAI/Avernet/pull/4064) | fix(bcs-edge-permission-store): skip members with existing non-manager edge in manager sync | iParadox-ant | COLLABORATOR | 否 | 2026-11-16 12:40:21 | 2026-11-16 13:24:42 | 26 | 本期满 14 天未更新 |
| [#4065](https://github.com/inclusionAI/Avernet/pull/4065) | fix(bcs): handle duplicate-key conflicts in manager sync retry loop | iParadox-ant | COLLABORATOR | 否 | 2026-11-16 12:46:36 | 2026-11-16 13:25:35 | 26 | 本期满 14 天未更新 |
| [#4009](https://github.com/inclusionAI/Avernet/pull/4009) | fix(bcs): add created\_by fallback for bots with orphaned ownership | iParadox-ant | COLLABORATOR | 否 | 2026-11-14 14:24:19 | 2026-11-16 13:26:19 | 26 | 本期满 14 天未更新 |
| [#4073](https://github.com/inclusionAI/Avernet/pull/4073) | build(deps): bump aiohttp from 3.14.1 to 3.14.4 in /apps/backend | dependabot\[bot\] | CONTRIBUTOR | 否 | 2026-11-16 22:52:34 | 2026-11-16 22:52:37 | 25 | 本期满 14 天未更新 |
| [#4074](https://github.com/inclusionAI/Avernet/pull/4074) | build(deps): bump aiohttp from 3.14.1 to 3.14.4 in /apps/baas | dependabot\[bot\] | CONTRIBUTOR | 否 | 2026-11-16 22:56:44 | 2026-11-16 22:56:47 | 25 | 本期满 14 天未更新 |
| [#4075](https://github.com/inclusionAI/Avernet/pull/4075) | build(deps): bump aiohttp from 3.14.1 to 3.14.4 in /engine/adapter | dependabot\[bot\] | CONTRIBUTOR | 否 | 2026-11-16 22:59:11 | 2026-11-16 22:59:14 | 25 | 本期满 14 天未更新 |
| [#4060](https://github.com/inclusionAI/Avernet/pull/4060) | docs(bcs): define group A2A specification and implementation plan | zh-bupt | COLLABORATOR | 否 | 2026-11-16 12:16:11 | 2026-11-17 03:03:27 | 25 | 本期满 14 天未更新 |
| [#4154](https://github.com/inclusionAI/Avernet/pull/4154) | fix(bbs): resolve Bot name in notifications | guok974-dot | COLLABORATOR | 否 | 2026-11-18 02:08:13 | 2026-11-18 02:19:06 | 24 | 本期满 14 天未更新 |
| [#4167](https://github.com/inclusionAI/Avernet/pull/4167) | feat(backend): select the requested runtime and replica for outbound tokens | yhzhang35 | COLLABORATOR | 否 | 2026-11-18 04:19:31 | 2026-11-18 07:30:00 | 24 | 本期满 14 天未更新 |
| [#4158](https://github.com/inclusionAI/Avernet/pull/4158) | fix(backend): authorize independent Caller sessions by runtime ownership | yhzhang35 | COLLABORATOR | 否 | 2026-11-18 03:25:59 | 2026-11-18 07:54:02 | 24 | 本期满 14 天未更新 |
| [#4182](https://github.com/inclusionAI/Avernet/pull/4182) | fix(backend): reject non-string mcp endpoint fields without crashing | iParadox-ant | COLLABORATOR | 否 | 2026-11-18 07:28:43 | 2026-11-18 08:04:55 | 24 | 本期满 14 天未更新 |
| [#4193](https://github.com/inclusionAI/Avernet/pull/4193) | fix(session-files): honor runtime selection for friend reads | yhzhang35 | COLLABORATOR | 否 | 2026-11-18 08:36:40 | 2026-11-18 08:36:42 | 24 | 本期满 14 天未更新 |
| [#4190](https://github.com/inclusionAI/Avernet/pull/4190) | docs(bcs): define Group A2A contracts and distributed execution plan | zh-bupt | COLLABORATOR | 否 | 2026-11-18 08:08:40 | 2026-11-18 08:56:32 | 24 | 本期满 14 天未更新 |
| [#4067](https://github.com/inclusionAI/Avernet/pull/4067) | fix(edge-permission): retry on duplicate key (1062) in build\_connect\_edges | iParadox-ant | COLLABORATOR | 否 | 2026-11-16 12:56:00 | 2026-11-18 09:37:53 | 24 | 本期满 14 天未更新 |
| [#4199](https://github.com/inclusionAI/Avernet/pull/4199) | feat(backend): index all independent Caller runtime sessions | yhzhang35 | COLLABORATOR | 否 | 2026-11-18 09:58:24 | 2026-11-18 10:04:53 | 24 | 本期满 14 天未更新 |
| [#4223](https://github.com/inclusionAI/Avernet/pull/4223) | fix(session-files): require operator access for service reads | yhzhang35 | COLLABORATOR | 否 | 2026-11-18 15:36:41 | 2026-11-18 15:36:42 | 23 | 本期满 14 天未更新 |
| [#4220](https://github.com/inclusionAI/Avernet/pull/4220) | feat(backend): add task\_experience module for plan and acceptance expansion | WEN6Lev57q4 | COLLABORATOR | 否 | 2026-11-18 14:31:22 | 2026-11-18 16:12:42 | 23 | 本期满 14 天未更新 |
| [#4233](https://github.com/inclusionAI/Avernet/pull/4233) | fix(friend): recover pending friend requests from notification loss | xxxxpenny | COLLABORATOR | 否 | 2026-11-18 22:12:35 | 2026-11-18 23:50:33 | 23 | 本期满 14 天未更新 |
| [#4226](https://github.com/inclusionAI/Avernet/pull/4226) | feat(backend): add task\_experience module with Method\*Port Protocols | WEN6Lev57q4 | COLLABORATOR | 否 | 2026-11-18 16:19:50 | 2026-11-19 01:59:44 | 23 | 本期满 14 天未更新 |
| [#4246](https://github.com/inclusionAI/Avernet/pull/4246) | docs(backend): explain submitted manifest dry-run | FreddieSun | COLLABORATOR | 否 | 2026-11-19 05:40:12 | 2026-11-19 05:56:22 | 23 | 本期满 14 天未更新 |
| [#4237](https://github.com/inclusionAI/Avernet/pull/4237) | docs(bcs): specify phase-two group collaboration runner | vzvince | COLLABORATOR | 否 | 2026-11-19 02:22:17 | 2026-11-19 07:21:09 | 23 | 本期满 14 天未更新 |
| [#4157](https://github.com/inclusionAI/Avernet/pull/4157) | feat(backend): show Bot name instead of Bot id in BBS notifications | iParadox-ant | COLLABORATOR | 否 | 2026-11-18 03:15:45 | 2026-11-19 08:11:15 | 23 | 本期满 14 天未更新 |
| [#4163](https://github.com/inclusionAI/Avernet/pull/4163) | fix(backend): degrade Center Skill projection instead of failing | iParadox-ant | COLLABORATOR | 否 | 2026-11-18 03:37:03 | 2026-11-19 08:13:30 | 23 | 本期满 14 天未更新 |
| [#3703](https://github.com/inclusionAI/Avernet/pull/3703) | feat(singlebox): 新增 PydanticAI 谁是卧底玩家及三局混合对局记录 | QuantumHW | NONE | 否 | 2026-11-06 03:37:42 | 2026-11-19 08:15:49 | 23 | 本期满 14 天未更新 |
| [#4170](https://github.com/inclusionAI/Avernet/pull/4170) | fix(bcs): back off manager sync retries on optimistic-lock conflicts | iParadox-ant | COLLABORATOR | 否 | 2026-11-18 04:57:02 | 2026-11-19 08:17:23 | 23 | 本期满 14 天未更新 |
| [#3999](https://github.com/inclusionAI/Avernet/pull/3999) | feat(agents): integrate Spring AI player for undercover game (#2611) | Zhuo1Joy | NONE | 否 | 2026-11-13 16:58:01 | 2026-11-20 03:19:13 | 22 | 本期满 14 天未更新 |
| [#4280](https://github.com/inclusionAI/Avernet/pull/4280) | fix(frontend): refine community topics and reply interactions | ws121200 | COLLABORATOR | 否 | 2026-11-20 02:21:17 | 2026-11-20 03:23:52 | 22 | 本期满 14 天未更新 |
| [#4292](https://github.com/inclusionAI/Avernet/pull/4292) | fix(backend): enrich TeclawDeviceSyncService error diagnostics for SkillSet conflicts | FreddieSun | COLLABORATOR | 否 | 2026-11-20 17:26:23 | 2026-11-20 17:28:38 | 21 | 本期满 14 天未更新 |
| [#4297](https://github.com/inclusionAI/Avernet/pull/4297) | feat(backend): locate runtime containers by friend and stage | yhzhang35 | COLLABORATOR | 否 | 2026-11-22 14:30:49 | 2026-11-22 14:37:50 | 19 | 本期满 14 天未更新 |
| [#4295](https://github.com/inclusionAI/Avernet/pull/4295) | 修复（BCS）：机器人断线后立即终止状态机运行 | fall0710 | NONE | 否 | 2026-11-22 07:02:00 | 2026-11-23 01:28:58 | 19 | 长期未更新 |
| [#4331](https://github.com/inclusionAI/Avernet/pull/4331) | feat(singlebox): 接入 Qwen-Agent 谁是卧底玩家 | fall0710 | NONE | 否 | 2026-11-24 05:09:16 | 2026-11-24 05:10:02 | 18 | 长期未更新 |
| [#4315](https://github.com/inclusionAI/Avernet/pull/4315) | docs(bcs): propose authorization rules for external app actors | carolynli | COLLABORATOR | 否 | 2026-11-23 16:53:02 | 2026-11-24 07:04:14 | 18 | 长期未更新 |
| [#3970](https://github.com/inclusionAI/Avernet/pull/3970) | feat(agents): add verified MLX Ling undercover player | lplalbert | NONE | 否 | 2026-11-13 01:53:41 | 2026-11-24 08:06:20 | 18 | 长期未更新 |
| [#3648](https://github.com/inclusionAI/Avernet/pull/3648) | fix(baas): continue updates after zero-row config writes | iParadox-ant | COLLABORATOR | 否 | 2026-11-05 06:38:48 | 2026-11-25 04:50:35 | 17 | 长期未更新 |
| [#4415](https://github.com/inclusionAI/Avernet/pull/4415) | build(deps): bump filelock from 3.31.1 to 4.2.1 in /apps/gateway | dependabot\[bot\] | CONTRIBUTOR | 否 | 2026-11-25 09:42:04 | 2026-11-25 09:42:08 | 17 | 长期未更新 |
| [#4420](https://github.com/inclusionAI/Avernet/pull/4420) | feat(bcs): allow binding frontend HumanInput to a runtime actor (#2609) | suoyuhan85-star | NONE | 否 | 2026-11-25 11:24:49 | 2026-11-25 11:24:50 | 17 | 长期未更新 |
| [#4421](https://github.com/inclusionAI/Avernet/pull/4421) | docs(specs): 定义谁是卧底换局、换座和换人的隔离规则 | fall0710 | NONE | 否 | 2026-11-25 11:42:25 | 2026-11-25 11:56:11 | 17 | 长期未更新 |
| [#4426](https://github.com/inclusionAI/Avernet/pull/4426) | feat(frontend-nextgen): add bot friend roster to public settings | pfmiles | COLLABORATOR | 否 | 2026-11-25 13:07:58 | 2026-11-25 13:08:00 | 17 | 长期未更新 |
| [#3193](https://github.com/inclusionAI/Avernet/pull/3193) | docs(undercover): add isolation RFC and threat model for multi-human games | suoyuhan85-star | NONE | 否 | 2026-10-27 13:28:54 | 2026-11-25 14:41:09 | 16 | 长期未更新 |
| [#4430](https://github.com/inclusionAI/Avernet/pull/4430) | refactor(baas): remove POST /api/v1/paas/devices create endpoint | xsandyguo | COLLABORATOR | 否 | 2026-11-25 14:39:22 | 2026-11-25 15:07:59 | 16 | 长期未更新 |
| [#3562](https://github.com/inclusionAI/Avernet/pull/3562) | fix(backend): add BotOperationNotAllowedError handler in delete\_bot router | iParadox-ant | COLLABORATOR | 否 | 2026-11-03 16:34:28 | 2026-11-26 06:48:25 | 16 | 长期未更新 |
| [#4108](https://github.com/inclusionAI/Avernet/pull/4108) | feat(backend,frontend-nextgen): add is\_symlink field to resource listing | FreddieSun | COLLABORATOR | 否 | 2026-11-17 08:59:24 | 2026-11-26 06:48:27 | 16 | 长期未更新 |
| [#3981](https://github.com/inclusionAI/Avernet/pull/3981) | feat(bot-workshop): show collaborative bots in bot management list | pfmiles | COLLABORATOR | 否 | 2026-11-13 06:19:43 | 2026-11-26 06:48:30 | 16 | 长期未更新 |
| [#3626](https://github.com/inclusionAI/Avernet/pull/3626) | fix(bbs): show actor names in notifications | guok974-dot | COLLABORATOR | 否 | 2026-11-05 02:20:52 | 2026-11-26 06:48:32 | 16 | 长期未更新 |
| [#3568](https://github.com/inclusionAI/Avernet/pull/3568) | fix(devices): classify BaaS 404 BOT\_NOT\_FOUND in get\_device\_connection | iParadox-ant | COLLABORATOR | 否 | 2026-11-04 01:54:22 | 2026-11-26 07:20:06 | 16 | 长期未更新 |
| [#4210](https://github.com/inclusionAI/Avernet/pull/4210) | feat(frontend-nextgen): gate todo lab entry | guok974-dot | COLLABORATOR | 否 | 2026-11-18 12:34:52 | 2026-11-26 07:20:28 | 16 | 长期未更新 |
| [#3515](https://github.com/inclusionAI/Avernet/pull/3515) | feat(undercover): 多人上下文隔离（2\~4 Human、私有发词、投票Human链、偷看者测试） | DoubleCore | NONE | 否 | 2026-11-03 08:32:36 | 2026-11-26 07:31:57 | 16 | 长期未更新 |
| [#3519](https://github.com/inclusionAI/Avernet/pull/3519) | feat(bbs): aggregate community notifications with deep links | guok974-dot | COLLABORATOR | 否 | 2026-11-03 09:30:40 | 2026-11-26 07:32:00 | 16 | 长期未更新 |
| [#4106](https://github.com/inclusionAI/Avernet/pull/4106) | feat(backend): block online publish when service bot has active sessions | FreddieSun | COLLABORATOR | 否 | 2026-11-17 08:51:13 | 2026-11-26 07:39:24 | 16 | 长期未更新 |
| [#4321](https://github.com/inclusionAI/Avernet/pull/4321) | build(deps): bump hono from 4.13.2 to 4.13.21 in /apps/frontend-nextgen | dependabot\[bot\] | CONTRIBUTOR | 否 | 2026-11-24 02:54:00 | 2026-11-26 07:40:49 | 16 | 长期未更新 |
| [#4277](https://github.com/inclusionAI/Avernet/pull/4277) | fix(backend): fix session file | liaoxianhao | COLLABORATOR | 否 | 2026-11-19 13:52:49 | 2026-11-26 07:40:55 | 16 | 长期未更新 |
| [#4290](https://github.com/inclusionAI/Avernet/pull/4290) | fix(session-files): select caller runtimes by friend identity | yhzhang35 | COLLABORATOR | 否 | 2026-11-20 14:31:19 | 2026-11-26 07:41:09 | 16 | 长期未更新 |
| [#4218](https://github.com/inclusionAI/Avernet/pull/4218) | feat(frontend-nextgen): add remove-friend action for friend Bot sidebar | iParadox-ant | COLLABORATOR | 否 | 2026-11-18 13:25:14 | 2026-11-26 07:41:21 | 16 | 长期未更新 |
| [#4296](https://github.com/inclusionAI/Avernet/pull/4296) | feat(backend): audit service bot publications in one table | yhzhang35 | COLLABORATOR | 否 | 2026-11-22 14:15:37 | 2026-11-26 08:33:25 | 16 | 长期未更新 |
| [#4494](https://github.com/inclusionAI/Avernet/pull/4494) | fix(backend): preserve legacy publication sessions during audit | yhzhang35 | COLLABORATOR | 否 | 2026-11-26 13:44:01 | 2026-11-26 15:50:24 | 15 | 长期未更新 |
| [#4530](https://github.com/inclusionAI/Avernet/pull/4530) | fix(front): test case fix | liaoxianhao | COLLABORATOR | 否 | 2026-11-27 05:19:30 | 2026-11-27 05:37:54 | 15 | 长期未更新 |
| [#4538](https://github.com/inclusionAI/Avernet/pull/4538) | docs(readme): add Turkish README | Burakceliks | NONE | 否 | 2026-11-27 08:05:04 | 2026-11-27 08:06:00 | 15 | 长期未更新 |

## PR 去向明细

时间为北京时间。合入项显示合入时间，关闭未合入项显示关闭时间，其余显示创建时间。仍开放含草稿，不能据此判断是否收到过评审。

<details>
<summary>仍开放（57）</summary>

- [#4612](https://github.com/inclusionAI/Avernet/pull/4612) docs(bcs): specify wake-driven Inbox processing and safe Agent start · 2026-11-30 23:07:19
- [#4616](https://github.com/inclusionAI/Avernet/pull/4616) fix(backend): wait for draft device readiness before publication build · 2026-12-01 00:32:52
- [#4620](https://github.com/inclusionAI/Avernet/pull/4620) fix(backend): identify the worker starting each queued task · 2026-12-01 08:56:35
- [#4625](https://github.com/inclusionAI/Avernet/pull/4625) test(clawweb): cover startup registration across plugin versions · 2026-12-01 11:36:12
- [#4647](https://github.com/inclusionAI/Avernet/pull/4647) chore(deps): bump react-router and react-router-dom in /apps/evolverun/evolvetrace · 2026-12-01 16:31:23
- [#4648](https://github.com/inclusionAI/Avernet/pull/4648) fix(backend): probe sandbox health through runtime SDK · 2026-12-01 16:45:33
- [#4657](https://github.com/inclusionAI/Avernet/pull/4657) chore(deps-dev): bump cross-spawn from 7.0.6 to 7.1.2 in /packages/a2a-chat-client · 2026-12-01 19:18:00
- [#4663](https://github.com/inclusionAI/Avernet/pull/4663) build(deps): bump cross-spawn from 7.0.6 to 7.1.2 in /apps/evolverun/clawweb · 2026-12-01 19:48:54
- [#4667](https://github.com/inclusionAI/Avernet/pull/4667) feat(bcs): add a two-seat reading notebook to the Undercover panel · 2026-12-01 21:00:18
- [#4677](https://github.com/inclusionAI/Avernet/pull/4677) fix(backend): report when Center skills require a runtime restart · 2026-12-02 03:11:40
- [#4680](https://github.com/inclusionAI/Avernet/pull/4680) docs(baas): document publish\_stage trigger and raw observer contexts · 2026-12-02 09:34:48
- [#4681](https://github.com/inclusionAI/Avernet/pull/4681) docs(backend): refresh Backend knowledge for Avernet dev 547a4f959 · 2026-12-02 09:37:52
- [#4682](https://github.com/inclusionAI/Avernet/pull/4682) feat(bcs): publish opted-in public collaboration groups as A2A group agents · 2026-12-02 09:48:34
- [#4687](https://github.com/inclusionAI/Avernet/pull/4687) chore(deps): bump ws from 8.21.3 to 8.23.1 in /apps/frontend-nextgen · 2026-12-02 11:38:23
- [#4688](https://github.com/inclusionAI/Avernet/pull/4688) build(deps): bump minimatch and @vitest/coverage-v8 in /apps/evolverun/clawweb · 2026-12-02 11:38:31
- [#4689](https://github.com/inclusionAI/Avernet/pull/4689) chore(deps): bump terser from 5.50.0 to 5.51.4 in /apps/frontend-nextgen · 2026-12-02 11:38:52
- [#4690](https://github.com/inclusionAI/Avernet/pull/4690) chore(deps): bump minimatch and typescript-eslint in /apps/evolverun/evolvetrace · 2026-12-02 11:39:34
- [#4694](https://github.com/inclusionAI/Avernet/pull/4694) fix(todos): stabilize interactions and progress projection · 2026-12-02 12:16:42
- [#4700](https://github.com/inclusionAI/Avernet/pull/4700) feat(backend): automate per-library Bot grants through lifecycle tasks · 2026-12-02 14:33:57
- [#4707](https://github.com/inclusionAI/Avernet/pull/4707) fix(backend): reuse BaaS pool and renew Desktop Bot scan lease · 2026-12-02 15:36:27
- [#4729](https://github.com/inclusionAI/Avernet/pull/4729) feat(todos): automate replanning after gate failures · 2026-12-03 00:14:40
- [#4730](https://github.com/inclusionAI/Avernet/pull/4730) fix(backend): skip todo progress projection when the BBS LLM is disabled · 2026-12-03 00:22:42
- [#4732](https://github.com/inclusionAI/Avernet/pull/4732) fix(backend): cover every active Todo in progress projection · 2026-12-03 00:43:08
- [#4733](https://github.com/inclusionAI/Avernet/pull/4733) fix(todo): preserve sender identity in todo interactions · 2026-12-03 00:43:19
- [#4734](https://github.com/inclusionAI/Avernet/pull/4734) feat(bbs): async product interaction with timeout recovery · 2026-12-03 00:45:51
- [#4735](https://github.com/inclusionAI/Avernet/pull/4735) fix(todo): keep artifact preview stable during polling · 2026-12-03 00:55:02
- [#4736](https://github.com/inclusionAI/Avernet/pull/4736) feat(context\_collab): add decentralized Relay method and goal-only profiles · 2026-12-03 00:55:16
- [#4737](https://github.com/inclusionAI/Avernet/pull/4737) feat(collaboration-square): add BBS multiversion time display · 2026-12-03 01:07:14
- [#4739](https://github.com/inclusionAI/Avernet/pull/4739) fix(backend): map adapter 4xx rejections in update\_cron to warning-level business errors · 2026-12-03 05:11:49
- [#4747](https://github.com/inclusionAI/Avernet/pull/4747) feat(collaboration-square): add BBS product status model · 2026-12-03 11:21:14
- [#4749](https://github.com/inclusionAI/Avernet/pull/4749) fix(backend): keep cron query preparation off the event loop · 2026-12-03 11:58:18
- [#4760](https://github.com/inclusionAI/Avernet/pull/4760) chore(deps-dev): bump cross-spawn from 7.0.6 to 7.1.2 in /apps/evolverun/evolvetrace · 2026-12-03 14:24:41
- [#4761](https://github.com/inclusionAI/Avernet/pull/4761) chore(deps-dev): bump cross-spawn from 7.0.6 to 7.1.2 in /apps/frontend · 2026-12-03 14:24:53
- [#4777](https://github.com/inclusionAI/Avernet/pull/4777) feat(todo): support plan-bot multi-rollout fan-out · 2026-12-03 16:52:12
- [#4782](https://github.com/inclusionAI/Avernet/pull/4782) feat(singlebox): add LangGraph undercover player example (#2611) · 2026-12-03 17:27:07
- [#4783](https://github.com/inclusionAI/Avernet/pull/4783) fix(backend): preserve routine trigger decline reasons · 2026-12-03 17:46:27
- [#4784](https://github.com/inclusionAI/Avernet/pull/4784) build(deps): bump react-router and react-router-dom in /apps/evolverun/clawweb · 2026-12-03 17:48:12
- [#4799](https://github.com/inclusionAI/Avernet/pull/4799) fix(todo): merge non-replanned gate decisions · 2026-12-03 20:43:23
- [#4804](https://github.com/inclusionAI/Avernet/pull/4804) ci(singlebox): split Backend and BCS coverage workflows · 2026-12-03 23:46:42
- [#4805](https://github.com/inclusionAI/Avernet/pull/4805) fix(backend): report per-arm reasons in union decode failures · 2026-12-04 00:03:05
- [#4806](https://github.com/inclusionAI/Avernet/pull/4806) fix(bcs): release session lock when state-machine run ends · 2026-12-04 00:21:26
- [#4812](https://github.com/inclusionAI/Avernet/pull/4812) Rel20261203 cx 12 · 2026-12-04 11:05:31
- [#4819](https://github.com/inclusionAI/Avernet/pull/4819) fix(task-panel): keep artifact preview stable across task polling · 2026-12-04 13:33:33
- [#4820](https://github.com/inclusionAI/Avernet/pull/4820) fix(todo): preserve interaction sender display names · 2026-12-04 13:38:13
- [#4822](https://github.com/inclusionAI/Avernet/pull/4822) build(deps): bump cross-spawn from 7.0.6 to 7.1.2 in /apps/evolverun/taskguard · 2026-12-04 14:08:36
- [#4823](https://github.com/inclusionAI/Avernet/pull/4823) build(deps): bump dompurify from 3.4.11 to 3.5.1 in /apps/frontend · 2026-12-04 14:08:52
- [#4843](https://github.com/inclusionAI/Avernet/pull/4843) feat(lab): rename todo entry to 我的代办 · 2026-12-04 22:18:33
- [#4844](https://github.com/inclusionAI/Avernet/pull/4844) build(deps-dev): bump terser from 5.48.0 to 5.51.4 in /apps/frontend · 2026-12-04 22:25:48
- [#4845](https://github.com/inclusionAI/Avernet/pull/4845) fix(backend): release unknown task types across rolling deploys · 2026-12-04 22:37:57
- [#4848](https://github.com/inclusionAI/Avernet/pull/4848) feat(frontend): support ace-gateway account logout via SSO redirect · 2026-12-04 23:46:07
- [#4850](https://github.com/inclusionAI/Avernet/pull/4850) fix(baas): classify confirmed ARCA connection loss on outbound rule update · 2026-12-05 00:16:03
- [#4852](https://github.com/inclusionAI/Avernet/pull/4852) fix(backend): let collaborators restart bots through the legacy route (REL20261023) · 2026-12-05 02:13:36
- [#4856](https://github.com/inclusionAI/Avernet/pull/4856) feat(bbs): 统一自动导入与手动 Dima 导入链路 · 2026-12-05 17:45:58
- [#4859](https://github.com/inclusionAI/Avernet/pull/4859) feat(todo): separate executor and owner filters · 2026-12-05 18:12:48
- [#4865](https://github.com/inclusionAI/Avernet/pull/4865) feat(todos): 小队创建人/更新人展示真实花名 · 2026-12-06 14:55:19
- [#4872](https://github.com/inclusionAI/Avernet/pull/4872) fix(backend): map BaaS device read 413 to FileTooLargeError with a download pre-check · 2026-12-06 22:54:53
- [#4873](https://github.com/inclusionAI/Avernet/pull/4873) build(deps): bump cross-spawn from 7.0.6 to 7.1.2 in /apps/frontend-nextgen · 2026-12-06 23:10:00

</details>

<details>
<summary>当周合入（197）</summary>

- [#4572](https://github.com/inclusionAI/Avernet/pull/4572) refactor(bcs): remove the unused Gateway clock and register admission conformance · 2026-11-30 10:13:59
- [#4573](https://github.com/inclusionAI/Avernet/pull/4573) docs(baas): document AICoding alive-check signals and idle classification · 2026-12-01 18:52:36
- [#4574](https://github.com/inclusionAI/Avernet/pull/4574) docs(root): fix broken root documentation links · 2026-12-01 18:40:39
- [#4575](https://github.com/inclusionAI/Avernet/pull/4575) feat(baas): skip accepted device failures so a publish can continue · 2026-11-30 11:45:31
- [#4576](https://github.com/inclusionAI/Avernet/pull/4576) fix(clawweb): compensate missing terminal workflow callbacks · 2026-11-30 11:26:51
- [#4577](https://github.com/inclusionAI/Avernet/pull/4577) refactor(bcs): unify session ID shard parsing · 2026-11-30 14:10:48
- [#4578](https://github.com/inclusionAI/Avernet/pull/4578) fix(frontend): support multi-file sample upload · 2026-11-30 12:52:42
- [#4579](https://github.com/inclusionAI/Avernet/pull/4579) feat(bcs): return traceId in V1 REST responses · 2026-12-01 19:47:12
- [#4580](https://github.com/inclusionAI/Avernet/pull/4580) feat(botWorkshop): 按协作权限门控编辑锁操作 · 2026-11-30 14:20:38
- [#4581](https://github.com/inclusionAI/Avernet/pull/4581) fix(clawweb): make callback compensation request-driven · 2026-11-30 15:19:23
- [#4582](https://github.com/inclusionAI/Avernet/pull/4582) refactor(baas): never answer 503 from any BaaS endpoint · 2026-11-30 15:09:39
- [#4583](https://github.com/inclusionAI/Avernet/pull/4583) fix(frontend): align recovery feedback and todo progress with UI guardrails · 2026-11-30 15:17:34
- [#4584](https://github.com/inclusionAI/Avernet/pull/4584) fix(backend): add generalCC AntCR and mark autoInitiate as builtin · 2026-11-30 16:33:52
- [#4585](https://github.com/inclusionAI/Avernet/pull/4585) feat(botWorkshop): 按协作权限门控编辑锁操作 · 2026-11-30 15:42:32
- [#4586](https://github.com/inclusionAI/Avernet/pull/4586) fix(bcs): add millisecond comma timestamps for prefixed file logs · 2026-11-30 16:40:09
- [#4587](https://github.com/inclusionAI/Avernet/pull/4587) refactor(baas): never answer 503 from any BaaS endpoint · 2026-11-30 16:38:02
- [#4588](https://github.com/inclusionAI/Avernet/pull/4588) feat(todos): complete Product runtime and interaction history · 2026-11-30 22:20:01
- [#4589](https://github.com/inclusionAI/Avernet/pull/4589) fix(clawweb): make compensation reason optional and fix success logs · 2026-11-30 16:42:17
- [#4591](https://github.com/inclusionAI/Avernet/pull/4591) feat(clawweb): compensate terminal callbacks across selected ranges · 2026-11-30 17:12:44
- [#4592](https://github.com/inclusionAI/Avernet/pull/4592) fix(frontend-nextgen): others-origin management entry + inline initiator badge · 2026-11-30 17:36:21
- [#4593](https://github.com/inclusionAI/Avernet/pull/4593) fix(agent-compute): keep the submit form's two columns as two cells · 2026-11-30 17:05:23
- [#4594](https://github.com/inclusionAI/Avernet/pull/4594) fix(engine): observe late OpenClaw completion before unlocking sessions · 2026-11-30 17:31:11
- [#4595](https://github.com/inclusionAI/Avernet/pull/4595) feat(baas): add ChangeFlowConfig schema (OSS-clean, no internal endpo… · 2026-11-30 19:09:39
- [#4596](https://github.com/inclusionAI/Avernet/pull/4596) test(clawweb): reduce redundant workflow cases and CI runtime · 2026-11-30 17:44:45
- [#4597](https://github.com/inclusionAI/Avernet/pull/4597) fix(clawweb): scope recovery tasks by selected space · 2026-11-30 17:53:12
- [#4598](https://github.com/inclusionAI/Avernet/pull/4598) fix(frontend-nextgen): reload self-healing tasks for selected space · 2026-11-30 17:53:14
- [#4599](https://github.com/inclusionAI/Avernet/pull/4599) feat(clawweb): inspect and manage DingTalk notification evidence · 2026-11-30 19:59:08
- [#4600](https://github.com/inclusionAI/Avernet/pull/4600) fix(front): fix chat mode · 2026-11-30 18:06:53
- [#4601](https://github.com/inclusionAI/Avernet/pull/4601) feat(clawinsight): bound unfinished recovery tasks and observe runtime HTTP · 2026-12-01 11:15:15
- [#4602](https://github.com/inclusionAI/Avernet/pull/4602) feat(backend): add read-only sandbox engine health probes · 2026-12-01 10:10:22
- [#4603](https://github.com/inclusionAI/Avernet/pull/4603) fix(clawweb): mariadb lineage default · 2026-11-30 20:09:15
- [#4604](https://github.com/inclusionAI/Avernet/pull/4604) fix(backend): publish skill updates despite referenced missing sources · 2026-12-01 10:40:50
- [#4605](https://github.com/inclusionAI/Avernet/pull/4605) feat(clawweb): allow explicit terminal callback resends · 2026-11-30 20:25:26
- [#4606](https://github.com/inclusionAI/Avernet/pull/4606) fix(backend): reduce caller refresh candidate pages to twenty · 2026-11-30 21:37:21
- [#4607](https://github.com/inclusionAI/Avernet/pull/4607) feat(backend): add delete for admin · 2026-12-01 13:33:05
- [#4608](https://github.com/inclusionAI/Avernet/pull/4608) fix(bcs): harden distributed runtime for large shard topologies · 2026-11-30 22:27:30
- [#4609](https://github.com/inclusionAI/Avernet/pull/4609) fix(frontend): show recovery bot names and open the correct conversation host · 2026-12-01 10:22:36
- [#4610](https://github.com/inclusionAI/Avernet/pull/4610) fix(clawweb): include live bot names in recovery views · 2026-12-01 10:22:45
- [#4613](https://github.com/inclusionAI/Avernet/pull/4613) fix(backend): default caller refresh candidate pages to fifty · 2026-12-01 00:07:27
- [#4614](https://github.com/inclusionAI/Avernet/pull/4614) fix(bcs): reuse confirmed worker leases and prevent expired Agent starts · 2026-12-01 12:58:33
- [#4615](https://github.com/inclusionAI/Avernet/pull/4615) feat(bot-workshop): 支持定时任务策略并优化 AICoding work-items · 2026-12-01 14:11:39
- [#4617](https://github.com/inclusionAI/Avernet/pull/4617) fix(backend): harden relay recovery and optimize task-panel queries · 2026-12-01 10:00:12
- [#4618](https://github.com/inclusionAI/Avernet/pull/4618) fix(frontend-nextgen): replace direct pulse loading states with Spin · 2026-12-01 12:45:12
- [#4619](https://github.com/inclusionAI/Avernet/pull/4619) feat(todo-task): complete product runtime rollout and harden stage evidence · 2026-12-01 14:18:36
- [#4621](https://github.com/inclusionAI/Avernet/pull/4621) docs(baas): cover device-failure skip, ChangeFlow observation and the 503 remap · 2026-12-01 10:41:31
- [#4624](https://github.com/inclusionAI/Avernet/pull/4624) fix(clawweb): isolate notification actions and lifecycle evidence · 2026-12-01 11:51:08
- [#4626](https://github.com/inclusionAI/Avernet/pull/4626) refactor(bcs): name AgentCard metadata CAS consistently · 2026-12-01 22:33:02
- [#4627](https://github.com/inclusionAI/Avernet/pull/4627) fix(frontend-nextgen): name bot evolution modes consistently · 2026-12-01 13:44:11
- [#4630](https://github.com/inclusionAI/Avernet/pull/4630) fix(clawinsight): resolve legacy recovery quotas from bot teams · 2026-12-01 13:43:58
- [#4631](https://github.com/inclusionAI/Avernet/pull/4631) fix(frontend): Improve evaluation upload UX and multi-file selection · 2026-12-01 13:35:58
- [#4632](https://github.com/inclusionAI/Avernet/pull/4632) feat(backend): persist task business extensions · 2026-12-01 15:46:05
- [#4633](https://github.com/inclusionAI/Avernet/pull/4633) fix(front): fix stop button in chat model · 2026-12-01 14:41:43
- [#4634](https://github.com/inclusionAI/Avernet/pull/4634) fix(bcs): hand partitions over concurrently on drain · 2026-12-01 14:26:25
- [#4635](https://github.com/inclusionAI/Avernet/pull/4635) fix(bcs): return JSON for malformed OAuth callbacks · 2026-12-01 15:18:05
- [#4636](https://github.com/inclusionAI/Avernet/pull/4636) refactor(bcs): drop the unused D2 unresolved-call report stub · 2026-12-01 15:54:25
- [#4637](https://github.com/inclusionAI/Avernet/pull/4637) refactor(backend): load Todo auto-import workflow from Skill · 2026-12-01 16:05:37
- [#4638](https://github.com/inclusionAI/Avernet/pull/4638) feat(baas): publish stage and fixup · 2026-12-01 19:34:02
- [#4639](https://github.com/inclusionAI/Avernet/pull/4639) fix(backend): isolate harness lease and recover missing group deliveries · 2026-12-01 15:51:11
- [#4640](https://github.com/inclusionAI/Avernet/pull/4640) fix(clawweb): retain task pools in recovery failure logs · 2026-12-01 15:53:17
- [#4641](https://github.com/inclusionAI/Avernet/pull/4641) fix(frontend-nextgen): clarify recovery settings scope · 2026-12-01 15:54:07
- [#4642](https://github.com/inclusionAI/Avernet/pull/4642) fix(todo): include user id in list spaces request · 2026-12-01 16:31:06
- [#4643](https://github.com/inclusionAI/Avernet/pull/4643) feat(frontend-nextgen): show bot status badge and fix avatar picker display · 2026-12-01 16:24:02
- [#4644](https://github.com/inclusionAI/Avernet/pull/4644) fix(frontend-nextgen): disable group sharing for non-members · 2026-12-01 16:36:42
- [#4645](https://github.com/inclusionAI/Avernet/pull/4645) chore(backend): assign code owners by domain · 2026-12-01 16:53:11
- [#4646](https://github.com/inclusionAI/Avernet/pull/4646) fix(ci): classify cfg-gated test-only items in E2E changed-line coverage · 2026-12-02 11:16:25
- [#4649](https://github.com/inclusionAI/Avernet/pull/4649) feat(bcs): trace task admission, Connector dispatches and partition failover · 2026-12-01 19:15:52
- [#4650](https://github.com/inclusionAI/Avernet/pull/4650) fix(backend): probe sandbox engines through runtime SDK · 2026-12-01 18:10:18
- [#4651](https://github.com/inclusionAI/Avernet/pull/4651) feat(backend): raise the bot name length cap from 32 to 128 · 2026-12-01 22:20:24
- [#4652](https://github.com/inclusionAI/Avernet/pull/4652) feat(clawweb): expose verified recovery Bot presentation metadata · 2026-12-01 18:00:19
- [#4653](https://github.com/inclusionAI/Avernet/pull/4653) feat(clawweb): add workflow cancellation callback subscriptions · 2026-12-01 17:53:31
- [#4654](https://github.com/inclusionAI/Avernet/pull/4654) feat(frontend-nextgen): identify recovery Bot types and collaborators · 2026-12-01 18:02:20
- [#4655](https://github.com/inclusionAI/Avernet/pull/4655) fix(frontend): keep long run-detail payloads inside their blocks · 2026-12-01 19:25:09
- [#4656](https://github.com/inclusionAI/Avernet/pull/4656) fix(frontend): allow opening todo automation without bot options · 2026-12-01 19:38:04
- [#4658](https://github.com/inclusionAI/Avernet/pull/4658) fix(bcsfuse): distinguish configured retrieval skips from degraded search · 2026-12-01 20:32:33
- [#4660](https://github.com/inclusionAI/Avernet/pull/4660) fix(clawweb): prioritize configuration permissions in Bot hints · 2026-12-01 19:49:47
- [#4661](https://github.com/inclusionAI/Avernet/pull/4661) fix(frontend-nextgen): distinguish desktop recovery Bots with green badges · 2026-12-01 20:03:56
- [#4662](https://github.com/inclusionAI/Avernet/pull/4662) feat(clawinsight): persist diagnosis token usage · 2026-12-01 22:14:39
- [#4664](https://github.com/inclusionAI/Avernet/pull/4664) fix(backend): summarize the active todo stage · 2026-12-01 20:21:22
- [#4665](https://github.com/inclusionAI/Avernet/pull/4665) fix(frontend-nextgen): confirm recovery delivery from read receipts · 2026-12-01 20:34:08
- [#4666](https://github.com/inclusionAI/Avernet/pull/4666) fix(frontend-nextgen): confirm recovery delivery from read receipts · 2026-12-01 21:01:03
- [#4668](https://github.com/inclusionAI/Avernet/pull/4668) feat(bcs): add direct session task dispatch and frontend task\_id handle support · 2026-12-02 10:56:22
- [#4671](https://github.com/inclusionAI/Avernet/pull/4671) fix(engine): allow dangling local skill links in OpenClaw service builds · 2026-12-02 10:32:53
- [#4672](https://github.com/inclusionAI/Avernet/pull/4672) feat(bcs): log the outbound A2A call and first result of Connector sends · 2026-12-02 10:06:37
- [#4673](https://github.com/inclusionAI/Avernet/pull/4673) perf(bcs): reduce Worker storage I/O with a single distributed v1 layout · 2026-12-02 17:25:02
- [#4674](https://github.com/inclusionAI/Avernet/pull/4674) chore(release): merge REL20261201\_dev\_rebased into dev · 2026-12-02 11:12:32
- [#4675](https://github.com/inclusionAI/Avernet/pull/4675) fix(e2e-test): singlebox 环境下 list/discover 与 channel 断言适配 · 2026-12-02 19:51:03
- [#4676](https://github.com/inclusionAI/Avernet/pull/4676) perf(backend): reduce repeated reads during manifest apply · 2026-12-02 11:51:23
- [#4678](https://github.com/inclusionAI/Avernet/pull/4678) feat(backend): guard device recovery after failed Passport updates · 2026-12-02 15:02:32
- [#4679](https://github.com/inclusionAI/Avernet/pull/4679) feat(evolverun): add approval input snapshots and card-web binding · 2026-12-02 09:43:34
- [#4683](https://github.com/inclusionAI/Avernet/pull/4683) feat(frontend-nextgen): lock the create-directory dialog while submitting · 2026-12-02 10:06:31
- [#4691](https://github.com/inclusionAI/Avernet/pull/4691) fix(frontend-nextgen): show when recovery is unnecessary · 2026-12-02 12:03:29
- [#4693](https://github.com/inclusionAI/Avernet/pull/4693) feat(backend): reset failed service publications to draft · 2026-12-02 14:14:15
- [#4695](https://github.com/inclusionAI/Avernet/pull/4695) feat(frontend-nextgen): unify bot uniqueness id display as bot\_id:entity\_id · 2026-12-02 14:07:51
- [#4696](https://github.com/inclusionAI/Avernet/pull/4696) fix(workflow): support multiple trusted approval origins · 2026-12-02 14:14:41
- [#4697](https://github.com/inclusionAI/Avernet/pull/4697) fix(clawweb): advertise approval snapshot capability on success · 2026-12-02 14:14:30
- [#4701](https://github.com/inclusionAI/Avernet/pull/4701) feat(clawweb): show notification recipients across approval views · 2026-12-02 15:13:52
- [#4702](https://github.com/inclusionAI/Avernet/pull/4702) feat(bcs): project REST envelope traceId into agent card management responses · 2026-12-02 16:10:00
- [#4704](https://github.com/inclusionAI/Avernet/pull/4704) fix(frontend-nextgen): stabilize run detail hook mocks to stop jest r… · 2026-12-02 15:57:58
- [#4705](https://github.com/inclusionAI/Avernet/pull/4705) fix(frontend-nextgen): stabilize run detail hook mocks to stop jest r… · 2026-12-02 15:57:48
- [#4706](https://github.com/inclusionAI/Avernet/pull/4706) fix(bcs): keep bot\_info an object across AgentCard writes only · 2026-12-03 00:21:33
- [#4708](https://github.com/inclusionAI/Avernet/pull/4708) fix(backend): reuse BaaS pool and renew Desktop Bot scan lease · 2026-12-02 16:32:24
- [#4709](https://github.com/inclusionAI/Avernet/pull/4709) fix(todos): stabilize interactions and progress projection · 2026-12-03 09:43:52
- [#4710](https://github.com/inclusionAI/Avernet/pull/4710) ci(frontend-nextgen): fail fast on render loops and cap job runtimes · 2026-12-02 16:31:51
- [#4711](https://github.com/inclusionAI/Avernet/pull/4711) fix(engine): skip bodyless DWS history without stopping hosting · 2026-12-03 11:25:14
- [#4712](https://github.com/inclusionAI/Avernet/pull/4712) refactor(baas): remove queue claim\_id fencing for error\_code · 2026-12-02 17:00:54
- [#4713](https://github.com/inclusionAI/Avernet/pull/4713) fix(frontend-nextgen): show collaboration session titles and avatars · 2026-12-02 16:53:08
- [#4714](https://github.com/inclusionAI/Avernet/pull/4714) fix(backend): use ORM session for device recovery clock · 2026-12-02 18:10:05
- [#4715](https://github.com/inclusionAI/Avernet/pull/4715) fix(backend): accept null MCP headers as unchanged · 2026-12-02 19:20:09
- [#4716](https://github.com/inclusionAI/Avernet/pull/4716) fix(bcs): tolerate non-object capabilities in organization discovery · 2026-12-02 18:00:14
- [#4718](https://github.com/inclusionAI/Avernet/pull/4718) fix(frontend-nextgen): use blue focus rings in collaboration · 2026-12-03 09:58:26
- [#4719](https://github.com/inclusionAI/Avernet/pull/4719) fix(backend): support strict ARCA device-info confirmation · 2026-12-02 21:23:37
- [#4720](https://github.com/inclusionAI/Avernet/pull/4720) fix(backend): reject null MCP header maps · 2026-12-02 21:31:40
- [#4721](https://github.com/inclusionAI/Avernet/pull/4721) refactor(bcs): give the Connector its own peer adapter and a role-neutral peer port · 2026-12-03 14:02:06
- [#4723](https://github.com/inclusionAI/Avernet/pull/4723) feat(clawweb): add workflow run recovery controls · 2026-12-03 10:10:01
- [#4724](https://github.com/inclusionAI/Avernet/pull/4724) fix(bcs): remove the distributed Worker task step cap · 2026-12-03 10:43:37
- [#4725](https://github.com/inclusionAI/Avernet/pull/4725) fix(backend): keep Todo runtime guard errors constructible so they answer 409 · 2026-12-03 00:15:19
- [#4727](https://github.com/inclusionAI/Avernet/pull/4727) fix(frontend-nextgen): silence task capability probe errors · 2026-12-03 11:19:15
- [#4728](https://github.com/inclusionAI/Avernet/pull/4728) feat(clawweb): audit and fence manual workflow retries · 2026-12-03 08:16:12
- [#4738](https://github.com/inclusionAI/Avernet/pull/4738) fix(backend): catch the L1 OpenApiBotError in profile candidate-skill dispatch · 2026-12-03 11:56:16
- [#4740](https://github.com/inclusionAI/Avernet/pull/4740) fix(baas): report missing session on idempotent delivery · 2026-12-03 11:31:51
- [#4742](https://github.com/inclusionAI/Avernet/pull/4742) fix(todos): handle gate replanning in product layer · 2026-12-03 11:28:27
- [#4743](https://github.com/inclusionAI/Avernet/pull/4743) feat(frontend): support opening todo interaction artifacts · 2026-12-03 13:56:42
- [#4745](https://github.com/inclusionAI/Avernet/pull/4745) fix(frontend-nextgen): refresh temporary groups after session deletion · 2026-12-03 11:29:14
- [#4746](https://github.com/inclusionAI/Avernet/pull/4746) fix(bcs): reject retired lead bots before creating sessions · 2026-12-03 14:22:49
- [#4748](https://github.com/inclusionAI/Avernet/pull/4748) fix(clawinsight): complete recovery lifecycle logs and error levels · 2026-12-03 13:39:21
- [#4750](https://github.com/inclusionAI/Avernet/pull/4750) feat(frontend-nextgen): open recovery settings from direct links · 2026-12-03 12:45:30
- [#4751](https://github.com/inclusionAI/Avernet/pull/4751) feat(frontend-nextgen): reset failed publications back to draft · 2026-12-03 12:29:08
- [#4752](https://github.com/inclusionAI/Avernet/pull/4752) fix(engine): renew OpenClaw delivery timeout on correlated progress · 2026-12-03 14:52:36
- [#4753](https://github.com/inclusionAI/Avernet/pull/4753) feat(clawinsight): query space-scoped diagnosis and recovery records · 2026-12-03 13:33:50
- [#4754](https://github.com/inclusionAI/Avernet/pull/4754) feat(frontend-nextgen): show diagnoses alongside recovery tasks · 2026-12-03 13:35:24
- [#4756](https://github.com/inclusionAI/Avernet/pull/4756) fix(clawweb): disable legacy running-list timeout discovery · 2026-12-03 14:04:11
- [#4757](https://github.com/inclusionAI/Avernet/pull/4757) perf(clawweb): cache successful AIStudio schema checks · 2026-12-03 15:07:24
- [#4758](https://github.com/inclusionAI/Avernet/pull/4758) feat(bcs): log each Connector drain and partition handoff step · 2026-12-03 15:10:28
- [#4759](https://github.com/inclusionAI/Avernet/pull/4759) feat(todo): execute product interactions asynchronously · 2026-12-03 17:57:05
- [#4762](https://github.com/inclusionAI/Avernet/pull/4762) fix(bcs): reject duplicate legacy session participant additions · 2026-12-03 16:00:07
- [#4764](https://github.com/inclusionAI/Avernet/pull/4764) fix(clawinsight): preserve diagnosis record filters and links · 2026-12-03 15:35:50
- [#4765](https://github.com/inclusionAI/Avernet/pull/4765) fix(frontend-nextgen): unify diagnosis and recovery record details · 2026-12-03 15:30:16
- [#4766](https://github.com/inclusionAI/Avernet/pull/4766) fix(frontend-nextgen): refresh confirmed session members after a duplicate add · 2026-12-03 15:40:52
- [#4767](https://github.com/inclusionAI/Avernet/pull/4767) perf(backend): use four web workers by default · 2026-12-03 17:05:27
- [#4768](https://github.com/inclusionAI/Avernet/pull/4768) feat(frontend): restore guidance in recovery settings · 2026-12-03 15:49:35
- [#4769](https://github.com/inclusionAI/Avernet/pull/4769) fix(bcs): use ordinary delivery for Owner Worker assignments · 2026-12-03 17:12:59
- [#4770](https://github.com/inclusionAI/Avernet/pull/4770) feat(bot-config-manifest, agentswarm): export a bot's configuration; take a run's agents from existing Bots · 2026-12-03 17:06:10
- [#4772](https://github.com/inclusionAI/Avernet/pull/4772) fix(front): fix change model no owner\_id · 2026-12-03 16:33:47
- [#4774](https://github.com/inclusionAI/Avernet/pull/4774) fix(clawweb): recover failed runs across a selected time range · 2026-12-03 17:45:50
- [#4775](https://github.com/inclusionAI/Avernet/pull/4775) fix(frontend-nextgen): separate recovery dates from overview text · 2026-12-03 16:46:12
- [#4776](https://github.com/inclusionAI/Avernet/pull/4776) fix(front): fix chat newsession name and hidden desktop config · 2026-12-03 16:46:29
- [#4778](https://github.com/inclusionAI/Avernet/pull/4778) feat(bcs): assign explicit stream IDs to Inbox writes · 2026-12-03 23:06:10
- [#4779](https://github.com/inclusionAI/Avernet/pull/4779) feat(clawinsight): filter records that need Owner action · 2026-12-03 17:22:24
- [#4780](https://github.com/inclusionAI/Avernet/pull/4780) feat(frontend-nextgen): group recovery records and include Owner handoffs · 2026-12-03 17:18:35
- [#4786](https://github.com/inclusionAI/Avernet/pull/4786) fix(engine): recover DWS backlog within five-minute reply lifetime · 2026-12-04 14:42:42
- [#4788](https://github.com/inclusionAI/Avernet/pull/4788) feat(evolution): 接入 ClawEvolve 原生进化策略和结果回传 · 2026-12-04 10:36:42
- [#4789](https://github.com/inclusionAI/Avernet/pull/4789) fix(clawweb): close runs when node result saving is unconfirmed · 2026-12-03 20:11:40
- [#4792](https://github.com/inclusionAI/Avernet/pull/4792) fix(clawinsight): exclude yielded tasks from successful recovery records · 2026-12-03 20:09:39
- [#4793](https://github.com/inclusionAI/Avernet/pull/4793) fix(frontend-nextgen): exclude yielded tasks from the successful recovery tab · 2026-12-03 20:03:33
- [#4794](https://github.com/inclusionAI/Avernet/pull/4794) fix(frontend-nextgen): show recovery handoff summaries and full history · 2026-12-03 20:03:45
- [#4795](https://github.com/inclusionAI/Avernet/pull/4795) fix(frontend-nextgen): 优化 Coding Bot 创建体验并修复子应用 Owner 与多实例传参 · 2026-12-03 20:09:48
- [#4797](https://github.com/inclusionAI/Avernet/pull/4797) fix(frontend-nextgen): restore recovery report formatting and spacing · 2026-12-03 20:47:47
- [#4798](https://github.com/inclusionAI/Avernet/pull/4798) fix(engine): remove persistent OpenClaw dispatch blocking · 2026-12-03 21:04:58
- [#4800](https://github.com/inclusionAI/Avernet/pull/4800) fix(clawweb): restore four-step batch recovery dialog · 2026-12-03 21:13:27
- [#4801](https://github.com/inclusionAI/Avernet/pull/4801) fix(bcs): resolve task handles without generated delivery columns · 2026-12-03 22:10:10
- [#4802](https://github.com/inclusionAI/Avernet/pull/4802) fix(backend): size-cap teclaw reads and map engine 413 to FileTooLargeError · 2026-12-04 09:35:01
- [#4803](https://github.com/inclusionAI/Avernet/pull/4803) chore(release): integrate Todo and recovery improvements into dev · 2026-12-04 00:53:07
- [#4808](https://github.com/inclusionAI/Avernet/pull/4808) fix(clawweb): deliver recovery commands to OpenClaw sessions · 2026-12-04 10:26:37
- [#4809](https://github.com/inclusionAI/Avernet/pull/4809) feat(frontend-nextgen): add open-core perf telemetry contract and pag… · 2026-12-04 10:34:56
- [#4810](https://github.com/inclusionAI/Avernet/pull/4810) feat(bcs): add reusable Cell failover and Inbox writer fencing · 2026-12-06 23:08:04
- [#4811](https://github.com/inclusionAI/Avernet/pull/4811) feat(backend): expose read-only batched publish progress OpenAPI · 2026-12-04 16:59:15
- [#4813](https://github.com/inclusionAI/Avernet/pull/4813) feat(bbs): request recovery for stages with no session messages · 2026-12-04 18:36:44
- [#4814](https://github.com/inclusionAI/Avernet/pull/4814) fix(clawweb): authenticate OpenClaw recovery launch evidence · 2026-12-04 12:58:01
- [#4815](https://github.com/inclusionAI/Avernet/pull/4815) perf(backend): batch todo workbench reads · 2026-12-05 17:19:03
- [#4816](https://github.com/inclusionAI/Avernet/pull/4816) feat(clawbench-bcn): support solo and peer-to-peer local benchmarks · 2026-12-04 12:55:31
- [#4817](https://github.com/inclusionAI/Avernet/pull/4817) fix(clawbench-bcn): validate benchmark submissions and score wrapped quote results correctly · 2026-12-04 14:37:56
- [#4818](https://github.com/inclusionAI/Avernet/pull/4818) feat(clawweb): surface suspected stalled workflow runs · 2026-12-04 13:36:10
- [#4821](https://github.com/inclusionAI/Avernet/pull/4821) feat(clawweb): export handled approvals to Excel · 2026-12-04 14:06:45
- [#4824](https://github.com/inclusionAI/Avernet/pull/4824) feat(agentswarm): an agent created from a Bot runs as that Bot · 2026-12-04 15:18:28
- [#4825](https://github.com/inclusionAI/Avernet/pull/4825) feat(frontend): preserve explicit coding template overrides · 2026-12-04 15:28:03
- [#4827](https://github.com/inclusionAI/Avernet/pull/4827) fix(frontend-nextgen): remove publication detail entry and drawer · 2026-12-04 15:20:35
- [#4828](https://github.com/inclusionAI/Avernet/pull/4828) feat(clawweb): flag long-running flows with no active nodes · 2026-12-04 16:15:23
- [#4830](https://github.com/inclusionAI/Avernet/pull/4830) fix(clawweb): send OpenClaw recovery batches without storage · 2026-12-04 16:59:09
- [#4831](https://github.com/inclusionAI/Avernet/pull/4831) fix(frontend-nextgen): refresh pending friend request id on resubmit retry chain · 2026-12-04 17:21:55
- [#4832](https://github.com/inclusionAI/Avernet/pull/4832) feat(baas): add open-api message abort · 2026-12-04 17:14:11
- [#4833](https://github.com/inclusionAI/Avernet/pull/4833) feat(frontend): read-only batched publish progress modal for service … · 2026-12-04 17:08:00
- [#4834](https://github.com/inclusionAI/Avernet/pull/4834) fix(frontend): treat BUILDING/BUILT as publish-flow deploying · 2026-12-04 17:33:08
- [#4835](https://github.com/inclusionAI/Avernet/pull/4835) perf(clawinsight): bound recovery record queries before hydration · 2026-12-04 18:53:16
- [#4839](https://github.com/inclusionAI/Avernet/pull/4839) fix(clawweb): send OpenClaw recovery across the selected range · 2026-12-04 21:41:11
- [#4840](https://github.com/inclusionAI/Avernet/pull/4840) fix(clawweb): retry a workflow node by run ID · 2026-12-04 22:23:34
- [#4842](https://github.com/inclusionAI/Avernet/pull/4842) feat(clawinsight): persist and query the latest diagnosis recovery effect · 2026-12-04 22:21:18
- [#4849](https://github.com/inclusionAI/Avernet/pull/4849) perf(clawweb): remove correlated task checks from monitoring records · 2026-12-05 10:33:22
- [#4853](https://github.com/inclusionAI/Avernet/pull/4853) fix(clawweb): send workflow recovery in new bot sessions · 2026-12-05 10:51:27
- [#4855](https://github.com/inclusionAI/Avernet/pull/4855) fix(frontend-nextgen): open task escort product navigation · 2026-12-05 16:38:18
- [#4857](https://github.com/inclusionAI/Avernet/pull/4857) fix(todo): default Dima import owner to current operator · 2026-12-06 14:42:53
- [#4858](https://github.com/inclusionAI/Avernet/pull/4858) feat(backend): order todo workbench lists by update time · 2026-12-06 15:19:14
- [#4861](https://github.com/inclusionAI/Avernet/pull/4861) fix(frontend-nextgen): align task escort workspace shell · 2026-12-05 19:16:33
- [#4862](https://github.com/inclusionAI/Avernet/pull/4862) feat(frontend): share task escort workspace in chat drawer · 2026-12-06 10:58:32
- [#4863](https://github.com/inclusionAI/Avernet/pull/4863) feat(frontend-nextgen): add task escort approval workbench · 2026-12-06 15:33:26
- [#4864](https://github.com/inclusionAI/Avernet/pull/4864) feat(frontend): show workflow runs and open their details in chat · 2026-12-06 15:33:35
- [#4868](https://github.com/inclusionAI/Avernet/pull/4868) fix(workflow): accept host-verified cross-origin approval requests · 2026-12-06 18:30:18
- [#4869](https://github.com/inclusionAI/Avernet/pull/4869) fix(frontend-nextgen): scope approval workbench to selected workflow · 2026-12-06 20:22:40

</details>

<details>
<summary>周后合入（13）</summary>

- [#4623](https://github.com/inclusionAI/Avernet/pull/4623) feat(bcs): require explicit \[api.auth\] for V1 server startup, remove compat assembly · 2026-12-07 13:44:20
- [#4684](https://github.com/inclusionAI/Avernet/pull/4684) feat(backend): accs managed-team outbound sync (PR116 v2) — client, DI wiring and mounts · 2026-12-08 09:50:38
- [#4741](https://github.com/inclusionAI/Avernet/pull/4741) fix(backend): classify channel-sync runtime unavailability separately from missing openclaw.json · 2026-12-09 10:42:07
- [#4826](https://github.com/inclusionAI/Avernet/pull/4826) feat(frontend-nextgen): render reset\_to\_draft from backend availableActions · 2026-12-07 09:43:49
- [#4836](https://github.com/inclusionAI/Avernet/pull/4836) feat(backend): run RSI plugins in sandboxes and gate Genome promotion on owner review · 2026-12-08 19:38:34
- [#4837](https://github.com/inclusionAI/Avernet/pull/4837) fix(backend): preserve single-bot relay executor identity · 2026-12-07 10:36:13
- [#4838](https://github.com/inclusionAI/Avernet/pull/4838) fix(backend): classify sandbox command timeouts accurately · 2026-12-07 09:58:13
- [#4847](https://github.com/inclusionAI/Avernet/pull/4847) fix(backend): carry the BaaS failure detail through the publish upstream error · 2026-12-09 10:35:39
- [#4851](https://github.com/inclusionAI/Avernet/pull/4851) feat(todo): 简化待办状态展示为「待自动处理 / 待人工介入」 · 2026-12-07 10:45:41
- [#4854](https://github.com/inclusionAI/Avernet/pull/4854) feat(frontend): add one-click reference and unified drilldown preview in chat resource drawer · 2026-12-08 11:18:27
- [#4866](https://github.com/inclusionAI/Avernet/pull/4866) feat(e2e): establish Code-First Backend &amp; BaaS E2E v1 baseline, hard gates, and Feature Map · 2026-12-07 20:50:34
- [#4871](https://github.com/inclusionAI/Avernet/pull/4871) perf(todo): avoid redundant space and rollout history reads · 2026-12-07 10:03:16
- [#4874](https://github.com/inclusionAI/Avernet/pull/4874) feat(cli): Managed market CLI control plane, engine-autonomous &lt;bot-data&gt; OSS persistence, and rollout visibility · 2026-12-08 21:01:26

</details>

<details>
<summary>关闭未合入（27）</summary>

- [#4590](https://github.com/inclusionAI/Avernet/pull/4590) fix(frontend-nextgen): others-origin management entry + inline initiator badge · 2026-11-30 16:15:50
- [#4611](https://github.com/inclusionAI/Avernet/pull/4611) feat(task): reuse Collet replanning sessions via skill handoff · 2026-12-01 08:48:02
- [#4622](https://github.com/inclusionAI/Avernet/pull/4622) fix(bcs): offset gateway session shard by one to match BCN workers · 2026-12-01 10:38:46
- [#4628](https://github.com/inclusionAI/Avernet/pull/4628) feat(frontend): preserve configured provider models across bot forms · 2026-12-10 17:02:27
- [#4659](https://github.com/inclusionAI/Avernet/pull/4659) feat(rsi): 接入 ClawEvolve 策略并支持本地仿真验收 · 2026-12-03 19:19:40
- [#4669](https://github.com/inclusionAI/Avernet/pull/4669) fix(frontend-nextgen): show when recovery is unnecessary · 2026-12-02 11:42:29
- [#4670](https://github.com/inclusionAI/Avernet/pull/4670) fix(backend): use rerun time in todo interaction timeline · 2026-12-01 21:46:37
- [#4692](https://github.com/inclusionAI/Avernet/pull/4692) feat(bot-config-manifest): export an existing bot's configuration as a document · 2026-12-08 16:09:14
- [#4699](https://github.com/inclusionAI/Avernet/pull/4699) docs(bcs): V1 explicit api.auth cutover spec, plan and validation record · 2026-12-07 20:30:06
- [#4703](https://github.com/inclusionAI/Avernet/pull/4703) docs(dima-2026120100121130525): 【新平台】通过分享链接进入群聊，会话成员人数和对话内容问题 · 2026-12-02 17:20:02
- [#4717](https://github.com/inclusionAI/Avernet/pull/4717) fix(backend): support ARCA device-info-only probing · 2026-12-02 19:16:19
- [#4722](https://github.com/inclusionAI/Avernet/pull/4722) fix(clawinsight): trace DingTalk approval notification receipts · 2026-12-02 20:53:51
- [#4726](https://github.com/inclusionAI/Avernet/pull/4726) feat(baas): expose target-bound ARCA instance observations · 2026-12-03 00:38:15
- [#4731](https://github.com/inclusionAI/Avernet/pull/4731) fix(baas): preserve ARCA lookup status in device info errors · 2026-12-03 11:59:58
- [#4763](https://github.com/inclusionAI/Avernet/pull/4763) fix(frontend-nextgen): share diagnosis and recovery detail views · 2026-12-03 15:14:34
- [#4771](https://github.com/inclusionAI/Avernet/pull/4771) feat(frontend-nextgen): group recovery records and collapse filters · 2026-12-03 17:03:56
- [#4773](https://github.com/inclusionAI/Avernet/pull/4773) fix(frontend-nextgen): separate recovery timestamp and overview columns · 2026-12-03 16:46:13
- [#4781](https://github.com/inclusionAI/Avernet/pull/4781) feat(frontend): track explicit coding bot template overrides · 2026-12-04 14:28:44
- [#4785](https://github.com/inclusionAI/Avernet/pull/4785) fix(frontend-nextgen): preserve recovery handoffs and execution history · 2026-12-03 19:16:10
- [#4787](https://github.com/inclusionAI/Avernet/pull/4787) fix(frontend-nextgen): align recovery handoffs with existing cooperation UI · 2026-12-03 19:30:19
- [#4790](https://github.com/inclusionAI/Avernet/pull/4790) fix(todo): merge non-replanned gate decisions · 2026-12-03 20:42:05
- [#4791](https://github.com/inclusionAI/Avernet/pull/4791) fix(frontend-nextgen): show recovery handoff summaries and full history · 2026-12-03 19:51:29
- [#4796](https://github.com/inclusionAI/Avernet/pull/4796) fix(engine): remove persistent OpenClaw dispatch blocking · 2026-12-03 20:27:49
- [#4807](https://github.com/inclusionAI/Avernet/pull/4807) fix(clawweb): verify OpenClaw rerun and retry execution · 2026-12-04 10:11:07
- [#4829](https://github.com/inclusionAI/Avernet/pull/4829) feat(frontend): keep provider-qualified models across bot workflows · 2026-12-08 17:46:20
- [#4841](https://github.com/inclusionAI/Avernet/pull/4841) feat(todo): sync low-code completion time with status history · 2026-12-06 14:57:53
- [#4846](https://github.com/inclusionAI/Avernet/pull/4846) fix(clawinsight): restore recovery history reads before backfill · 2026-12-04 23:24:10

</details>

<details>
<summary>往周提交、本周合入（15）</summary>

- [#3997](https://github.com/inclusionAI/Avernet/pull/3997) feat(work\_orders): show applicant nickname in work-order notifications (list/detail, historical rows) · 2026-12-02 01:29:50
- [#4389](https://github.com/inclusionAI/Avernet/pull/4389) fix(baas): persist WebSocket failure codes for message polling · 2026-12-01 15:14:11
- [#3911](https://github.com/inclusionAI/Avernet/pull/3911) docs(backend): sync Backend knowledge for dev eb0083cc · 2026-12-01 11:26:09
- [#4524](https://github.com/inclusionAI/Avernet/pull/4524) feat(baas): observe online publishes to ChangeFlow · 2026-11-30 17:00:20
- [#4563](https://github.com/inclusionAI/Avernet/pull/4563) fix(bcs): roll stale active log at writer creation for sparse outputs · 2026-11-30 16:52:11
- [#4488](https://github.com/inclusionAI/Avernet/pull/4488) docs(knowledge): specify TC toggle configuration frontend and backend · 2026-11-30 15:48:46
- [#4481](https://github.com/inclusionAI/Avernet/pull/4481) feat(gateway): add per-application distributed rate limiting · 2026-11-30 14:05:09
- [#4545](https://github.com/inclusionAI/Avernet/pull/4545) feat(agent-compute): lab surface — run list, run detail, definition library · 2026-11-30 13:43:41
- [#4570](https://github.com/inclusionAI/Avernet/pull/4570) fix(backend): classify BaaS BOT\_NOT\_FOUND as expected device unavailability in cron listing · 2026-11-30 11:59:34
- [#4550](https://github.com/inclusionAI/Avernet/pull/4550) fix(backend): return 409 for duplicate bot name on auth-status completion · 2026-11-30 11:56:52
- [#4553](https://github.com/inclusionAI/Avernet/pull/4553) fix(backend): browse the acli market through its list API · 2026-11-30 11:53:54
- [#4551](https://github.com/inclusionAI/Avernet/pull/4551) fix(backend): accept desktop reconciliation statuses in DeviceBindingStatus · 2026-11-30 11:53:22
- [#4549](https://github.com/inclusionAI/Avernet/pull/4549) fix(backend): recover friend approval callback id from puid · 2026-11-30 11:52:56
- [#4546](https://github.com/inclusionAI/Avernet/pull/4546) feat(todo): run Bot team Todos through Product runtime with progress and interaction · 2026-11-30 11:30:57
- [#4540](https://github.com/inclusionAI/Avernet/pull/4540) fix(engine): recover confirmed OpenClaw dispatches after timeout · 2026-11-30 10:47:29

</details>
