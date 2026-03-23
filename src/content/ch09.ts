import type { Chapter } from '@/types';

export const ch09: Chapter = {
  id: 'ch09',
  number: 9,
  title: 'Interval Estimation',
  description: 'Confidence intervals, pivotal quantities, inverting tests, Bayesian intervals, and optimality.',
  topics: [
    {
      id: 'confidence-intervals',
      title: 'Confidence Intervals',
      section: '9.1',
      content: `
## Definition: Confidence Interval

A $100(1-\\alpha)\\%$ **confidence interval** for $\\theta$ is a random interval $[L(\\mathbf{X}), U(\\mathbf{X})]$ such that:

$$P_\\theta(L(\\mathbf{X}) \\leq \\theta \\leq U(\\mathbf{X})) \\geq 1 - \\alpha \\quad \\text{for all } \\theta$$

---

## Important Interpretation

The confidence level refers to the **procedure**, not a single interval:

- **Correct**: "If we repeated this procedure many times, $95\\%$ of the resulting intervals would contain the true $\\theta$."
- **Incorrect**: "There is a $95\\%$ probability that $\\theta$ is in this interval." (The parameter is fixed; the interval is random.)

---

## Definition: Confidence Region

More generally, a $100(1-\\alpha)\\%$ **confidence region** is a set $C(\\mathbf{X}) \\subseteq \\Theta$ such that $P_\\theta(\\theta \\in C(\\mathbf{X})) \\geq 1-\\alpha$ for all $\\theta$.
`,
      examples: `
## Example: CI for Normal Mean ($\\sigma$ Known)

$X_1, \\ldots, X_n \\sim N(\\mu, \\sigma^2)$ with $\\sigma^2$ known.

$$P\\left(-z_{\\alpha/2} \\leq \\frac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}} \\leq z_{\\alpha/2}\\right) = 1-\\alpha$$

gives the CI: $\\bar{X} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$

---

## Example: CI for Normal Mean ($\\sigma$ Unknown)

Using $\\frac{\\bar{X}-\\mu}{S/\\sqrt{n}} \\sim t_{n-1}$:

$$\\bar{X} \\pm t_{n-1,\\alpha/2}\\frac{S}{\\sqrt{n}}$$
`,
      notes: `
## Instructor Notes

### Confidence Sets vs Hypothesis Tests (Duality)
- **Hypothesis testing**: given values of $\\theta$ (in $\\Theta_0$), find range of data consistent with them
- **Confidence sets**: given the data, find values of $\\theta$ consistent with the data

A $1-\\alpha$ CI for $\\theta$ is $C(X) = \\{\\theta: \\text{test of } H_0:\\theta=\\theta_0 \\text{ does not reject at level } \\alpha\\}$.

### Coverage and Confidence Coefficient
- **Coverage** of $C(X)$ at $\\theta$: $P_\\theta(\\theta \\in C(X))$
- **Confidence coefficient**: $\\inf_\\theta P_\\theta(\\theta \\in C(X))$
- A $1-\\alpha$ CI has confidence coefficient $\\geq 1-\\alpha$

### From Lecture: Normal Mean CI
$X_1, \\ldots, X_n \\sim N(\\mu, \\sigma^2)$, $\\sigma$ known:
$$\\left[\\bar{X} - z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}},\\ \\bar{X} + z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}\\right]$$
has exact coverage $1-\\alpha$ for all $\\mu$.

### Warning: CI for $\\sigma^2$ Is Not Robust
The standard $\\chi^2$-based CI for $\\sigma^2$ has the **wrong asymptotic coverage** for non-Gaussian data (see HW6 Problem 6 and workbook Example 32.5).
`,
      homework: `
## HW6 Problem 4: CI for Normal Mean by Inverting the CDF

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} N(\\mu, \\sigma^2)$, $\\sigma$ known. Derive the $(1-\\alpha)$ CI for $\\mu$ by inverting the CDF of $\\bar{X}$.

**Solution:**

$\\bar{X} \\sim N(\\mu, \\sigma^2/n)$. The CDF: $P(\\bar{X} \\leq x) = \\Phi\\!\\left(\\frac{x - \\mu}{\\sigma/\\sqrt{n}}\\right)$.

We seek $L, U$ such that $P(L \\leq \\mu \\leq U) = 1 - \\alpha$. Since $\\frac{\\bar{X} - \\mu}{\\sigma/\\sqrt{n}} \\sim N(0,1)$:

$$P\\!\\left(-z_{\\alpha/2} \\leq \\frac{\\bar{X} - \\mu}{\\sigma/\\sqrt{n}} \\leq z_{\\alpha/2}\\right) = 1 - \\alpha$$

Inverting for $\\mu$:

$$\\mu \\in \\left[\\bar{X} - z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}},\\; \\bar{X} + z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}\\right]$$

---

## HW6 Problem 6: CI for Normal Variance Under Contamination

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} N(0, \\sigma^2)$. Standard CI: $I_\\alpha = \\left(\\frac{(n-1)S^2}{\\chi^2_{n-1}(\\alpha/2)},\\; \\frac{(n-1)S^2}{\\chi^2_{n-1}(1-\\alpha/2)}\\right)$.

For $n=20$, $\\sigma=1$, $\\alpha=0.05$: simulate coverage when $X_k \\sim 0.95\\,N(0,1) + 0.05\\,t_3$.

**Solution:**

Under the mixture distribution, $(n-1)S^2/\\sigma^2$ is **no longer** $\\chi^2_{n-1}$. The heavier tails of the $t_3$ component inflate $S^2$, so the actual coverage deviates from the nominal $95\\%$.

By asymptotic theory (workbook Example 32.5), the asymptotic coverage is:

$$\\Phi\\!\\left(z_{\\alpha/2}\\sqrt{\\frac{2}{\\gamma_2 + 2}}\\right) - \\Phi\\!\\left(-z_{\\alpha/2}\\sqrt{\\frac{2}{\\gamma_2 + 2}}\\right)$$

where $\\gamma_2$ is the excess kurtosis. For the mixture $0.95\\,N(0,1) + 0.05\\,t_3$, the kurtosis exceeds $0$ (heavier tails than normal), so the asymptotic coverage is **less than** $95\\%$.
`,
      interactive: 'CISimulator',
    },
    {
      id: 'pivotal-quantities',
      title: 'Pivotal Quantities',
      section: '9.2.1',
      content: `
## Definition: Pivotal Quantity

A random variable $Q(\\mathbf{X}, \\theta)$ is a **pivotal quantity** if its distribution does not depend on $\\theta$ or any other unknown parameters.

---

## Method for Constructing CIs from Pivots

1. Find a pivotal quantity $Q(\\mathbf{X}, \\theta)$
2. Find constants $a, b$ such that $P(a \\leq Q \\leq b) = 1-\\alpha$
3. Invert: solve $a \\leq Q(\\mathbf{x}, \\theta) \\leq b$ for $\\theta$

---

## Common Pivots

| Setting | Pivotal Quantity | Distribution |
|---------|-----------------|-------------|
| $N(\\mu, \\sigma^2)$, $\\sigma$ known | $\\frac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}}$ | $N(0,1)$ |
| $N(\\mu, \\sigma^2)$, $\\sigma$ unknown | $\\frac{\\bar{X}-\\mu}{S/\\sqrt{n}}$ | $t_{n-1}$ |
| $N(\\mu, \\sigma^2)$ | $\\frac{(n-1)S^2}{\\sigma^2}$ | $\\chi^2_{n-1}$ |
| $\\text{Exp}(\\beta)$ | $\\frac{2\\sum X_i}{\\beta}$ | $\\chi^2_{2n}$ |
| $\\text{Uniform}(0,\\theta)$ | $X_{(n)}/\\theta$ | $\\text{Beta}(n,1)$ |
`,
      examples: `
## Example: CI for Normal Variance

Pivot: $Q = (n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$.

$$P\\left(\\chi^2_{1-\\alpha/2} \\leq \\frac{(n-1)S^2}{\\sigma^2} \\leq \\chi^2_{\\alpha/2}\\right) = 1-\\alpha$$

Inverting: $\\left[\\frac{(n-1)S^2}{\\chi^2_{\\alpha/2}}, \\frac{(n-1)S^2}{\\chi^2_{1-\\alpha/2}}\\right]$

---

## Example: CI for Uniform Upper Bound

$X_1, \\ldots, X_n \\sim \\text{Uniform}(0, \\theta)$. Pivot: $X_{(n)}/\\theta \\sim \\text{Beta}(n,1)$.

Since $P(X_{(n)}/\\theta \\leq t) = t^n$:

$$P(\\alpha^{1/n} \\leq X_{(n)}/\\theta \\leq 1) = 1-\\alpha$$

CI: $[X_{(n)}, X_{(n)}/\\alpha^{1/n}]$.
`,
      notes: `
## Instructor Notes

### What Is a Pivot?
A pivot $Q(X, \\theta)$ is a function of data and parameter whose distribution does **not** depend on $\\theta$.

### Examples
- $Z = (\\bar{X} - \\mu)/(\\sigma/\\sqrt{n}) \\sim N(0,1)$ when $\\sigma$ known
- $T = (\\bar{X} - \\mu)/(S/\\sqrt{n}) \\sim t_{n-1}$ when $\\sigma$ unknown
- $(n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$ for normal data

### Recipe
1. Find a pivot $Q(X,\\theta)$ with known distribution
2. Find $a, b$ such that $P(a \\leq Q \\leq b) = 1-\\alpha$
3. Invert to get $\\theta \\in C(X)$

### From Lecture: Non-Unique CIs
Many different CIs can have the same coverage. For $U(0,\\theta)$: both $[X_{(n)}, X_{(n)}/\\alpha^{1/n}]$ and $[X_{(n)}+c, X_{(n)}+d]$ are valid CIs with different widths and properties.
`,
      homework: `
## HW6 Problem 7: CI for Uniform Parameter via Order Statistic

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} U(0, \\theta)$. Consider the interval $R(\\mathbf{X}) = [X_{(n)} + c,\\; X_{(n)} + d]$ with $0 \\leq c < d$. Find the coverage and confidence coefficient.

**Solution:**

Coverage:

$$\\text{Cov}(\\theta) = P(X_{(n)} + c \\leq \\theta \\leq X_{(n)} + d) = P(\\theta - d \\leq X_{(n)} \\leq \\theta - c)$$

The CDF of $X_{(n)}$ is $F_{X_{(n)}}(x) = (x/\\theta)^n$ for $0 < x < \\theta$. Provided $\\theta - d > 0$ and $\\theta - c < \\theta$:

$$\\text{Cov}(\\theta) = \\left(\\frac{\\theta - c}{\\theta}\\right)^n - \\left(\\frac{\\theta - d}{\\theta}\\right)^n = \\left(1 - \\frac{c}{\\theta}\\right)^n - \\left(1 - \\frac{d}{\\theta}\\right)^n$$

This **depends on** $\\theta$, so the confidence coefficient is:

$$\\inf_\\theta \\left[\\left(1 - \\frac{c}{\\theta}\\right)^n - \\left(1 - \\frac{d}{\\theta}\\right)^n\\right]$$

As $\\theta \\to \\infty$, both terms $\\to 1$ and coverage $\\to 0$. For $\\theta$ close to $d$, coverage is also small. The confidence coefficient depends on the specific choice of $c$ and $d$.
`,
    },
    {
      id: 'inverting-tests',
      title: 'Inverting Test Statistics',
      section: '9.2.2',
      content: `
## Theorem 9.2.2: Duality Between CIs and Tests

There is a one-to-one correspondence between confidence regions and hypothesis tests:

**Test → CI**: For each $\\theta_0$, let $A(\\theta_0)$ be the acceptance region of a level-$\\alpha$ test of $H_0: \\theta = \\theta_0$. Then:

$$C(\\mathbf{x}) = \\{\\theta_0 : \\mathbf{x} \\in A(\\theta_0)\\}$$

is a $1-\\alpha$ confidence region.

**CI → Test**: The set of $\\theta_0$ values NOT in the confidence region gives the rejection region for testing $H_0: \\theta = \\theta_0$.

---

## Key Insight

This duality means:
- Every CI can be obtained by inverting a family of tests
- Every test can be obtained from a CI
- If you have a UMP test, inverting it gives the "best" CI (uniformly most accurate)
`,
      examples: `
## Example: Inverting the Z-Test

The $z$-test of $H_0: \\mu = \\mu_0$ rejects when $|\\bar{X} - \\mu_0| > z_{\\alpha/2}\\sigma/\\sqrt{n}$.

Inverting: accept $\\mu_0$ when $|\\bar{X} - \\mu_0| \\leq z_{\\alpha/2}\\sigma/\\sqrt{n}$, i.e., $\\mu_0 \\in [\\bar{X} - z_{\\alpha/2}\\sigma/\\sqrt{n}, \\bar{X} + z_{\\alpha/2}\\sigma/\\sqrt{n}]$.

This is exactly the standard CI for the normal mean.

---

## Example: Inverting the LRT

For testing $H_0: \\theta = \\theta_0$ vs $H_1: \\theta \\neq \\theta_0$, the LRT acceptance region is $\\{\\mathbf{x} : \\lambda(\\mathbf{x}) > c\\}$.

The inverted CI is $C(\\mathbf{x}) = \\{\\theta_0 : \\lambda_{\\theta_0}(\\mathbf{x}) > c\\}$.
`,
      notes: '',
      homework: '',
    },
    {
      id: 'bayesian-intervals',
      title: 'Bayesian Intervals',
      section: '9.3',
      content: `
## Definition: Credible Interval

A $100(1-\\alpha)\\%$ **credible interval** (or Bayesian interval) is an interval $[a, b]$ such that:

$$P(\\theta \\in [a, b] | \\mathbf{x}) = \\int_a^b \\pi(\\theta|\\mathbf{x})\\,d\\theta = 1-\\alpha$$

Unlike frequentist CIs, this directly gives the posterior probability that $\\theta$ is in the interval.

---

## Definition: Highest Posterior Density (HPD) Region

The HPD region is the smallest region $C$ such that $P(\\theta \\in C | \\mathbf{x}) = 1-\\alpha$:

$$C = \\{\\theta : \\pi(\\theta|\\mathbf{x}) \\geq k\\}$$

where $k$ is chosen so that $P(\\theta \\in C | \\mathbf{x}) = 1-\\alpha$.

The HPD has the property that every point inside the region has higher posterior density than any point outside.

---

## Comparison: Frequentist vs Bayesian

| Frequentist CI | Bayesian Credible Interval |
|---------------|--------------------------|
| $\\theta$ is fixed, interval is random | $\\theta$ is random, interval is fixed (given data) |
| Coverage probability over repeated sampling | Posterior probability given this data |
| Does not require a prior | Requires a prior distribution |
| "95% of intervals contain $\\theta$" | "$\\theta$ is in the interval with 95% probability" |
`,
      examples: `
## Example: Bayesian CI for Normal Mean

Prior: $\\mu \\sim N(\\mu_0, \\tau^2)$. Data: $X_1, \\ldots, X_n \\sim N(\\mu, \\sigma^2)$.

Posterior: $\\mu | \\mathbf{x} \\sim N(\\tilde{\\mu}, \\tilde{\\sigma}^2)$ where:

$$\\tilde{\\mu} = \\frac{(1/\\tau^2)\\mu_0 + (n/\\sigma^2)\\bar{x}}{1/\\tau^2 + n/\\sigma^2}, \\quad \\tilde{\\sigma}^2 = \\frac{1}{1/\\tau^2 + n/\\sigma^2}$$

The $95\\%$ HPD interval is: $\\tilde{\\mu} \\pm 1.96\\tilde{\\sigma}$.

As $\\tau^2 \\to \\infty$ (vague prior), this converges to the frequentist CI.

---

## Example: Beta-Binomial Credible Interval

Prior: $p \\sim \\text{Beta}(1,1) = \\text{Uniform}(0,1)$. Observe $x = 7$ successes in $n = 20$.

Posterior: $p | x \\sim \\text{Beta}(8, 14)$.

The $95\\%$ HPD interval can be computed numerically from the Beta posterior.
`,
      notes: `
## Instructor Notes

### Bayesian Credible Sets
A **credible set** $C$ has $P(\\theta \\in C | X) = 1-\\alpha$ (posterior probability).

This is conceptually different from a frequentist CI:
- Frequentist: "95% of intervals computed this way contain $\\theta$"
- Bayesian: "Given the data, $\\theta$ is in $C$ with 95% probability"

### Highest Posterior Density (HPD)
The HPD region is the smallest credible set: $C = \\{\\theta: \\pi(\\theta|x) \\geq c\\}$.

### From Lecture: Bayesian Ellipsoids
For $d|m \\sim N_n(Fm, \\Sigma_d)$ with prior $m \\sim N_p(0, \\Sigma_m)$:
$$S_\\alpha = \\{m: (m-\\mu_{m|d})^T \\Sigma_{m|d}^{-1}(m-\\mu_{m|d}) \\leq \\chi^2_p(1-\\alpha)\\}$$

The shape is an ellipsoid determined by the posterior covariance's eigenvectors.

### Frequentist Coverage of Bayesian Intervals
A Bayesian interval may or may not have correct frequentist coverage. It depends on the prior and model. Under some conditions (Bernstein-von Mises), Bayesian and frequentist intervals agree asymptotically.
`,
      homework: `
## HW6 Problem 5: Bayesian Credible Ellipsoid

Bayesian framework: $\\mathbf{d} | \\mathbf{m} \\sim N_n(F\\mathbf{m}, \\Sigma_d)$, prior $\\mathbf{m} \\sim N_p(\\mathbf{0}, \\Sigma_m)$.

Posterior: $\\mathbf{m} | \\mathbf{d} \\sim N_p(\\mu_{m|d}, \\Sigma_{m|d})$.

**Solution:**

**(i)** Define the quadratic form:

$$Q(\\mathbf{m}; \\mathbf{d}) = (\\mathbf{m} - \\mu_{m|d})^T \\Sigma_{m|d}^{-1} (\\mathbf{m} - \\mu_{m|d})$$

Conditional on $\\mathbf{d}$, $Q(\\mathbf{m}; \\mathbf{d}) \\sim \\chi^2_p$. Setting $\\gamma_\\alpha = \\chi^2_p(1-\\alpha)$ gives:

$$P(Q \\leq \\gamma_\\alpha | \\mathbf{d}) = 1 - \\alpha$$

This defines an ellipsoidal $(1-\\alpha)$ credible region centered at $\\mu_{m|d}$.

**(ii)** Consider $\\mathbf{m}_v = \\mu_{m|d} + \\delta \\mathbf{v}$ for unit vector $\\mathbf{v}$. Then:

$$Q(\\mathbf{m}_v; \\mathbf{d}) = \\delta^2 \\mathbf{v}^T \\Sigma_{m|d}^{-1} \\mathbf{v} \\leq \\gamma_\\alpha \\iff |\\delta| \\leq \\sqrt{\\frac{\\gamma_\\alpha}{\\mathbf{v}^T \\Sigma_{m|d}^{-1} \\mathbf{v}}}$$

If $\\mathbf{v}$ is an eigenvector of $\\Sigma_{m|d}^{-1}$ with eigenvalue $\\lambda_k$, the range simplifies to $|\\delta| \\leq \\sqrt{\\gamma_\\alpha / \\lambda_k}$.
`,
    },
  ],
};
