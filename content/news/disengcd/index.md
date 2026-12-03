---
title: "DisenGCD"
summary: "DisenGCD studies how different graph relationships can be represented separately rather than compressed into a single undifferentiated signal."
date: 2026-11-27
weight: 30
venue: "NeurIPS 2024"
tags: ["model"]
thumbnail: "disengcd.png"
---

DisenGCD studies how different graph relationships can be represented separately rather than compressed into a single undifferentiated signal.

## Abstract summary

DisenGCD learns learner, exercise, and concept representations on separate graph structures. It uses the interaction graph for learners, exercise–concept associations for exercises, and a dependency graph for concepts. Learnable propagation paths let the learner representation incorporate exercise information from shallower layers before the three representations are combined for prediction.

**Paper:** [DisenGCD: A Meta Multigraph-assisted Disentangled Graph Learning Framework for Cognitive Diagnosis](https://proceedings.neurips.cc/paper_files/paper/2024/hash/a69d7f3a1340d55c720e572742439eaf-Abstract-Conference.html) · NeurIPS 2024. See the linked paper for the original abstract.

## Method diagram

{{< method-diagram >}}
