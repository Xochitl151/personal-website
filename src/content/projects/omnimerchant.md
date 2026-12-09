---
title: OmniMerchant · 全渠道电商客服平台
summary: 用 Java 21 / Spring Boot / Spring AI 做模块化电商客服：买家咨询、商家工作台、受控 Agent、RAG 证据与评测回放。
takeaway: 把买家咨询、客服 Inbox、订单工具、人工接管和 RAG 证据放进同一套可运行工程，高风险改单必须经过审批。
lookFor: 工作台截图 / 能力模块
role: 个人工程实践 · Java 后端、Agent 编排、RAG 证据链与 Vue 工作台联调。
date: 2025-12-01
dateLabel: "2025.11 – 2025.12"
tags: [Java, Spring, Vue, AI 辅助开发, 跨境电商]
kind: engineering
featured: true
order: 1
metrics:
  - label: 技术栈
    value: Java 21
    hint: Spring Boot + Spring AI
  - label: Agent 评测
    value: 200 条
    hint: 可复现的确定性用例
  - label: 本页交付
    value: 工作台
    hint: 数据概览、Inbox、RAG 截图
pipeline:
  - 渠道与工作台
  - 受控 Agent
  - RAG 证据
  - 评测与回放
pipelineLabel: 工程链路
pipelineHighlight: 1
findings:
  - title: 模型只提请求，应用负责执行
    detail: Agent 按分诊、专员、安全门、工具、回复编排。退款、取消、改地址、补发只生成内部审批，不会由模型直接改外部订单。
    action: 高风险动作进入审批队列后再由人工处理。
  - title: 检索结果可引用、可评测
    detail: 混合检索带引用与投毒拦截；两租户共 200 条评测用例，用来核对工具选择和回复依据。
    action: 客服回复可以回到知识库原文，而不是无来源生成。
demos:
  - chart-gallery
  - omni-capabilities
charts:
  - src: /images/projects/OmniMerchant/dashboard.png
    label: 数据概览
    alt: 商家后台数据概览
    proves: 一屏呈现工单、咨询与运营指标，数据来自后端接口。
    next: 可切换 Inbox，看咨询如何进入统一工作台。
  - src: /images/projects/OmniMerchant/inbox.png
    label: Inbox
    alt: 商家客服统一 Inbox
    proves: 咨询进入统一工作台，可处理会话、工单与人工接管。
    next: RAG 工作台用来核对应答依据哪段知识。
  - src: /images/projects/OmniMerchant/rag-workbench.png
    label: RAG 工作台
    alt: RAG 证据工作台
    proves: 检索结果带证据层级与引用，而不是无来源生成。
    next: 下方能力模块说明客服闭环、Agent 与评测。
disclaimer: 个人工程实践。截图为演示环境；评测为可复现基线。
---

## 背景

跨境店铺的咨询分散在站点组件和多个渠道，客服需要同时看订单、物流和政策，又不能让模型直接改退款或地址。本项目把 **买家咨询入口、商家工作台、受控 Agent、RAG 证据和评测回放** 放进同一套 Java 工程。

## 我做了什么

1. **客服闭环**：买家咨询入口、统一 Inbox、工单、人工接管、SLA / CSAT；Vue 3 工作台对接后端数据。  
2. **受控 Agent**：分诊到订单 / 退货 / 商品 / 政策 / 转人工；工具调用带白名单，高风险动作只建审批单。  
3. **RAG 证据**：混合检索与引用；在 RAG 工作台核对「这句话依据哪段知识」。  
4. **评测**：200 条确定性用例，覆盖工具选择、引用与异常拦截。

## 本页提供什么

- 数据概览、Inbox、RAG 工作台截图  
- 客服闭环、受控 Agent、检索与评测的能力说明  
