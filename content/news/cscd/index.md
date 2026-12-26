---
title: "CSCD"
summary: "CSCD uses LLM agents to profile the cognitive skills each exercise demands."
date: 2026-12-26
weight: 4
venue: "WSDM 2027"
tags: ["model"]
thumbnail: "cscd.png"
---

One exercise gives 3.2 and 5 and asks for their product. Another says a full container of oil weighs 2.7 kg and a half-full one weighs 1.45 kg, then asks for the original weight of the oil.

Both are tagged Decimal Arithmetic, so a Q-matrix describes them identically. Yet one student solves the first and misses the second, which also requires working out the unknowns and eliminating the weight of the container.

## Abstract

Cognitive diagnosis (CD) aims to infer students' mastery of knowledge components (KCs) from their response records, supporting personalized education applications. However, most cognitive diagnosis models rely on a Q-matrix, which specifies which KCs an exercise involves but does not explicitly characterize how those KCs are mobilized during problem solving. Consequently, exercises sharing the same Q-matrix row receive the same explicit KC description even when they require those KCs to be applied through different cognitive processes, limiting fine-grained diagnostic interpretation. To address this limitation, we propose CSCD, a cognitive skill-guided framework that supplements the Q-matrix with exercise-level cognitive skill (CS) requirements to describe how KCs are used during problem solving. CSCD comprises two key components. First, the CS-Profiler analyzes exercise stems and solution paths from complementary perspectives and calibrates the resulting assessments to construct a CS-matrix. Second, CS-Guided KC Adaptation uses the CS requirements of each exercise to adapt its involved KC representations, allowing the same KC to be represented differently according to how it is used in the current exercise. Extensive experiments on three real-world education datasets demonstrate that CSCD consistently outperforms representative CD baselines in student response prediction. Further analyses show that the generated CS profiles agree with expert judgments and that different CS requirements are reflected in exercise-specific KC representations. A diagnostic case study further illustrates that CSCD provides potentially useful case-level evidence beyond KC-only reference scores. Code and experimental materials are available at https://pycd.io.

**Paper:** [Cognitive Skill-Guided Knowledge Adaptation with Multi-Agent Collaboration for Neural Cognitive Diagnosis](https://doi.org/10.1145/3862322.3863495) · WSDM 2027, February 15–19, 2027, Hong Kong, China.

**Authors:** Yibo Lv, Teng Guo, Youheng Bai, Yanqiang Wu, Jiaqi Zheng, Mingliang Hou, Mi Tian, and Zitao Liu.

## Method diagram

{{< method-diagram >}}

*Figure credit: Lv et al., WSDM 2027.*

## Citation

```bibtex
@inproceedings{lv2027cscd,
  title={Cognitive Skill-Guided Knowledge Adaptation with Multi-Agent Collaboration for Neural Cognitive Diagnosis},
  author={Lv, Yibo and Guo, Teng and Bai, Youheng and Wu, Yanqiang and Zheng, Jiaqi and Hou, Mingliang and Tian, Mi and Liu, Zitao},
  booktitle={Proceedings of the Twentieth ACM International Conference on Web Search and Data Mining},
  year={2027},
  doi={10.1145/3862322.3863495}
}
```
