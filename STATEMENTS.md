# Formal Statements and Trust Boundaries

## Theorem 1 (Exact Global Defect Identity)
For every $k \ge 1$ and every periodic locating-dominating set $S$ of $H_k$ on periodic tile $V$,
$$D(S) := 6|S| - 2|V| = \sum_{s \in S}\big((1 - u_1(s)) + b(s) + s_{\mathrm{adj}}(s)\big) + |V_3| \ge 0.$$

## Theorem 2 (Universal Closed-Form Upper Bound Matching Conjecture 9 of `arXiv:2608.01574v1`)
For every $k \ge 1$, the optimal locating-dominating density $d^*(H_k)$ satisfies:
- $d^*(H_k) = \frac{1}{3}$ for $k \equiv 0 \pmod 3$ (sharp since $D(S) \ge 0$),
- $d^*(H_k) \le \frac{1}{3} + \frac{1}{3k(k+4)}$ for $k \equiv 1 \pmod 3$ ($k \ge 1$),
- $d^*(H_k) \le \frac{1}{3} + \frac{1}{3k(k+2)}$ for $k \equiv 2 \pmod 3$ ($k \ge 2$).

This improves Theorem 8 of Gomes & Wakabayashi (`arXiv:2608.01574v1`, which gave $1/3 + O(1/k)$ for general $k \not\equiv 0 \pmod 3$) to the exact conjectured $1/3 + O(1/k^2)$ formulas for all $k \ge 1$.

## Trust Boundaries

| Claim | Verification Status |
| :--- | :--- |
| Global Defect Identity $D(S) = 6\|S\| - 2\|V\|$ (Theorem 1) | Pure double-counting proof (`PROOF.md` §2) + checked for all $k = 1 \dots 90$ (`verify.mjs`). |
| Closed-form glide-reflection constructions valid & matching Conjecture 9 for all $k \ge 1$ (Theorem 2) | Finite radius-2 local template periodicity in $k \bmod 6$ (`PROOF.md` §3) + exact `BigInt` verification across all $k = 1 \dots 90$ (`verify.mjs`, 0 failures). |
| Matching general lower bound ($d^*(H_k) \ge \frac{1}{3} + \frac{1}{3ks}$ for arbitrary aperiodic/periodic LDS when $k \ge 11, k \not\equiv 0 \pmod 3$) | **Open** (not claimed here; Gomes & Wakabayashi proved optimality for $k \le 10$ and all $k \equiv 0 \pmod 3$, and Theorem 1 reduces the general lower bound to proving that any zero-defect run on $H_k$ has horizontal span $< s$). |
