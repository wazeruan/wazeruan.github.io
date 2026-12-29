---
title: "A Clean Setup for Technical Writing"
description: "An example post demonstrating math rendering, syntax-highlighted code blocks, tables, and publishing from a browser."
date: 2026-12-29
tags:
  - meta
  - technical-writing
draft: false
---

Good technical writing stays out of the reader's way: comfortable line length, crisp typography, clear equations, and readable code. This starter post demonstrates the built-in features of this blog—feel free to edit or delete it once you publish your first real post.

## Mathematics with KaTeX

Inline expressions like $x \in \mathbb{R}^d$ or temperature-scaled similarity $s(q, k) / \tau$ render directly at build time with zero client-side layout shift.

For longer derivations, use display math blocks. For example, the InfoNCE contrastive loss for a query $q$, positive key $k^+$, and negatives $\{k_i^-\}_{i=1}^{N}$ is:

$$
\mathcal{L}_{\text{InfoNCE}}(q, k^+) = -\log \frac{\exp\left(\text{sim}(q, k^+) / \tau\right)}{\exp\left(\text{sim}(q, k^+) / \tau\right) + \sum_{i=1}^{N} \exp\left(\text{sim}(q, k_i^-) / \tau\right)}
$$

where $\tau > 0$ is a temperature hyperparameter controlling how sharply the softmax focuses on hard negatives.[^1]

## Syntax-Highlighted Code

Code blocks support both light and dark themes automatically and include a one-click copy button on hover:

```python
import math


def info_nce_loss(pos_logit: float, neg_logits: list[float], tau: float = 0.07) -> float:
    """Compute a single-query InfoNCE loss in log-sum-exp form."""
    scaled = [pos_logit / tau, *(x / tau for x in neg_logits)]
    m = max(scaled)
    log_denom = m + math.log(sum(math.exp(v - m) for v in scaled))
    return -(scaled[0] - log_denom)
```

## Structured Comparisons

Tables stay horizontally scrollable on smaller screens without breaking the page width:

| Feature | How it works | Client JS |
| --- | --- | --- |
| LaTeX math | Compiled at build time via KaTeX | None |
| Syntax highlighting | Dual light/dark Shiki themes | Copy button only |
| Publishing | Browser editor via Pages CMS or Git | None |

> Clear prose beats clever formatting. Use headings, short paragraphs, and concrete examples so readers can verify every claim.

## Publishing New Posts

You never have to touch raw Markdown files unless you want to:

1. Open [app.pagescms.org](https://app.pagescms.org) and sign in with GitHub.
2. Select the `wazeruan.github.io` repository.
3. Click **Blog Posts → Add an entry**, write in the rich-text editor, and hit **Save**.

GitHub Actions automatically rebuilds and publishes the updated site within a minute.

[^1]: Smaller values of $\tau$ place more gradient weight on the highest-scoring negative samples.
