# 無限六角格子帯 $H_k$ における Locating-Dominating 集合の大域欠損恒等式と Gomes–Wakabayashi 予想 9 の普遍上界構成

**Yusuke Saito** · 2026年12月9日 · 未査読プレプリント

[論文 (PDF)](paper/main.pdf) · [English README](README.md) · [証明全文](PROOF.md) · [定理と信頼境界](STATEMENTS.md) · [一次資料](SOURCES.md)

A. C. Gomes & Y. Wakabayashi (*"Optimal and quasi-optimal locating-dominating densities in the infinite hexagonal grid with a finite number of rows"*, `arXiv:2608.01574v1`, 2026年8月) の **Conjecture 9** に対し、大域欠損恒等式 $D(S) = 6|S| - 2|V|$ を導出するとともに、すべての $k \ge 1$ について予想 9 の厳密密度式を達成する閉形式グライド鏡映構成を与え、同論文 Theorem 8 の上界 $1/3 + O(1/k)$ を $1/3 + O(1/k^2)$ の予想値そのものへ改善しました。

![グライド鏡映構成図](figures/diagram.svg)

## 主定理

1. **定理 1（大域欠損恒等式）:** 任意の $k \ge 1$ と $H_k$ 上の任意の周期的 locating-dominating 集合 $S$ に対し、基本領域 $V$ 上で次が成り立つ：
   $$D(S) := 6|S| - 2|V| = \sum_{s \in S}\big((1 - u_1(s)) + b(s) + s_{\mathrm{adj}}(s)\big) + |V_3| \ge 0.$$
2. **定理 2（予想 9 の閉形式普遍上界、全 $k \ge 1$）:** 半周期 $s = k + 4$ ($k \equiv 1 \pmod 3$) および $s = k + 2$ ($k \equiv 2 \pmod 3$) で半周期あたり欠損 $D_{\mathrm{half}} = 2$ を達成する明示的グライド鏡映構成により、すべての $k \ge 1$ に対して次が成り立つ：
   $$d^*(H_k) \le \begin{cases} \dfrac{1}{3}, & k \equiv 0 \pmod 3,\\[6pt] \dfrac{1}{3} + \dfrac{1}{3k(k+4)}, & k \equiv 1 \pmod 3,\\[6pt] \dfrac{1}{3} + \dfrac{1}{3k(k+2)}, & k \equiv 2 \pmod 3.\end{cases}$$

## 検証方法

```bash
node figures/draw.mjs
node verify.mjs
```

## 注意事項（信頼境界の明示）

本研究は査読前プレプリントであり、AI支援のもとで導出され、`verify.mjs` により $k = 1 \dots 90$ の全ケースで厳密有理検証を行っています。定理 2 は予想 9 の構成的上界をすべての $k \ge 1$ で完全に解決するものですが、$k \ge 11$ ($k \not\equiv 0 \pmod 3$) における一般下界（$D_{\mathrm{half}}(S) \ge 2$ の証明）は引き続き未解決であり、`STATEMENTS.md` に明記しています。
