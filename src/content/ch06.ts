import type { Chapter } from '@/types';

export const ch06: Chapter = {
  id: 'ch06',
  number: 6,
  title: 'Principles of Data Reduction',
  description: 'Sufficiency, minimal sufficiency, completeness, ancillary statistics, and the likelihood principle.',
  topics: [
    {
      id: 'sufficient-statistics',
      title: 'Sufficient Statistics',
      section: '6.1–6.2',
      content: `
## Definition: Sufficient Statistic

A statistic $T(\\mathbf{X})$ is **sufficient** for $\\theta$ if the conditional distribution of the sample $\\mathbf{X}$ given $T(\\mathbf{X}) = t$ does not depend on $\\theta$.

Intuitively: $T$ captures all the information in the sample about $\\theta$. Once you know $T$, the remaining data tells you nothing more about $\\theta$.

---

## Theorem 6.2.2: Fisher-Neyman Factorization Theorem

$T(\\mathbf{X})$ is sufficient for $\\theta$ if and only if the joint pdf/pmf can be written as:

$$f(\\mathbf{x}|\\theta) = g(T(\\mathbf{x}), \\theta) \\cdot h(\\mathbf{x})$$

where $g$ depends on $\\mathbf{x}$ only through $T(\\mathbf{x})$, and $h$ does not depend on $\\theta$.

---

## Theorem 6.2.10: Sufficient Statistics in Exponential Families

If $X_1, \\ldots, X_n$ are iid from an exponential family:

$$f(x|\\theta) = h(x)c(\\theta)\\exp\\left(\\sum_{j=1}^k w_j(\\theta)t_j(x)\\right)$$

then $T(\\mathbf{X}) = \\left(\\sum_{i=1}^n t_1(X_i), \\ldots, \\sum_{i=1}^n t_k(X_i)\\right)$ is sufficient for $\\theta$.
`,
      examples: `
## Example: Sufficient Statistic for Normal

Let $X_1, \\ldots, X_n \\sim N(\\mu, \\sigma^2)$ with both unknown. The joint pdf is:

$$f(\\mathbf{x}|\\mu,\\sigma^2) = (2\\pi\\sigma^2)^{-n/2}\\exp\\left(-\\frac{1}{2\\sigma^2}\\sum(x_i-\\mu)^2\\right)$$

$$= (2\\pi\\sigma^2)^{-n/2}\\exp\\left(-\\frac{n(\\bar{x}-\\mu)^2}{2\\sigma^2} - \\frac{(n-1)s^2}{2\\sigma^2}\\right)$$

By the factorization theorem, $(\\bar{X}, S^2)$ is sufficient for $(\\mu, \\sigma^2)$.

---

## Example: Sufficient Statistic for Poisson

Let $X_1, \\ldots, X_n \\sim \\text{Poisson}(\\lambda)$. Then:

$$f(\\mathbf{x}|\\lambda) = \\prod_{i=1}^n \\frac{e^{-\\lambda}\\lambda^{x_i}}{x_i!} = \\frac{e^{-n\\lambda}\\lambda^{\\sum x_i}}{\\prod x_i!}$$

So $T = \\sum X_i$ is sufficient for $\\lambda$.
`,
      notes: `
## Instructor Notes

### The Big Picture
Sufficiency is about **data reduction without information loss**. If $T(X)$ is sufficient for $\\theta$, then all inference about $\\theta$ should use $T(X)$ rather than the full data.

### Factorization Theorem (Workhorse)
$T(X)$ is sufficient for $\\theta$ iff:
$$f(x|\\theta) = g(T(x), \\theta) \\cdot h(x)$$

**Strategy**: Write the joint likelihood. Factor out everything that depends on $\\theta$ — whatever function of the data appears with $\\theta$ is the sufficient statistic.

### Exponential Families Make Sufficiency Easy
If $f(x;\\theta) = h(x)c(\\theta)\\exp\\left(\\sum_{i=1}^k w_i(\\theta)t_i(x)\\right)$, then $T = (\\sum t_1(X_i), \\ldots, \\sum t_k(X_i))$ is sufficient.

### From Lecture: Sufficiency Only Holds for the True Model
If you assume the wrong family, the sufficient statistic changes. Dimensional reduction through sufficiency always causes information loss — the question is whether it loses information about $\\theta$.

### MLE and Bayes Both Satisfy the Sufficiency Principle
Both ML and Bayesian methods depend on data only through sufficient statistics.
`,
      homework: `
## HW3 #4: Exponential Family Membership

**(a)** $\\chi^2_d$: $f(x;d) = \\frac{1}{2^{d/2}\\Gamma(d/2)} x^{d/2-1} e^{-x/2} I(x>0)$.

Set $h(x)=I(x>0)$, $c(d)=\\frac{1}{2^{d/2}\\Gamma(d/2)}$, $w_1(d)=d/2-1$, $t_1(x)=\\ln x$, $w_2(d)=-1/2$, $t_2(x)=x$. This is exponential family form. $\\checkmark$

**(b)** $\\text{Gamma}(\\alpha,\\beta)$: $f(x;\\alpha,\\beta) = \\frac{\\beta^\\alpha}{\\Gamma(\\alpha)} x^{\\alpha-1} e^{-\\beta x} I(x>0)$.

Set $h(x)=I(x>0)$, $c(\\alpha,\\beta)=\\frac{\\beta^\\alpha}{\\Gamma(\\alpha)}$, $w_1(\\alpha,\\beta)=\\alpha-1$, $t_1(x)=\\ln x$, $w_2(\\alpha,\\beta)=-\\beta$, $t_2(x)=x$. Exponential family. $\\checkmark$

**(c)** $\\text{Poisson}(\\lambda)$: $f(x;\\lambda) = \\frac{e^{-\\lambda}\\lambda^x}{x!}$.

Set $h(x)=1/x!$, $c(\\lambda)=e^{-\\lambda}$, $w(\\lambda)=\\ln\\lambda$, $t(x)=x$. Exponential family. $\\checkmark$

**(d)** For $X_1,\\ldots,X_n$ iid from an exponential family, the joint density is:

$$\\left[\\prod_{i=1}^n h(x_i)\\right] c(\\theta)^n \\exp\\!\\left(\\sum_{j=1}^k w_j(\\theta)\\sum_{i=1}^n t_j(x_i)\\right)$$

By the factorization theorem, $T = \\left(\\sum_{i=1}^n t_1(X_i),\\ldots,\\sum_{i=1}^n t_k(X_i)\\right)$ is sufficient for $\\theta$.

---

## HW3 #5 (last part): Binomial Sufficient Statistic

$X_1,\\ldots,X_n \\overset{\\text{iid}}{\\sim} \\text{Binomial}(n,p)$. The joint pmf is:

$$f(\\mathbf{x}|p) = \\prod_{i=1}^n \\binom{n}{x_i} p^{x_i}(1-p)^{n-x_i} = \\left[\\prod \\binom{n}{x_i}\\right] p^{\\sum x_i}(1-p)^{n^2-\\sum x_i}$$

This factors as $g(\\sum x_i, p)\\cdot h(\\mathbf{x})$. By factorization, $T = \\sum X_i$ is sufficient for $p$.

---

## HW3 #6: Sufficient Statistic for Multivariate Normal Mean

Let $\\mathbf{X} = (X_1,\\ldots,X_n) \\sim N_n(\\mu\\mathbf{1}, \\Sigma)$ with $\\Sigma$ known and invertible.

$$f(\\mathbf{x}|\\mu) = (2\\pi)^{-n/2}|\\Sigma|^{-1/2}\\exp\\!\\left(-\\tfrac{1}{2}(\\mathbf{x}-\\mu\\mathbf{1})^\\top \\Sigma^{-1}(\\mathbf{x}-\\mu\\mathbf{1})\\right)$$

Expand the quadratic:

$$(\\mathbf{x}-\\mu\\mathbf{1})^\\top \\Sigma^{-1}(\\mathbf{x}-\\mu\\mathbf{1}) = \\mathbf{x}^\\top\\Sigma^{-1}\\mathbf{x} - 2\\mu\\,\\mathbf{1}^\\top\\Sigma^{-1}\\mathbf{x} + \\mu^2\\,\\mathbf{1}^\\top\\Sigma^{-1}\\mathbf{1}$$

The cross term $-2\\mu\\,\\mathbf{1}^\\top\\Sigma^{-1}\\mathbf{x}$ is the only term depending on both $\\mathbf{x}$ and $\\mu$. By the factorization theorem:

$$T(\\mathbf{X}) = \\mathbf{1}^\\top \\Sigma^{-1}\\mathbf{X}$$

is a **1-dimensional** sufficient statistic for $\\mu$.
`,
    },
    {
      id: 'minimal-sufficiency',
      title: 'Minimal Sufficient Statistics',
      section: '6.2.2',
      content: `
## Definition: Minimal Sufficient Statistic

A sufficient statistic $T(\\mathbf{X})$ is **minimal sufficient** if for any other sufficient statistic $T'(\\mathbf{X})$, $T$ is a function of $T'$.

Minimal sufficient statistics achieve the greatest possible data reduction while retaining all information about $\\theta$.

---

## Theorem 6.2.13: Lehmann-Scheffé Criterion

$T(\\mathbf{X})$ is minimal sufficient if for any two sample points $\\mathbf{x}$ and $\\mathbf{y}$:

$$\\frac{f(\\mathbf{x}|\\theta)}{f(\\mathbf{y}|\\theta)} \\text{ is constant as a function of } \\theta \\iff T(\\mathbf{x}) = T(\\mathbf{y})$$

**Procedure**: Form the likelihood ratio $f(\\mathbf{x}|\\theta)/f(\\mathbf{y}|\\theta)$. Simplify. The ratio is constant in $\\theta$ iff some function of $\\mathbf{x}$ equals the same function of $\\mathbf{y}$. That function is the minimal sufficient statistic.
`,
      examples: `
## Example: Minimal Sufficiency for Uniform$(0,\\theta)$

For $X_1, \\ldots, X_n \\sim \\text{Uniform}(0, \\theta)$:

$$\\frac{f(\\mathbf{x}|\\theta)}{f(\\mathbf{y}|\\theta)} = \\frac{\\theta^{-n}\\prod I(0 < x_i < \\theta)}{\\theta^{-n}\\prod I(0 < y_i < \\theta)}$$

This is constant in $\\theta$ iff $x_{(n)} = y_{(n)}$ (the maximums are equal). So $X_{(n)}$ is minimal sufficient.

---

## Example: Minimal Sufficiency for Normal

The likelihood ratio for $N(\\mu, \\sigma^2)$ is constant in $(\\mu, \\sigma^2)$ iff $\\bar{x} = \\bar{y}$ and $s_x^2 = s_y^2$. So $(\\bar{X}, S^2)$ is minimal sufficient.
`,
      notes: `
## Instructor Notes

### Why Minimal Sufficiency?
There are many sufficient statistics (the full data is trivially sufficient). We want the **most reduced** sufficient statistic — minimal sufficiency.

### Finding Minimal Sufficient Statistics
$T(X)$ is minimal sufficient iff for all sample points $x$ and $y$:
$$\\frac{f(x|\\theta)}{f(y|\\theta)} \\text{ is constant in } \\theta \\iff T(x) = T(y)$$

### Completeness Implies Minimal Sufficiency
If $T$ is sufficient and **complete**, then $T$ is minimal sufficient. (But minimal sufficient statistics exist even without completeness.)
`,
      homework: '',
    },
    {
      id: 'ancillary-complete',
      title: 'Ancillary and Complete Statistics',
      section: '6.2.3–6.2.4',
      content: `
## Definition: Ancillary Statistic

A statistic $S(\\mathbf{X})$ is **ancillary** for $\\theta$ if its distribution does not depend on $\\theta$.

Ancillary statistics carry no information about $\\theta$ by themselves, but may carry information when combined with other statistics.

---

## Definition: Complete Statistic

A statistic $T(\\mathbf{X})$ is **complete** if for every measurable function $g$:

$$E_\\theta[g(T)] = 0 \\text{ for all } \\theta \\implies P_\\theta(g(T)=0) = 1 \\text{ for all } \\theta$$

Completeness means there is no nontrivial unbiased estimator of zero based on $T$.

---

## Theorem 6.2.25: Completeness in Exponential Families

If $X_1, \\ldots, X_n$ are iid from a full-rank $k$-parameter exponential family, the natural sufficient statistic is complete.

---

## Theorem 6.2.28: Basu's Theorem

If $T(\\mathbf{X})$ is a complete sufficient statistic for $\\theta$, then $T$ is independent of every ancillary statistic.

This is extremely useful for proving independence results.
`,
      examples: `
## Example: Ancillary Statistic for Location Family

Let $X_1, \\ldots, X_n \\sim f(x - \\mu)$. Then $D_i = X_i - \\bar{X}$ are ancillary for $\\mu$ (their joint distribution is free of $\\mu$).

---

## Example: Basu's Theorem Application

Let $X_1, \\ldots, X_n \\sim N(\\mu, \\sigma^2)$ with $\\sigma^2$ known. Then $\\bar{X}$ is complete sufficient for $\\mu$, and $S^2$ is ancillary. By Basu's theorem, $\\bar{X}$ and $S^2$ are independent.

This gives an elegant alternative proof of the independence in Theorem 5.3.1.

---

## Example: Range as Ancillary

For $X_1, \\ldots, X_n \\sim \\text{Uniform}(\\theta, \\theta+1)$, the range $R = X_{(n)} - X_{(1)}$ is ancillary for $\\theta$.
`,
      notes: `
## Instructor Notes

### Ancillary Statistics
$V(X)$ is **ancillary** for $\\theta$ if its distribution does not depend on $\\theta$.

**Example**: In a location family $F(x-\\theta)$, the sample range $X_{(n)} - X_{(1)}$ and the residuals $X_i - \\bar{X}$ are ancillary.

### Completeness
$T(X)$ is **complete** iff $E_\\theta[g(T)] = 0$ for all $\\theta$ implies $g(T) = 0$ a.s.

### Basu's Theorem
If $T$ is complete and sufficient, and $V$ is ancillary, then $T \\perp V$.

This is powerful: it gives independence "for free" without computing joint distributions.

### From Lecture
The median minus mean ($\\tilde{X} - \\bar{X}$) is ancillary in location families. This is because subtracting $\\theta$ from all observations doesn't change the difference between any two statistics.
`,
      homework: `
## HW3 #7: Sample Median Minus Mean is Ancillary

Let $X_1,\\ldots,X_n$ iid from a location family with CDF $F(x)=G(x-\\theta)$.

**Proof:** Define $Y_i = X_i - \\theta$, so $Y_1,\\ldots,Y_n$ are iid with CDF $G(y)$ (free of $\\theta$).

Since adding $\\theta$ shifts every observation equally:

$$\\bar{X} = \\bar{Y} + \\theta, \\qquad \\tilde{X} = \\tilde{Y} + \\theta$$

(the sample median $\\tilde{X}$ shifts by $\\theta$ because ordering is preserved). Therefore:

$$\\tilde{X} - \\bar{X} = (\\tilde{Y}+\\theta)-(\\bar{Y}+\\theta) = \\tilde{Y}-\\bar{Y}$$

This depends only on $Y_1,\\ldots,Y_n$, whose distribution is $G$ and does **not** depend on $\\theta$.

Hence $\\tilde{X}-\\bar{X}$ is **ancillary** for $\\theta$. $\\blacksquare$
`,
    },
    {
      id: 'likelihood-principle',
      title: 'The Likelihood Principle',
      section: '6.3',
      content: `
## Definition: Likelihood Function

Given observed data $\\mathbf{x}$, the **likelihood function** is:

$$L(\\theta|\\mathbf{x}) = f(\\mathbf{x}|\\theta)$$

viewed as a function of $\\theta$ (with $\\mathbf{x}$ fixed).

The **log-likelihood** is $\\ell(\\theta|\\mathbf{x}) = \\log L(\\theta|\\mathbf{x})$.

---

## The Likelihood Principle

If $\\mathbf{x}$ and $\\mathbf{y}$ are two observed data sets with $L(\\theta|\\mathbf{x}) = c \\cdot L(\\theta|\\mathbf{y})$ for all $\\theta$ (proportional likelihoods), then the inferences drawn about $\\theta$ should be the same.

---

## The Sufficiency Principle

If $T(\\mathbf{X})$ is sufficient for $\\theta$ and $T(\\mathbf{x}) = T(\\mathbf{y})$, then the inferences from $\\mathbf{x}$ and $\\mathbf{y}$ should be the same.

---

## Theorem 6.3.4: Birnbaum's Theorem

The Likelihood Principle is equivalent to the conjunction of the Sufficiency Principle and the Conditionality Principle.
`,
      examples: `
## Example: Binomial vs Negative Binomial

Suppose we observe 3 successes in 12 trials. The likelihood is:

- **Binomial** ($n=12$ fixed): $L(p) \\propto p^3(1-p)^9$
- **Negative Binomial** (wait for 3rd success): $L(p) \\propto p^3(1-p)^9$

The likelihoods are proportional! By the likelihood principle, inferences about $p$ should be identical regardless of the stopping rule.

Yet the p-values differ, showing that frequentist methods can violate the likelihood principle.
`,
      notes: `
## Instructor Notes

### Three Principles
1. **Sufficiency Principle**: Inference depends on data only through a sufficient statistic
2. **Conditionality Principle**: If an experiment is selected at random, inference should condition on which experiment was done
3. **Likelihood Principle**: All evidence about $\\theta$ from data $x$ is contained in the likelihood function $L(\\theta|x)$

### Birnbaum's Theorem
Sufficiency + Conditionality $\\implies$ Likelihood Principle

This is philosophically important but controversial. Frequentist methods (Neyman-Pearson testing, confidence intervals) generally do NOT satisfy the likelihood principle.
`,
      homework: '',
    },
  ],
};
