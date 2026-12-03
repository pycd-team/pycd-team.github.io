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

## Abstract summary

RMCD tackles two modeling problems: different educational relationships carry different signals, and a single predictor may not capture how learner mastery interacts with exercise difficulty. It learns representations from a graph that distinguishes relation types, then uses a mixture of experts to model different response patterns.

**Paper:** [Relation-Aware Graph Learning with Mixture-of-Experts Prediction for Cognitive Diagnosis](https://ijcai.org/proceedings/2026/333) · IJCAI 2026. See the linked paper for the original abstract.

## Method diagram

{{< method-diagram >}}
