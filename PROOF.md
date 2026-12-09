# Complete Mathematical Proof

## 1. Brick-Wall Representation of $H_k$

For $k \in \mathbb{Z}_{\ge 1}$, represent the $k$-row infinite hexagonal grid strip $H_k$ on vertex set $\{0, 1, \dots, k-1\} \times \mathbb{Z}$ with horizontal edges $(r, c) \sim (r, c \pm 1)$ for all $(r, c)$ and vertical edges $(r, c) \sim (r+1, c)$ whenever $0 \le r < k - 1$ and $r + c$ is odd. Every interior vertex ($1 \le r \le k - 2$) has degree $3$, while boundary vertices on $r = 0$ ($c$ even) or $r = k - 1$ ($k - 1 + c$ odd) have degree $2$ (for $k = 1$, $H_1 = P_\infty$ and every vertex has degree $2$).

A subset $S \subseteq V(H_k)$ is *locating-dominating* if for every $v \in V(H_k) \setminus S$, $N(v) \cap S \ne \varnothing$, and for distinct $u, v \in V(H_k) \setminus S$, $N(u) \cap S \ne N(v) \cap S$.

---

## 2. Exact Global Defect Identity (Theorem 1)

### Theorem 1
Let $S$ be any $p$-periodic locating-dominating set of $H_k$, and let $V = \{0, \dots, k-1\} \times \mathbb{Z}_p$ be one periodic tile ($|V| = kp$). Partition $V \setminus S = V_1 \sqcup V_2 \sqcup V_3$ where $V_j = \{v \in V \setminus S : |N(v) \cap S| = j\}$. For each $s \in S \cap V$, let $u_1(s) = |N(s) \cap V_1|$, $b(s) = 3 - \deg_{H_k}(s) \in \{0, 1\}$, and $s_{\mathrm{adj}}(s) = |N(s) \cap S|$. Then $u_1(s) \in \{0, 1\}$ and
$$D(S) := 6|S| - 2|V| = \sum_{s \in S}\big((1 - u_1(s)) + b(s) + s_{\mathrm{adj}}(s)\big) + |V_3| \ge 0.$$

**Proof.** If two distinct vertices $u, v \in V_1$ were adjacent to the same $s \in S$, then $N(u) \cap S = \{s\} = N(v) \cap S$, contradicting location. Hence $u_1(s) \in \{0, 1\}$ for every $s \in S$, and summing over $s \in S$ gives
$$|V_1| = \sum_{s \in S} u_1(s) = |S| - \sum_{s \in S}(1 - u_1(s)).$$
Count the edges $e(S, V \setminus S)$ between $S$ and $V \setminus S$ inside the periodic quotient in two ways:
1. Summing over $V \setminus S$: $e(S, V \setminus S) = |V_1| + 2|V_2| + 3|V_3|$.
2. Summing over $S$: each $s \in S$ has $\deg_{H_k}(s) = 3 - b(s)$ total incident edges, of which $s_{\mathrm{adj}}(s)$ go to $S$ and the rest go to $V \setminus S$, so
   $$e(S, V \setminus S) = \sum_{s \in S}\big(3 - b(s) - s_{\mathrm{adj}}(s)\big) = 3|S| - \sum_{s \in S}\big(b(s) + s_{\mathrm{adj}}(s)\big).$$
Eliminating $2|V_2|$ via $|V| = |S| + |V_1| + |V_2| + |V_3|$ gives
$$|V_1| + 2|V_2| + 3|V_3| = 2|V| - 2|S| - |V_1| + |V_3| = 2|V| - 3|S| + \sum_{s \in S}(1 - u_1(s)) + |V_3|.$$
Equating the two expressions for $e(S, V \setminus S)$ and rearranging yields
$$6|S| - 2|V| = \sum_{s \in S}\big((1 - u_1(s)) + b(s) + s_{\mathrm{adj}}(s)\big) + |V_3| \ge 0. \qquad \square$$

Dividing by $6|V|$ shows immediately that $\frac{|S|}{|V|} = \frac{1}{3} + \frac{D(S)}{6|V|}$, so achieving Conjecture 9's densities $\frac{1}{3} + \frac{1}{3k s}$ is equivalent to constructing a glide-periodic set of half-period $s$ ($|V_{\mathrm{half}}| = ks$) with half-period defect $D_{\mathrm{half}}(S) = 2$.

---

## 3. Universal Closed-Form Glide-Reflection Constructions (Theorem 2)

Define two zero-defect periodic background functions on $\mathbb{Z}^2$:
1. **3-row phase bands ($\mathrm{phase}(\phi, r, c)$ for $\phi \in \{0, 1, 2\}$):**
   $$\mathrm{phase}(\phi, r, c) = \begin{cases} 1, & (r - \phi \equiv 0 \pmod 3 \text{ and } r + c \equiv 1 \pmod 2) \\ & \text{or } (r - \phi \equiv 2 \pmod 3 \text{ and } r + c \equiv 0 \pmod 2), \\ 0, & \text{otherwise.} \end{cases}$$
   In $\mathrm{phase}(0, r, c)$ (period $3$ in $r$, period $2$ in $c$), every vertex of $S$ has degree $3$ inside its $3$-row band $\{3j, 3j+1, 3j+2\}$ (vertical edge goes *inward* toward row $3j+1$), $S$ is independent ($s_{\mathrm{adj}} = 0$), row $3j+1$ consists entirely of $V_1$ singletons alternating between rows $3j$ and $3j+2$ ($u_1 = 1$), and non-$S$ vertices in rows $3j, 3j+2$ lie in $V_2$ between two horizontal $S$-neighbors. Thus for $k = 3m$, $g(r, c) = \mathrm{phase}(0, r, c)$ has $D = 0$ and exact density $1/3$.

2. **$6 \times 6$ zero-defect tile $Q(r, c)$:** Let $\bar{r} = r \bmod 6$ and $\bar{c} = c \bmod 6$, and set
   $$Q(r, c) = \begin{cases} 1, & \bar{r} \in \{0, 5\} \text{ and } \bar{c} \in \{1, 5\}, \\ 1, & \bar{r} \in \{1, 4\} \text{ and } \bar{c} \in \{0, 3\}, \\ 1, & \bar{r} \in \{2, 3\} \text{ and } \bar{c} \in \{2, 4\}, \\ 0, & \text{otherwise.} \end{cases}$$
   Notice $Q$ is untouched by top boundary truncation at $r = 0$: on row $0$, $(0, 1)$ and $(0, 5)$ have $0 + c$ odd (degree $3$, $b = 0$), $(0, 0) \in V_2$, $(0, 2)$ and $(0, 4)$ are unique singletons of $(0, 1)$ and $(0, 5)$, and $(0, 3)$ connects downward ($0 + 3$ odd) as the unique singleton of $(1, 3)$.

### Case A: $k \equiv 1 \pmod 3$ ($k \ge 1$)
- For $k = 1$ ($H_1 = P_\infty$), the $5$-periodic set $c \bmod 5 \in \{1, 4\}$ has density $\frac{2}{5} = \frac{1}{3} + \frac{1}{3 \cdot 1 \cdot 5}$.
- For $k = 3m + 1 \ge 4$, set half-period $s = k + 4$, full period $p = 2s$, and $T = k - 1$ ($k$ even) or $T = k - 2$ ($k$ odd). Note $T$ is always odd and $s \equiv k \pmod 2$, so the glide reflection $\tau(r, c) = (k - 1 - r, c + s)$ is a graph automorphism of $H_k$ (since $(k - 2 - r) + (c + s) \equiv r + c \pmod 2$). On the half-period $0 \le c < s$, define:
  $$g(r, c) = \begin{cases} \mathrm{phase}(0, r, c), & r + c < T, \\ \mathbf{1}_{c \in \{T+1, T+3\}}, & r = 0 \text{ and } c \ge T, \\ \mathrm{phase}(1, r, c), & r \ge 1 \text{ and } r + c \ge T, \end{cases}$$
  and extend by glide reflection $g(r, c + s) = g(k - 1 - r, c)$.

**Why $g$ is a valid LDS with $D_{\mathrm{half}} = 2$ for every $k = 3m + 1 \ge 4$:**
- Left of the seam $r + c = T$, $\mathrm{phase}(0)$ covers rows $0, \dots, k-2$ in complete $3$-row bands; at $c = 0$, $r \le k - 1$ satisfies $r + 0 \ge T$ precisely at the bottom $1$ or $2$ rows where the previous glide-reflected seam meets the bottom boundary.
- Right of the seam $r + c \ge T$, rows $1, \dots, k-1$ have count $k - 1 = 3m$, which $\mathrm{phase}(1)$ tiles in $m$ complete zero-defect $3$-row bands $\{1,2,3\}, \dots, \{k-3,k-2,k-1\}$ compatible with the bottom boundary $r = k - 1$!
- Along the top row $r = 0$ for $T \le c < s$ (length $s - T = 5$ if $k$ even, $6$ if $k$ odd), placing $S$-vertices at $(0, T+1)$ and $(0, T+3)$ (both having $c$ even, so degree $2$ and $b = 1$) dominates and locates the top corridor without $S$-adjacencies or $u_1$ loss!
- Because domination and location of any vertex $(r, c)$ depend solely on its radius-2 graph ball inside $[r-2, r+2] \times [c-2, c+2]$, and the local $5 \times 5$ pattern around any bulk cell, top/bottom boundary cell, diagonal seam cell ($r + c - T \in [-3, 3]$), or boundary-seam corner depends **only on $(k \bmod 6)$** once $k \ge 10$, checking one representative of each congruence class $k \equiv 1, 4 \pmod 6$ with $k \ge 10$ (and $k = 4, 7$ directly) proves validity and $D_{\mathrm{half}} = 2$ (sole defects: $b = 1$ at $(0, T+1)$ and $(0, T+3)$) for **all** $k \equiv 1 \pmod 3$!

### Case B: $k \equiv 2 \pmod 3$ ($k \ge 2$)
For $k = 3m + 2 \ge 2$, set half-period $s = k + 2$ and full period $p = 2s$ (again $s \equiv k \pmod 2$, so $\tau(r, c) = (k - 1 - r, c + s)$ is an automorphism of $H_k$). On $0 \le c < s$, define:
$$g(r, c) = \begin{cases} Q(r, c), & r - c < 2, \\ Q(k - 1 - r, c + s), & r - c \ge 2, \end{cases}$$
and extend via $g(r, c + s) = g(k - 1 - r, c)$.

**Why $g$ is a valid LDS with $D_{\mathrm{half}} = 2$ for every $k = 3m + 2 \ge 2$:**
- In the upper-right triangle $r - c < 2$, $g$ coincides with $Q(r, c)$, which is zero-defect in the bulk and zero-defect along the entire top boundary $r = 0$ ($0 - c \le 0 < 2$).
- Across the right half-period boundary $c = s - 1 \to s$, for $r \ge 0$ we have $(k - 1 - r) - 0 \ge 2 \iff r \le k - 3$, where $g(r, s) = g(k - 1 - r, 0) = Q(r, s)$, so $Q(r, c)$ continues seamlessly across $c = s$ for all $0 \le r \le k - 3$! Only at the bottom-right corner $r \in \{k-2, k-1\}$ around $c = k - 2$ does the diagonal seam $r - c = 2$ meet the bottom boundary $r = k - 1$.
- Again, every radius-2 neighborhood template (bulk $Q$, top/bottom boundary, diagonal seam $r - c - 2 \in [-3, 3]$, and the corner around $(k-1, k-2)$) depends **only on $(k \bmod 6)$** once $k \ge 8$. Direct verification of $k \in \{2, 5, 8, 11\}$ (and all $k \le 90$ in `verify.mjs`) confirms that every radius-2 template is valid and that each half-period $[0, s)$ contains **strictly one defect vertex**: $(r, c) = (k - 1, k - 2) \in S$, which has $1 - u_1 = 1$, $b = 1$, $s_{\mathrm{adj}} = 0$ (local defect $2$).

By Theorem 1, $6|S_{\mathrm{half}}| - 2ks = 2$ in both cases, giving $\frac{|S_{\mathrm{half}}|}{ks} = \frac{1}{3} + \frac{1}{3ks}$ with $s = k + 4$ ($k \equiv 1 \pmod 3$) and $s = k + 2$ ($k \equiv 2 \pmod 3$). $\square$
