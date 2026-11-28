# ChatGPT Pro 和 Business 的 API 积分核对练习

用三组虚拟记录练习判断是否可申领、积分进了哪个组织，以及账单该查哪边。记录由 G神指南编辑整理，示例日期、席位和组织均为合成。规则于 2026 年 11 月 28 日核对。

## 先自己判断

| 看到的记录 | 需要回答 |
| --- | --- |
| A 的 Pro 100 合格付费订阅从 12 月 1 日 09:00 UTC 生效。现在是 12 月 8 日 08:30 UTC。 | 七天已满了吗？到时间是否等于已经到账？ |
| B 的 Business 月付工作区有 8 个付费 Standard 席位和 4 个付费 Premium 席位。 | 这组席位的完整月度 API 积分有多少？ |
| C 的 ChatGPT 内显示符合条件的 Pro。准备接收积分的 API 组织里，你有管理员权限，但不是所有者。个人名下还有另一个 API 组织。 | 管理员能否为第一个组织申领？应该去哪核对到账？ |

## 对照答案

1. **A 还差 30 分钟。** 按这组虚拟记录，12 月 8 日 09:00 UTC 满七天。合格订阅生效满七天后需要实际申领，在接收的 API 组织核对记录。途中改档时，先核对付款渠道确认的合格订阅起始时间。
2. **B 的完整周期额度是 500 美元。** 计算为 8 × 20 + 4 × 100 = 560 美元，按工作区每月 500 美元的上限取值。首次申领显示的额度可能随剩余周期折算。
3. **C 的管理员权限不足以申领。** OpenAI 要求申领人拥有接收的 API 组织。核对 ChatGPT 和 API 平台所用邮箱和组织，在确认前选自己拥有且符合条件的接收组织。到账后用该组织的 Billing → Credit grants 查金额和有效期。API 用量页的成本数字可能已被积分覆盖，实际扣款还应看该组织账单。

Plus 与免费试用不在这项权益范围。积分归关联的 API 组织，到期规则按官方页面核对。

[OpenAI 的申领条件与档位](https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions) · [OpenAI 的开发者操作指南](https://developers.openai.com/api/docs/guides/chatgpt-api-credits) · [G神的中文申领步骤与账单区分](https://ultralinktls.cn/GGOD/guide/subscription-vs-api#api-subscription-benefit)
