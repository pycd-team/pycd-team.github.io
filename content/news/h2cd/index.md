---
title: "H2CD"
summary: "H2CD uses a large language model to identify the skills behind each solution step and a heterogeneous hypergraph to connect those skills to student responses."
weight: 7
tags: ["model"]
thumbnail: "h2cd.png"
---

Two exercises can share the same “Pythagorean theorem” tag and still test different skills. Finding the hypotenuse requires adding the squares of the two legs. Finding a missing leg requires subtracting one square from another. H2CD uses the steps in a solution to distinguish exercises like these.

## Abstract summary

A large language model breaks each exercise into solution steps and identifies the knowledge components (KCs) each step requires. H2CD builds a heterogeneous hypergraph with two types of hyperedges. Knowledge hyperedges link an exercise to both its original KCs and the KCs identified at each step. Interaction hyperedges connect students to the exercises they attempted.

The network first passes information between exercises and KCs, then between students and exercises. The prediction layer estimates each student's mastery of individual KCs and combines those estimates to predict whether the student will answer an exercise correctly.

**Paper:** [H2CD: Semantic-Enhanced Heterogeneous Hypergraph Network With Large Language Model for Cognitive Diagnosis](https://doi.org/10.1049/cit2.70158) · *CAAI Transactions on Intelligence Technology*, 11(5), pp. 1463–1479. First published July 8, 2026.

**Authors:** Youheng Bai, Zitao Liu, Mingliang Hou, Teng Guo, and Weiqi Luo.

## Method diagram

{{< method-diagram >}}

*Figure credit: Bai et al., CAAI Transactions on Intelligence Technology, 2026.*
