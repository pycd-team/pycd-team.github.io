---
title: "pyCD accepted at NeurIPS 2026"
summary: "Our benchmark paper, pyCD: A Unified Benchmark for Reliable Evaluation of Cognitive Diagnosis Models, will be presented as a poster at NeurIPS 2026."
date: 2026-12-02
weight: 1
tags: ["paper"]
thumbnail: "pycd-thumb.png"
---

Our benchmark paper, **pyCD: A Unified Benchmark for Reliable Evaluation of Cognitive Diagnosis Models**, will be presented as a poster at NeurIPS 2026.

**Authors:** Youheng Bai, Xueyi Li, Tengteng Cheng, Mingliang Hou, Teng Guo, Jiaqi Zheng, Zitao Liu

**Poster:** [NeurIPS 2026 virtual site](https://neurips.cc/virtual/2026/poster/139115)

![The pyCD pipeline: a Q-matrix and response logs go into psychometric, neural or graph-based cognitive diagnosis models, whose mastery estimates are scored by AUC and DOA](pycd.png "Overview of pyCD: inputs, model families, and mastery evaluation with AUC and DOA.")

## What the paper does

Cognitive diagnosis models are usually compared by response-prediction AUC, with preprocessing, splits and tuning that differ from paper to paper, while the concept-level mastery profiles they produce are rarely checked. pyCD runs 12 models on 7 public datasets under one protocol: the same preprocessing, splits, hyperparameter search and stopping rules. It scores the mastery estimates with the Degree of Agreement (DOA) alongside prediction.

## Main findings

- **Prediction gaps shrink under a shared protocol.** On average, the best non-IRT model on each dataset beats IRT by only 0.017 AUC, while removing early stopping alone moves individual results by up to 0.13.
- **AUC and DOA rank models differently.** On 5 of the 6 datasets other than XES3G5M, the model with the best AUC is outside the DOA top three; the per-dataset Spearman correlation between the two rankings ranges from −0.32 to 0.19.
- **Learned difficulty parameters align weakly with human ratings.** On Junyi, zero-shot LLMs given only exercise titles track human difficulty ratings more closely (ρ ≈ 0.58) than the models' learned difficulty parameters (0.17–0.21).

The takeaway: evaluate concept-level outputs alongside prediction. The full results are on the [Leaderboard](/leaderboard/), and the datasets are described on the [Datasets](/datasets/) page.

## Citation

```bibtex
@inproceedings{bai2026pycd,
  title={{pyCD}: A Unified Benchmark for Reliable Evaluation of Cognitive Diagnosis Models},
  author={Bai, Youheng and Li, Xueyi and Cheng, Tengteng and Hou, Mingliang and Guo, Teng and Zheng, Jiaqi and Liu, Zitao},
  booktitle={Advances in Neural Information Processing Systems},
  year={2026}
}
```
