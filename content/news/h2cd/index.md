---
title: "H2CD"
summary: "H2CD links solution steps to skills in a heterogeneous hypergraph."
date: 2026-12-19
weight: 7
venue: "CAAI TIT 2026"
tags: ["model"]
thumbnail: "h2cd.png"
---

Two exercises can share the same “Pythagorean theorem” tag and still test different skills. Finding the hypotenuse requires adding the squares of the two legs. Finding a missing leg requires subtracting one square from another. H2CD uses the steps in a solution to distinguish exercises like these.

## Abstract

Cognitive diagnosis aims to infer learners' knowledge states from their exercise responses, enabling personalised education at scale. Existing methods represent exercises solely by coarse-grained knowledge component annotations, overlooking semantic content and step-level cognitive processes. This causes diagnostic confounding, in which exercises requiring fundamentally different reasoning pathways become indistinguishable in learned representations. Such confounding degrades diagnostic accuracy by conflating distinct learning deficiencies. To address this, we propose H2CD, a semantic-enhanced heterogeneous hypergraph framework that unifies LLM-based cognitive decomposition with structural learning. First, we leverage a large language model to decompose exercises into step-by-step solution paths and extract fine-grained step-level KCs, capturing procedural knowledge beyond predefined annotations. Second, we construct a heterogeneous hypergraph with two types of hyperedges: knowledge hyperedges that connect exercises to their associated multi-granular KCs, preserving compositional knowledge structures, and interaction hyperedges that capture personalised student-exercise relationships. Third, a two-stage hypergraph neural network performs knowledge structure propagation on static exercise-KC relationships and interaction propagation on dynamic student-exercise patterns. Finally, a KC-aware prediction layer projects representations to a learnable diagnostic axis, enabling interpretable mastery assessment at individual KC granularity. Extensive experiments on three real-world educational datasets demonstrate that H2CD outperforms state-of-the-art methods in both AUC and accuracy.

**Paper:** [H2CD: Semantic-Enhanced Heterogeneous Hypergraph Network With Large Language Model for Cognitive Diagnosis](https://doi.org/10.1049/cit2.70158) · *CAAI Transactions on Intelligence Technology*, 11(5), pp. 1463–1479. First published July 8, 2026.

**Authors:** Youheng Bai, Zitao Liu, Mingliang Hou, Teng Guo, and Weiqi Luo.

## Method diagram

{{< method-diagram >}}

*Figure credit: Bai et al., CAAI Transactions on Intelligence Technology, 2026.*

## Citation

```bibtex
@article{bai2026h2cd,
  title={{H2CD}: Semantic-Enhanced Heterogeneous Hypergraph Network With Large Language Model for Cognitive Diagnosis},
  author={Bai, Youheng and Liu, Zitao and Hou, Mingliang and Guo, Teng and Luo, Weiqi},
  journal={CAAI Transactions on Intelligence Technology},
  volume={11},
  number={5},
  pages={1463--1479},
  year={2026},
  doi={10.1049/cit2.70158}
}
```
