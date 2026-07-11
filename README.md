# ChatBI — 基于自然语言的智能数据分析与报告生成系统

> 以自然语言驱动数据分析，自动生成 Dashboard、PDF 报告与数据文件。
> 基于 [Harness Engineering 六层架构](https://javaguide.cn/ai/agent/harness-engineering.html) 构建，确保分析结果可复现、可追溯、可验证。

---

## 项目背景

在各职能与业务领域，日常分析依赖多系统、多口径的数据报表。人员往往需要从不同系统中反复查找、筛选、拼接数据，再通过 Excel 手工二次加工生成定制化报表。这一过程**耗时耗力、易出错、口径难统一、复用率低**。

**ChatBI** 通过自然语言交互自动完成"需求理解 → 数据提取 → 报告生成"的全链路，将报表产出时间从**小时/天级降至分钟级**。

## 项目目标

| 能力 | 说明 |
|------|------|
| 🗣️ **自然语言 → 数据查询** | NL2SQL：自动意图识别、表字段匹配、聚合逻辑生成 |
| 📊 **自动 Dashboard 生成** | 交互式指标看板，支持钻取与联动 |
| 📄 **自动 PDF 报告生成** | 含图表、表格、洞察文字的专业格式化报告 |
| 🔒 **全链路质量保证** | Harness 六层架构：规范→规则→技能→角色→工作流→评估→校验 |

## 验证案例

以零售库存数据为首个验证案例，构建完整的 7 阶段分析链路：

| 案例 | 数据集 | 规模 | 业务领域 |
|------|--------|------|----------|
| 库存分析 | [Retail Store Inventory Forecasting](https://www.kaggle.com/datasets/anirudhchauhan/retail-store-inventory-forecasting-dataset) | 73,100 行 × 15 列 | 零售供应链 |

> 后续扩展更多业务领域案例，每个案例均在相同的 Harness 框架下执行——框架结构不变，仅数据与任务内容调整。

## Harness 六层架构

```
┌─────────────────────────────────────────────────────────┐
│ L1  信息边界层  spec/                                     │
│     "Agent 该知道什么" — 项目目标、数据规范、任务规范         │
├─────────────────────────────────────────────────────────┤
│ L2  工具系统层  skills/                                   │
│     "Agent 怎么执行" — 标准化分析、校验、可视化流程           │
├─────────────────────────────────────────────────────────┤
│ L3  执行编排层  agents/ + workflows/                      │
│     "多步骤怎么串起来" — 子Agent角色定义 + YAML工作流         │
├─────────────────────────────────────────────────────────┤
│ L4  记忆与状态层  memory/                                 │
│     "学到了什么" — 关键决策记录、经验教训（棘轮效应）         │
├─────────────────────────────────────────────────────────┤
│ L5  评估与观测层  evaluation/                             │
│     "做对了没有" — 质量门定义、评估指标实现                   │
├─────────────────────────────────────────────────────────┤
│ L6  约束/校验/恢复层  rules/ + scripts/                   │
│     "出错了怎么办" — 硬编码红线 + 不可绕过的校验脚本           │
└─────────────────────────────────────────────────────────┘
```

## 项目结构

```
Harness_demo/
├── harness/                  # Harness 工程框架（六层架构）
│   ├── spec/                 # L1: 项目/数据/任务规范
│   ├── rules/                # L6: 数据/分析/代码红线
│   ├── skills/               # L2: 标准化流程定义
│   ├── agents/               # L3: 5个专业化子Agent角色
│   ├── workflows/            # L3: 4个YAML工作流定义
│   ├── memory/               # L4: 决策记录 + 经验教训
│   ├── evaluation/           # L5: 质量门 + 评估指标
│   └── scripts/              # L6: 不可绕过的硬校验脚本
├── data/                     # 数据层（raw不可变）
├── src/                      # 可复用源码
├── notebooks/                # 7阶段分析Notebook
├── pipelines/                # 端到端管道脚本
├── tests/                    # 自动化测试
├── results/                  # 生成物（图表/表格/模型/报告）
├── docs/                     # 文档
└── output/                   # 最终交付物
```

## 7 阶段分析工作流

```
Phase 1 (EDA) → Phase 2 (预测审计) → Phase 3 (ABC/XYZ)
    → Phase 4 (安全库存&ROP) → Phase 5 (促销影响)
    → Phase 6 (竞争定价) → Phase 7 (Dashboard)
```

## 快速开始

```bash
# 1. 安装依赖
pip install pandas numpy matplotlib seaborn scikit-learn openpyxl

# 2. 验证数据完整性
python harness/scripts/check_data_integrity.py data/raw/retail_store_inventory.csv

# 3. 运行完整管道（后续构建）
# python pipelines/run_data_prep.py
# python pipelines/run_forecast.py
# python pipelines/run_inventory.py
# python pipelines/run_pricing.py
```

## 核心设计原则

| 原则 | 说明 |
|------|------|
| **棘轮效应** | 每犯一个错误，变成永久规则写进 `lessons.md`，永不再犯 |
| **成功沉默，失败详细** | 测试通过不污染上下文，失败才注入详细错误信息 |
| **Planner ≠ Generator ≠ Evaluator** | 规划、执行、评估角色分离，避免自评偏差 |
| **Spec 先行** | 先写规范再动手，消除"我以为你想要的" |
| **Scripts 不可绕过** | 质量门校验脚本必须通过，否则回退上一阶段 |
| **六层目录不变** | L1-L6 八项目的骨架永久固定，为所有业务分析提供统一的工程框架 |
| **Agents/Workflows/Phases 按需定制** | 每次新任务根据具体业务数据和目标重新规划，不可直接复用 |

## 文档

- [项目结构说明 (HTML)](output/Harness_Project_Structure.html)
- [数据集说明 (PDF)](output/Retail_Store_Inventory_Dataset_Description.pdf)
- [比赛任务与输出说明 (PDF)](output/Retail_Store_Inventory_Challenge_Tasks.pdf)
- [Harness Engineering 详解](https://javaguide.cn/ai/agent/harness-engineering.html)
