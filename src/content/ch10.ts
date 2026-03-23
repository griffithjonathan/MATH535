import type { Chapter } from '@/types';

export const ch10: Chapter = {
  id: 'ch10',
  number: 10,
  title: 'Asymptotic Evaluations',
  description: 'Consistency, asymptotic normality, the delta method, asymptotic efficiency, and large-sample tests.',
  topics: [
    {
      id: 'consistency',
      title: 'Consistency of Estimators',
      section: '10.1.1',
      content: `
## Definition: Consistent Estimator

A sequence of estimators $W_n = W_n(X_1, \\ldots, X_n)$ is **consistent** for $\\theta$ if $W_n \\xrightarrow{P} \\theta$ for every $\\theta$.

---

## Theorem 10.1.3: Sufficient Conditions for Consistency

$W_n$ is consistent for $\\theta$ if:
1. $\\lim_{n \\to \\infty} \\text{Bias}_\\theta(W_n) = 0$, and
2. $\\lim_{n \\to \\infty} \\text{Var}_\\theta(W_n) = 0$

(This follows from $\\text{MSE} = \\text{Var} + \\text{Bias}^2 \\to 0$ plus Chebyshev.)

---

## Consistency of MLEs

Under regularity conditions, MLEs are consistent. This is one of the strongest arguments for using MLE — regardless of the true parameter, the estimator converges to it.

---

## Theorem: Continuous Mapping and Consistency

If $W_n \\xrightarrow{P} \\theta$ and $g$ is continuous, then $g(W_n) \\xrightarrow{P} g(\\theta)$.
`,
      examples: `
## Example: Sample Mean is Consistent

$\\bar{X}_n$ is consistent for $\\mu$ since $\\text{Bias} = 0$ and $\\text{Var}(\\bar{X}_n) = \\sigma^2/n \\to 0$.

---

## Example: $S^2$ is Consistent

$S^2$ is unbiased and $\\text{Var}(S^2) = \\frac{2\\sigma^4}{n-1} \\to 0$ (for normal data). So $S^2$ is consistent for $\\sigma^2$.

---

## Example: Biased but Consistent

The MLE $\\hat{\\sigma}^2 = \\frac{1}{n}\\sum(X_i - \\bar{X})^2$ has bias $-\\sigma^2/n \\to 0$ and variance $\\to 0$. So it is biased but consistent.
`,
      notes: `
## Instructor Notes

### MLE Consistency
Under regularity conditions, the MLE is consistent: $\\hat{\\theta}_{ML} \\xrightarrow{P} \\theta$.

But consistency can fail:
- **Neyman-Scott problem** (HW4 #6): Too many parameters growing with $n$
- Irregular families where the support depends on $\\theta$

### From the Workbook: Strong Consistency of $S^2$
$S_n^2 \\xrightarrow{a.s.} \\sigma^2$ uses only Slutsky + SLLN:
$$\\sigma_n^2 = \\frac{1}{n}\\sum X_k^2 - \\bar{X}_n^2 \\xrightarrow{a.s.} E[X^2] - \\mu^2 = \\sigma^2$$
No fourth-moment assumption needed!

### Asymptotic Efficiency
The MLE achieves the Cramér-Rao bound asymptotically:
$$\\sqrt{n}(\\hat{\\theta}_{ML} - \\theta) \\xrightarrow{d} N(0, 1/I(\\theta))$$
`,
      homework: '',
    },
    {
      id: 'asymptotic-normality',
      title: 'Asymptotic Distribution of MLEs',
      section: '10.1.2',
      content: `
## Theorem 10.1.12: Asymptotic Normality of MLEs

Under regularity conditions, if $\\hat{\\theta}_n$ is the MLE and $\\theta_0$ is the true value:

$$\\sqrt{n}(\\hat{\\theta}_n - \\theta_0) \\xrightarrow{d} N\\left(0, \\frac{1}{I(\\theta_0)}\\right)$$

Equivalently: $\\hat{\\theta}_n \\approx N\\left(\\theta_0, \\frac{1}{nI(\\theta_0)}\\right)$ for large $n$.

---

## Regularity Conditions (Informal)

1. The parameter space $\\Theta$ is an open set
2. The support of $f(x|\\theta)$ does not depend on $\\theta$
3. $f(x|\\theta)$ is three times differentiable in $\\theta$
4. The Fisher information $I(\\theta) > 0$ exists and is continuous

---

## Practical Use

For large $n$, approximate CIs and tests for any model:

$$\\hat{\\theta} \\pm z_{\\alpha/2}\\sqrt{\\frac{1}{nI(\\hat{\\theta})}}$$

or equivalently using the observed Fisher information $\\hat{I} = -\\frac{1}{n}\\ell''(\\hat{\\theta})$.
`,
      examples: `
## Example: Asymptotic CI for Bernoulli $p$

MLE: $\\hat{p} = \\bar{X}$. Fisher info: $I(p) = 1/(p(1-p))$.

$$\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$$

This is the Wald CI for a proportion.

---

## Example: Asymptotic CI for Poisson $\\lambda$

MLE: $\\hat{\\lambda} = \\bar{X}$. Fisher info: $I(\\lambda) = 1/\\lambda$.

$$\\hat{\\lambda} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{\\lambda}}{n}}$$
`,
      notes: '',
      homework: '',
    },
    {
      id: 'delta-method',
      title: 'The Delta Method',
      section: '10.1.3',
      content: `
## Theorem 10.1.14: The Delta Method (First Order)

If $\\sqrt{n}(Y_n - \\theta) \\xrightarrow{d} N(0, \\sigma^2)$ and $g$ is differentiable with $g'(\\theta) \\neq 0$, then:

$$\\sqrt{n}(g(Y_n) - g(\\theta)) \\xrightarrow{d} N(0, \\sigma^2[g'(\\theta)]^2)$$

---

## Intuition

The delta method is a "distributional Taylor expansion." Since $g(Y_n) \\approx g(\\theta) + g'(\\theta)(Y_n - \\theta)$:

$$\\sqrt{n}(g(Y_n) - g(\\theta)) \\approx g'(\\theta) \\cdot \\sqrt{n}(Y_n - \\theta)$$

---

## Theorem: Second-Order Delta Method

If $g'(\\theta) = 0$ but $g''(\\theta) \\neq 0$, then:

$$n(g(Y_n) - g(\\theta)) \\xrightarrow{d} \\frac{\\sigma^2 g''(\\theta)}{2}\\chi^2_1$$

---

## Multivariate Delta Method

If $\\sqrt{n}(\\mathbf{Y}_n - \\boldsymbol{\\theta}) \\xrightarrow{d} N(\\mathbf{0}, \\boldsymbol{\\Sigma})$, then:

$$\\sqrt{n}(g(\\mathbf{Y}_n) - g(\\boldsymbol{\\theta})) \\xrightarrow{d} N(0, (\\nabla g)^T \\boldsymbol{\\Sigma} (\\nabla g))$$
`,
      examples: `
## Example: Variance-Stabilizing Transformation

For $\\hat{p} = \\bar{X}$ from $\\text{Bernoulli}(p)$: $\\sqrt{n}(\\hat{p} - p) \\xrightarrow{d} N(0, p(1-p))$.

Apply $g(p) = \\arcsin(\\sqrt{p})$. Then $g'(p) = \\frac{1}{2\\sqrt{p(1-p)}}$, so:

$$\\sqrt{n}(g(\\hat{p}) - g(p)) \\xrightarrow{d} N\\left(0, p(1-p) \\cdot \\frac{1}{4p(1-p)}\\right) = N(0, 1/4)$$

The variance no longer depends on $p$! This is the variance-stabilizing transformation.

---

## Example: Log of Sample Mean

For $X_i \\sim \\text{Exp}(\\beta)$, $\\sqrt{n}(\\bar{X} - \\beta) \\xrightarrow{d} N(0, \\beta^2)$.

Apply $g(x) = \\log(x)$, $g'(x) = 1/x$:

$$\\sqrt{n}(\\log\\bar{X} - \\log\\beta) \\xrightarrow{d} N(0, \\beta^2/\\beta^2) = N(0, 1)$$

So $\\log\\bar{X} \\pm z_{\\alpha/2}/\\sqrt{n}$ is an asymptotic CI for $\\log\\beta$.
`,
      notes: `
## Instructor Notes (from Workbook Ch. 32)

### Cramér's Delta Method
If $\\sqrt{n}(\\bar{X}_n - \\mu) \\xrightarrow{d} N(0, \\Sigma)$ and $f$ is differentiable at $\\mu$:
$$\\sqrt{n}(f(\\bar{X}_n) - f(\\mu)) \\xrightarrow{d} N(0, Df(\\mu)\\Sigma Df(\\mu)^T)$$

**Scalar version**: $\\sqrt{n}(g(\\bar{X})-g(\\mu)) \\xrightarrow{d} N(0, [g'(\\mu)]^2 \\sigma^2)$

### Second-Order Delta Method
When $g'(\\mu) = 0$, the first-order method gives a degenerate limit. Use:
$$n(g(\\bar{X}_n) - g(\\mu)) \\xrightarrow{d} \\frac{g''(\\mu)}{2} Z^2$$
where $Z \\sim N(0, \\sigma^2)$. The limit is **not Gaussian** — it's a scaled $\\chi^2_1$.

### Key Applications from the Course
1. **Odds ratio**: $g(p) = p/(1-p)$, $g'(p) = 1/(1-p)^2$
2. **Coefficient of variation**: $g(\\mu, \\sigma^2) = \\sqrt{\\sigma^2}/\\mu$ — need multivariate delta method
3. **Variance stabilizing**: choose $g$ so that asymptotic variance is constant in $\\theta$

### From Lecture: Joint Distribution of $\\bar{X}$ and $S^2$
$$\\sqrt{n}\\begin{pmatrix} \\bar{X} - \\mu \\\\ S^2 - \\sigma^2 \\end{pmatrix} \\xrightarrow{d} N_2\\left(0, \\begin{pmatrix} \\sigma^2 & \\mu_3' \\\\ \\mu_3' & \\mu_4' - \\sigma^4 \\end{pmatrix}\\right)$$

They are asymptotically uncorrelated iff $\\mu_3' = 0$ (symmetric distribution).
`,
      homework: `
## HW2 Problem 1: Consistency and Delta Method for $e^{2\\hat{\\sigma}^2}$

$(X_n)$ iid with $E(X^4) < \\infty$. Let $\\hat{\\sigma}^2_n = \\frac{1}{n}\\sum(X_j - \\bar{X}_n)^2$ and $S^2_n(m) = \\frac{1}{n-m}\\sum(X_j - \\bar{X}_n)^2$.

**Solution:**

**(a)** $S^2_n(m) - \\hat{\\sigma}^2_n = \\hat{\\sigma}^2_n\\!\\left(\\frac{n}{n-m} - 1\\right) = \\hat{\\sigma}^2_n \\cdot \\frac{m}{n-m} \\xrightarrow{P} 0$ since $\\hat{\\sigma}^2_n \\xrightarrow{P} \\sigma^2$ and $m/(n-m) \\to 0$.

**(b)** Let $Y_n = e^{2\\hat{\\sigma}^2_n}$. By the continuous mapping theorem and $\\hat{\\sigma}^2_n \\xrightarrow{P} \\sigma^2$: $Y_n \\xrightarrow{P} e^{2\\sigma^2}$.

**(c)** By the CLT, $\\sqrt{n}(\\hat{\\sigma}^2_n - \\sigma^2) \\xrightarrow{d} N(0, \\mu_4' - \\sigma^4)$ where $\\mu_4' = E(X - \\mu)^4$.

Apply the delta method with $g(x) = e^{2x}$, $g'(x) = 2e^{2x}$:

$$\\sqrt{n}(Y_n - e^{2\\sigma^2}) \\xrightarrow{d} N\\!\\left(0,\\; 4e^{4\\sigma^2}(\\mu_4' - \\sigma^4)\\right)$$

---

## HW2 Problem 2: Asymptotic Distribution of the Coefficient of Variation

$(X_n)$ iid with finite 4th moment, $\\mu \\neq 0$. Find the asymptotic distribution of $\\hat{\\sigma}_n / \\bar{X}_n$.

**Solution:**

From joint asymptotic normality (workbook Example 32.3):

$$\\sqrt{n}\\begin{pmatrix} \\bar{X}_n - \\mu \\\\\\\\ \\hat{\\sigma}^2_n - \\sigma^2 \\end{pmatrix} \\xrightarrow{d} N_2(\\mathbf{0}, \\Sigma)$$

where $\\Sigma_{11} = \\sigma^2$, $\\Sigma_{12} = \\mu_3'$, $\\Sigma_{22} = \\mu_4' - \\sigma^4$.

Apply the multivariate delta method with $g(x, y) = \\sqrt{y}/x$:

$$Dg(\\mu, \\sigma^2) = \\left(-\\frac{\\sigma}{\\mu^2},\\; \\frac{1}{2\\sigma}\\right)$$

Asymptotic variance:

$$Dg\\,\\Sigma\\,Dg^T = \\frac{\\sigma^2}{\\mu^4} \\cdot \\sigma^2 - \\frac{\\mu_3'}{\\mu^2} + \\frac{1}{4\\sigma^2}(\\mu_4' - \\sigma^4)$$

So $\\sqrt{n}\\!\\left(\\frac{\\hat{\\sigma}_n}{\\bar{X}_n} - \\frac{\\sigma}{\\mu}\\right) \\xrightarrow{d} N(0,\\; Dg\\,\\Sigma\\,Dg^T)$.

---

## HW2 Problem 3: Delta Method for $\\hat{p}(1-\\hat{p})$

$(X_n)$ iid $\\text{Bernoulli}(p)$, $\\hat{p}_n = \\bar{X}_n$, $Y_n = \\hat{p}_n(1 - \\hat{p}_n)$.

**Solution:**

By the CLT: $\\sqrt{n}(\\hat{p} - p) \\xrightarrow{d} N(0, p(1-p))$.

Let $g(x) = x(1-x)$, so $g'(x) = 1 - 2x$.

**Case 1: $p \\neq 1/2$.** Then $g'(p) = 1 - 2p \\neq 0$. By the first-order delta method:

$$\\sqrt{n}(Y_n - p(1-p)) \\xrightarrow{d} N\\!\\left(0,\\; p(1-p)(1-2p)^2\\right)$$

**Case 2: $p = 1/2$.** Then $g'(1/2) = 0$ and $g''(x) = -2$. By the second-order delta method:

$$n\\!\\left(Y_n - \\frac{1}{4}\\right) \\xrightarrow{d} \\frac{p(1-p) \\cdot (-2)}{2}\\,\\chi^2_1 = -\\frac{1}{4}\\,\\chi^2_1$$
`,
    },
    {
      id: 'asymptotic-efficiency',
      title: 'Asymptotic Efficiency',
      section: '10.1.4',
      content: `
## Definition: Asymptotic Relative Efficiency (ARE)

If two estimators $W_n$ and $V_n$ both satisfy $\\sqrt{n}(W_n - \\theta) \\xrightarrow{d} N(0, \\sigma_W^2)$ and $\\sqrt{n}(V_n - \\theta) \\xrightarrow{d} N(0, \\sigma_V^2)$, the **ARE** of $V_n$ relative to $W_n$ is:

$$\\text{ARE}(V_n, W_n) = \\frac{\\sigma_W^2}{\\sigma_V^2}$$

Interpretation: to achieve the same accuracy as $W_n$ with $n$ observations, $V_n$ needs approximately $n / \\text{ARE}$ observations.

---

## Definition: Asymptotically Efficient Estimator

An estimator is **asymptotically efficient** if its asymptotic variance equals the Cramér-Rao lower bound: $\\sigma^2 = 1/I(\\theta)$.

MLEs are asymptotically efficient (under regularity conditions).

---

## Theorem 10.1.17: Asymptotic Efficiency of MLEs

Under regularity conditions, no consistent estimator has a smaller asymptotic variance than the MLE. The MLE achieves:

$$\\text{Var}(\\hat{\\theta}_{\\text{MLE}}) \\approx \\frac{1}{nI(\\theta)}$$
`,
      examples: `
## Example: ARE of Sample Median vs Sample Mean

For $X_i \\sim N(\\mu, \\sigma^2)$:
- $\\bar{X}$: asymptotic variance $\\sigma^2/n$
- Sample median $\\tilde{X}$: asymptotic variance $\\frac{\\pi\\sigma^2}{2n}$

$$\\text{ARE}(\\tilde{X}, \\bar{X}) = \\frac{\\sigma^2/n}{\\pi\\sigma^2/(2n)} = \\frac{2}{\\pi} \\approx 0.637$$

The median is only $63.7\\%$ as efficient as the mean for normal data. You'd need about $57\\%$ more observations to match the mean's precision.

---

## Example: MoM vs MLE for Gamma

For $\\text{Gamma}(\\alpha, \\beta)$, the MLE is asymptotically efficient while the MoM estimator generally is not. The ARE depends on $\\alpha$ and is always $\\leq 1$.
`,
      notes: `
## Instructor Notes

### ARE (Asymptotic Relative Efficiency)
For two estimators $\\hat{\\theta}_1$ and $\\hat{\\theta}_2$:
$$\\text{ARE}(\\hat{\\theta}_1, \\hat{\\theta}_2) = \\frac{\\text{Asymptotic Variance of } \\hat{\\theta}_2}{\\text{Asymptotic Variance of } \\hat{\\theta}_1}$$

ARE > 1 means $\\hat{\\theta}_1$ is more efficient. The MLE has ARE $\\geq 1$ relative to any other consistent estimator (asymptotic optimality).

### From Lecture: $t$-Statistic Is Asymptotically Standard Normal
$$T_n = \\frac{\\sqrt{n}(\\bar{X} - \\mu)}{S_n} \\xrightarrow{d} N(0,1)$$
This is the foundation for large-sample $t$-tests even with non-normal data.
`,
      homework: '',
    },
    {
      id: 'asymptotic-tests',
      title: 'Large-Sample Tests: Wald, Score, LRT',
      section: '10.3',
      content: `
## The Big Three Asymptotic Tests

For testing $H_0: \\theta = \\theta_0$ with MLE $\\hat{\\theta}$:

---

### 1. Wald Test

$$W = \\frac{(\\hat{\\theta} - \\theta_0)^2}{\\widehat{\\text{Var}}(\\hat{\\theta})} = n I(\\hat{\\theta})(\\hat{\\theta} - \\theta_0)^2 \\xrightarrow{d} \\chi^2_1 \\text{ under } H_0$$

Reject when $W > \\chi^2_{1,\\alpha}$.

---

### 2. Score (Rao) Test

$$S = \\frac{[\\ell'(\\theta_0)]^2}{nI(\\theta_0)} \\xrightarrow{d} \\chi^2_1 \\text{ under } H_0$$

Advantage: only requires computation under $H_0$ (no MLE needed).

---

### 3. Likelihood Ratio Test

$$-2\\log\\lambda = 2[\\ell(\\hat{\\theta}) - \\ell(\\theta_0)] \\xrightarrow{d} \\chi^2_1 \\text{ under } H_0$$

This is **Wilks' theorem** — the cornerstone of large-sample testing.

---

## Comparison

All three are asymptotically equivalent (same power against local alternatives). In finite samples:
- **LRT** is generally preferred (best overall behavior)
- **Wald** is easiest to compute (just need MLE and its variance)
- **Score** doesn't require computing MLE (useful for complex models)
`,
      examples: `
## Example: Testing Poisson Rate

$X_1, \\ldots, X_n \\sim \\text{Poisson}(\\lambda)$. Test $H_0: \\lambda = \\lambda_0$.

- **Wald**: $W = n(\\bar{X} - \\lambda_0)^2/\\bar{X}$
- **Score**: $S = n(\\bar{X} - \\lambda_0)^2/\\lambda_0$
- **LRT**: $-2\\log\\lambda = 2n[\\bar{X}\\log(\\bar{X}/\\lambda_0) - (\\bar{X} - \\lambda_0)]$

All three $\\xrightarrow{d} \\chi^2_1$ under $H_0$.

---

## Example: Wilks' Theorem for Multinomial

For a goodness-of-fit test with $k$ categories, the LRT statistic:

$$G^2 = 2\\sum_{i=1}^k O_i \\log\\frac{O_i}{E_i} \\xrightarrow{d} \\chi^2_{k-1}$$

This is the "G-test," asymptotically equivalent to Pearson's $\\chi^2$ test.
`,
      notes: '',
      homework: '',
    },
  ],
};
