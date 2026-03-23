import type { Chapter } from '@/types';

export const ch07: Chapter = {
  id: 'ch07',
  number: 7,
  title: 'Point Estimation',
  description: 'Methods of finding estimators and evaluating their quality: MLE, method of moments, Bayes estimators, MSE, UMVUE, and Cramér-Rao bound.',
  topics: [
    {
      id: 'method-of-moments',
      title: 'Method of Moments',
      section: '7.2.1',
      content: `
## Definition: Method of Moments (MoM)

Let $X_1, \\ldots, X_n \\sim f(x|\\theta_1, \\ldots, \\theta_k)$. The **method of moments** estimators are found by equating the first $k$ sample moments to the corresponding population moments:

$$m_j = \\frac{1}{n}\\sum_{i=1}^n X_i^j = E(X^j) = \\mu_j'(\\theta_1, \\ldots, \\theta_k), \\quad j = 1, \\ldots, k$$

then solving for $\\theta_1, \\ldots, \\theta_k$.

---

## Properties

- MoM estimators are **consistent** (by the Weak Law of Large Numbers)
- They are generally **not** the most efficient estimators
- They are easy to compute — often used as starting values for MLE optimization
- They always exist (as long as the moments exist)
`,
      examples: `
## Example: Normal Distribution

For $X_i \\sim N(\\mu, \\sigma^2)$:
- $\\mu_1' = \\mu \\Rightarrow \\hat{\\mu}_{\\text{MoM}} = \\bar{X}$
- $\\mu_2' = \\sigma^2 + \\mu^2 \\Rightarrow \\hat{\\sigma}^2_{\\text{MoM}} = \\frac{1}{n}\\sum X_i^2 - \\bar{X}^2 = \\frac{n-1}{n}S^2$

Note: the MoM estimator of $\\sigma^2$ is biased (uses $n$ not $n-1$).

---

## Example: Gamma Distribution

For $X_i \\sim \\text{Gamma}(\\alpha, \\beta)$ with $E(X) = \\alpha/\\beta$ and $E(X^2) = \\alpha(\\alpha+1)/\\beta^2$:

$$\\hat{\\alpha} = \\frac{\\bar{X}^2}{m_2 - \\bar{X}^2}, \\qquad \\hat{\\beta} = \\frac{\\bar{X}}{m_2 - \\bar{X}^2}$$

where $m_2 = \\frac{1}{n}\\sum X_i^2$.
`,
      notes: `
## Instructor Notes

### The Idea
Match population moments with sample moments and solve for parameters:
$$E[X^k] = \\mu_k(\\theta) \\quad \\longrightarrow \\quad \\frac{1}{n}\\sum X_i^k = \\mu_k(\\hat{\\theta})$$

### Advantages
- Simple to compute (just solve equations)
- Always consistent if the moments exist (by LLN)
- Works even when MLE is hard to find

### Disadvantages
- Not necessarily efficient (higher variance than MLE)
- May give estimates outside parameter space
- Can use negative moments too (HW4 Problem 2)

### From Lecture: Gamma Example
For $X_i \\sim \\text{Gamma}(\\alpha, \\beta)$: $E[X] = \\alpha\\beta$, $E[X^2] = \\alpha(1+\\alpha)\\beta^2$. Solving: $\\hat{\\beta} = S^2/\\bar{X}$, $\\hat{\\alpha} = \\bar{X}^2/S^2$.
`,
      homework: `
## HW4 #1(c): Shifted Exponential MoM

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} f(x;\\theta) = e^{-(x-\\theta)}I(x > \\theta)$.

$E[X] = \\theta + 1$, so set $\\bar{X} = \\theta + 1$:

$$\\hat{\\theta}_{\\text{MoM}} = \\bar{X} - 1$$

---

## HW4 #2(c): Pareto MoM

$f(x;\\theta) = \\theta/x^2 \\cdot I(x \\geq \\theta)$. Use $E[1/X]$:

$$E[1/X] = \\int_\\theta^\\infty \\frac{\\theta}{x^2}\\cdot\\frac{1}{x}\\,dx = \\theta\\int_\\theta^\\infty x^{-3}\\,dx = \\theta \\cdot \\frac{1}{2\\theta^2} = \\frac{1}{2\\theta}$$

Set $\\frac{1}{n}\\sum(1/X_i) = \\frac{1}{2\\theta}$ and solve:

$$\\hat{\\theta}_{\\text{MoM}} = \\frac{n}{2\\sum_{i=1}^n (1/X_i)}$$

---

## HW4 #3(a): Uniform MoM

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} U(\\theta - 1/2,\\; \\theta + 1/2)$.

$E[X] = \\theta$, so:

$$\\hat{\\theta}_{\\text{MoM}} = \\bar{X}$$

---

## HW4 #5(a): Poisson — MoM via 2nd Moment

$X_1, \\ldots, X_{10} \\overset{\\text{iid}}{\\sim} \\text{Poisson}(\\lambda)$.

**MLE**: $\\hat{\\lambda}_{\\text{ML}} = \\bar{X}$.

**MoM (2nd moment)**: $E[X^2] = \\lambda + \\lambda^2$. Set $m_2 = \\frac{1}{n}\\sum X_i^2 = \\lambda + \\lambda^2$, i.e. $\\lambda^2 + \\lambda - m_2 = 0$:

$$\\hat{\\lambda}_{\\text{MoM}} = \\frac{-1 + \\sqrt{1 + 4m_2}}{2}$$
`,
    },
    {
      id: 'mle',
      title: 'Maximum Likelihood Estimators',
      section: '7.2.2',
      content: `
## Definition: Maximum Likelihood Estimator

The **maximum likelihood estimator** (MLE) of $\\theta$ is:

$$\\hat{\\theta}_{\\text{MLE}} = \\arg\\max_{\\theta \\in \\Theta} L(\\theta|\\mathbf{x}) = \\arg\\max_{\\theta \\in \\Theta} \\ell(\\theta|\\mathbf{x})$$

where $L(\\theta|\\mathbf{x}) = \\prod_{i=1}^n f(x_i|\\theta)$ is the likelihood and $\\ell = \\log L$ is the log-likelihood.

**Finding the MLE**: Typically solve the **score equation**:

$$\\frac{\\partial}{\\partial \\theta}\\ell(\\theta|\\mathbf{x}) = 0$$

and verify it is a maximum (check second derivative or boundary behavior).

---

## Theorem 7.2.10: Invariance Property of MLEs

If $\\hat{\\theta}$ is the MLE of $\\theta$, then for any function $\\tau(\\theta)$, the MLE of $\\tau(\\theta)$ is $\\tau(\\hat{\\theta})$.

This is a major advantage of MLE: you automatically get the MLE of any function of the parameter.

---

## Properties of MLEs (to be formalized in Ch 10)

Under regularity conditions:
1. **Consistency**: $\\hat{\\theta}_n \\xrightarrow{P} \\theta_0$
2. **Asymptotic normality**: $\\sqrt{n}(\\hat{\\theta}_n - \\theta_0) \\xrightarrow{d} N(0, 1/I(\\theta_0))$
3. **Asymptotic efficiency**: achieves the Cramér-Rao bound asymptotically
4. MLEs are **not necessarily unbiased** in finite samples
`,
      examples: `
## Example: Normal MLE

For $X_1, \\ldots, X_n \\sim N(\\mu, \\sigma^2)$:

$$\\ell(\\mu, \\sigma^2) = -\\frac{n}{2}\\log(2\\pi) - \\frac{n}{2}\\log\\sigma^2 - \\frac{1}{2\\sigma^2}\\sum(x_i - \\mu)^2$$

Setting $\\partial\\ell/\\partial\\mu = 0$: $\\hat{\\mu} = \\bar{X}$

Setting $\\partial\\ell/\\partial\\sigma^2 = 0$: $\\hat{\\sigma}^2 = \\frac{1}{n}\\sum(X_i - \\bar{X})^2$

Note: the MLE $\\hat{\\sigma}^2$ is biased (divides by $n$, not $n-1$).

---

## Example: Bernoulli MLE

For $X_1, \\ldots, X_n \\sim \\text{Bernoulli}(p)$:

$$\\ell(p) = \\left(\\sum x_i\\right)\\log p + \\left(n - \\sum x_i\\right)\\log(1-p)$$

$$\\hat{p}_{\\text{MLE}} = \\bar{X} = \\frac{\\sum X_i}{n}$$

---

## Example: Uniform$(0,\\theta)$ MLE

$$L(\\theta) = \\theta^{-n} \\prod I(0 < x_i < \\theta) = \\theta^{-n} \\cdot I(x_{(n)} < \\theta)$$

$L$ is maximized at the smallest valid $\\theta$, giving $\\hat{\\theta} = X_{(n)}$.

Note: this MLE is biased since $E(X_{(n)}) = \\frac{n}{n+1}\\theta < \\theta$.
`,
      notes: `
## Instructor Notes

### MLE Recipe
1. Write the likelihood $L(\\theta|x) = \\prod f(x_i|\\theta)$
2. Take log: $\\ell(\\theta) = \\sum \\ln f(x_i|\\theta)$
3. Differentiate and set to zero: $\\ell'(\\hat{\\theta}) = 0$
4. Verify it's a maximum (check second derivative or boundary)

### When the Likelihood Has No Interior Maximum
If $\\ell(\\theta)$ is monotone, the MLE is at the boundary:
- $f(x;\\theta) = e^{-(x-\\theta)} I(x > \\theta)$: MLE is $\\hat{\\theta} = X_{(1)}$ (minimum)
- $U(0,\\theta)$: MLE is $\\hat{\\theta} = X_{(n)}$ (maximum)
- $U(\\theta-1/2, \\theta+1/2)$: Likelihood is flat — infinitely many MLEs!

### From Lecture: Invariance of MLE
If $\\hat{\\theta}$ is the MLE of $\\theta$, then $g(\\hat{\\theta})$ is the MLE of $g(\\theta)$ for any function $g$.

### Le Cam's Warning (from Prof. Tenorio)
*"The presumed superiority of maximum likelihood is for many an article of faith promoted with religious fervor... maximum likelihood estimates are often useless, or grossly misleading."* — Lucien Le Cam

MLE can be inconsistent (HW4 Problem 6: paired normals), sensitive to model misspecification, and may not exist uniquely.
`,
      homework: `
## HW4 #1: Shifted Exponential MLE

$f(x;\\theta) = e^{-(x-\\theta)}I(x > \\theta)$.

**(a) Sufficient statistic**: The likelihood is

$$L(\\theta) = e^{-\\sum(x_i - \\theta)} \\cdot I(x_{(1)} > \\theta) = e^{n\\theta - \\sum x_i} \\cdot I(x_{(1)} > \\theta)$$

$L$ depends on $\\theta$ through $e^{n\\theta} \\cdot I(x_{(1)} > \\theta)$, so by the factorization theorem $T = X_{(1)}$ is sufficient (along with $\\sum X_i$ for the full factorization, but $X_{(1)}$ captures the constraint).

**(b) MLE**: $L$ is increasing in $\\theta$ for $\\theta \\leq x_{(1)}$ and 0 for $\\theta > x_{(1)}$, so:

$$\\hat{\\theta}_{\\text{MLE}} = X_{(1)}$$

---

## HW4 #2: Pareto MLE

$f(x;\\theta) = \\theta/x^2 \\cdot I(x \\geq \\theta)$.

**(a) Sufficient statistic**:

$$L(\\theta) = \\frac{\\theta^n}{\\prod x_i^2} \\cdot I(x_{(1)} \\geq \\theta)$$

By the factorization theorem, $T = X_{(1)}$ is sufficient.

**(b) MLE**: $L = \\theta^n \\cdot I(\\theta \\leq x_{(1)}) \\cdot (\\text{const})$ is increasing in $\\theta$ for $\\theta \\leq x_{(1)}$, so:

$$\\hat{\\theta}_{\\text{MLE}} = X_{(1)}$$

---

## HW4 #3(b–d): Uniform MLE

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} U(\\theta - 1/2,\\; \\theta + 1/2)$.

**(b) Sufficient statistic**: $L(\\theta) = I(x_{(1)} > \\theta - 1/2)\\cdot I(x_{(n)} < \\theta + 1/2)$, i.e. $L = I(x_{(n)} - 1/2 < \\theta < x_{(1)} + 1/2)$. By factorization, $T = (X_{(1)}, X_{(n)})$ is sufficient.

**(c)** $L$ is constant (= 1) on the interval $(x_{(n)} - 1/2,\\; x_{(1)} + 1/2)$, so the likelihood is **flat** — any $\\theta$ in this interval maximizes $L$.

**(d)** Parametrize the MLEs: for $\\alpha \\in [0, 1]$,

$$\\hat{\\theta}_\\alpha = (1-\\alpha)(x_{(n)} - 1/2) + \\alpha(x_{(1)} + 1/2) = (1-\\alpha)x_{(n)} + \\alpha x_{(1)} + \\alpha - \\tfrac{1}{2}$$

Every value in $[x_{(n)} - 1/2,\\; x_{(1)} + 1/2]$ is an MLE.

---

## HW4 #5(a): Poisson MLE

$X_1, \\ldots, X_{10} \\overset{\\text{iid}}{\\sim} \\text{Poisson}(\\lambda)$.

$$\\ell(\\lambda) = \\left(\\sum x_i\\right)\\log\\lambda - n\\lambda + \\text{const}$$

Setting $\\ell'(\\lambda) = 0$: $\\hat{\\lambda}_{\\text{MLE}} = \\bar{X}$.

---

## HW4 #6: Paired Normal — MLE and Consistency

$X_k \\sim N(\\mu_k, \\sigma^2)$, $Y_k \\sim N(\\mu_k, \\sigma^2)$ independent, $k = 1, \\ldots, n$.

**(a) MLE**:

$$\\hat{\\mu}_k = \\frac{X_k + Y_k}{2}, \\qquad \\hat{\\sigma}^2_{\\text{MLE}} = \\frac{1}{2n}\\sum_{k=1}^n\\left[(X_k - \\hat{\\mu}_k)^2 + (Y_k - \\hat{\\mu}_k)^2\\right] = \\frac{1}{4n}\\sum_{k=1}^n(X_k - Y_k)^2$$

**(b) Inconsistency**: As $n \\to \\infty$,

$$\\hat{\\sigma}^2_{\\text{MLE}} \\xrightarrow{\\text{a.s.}} E\\!\\left[\\frac{(X_1 - Y_1)^2}{4}\\right] = \\frac{2\\sigma^2}{4} = \\frac{\\sigma^2}{2} \\neq \\sigma^2$$

The MLE is **inconsistent** because the number of nuisance parameters ($\\mu_k$) grows with $n$.

**(c) Unbiased consistent estimator**: Since $E[(X_k - Y_k)^2] = 2\\sigma^2$:

$$\\tilde{\\sigma}^2 = \\frac{1}{2n}\\sum_{k=1}^n(X_k - Y_k)^2 \\xrightarrow{\\text{a.s.}} \\sigma^2 \\quad \\text{by SLLN}$$
`,
      interactive: 'MLEVisualizer',
    },
    {
      id: 'bayes-estimators',
      title: 'Bayes Estimators',
      section: '7.2.3',
      content: `
## Definition: Bayesian Framework

1. Choose a **prior distribution** $\\pi(\\theta)$ for $\\theta$
2. Observe data $\\mathbf{x}$ with likelihood $f(\\mathbf{x}|\\theta)$
3. Compute the **posterior distribution** via Bayes' theorem:

$$\\pi(\\theta|\\mathbf{x}) = \\frac{f(\\mathbf{x}|\\theta)\\pi(\\theta)}{m(\\mathbf{x})}$$

where $m(\\mathbf{x}) = \\int f(\\mathbf{x}|\\theta)\\pi(\\theta)\\,d\\theta$ is the marginal distribution of $\\mathbf{x}$.

---

## Definition: Bayes Estimator

Under squared error loss, the **Bayes estimator** of $\\theta$ is the posterior mean:

$$\\hat{\\theta}_B = E(\\theta|\\mathbf{x}) = \\int \\theta \\cdot \\pi(\\theta|\\mathbf{x})\\,d\\theta$$

Under absolute error loss, it is the posterior median.

---

## Definition: Conjugate Prior

A class of priors $\\mathcal{P}$ is **conjugate** for $f(x|\\theta)$ if $\\pi(\\theta) \\in \\mathcal{P} \\implies \\pi(\\theta|\\mathbf{x}) \\in \\mathcal{P}$.

Common conjugate pairs:
| Likelihood | Conjugate Prior | Posterior |
|-----------|----------------|-----------|
| $\\text{Binomial}(n,p)$ | $\\text{Beta}(\\alpha,\\beta)$ | $\\text{Beta}(\\alpha+x, \\beta+n-x)$ |
| $\\text{Poisson}(\\lambda)$ | $\\text{Gamma}(\\alpha,\\beta)$ | $\\text{Gamma}(\\alpha+\\sum x_i, \\beta+n)$ |
| $N(\\mu, \\sigma^2)$ ($\\sigma^2$ known) | $N(\\mu_0, \\tau^2)$ | $N\\left(\\frac{\\sigma^2\\mu_0 + n\\tau^2\\bar{x}}{\\sigma^2+n\\tau^2}, \\frac{\\sigma^2\\tau^2}{\\sigma^2+n\\tau^2}\\right)$ |
`,
      examples: `
## Example: Beta-Binomial

Prior: $p \\sim \\text{Beta}(\\alpha, \\beta)$. Observe $x$ successes in $n$ trials.

Posterior: $p | x \\sim \\text{Beta}(\\alpha + x, \\beta + n - x)$

Bayes estimate: $\\hat{p}_B = \\frac{\\alpha + x}{\\alpha + \\beta + n}$

This is a weighted average of the prior mean $\\alpha/(\\alpha+\\beta)$ and the MLE $x/n$:

$$\\hat{p}_B = \\frac{\\alpha+\\beta}{\\alpha+\\beta+n}\\cdot\\frac{\\alpha}{\\alpha+\\beta} + \\frac{n}{\\alpha+\\beta+n}\\cdot\\frac{x}{n}$$

As $n \\to \\infty$, $\\hat{p}_B \\to x/n$ (data overwhelms the prior).

---

## Example: Normal-Normal

Prior: $\\mu \\sim N(\\mu_0, \\tau^2)$. Data: $X_1, \\ldots, X_n \\sim N(\\mu, \\sigma^2)$ with $\\sigma^2$ known.

Posterior mean:

$$\\hat{\\mu}_B = \\frac{(1/\\tau^2)\\mu_0 + (n/\\sigma^2)\\bar{x}}{1/\\tau^2 + n/\\sigma^2}$$

This is a precision-weighted average of prior mean and sample mean.
`,
      notes: `
## Instructor Notes

### Bayesian Framework
- Prior $\\pi(\\theta)$: what you believe before seeing data
- Likelihood $f(x|\\theta)$: probability of data given $\\theta$
- Posterior $\\pi(\\theta|x) \\propto f(x|\\theta)\\pi(\\theta)$: updated belief after data

### Key Results
- **Posterior mean** minimizes Bayes risk under squared-error loss
- **Posterior mode** (MAP) is the "Bayesian MLE"
- **Posterior variance** measures remaining uncertainty

### Conjugate Priors
| Likelihood | Prior | Posterior |
|---|---|---|
| $N(\\mu, \\sigma^2)$ | $\\mu \\sim N(m_0, \\tau^2)$ | $\\mu|x \\sim N(m_n, \\tau_n^2)$ |
| Bernoulli($p$) | $p \\sim \\text{Beta}(\\alpha,\\beta)$ | $p|x \\sim \\text{Beta}(\\alpha+\\sum x_i, \\beta+n-\\sum x_i)$ |
| Poisson($\\lambda$) | $\\lambda \\sim \\text{Gamma}(a,b)$ | $\\lambda|x \\sim \\text{Gamma}(a+\\sum x_i, b+n)$ |

### From Lecture: Posterior Mean as Weighted Average
For conjugate normal:
$$E[\\mu|x] = w_0 m_0 + w_1 \\bar{x}, \\quad w_0 = \\frac{\\sigma^2/n}{\\sigma^2/n + \\tau^2}, \\quad w_1 = \\frac{\\tau^2}{\\sigma^2/n + \\tau^2}$$

As $n \\to \\infty$: $w_1 \\to 1$ (data dominates prior).
As $\\tau \\to 0$: $w_0 \\to 1$ (prior dominates — strong prior belief).

### Ridge Regression Is Bayes
$\\hat{\\mu}_\\lambda = \\frac{n}{n+\\lambda^2}\\bar{y}$ is the posterior mean with prior $\\mu \\sim N(0, \\sigma^2/\\lambda^2)$.
`,
      homework: `
## HW4 #4(d–g): Ridge Regression as Bayes

$\\mathbf{y} = \\mu\\mathbf{1} + \\boldsymbol{\\varepsilon}$, $\\boldsymbol{\\varepsilon} \\sim N_n(\\mathbf{0}, \\sigma^2 I)$, prior $\\mu \\sim N(0, \\tau^2)$.

**(d) Posterior**:

$$\\mu \\mid \\mathbf{y} \\sim N\\!\\left(\\frac{n\\tau^2}{\\sigma^2 + n\\tau^2}\\bar{y},\\;\\frac{\\sigma^2\\tau^2}{\\sigma^2 + n\\tau^2}\\right)$$

Posterior mean: $E(\\mu|\\mathbf{y}) = \\dfrac{n\\tau^2}{\\sigma^2 + n\\tau^2}\\bar{y}$.

**(e)** Matching to the ridge estimator $\\hat{\\mu}_\\lambda = \\dfrac{n\\bar{y}}{n + \\lambda^2}$: set $E(\\mu|\\mathbf{y}) = \\hat{\\mu}_\\lambda$. This requires $\\tau^2 = \\sigma^2/\\lambda^2$.

**(f)** The posterior variance $\\text{Var}(\\mu|\\mathbf{y}) = \\dfrac{\\sigma^2\\tau^2}{\\sigma^2 + n\\tau^2}$ conditions on $\\mathbf{y}$ and equals the Bayes MSE only under the prior — it is **not** the same as the frequentist MSE of $E(\\mu|\\mathbf{y})$.

**(g) Bayes risk**:

$$r(\\pi) = E_{\\mathbf{y}}[\\text{Var}(\\mu|\\mathbf{y})] = \\frac{\\sigma^2\\tau^2}{\\sigma^2 + n\\tau^2}$$

(constant in $\\mathbf{y}$, so the expectation is trivial).

---

## HW5 #2: Beta-Binomial Bayes Estimation

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} \\text{Bernoulli}(p)$. Prior: $p \\sim \\text{Beta}(1/2, 1/2)$ (Jeffreys prior).

**(a)** MLE: $\\hat{p}_{\\text{ML}} = \\bar{X}$.

**(b) Posterior**: $p \\mid \\mathbf{X} \\sim \\text{Beta}\\!\\left(\\sum x_i + 1/2,\\; n - \\sum x_i + 1/2\\right)$.

**(c) Posterior mean**:

$$\\hat{p}_B = \\frac{\\sum x_i + 1/2}{n + 1}$$

**(d) MSE comparison**:

$$\\text{MSE}(\\hat{p}_{\\text{ML}}) = \\frac{p(1-p)}{n}$$

For the Bayes estimator:

$$\\text{Var}(\\hat{p}_B) = \\frac{np(1-p)}{(n+1)^2}, \\qquad \\text{Bias}(\\hat{p}_B) = \\frac{1/2 - p}{n+1}$$

$$\\text{MSE}(\\hat{p}_B) = \\frac{np(1-p)}{(n+1)^2} + \\frac{(1/2 - p)^2}{(n+1)^2}$$

The ratio $\\text{MSE}(\\hat{p}_B)/\\text{MSE}(\\hat{p}_{\\text{ML}})$ can be plotted as a function of $p$ to compare.
`,
    },
    {
      id: 'evaluating-estimators',
      title: 'Evaluating Estimators: MSE, Bias, UMVUE',
      section: '7.3',
      content: `
## Definition: Bias and Mean Squared Error

For an estimator $W$ of $\\tau(\\theta)$:

- **Bias**: $\\text{Bias}_\\theta(W) = E_\\theta(W) - \\tau(\\theta)$
- **Mean Squared Error**: $\\text{MSE}_\\theta(W) = E_\\theta[(W - \\tau(\\theta))^2]$
- **Key identity**: $\\text{MSE} = \\text{Var}(W) + [\\text{Bias}(W)]^2$

An estimator is **unbiased** if $\\text{Bias}_\\theta(W) = 0$ for all $\\theta$.

---

## Definition: Best Unbiased Estimator (UMVUE)

An estimator $W^*$ is the **uniformly minimum variance unbiased estimator** (UMVUE) of $\\tau(\\theta)$ if:
1. $E_\\theta(W^*) = \\tau(\\theta)$ for all $\\theta$ (unbiased)
2. For any other unbiased estimator $W$: $\\text{Var}_\\theta(W^*) \\leq \\text{Var}_\\theta(W)$ for all $\\theta$

---

## Theorem 7.3.9: Cramér-Rao Lower Bound

If $W(\\mathbf{X})$ is any estimator with $E_\\theta(W) = \\tau(\\theta)$, then under regularity conditions:

$$\\text{Var}_\\theta(W) \\geq \\frac{[\\tau'(\\theta)]^2}{nI(\\theta)}$$

where $I(\\theta) = E\\left[-\\frac{\\partial^2}{\\partial\\theta^2}\\log f(X|\\theta)\\right]$ is the **Fisher information** in a single observation.

---

## Definition: Fisher Information

$$I(\\theta) = E_\\theta\\left[\\left(\\frac{\\partial}{\\partial\\theta}\\log f(X|\\theta)\\right)^2\\right] = -E_\\theta\\left[\\frac{\\partial^2}{\\partial\\theta^2}\\log f(X|\\theta)\\right]$$

For $n$ iid observations, the total information is $nI(\\theta)$.

---

## Theorem 7.3.17: Rao-Blackwell Theorem

If $W$ is an unbiased estimator and $T$ is sufficient, then $\\phi(T) = E(W|T)$ is:
1. Unbiased
2. $\\text{Var}(\\phi(T)) \\leq \\text{Var}(W)$ for all $\\theta$

---

## Theorem 7.3.23: Lehmann-Scheffé Theorem

If $T$ is a **complete sufficient** statistic and $\\phi(T)$ is unbiased for $\\tau(\\theta)$, then $\\phi(T)$ is the UMVUE of $\\tau(\\theta)$.
`,
      examples: `
## Example: Cramér-Rao Bound for Normal Mean

For $X_i \\sim N(\\mu, \\sigma^2)$, the Fisher information is:

$$I(\\mu) = -E\\left[\\frac{\\partial^2}{\\partial\\mu^2}\\left(-\\frac{(X-\\mu)^2}{2\\sigma^2}\\right)\\right] = \\frac{1}{\\sigma^2}$$

The CRLB for unbiased estimators of $\\mu$ is $\\frac{1}{n/\\sigma^2} = \\frac{\\sigma^2}{n}$.

Since $\\text{Var}(\\bar{X}) = \\sigma^2/n$, the sample mean $\\bar{X}$ achieves the CRLB and is the UMVUE.

---

## Example: UMVUE via Lehmann-Scheffé

For $X_i \\sim \\text{Poisson}(\\lambda)$, $T = \\sum X_i$ is complete sufficient. An unbiased estimator of $\\lambda$ based on $T$ is $T/n = \\bar{X}$. By Lehmann-Scheffé, $\\bar{X}$ is the UMVUE.

To find UMVUE of $e^{-\\lambda} = P(X = 0)$: need $\\phi(T)$ with $E[\\phi(T)] = e^{-\\lambda}$. This gives $\\phi(t) = ((n-1)/n)^t$.
`,
      notes: `
## Instructor Notes

### MSE Decomposition
$$\\text{MSE}(\\hat{\\theta}) = \\text{Var}(\\hat{\\theta}) + [\\text{Bias}(\\hat{\\theta})]^2$$

A biased estimator can have smaller MSE than an unbiased one! (Example: $S^2$ vs $\\hat{\\sigma}^2 = \\frac{n-1}{n+1}S^2$)

### Cramér-Rao Lower Bound
Under regularity conditions, for unbiased $\\hat{\\theta}$:
$$\\text{Var}(\\hat{\\theta}) \\geq \\frac{1}{nI_X(\\theta)}$$
where $I_X(\\theta) = E\\left[\\left(\\frac{\\partial}{\\partial\\theta}\\ln f(X;\\theta)\\right)^2\\right] = -E\\left[\\frac{\\partial^2}{\\partial\\theta^2}\\ln f(X;\\theta)\\right]$.

### Score Function Properties
$S(\\theta; X) = \\frac{\\partial}{\\partial\\theta}\\ln f(X;\\theta)$ satisfies $E[S] = 0$ and $\\text{Var}(S) = I_X(\\theta)$.

### From Lecture: UMVUE vs BLUE vs MLE
- **UMVUE**: Best among all unbiased estimators (may not exist)
- **BLUE**: Best among linear unbiased estimators ($\\bar{X}$ for the mean)
- **MLE**: Asymptotically efficient but may be biased in finite samples
- A biased estimator with smaller MSE may be preferable (depends on loss function)

### Rao-Blackwell Theorem
If $\\hat{\\theta}$ is unbiased and $T$ is sufficient, then $\\tilde{\\theta} = E[\\hat{\\theta}|T]$ is unbiased with $\\text{Var}(\\tilde{\\theta}) \\leq \\text{Var}(\\hat{\\theta})$.

### Risk, Loss, and Decision Theory
- **Loss** $L(\\theta, \\hat{\\theta})$: penalty for error (e.g., squared error, absolute error)
- **Risk** $R(\\hat{\\theta}, \\theta) = E_\\theta[L(\\theta, \\hat{\\theta})]$: expected loss — function of $\\theta$
- **Minimax**: minimize worst-case risk
- **Bayes risk**: average risk under a prior
- An admissible estimator with constant risk is minimax (James-Stein for $d>2$!)
`,
      homework: `
## HW4 #3(e): MSE of Uniform MLE Family

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} U(\\theta - 1/2,\\; \\theta + 1/2)$. Recall $\\hat{\\theta}_\\alpha = (1-\\alpha)X_{(n)} + \\alpha X_{(1)} + \\alpha - 1/2$.

$E[\\hat{\\theta}_\\alpha]$ and $\\text{Var}[\\hat{\\theta}_\\alpha]$ are computed via the joint distribution of $(X_{(1)}, X_{(n)})$ from $U(\\theta-1/2,\\theta+1/2)$. The optimal choice is $\\alpha = 1/2$, giving the **midrange**:

$$\\hat{\\theta}_{1/2} = \\frac{X_{(1)} + X_{(n)}}{2}$$

---

## HW4 #4(b–c): Ridge Regression MSE

$\\hat{\\mu}_{\\text{ML}} = \\bar{Y}$, $\\hat{\\mu}_\\lambda = \\dfrac{n\\bar{Y}}{n + \\lambda^2}$.

$$\\text{MSE}(\\hat{\\mu}_{\\text{ML}}) = \\frac{\\sigma^2}{n}$$

$$\\text{MSE}(\\hat{\\mu}_\\lambda) = \\frac{\\sigma^2 n}{(n+\\lambda^2)^2} + \\frac{\\mu^2 \\lambda^4}{(n+\\lambda^2)^2}$$

$\\text{MSE}(\\hat{\\mu}_\\lambda) < \\text{MSE}(\\hat{\\mu}_{\\text{ML}})$ iff:

$$\\mu^2 < \\frac{\\sigma^2(2n + \\lambda^2)}{n\\lambda^2}$$

---

## HW5 #3: Fisher Information and CRLB for Normal

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} N(\\mu, \\sigma^2)$.

**(a) Fisher information matrix** (parametrized by $(\\mu, \\sigma^2)$):

$$I_X(\\mu, \\sigma^2) = \\begin{pmatrix} 1/\\sigma^2 & 0 \\\\ 0 & 1/(2\\sigma^4) \\end{pmatrix}$$

**(b) CR bound** for $(\\bar{X}, S^2)$: since $g(\\mu,\\sigma^2) = (\\mu, \\sigma^2)$, $Dg = I_2$ and the bound is

$$\\text{Cov} \\geq \\frac{1}{n}I^{-1} = \\begin{pmatrix} \\sigma^2/n & 0 \\\\ 0 & 2\\sigma^4/n \\end{pmatrix}$$

**(c)** $\\text{Var}(\\bar{X}) = \\sigma^2/n$ **achieves** the bound. $\\text{Var}(S^2) = 2\\sigma^4/(n-1) > 2\\sigma^4/n$, does **not** achieve the bound.

---

## HW5 #4: Zero-Mean Normal — CRLB Attainment

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} N(0, \\sigma^2)$.

**(a)** $I(\\sigma^2) = 1/(2\\sigma^4)$, so $\\text{CRLB} = 2\\sigma^4/n$.

**(b)** $S^2 = \\frac{1}{n}\\sum X_i^2$ is unbiased ($E[X_i^2] = \\sigma^2$). Since $nS^2/\\sigma^2 \\sim \\chi^2_n$, $\\text{Var}(S^2) = 2\\sigma^4/n$. This **achieves the CRLB**.

**(c)** $\\hat{\\sigma}^2 = \\frac{1}{n+2}\\sum X_i^2$. Bias $= -2\\sigma^2/(n+2)$.

$$\\text{MSE}(\\hat{\\sigma}^2) = \\text{Var} + \\text{Bias}^2 = \\frac{2n\\sigma^4}{(n+2)^2} + \\frac{4\\sigma^4}{(n+2)^2} = \\frac{2\\sigma^4}{n+2} < \\frac{2\\sigma^4}{n} = \\text{MSE}(S^2)$$

A biased estimator can have **smaller MSE** than the UMVUE.

---

## HW5 #5: Risk Functions for Normal Mean

$X_1, \\ldots, X_5 \\overset{\\text{iid}}{\\sim} N(\\mu, 1)$, $\\hat{\\mu} = \\bar{X}$.

**(a)** $L = I_{|\\mu - \\hat{\\mu}| > 1/3}$ (0-1 loss):

$$R(\\mu) = P(|\\bar{X} - \\mu| > 1/3) = 2\\Phi(-\\sqrt{5}/3) \\approx 2\\Phi(-0.745) \\approx 0.456$$

**(b)** $L = |\\mu - \\hat{\\mu}|/3$ (scaled absolute loss):

$$R(\\mu) = \\frac{1}{3}E|\\bar{X} - \\mu| = \\frac{1}{3}\\sqrt{\\frac{2}{5\\pi}}$$

**(c)** Asymmetric loss $L = (\\bar{X}-\\mu)^2 I(\\bar{X} \\leq \\mu) + |\\bar{X}-\\mu|\\,I(\\bar{X} > \\mu)$:

$$R(\\mu) = E[(\\bar{X}-\\mu)^2 I(\\bar{X} \\leq \\mu)] + E[|\\bar{X}-\\mu|\\,I(\\bar{X} > \\mu)]$$

computed via half-normal moments of $\\bar{X} - \\mu \\sim N(0, 1/5)$.

---

## HW5 #7: Ridge vs MLE — MSE Comparison

$\\hat{\\mu}_{\\text{ML}} = \\bar{Y}$, $\\hat{\\mu}_\\lambda = n\\bar{Y}/(n + \\lambda^2)$.

$$\\text{MSE}(\\hat{\\mu}_{\\text{ML}}) = \\frac{\\sigma^2}{n}, \\qquad \\text{MSE}(\\hat{\\mu}_\\lambda) = \\frac{\\sigma^2 n}{(n+\\lambda^2)^2} + \\frac{\\mu^2\\lambda^4}{(n+\\lambda^2)^2}$$

Ridge beats MLE iff:

$$\\mu^2 < \\frac{\\sigma^2(2n + \\lambda^2)}{n\\lambda^2}$$

When $|\\mu|$ is small relative to $\\sigma$, the bias-variance tradeoff favors ridge.
`,
    },
  ],
};
