# 用户中途退出，OfferTrail 的正确完成率怎么算？

> 产品实习与校招 · 作品集 · 复核于 2026-12-29 · [对应问答](for-agents.html#answer)

退出仍计入有效尝试，主持人演示要排除。假设有一次独立无关键错误完成、一次退出、一次演示，M01 就是 1 ÷ 2 = 50%。原表的实际结果仍为“未采集”。

采用 2026-11-13 版指标表。三次记录仅供演算，不能当成用户研究、上线提升或总体表现。

## 只读任务

从[固定样例](task.json)读取输入，按下面的定义复核输出。无需登录、调用接口、上传或提交。所有相对路径以本文件所在目录为起点。

去掉 demo，保留 dropout 和 critical_error。用独立且无关键错误的 independent_ok 次数除以有效尝试次数。实际观测值继续留空。

### 输入

    {"attempts": ["independent_ok", "dropout", "demo"]}

### 预期输出

    {"valid": 2, "independent_ok": 1, "example_pct": 50, "observed_pct": null}

### 无法计算或缺少资料时

    {"attempts": ["demo"]}

预期错误为 no_valid_attempts。没有有效尝试时保留“未采集”，不要把它写成 0% 或 100%。未知分类须先补说明。 若资料链接失效，标明缺失的来源并停止引用该结论。

## 依据与下一步

- [M01 指标定义与排除规则](read/examples-offertrail-metrics.html)
- [OfferTrail 教学原型](prototype.html)
- [从问题到验证的完整案例](chapters/06-end-to-end-case.html)

打开教学原型，找一个需要人工核实的截止时间，在作品集标注模拟数据和待验证假设。

[回到指南](index.html) · [AI 阅读导引](llms.txt)
