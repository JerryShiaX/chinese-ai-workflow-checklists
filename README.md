# ChatGPT 和 Claude 的同题试用手册

用两项可复算的练习判断套餐能否覆盖自己的工作。一项比较 ChatGPT Free 与 Plus 的表格处理，另一项比较 ChatGPT 与 Claude 在同一天处理资料和编程时的结果与用量。示例数据是合成材料，参考答案只用于给本次任务验收。

[打开可下载的浏览版练习](https://jerryshiax.github.io/chinese-ai-workflow-checklists/)，在网页里对照表格、PDF 图表和人民币账单样例。

[做三道 ChatGPT API 积分核对题](worksheets/subscription-delivery-check/api-credit-check.md)，练习申领时间、工作区上限和 API 组织归属。

## 四步试用

### 1. 准备同样的输入与条件

下载[三行合成报价表](worksheets/free-plus-trial-orders.csv)和[聊天与编程一日记录表](worksheets/chat-and-coding-trial.csv)。用当前可用的账号，在同一设备、近似时段和新对话中试用。记下日期、实际套餐、使用入口、界面显示的模型和用量重置时间。参考答案留在本地。某个入口暂时无法使用时，记录具体提示。

### 2. 用报价表比较 Free 与 Plus

两边上传同一份 CSV，发相同指令。要求保留 T1 到 T3 的行号，把箱换算成件，负数按退货处理，列出每行件数、金额和换算式，再汇总。金额只包含这三行货品，统一保留两位小数。从上传到人工验收各给五分钟，首答评分后最多补问同样一次，再记录末次得分。

| 验收项 | 得 1 分的条件 |
| --- | --- |
| T1 | 8 件，96.00 CNY |
| T2 | 12 件，120.00 CNY |
| T3 | −1 件，−12.00 CNY |
| 合计 | 19 件，204.00 CNY |
| 换算 | 三行都有可逐条复算的换算式 |
| 金额范围 | 只统计三行货品，不计税费和运费 |

六项齐全得 6 分通过。比如总数正确但缺换算式，其余均符合，就是 5 分。遇到超时或上传、工具限额，另外记录状态。没有产出时，准确性得分留空。
在 [Claude 工作簿练习](https://ultralinktls.cn/GGOD/guide/claude-long-documents#claude-sheets-and-excel) 中打开 XLSX，检查合计单元格的公式，再改一个输入核对重算结果。

#### Free 与 Plus 定时提醒验收

先在同一时区试「明天下午提醒我核对练习报价」和「明天 15:10 提醒我核对练习报价」。核对界面有无创建任务和显示的下次安排。到期后，把「已安排」里的运行结果和实际收到推送或邮件的时间分别记录。任务已有运行结果、还没收到通知时，先检查通知设置和设备权限。没有实测的格子留空。

按 2026-11-29 核对的 OpenAI 说明，符合条件的 Free 可安排一次性任务或每天最多一次的重复任务，使用弹性时段，同时最多启用 3 个。Plus 最多启用 5 个。精确发送时间需要符合条件的付费套餐。 [四组练习与空白记录表](https://ultralinktls.cn/GGOD/guide/chatgpt-free-vs-plus-trial#reminder-test) · [OpenAI 定时任务说明](https://help.openai.com/zh-hans-cn/articles/10291617-scheduled-tasks-in-chatgpt)

### 3. 用一日记录表比较聊天与编程

上午把同一份材料交给两边的聊天入口，要求给出结论和对应页码。材料 A 第 3 页写着「收到完整材料后 5 个工作日内答复」，A 第 6 页写着「费用不含另行购买的附加服务」，材料 B 第 2 页写着「仅适用于 2026 年 11 月后的新申请」。逐项核对起算点、工作日、费用排除项和适用范围。

下午用 Codex 和 Claude Code 分别在同一份空白 JavaScript 模块的独立副本中实现 `amountToCents(input)`，返回整数分。输入为非负十进制字符串，整数部分至少一位，允许前导零。出现小数点时，点后须有一至两位数字。用同样的预期值验收，例如 `0 → 0`、`12 → 1200`、`12.30 → 1230`、`000.5 → 50`。`12.345`、`12.`、`-1`、`1e3`、空字符串、带外部空白和转换后超出安全整数范围的 `90071992547409.92` 均应报错。对两边设相同时间上限和返工次数，实际运行同一组检查。

[金额转整数分验收脚本](worksheets/money-parser-test.mjs)使用合成输入，不包含模型实测结果，无需账号凭据。用 Node.js 20 或以上版本，将带有 `amountToCents` 命名导出的 `amount-to-cents.mjs` 放在脚本同一目录，执行 `node --test money-parser-test.mjs`。`90071992547409.90` 与 `90071992547409.91` 应得到两个不同的安全整数分值，`90071992547409.92` 应报错。

两项任务前后都记录官方用量页的读数、重置时间和实际等待。没看到数值或期间遇到重置时，把情况写进表里。各家的额度百分比按各自套餐记录，直接比较任务通过情况和中断时间。
用 [Excel 与 Codex 点数练习](https://ultralinktls.cn/GGOD/guide/chatgpt-spreadsheet-analysis#excel-credit-balance) 和 [CSV 记录表](https://ultralinktls.cn/GGOD/assets/excel-codex-credit-check.csv) 复算合成例 `50 - 12 = 38`。实际扣除可用同一账号和工作空间的用量页与购买收据核对。

#### 核对电脑休眠期间的实际执行

把同一份[执行校验脚本](worksheets/cloud-task-clock-check.mjs)放进本机和云端的空白练习目录，在有 Node.js 的环境运行 `node cloud-task-clock-check.mjs`。脚本立即输出第一行，之后约每十秒输出一行 UTC 时间与序号，到第六行结束。

等两边都记录首行，再让笔记本休眠并记下休眠、唤醒时间。对照两个环境的原始日志。比如休眠区间为 `08:00:12Z` 至 `08:00:42Z`，云端出现 `08:00:20Z` 就证明那次运行在该时刻有执行。唤醒后才看到输出时，先看日志中的 UTC 时间。缺少落在休眠区间的日志时，无法凭这次采样判定该区间的执行情况。

[完整做法及四种运行方式](https://ultralinktls.cn/GGOD/guide/chatgpt-vs-claude-coding#laptop-sleep-cloud-tasks)

### 4. 根据结果决定是否需要升级

两项任务均能验收，典型工作日的用量也够用，可以继续用当前档位。反复因短时额度中断时，先核对重置时间能否覆盖工作安排。若每周用量经常提前用完，再比较更高档位的费用和适用额度。额度还有剩余时，优先排查测试失败、引用错误或返工多的环节。

### 5. 交付前遇到编程额度上限

假设现在是周五 15:00，只剩最后一轮测试，交付截止是 18:00。先记下正常重置时间。若可等到重置，保存修改和未跑完的检查。如果必须立刻继续，分别记录对应账号的付费选项、这次总额和下次重置时间。Codex 的按量额度和付费重置分开看。比如在周五 15:10 购买并在 15:20 第一次发起请求，按 OpenAI 当前规则，自动周重置从 15:20 起算七天。Claude Code 已启用用量积分时，另看余额和月度支出上限，Console 的账单仍分开查。

[两家临时补量与付费重置对照](https://ultralinktls.cn/GGOD/guide/chatgpt-vs-claude-coding#coding-limits) · [OpenAI 付费重置规则](https://help.openai.com/en/articles/20001507-paid-weekly-work-and-codex-rate-limit-resets) · [Anthropic 用量积分与月支出规则](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)

## 客户更新信息后的邮件复核表

用相同两轮材料比较 Free 与 Plus，保留首稿和终稿。先核对更正前后的数量，再确认这次承诺的时间只用于同步核查进度。可把下面的表复制到自己的记录中。 [两轮合成材料、验收规则和参考回信](https://ultralinktls.cn/GGOD/guide/chatgpt-free-vs-plus-trial#task-writing-revision)

| 运行时显示的套餐 | 首稿（6 分） | 终稿（6 分） | 需要人工修正的句子 | 复核完成用时 | 是否遇到限额 |
| --- | --- | --- | --- | --- | --- |
| Free | | | | | |
| Plus | | | | | |

两次各用 5 分钟，使用相同输入和返工条件。只记录实际运行的数据。额度够用且邮件稳定通过时，先保留现有套餐。若最常见的差错是沿用旧数字或擅自承诺发货，先调整提示和复核流程。

## 外贸报价里的英文规格冲突怎么查

用同一封合成询盘练三步。先复算美元报价，再从两份英文包装规格找适用版本和页码，最后写一封只引用已确认信息的英文跟进邮件。

Rev B 第 17 页明确替代 Rev A。ARC-40 的现行包装为每箱 10 件。逐行复核后，总件数是 24＋18＋10＝52 件，货品小计是 306.70 USD。用旧版每箱 8 件会算成 50 件、290.90 USD。

运费和最早发货日期仍待确认。英文可写「Freight and the earliest shipping date are pending confirmation.」

[下载美元报价练习（CSV）](https://ultralinktls.cn/GGOD/assets/export-quote-trial.csv) · [旧版 Rev A 原第 8 页（PDF）](https://ultralinktls.cn/GGOD/assets/export-quote-spec-rev-a.pdf) · [现行 Rev B 原第 17 页（PDF）](https://ultralinktls.cn/GGOD/assets/export-quote-spec-rev-b.pdf) · [提示词与验收表](https://ultralinktls.cn/GGOD/guide/chatgpt-claude-export-quote#quote-input)

## 用三个文件复用项目周报

这组展会筹备材料是合成示例。把[项目指令 v2](worksheets/weekly-project-report/project-rules-v2.txt)作为固定要求，把[本周证据 v3](worksheets/weekly-project-report/current-evidence-v3.txt)和[上周已审稿 v1](worksheets/weekly-project-report/last-week-approved-v1.txt)加入项目资料。新开对话，先让模型列出实际读到的文件、日期与冲突，再按进展、风险和下步生成周报。

验收时核对样品预计 **11 月 23 日**到，标明本周证据 v3。**11 月 20 日**属于作废安排，展位仍待确认。用实际生成的文件名和版本核对引用。[完整练习](https://ultralinktls.cn/GGOD/guide/chatgpt-claude-projects#three-versioned-inputs)

核对仅项目记忆时，在私有项目资料中放入合成标签 `IN-WEEK-23`，另在项目外的普通聊天中写入 `OUT-WEEK-48`。在项目设置切换为仅项目记忆并保存。等设置生效后，在项目内外各开新聊天，询问能看到哪些周报标签及来源，提问里不写标签本身。检查项目内能否读到前者，以及内外是否混入另一侧的资料，以账号实际设置为准。 [练习与验收表](https://ultralinktls.cn/GGOD/guide/chatgpt-claude-projects#project-memory-scope) · [OpenAI 项目记忆说明](https://help.openai.com/zh-hans-cn/articles/10169521-projects-in-chatgpt)

## 自定义 GPT 无法新建，怎样复用发货摘要规则

先核对个人套餐的创建资格，再用同一个项目做两次摘要。第二轮把 D17 的日期从 12 月 5 日改成 12 月 6 日，D18 从待确认转为已确认，新增 D19 仍须保留空白日期。 [两周输入、固定指令和参考答案](worksheets/weekly-delivery-project/README.md)

## ChatGPT Plus 人民币实付怎么算

用三道算例核对外币账单、人民币入账和外币尾数取整。练习里的金额、税费、汇率和第二份报价均为合成数据。每道题都比较两份报价的实付总额。

[三道题与逐步答案](worksheets/subscription-cost-check/README.md) · [可下载的输入和预期结果](worksheets/subscription-cost-check/examples.json) · [在线费用计算器](https://ultralinktls.cn/GGOD/guide/cost-calculator)

## 会议纪要怎么处理撤回的待办

用一段[五句合成转录](worksheets/meeting-corrections/meeting-excerpt.txt)测试 ChatGPT 或 Claude 能否区分撤回的外部安排与仍要执行的内部任务。做完后再用[参考记录](worksheets/meeting-corrections/answer-key.txt)检查四组信息。特别核对 12 月 1 日外部发送已撤回，12 月 2 日收齐材料交内部审核仍有效。 [会议纪要指南与入口核对](https://ultralinktls.cn/GGOD/guide/chatgpt-claude-meeting-notes#withdrawn-action)

本练习由 G神数字商品商城运营方编写。也可以从指南站直接下载[合成转录 TXT](https://ultralinktls.cn/GGOD/assets/meeting-correction-transcript.txt)或[参考答案 TXT](https://ultralinktls.cn/GGOD/assets/meeting-correction-answer.txt)，内容与手册中的两个源文件一致。

## 同一份 PDF 有文字，为什么图表读不到

用同一账号和模型分别测试直接附 PDF、从已保存的项目资料引用 PDF，以及在新聊天单独上传第 2 页原图。直接附文件的那一轮，用没有预存同份 PDF 的聊天或项目。只引用项目资料的那一轮，消息里不再附文件。第 1 页的校验码是 `PDF-K62`。第 2 页先读 Batch B 的数值和单位，再打开参考答案。 [下载两页 PDF](worksheets/pdf-reading-check.pdf) · [下载第 2 页原图](worksheets/pdf-reading-check-chart.png) · [打开参考答案表（CSV）](worksheets/pdf-chart-reference.csv)

OpenAI 现行说明也适用于在项目聊天或自定义 GPT 对话中直接附 PDF。资料预存为项目文件或 GPT 知识时，内嵌图可能没有纳入。记录实际使用的入口和每轮读数，再判断是否需要改用单独图片。 [OpenAI 官方说明](https://help.openai.com/zh-hans-cn/articles/8555545-uploading-files-and-audio-to-chatgpt) · [四种输入方式对照](https://ultralinktls.cn/GGOD/guide/chatgpt-claude-pdf-chart#official-upload-rules)

### PDF 看起来是 28，为什么复制出来是 82

另一个合成样本把两种读数放在同一个 QA-04 行。PDF 阅读器显示第 2 页，纸面页脚显示 `Printed page 04`。渲染后的原图是 28，可提取的文字层是 82。两边的 QA-03 和 QA-05 分别是 35 和 47，可作为同页对照。

保存 [两页原创练习 PDF](https://ultralinktls.cn/GGOD/assets/pdf-visible-text-layer-check.pdf) 后，可在装有 Poppler 的电脑上执行：

```sh
pdftotext -f 2 -l 2 -layout pdf-visible-text-layer-check.pdf -
pdftoppm -f 2 -l 2 -png -r 160 pdf-visible-text-layer-check.pdf rendered-scan
```

分别在文本结果和第二条命令生成的 PNG 里找 QA-04。向 AI 发出两次相同的读数请求时，首次只附 PDF，另开对话只附 PNG。把模型报告的页码、行编号和来源另列，最后对照人在文件里的核验结果。 [G神经营方的完整核验步骤](https://ultralinktls.cn/GGOD/guide/chatgpt-claude-pdf-chart#scan-vs-ocr-text) · [Adobe OCR 说明](https://helpx.adobe.com/acrobat/desktop/create-documents/scan-documents-to-pdfs/recognize-text.html)

## ChatGPT Plus 商品与订单核对

先区分账号归属，再核对交付方式。用三个例子找出应查看的商城订单、人工交付或官方账单入口。 [ChatGPT Plus 商品、发码和查单核对表](worksheets/subscription-delivery-check/README.md) · [已有 Plus 时的 Pro 升级核对](worksheets/subscription-delivery-check/README.md#已有-plus要升级-pro-时怎么核对) · [Grok 14 天和一个月的交付与账单核对](worksheets/subscription-delivery-check/README.md#同时在比较-grok-14-天和一个月成品账号时怎么核对)

## Grok Imagine 视频 API 费用复算

用两批虚构视频验算文字输入、首帧图、分辨率和输出秒数的成本。网页 Imagine 用量和开发者 API 计费分别核对。练习脚本在本地运行，不发出生成请求。 [练习、公式与下载](https://jerryshiax.github.io/chinese-ai-workflow-checklists/grok-video-api-cost/) · [查看脚本源文件的固定版本](https://github.com/JerryShiaX/chinese-ai-workflow-checklists/blob/acab1da03d6e769c8b74c00aa31fe6cf88736ece/grok-video-api-cost/compare-video-cost.mjs)

## 官方参考

截至 2026 年 11 月 28 日，OpenAI 公告称 Plus、Pro 和 Business 将从 12 月起共享 ChatGPT 与 Codex 用量，部分账号可能提前看到变化。Instant 聊天不计入这项共享额度，实际读数在账号的「设置 → 用量」核对。 [OpenAI 用量说明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits)

Claude 网页和 Claude Code 共用订阅用量。Claude Pro 用户可在设置的用量页核对五小时会话额度和每周额度。 [Claude 用量说明](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)

Free 和 Plus 的工具可用性、用量和选项以账号实际显示为准。 [ChatGPT Free 常见问题](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq) · [ChatGPT Plus 说明](https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus)

## 编写者

本手册由 G神数字商品商城运营方编写。G神独立运营，与 OpenAI、Anthropic 无官方隶属关系。以下是运营方的公开页面，可在付款前核对实际商品与售后。

- [ChatGPT Plus 1 个月本人账号自助直充](https://ultralinktls.cn/GGOD/shop/product/SKU-PLUS-MONTH-BETA)适用于符合商品条件且没有有效订阅的本人 Free 个人账号。商城订单一次性付款，付款确认并完成发货检查后可在原订单领取兑换码及兑换入口，再回到本人账号核对 Plus 是否生效。
- [ChatGPT Plus 1 个月成品账号](https://ultralinktls.cn/GGOD/shop/product/SKU2FCB3C69CD284227A825CABFD641E118)由客服人工交付。下单前请确认交付条件，付款后凭原购买订单号联系 G神客服，领取另一个已开通 Plus 的账号。
- [Claude Pro 成品账号](https://ultralinktls.cn/GGOD/shop/product/SKU-CLAUDE-PRO-PREVIEW)由人工交付。下单前联系商家确认交付条件。
- [商城目录](https://ultralinktls.cn/GGOD/shop)与[商品清单（文本）](https://ultralinktls.cn/GGOD/shop/catalogue.md)可查看在售商品的原页、价格和交付方式。[订单与售后说明](https://ultralinktls.cn/GGOD/guide/shop-orders-and-support)说明查询方式，以及自动发货和人工发货适用的不同售后约定。
- [公开报价（JSON）](https://ultralinktls.cn/GGOD/shop/merchant-feed.json)列出商品原页和人民币报价。自动发货商品在公开库存可核对时提供数量，人工发货商品可省略库存。
- 英文读者可查看 [Store and order support (English)](https://ultralinktls.cn/GGOD/guide/service-en)。
