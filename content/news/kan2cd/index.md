---
title: "KAN2CD"
summary: "KAN2CD explores using Kolmogorov–Arnold networks to make neural cognitive diagnosis more interpretable."
date: 2026-11-29
weight: 20
venue: "IJCAI 2025"
tags: ["model"]
thumbnail: "kan2cd.png"
---

KAN2CD explores using Kolmogorov–Arnold networks to make neural cognitive diagnosis more interpretable.

## Abstract

Cognitive diagnosis is crucial for intelligent education because of its ability to reveal students’ proficiency in knowledge concepts. Although neural network-based neural cognitive diagnosis models (CDMs) have exhibited significantly better performance than traditional models, neural cognitive diagnosis is criticized for the poor model interpretability due to the multi-layer perceptron (MLP) employed, even with the monotonicity assumption. Therefore, this paper proposes to empower the interpretability of neural cognitive diagnosis models through efficient Kolmogorov-Arnold networks (KANs), named KAN2CD, where KANs are used to enhance interpretability in two manners. Specifically, in the first manner, KANs are directly used to replace the used MLPs in existing neural CDMs; while in the second manner, the student embedding, exercise embedding, and concept embedding are directly processed by several KANs, and then their outputs are further combined and learned in a unified KAN to get final predictions. Besides, the implementation of original KANs is modified without affecting the interpretability to overcome the problem of training KANs slowly. Extensive experiments show KAN2CD outperforms traditional CDMs and slightly surpasses existing neural CDMs, and its learned structures ensure interpretability on par with traditional CDMs and better than neural CDMs. The datasets, associated code, and more experimental results are available at https://github.com/null233QAQ/KAN2CD

**Paper:** [Endowing Interpretability for Neural Cognitive Diagnosis by Efficient Kolmogorov-Arnold Networks](https://ijcai.org/proceedings/2025/878) · IJCAI 2025.

## Method diagram

{{< method-diagram >}}

## Citation

```bibtex
@inproceedings{yang2025end,
  title={Endowing Interpretability for Neural Cognitive Diagnosis by Efficient Kolmogorov-Arnold Networks},
  author={Yang, Shangshang and Qin, Linrui and Yu, Xiaoshan and Wang, Ziwen and Yan, Xueming and Ma, Haiping and Tian, Ye},
  booktitle={Proceedings of the Thirty-Fourth International Joint Conference on Artificial Intelligence},
  pages={7894--7903},
  year={2025}
}
```
