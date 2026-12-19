---
title: "SACD"
summary: "SACD uses an LLM to link answer choices to misconceptions."
date: 2026-12-19
weight: 5
venue: "SIGIR 2026"
tags: ["model"]
thumbnail: "sacd.png"
---

Xiaohong has 5 pencils. Xiaoming has three times as many. How many pencils does Xiaoming have?

A student who chooses 8 may have added 3 to 5. A student who chooses 3 may have mistaken the multiplier for the total. Both answers are wrong, but each points to a different possible misconception.

## Abstract

Cognitive diagnosis aims to infer students' mastery levels over knowledge components from their learning interactions, supporting personalized education applications. However, existing models encode responses as binary correctness labels, discarding information about which specific option a student selected. This input-level information loss limits their ability to distinguish qualitatively different error types. As a result, providing interpretable diagnostic outputs becomes challenging. To address these limitations, we propose SACD, a semantic-augmented cognitive diagnosis framework that integrates LLM-based semantic analysis with student behavioral modeling. SACD comprises the following key components. First, an LLM-based exercise diagnostic generator analyzes exercise content and produces structured semantic annotations for each answer choice, capturing the specific misconceptions each option represents. Second, a kernel-based alignment mechanism projects semantic embeddings and behavioral representations into a unified kernel space, enabling effective fusion of heterogeneous information. Third, an interpretable diagnosis layer predicts student performance and generates fine-grained mastery estimates, which LLMs further process to produce actionable learning plans. Extensive experiments on three real-world datasets demonstrate that SACD achieves superior prediction accuracy while enabling interpretable, actionable diagnostics.

**Paper:** [Improving Interpretability of Cognitive Diagnosis Models with LLM-based Semantic Augmentation](https://doi.org/10.1145/3805712.3809573) · SIGIR 2026, pp. 65–75. Published July 19, 2026.

**Authors:** Youheng Bai, Jiaqi Zheng, Mingliang Hou, Teng Guo, Mi Tian, Xiangyu Zhao, Zitao Liu, and Weiqi Luo.

## Method diagram

{{< method-diagram >}}

*Figure credit: Bai et al., SIGIR 2026.*

## Citation

```bibtex
@inproceedings{bai2026sacd,
  title={Improving Interpretability of Cognitive Diagnosis Models with {LLM}-based Semantic Augmentation},
  author={Bai, Youheng and Zheng, Jiaqi and Hou, Mingliang and Guo, Teng and Tian, Mi and Zhao, Xiangyu and Liu, Zitao and Luo, Weiqi},
  booktitle={Proceedings of the 49th International ACM SIGIR Conference on Research and Development in Information Retrieval},
  pages={65--75},
  year={2026},
  doi={10.1145/3805712.3809573}
}
```
