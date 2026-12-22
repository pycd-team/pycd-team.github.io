---
title: Leaderboard
lead: Twelve cognitive diagnosis models on seven datasets, trained and evaluated under one protocol. Each cell is a 5-fold mean; hover or tap it for the standard deviation and per-dataset rank.
description: "AUC, ACC, RMSE and DOA for twelve cognitive diagnosis models on seven datasets, trained and evaluated under the pyCD protocol."
---

## Reading the table

AUC, ACC and RMSE score how well a model predicts held-out responses; higher AUC and ACC and lower RMSE are better. DOA scores the diagnosis itself: whether learners with higher estimated mastery of a concept also answer its exercises better. IRT has no DOA because it estimates a single ability score.

Prediction and diagnosis do not agree. Under protocol control the prediction scores are compressed, with the neural and graph-based models within 0.009–0.043 AUC of each other on six datasets and 0.053 on XES3G5M, while AUC rank and DOA rank are largely unrelated. Switch to DOA and compare its Avg rank with the AUC rank beside it before choosing a model.

## Protocol

- **Splits.** A fixed test set holds 20% of each learner's responses, sampled separately from correct and incorrect ones. The remaining responses form five stratified folds; each run validates on one and trains on the other four. Scores are means over the five runs on the same test set.
- **Tuning.** Weights & Biases Bayesian search on the validation split, with per-model search spaces and pre-set trial budgets; model selection uses validation AUC with early stopping.
- **Preprocessing.** ASSIST09, ASSIST12, Junyi and XES3G5M keep each learner's first valid response per exercise, then learners with at least 15 distinct exercises; Junyi is first sampled to 5,000 learners. Math1 and Math2 leave out the exercises that allow partial credit. FrcSub is used as released.
- **Hardware.** NVIDIA A800 80 GB. RCD and ICDM run out of memory on XES3G5M because their forward pass scales with the full interaction graph.
