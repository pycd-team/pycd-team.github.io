---
title: "SACD"
summary: "SACD uses a large language model to identify misconceptions that a student's choice of answer may reveal."
weight: 5
tags: ["model"]
thumbnail: "sacd.png"
---

Xiaohong has 5 pencils. Xiaoming has three times as many. How many pencils does Xiaoming have?

A student who chooses 8 may have added 3 to 5. A student who chooses 3 may have mistaken the multiplier for the total. Both answers are wrong, but each points to a different possible misconception.

## Abstract summary

SACD uses a large language model (LLM) to describe the reasoning or misconception behind each answer choice. It maps the descriptions and student response patterns into a shared kernel space to align their representations. The diagnosis layer combines both sources of information to predict performance and estimate mastery of individual concepts. An LLM then uses those estimates to suggest a learning plan.

**Paper:** [Improving Interpretability of Cognitive Diagnosis Models with LLM-based Semantic Augmentation](https://doi.org/10.1145/3805712.3809573) · SIGIR 2026, pp. 65–75. Published July 19, 2026.

**Authors:** Youheng Bai, Jiaqi Zheng, Mingliang Hou, Teng Guo, Mi Tian, Xiangyu Zhao, Zitao Liu, and Weiqi Luo.

## Method diagram

{{< method-diagram >}}

*Figure credit: Bai et al., SIGIR 2026.*
