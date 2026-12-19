---
title: "RMCD"
summary: "RMCD combines relation-aware graph learning with a mixture-of-experts predictor."
date: 2026-11-30
weight: 10
venue: "IJCAI 2026"
tags: ["model"]
thumbnail: "rmcd.png"
---

RMCD combines relation-aware graph learning with a mixture-of-experts predictor. It raises a question for evaluation: which relationships and response patterns benefit from specialized predictors?

## Abstract

Cognitive diagnosis aims to infer students’ concept-level mastery from their exercise response logs and exercise-concept associations. Fully leveraging holistic heterogeneous relations and modeling the substantial variations in student mastery and exercise difficulty remain challenging, especially when prediction relies on a single predictor. To address these challenges, we propose RMCD, a unified cognitive diagnosis model that integrates relation-aware graph learning with Mixture-of-Experts (MoE) prediction. RMCD constructs a heterogeneous relational graph over students, exercises, and concepts with multiple relation types, and employs a relation-aware graph encoder that learns node and edge representations simultaneously. The encoder further derives relation-strength vectors from student-concept and exercise-concept edges to differentiate relation effects and refine node representations, enabling effective relation learning. On top of the learned representations, RMCD introduces an MoE-based prediction head that adaptively combines multiple expert predictors conditioned on the three-entity representations, thereby capturing diverse mastery-difficulty discrepancies and alleviating the limitation of a unified predictor. Extensive experiments on benchmark datasets demonstrate that RMCD consistently outperforms state-of-the-art cognitive diagnosis methods.

**Paper:** [Relation-Aware Graph Learning with Mixture-of-Experts Prediction for Cognitive Diagnosis](https://ijcai.org/proceedings/2026/333) · IJCAI 2026.

## Method diagram

{{< method-diagram >}}

## Citation

```bibtex
@inproceedings{qu2026rmcd,
  title={Relation-Aware Graph Learning with Mixture-of-Experts Prediction for Cognitive Diagnosis},
  author={Qu, Jingwei and Zhang, Mingze and Zhang, Pingshun and Tao, Li and Wang, Ying and Yang, Zhaofang and Ling, Haibin},
  booktitle={Proceedings of the Thirty-Fifth International Joint Conference on Artificial Intelligence},
  pages={2997--3005},
  year={2026}
}
```
