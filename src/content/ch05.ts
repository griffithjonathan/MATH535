import type { Chapter } from '@/types';

export const ch05: Chapter = {
  id: 'ch05',
  number: 5,
  title: 'Properties of a Random Sample',
  description: 'Sampling distributions, order statistics, and convergence concepts.',
  topics: [
    {
      id: 'basic-sampling',
      title: 'Basic Concepts of Random Samples',
      section: '5.1–5.2',
      content: `
## Definition: Random Sample

A collection of random variables $X_1, X_2, \\ldots, X_n$ is a **random sample of size $n$** from a population $f(x)$ if:

1. The $X_i$ are mutually independent, and
2. Every $X_i$ has the same marginal pdf/pmf $f(x)$.

In short, $X_1, \\ldots, X_n$ are **iid** (independent and identically distributed) from $f(x)$.

---

## Definition: Statistic

A **statistic** is any function $T(X_1, \\ldots, X_n)$ of the sample that does not depend on unknown parameters.

---

## Definition: Sample Mean and Variance

Given a random sample $X_1, \\ldots, X_n$:

$$\\bar{X} = \\frac{1}{n}\\sum_{i=1}^n X_i \\qquad S^2 = \\frac{1}{n-1}\\sum_{i=1}^n (X_i - \\bar{X})^2$$

---

## Theorem 5.2.6: Properties of Sample Mean and Variance

If $X_1, \\ldots, X_n$ is a random sample from a population with mean $\\mu$ and variance $\\sigma^2 < \\infty$, then:

1. $E(\\bar{X}) = \\mu$
2. $\\text{Var}(\\bar{X}) = \\sigma^2/n$
3. $E(S^2) = \\sigma^2$

So $\\bar{X}$ is an unbiased estimator of $\\mu$ and $S^2$ is an unbiased estimator of $\\sigma^2$.

---

## Theorem 5.2.11: MGF of the Sample Mean

If $X_1, \\ldots, X_n$ are iid with mgf $M_X(t)$, then the mgf of $\\bar{X}$ is:

$$M_{\\bar{X}}(t) = \\left[M_X\\left(\\frac{t}{n}\\right)\\right]^n$$
`,
      examples: `
## Example: Normal Sample Mean

Let $X_1, \\ldots, X_n \\sim N(\\mu, \\sigma^2)$. Then $M_X(t) = e^{\\mu t + \\sigma^2 t^2/2}$, so:

$$M_{\\bar{X}}(t) = \\left[\\exp\\left(\\frac{\\mu t}{n} + \\frac{\\sigma^2 t^2}{2n^2}\\right)\\right]^n = \\exp\\left(\\mu t + \\frac{\\sigma^2}{n} \\cdot \\frac{t^2}{2}\\right)$$

This is the mgf of $N(\\mu, \\sigma^2/n)$. Therefore $\\bar{X} \\sim N(\\mu, \\sigma^2/n)$.

---

## Example: Exponential Sample Mean

Let $X_1, \\ldots, X_n \\sim \\text{Exp}(\\beta)$ (mean $\\beta$). Then $\\sum X_i \\sim \\text{Gamma}(n, 1/\\beta)$, which means $\\bar{X} \\sim \\text{Gamma}(n, n/\\beta)$.

For large $n$, by CLT, $\\bar{X} \\approx N(\\beta, \\beta^2/n)$.
`,
      notes: `
## Instructor Notes

### Key Insight: Statistics Don't Use Unknown Parameters
A statistic is any function of the data that can be computed without knowing $\\theta$. For example, if $X_1, \\ldots, X_n \\sim N(\\mu, \\sigma^2)$:
- $\\bar{X}$ is always a statistic
- $\\mu$ is NOT a statistic (it's a parameter)
- If $\\sigma$ is **known**, then $(X_i - \\mu)/\\sigma$ involves unknown $\\mu$, so it's not a statistic

### Recursive Formulas (Useful for Simulation)
Update the sample mean and variance online as new data arrives:
$$\\bar{X}_{k+1} = \\bar{X}_k + \\frac{X_{k+1} - \\bar{X}_k}{k+1}$$
$$(k+1)S^2_{k+1} = kS^2_k + \\frac{k}{k+1}(X_{k+1} - \\bar{X}_k)^2$$

### Connection to Course Themes
The sample mean $\\bar{X}$ and sample variance $S^2$ are the workhorses of inference. Every chapter builds on their properties:
- **Ch 5**: Their distributions (exact for normal, asymptotic via CLT)
- **Ch 6**: They form sufficient statistics for normal families
- **Ch 7**: They are MLEs and method of moments estimators
- **Ch 8–9**: Test statistics and confidence intervals are built from them
`,
      homework: `
## HW3 Problem 2 (CB 5.15)

Recursive formulas for $\\bar{X}$ and $S^2$.

**Solution:**

**(a)** $\\bar{X}_{k+1} = \\bar{X}_k + (X_{k+1} - \\bar{X}_k)/(k+1)$.

*Proof:*

$$\\bar{X}_{k+1} = \\frac{1}{k+1}\\sum_{i=1}^{k+1} X_i = \\frac{1}{k+1}(k\\bar{X}_k + X_{k+1}) = \\bar{X}_k + \\frac{X_{k+1} - \\bar{X}_k}{k+1}$$

**(b)** $(k+1)S^2_{k+1} = kS^2_k + \\frac{k}{k+1}(X_{k+1} - \\bar{X}_k)^2$.

*Proof:*

$$(k+1)S^2_{k+1} = \\sum_{i=1}^{k+1}(X_i - \\bar{X}_{k+1})^2 = \\sum_{i=1}^{k+1}(X_i - \\bar{X}_k + \\bar{X}_k - \\bar{X}_{k+1})^2$$

Expanding and using the update formula for $\\bar{X}$ yields the result.
`,
    },
    {
      id: 'normal-sampling',
      title: 'Sampling from the Normal Distribution',
      section: '5.3',
      content: `
## Theorem 5.3.1: Independence of $\\bar{X}$ and $S^2$

Let $X_1, \\ldots, X_n$ be a random sample from $N(\\mu, \\sigma^2)$. Then:

1. $\\bar{X}$ and $S^2$ are **independent** random variables
2. $\\bar{X} \\sim N(\\mu, \\sigma^2/n)$
3. $(n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$

This is a remarkable result — for the normal distribution, the sample mean and sample variance are independent even though they are computed from the same data.

---

## Definition: Chi-Squared Distribution

If $Z_1, \\ldots, Z_p$ are iid $N(0,1)$, then $\\sum_{i=1}^p Z_i^2 \\sim \\chi^2_p$.

Properties:
- $E(\\chi^2_p) = p$
- $\\text{Var}(\\chi^2_p) = 2p$
- $\\chi^2_p = \\text{Gamma}(p/2, 1/2)$

---

## Definition: Student's $t$-Distribution

If $Z \\sim N(0,1)$ and $V \\sim \\chi^2_p$ are independent, then:

$$T = \\frac{Z}{\\sqrt{V/p}} \\sim t_p$$

Important consequence: if $X_1, \\ldots, X_n \\sim N(\\mu, \\sigma^2)$, then:

$$\\frac{\\bar{X} - \\mu}{S/\\sqrt{n}} \\sim t_{n-1}$$

---

## Definition: $F$-Distribution

If $U \\sim \\chi^2_p$ and $V \\sim \\chi^2_q$ are independent, then:

$$F = \\frac{U/p}{V/q} \\sim F_{p,q}$$

Used for comparing two variances: if $X_i \\sim N(\\mu_1, \\sigma_1^2)$ and $Y_j \\sim N(\\mu_2, \\sigma_2^2)$ independently, then:

$$\\frac{S_X^2/\\sigma_1^2}{S_Y^2/\\sigma_2^2} \\sim F_{n_1-1, n_2-1}$$
`,
      examples: `
## Example: Confidence Interval for Normal Mean

Since $\\frac{\\bar{X}-\\mu}{S/\\sqrt{n}} \\sim t_{n-1}$, a $100(1-\\alpha)\\%$ CI for $\\mu$ is:

$$\\bar{X} \\pm t_{n-1, \\alpha/2} \\cdot \\frac{S}{\\sqrt{n}}$$

---

## Example: Testing Equal Variances

To test $H_0: \\sigma_1^2 = \\sigma_2^2$, use the test statistic $F = S_1^2/S_2^2 \\sim F_{n_1-1,n_2-1}$ under $H_0$.
`,
      notes: `
## Instructor Notes

### The Gaussian Sampling Trinity
For $X_1, \\ldots, X_n \\sim N(\\mu, \\sigma^2)$, the three key results are:

1. **$\\bar{X} \\sim N(\\mu, \\sigma^2/n)$** — exact normality of the mean
2. **$(n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$** — chi-squared distribution of sample variance
3. **$\\bar{X}$ and $S^2$ are independent** — remarkable and unique to the Gaussian

### Why Independence Matters
$\\bar{X} \\perp S^2$ is what makes the $t$-statistic work:
$$T = \\frac{\\bar{X} - \\mu}{S/\\sqrt{n}} = \\frac{Z}{\\sqrt{V/(n-1)}} \\sim t_{n-1}$$
where $Z = (\\bar{X}-\\mu)/(\\sigma/\\sqrt{n}) \\sim N(0,1)$ and $V = (n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$ are independent.

### Proof Strategy: Induction on $n$
The proof that $(n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$ uses induction:
- **Base case** ($n=2$): $S^2_2 = (X_1 - \\bar{X}_2)^2$, and after simplification, $S^2_2/\\sigma^2 \\sim \\chi^2_1$.
- **Inductive step**: Use the recursive formula for $S^2$ to show the $\\chi^2$ degree of freedom increases by 1.

### F-distribution Connection
If $X_i \\sim N(\\mu_X, \\sigma^2)$ and $Y_j \\sim N(\\mu_Y, \\sigma^2)$ independent:
$$F = \\frac{S^2_X}{S^2_Y} \\sim F_{n-1, m-1}$$
This is used for testing equality of variances.
`,
      homework: `
## HW3 Problem 5

$X_i \\sim N(\\mu_i, \\sigma_i^2)$ independent. Construct: (a) $\\chi^2_3$, (b) $t_4$, (c) $F_{2,2}$.

**Solution:**

Let $Z_i = (X_i - \\mu_i)/\\sigma_i \\sim N(0,1)$.

**(a)** $Z_1^2 + Z_2^2 + Z_3^2 \\sim \\chi^2_3$.

**(b)** Take $Z = Z_1 \\sim N(0,1)$ and $V = Z_2^2 + Z_3^2 + Z_4^2 + Z_5^2 \\sim \\chi^2_4$ (independent of $Z_1$). Then:

$$T = \\frac{Z_1}{\\sqrt{V/4}} \\sim t_4$$

**(c)** $U = Z_1^2 + Z_2^2 \\sim \\chi^2_2$ and $V = Z_3^2 + Z_4^2 \\sim \\chi^2_2$ are independent. Then:

$$F = \\frac{U/2}{V/2} \\sim F_{2,2}$$

---

## HW3 Problem 5 (Sufficient Statistic)

$X_1, \\ldots, X_n$ iid $\\text{Bin}(n, p)$. Find a sufficient statistic for $p$.

**Solution:** $T = \\sum X_i$ is sufficient by the factorization theorem. The likelihood is:

$$L(p \\mid x) = \\prod_{i=1}^n \\binom{n}{x_i} p^{x_i}(1-p)^{n - x_i} = \\left[\\prod \\binom{n}{x_i}\\right] p^{\\sum x_i}(1-p)^{n^2 - \\sum x_i}$$

This factors as $g(T, p) \\cdot h(x)$ where $g$ depends on $x$ only through $T = \\sum X_i$.
`,
      interactive: 'DistributionExplorer',
    },
    {
      id: 'order-statistics',
      title: 'Order Statistics',
      section: '5.4',
      content: `
## Definition: Order Statistics

The **order statistics** of a random sample $X_1, \\ldots, X_n$ are the sample values placed in ascending order:

$$X_{(1)} \\leq X_{(2)} \\leq \\cdots \\leq X_{(n)}$$

where $X_{(1)} = \\min(X_1, \\ldots, X_n)$ and $X_{(n)} = \\max(X_1, \\ldots, X_n)$.

---

## Theorem 5.4.4: Distribution of a Single Order Statistic

If $X_1, \\ldots, X_n$ are iid with pdf $f(x)$ and cdf $F(x)$, then the pdf of $X_{(j)}$ is:

$$f_{X_{(j)}}(x) = \\frac{n!}{(j-1)!(n-j)!}[F(x)]^{j-1}[1-F(x)]^{n-j}f(x)$$

---

## Corollary: Min and Max

$$f_{X_{(1)}}(x) = n[1-F(x)]^{n-1}f(x)$$

$$f_{X_{(n)}}(x) = n[F(x)]^{n-1}f(x)$$

---

## Theorem 5.4.6: Joint Distribution of Order Statistics

The joint pdf of $(X_{(i)}, X_{(j)})$ for $1 \\leq i < j \\leq n$ is:

$$f_{X_{(i)},X_{(j)}}(u,v) = \\frac{n!}{(i-1)!(j-i-1)!(n-j)!}[F(u)]^{i-1}[F(v)-F(u)]^{j-i-1}[1-F(v)]^{n-j}f(u)f(v)$$

for $u < v$.

---

## Definition: Sample Median and Range

- **Sample median**: $X_{((n+1)/2)}$ if $n$ odd, or average of $X_{(n/2)}$ and $X_{(n/2+1)}$ if $n$ even
- **Sample range**: $R = X_{(n)} - X_{(1)}$
`,
      examples: `
## Example: Distribution of the Maximum from Uniform

Let $X_1, \\ldots, X_n \\sim \\text{Uniform}(0,\\theta)$. Then $F(x) = x/\\theta$ for $0 < x < \\theta$.

$$f_{X_{(n)}}(x) = n\\left(\\frac{x}{\\theta}\\right)^{n-1}\\cdot\\frac{1}{\\theta} = \\frac{n}{\\theta^n}x^{n-1}, \\quad 0 < x < \\theta$$

The MLE of $\\theta$ is $X_{(n)}$.

---

## Example: Exponential Spacing

If $X_1, \\ldots, X_n \\sim \\text{Exp}(\\lambda)$, the spacings $D_j = X_{(j)} - X_{(j-1)}$ (with $X_{(0)}=0$) are independent with $(n-j+1)D_j \\sim \\text{Exp}(\\lambda)$.
`,
      notes: `
## Instructor Notes

### Finding Order Statistic PDFs
The general formula for the $j$th order statistic $X_{(j)}$ of $n$ iid observations with PDF $f_X$ and CDF $F_X$:

$$f_{X_{(j)}}(x) = \\frac{n!}{(j-1)!(n-j)!} f_X(x) [F_X(x)]^{j-1} [1-F_X(x)]^{n-j}$$

**Mnemonic**: The number of observations at $x$ follows a multinomial with bins (below, at, above).

### Uniform Order Statistics Are Beta
If $X_1, \\ldots, X_n \\sim U(0,1)$, then $X_{(j)} \\sim \\text{Beta}(j, n-j+1)$.

This gives us: $E[X_{(j)}] = j/(n+1)$ and $\\text{Var}(X_{(j)}) = j(n-j+1)/((n+1)^2(n+2))$.

### Exponential Spacings Are Independent
For $X_1, \\ldots, X_n \\sim \\text{Exp}(\\lambda)$, define spacings $D_k = X_{(k)} - X_{(k-1)}$:
$$D_k \\sim \\text{Exp}((n-k+1)\\lambda) \\quad \\text{and } D_1, \\ldots, D_n \\text{ are independent}$$

This is a consequence of the memoryless property and is extremely useful in reliability theory.

### Sample Range
$R_n = X_{(n)} - X_{(1)}$ measures spread. For $U(0,1)$: $R_n \\sim \\text{Beta}(n-1, 2)$.
`,
      homework: `
## HW2 Problem 4

$X_1, \\ldots, X_n$ iid $U(0,1)$. (a) Find distribution of $R_n = X_{(n)} - X_{(1)}$. (b) Show $X_{(n)} \\xrightarrow{L^p} 1$, $X_{(1)} \\xrightarrow{L^p} 0$ for all $p > 0$. (c) $R_n \\xrightarrow{a.s.} 1$ and $\\xrightarrow{L^p} 1$.

**Solution:**

**(a)** Joint PDF of $(X_{(1)}, X_{(n)})$ is $f(u,v) = n(n-1)(v-u)^{n-2}$ for $0 < u < v < 1$. Let $R = V - U$, $W = U$, then $f_{R,W}(r,w) = n(n-1)r^{n-2}$ for $0 < w < 1 - r$. Marginalizing:

$$f_R(r) = n(n-1)r^{n-2}(1-r), \\quad 0 < r < 1$$

which is $\\text{Beta}(n-1, 2)$.

**(b)** $E[|1 - X_{(n)}|^p] = E[(1 - X_{(n)})^p]$. CDF of $X_{(n)}$ is $x^n$, so PDF is $nx^{n-1}$. Then:

$$E[(1 - X_{(n)})^p] = n \\int_0^1 (1-x)^p x^{n-1} \\, dx = n \\, B(n, p+1) = \\frac{n \\, \\Gamma(n)\\Gamma(p+1)}{\\Gamma(n+p+1)} \\to 0$$

So $X_{(n)} \\xrightarrow{L^p} 1$. Similarly $X_{(1)} \\xrightarrow{L^p} 0$.

**(c)** By Borel--Cantelli: $P(X_{(n)} < 1 - \\epsilon) = (1 - \\epsilon)^n$ and $\\sum (1-\\epsilon)^n < \\infty$, so $X_{(n)} \\xrightarrow{a.s.} 1$. Similarly $X_{(1)} \\xrightarrow{a.s.} 0$. Therefore $R_n = X_{(n)} - X_{(1)} \\xrightarrow{a.s.} 1$. $L^p$ convergence follows from $X_{(n)} \\xrightarrow{L^p} 1$ and $X_{(1)} \\xrightarrow{L^p} 0$.

---

## HW3 Problem 1

$X_1, \\ldots, X_n$ iid $\\text{Exp}(\\lambda)$. Show $X_{(k+1)} - X_{(k)} \\sim \\text{Exp}((n-k)\\lambda)$.

**Solution:** Using the transformation $D_j = X_{(j)} - X_{(j-1)}$ (spacings, with $X_{(0)} = 0$), the Jacobian is 1 and the joint density of $(D_1, \\ldots, D_n)$ factorizes as:

$$\\prod_{j=1}^n (n - j + 1)\\lambda \\exp(-(n - j + 1)\\lambda D_j)$$

So $D_{k+1} = X_{(k+1)} - X_{(k)} \\sim \\text{Exp}((n-k)\\lambda)$ and the spacings are independent.

---

## HW3 Problem 3

$X_1, \\ldots, X_n$ iid $U(0,1)$. (a) $E[X_{(n)} - X_{(1)}]$. (b) $E[\\text{sample median}]$. (c) Joint PDF of $(X_{(1)}, X_{(n)})$.

**Solution:**

**(a)** $E[X_{(n)}] = n/(n+1)$, $E[X_{(1)}] = 1/(n+1)$. So $E[R] = (n-1)/(n+1)$.

**(b)** Odd $n$: median $= X_{((n+1)/2)}$ has $\\text{Beta}((n+1)/2, (n+1)/2)$ distribution, so $E = 1/2$. Even $n$: median $= (X_{(n/2)} + X_{(n/2+1)})/2$. Since $E[X_{(k)}] = k/(n+1)$:

$$E[\\text{median}] = \\frac{n/2 + (n/2+1)}{2(n+1)} = \\frac{n+1}{2(n+1)} = \\frac{1}{2}$$

**(c)** $f_{X_{(1)},X_{(n)}}(u,v) = n(n-1)(v-u)^{n-2}$ for $0 < u < v < 1$.
`,
    },
    {
      id: 'convergence',
      title: 'Convergence Concepts',
      section: '5.5',
      content: `
## Definition: Convergence in Probability

A sequence $X_1, X_2, \\ldots$ converges **in probability** to $X$ (written $X_n \\xrightarrow{P} X$) if for every $\\epsilon > 0$:

$$\\lim_{n \\to \\infty} P(|X_n - X| \\geq \\epsilon) = 0$$

---

## Definition: Almost Sure Convergence

$X_n \\xrightarrow{a.s.} X$ if:

$$P\\left(\\lim_{n \\to \\infty} X_n = X\\right) = 1$$

Almost sure convergence implies convergence in probability, but not vice versa.

---

## Definition: Convergence in Distribution

$X_n \\xrightarrow{d} X$ if $\\lim_{n \\to \\infty} F_{X_n}(x) = F_X(x)$ at all continuity points of $F_X$.

---

## Hierarchy of Convergence

$$X_n \\xrightarrow{a.s.} X \\implies X_n \\xrightarrow{P} X \\implies X_n \\xrightarrow{d} X$$

---

## Theorem 5.5.2: Weak Law of Large Numbers (WLLN)

If $X_1, X_2, \\ldots$ are iid with $E(X_i) = \\mu$ and $\\text{Var}(X_i) = \\sigma^2 < \\infty$, then:

$$\\bar{X}_n \\xrightarrow{P} \\mu$$

---

## Theorem 5.5.14: Central Limit Theorem (CLT)

If $X_1, X_2, \\ldots$ are iid with $E(X_i) = \\mu$ and $\\text{Var}(X_i) = \\sigma^2 \\in (0,\\infty)$, then:

$$\\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} N(0,1)$$

Equivalently: $\\sqrt{n}(\\bar{X}_n - \\mu) \\xrightarrow{d} N(0, \\sigma^2)$.

---

## Theorem 5.5.4: Continuous Mapping Theorem

If $X_n \\xrightarrow{d} X$ and $g$ is continuous, then $g(X_n) \\xrightarrow{d} g(X)$.

---

## Theorem 5.5.17: Slutsky's Theorem

If $X_n \\xrightarrow{d} X$ and $Y_n \\xrightarrow{P} c$ (a constant), then:

1. $X_n + Y_n \\xrightarrow{d} X + c$
2. $Y_n X_n \\xrightarrow{d} cX$
3. $X_n/Y_n \\xrightarrow{d} X/c$ (if $c \\neq 0$)
`,
      examples: `
## Example: CLT for Bernoulli

Let $X_i \\sim \\text{Bernoulli}(p)$. Then $\\mu = p$, $\\sigma^2 = p(1-p)$, so by the CLT:

$$\\frac{\\bar{X}_n - p}{\\sqrt{p(1-p)/n}} \\xrightarrow{d} N(0,1)$$

This justifies the normal approximation to the binomial.

---

## Example: Delta Method Preview

If $\\sqrt{n}(\\bar{X}_n - \\mu) \\xrightarrow{d} N(0, \\sigma^2)$ and $g$ is differentiable with $g'(\\mu) \\neq 0$, then:

$$\\sqrt{n}(g(\\bar{X}_n) - g(\\mu)) \\xrightarrow{d} N(0, \\sigma^2 [g'(\\mu)]^2)$$
`,
      notes: `
## Instructor Notes (from Workbook Ch. 21–25)

### Hierarchy of Convergence Modes (Strongest to Weakest)
$$\\text{a.s.} \\implies \\text{in probability} \\implies \\text{in distribution}$$
$$L^r \\implies \\text{in probability} \\quad (r > 0)$$

**None of the reverse implications hold in general.**

### Key Exception: Convergence to a Constant
If $X_n \\xrightarrow{d} c$ (a constant), then $X_n \\xrightarrow{P} c$. This is used constantly in the course.

### Slutsky's Theorem (Most Used Result in the Course)
If $X_n \\xrightarrow{d} X$ and $Y_n \\xrightarrow{P} c$, then:
- $X_n + Y_n \\xrightarrow{d} X + c$
- $X_n Y_n \\xrightarrow{d} cX$
- $X_n / Y_n \\xrightarrow{d} X/c$ (if $c \\neq 0$)

**Warning**: You CANNOT replace $Y_n \\xrightarrow{P} c$ with $Y_n \\xrightarrow{d} Y$ unless $X_n$ and $Y_n$ are independent.

### Practical Recipe for Asymptotic Problems
1. Start with CLT: $\\sqrt{n}(\\bar{X}-\\mu) \\xrightarrow{d} N(0, \\sigma^2)$
2. Use Slutsky to replace $\\sigma$ with $S$ (since $S \\xrightarrow{P} \\sigma$)
3. Use Delta Method for functions of $\\bar{X}$: $\\sqrt{n}(g(\\bar{X})-g(\\mu)) \\xrightarrow{d} N(0, [g'(\\mu)]^2 \\sigma^2)$

### From the Workbook: Strong vs Weak LLN
- **WLLN**: $\\bar{X}_n \\xrightarrow{P} \\mu$ — needs only $E|X| < \\infty$
- **SLLN**: $\\bar{X}_n \\xrightarrow{a.s.} \\mu$ — needs only $E|X| < \\infty$ (Kolmogorov)
- The converse also holds for SLLN: if $\\bar{X}_n \\to \\mu$ a.s., then $E|X| < \\infty$

### Consistency Proofs
To show an estimator $\\hat{\\theta}_n$ is consistent ($\\hat{\\theta}_n \\xrightarrow{P} \\theta$):
1. **Direct**: Show $\\text{MSE}(\\hat{\\theta}_n) = \\text{Var}(\\hat{\\theta}_n) + \\text{Bias}^2 \\to 0$
2. **Via SLLN**: Write $\\hat{\\theta}_n$ as an average of iid terms
3. **Via Slutsky/CMT**: Write $\\hat{\\theta}_n = g(\\bar{X}_n)$ for continuous $g$
`,
      homework: `
## HW1 Problem 1

Let $(X_n)$ be a random sequence in $\\mathbb{R}^d$ and $B \\in \\mathcal{B}(\\mathbb{R}^d)$. Show that $\\mathbf{1}_{X_n \\in B} \\xrightarrow{P} 1$ iff $P(X_n \\in B) \\to 1$.

**Solution:** $(\\Rightarrow)$ If $\\mathbf{1}_{X_n \\in B} \\xrightarrow{P} 1$, then for $\\epsilon < 1$, $P(|\\mathbf{1}_{X_n \\in B} - 1| > \\epsilon) \\to 0$. But $|\\mathbf{1}_{X_n \\in B} - 1| > \\epsilon$ iff $X_n \\notin B$, so $P(X_n \\notin B) \\to 0$, i.e., $P(X_n \\in B) \\to 1$.

$(\\Leftarrow)$ If $P(X_n \\in B) \\to 1$, then for any $\\epsilon > 0$, $P(|\\mathbf{1}_{X_n \\in B} - 1| \\geq \\epsilon) \\leq P(X_n \\notin B) = 1 - P(X_n \\in B) \\to 0$.

---

## HW1 Problem 2

Let $(X_n)$ be iid $U(a,b)$ and $M_n = \\min\\{X_1, \\ldots, X_n\\}$. (a) Show $M_n \\xrightarrow{a.s.} a$. (b) Is $M_n \\xrightarrow{L^2} a$?

**Solution:**

**(a)** $P(M_n > a + \\epsilon) = P(X_1 > a + \\epsilon)^n = \\left(\\frac{b - a - \\epsilon}{b - a}\\right)^n \\to 0$ for $\\epsilon < b - a$. Since $\\sum P(M_n > a + \\epsilon) < \\infty$ (geometric series), by Borel--Cantelli, $P(M_n \\leq a + \\epsilon \\text{ for all large } n) = 1$. Also $M_n \\geq a$ always. So $M_n \\xrightarrow{a.s.} a$.

**(b)** The PDF of $M_n$ is $f_{M_n}(x) = \\frac{n(b - x)^{n-1}}{(b - a)^n}$ for $a < x < b$. Then:

$$E[(M_n - a)^2] = \\frac{n}{(b-a)^n} \\int_a^b (x - a)^2 (b - x)^{n-1} \\, dx$$

Using the substitution $u = b - x$:

$$= \\frac{n}{(b-a)^n} \\int_0^{b-a} (b - a - u)^2 u^{n-1} \\, du = \\frac{2(b-a)^2}{(n+1)(n+2)} \\to 0$$

Yes, $M_n \\xrightarrow{L^2} a$.

---

## HW1 Problem 3

$X_n = 0$ w.p. $1 - 1/\\sqrt{n}$, $X_n = n$ w.p. $1/\\sqrt{n}$. (a) $X_n \\xrightarrow{P} 0$? (b) $X_n \\xrightarrow{L^1}$?

**Solution:**

**(a)** $P(|X_n| > \\epsilon) = P(X_n = n) = 1/\\sqrt{n} \\to 0$. Yes, $X_n \\xrightarrow{P} 0$. Independence is not needed --- convergence in probability is a property of marginals.

**(b)** $E|X_n| = n \\cdot (1/\\sqrt{n}) = \\sqrt{n} \\to \\infty$. No, $X_n$ does not converge in $L^1$.

---

## HW1 Problem 4

$\\sqrt{n}(\\bar{X}_n - \\mu)/\\sigma \\xrightarrow{d} N(0,1)$. (1) Show $\\bar{X}_n \\xrightarrow{P} \\mu$. (2) If $\\hat{\\sigma}_n^2 \\xrightarrow{P} \\sigma^2 > 0$, show $\\sqrt{n}(\\bar{X}_n - \\mu)/\\hat{\\sigma}_n \\xrightarrow{d} N(0,1)$.

**Solution:**

**(1)** $\\sqrt{n}(\\bar{X}_n - \\mu)/\\sigma \\xrightarrow{d} N(0,1)$, so $(\\bar{X}_n - \\mu) = (1/\\sqrt{n}) \\cdot \\sigma \\cdot Z_n$ where $Z_n \\xrightarrow{d} N(0,1)$. Since $1/\\sqrt{n} \\to 0$ and $Z_n$ is bounded in probability, by Slutsky: $(1/\\sqrt{n}) \\cdot Z_n \\xrightarrow{P} 0$, so $\\bar{X}_n \\xrightarrow{P} \\mu$.

**(2)** Write $\\sqrt{n}(\\bar{X}_n - \\mu)/\\hat{\\sigma}_n = [\\sqrt{n}(\\bar{X}_n - \\mu)/\\sigma] \\cdot (\\sigma/\\hat{\\sigma}_n)$. Since $\\hat{\\sigma}_n^2 \\xrightarrow{P} \\sigma^2$, by the continuous mapping theorem $\\hat{\\sigma}_n \\xrightarrow{P} \\sigma$, so $\\sigma/\\hat{\\sigma}_n \\xrightarrow{P} 1$. By Slutsky's theorem: $Z_n \\cdot (\\sigma/\\hat{\\sigma}_n) \\xrightarrow{d} N(0,1) \\cdot 1 = N(0,1)$.

---

## HW1 Problem 5

If $X_n \\xrightarrow{a.s.} X$ and $Y_n \\xrightarrow{a.s.} Y$, show $X_n + aY_n \\xrightarrow{a.s.} X + aY$ and $X_n Y_n \\xrightarrow{a.s.} XY$.

**Solution:** Let $A = \\{\\omega : X_n(\\omega) \\to X(\\omega)\\}$, $B = \\{\\omega : Y_n(\\omega) \\to Y(\\omega)\\}$. Then $P(A) = P(B) = 1$, so $P(A \\cap B) = 1$. On $A \\cap B$, $X_n(\\omega) + aY_n(\\omega) \\to X(\\omega) + aY(\\omega)$ by the algebra of limits for real sequences. So $X_n + aY_n \\xrightarrow{a.s.} X + aY$. Similarly, on $A \\cap B$, $X_n(\\omega)Y_n(\\omega) \\to X(\\omega)Y(\\omega)$ since the product of convergent sequences converges.

---

## HW1 Problem 6

$X_n$ uniform on $\\{1/n, 2/n, \\ldots, 1\\}$. (a) Show $X_n \\xrightarrow{d} U(0,1)$. (b) Is $P(X_n \\in \\mathbb{Q}) \\to P(U \\in \\mathbb{Q})$?

**Solution:**

**(a)** CDF of $X_n$: $F_n(x) = \\lfloor nx \\rfloor / n$ for $x \\in [0,1]$. For $0 < x < 1$, $F_n(x) = \\lfloor nx \\rfloor / n \\to x = F_U(x)$. Since $F_U$ is continuous everywhere, $X_n \\xrightarrow{d} U(0,1)$.

**(b)** $P(X_n \\in \\mathbb{Q}) = 1$ for all $n$ (since $X_n$ always takes rational values). But $P(U \\in \\mathbb{Q}) = 0$. So $P(X_n \\in \\mathbb{Q}) = 1 \\not\\to 0 = P(U \\in \\mathbb{Q})$. Convergence in distribution does NOT preserve probabilities of non-continuity sets.
`,
      interactive: 'CLTSimulator',
    },
  ],
};
