# 待跟进 PR 周报

- 仓库为 [antvis/GPT-Vis](https://github.com/antvis/GPT-Vis)。
- 统计周期为 2026-12-07 00:00:00（含）至 2026-12-14 00:00:00（不含），北京时间。
- 开放 PR 快照采集完成于 2026-12-16 11:38:24（北京时间）。

## 本周变化

新增 1 条 Issue、13 条 PR。合入 10 条 PR，其中新增功能 4 条、问题修复 3 条、文档 1 条、其他 2 条。

合入按标题前缀分类，缺少明确前缀时参考标签，无法确定的归入其他。合入记录不代表已发布。

- **新增功能** · 最近合入 [#480](https://github.com/antvis/GPT-Vis/pull/480) feat: add shared scale support for line range annotations
- **问题修复** · 最近合入 [#484](https://github.com/antvis/GPT-Vis/pull/484) fix: keep charts rendering when annotation targets cannot be resolved
- **文档** · 最近合入 [#485](https://github.com/antvis/GPT-Vis/pull/485) docs: improve short bar label contrast and add examples
- **其他** · 最近合入 [#481](https://github.com/antvis/GPT-Vis/pull/481) chore: automate release announcements and add website changelog

### 新增 Issue

优先列出仍开放的 Issue，再按评论数和创建时间降序排列，最多展示三条。状态以采集时为准。

- [#475](https://github.com/antvis/GPT-Vis/issues/475) 增加常用的地图组件 · 仍开放

## 新开 PR 去向

本周合入的 10 条 PR 中，10 条是本周新开，0 条在本周之前提交。

截至采集时，本周新开的 13 条 PR 中，仍开放 1 条，当周合入 10 条，周后合入 2 条，关闭未合入 0 条。

**建议先看 [#458](https://github.com/antvis/GPT-Vis/pull/458)** · 已静置 15 天 · 未见正式人工审阅 · 待作者确认 · 未见比评论更晚的提交。普通评论中有修改建议。请先向作者确认处理进度，再安排审阅。

## 优先跟进

截至采集时仍开放的 PR 中，本期满 14 天未更新的非草稿 PR **0** 个，本期新开的首次贡献者 PR **0** 个。

- [#458](https://github.com/antvis/GPT-Vis/pull/458) fix(gpt-vis-ssr): wrap long mind map labels onto multiple lines — **长期未更新**，静置 15 天。 **未见正式人工审阅 · 待作者确认**。普通评论中有修改建议。请先向作者确认处理进度，再安排审阅。 [PR 原帖](https://github.com/antvis/GPT-Vis/pull/458) · [普通评论](https://github.com/antvis/GPT-Vis/pull/458#issuecomment-7274566196) · [当前提交](https://github.com/antvis/GPT-Vis/pull/458/commits/a3ff78196c3c8e7f22da1d1dde16d55c44f81399)
  - [普通评论摘录](https://github.com/antvis/GPT-Vis/pull/458#issuecomment-7274566196) · 2026-11-30 17:42:01（北京时间） · 未见比评论更晚的提交。
    - 超长文本目前没有行数或高度上限，节点会持续增高，autoFit 会将整张图缩小，影响其他节点的可…
    - 分词正则缺少 u 标志，换行可能拆开 emoji 的代理对，导致乱码。
    - 文字测量使用的字体和字重与根节点、rough 模式的实际渲染不一致，关闭自动换行后仍可能出现文字…

## 本周动态

新建 Issue **1** 个，新建 PR **13** 个。

新增 Issue 和 PR 已按编号和创建时间与 GitHub 对账。

[在 GitHub 核对新建 Issue](https://github.com/antvis/GPT-Vis/issues?q=is%3Aissue+created%3A2026-12-06T16%3A00%3A00Z..2026-12-13T15%3A59%3A59Z) · [在 GitHub 核对新建 PR](https://github.com/antvis/GPT-Vis/pulls?q=is%3Apr+created%3A2026-12-06T16%3A00%3A00Z..2026-12-13T15%3A59%3A59Z)

### 本周合入

本周合入 **10** 个 PR。
合入记录已按 PR 编号和时间与 GitHub 对账。
以下是最近合入的 5 条。

- [#480](https://github.com/antvis/GPT-Vis/pull/480) feat: add shared scale support for line range annotations · 2026-12-11 18:05:37（北京时间）
- [#483](https://github.com/antvis/GPT-Vis/pull/483) feat: improve line chart annotation anchors and emphasis · 2026-12-11 15:53:49（北京时间）
- [#485](https://github.com/antvis/GPT-Vis/pull/485) docs: improve short bar label contrast and add examples · 2026-12-11 15:46:51（北京时间）
- [#484](https://github.com/antvis/GPT-Vis/pull/484) fix: keep charts rendering when annotation targets cannot be resolved · 2026-12-10 21:20:05（北京时间）
- [#479](https://github.com/antvis/GPT-Vis/pull/479) feat: support area-scaled scatter points and quadrant highlights · 2026-12-10 18:10:05（北京时间）

[在 GitHub 核对本周合入的 PR](https://github.com/antvis/GPT-Vis/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-12-06T16%3A00%3A00Z..2026-12-13T15%3A59%3A59Z)

## 待跟进 PR

长期未更新的非草稿 PR **1** 个，首次贡献者的开放 PR **0** 个，去重后 **1** 个。

长期未更新以距 GitHub 最后更新满 14 × 24 小时为准。首次贡献者沿用 GitHub 作者关系，包含仍开放的草稿。

| PR | 标题 | 作者 | 作者关系 | 草稿 | 创建时间（UTC） | 更新时间（UTC） | 静置天数 | 跟进原因 |
| --- | --- | --- | --- | --- | --- | --- | ---: | --- |
| [#458](https://github.com/antvis/GPT-Vis/pull/458) | fix(gpt-vis-ssr): wrap long mind map labels onto multiple lines | zmxccxy | NONE | 否 | 2026-11-19 16:15:58 | 2026-11-30 09:42:01 | 15 | 长期未更新 |

## 合入分类明细

合入按标题前缀分类，缺少明确前缀时参考标签，无法确定的归入其他。合入记录不代表已发布。

<details>
<summary>新增功能（4）</summary>

- [#480](https://github.com/antvis/GPT-Vis/pull/480) feat: add shared scale support for line range annotations · 标题
- [#483](https://github.com/antvis/GPT-Vis/pull/483) feat: improve line chart annotation anchors and emphasis · 标题
- [#479](https://github.com/antvis/GPT-Vis/pull/479) feat: support area-scaled scatter points and quadrant highlights · 标题
- [#476](https://github.com/antvis/GPT-Vis/pull/476) feat: improve chart data labels and value axes · 标题

</details>

<details>
<summary>问题修复（3）</summary>

- [#484](https://github.com/antvis/GPT-Vis/pull/484) fix: keep charts rendering when annotation targets cannot be resolved · 标题
- [#482](https://github.com/antvis/GPT-Vis/pull/482) fix(tooltip): fix radar and violin hover details · 标题
- [#477](https://github.com/antvis/GPT-Vis/pull/477) fix(tooltip): tighten default chart tooltips · 标题

</details>

<details>
<summary>文档（1）</summary>

- [#485](https://github.com/antvis/GPT-Vis/pull/485) docs: improve short bar label contrast and add examples · 标题

</details>

<details>
<summary>其他（2）</summary>

- [#481](https://github.com/antvis/GPT-Vis/pull/481) chore: automate release announcements and add website changelog · 未归类
- [#478](https://github.com/antvis/GPT-Vis/pull/478) chore: release 1.5.0 · 未归类

</details>

## PR 去向明细

时间为北京时间。合入项显示合入时间，关闭未合入项显示关闭时间，其余显示创建时间。仍开放含草稿，不能据此判断是否收到过评审。

<details>
<summary>仍开放（1）</summary>

- [#488](https://github.com/antvis/GPT-Vis/pull/488) chore(gallery): add Steam indie pricing report · 2026-12-13 20:56:16

</details>

<details>
<summary>当周合入（10）</summary>

- [#476](https://github.com/antvis/GPT-Vis/pull/476) feat: improve chart data labels and value axes · 2026-12-09 18:08:35
- [#477](https://github.com/antvis/GPT-Vis/pull/477) fix(tooltip): tighten default chart tooltips · 2026-12-09 18:06:45
- [#478](https://github.com/antvis/GPT-Vis/pull/478) chore: release 1.5.0 · 2026-12-10 11:16:51
- [#479](https://github.com/antvis/GPT-Vis/pull/479) feat: support area-scaled scatter points and quadrant highlights · 2026-12-10 18:10:05
- [#480](https://github.com/antvis/GPT-Vis/pull/480) feat: add shared scale support for line range annotations · 2026-12-11 18:05:37
- [#481](https://github.com/antvis/GPT-Vis/pull/481) chore: automate release announcements and add website changelog · 2026-12-10 16:19:30
- [#482](https://github.com/antvis/GPT-Vis/pull/482) fix(tooltip): fix radar and violin hover details · 2026-12-10 18:09:59
- [#483](https://github.com/antvis/GPT-Vis/pull/483) feat: improve line chart annotation anchors and emphasis · 2026-12-11 15:53:49
- [#484](https://github.com/antvis/GPT-Vis/pull/484) fix: keep charts rendering when annotation targets cannot be resolved · 2026-12-10 21:20:05
- [#485](https://github.com/antvis/GPT-Vis/pull/485) docs: improve short bar label contrast and add examples · 2026-12-11 15:46:51

</details>

<details>
<summary>周后合入（2）</summary>

- [#486](https://github.com/antvis/GPT-Vis/pull/486) feat: add heatmap charts and analysis annotations · 2026-12-14 22:15:23
- [#487](https://github.com/antvis/GPT-Vis/pull/487) ci: add VisualCI screenshot review · 2026-12-14 16:26:03

</details>
