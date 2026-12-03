---
title: "MathCD accepted at NeurIPS 2026"
summary: "Our dataset paper, MathCD: A Benchmark Dataset for Cognitive Diagnosis with Semantic Information, will be presented as a poster at NeurIPS 2026."
date: 2026-12-01
weight: 2
tags: ["paper"]
thumbnail: "mathcd-thumb.png"
---

Our dataset paper, **MathCD: A Benchmark Dataset for Cognitive Diagnosis with Semantic Information**, will be presented as a poster at NeurIPS 2026.

**Authors:** Xueyi Li, Youheng Bai, Tengteng Cheng, Mingliang Hou, Teng Guo, Jiaqi Zheng, Yongdong Wu, Zitao Liu

**Poster:** [NeurIPS 2026 virtual site](https://neurips.cc/virtual/2026/loc/sydney/poster/139318) · **Data:** [github.com/ai4ed/MathCD](https://github.com/ai4ed/MathCD)

![The cognitive diagnosis task: exercises tagged with knowledge concepts, a learner's responses, a diagnosis model, and a mastery report over concepts K1 to K5](mathcd.png "The cognitive diagnosis task, from exercises and responses to a diagnostic report.")

## What the dataset adds

Most cognitive diagnosis datasets store exercises, knowledge concepts and responses as bare identifiers. That leaves little room for models that use meaning, and makes it hard to test whether large language models understand the task. MathCD is a K-12 mathematics dataset from an online learning platform that keeps the text: exercise text, concept text, answer text and response text, plus exercise type and difficulty.

It has three subsets, Grade3, Math50k and MidMath, with 2,197 learners, 46,425 exercises, 3,257 knowledge concepts and 106,212 interactions in total. All three are on the [Datasets](/datasets/) page, where you can step through two real learners from each.

## Main findings

- **Semantic information helps.** Across 9 cognitive diagnosis models, the ones that use the text outperform strong identifier-based models.
- **LLMs show early, uneven ability.** The 5 foundation LLMs show emerging ability to predict responses and to tell easier exercises from harder ones, but without task-specific adaptation their results are unstable and limited.

## Citation

```bibtex
@inproceedings{li2026mathcd,
  title={{MathCD}: A Benchmark Dataset for Cognitive Diagnosis with Semantic Information},
  author={Li, Xueyi and Bai, Youheng and Cheng, Tengteng and Hou, Mingliang and Guo, Teng and Zheng, Jiaqi and Wu, Yongdong and Liu, Zitao},
  booktitle={Advances in Neural Information Processing Systems},
  year={2026}
}
```
