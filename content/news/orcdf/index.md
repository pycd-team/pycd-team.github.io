---
title: "ORCDF"
summary: "ORCDF targets oversmoothing, the tendency for graph representations to become too similar after repeated aggregation."
date: 2026-11-26
weight: 40
venue: "KDD 2024"
tags: ["model"]
thumbnail: "orcdf.png"
---

ORCDF targets oversmoothing, the tendency for graph representations to become too similar after repeated aggregation.

## Abstract summary

ORCDF addresses a failure mode in which estimated mastery profiles look too similar across learners. It treats correct and incorrect responses as different edge types in a graph, so correctness shapes the representations as well as supplying the training labels. The resulting response-aware embeddings can be used as inputs to existing cognitive diagnosis models.

**Paper:** [ORCDF: An Oversmoothing-Resistant Cognitive Diagnosis Framework for Student Learning in Online Education Systems](https://arxiv.org/abs/2407.17476) · KDD 2024. See the linked paper for the original abstract.

## Method diagram

{{< method-diagram >}}
