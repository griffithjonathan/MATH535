export interface QuizQuestion {
  id: string;
  topicId: string;
  chapterId: string;
  type: 'multiple-choice' | 'true-false';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const quizzes: QuizQuestion[] = [
  // ═══ Chapter 5: Properties of a Random Sample ═══

  // Topic: basic-sampling
  {
    id: 'q-5-01', topicId: 'basic-sampling', chapterId: 'ch05',
    type: 'true-false',
    prompt: '$\\bar{X}$ is always an unbiased estimator of $\\mu$, regardless of the population distribution.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'By linearity of expectation, $E(\\bar{X}) = \\frac{1}{n}\\sum E(X_i) = \\mu$ whenever the mean exists, regardless of the distribution shape.',
  },
  {
    id: 'q-5-02', topicId: 'basic-sampling', chapterId: 'ch05',
    type: 'multiple-choice',
    prompt: 'If $X_1, \\ldots, X_n$ are iid with variance $\\sigma^2$, what is $\\text{Var}(\\bar{X})$?',
    options: ['$\\sigma^2$', '$\\sigma^2 / n$', '$\\sigma^2 / n^2$', '$n\\sigma^2$'],
    correctIndex: 1,
    explanation: '$\\text{Var}(\\bar{X}) = \\text{Var}\\left(\\frac{1}{n}\\sum X_i\\right) = \\frac{1}{n^2} \\cdot n\\sigma^2 = \\sigma^2/n$.',
  },
  {
    id: 'q-5-03', topicId: 'basic-sampling', chapterId: 'ch05',
    type: 'multiple-choice',
    prompt: 'Which of the following is NOT a statistic?',
    options: ['$\\bar{X}$', '$S^2$', '$(X_1 - \\mu)/\\sigma$', '$X_{(1)} + X_{(n)}$'],
    correctIndex: 2,
    explanation: 'A statistic cannot depend on unknown parameters. $(X_1 - \\mu)/\\sigma$ involves the unknown $\\mu$ and $\\sigma$.',
  },

  // Topic: sampling-normal
  {
    id: 'q-5-04', topicId: 'sampling-normal', chapterId: 'ch05',
    type: 'true-false',
    prompt: 'If $X_i \\sim N(\\mu, \\sigma^2)$, then $\\bar{X}$ and $S^2$ are independent.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'This is a fundamental property specific to the normal distribution (Theorem 5.3.1). It does NOT hold in general.',
  },
  {
    id: 'q-5-05', topicId: 'sampling-normal', chapterId: 'ch05',
    type: 'multiple-choice',
    prompt: 'For a normal sample, $\\frac{(n-1)S^2}{\\sigma^2}$ follows which distribution?',
    options: ['$N(0,1)$', '$t_{n-1}$', '$\\chi^2_{n-1}$', '$F_{1, n-1}$'],
    correctIndex: 2,
    explanation: 'This is a direct consequence of Theorem 5.3.1: $(n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$.',
  },
  {
    id: 'q-5-06', topicId: 'sampling-normal', chapterId: 'ch05',
    type: 'multiple-choice',
    prompt: 'The Student $t$ distribution with $\\nu$ degrees of freedom arises as:',
    options: [
      '$Z / \\sqrt{V/\\nu}$ where $Z \\sim N(0,1)$, $V \\sim \\chi^2_\\nu$, independent',
      '$V / Z$ where $Z \\sim N(0,1)$, $V \\sim \\chi^2_\\nu$',
      '$Z \\cdot \\sqrt{V/\\nu}$ where $Z \\sim N(0,1)$, $V \\sim \\chi^2_\\nu$',
      '$Z + V/\\nu$ where $Z \\sim N(0,1)$, $V \\sim \\chi^2_\\nu$',
    ],
    correctIndex: 0,
    explanation: 'By definition, $T = Z / \\sqrt{V/\\nu} \\sim t_\\nu$ when $Z$ and $V$ are independent.',
  },

  // Topic: order-statistics
  {
    id: 'q-5-07', topicId: 'order-statistics', chapterId: 'ch05',
    type: 'multiple-choice',
    prompt: 'For a sample of size $n$ from $\\text{Uniform}(0,1)$, what is $E(X_{(k)})$?',
    options: ['$k/n$', '$k/(n+1)$', '$(k-1)/n$', '$k/(n-1)$'],
    correctIndex: 1,
    explanation: 'For $\\text{Uniform}(0,1)$, $X_{(k)} \\sim \\text{Beta}(k, n-k+1)$, so $E(X_{(k)}) = k/(n+1)$.',
  },
  {
    id: 'q-5-08', topicId: 'order-statistics', chapterId: 'ch05',
    type: 'true-false',
    prompt: 'The range $R = X_{(n)} - X_{(1)}$ is always a sufficient statistic.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'The range is generally NOT sufficient. For example, for a normal sample, $(\\bar{X}, S^2)$ is sufficient, but the range alone is not.',
  },

  // Topic: convergence-clt
  {
    id: 'q-5-09', topicId: 'convergence-clt', chapterId: 'ch05',
    type: 'multiple-choice',
    prompt: 'Which mode of convergence is the strongest?',
    options: [
      'Convergence in distribution',
      'Convergence in probability',
      'Almost sure convergence',
      'Convergence in mean',
    ],
    correctIndex: 2,
    explanation: 'Almost sure $\\implies$ in probability $\\implies$ in distribution. Convergence in mean $\\implies$ in probability as well, but a.s. is the strongest standard mode.',
  },
  {
    id: 'q-5-10', topicId: 'convergence-clt', chapterId: 'ch05',
    type: 'true-false',
    prompt: 'The CLT requires the population to be normally distributed.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'The CLT applies to ANY distribution with finite variance. That is precisely what makes it so powerful.',
  },

  // ═══ Chapter 6: Sufficient Statistics ═══

  // Topic: sufficiency-factorization
  {
    id: 'q-6-01', topicId: 'sufficiency-factorization', chapterId: 'ch06',
    type: 'multiple-choice',
    prompt: 'The Factorization Theorem says $T$ is sufficient for $\\theta$ iff:',
    options: [
      '$f(\\mathbf{x}|\\theta) = g(T(\\mathbf{x}), \\theta) \\cdot h(\\mathbf{x})$',
      '$f(\\mathbf{x}|\\theta) = g(\\mathbf{x}) \\cdot h(\\theta)$',
      '$f(\\mathbf{x}|\\theta) = g(T(\\mathbf{x})) \\cdot h(\\mathbf{x}, \\theta)$',
      '$E[T(\\mathbf{X})] = \\theta$',
    ],
    correctIndex: 0,
    explanation: 'The key requirement is that the likelihood factors into a piece depending on the data only through $T$ and $\\theta$, times a piece depending only on the data.',
  },
  {
    id: 'q-6-02', topicId: 'sufficiency-factorization', chapterId: 'ch06',
    type: 'true-false',
    prompt: 'A sufficient statistic always has the same dimension as the parameter.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'The entire sample $(X_1,\\ldots,X_n)$ is always sufficient (trivially). Dimension of $T$ can be larger than or smaller than $\\dim(\\theta)$.',
  },
  {
    id: 'q-6-03', topicId: 'sufficiency-factorization', chapterId: 'ch06',
    type: 'multiple-choice',
    prompt: 'For $X_1,\\ldots,X_n \\sim \\text{Poisson}(\\lambda)$, a sufficient statistic for $\\lambda$ is:',
    options: ['$X_1$', '$\\bar{X}$', '$\\sum X_i$', 'Both $\\bar{X}$ and $\\sum X_i$'],
    correctIndex: 3,
    explanation: 'By the Factorization Theorem, $\\sum X_i$ is sufficient. Since $\\bar{X}$ is a one-to-one function of $\\sum X_i$, it is also sufficient.',
  },

  // Topic: minimal-complete-ancillary
  {
    id: 'q-6-04', topicId: 'minimal-complete-ancillary', chapterId: 'ch06',
    type: 'multiple-choice',
    prompt: 'A statistic $S$ is ancillary if:',
    options: [
      'Its distribution depends on $\\theta$',
      'Its distribution does not depend on $\\theta$',
      'It is sufficient for $\\theta$',
      'It is unbiased for $\\theta$',
    ],
    correctIndex: 1,
    explanation: 'An ancillary statistic carries no information about $\\theta$ through its marginal distribution, but may carry information through its conditional relationship with sufficient statistics.',
  },
  {
    id: 'q-6-05', topicId: 'minimal-complete-ancillary', chapterId: 'ch06',
    type: 'true-false',
    prompt: "Basu's Theorem states that a complete sufficient statistic is independent of every ancillary statistic.",
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: "This is exactly Basu's Theorem — a powerful tool for proving independence.",
  },
  {
    id: 'q-6-06', topicId: 'minimal-complete-ancillary', chapterId: 'ch06',
    type: 'multiple-choice',
    prompt: 'Completeness of $T$ means:',
    options: [
      '$T$ is always unbiased',
      '$E_\\theta[g(T)] = 0$ for all $\\theta$ implies $g(T) = 0$ a.s.',
      '$T$ has minimum variance',
      '$T$ is a function of the MLE',
    ],
    correctIndex: 1,
    explanation: 'Completeness means the only unbiased estimator of zero based on $T$ is the zero function itself.',
  },

  // Topic: exponential-families
  {
    id: 'q-6-07', topicId: 'exponential-families', chapterId: 'ch06',
    type: 'multiple-choice',
    prompt: 'Which of these is NOT an exponential family?',
    options: ['$N(\\mu, \\sigma^2)$ (both unknown)', '$\\text{Uniform}(0, \\theta)$', '$\\text{Gamma}(\\alpha, \\beta)$', '$\\text{Binomial}(n, p)$, $n$ known'],
    correctIndex: 1,
    explanation: 'The $\\text{Uniform}(0, \\theta)$ is NOT an exponential family because the support $[0, \\theta]$ depends on the parameter.',
  },
  {
    id: 'q-6-08', topicId: 'exponential-families', chapterId: 'ch06',
    type: 'true-false',
    prompt: 'In a $k$-parameter exponential family, $T = (T_1, \\ldots, T_k)$ is always complete sufficient.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'For a full-rank $k$-parameter exponential family with natural parameter space containing an open set, the natural sufficient statistic is complete.',
  },

  // Topic: rao-blackwell
  {
    id: 'q-6-09', topicId: 'rao-blackwell', chapterId: 'ch06',
    type: 'multiple-choice',
    prompt: 'The Rao–Blackwell Theorem says that conditioning an unbiased estimator on a sufficient statistic:',
    options: [
      'Always increases variance',
      'Never increases variance (and usually decreases it)',
      'Makes it biased',
      'Has no effect on MSE',
    ],
    correctIndex: 1,
    explanation: 'By the conditional variance formula, $\\text{Var}(E[W|T]) \\le \\text{Var}(W)$, with equality only if $W$ is already a function of $T$.',
  },
  {
    id: 'q-6-10', topicId: 'rao-blackwell', chapterId: 'ch06',
    type: 'true-false',
    prompt: 'If $T$ is complete sufficient and $W$ is any unbiased estimator of $\\tau(\\theta)$, then $E[W|T]$ is the unique UMVUE.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'This is the Lehmann–Scheffé Theorem: the Rao–Blackwellized estimator through a complete sufficient statistic is the unique UMVUE.',
  },

  // ═══ Chapter 7: Point Estimation ═══

  // Topic: method-of-moments
  {
    id: 'q-7-01', topicId: 'method-of-moments', chapterId: 'ch07',
    type: 'multiple-choice',
    prompt: 'For a $\\text{Gamma}(\\alpha, \\beta)$ population with rate parameterization ($E = \\alpha/\\beta$), the MoM estimator of $\\alpha$ is:',
    options: [
      '$\\bar{X}^2 / S^2$',
      '$\\bar{X} / S^2$',
      '$S^2 / \\bar{X}$',
      '$\\bar{X}^2 / (m_2 - \\bar{X}^2)$',
    ],
    correctIndex: 3,
    explanation: 'MoM: $\\mu_1\' = \\alpha/\\beta$, $\\mu_2\' = \\alpha(\\alpha+1)/\\beta^2$. Solving gives $\\hat{\\alpha} = \\bar{X}^2/(m_2 - \\bar{X}^2)$.',
  },
  {
    id: 'q-7-02', topicId: 'method-of-moments', chapterId: 'ch07',
    type: 'true-false',
    prompt: 'MoM estimators are always consistent.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'By WLLN, sample moments converge in probability to population moments. By the continuous mapping theorem, MoM estimators are consistent.',
  },

  // Topic: mle
  {
    id: 'q-7-03', topicId: 'mle', chapterId: 'ch07',
    type: 'multiple-choice',
    prompt: 'The invariance property of MLE means:',
    options: [
      'MLE is always unbiased',
      'If $\\hat{\\theta}$ is MLE of $\\theta$, then $g(\\hat{\\theta})$ is MLE of $g(\\theta)$',
      'MLE does not depend on the parameterization',
      'MLE is always consistent',
    ],
    correctIndex: 1,
    explanation: 'Invariance: for any function $g$, $\\widehat{g(\\theta)} = g(\\hat{\\theta}_{MLE})$. This does NOT mean MLE is unbiased.',
  },
  {
    id: 'q-7-04', topicId: 'mle', chapterId: 'ch07',
    type: 'true-false',
    prompt: 'The MLE is always an unbiased estimator.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'Counterexample: for $N(\\mu, \\sigma^2)$, the MLE of $\\sigma^2$ is $\\frac{1}{n}\\sum(X_i - \\bar{X})^2$, which has bias $-\\sigma^2/n$.',
  },
  {
    id: 'q-7-05', topicId: 'mle', chapterId: 'ch07',
    type: 'multiple-choice',
    prompt: 'For $X_1,\\ldots,X_n \\sim \\text{Uniform}(0, \\theta)$, the MLE of $\\theta$ is:',
    options: ['$\\bar{X}$', '$2\\bar{X}$', '$X_{(n)}$', '$X_{(n)} + X_{(1)}$'],
    correctIndex: 2,
    explanation: 'The likelihood is $(1/\\theta^n) I(X_{(n)} \\le \\theta)$, which is maximized by taking $\\theta$ as small as possible while $\\ge X_{(n)}$. So $\\hat{\\theta} = X_{(n)}$.',
  },

  // Topic: bayes
  {
    id: 'q-7-06', topicId: 'bayes', chapterId: 'ch07',
    type: 'multiple-choice',
    prompt: 'The Bayes estimator under squared-error loss is:',
    options: ['The posterior mode', 'The posterior mean', 'The posterior median', 'The MLE'],
    correctIndex: 1,
    explanation: 'Under squared-error loss, the Bayes estimator is $E(\\theta|\\mathbf{x})$, the posterior mean.',
  },
  {
    id: 'q-7-07', topicId: 'bayes', chapterId: 'ch07',
    type: 'true-false',
    prompt: 'A conjugate prior means the posterior is in the same family as the prior.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'By definition, a conjugate prior family is closed under sampling: prior in family F $\\implies$ posterior in family F.',
  },

  // Topic: evaluating-estimators
  {
    id: 'q-7-08', topicId: 'evaluating-estimators', chapterId: 'ch07',
    type: 'multiple-choice',
    prompt: '$MSE(\\hat{\\theta})$ equals:',
    options: [
      '$\\text{Var}(\\hat{\\theta})$',
      '$[\\text{Bias}(\\hat{\\theta})]^2$',
      '$\\text{Var}(\\hat{\\theta}) + [\\text{Bias}(\\hat{\\theta})]^2$',
      '$E[(\\hat{\\theta} - \\theta)]$',
    ],
    correctIndex: 2,
    explanation: 'The bias–variance decomposition: $MSE = \\text{Variance} + \\text{Bias}^2$.',
  },
  {
    id: 'q-7-09', topicId: 'evaluating-estimators', chapterId: 'ch07',
    type: 'multiple-choice',
    prompt: 'The Cramér–Rao Lower Bound gives:',
    options: [
      'An upper bound on the bias of any estimator',
      'A lower bound on the variance of any unbiased estimator',
      'The exact variance of the MLE',
      'A lower bound on the MSE of the MLE',
    ],
    correctIndex: 1,
    explanation: 'CRLB: $\\text{Var}(\\hat{\\theta}) \\ge 1/(nI(\\theta))$ for any unbiased estimator, where $I(\\theta)$ is Fisher information.',
  },
  {
    id: 'q-7-10', topicId: 'evaluating-estimators', chapterId: 'ch07',
    type: 'true-false',
    prompt: 'An estimator that achieves the Cramér–Rao bound is necessarily the UMVUE.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'If an unbiased estimator attains the CRLB, it has minimum variance among all unbiased estimators, hence it is the UMVUE.',
  },

  // ═══ Chapter 8: Hypothesis Testing ═══

  // Topic: testing-foundations
  {
    id: 'q-8-01', topicId: 'testing-foundations', chapterId: 'ch08',
    type: 'multiple-choice',
    prompt: 'The size of a test is:',
    options: [
      'The probability of rejecting $H_0$ when $H_1$ is true',
      '$\\sup_{\\theta \\in \\Theta_0} \\beta(\\theta)$ where $\\beta$ is the power function',
      'The probability of failing to reject $H_0$',
      '$1 - \\beta$',
    ],
    correctIndex: 1,
    explanation: 'The size is the supremum of the power function over the null parameter space — the worst-case Type I error rate.',
  },
  {
    id: 'q-8-02', topicId: 'testing-foundations', chapterId: 'ch08',
    type: 'true-false',
    prompt: 'A test with size $\\alpha = 0.05$ guarantees that the power is at least 0.95.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'Size controls the Type I error rate. Power depends on the alternative and can be much less than $1 - \\alpha$, especially for small effect sizes or small $n$.',
  },

  // Topic: lrt
  {
    id: 'q-8-03', topicId: 'lrt', chapterId: 'ch08',
    type: 'multiple-choice',
    prompt: 'The likelihood ratio statistic $\\lambda(\\mathbf{x})$ takes values in:',
    options: ['$(-\\infty, \\infty)$', '$[0, 1]$', '$(0, \\infty)$', '$[0, \\infty)$'],
    correctIndex: 1,
    explanation: 'Since $\\Theta_0 \\subseteq \\Theta$, the numerator $\\le$ denominator, so $0 \\le \\lambda(\\mathbf{x}) \\le 1$.',
  },
  {
    id: 'q-8-04', topicId: 'lrt', chapterId: 'ch08',
    type: 'multiple-choice',
    prompt: "Wilks' theorem states that under $H_0$ and regularity conditions:",
    options: [
      '$\\lambda \\to N(0,1)$',
      '$-2\\log\\lambda \\to \\chi^2_k$ where $k = \\dim(\\Theta) - \\dim(\\Theta_0)$',
      '$\\lambda \\to \\text{Uniform}(0,1)$',
      '$-2\\log\\lambda \\to t_k$',
    ],
    correctIndex: 1,
    explanation: "Wilks' theorem gives the asymptotic null distribution, enabling approximate LRT tests even when exact distributions are unavailable.",
  },

  // Topic: neyman-pearson
  {
    id: 'q-8-05', topicId: 'neyman-pearson', chapterId: 'ch08',
    type: 'multiple-choice',
    prompt: 'The Neyman–Pearson Lemma applies to:',
    options: [
      'Composite vs. composite hypotheses',
      'Simple vs. composite hypotheses',
      'Simple vs. simple hypotheses',
      'Any pair of hypotheses',
    ],
    correctIndex: 2,
    explanation: 'N-P Lemma gives the most powerful test for $H_0\\!: \\theta = \\theta_0$ vs $H_1\\!: \\theta = \\theta_1$ (both simple).',
  },
  {
    id: 'q-8-06', topicId: 'neyman-pearson', chapterId: 'ch08',
    type: 'true-false',
    prompt: 'A UMP test exists for every testing problem.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'UMP tests generally exist only for one-sided alternatives in families with monotone likelihood ratio. For two-sided tests, UMP usually does not exist.',
  },
  {
    id: 'q-8-07', topicId: 'neyman-pearson', chapterId: 'ch08',
    type: 'multiple-choice',
    prompt: 'A $p$-value of 0.03 means:',
    options: [
      'There is a 3% chance $H_0$ is true',
      'The probability of observing data as extreme or more extreme under $H_0$ is 0.03',
      'The power of the test is 0.97',
      'The Type II error rate is 0.03',
    ],
    correctIndex: 1,
    explanation: 'The $p$-value is the probability under $H_0$ of getting a test statistic as or more extreme than observed. It is NOT $P(H_0 \\text{ true})$.',
  },

  // Topic: classical-tests
  {
    id: 'q-8-08', topicId: 'classical-tests', chapterId: 'ch08',
    type: 'multiple-choice',
    prompt: 'For testing $H_0\\!: \\mu = \\mu_0$ vs $H_1\\!: \\mu \\ne \\mu_0$ with unknown $\\sigma^2$ from a normal population, the test statistic is:',
    options: [
      '$Z = (\\bar{X} - \\mu_0)/(\\sigma/\\sqrt{n})$',
      '$T = (\\bar{X} - \\mu_0)/(S/\\sqrt{n})$',
      '$\\chi^2 = (n-1)S^2/\\sigma_0^2$',
      '$F = S_1^2/S_2^2$',
    ],
    correctIndex: 1,
    explanation: 'With unknown $\\sigma$, we use $S$ in place of $\\sigma$, giving a $t$-statistic with $n-1$ degrees of freedom.',
  },

  // ═══ Chapter 9: Interval Estimation ═══

  // Topic: ci-foundations
  {
    id: 'q-9-01', topicId: 'ci-foundations', chapterId: 'ch09',
    type: 'true-false',
    prompt: 'A 95% confidence interval means there is a 95% probability that $\\theta$ is inside the interval.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'The parameter $\\theta$ is fixed (not random). The 95% refers to the long-run frequency: if we repeated the experiment, 95% of computed intervals would contain $\\theta$.',
  },
  {
    id: 'q-9-02', topicId: 'ci-foundations', chapterId: 'ch09',
    type: 'multiple-choice',
    prompt: 'The coverage probability of a confidence interval $[L, U]$ is:',
    options: [
      '$P(\\theta \\in [L, U])$',
      '$P_\\theta(L \\le \\theta \\le U)$ for all $\\theta$',
      '$E(U - L)$',
      'The power of the associated test',
    ],
    correctIndex: 1,
    explanation: 'The coverage probability is $\\inf_\\theta P_\\theta(\\theta \\in [L(\\mathbf{X}), U(\\mathbf{X})])$. The interval is random; $\\theta$ is fixed.',
  },

  // Topic: pivot-method
  {
    id: 'q-9-03', topicId: 'pivot-method', chapterId: 'ch09',
    type: 'multiple-choice',
    prompt: 'A pivot is a quantity $Q(\\mathbf{X}, \\theta)$ whose:',
    options: [
      'Expected value equals $\\theta$',
      'Distribution is known and does not depend on $\\theta$',
      'Variance is minimized',
      'Distribution depends only on $\\theta$',
    ],
    correctIndex: 1,
    explanation: 'A pivot has a completely known distribution (free of all parameters), allowing us to invert probability statements into confidence intervals.',
  },
  {
    id: 'q-9-04', topicId: 'pivot-method', chapterId: 'ch09',
    type: 'multiple-choice',
    prompt: 'To halve the width of a confidence interval for $\\mu$ (normal, $\\sigma$ known), you need to:',
    options: [
      'Double $n$',
      'Quadruple $n$',
      'Halve $\\alpha$',
      'Double $\\sigma$',
    ],
    correctIndex: 1,
    explanation: 'Width $\\propto 1/\\sqrt{n}$. To halve the width, multiply $n$ by 4.',
  },

  // Topic: ci-test-duality
  {
    id: 'q-9-05', topicId: 'ci-test-duality', chapterId: 'ch09',
    type: 'true-false',
    prompt: 'Every $1-\\alpha$ confidence interval can be derived from inverting a family of level-$\\alpha$ tests.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'This is the test-inversion method: the CI collects all parameter values $\\theta_0$ that would not be rejected by the corresponding level-$\\alpha$ test.',
  },
  {
    id: 'q-9-06', topicId: 'ci-test-duality', chapterId: 'ch09',
    type: 'multiple-choice',
    prompt: 'If $\\theta_0$ is inside a 95% CI, then the corresponding test of $H_0\\!: \\theta = \\theta_0$:',
    options: [
      'Rejects at $\\alpha = 0.05$',
      'Fails to reject at $\\alpha = 0.05$',
      'Has power 0.95',
      'Has $p$-value = 0.05',
    ],
    correctIndex: 1,
    explanation: 'By test-CI duality, $\\theta_0 \\in$ CI iff the test does not reject $H_0: \\theta = \\theta_0$ at level $\\alpha$.',
  },

  // Topic: bayesian-intervals
  {
    id: 'q-9-07', topicId: 'bayesian-intervals', chapterId: 'ch09',
    type: 'multiple-choice',
    prompt: 'A Bayesian credible interval differs from a frequentist CI because:',
    options: [
      'It is always wider',
      'It gives a direct probability statement about $\\theta$ given the data',
      'It does not depend on the data',
      'It always has higher coverage',
    ],
    correctIndex: 1,
    explanation: 'A credible interval has the interpretation: $P(\\theta \\in C | \\mathbf{x}) = 1 - \\alpha$. The parameter is treated as random.',
  },

  // ═══ Chapter 10: Asymptotic Evaluations ═══

  // Topic: delta-method
  {
    id: 'q-10-01', topicId: 'delta-method', chapterId: 'ch10',
    type: 'multiple-choice',
    prompt: 'If $\\sqrt{n}(\\bar{X} - \\mu) \\xrightarrow{d} N(0, \\sigma^2)$ and $g\'(\\mu) \\ne 0$, then $\\sqrt{n}(g(\\bar{X}) - g(\\mu))$ converges to:',
    options: [
      '$N(0, \\sigma^2)$',
      '$N(0, [g\'(\\mu)]^2 \\sigma^2)$',
      '$N(g\'(\\mu), \\sigma^2)$',
      '$N(0, g(\\sigma^2))$',
    ],
    correctIndex: 1,
    explanation: "The Delta Method: variance is multiplied by $[g'(\\mu)]^2$, the square of the derivative evaluated at the limit.",
  },
  {
    id: 'q-10-02', topicId: 'delta-method', chapterId: 'ch10',
    type: 'true-false',
    prompt: "When $g'(\\mu) = 0$, the first-order delta method gives a degenerate (zero variance) result, so you must use the second-order delta method.",
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: "When $g'(\\mu) = 0$, the first-order approximation vanishes. The second-order delta method gives $n(g(\\bar{X}) - g(\\mu)) \\to (\\sigma^2 g''(\\mu)/2)\\chi^2_1$.",
  },

  // Topic: mle-asymptotics
  {
    id: 'q-10-03', topicId: 'mle-asymptotics', chapterId: 'ch10',
    type: 'multiple-choice',
    prompt: 'The asymptotic variance of the MLE is:',
    options: [
      '$\\sigma^2/n$',
      '$1/(nI(\\theta))$',
      '$I(\\theta)/n$',
      '$1/I(\\theta)$',
    ],
    correctIndex: 1,
    explanation: '$\\sqrt{n}(\\hat{\\theta}_{MLE} - \\theta) \\xrightarrow{d} N(0, 1/I(\\theta))$, so the asymptotic variance of $\\hat{\\theta}_{MLE}$ is $1/(nI(\\theta))$.',
  },
  {
    id: 'q-10-04', topicId: 'mle-asymptotics', chapterId: 'ch10',
    type: 'true-false',
    prompt: 'The MLE is asymptotically efficient, meaning no consistent estimator has smaller asymptotic variance.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'The MLE achieves the CRLB asymptotically, making it the most efficient among regular estimators in large samples.',
  },

  // Topic: consistency-efficiency
  {
    id: 'q-10-05', topicId: 'consistency-efficiency', chapterId: 'ch10',
    type: 'multiple-choice',
    prompt: 'An estimator $\\hat{\\theta}_n$ is consistent if:',
    options: [
      '$E(\\hat{\\theta}_n) = \\theta$ for all $n$',
      '$\\hat{\\theta}_n \\xrightarrow{p} \\theta$',
      '$\\text{Var}(\\hat{\\theta}_n) = 0$',
      '$MSE(\\hat{\\theta}_n) = 0$',
    ],
    correctIndex: 1,
    explanation: 'Consistency means convergence in probability to the true value. Unbiasedness alone is not sufficient.',
  },
  {
    id: 'q-10-06', topicId: 'consistency-efficiency', chapterId: 'ch10',
    type: 'multiple-choice',
    prompt: '$ARE(\\hat{\\theta}_1, \\hat{\\theta}_2) = 3$ means:',
    options: [
      '$\\hat{\\theta}_1$ needs 3 times more observations to match $\\hat{\\theta}_2$',
      '$\\hat{\\theta}_2$ needs 3 times more observations to match $\\hat{\\theta}_1$',
      'Both are equally efficient',
      '$\\hat{\\theta}_1$ has 3 times the bias of $\\hat{\\theta}_2$',
    ],
    correctIndex: 1,
    explanation: '$ARE = V_2/V_1 = 3$ means $\\hat{\\theta}_1$ is 3 times more efficient; $\\hat{\\theta}_2$ needs 3x the sample size to match.',
  },

  // Topic: variance-stabilizing
  {
    id: 'q-10-07', topicId: 'variance-stabilizing', chapterId: 'ch10',
    type: 'multiple-choice',
    prompt: 'The variance-stabilizing transformation for $\\hat{p}$ (Binomial proportion) is:',
    options: ['$\\log(\\hat{p})$', '$\\sqrt{\\hat{p}}$', '$\\arcsin(\\sqrt{\\hat{p}})$', '$1/\\hat{p}$'],
    correctIndex: 2,
    explanation: 'For Binomial, $\\text{Var}(\\hat{p}) \\propto p(1-p)$. The transform $g(p) = \\arcsin(\\sqrt{p})$ stabilizes variance to approximately $1/(4n)$.',
  },
  {
    id: 'q-10-08', topicId: 'variance-stabilizing', chapterId: 'ch10',
    type: 'true-false',
    prompt: 'The variance-stabilizing transformation for a Poisson count $X$ is $\\sqrt{X}$.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'For Poisson with $\\text{Var}(X) = \\lambda = E(X)$, $g(x) = \\sqrt{x}$ gives approximately constant variance $1/4$ by the delta method.',
  },
];
