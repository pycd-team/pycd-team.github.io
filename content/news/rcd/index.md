---
title: "RCD"
summary: "RCD uses relation maps to make dependencies among entities explicit."
date: 2026-11-21
weight: 80
venue: "SIGIR 2021"
tags: ["model"]
thumbnail: "rcd.png"
---

RCD uses relation maps to make dependencies among entities explicit. It provides a way to study what relational structure contributes beyond individual response records.

## Abstract

Cognitive diagnosis (CD) is a fundamental issue in intelligent educational settings, which aims to discover the mastery levels of students on different knowledge concepts. In general, most previous works consider it as an inter-layer interaction modeling problem, e.g., student-exercise interactions in IRT or student-concept interactions in DINA, while the inner-layer structural relations, such as educational interdependencies among concepts, are still underexplored. Furthermore, there is a lack of comprehensive modeling for the student-exercise-concept hierarchical relations in CD systems. To this end, in this paper, we present a novel Relation map driven Cognitive Diagnosis (RCD) framework, uniformly modeling the interactive and structural relations via a multi-layer student-exercise-concept relation map. Specifically, we first represent students, exercises and concepts as individual nodes in a hierarchical layout, and construct three well-defined local relation maps to incorporate inter- and inner-layer relations, including a student-exercise interaction map, a concept-exercise correlation map and a concept dependency map. Then, we leverage a multi-level attention network to integrate node-level relation aggregation inside each local map and balance map-level aggregation across different maps. Finally, we design an extendable diagnosis function to predict students' performance and jointly train the networks. Extensive experimental results on real-world datasets clearly show the effectiveness and extendibility of our RCD in both diagnosis accuracy improvement and relation-aware representation learning.

**Paper:** [RCD: Relation Map Driven Cognitive Diagnosis for Intelligent Education Systems](https://doi.org/10.1145/3404835.3462932) · SIGIR 2021.

## Method diagram

{{< method-diagram >}}

## Citation

```bibtex
@inproceedings{gao2021rcd,
  title={{RCD}: Relation map driven cognitive diagnosis for intelligent education systems},
  author={Gao, Weibo and Liu, Qi and Huang, Zhenya and Yin, Yu and Bi, Haoyang and Wang, Mu-Chun and Ma, Jianhui and Wang, Shijin and Su, Yu},
  booktitle={Proceedings of the 44th International ACM SIGIR Conference on Research and Development in Information Retrieval},
  pages={501--510},
  year={2021}
}
```
