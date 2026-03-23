import type { Chapter } from '@/types';

export const ch08: Chapter = {
  id: 'ch08',
  number: 8,
  title: 'Hypothesis Testing',
  description: 'Likelihood ratio tests, Neyman-Pearson lemma, UMP tests, p-values, and power functions.',
  topics: [
    {
      id: 'lrt',
      title: 'Likelihood Ratio Tests',
      section: '8.2',
      content: `
## Definition: Hypothesis Testing Framework

- **Null hypothesis** $H_0$: the statement being tested
- **Alternative hypothesis** $H_1$: the complementary statement
- **Test statistic**: a function of the data used to decide
- **Rejection region** $R$: values of the test statistic that lead to rejecting $H_0$

---

## Definition: Likelihood Ratio Test

The **likelihood ratio test statistic** for testing $H_0: \\theta \\in \\Theta_0$ vs $H_1: \\theta \\in \\Theta_0^c$ is:

$$\\lambda(\\mathbf{x}) = \\frac{\\sup_{\\theta \\in \\Theta_0} L(\\theta|\\mathbf{x})}{\\sup_{\\theta \\in \\Theta} L(\\theta|\\mathbf{x})}$$

The **LRT rejection region** is $\\{\\mathbf{x} : \\lambda(\\mathbf{x}) \\leq c\\}$ where $c \\in [0,1]$.

Note: $0 \\leq \\lambda(\\mathbf{x}) \\leq 1$. Small values of $\\lambda$ indicate evidence against $H_0$.

---

## Definition: Type I Error, Type II Error, Power

| | $H_0$ true | $H_0$ false |
|--|-----------|------------|
| Reject $H_0$ | **Type I error** ($\\alpha$) | Correct (Power) |
| Fail to reject | Correct | **Type II error** ($\\beta$) |

- **Size**: $\\alpha = \\sup_{\\theta \\in \\Theta_0} P_\\theta(\\mathbf{X} \\in R)$
- **Power function**: $\\beta(\\theta) = P_\\theta(\\mathbf{X} \\in R)$
- **Power** = $1 - P(\\text{Type II error}) = \\beta(\\theta)$ for $\\theta \\in \\Theta_0^c$
`,
      examples: `
## Example: LRT for Normal Mean

Test $H_0: \\mu = \\mu_0$ vs $H_1: \\mu \\neq \\mu_0$ with $\\sigma^2$ known.

Under $H_0$: $\\sup_{\\mu = \\mu_0} L = L(\\mu_0)$.
Overall: $\\sup_\\mu L = L(\\bar{x})$.

$$\\lambda(\\mathbf{x}) = \\frac{L(\\mu_0)}{L(\\bar{x})} = \\exp\\left(-\\frac{n(\\bar{x}-\\mu_0)^2}{2\\sigma^2}\\right)$$

$\\lambda \\leq c$ iff $|\\bar{x} - \\mu_0| \\geq c'$, which is the familiar two-sided $z$-test.

---

## Example: LRT for Normal Variance

Test $H_0: \\sigma^2 = \\sigma_0^2$ vs $H_1: \\sigma^2 \\neq \\sigma_0^2$ with $\\mu$ unknown.

$$\\lambda = \\left(\\frac{n\\hat{\\sigma}^2}{\\sigma_0^2}\\right)^{n/2}\\exp\\left(-\\frac{n\\hat{\\sigma}^2 - n\\sigma_0^2}{2\\sigma_0^2}\\right)$$

This leads to a rejection region based on $\\chi^2 = (n-1)S^2/\\sigma_0^2$.
`,
      notes: `
## Instructor Notes

### The Likelihood Ratio Idea
Compare how well $H_0$ and the full model explain the data:
$$\\lambda(x) = \\frac{\\sup_{\\theta \\in \\Theta_0} L(\\theta|x)}{\\sup_{\\theta \\in \\Theta} L(\\theta|x)} \\leq 1$$

Small $\\lambda$ means $H_0$ fits much worse than the unrestricted model — reject $H_0$.

### Choosing the Cutoff
The rejection region $\\lambda(x) \\leq c$ must satisfy the size constraint:
$$\\sup_{\\theta \\in \\Theta_0} P_\\theta(\\lambda(X) \\leq c) = \\alpha$$

### From Lecture: LRT Recovers Classical Tests
| Setting | LRT gives |
|---|---|
| $N(\\mu, \\sigma^2_0)$, test $\\mu = \\mu_0$ | $z$-test |
| $N(\\mu, \\sigma^2)$ both unknown, test $\\mu = \\mu_0$ | $t$-test |
| Two normals, test $\\sigma_1^2 = \\sigma_2^2$ | $F$-test |

### Wilks' Theorem (Large-Sample LRT)
Under $H_0$: $-2\\ln\\lambda(X) \\xrightarrow{d} \\chi^2_k$ where $k = \\dim(\\Theta) - \\dim(\\Theta_0)$.
`,
      homework: `
## HW5 Problem 6: LRT for Normal Mean (Both Parameters Unknown)

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} N(\\mu, \\sigma^2)$, both $\\mu$ and $\\sigma^2$ unknown. Derive the LRT for $H_0: \\mu = \\mu_0$ vs $H_1: \\mu \\neq \\mu_0$.

**Solution:**

Under $H_0$: MLE of $\\sigma^2$ is $\\hat{\\sigma}_0^2 = \\frac{1}{n}\\sum_{i=1}^n (X_i - \\mu_0)^2$.

Overall MLEs: $\\hat{\\mu} = \\bar{X}$, $\\hat{\\sigma}^2 = \\frac{1}{n}\\sum_{i=1}^n (X_i - \\bar{X})^2$.

The LR statistic:

$$\\lambda(\\mathbf{x}) = \\left(\\frac{\\hat{\\sigma}^2}{\\hat{\\sigma}_0^2}\\right)^{n/2}$$

Reject when $\\lambda(\\mathbf{x}) \\leq c$. Since $\\hat{\\sigma}_0^2 = \\hat{\\sigma}^2 + (\\bar{X} - \\mu_0)^2$:

$$\\lambda = \\left(\\frac{1}{1 + t^2/(n-1)}\\right)^{n/2}$$

where $t = \\sqrt{n}(\\bar{X} - \\mu_0)/S$. The rejection region $\\lambda \\leq c$ is equivalent to $|t| \\geq c'$, which is the standard two-sided $t$-test with $n-1$ degrees of freedom.

---

## HW6 Problem 2: LRT for Shifted Exponential

$X_1, \\ldots, X_n \\overset{\\text{iid}}{\\sim} f(x; \\theta) = e^{-(x-\\theta)}I(x \\geq \\theta)$. Test $H_0: \\theta \\leq \\theta_0$ vs $H_1: \\theta > \\theta_0$.

**Solution:**

**(a)** The likelihood is $L(\\theta) = e^{n\\theta - \\sum x_i} \\cdot I(\\theta \\leq x_{(1)})$.

- Under $H_0$: $\\sup_{\\theta \\leq \\theta_0} L(\\theta) = e^{n \\min(\\theta_0, x_{(1)}) - \\sum x_i}$
- Overall: $\\hat{\\theta} = x_{(1)}$, so $L(x_{(1)}) = e^{n x_{(1)} - \\sum x_i}$

If $x_{(1)} > \\theta_0$: $\\lambda = e^{n\\theta_0 - nx_{(1)}} = e^{-n(x_{(1)} - \\theta_0)}$.

If $x_{(1)} \\leq \\theta_0$: $\\lambda = 1$ (no evidence against $H_0$).

Reject when $\\lambda$ is small, i.e., when $X_{(1)} > \\theta_0 + c$.

**(b)** For $\\alpha = 0.05$, $n = 15$: Under $H_0$ with $\\theta = \\theta_0$, let $Y_i = X_i - \\theta_0 \\sim \\text{Exp}(1)$. Then $Y_{(1)} \\sim \\text{Exp}(n)$.

$$P(Y_{(1)} > c) = e^{-nc} = 0.05 \\implies c = \\frac{-\\ln(0.05)}{15} = \\frac{2.996}{15} \\approx 0.1997$$

Rejection region: $X_{(1)} > \\theta_0 + 0.1997$.
`,
      interactive: 'HypothesisTestViz',
    },
    {
      id: 'neyman-pearson',
      title: 'Neyman-Pearson Lemma & Most Powerful Tests',
      section: '8.3.1',
      content: `
## Theorem 8.3.2: Neyman-Pearson Lemma

For testing $H_0: \\theta = \\theta_0$ vs $H_1: \\theta = \\theta_1$ (simple vs simple), the test that rejects $H_0$ when:

$$\\frac{f(\\mathbf{x}|\\theta_1)}{f(\\mathbf{x}|\\theta_0)} > k$$

is the **most powerful** (MP) test of size $\\alpha$, where $k$ is chosen so the test has size $\\alpha$.

Any test satisfying this condition is a most powerful test. The MP test maximizes power at $\\theta_1$ among all level-$\\alpha$ tests.

---

## Proof Sketch

For any other test $\\phi'$ with size $\\leq \\alpha$, we want to show power of NP test $\\geq$ power of $\\phi'$. The key step uses the fact that on the rejection region, $f(\\mathbf{x}|\\theta_1) > k \\cdot f(\\mathbf{x}|\\theta_0)$, and on the acceptance region, $f(\\mathbf{x}|\\theta_1) \\leq k \\cdot f(\\mathbf{x}|\\theta_0)$.
`,
      examples: `
## Example: MP Test for Normal Mean (One-Sided)

$H_0: \\mu = \\mu_0$ vs $H_1: \\mu = \\mu_1 > \\mu_0$, $\\sigma^2$ known.

$$\\frac{f(\\mathbf{x}|\\mu_1)}{f(\\mathbf{x}|\\mu_0)} = \\exp\\left(\\frac{(\\mu_1-\\mu_0)\\sum x_i}{\\sigma^2} - \\frac{n(\\mu_1^2-\\mu_0^2)}{2\\sigma^2}\\right)$$

This is $> k$ iff $\\bar{x} > c$ (since $\\mu_1 > \\mu_0$). The MP test rejects when $\\bar{X} > \\mu_0 + z_\\alpha \\sigma/\\sqrt{n}$.

Since the rejection region doesn't depend on $\\mu_1$, this is also UMP for $H_1: \\mu > \\mu_0$.

---

## Example: Exponential

$H_0: \\lambda = 1$ vs $H_1: \\lambda = 2$ for $X_1, \\ldots, X_n \\sim \\text{Exp}(\\lambda)$.

$$\\frac{L(2)}{L(1)} = 2^n e^{-\\sum x_i} > k \\iff \\sum x_i < c$$

The MP test rejects when $\\sum X_i < c$ where $c$ is chosen so that $P_1(\\sum X_i < c) = \\alpha$.
`,
      notes: `
## Instructor Notes

### Neyman-Pearson Lemma
For simple $H_0: \\theta = \\theta_0$ vs $H_1: \\theta = \\theta_1$, the most powerful test rejects when:
$$\\frac{f(x|\\theta_1)}{f(x|\\theta_0)} > k$$

### UMP Tests
A test is **uniformly most powerful** (UMP) if it's most powerful for all $\\theta \\in \\Theta_1$. UMP tests exist for one-sided alternatives in exponential families.

### Monotone Likelihood Ratio
If the family has MLR in $T(x)$, then UMP level-$\\alpha$ tests exist for one-sided hypotheses using $T$ as the test statistic.
`,
      homework: '',
    },
    {
      id: 'ump-tests',
      title: 'Uniformly Most Powerful Tests',
      section: '8.3.2',
      content: `
## Definition: UMP Test

A test is **uniformly most powerful** (UMP) of size $\\alpha$ for $H_0: \\theta \\in \\Theta_0$ vs $H_1: \\theta \\in \\Theta_0^c$ if it is most powerful for every $\\theta_1 \\in \\Theta_0^c$.

---

## Theorem 8.3.17: Karlin-Rubin Theorem

If $T$ is a sufficient statistic with **monotone likelihood ratio** (MLR) in $T$, then for testing $H_0: \\theta \\leq \\theta_0$ vs $H_1: \\theta > \\theta_0$:

The UMP test rejects $H_0$ when $T > c$, where $P_{\\theta_0}(T > c) = \\alpha$.

---

## Definition: Monotone Likelihood Ratio

The family $\\{f(t|\\theta)\\}$ has **MLR** in $T(\\mathbf{x})$ if for $\\theta_2 > \\theta_1$:

$$\\frac{f(t|\\theta_2)}{f(t|\\theta_1)}$$

is a nondecreasing function of $t$.

Exponential families with natural parameter have MLR in the natural sufficient statistic.

---

## Important: UMP Tests May Not Exist

For two-sided alternatives $H_1: \\theta \\neq \\theta_0$, UMP tests typically do **not** exist. The NP test against $\\theta_1 > \\theta_0$ differs from the NP test against $\\theta_1 < \\theta_0$.
`,
      examples: `
## Example: UMP Test for Exponential Rate

$X_1, \\ldots, X_n \\sim \\text{Exp}(\\beta)$ (mean $\\beta$). Test $H_0: \\beta \\leq \\beta_0$ vs $H_1: \\beta > \\beta_0$.

$T = \\sum X_i$ is sufficient. Under $H_0$, $2T/\\beta_0 \\sim \\chi^2_{2n}$.

Since the exponential family has MLR in $T$, the UMP test rejects when $T > c$ where $P_{\\beta_0}(T > c) = \\alpha$.

---

## Example: No UMP for Two-Sided Normal

Testing $H_0: \\mu = \\mu_0$ vs $H_1: \\mu \\neq \\mu_0$: no UMP exists. The best test against $\\mu > \\mu_0$ rejects for large $\\bar{X}$, while the best against $\\mu < \\mu_0$ rejects for small $\\bar{X}$. No single test is best against both.
`,
      notes: `
## Instructor Notes

### Power Function
$\\beta(\\theta) = P_\\theta(X \\in R)$ where $R$ is the rejection region.

- $\\beta(\\theta)$ for $\\theta \\in \\Theta_0$ = P(Type I error) = false positive rate
- $1 - \\beta(\\theta)$ for $\\theta \\in \\Theta_1$ = P(Type II error) = false negative rate
- $\\beta(\\theta)$ for $\\theta \\in \\Theta_1$ = **power** = probability of detecting the alternative

### Size vs Level
- **Size**: $\\alpha = \\sup_{\\theta \\in \\Theta_0} \\beta(\\theta)$
- **Level**: test has level $\\alpha$ if size $\\leq \\alpha$

### From Lecture: The Coin Example
$X \\sim B(20, p)$, $H_0: p = 1/2$, reject if $|X-10| \\geq 6$.
- Size = $P_{1/2}(|X-10| \\geq 6) = 0.012$
- Power at $p = 0.8$: $P_{0.8}(|X-10| \\geq 6) \\approx 0.75$
`,
      homework: '',
    },
    {
      id: 'p-values',
      title: 'P-Values and Power',
      section: '8.3.4',
      content: `
## Definition: P-Value

The **p-value** is the smallest significance level $\\alpha$ at which we would reject $H_0$ given the observed data. Equivalently:

$$p\\text{-value} = \\sup_{\\theta \\in \\Theta_0} P_\\theta(T(\\mathbf{X}) \\geq T(\\mathbf{x}_{\\text{obs}}))$$

where $T$ is the test statistic and the inequality direction matches the rejection region.

---

## Theorem 8.3.27

A p-value $p(\\mathbf{X})$ is a valid p-value if $P_\\theta(p(\\mathbf{X}) \\leq \\alpha) \\leq \\alpha$ for all $\\theta \\in \\Theta_0$ and all $\\alpha \\in [0,1]$.

Under $H_0$ with a continuous test statistic, $p(\\mathbf{X}) \\sim \\text{Uniform}(0,1)$.

---

## Definition: Power Function

$$\\beta(\\theta) = P_\\theta(\\text{reject } H_0)$$

For a good test:
- $\\beta(\\theta)$ should be small (close to 0) for $\\theta \\in \\Theta_0$
- $\\beta(\\theta)$ should be large (close to 1) for $\\theta \\in \\Theta_0^c$

---

## Sample Size Determination

For a $z$-test of $H_0: \\mu = \\mu_0$ vs $H_1: \\mu = \\mu_1$ with $\\sigma$ known:

$$n = \\frac{(z_{\\alpha/2} + z_\\beta)^2 \\sigma^2}{(\\mu_1 - \\mu_0)^2}$$

achieves power $1-\\beta$ at the alternative $\\mu_1$ with significance $\\alpha$.
`,
      examples: `
## Example: Z-Test P-Value

Test $H_0: \\mu = 0$ vs $H_1: \\mu \\neq 0$ with $\\sigma = 1$, $n = 25$, $\\bar{x} = 0.45$.

$z = \\bar{x}/(\\sigma/\\sqrt{n}) = 0.45 \\cdot 5 = 2.25$

$p = 2P(Z > 2.25) = 2(0.0122) = 0.0244$

Reject at $\\alpha = 0.05$ since $p < 0.05$.

---

## Example: Power Calculation

Same setup. What is the power at $\\mu = 0.3$?

$$\\beta(0.3) = P\\left(|Z| > 1.96 \\;\\middle|\\; \\mu = 0.3\\right) = P\\left(Z > 1.96 - \\frac{0.3}{0.2}\\right) + P\\left(Z < -1.96 - 1.5\\right)$$
$$= P(Z > 0.46) + P(Z < -3.46) \\approx 0.323 + 0.0003 \\approx 0.323$$
`,
      notes: `
## Instructor Notes

### P-Value Definition
A p-value $p(X)$ is a test statistic satisfying:
1. $0 \\leq p(x) \\leq 1$ for all $x$
2. Under $H_0$: $P(p(X) \\leq \\alpha) \\leq \\alpha$ for all $\\alpha \\in (0,1)$

A valid p-value is (sub)uniform under $H_0$.

### Computing P-Values
If $T(X)$ is a test statistic where large values provide evidence against $H_0$:
$$p(x) = \\sup_{\\theta \\in \\Theta_0} P_\\theta(T(X) \\geq T(x))$$

### From Lecture: Warnings About P-Values
- P-values can be made arbitrarily small with large enough $n$ (by LLN)
- **Statistical significance $\\neq$ practical significance**
- The definition as "smallest $\\alpha$ that rejects" breaks down for non-nested rejection regions (HW6 Problem 3)
`,
      homework: `
## HW6 Problem 3: Discrete P-Values and Non-Nested Rejection Regions

$\\theta \\in \\{1, 2, 3\\}$, $X \\in \\{1, 2, 3, 4\\}$. Distribution table:

| | $X=1$ | $X=2$ | $X=3$ | $X=4$ |
|--|-------|-------|-------|-------|
| $\\theta=1$ | $2/13$ | $4/13$ | $3/13$ | $4/13$ |
| $\\theta=2$ | $4/13$ | $2/13$ | $1/13$ | $6/13$ |
| $\\theta=3$ | $4/13$ | $3/13$ | $2/13$ | $4/13$ |

$H_0: \\theta \\leq 2$. Three tests: $R_1: X \\in \\{1,3\\}$, $R_2: X \\in \\{1,2\\}$, $R_3: X \\in \\{1,2,3,4\\}$.

**Solution:**

**(a)** Size $\\alpha_i = \\sup_{\\theta \\in \\{1,2\\}} P_\\theta(X \\in R_i)$:

- $\\alpha_1$: $P_1(X \\in \\{1,3\\}) = 5/13$, $P_2(X \\in \\{1,3\\}) = 5/13$. So $\\alpha_1 = 5/13 \\approx 0.385$.
- $\\alpha_2$: $P_1(X \\in \\{1,2\\}) = 6/13$, $P_2(X \\in \\{1,2\\}) = 6/13$. So $\\alpha_2 = 6/13 \\approx 0.462$.
- $\\alpha_3 = 1$ (always rejects).

Ordering: $\\alpha_1 < \\alpha_2 < \\alpha_3$.

**(b)** For $X = 3$:

- $R_1$ rejects ($3 \\in \\{1,3\\}$ ✓)
- $R_2$ does **not** reject ($3 \\notin \\{1,2\\}$ ✗)
- $R_3$ rejects ($3 \\in \\{1,2,3,4\\}$ ✓)

So $H_0$ is rejected at size $\\alpha_1 \\approx 0.385$ and $\\alpha_3 = 1$, but **not** at the intermediate size $\\alpha_2 \\approx 0.462$. This demonstrates that the p-value defined as the "smallest $\\alpha$ at which we reject" is problematic when rejection regions are not nested — a critical issue for discrete test statistics.
`,
    },
  ],
};
