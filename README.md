# Exact Global Defect Identity and Universal Closed-Form Upper Bound Matching Conjecture 9 for Hexagonal Strip Locating-Dominating Sets

**Yusuke Saito** · December 9, 2026 · Unrefereed preprint

[Paper (PDF)](paper/main.pdf) · [日本語解説](README.ja.md) · [Proof](PROOF.md) · [Statements](STATEMENTS.md) · [Sources](SOURCES.md)

Exact defect theory and universal closed-form glide-reflection locating-dominating constructions on the $k$-row infinite hexagonal grid strip $H_k$, matching the sharp $1/3 + O(1/k^2)$ densities of **Conjecture 9** of A. C. Gomes and Y. Wakabayashi (*"Optimal and quasi-optimal locating-dominating densities in the infinite hexagonal grid with a finite number of rows"*, `arXiv:2608.01574v1`, August 2026) for every $k \ge 1$ and improving Theorem 8 of `arXiv:2608.01574v1` from $1/3 + O(1/k)$ to the exact conjectured formulas.

![Glide-Reflection Locating-Dominating Constructions](figures/diagram.svg)

## Headline Theorems

- **Theorem 1 (Exact Global Defect Identity):** For every $k \ge 1$ and every $p$-periodic locating-dominating set $S$ on $H_k$ with fundamental tile $V = \{0, \dots, k-1\} \times \mathbb{Z}_p$,
  $$D(S) := 6|S| - 2|V| = \sum_{s \in S}\big((1 - u_1(s)) + b(s) + s_{\mathrm{adj}}(s)\big) + |V_3| \ge 0,$$
  where $u_1(s) = |N(s) \cap V_1| \in \{0, 1\}$, $b(s) = 3 - \deg_{H_k}(s) \in \{0, 1\}$, $s_{\mathrm{adj}}(s) = |N(s) \cap S| \ge 0$, and $V_j = \{v \in V \setminus S : |N(v) \cap S| = j\}$.

- **Theorem 2 (Universal Closed-Form Upper Bound Matching Conjecture 9 for All $k \ge 1$):** Explicit glide-reflection locating-dominating sets achieve total defect $D_{\mathrm{half}} = 2$ per half-period $s$ for every $k \not\equiv 0 \pmod 3$, proving for **all** $k \ge 1$:
  $$d^*(H_k) \le \begin{cases} \dfrac{1}{3}, & k \equiv 0 \pmod 3,\\[8pt] \dfrac{1}{3} + \dfrac{1}{3k(k+4)}, & k \equiv 1 \pmod 3\ (\text{including } k = 1: d^*(H_1) = \tfrac{2}{5}),\\[8pt] \dfrac{1}{3} + \dfrac{1}{3k(k+2)}, & k \equiv 2 \pmod 3.\end{cases}$$

## Quick Verification

```bash
node figures/draw.mjs
node verify.mjs
```

## Repository Contents

- [`PROOF.md`](PROOF.md) — Complete proofs of the Global Defect Identity, the diagonal-seam glide-reflection constructions for $k \equiv 1, 2 \pmod 3$, and finite radius-2 template invariance for all $k \ge 1$.
- [`STATEMENTS.md`](STATEMENTS.md) — Formal theorem statements and explicit trust boundaries (noting that the matching general lower bound $D_{\mathrm{half}}(S) \ge 2$ for $k \ge 11$, $k \not\equiv 0 \pmod 3$, remains open).
- [`SOURCES.md`](SOURCES.md) — Primary bibliography and dated (`2026-12-08`) novelty audit.
- [`paper/main.tex`](paper/main.tex) — Self-contained LaTeX manuscript.
- [`verify.mjs`](verify.mjs) — Zero-dependency `BigInt` rational verifier testing all $k = 1 \dots 90$.

## Scope & Transparency Notice

This work has not undergone external peer review; it was produced with AI assistance and verified via `verify.mjs`. Theorem 2 resolves the universal constructive upper-bound half of Conjecture 9 for all $k \ge 1$ (improving Gomes–Wakabayashi Theorem 8 from $1/3 + O(1/k)$ to $1/3 + O(1/k^2)$), while the matching general lower bound for $k \ge 11$ ($k \not\equiv 0 \pmod 3$) remains open.
