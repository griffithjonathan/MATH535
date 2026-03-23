export interface FormulaEntry {
  chapter: number;
  section: string;
  label: string;
  formula: string;
  conditions?: string;
  category: 'definition' | 'theorem' | 'distribution' | 'formula';
}

export const cheatsheet: FormulaEntry[] = [
  // ── Chapter 5: Properties of a Random Sample ──────────────────────────
  {
    chapter: 5, section: '5.1', label: 'Random Sample',
    formula: 'X_1, \\ldots, X_n \\text{ iid from } f(x)',
    conditions: 'Mutually independent, same marginal pdf/pmf',
    category: 'definition',
  },
  {
    chapter: 5, section: '5.2', label: 'Sample Mean',
    formula: '\\bar{X} = \\frac{1}{n}\\sum_{i=1}^n X_i',
    category: 'formula',
  },
  {
    chapter: 5, section: '5.2', label: 'Sample Variance',
    formula: 'S^2 = \\frac{1}{n-1}\\sum_{i=1}^n (X_i - \\bar{X})^2',
    conditions: 'Unbiased estimator of σ²',
    category: 'formula',
  },
  {
    chapter: 5, section: '5.2', label: 'E(X̄) and Var(X̄)',
    formula: 'E(\\bar{X}) = \\mu, \\quad \\text{Var}(\\bar{X}) = \\sigma^2/n',
    conditions: 'iid sample, finite variance',
    category: 'theorem',
  },
  {
    chapter: 5, section: '5.2', label: 'MGF of Sample Mean',
    formula: 'M_{\\bar{X}}(t) = \\left[M_X\\!\\left(\\frac{t}{n}\\right)\\right]^n',
    category: 'theorem',
  },
  {
    chapter: 5, section: '5.3', label: 'Normal Sampling (X̄ and S²)',
    formula: '\\bar{X} \\sim N(\\mu, \\sigma^2/n), \\quad \\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}',
    conditions: 'X_i iid N(μ, σ²); X̄ and S² are independent',
    category: 'theorem',
  },
  {
    chapter: 5, section: '5.3', label: 'Student t Distribution',
    formula: 'T = \\frac{\\bar{X} - \\mu}{S/\\sqrt{n}} \\sim t_{n-1}',
    conditions: 'Normal population',
    category: 'distribution',
  },
  {
    chapter: 5, section: '5.4', label: 'Order Statistic PDF',
    formula: 'f_{X_{(j)}}(x) = \\frac{n!}{(j-1)!(n-j)!} [F(x)]^{j-1}[1-F(x)]^{n-j} f(x)',
    category: 'formula',
  },
  {
    chapter: 5, section: '5.5', label: 'Central Limit Theorem',
    formula: '\\frac{\\bar{X} - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} N(0,1)',
    conditions: 'iid, finite variance, n → ∞',
    category: 'theorem',
  },
  {
    chapter: 5, section: '5.5', label: 'Convergence in Probability',
    formula: 'X_n \\xrightarrow{p} X \\iff P(|X_n - X| > \\varepsilon) \\to 0 \\text{ for all } \\varepsilon > 0',
    category: 'definition',
  },
  {
    chapter: 5, section: '5.5', label: 'WLLN',
    formula: '\\bar{X}_n \\xrightarrow{p} \\mu',
    conditions: 'iid, finite mean',
    category: 'theorem',
  },

  // ── Chapter 6: Sufficient Statistics ───────────────────────────────────
  {
    chapter: 6, section: '6.1', label: 'Sufficient Statistic',
    formula: 'P(\\mathbf{X} = \\mathbf{x} \\mid T(\\mathbf{X}) = t, \\theta) = P(\\mathbf{X} = \\mathbf{x} \\mid T(\\mathbf{X}) = t)',
    conditions: 'Conditional distribution of X|T does not depend on θ',
    category: 'definition',
  },
  {
    chapter: 6, section: '6.1', label: 'Factorization Theorem',
    formula: 'f(\\mathbf{x}|\\theta) = g(T(\\mathbf{x}), \\theta) \\cdot h(\\mathbf{x})',
    conditions: 'T is sufficient iff the likelihood factors this way',
    category: 'theorem',
  },
  {
    chapter: 6, section: '6.2', label: 'Minimal Sufficient Statistic',
    formula: '\\frac{f(\\mathbf{x}|\\theta)}{f(\\mathbf{y}|\\theta)} \\text{ is constant in } \\theta \\iff T(\\mathbf{x}) = T(\\mathbf{y})',
    conditions: 'Ratio of likelihoods test',
    category: 'theorem',
  },
  {
    chapter: 6, section: '6.2', label: 'Ancillary Statistic',
    formula: '\\text{Distribution of } S(\\mathbf{X}) \\text{ does not depend on } \\theta',
    category: 'definition',
  },
  {
    chapter: 6, section: '6.2', label: 'Complete Statistic',
    formula: 'E_\\theta[g(T)] = 0 \\text{ for all } \\theta \\implies P_\\theta(g(T) = 0) = 1 \\text{ for all } \\theta',
    category: 'definition',
  },
  {
    chapter: 6, section: '6.2', label: "Basu's Theorem",
    formula: 'T \\text{ complete sufficient} \\implies T \\perp\\!\\!\\!\\perp S \\text{ for every ancillary } S',
    category: 'theorem',
  },
  {
    chapter: 6, section: '6.3', label: 'Exponential Family (1-param)',
    formula: 'f(x|\\theta) = h(x)\\, c(\\theta)\\, \\exp\\!\\bigl(\\eta(\\theta)\\, T(x)\\bigr)',
    conditions: 'T(X) = ΣT(Xᵢ) is complete sufficient',
    category: 'definition',
  },
  {
    chapter: 6, section: '6.3', label: 'Exponential Family (k-param)',
    formula: 'f(x|\\boldsymbol{\\theta}) = h(x)\\, c(\\boldsymbol{\\theta})\\, \\exp\\!\\left(\\sum_{j=1}^k \\eta_j(\\boldsymbol{\\theta})\\, T_j(x)\\right)',
    category: 'definition',
  },

  // ── Chapter 7: Point Estimation ────────────────────────────────────────
  {
    chapter: 7, section: '7.1', label: 'Method of Moments',
    formula: 'm_j = \\frac{1}{n}\\sum_{i=1}^n X_i^j = E(X^j), \\quad j = 1,\\ldots,k',
    conditions: 'Equate sample and population moments; solve for parameters',
    category: 'definition',
  },
  {
    chapter: 7, section: '7.2', label: 'MLE',
    formula: '\\hat{\\theta}_{\\text{MLE}} = \\arg\\max_\\theta L(\\theta|\\mathbf{x}) = \\arg\\max_\\theta \\ell(\\theta|\\mathbf{x})',
    conditions: 'Maximize the likelihood (or log-likelihood)',
    category: 'definition',
  },
  {
    chapter: 7, section: '7.2', label: 'Invariance of MLE',
    formula: '\\widehat{\\tau(\\theta)} = \\tau(\\hat{\\theta}_{\\text{MLE}})',
    conditions: 'For any function τ',
    category: 'theorem',
  },
  {
    chapter: 7, section: '7.2', label: 'Bayes Estimator',
    formula: '\\hat{\\theta}_B = E(\\theta \\mid \\mathbf{x}) = \\frac{\\int \\theta\\, f(\\mathbf{x}|\\theta)\\,\\pi(\\theta)\\,d\\theta}{\\int f(\\mathbf{x}|\\theta)\\,\\pi(\\theta)\\,d\\theta}',
    conditions: 'Posterior mean minimizes squared-error loss',
    category: 'formula',
  },
  {
    chapter: 7, section: '7.3', label: 'Mean Squared Error',
    formula: 'MSE(\\hat{\\theta}) = \\text{Var}(\\hat{\\theta}) + [\\text{Bias}(\\hat{\\theta})]^2',
    category: 'formula',
  },
  {
    chapter: 7, section: '7.3', label: 'UMVUE',
    formula: '\\text{Var}(\\hat{\\theta}^*) \\le \\text{Var}(\\tilde{\\theta}) \\text{ for all unbiased } \\tilde{\\theta}',
    conditions: 'Uniformly minimum variance unbiased estimator',
    category: 'definition',
  },
  {
    chapter: 7, section: '7.3', label: 'Cramér–Rao Lower Bound',
    formula: '\\text{Var}(\\hat{\\theta}) \\ge \\frac{[d\\,E(\\hat{\\theta})/d\\theta]^2}{n\\,I(\\theta)}',
    category: 'theorem',
  },
  {
    chapter: 7, section: '7.3', label: 'Fisher Information',
    formula: 'I(\\theta) = E\\!\\left[-\\frac{\\partial^2}{\\partial\\theta^2}\\log f(X|\\theta)\\right] = E\\!\\left[\\left(\\frac{\\partial}{\\partial\\theta}\\log f(X|\\theta)\\right)^{\\!2}\\right]',
    category: 'formula',
  },
  {
    chapter: 7, section: '7.3', label: 'Rao–Blackwell Theorem',
    formula: 'E[\\hat{\\theta} \\mid T] \\text{ has } MSE \\le MSE(\\hat{\\theta})',
    conditions: 'T sufficient; condition any unbiased estimator on T to improve it',
    category: 'theorem',
  },

  // ── Chapter 8: Hypothesis Testing ──────────────────────────────────────
  {
    chapter: 8, section: '8.1', label: 'Type I and II Errors',
    formula: '\\alpha = P(\\text{Reject } H_0 \\mid H_0 \\text{ true}), \\quad \\beta = P(\\text{Fail to reject } H_0 \\mid H_1 \\text{ true})',
    category: 'definition',
  },
  {
    chapter: 8, section: '8.1', label: 'Power Function',
    formula: '\\beta(\\theta) = P_\\theta(\\mathbf{X} \\in R)',
    conditions: 'R = rejection region; β(θ) = P(reject H₀) as function of θ',
    category: 'definition',
  },
  {
    chapter: 8, section: '8.2', label: 'Likelihood Ratio Test',
    formula: '\\lambda(\\mathbf{x}) = \\frac{\\sup_{\\theta \\in \\Theta_0} L(\\theta|\\mathbf{x})}{\\sup_{\\theta \\in \\Theta} L(\\theta|\\mathbf{x})}',
    conditions: 'Reject H₀ when λ(x) ≤ c',
    category: 'definition',
  },
  {
    chapter: 8, section: '8.2', label: 'Wilks\' Theorem',
    formula: '-2\\log\\lambda(\\mathbf{X}) \\xrightarrow{d} \\chi^2_k',
    conditions: 'Under H₀, large n; k = dim(Θ) − dim(Θ₀)',
    category: 'theorem',
  },
  {
    chapter: 8, section: '8.3', label: 'Neyman–Pearson Lemma',
    formula: '\\text{Reject } H_0 \\text{ when } \\frac{f(\\mathbf{x}|\\theta_1)}{f(\\mathbf{x}|\\theta_0)} > k',
    conditions: 'Most powerful test for simple vs. simple at level α',
    category: 'theorem',
  },
  {
    chapter: 8, section: '8.3', label: 'UMP Test',
    formula: '\\text{A test that is most powerful for every } \\theta \\in \\Theta_1',
    conditions: 'Exists for one-sided tests of MLR families',
    category: 'definition',
  },
  {
    chapter: 8, section: '8.3', label: 'p-value',
    formula: 'p(\\mathbf{x}) = \\sup_{\\theta \\in \\Theta_0} P_\\theta(T \\ge t_{\\text{obs}})',
    conditions: 'Reject H₀ iff p ≤ α',
    category: 'definition',
  },

  // ── Chapter 9: Interval Estimation ─────────────────────────────────────
  {
    chapter: 9, section: '9.1', label: 'Confidence Interval',
    formula: 'P_\\theta(L(\\mathbf{X}) \\le \\theta \\le U(\\mathbf{X})) \\ge 1 - \\alpha \\quad \\forall \\theta',
    conditions: 'Coverage probability at least 1 − α',
    category: 'definition',
  },
  {
    chapter: 9, section: '9.2', label: 'Pivot Method',
    formula: 'Q(\\mathbf{X}, \\theta) \\text{ has a distribution free of } \\theta',
    conditions: 'Invert the pivot to get a CI',
    category: 'definition',
  },
  {
    chapter: 9, section: '9.2', label: 'Normal Mean CI (σ known)',
    formula: '\\bar{X} \\pm z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}',
    category: 'formula',
  },
  {
    chapter: 9, section: '9.2', label: 'Normal Mean CI (σ unknown)',
    formula: '\\bar{X} \\pm t_{n-1,\\,\\alpha/2} \\cdot \\frac{S}{\\sqrt{n}}',
    category: 'formula',
  },
  {
    chapter: 9, section: '9.2', label: 'Normal Variance CI',
    formula: '\\left(\\frac{(n-1)S^2}{\\chi^2_{n-1,\\,\\alpha/2}},\\; \\frac{(n-1)S^2}{\\chi^2_{n-1,\\,1-\\alpha/2}}\\right)',
    category: 'formula',
  },
  {
    chapter: 9, section: '9.3', label: 'CI ↔ Test Duality',
    formula: 'C(\\mathbf{x}) = \\{\\theta_0 : \\text{test does not reject } H_0\\!: \\theta = \\theta_0 \\text{ at level } \\alpha\\}',
    conditions: 'A 1−α CI collects all θ₀ not rejected by the α-level test',
    category: 'theorem',
  },
  {
    chapter: 9, section: '9.3', label: 'Sample Size for CI Width',
    formula: 'n \\ge \\left(\\frac{2z_{\\alpha/2}\\sigma}{w}\\right)^{\\!2}',
    conditions: 'w = desired total width of the CI',
    category: 'formula',
  },

  // ── Chapter 10: Asymptotic Evaluations ─────────────────────────────────
  {
    chapter: 10, section: '10.1', label: 'Delta Method',
    formula: '\\sqrt{n}\\bigl(g(\\bar{X}) - g(\\mu)\\bigr) \\xrightarrow{d} N\\!\\left(0,\\, \\sigma^2 [g\'(\\mu)]^2\\right)',
    conditions: "g differentiable, g'(μ) ≠ 0",
    category: 'theorem',
  },
  {
    chapter: 10, section: '10.1', label: 'Second-Order Delta Method',
    formula: 'n\\bigl(g(\\bar{X}) - g(\\mu)\\bigr) \\xrightarrow{d} \\frac{\\sigma^2 g\'\'(\\mu)}{2}\\,\\chi^2_1',
    conditions: "When g'(μ) = 0, g''(μ) ≠ 0",
    category: 'theorem',
  },
  {
    chapter: 10, section: '10.1', label: 'MLE Asymptotic Normality',
    formula: '\\sqrt{n}(\\hat{\\theta}_{\\text{MLE}} - \\theta) \\xrightarrow{d} N\\!\\left(0,\\, \\frac{1}{I(\\theta)}\\right)',
    conditions: 'Regularity conditions; MLE is asymptotically efficient',
    category: 'theorem',
  },
  {
    chapter: 10, section: '10.1', label: 'Variance-Stabilizing Transform',
    formula: 'g(x) = \\int \\frac{1}{\\sigma(x)}\\,dx \\implies \\text{Var}(g(\\bar{X})) \\approx \\frac{1}{n}',
    conditions: 'Achieves approximately constant variance',
    category: 'formula',
  },
  {
    chapter: 10, section: '10.3', label: 'Consistency of MLE',
    formula: '\\hat{\\theta}_{\\text{MLE}} \\xrightarrow{p} \\theta_0',
    conditions: 'Under regularity conditions',
    category: 'theorem',
  },
  {
    chapter: 10, section: '10.4', label: 'Asymptotic Relative Efficiency',
    formula: 'ARE(\\hat{\\theta}_1, \\hat{\\theta}_2) = \\frac{\\text{Var}(\\hat{\\theta}_2)}{\\text{Var}(\\hat{\\theta}_1)}',
    conditions: 'Compare two consistent estimators; ARE > 1 means θ̂₁ is better',
    category: 'definition',
  },

  // ── Common Distributions Quick Reference ───────────────────────────────
  {
    chapter: 5, section: 'Ref', label: 'Normal(μ, σ²)',
    formula: 'E = \\mu,\\; V = \\sigma^2,\\; M(t) = e^{\\mu t + \\sigma^2 t^2/2}',
    category: 'distribution',
  },
  {
    chapter: 5, section: 'Ref', label: 'Gamma(α, β)',
    formula: 'E = \\alpha/\\beta,\\; V = \\alpha/\\beta^2,\\; M(t) = (1 - t/\\beta)^{-\\alpha}',
    conditions: 'β = rate parameterization',
    category: 'distribution',
  },
  {
    chapter: 5, section: 'Ref', label: 'Beta(α, β)',
    formula: 'E = \\frac{\\alpha}{\\alpha+\\beta},\\; V = \\frac{\\alpha\\beta}{(\\alpha+\\beta)^2(\\alpha+\\beta+1)}',
    category: 'distribution',
  },
  {
    chapter: 5, section: 'Ref', label: 'χ²(k)',
    formula: 'E = k,\\; V = 2k,\\; \\text{Gamma}(k/2,\\, 1/2)',
    category: 'distribution',
  },
  {
    chapter: 5, section: 'Ref', label: 'Exponential(λ)',
    formula: 'E = 1/\\lambda,\\; V = 1/\\lambda^2,\\; M(t) = \\lambda/(\\lambda - t)',
    category: 'distribution',
  },
  {
    chapter: 5, section: 'Ref', label: 'Poisson(λ)',
    formula: 'E = \\lambda,\\; V = \\lambda,\\; M(t) = e^{\\lambda(e^t - 1)}',
    category: 'distribution',
  },
  {
    chapter: 5, section: 'Ref', label: 'Binomial(n, p)',
    formula: 'E = np,\\; V = np(1-p),\\; M(t) = (pe^t + 1-p)^n',
    category: 'distribution',
  },
];
