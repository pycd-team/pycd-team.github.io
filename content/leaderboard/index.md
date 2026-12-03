---
title: Leaderboard
lead: Twelve cognitive diagnosis models on seven datasets, trained and evaluated under one protocol. Each cell is a 5-fold mean; hover or tap it for the standard deviation and per-dataset rank.
source: Source · pyCD benchmark, NeurIPS 2026 (appendix full-result tables)
description: "AUC, ACC, RMSE and DOA for twelve cognitive diagnosis models on seven datasets, trained and evaluated under the pyCD protocol."
---

## Reading the table

AUC, ACC and RMSE score how well a model predicts held-out responses; higher AUC and ACC and lower RMSE are better. DOA scores the diagnosis itself: whether learners with higher estimated mastery of a concept also answer its exercises better. IRT has no DOA because it estimates a single ability score.

Prediction and diagnosis do not agree. Under protocol control the prediction scores are compressed, with competitive models within 0.010–0.043 AUC of each other on every dataset, while AUC rank and DOA rank are largely unrelated. Switch to DOA and compare its Avg rank with the AUC rank beside it before choosing a model.

## Protocol

- **Splits.** 5-fold cross-validation at the response level: each learner's responses are split into five folds, and the training part is split again 4:1 into training and validation.
- **Tuning.** Weights & Biases Bayesian search on the validation split, with per-model search spaces and pre-set trial budgets; model selection uses validation AUC with early stopping.
- **Preprocessing.** ASSIST09, ASSIST12, Junyi and XES3G5M keep each learner's first attempt per exercise and drop learners and exercises with fewer than 15 responses; Junyi is first sampled to 10% of learners. FrcSub, Math1 and Math2 are used as released.
- **Hardware.** NVIDIA A800 80 GB. RCD and ICDM run out of memory on XES3G5M because their forward pass scales with the full interaction graph.
