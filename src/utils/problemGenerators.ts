function randInt(a: number, b: number) {
  return a + Math.floor(Math.random() * (b - a + 1));
}

function randChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function round(x: number, d = 4) {
  const f = Math.pow(10, d);
  return Math.round(x * f) / f;
}

export interface GeneratedProblem {
  prompt: string;
  answer: number;
  tolerance: number;
  solution: string;
}

// ── Chapter 5: Sample Mean / Variance ────────────────────────────────────

export function genSampleMeanVar(): GeneratedProblem {
  const n = randInt(5, 50);
  const mu = randInt(-10, 10);
  const sigma2 = randInt(1, 20);
  const varXbar = round(sigma2 / n);

  return {
    prompt: `Let $X_1, \\ldots, X_{${n}}$ be iid with mean $\\mu = ${mu}$ and variance $\\sigma^2 = ${sigma2}$. Compute $\\text{Var}(\\bar{X})$.`,
    answer: varXbar,
    tolerance: 0.001,
    solution: `$\\text{Var}(\\bar{X}) = \\sigma^2/n = ${sigma2}/${n} = ${varXbar}$`,
  };
}

export function genNormalSamplingDist(): GeneratedProblem {
  const n = randInt(4, 30);
  const df = n - 1;

  return {
    prompt: `Let $X_1, \\ldots, X_{${n}} \\sim N(\\mu, \\sigma^2)$. What are the degrees of freedom for $\\frac{(n-1)S^2}{\\sigma^2}$?`,
    answer: df,
    tolerance: 0,
    solution: `$\\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1} = \\chi^2_{${df}}$, so the degrees of freedom are $${df}$.`,
  };
}

// ── Chapter 6: Exponential Family ────────────────────────────────────────

export function genExpFamilySuffStat(): GeneratedProblem {
  const families = [
    { name: 'Poisson(\\lambda)', T: '\\sum X_i', answerK: 1 },
    { name: 'Exponential(\\beta)', T: '\\sum X_i', answerK: 1 },
    { name: 'N(\\mu, \\sigma_0^2) \\text{ with } \\sigma_0^2 \\text{ known}', T: '\\sum X_i', answerK: 1 },
    { name: 'Bernoulli(p)', T: '\\sum X_i', answerK: 1 },
    { name: 'N(\\mu, \\sigma^2) \\text{ both unknown}', T: '(\\sum X_i,\\, \\sum X_i^2)', answerK: 2 },
  ];

  const fam = randChoice(families);
  return {
    prompt: `For $X_1, \\ldots, X_n \\sim ${fam.name}$, how many components does the minimal sufficient statistic have?`,
    answer: fam.answerK,
    tolerance: 0,
    solution: `This is a ${fam.answerK === 1 ? '1' : '2'}-parameter exponential family. The sufficient statistic is $${fam.T}$ (${fam.answerK} component${fam.answerK > 1 ? 's' : ''}).`,
  };
}

// ── Chapter 7: MLE Computation ───────────────────────────────────────────

export function genMLE_Normal(): GeneratedProblem {
  const n = randInt(5, 20);
  const values: number[] = [];
  const mu0 = randInt(0, 10);
  for (let i = 0; i < n; i++) {
    values.push(mu0 + randInt(-5, 5));
  }
  const xbar = round(values.reduce((a, b) => a + b, 0) / n);

  return {
    prompt: `Given the sample $\\{${values.join(', ')}\\}$ from $N(\\mu, \\sigma^2)$, compute the MLE of $\\mu$.`,
    answer: xbar,
    tolerance: 0.01,
    solution: `The MLE of $\\mu$ is $\\bar{X} = \\frac{1}{${n}}\\sum X_i = ${xbar}$.`,
  };
}

export function genMLE_Exponential(): GeneratedProblem {
  const n = randInt(4, 12);
  const trueRate = 1 + Math.random() * 4;
  const values: number[] = [];
  for (let i = 0; i < n; i++) {
    values.push(round(-Math.log(Math.random()) / trueRate, 2));
  }
  const xbar = round(values.reduce((a, b) => a + b, 0) / n, 4);
  const mleRate = round(1 / xbar, 4);

  return {
    prompt: `Given the sample $\\{${values.join(', ')}\\}$ from $\\text{Exp}(\\lambda)$ (rate parameterization, $f(x) = \\lambda e^{-\\lambda x}$), compute the MLE of $\\lambda$.`,
    answer: mleRate,
    tolerance: 0.05,
    solution: `$\\hat{\\lambda}_{MLE} = 1/\\bar{X} = 1/${xbar} = ${mleRate}$.`,
  };
}

export function genFisherInfo(): GeneratedProblem {
  const families = [
    { name: 'Bernoulli(p)', paramLabel: 'p', genParam: () => round(0.1 + Math.random() * 0.8, 2), info: (p: number) => round(1 / (p * (1 - p)), 4) },
    { name: 'Poisson(\\lambda)', paramLabel: '\\lambda', genParam: () => randInt(1, 10), info: (l: number) => round(1 / l, 4) },
    { name: 'Exponential(\\lambda)', paramLabel: '\\lambda', genParam: () => randInt(1, 5), info: (l: number) => round(1 / (l * l), 4) },
  ];

  const fam = randChoice(families);
  const param = fam.genParam();
  const info = fam.info(param);

  return {
    prompt: `Compute the Fisher information $I(${fam.paramLabel})$ for a single observation from $${fam.name}$ at $${fam.paramLabel} = ${param}$.`,
    answer: info,
    tolerance: 0.01,
    solution: `For $${fam.name}$, $I(${fam.paramLabel}) = ${info}$ at $${fam.paramLabel} = ${param}$.`,
  };
}

// ── Chapter 8: Hypothesis Testing ────────────────────────────────────────

export function genTestCriticalValue(): GeneratedProblem {
  const alphas = [0.01, 0.05, 0.10];
  const zValues: Record<number, number> = { 0.01: 2.576, 0.05: 1.96, 0.10: 1.645 };
  const alpha = randChoice(alphas);
  const z = zValues[alpha];

  return {
    prompt: `For a two-sided $Z$-test at significance level $\\alpha = ${alpha}$, what is the critical value $z_{\\alpha/2}$?`,
    answer: z,
    tolerance: 0.01,
    solution: `For $\\alpha = ${alpha}$, $\\alpha/2 = ${alpha / 2}$. From the standard normal table, $z_{${alpha / 2}} = ${z}$.`,
  };
}

export function genPowerComputation(): GeneratedProblem {
  const n = randChoice([16, 25, 36, 49, 64, 100]);
  const sigma = randInt(2, 8);
  const mu0 = randInt(10, 30);
  const mu1 = mu0 + randInt(1, 5);
  const z_alpha = 1.96;

  const se = sigma / Math.sqrt(n);
  const zStat = round((mu1 - mu0) / se, 4);
  const power = round(normalCdf(zStat - z_alpha), 4);

  return {
    prompt: `Test $H_0\\!: \\mu = ${mu0}$ vs $H_1\\!: \\mu > ${mu0}$ at $\\alpha = 0.05$ (one-sided). With $n = ${n}$, $\\sigma = ${sigma}$, compute the power at $\\mu_1 = ${mu1}$.\n\n*(Use $z_{0.05} = 1.645$.)*`,
    answer: power,
    tolerance: 0.02,
    solution: `Power $= P(Z > z_{\\alpha} - \\frac{\\mu_1 - \\mu_0}{\\sigma/\\sqrt{n}}) = P(Z > 1.645 - ${round(zStat, 3)}) = \\Phi(${round(zStat - 1.645, 3)}) \\approx ${power}$.`,
  };
}

// ── Chapter 9: Confidence Intervals ──────────────────────────────────────

export function genCIWidth(): GeneratedProblem {
  const n = randChoice([16, 25, 36, 49, 64, 100]);
  const sigma = randInt(2, 10);
  const z = 1.96;
  const width = round(2 * z * sigma / Math.sqrt(n), 4);

  return {
    prompt: `Compute the total width of a 95% confidence interval for $\\mu$ with $\\sigma = ${sigma}$ and $n = ${n}$.\n\n*(Use $z_{0.025} = 1.96$.)*`,
    answer: width,
    tolerance: 0.01,
    solution: `Width $= 2 z_{\\alpha/2} \\frac{\\sigma}{\\sqrt{n}} = 2 \\times 1.96 \\times \\frac{${sigma}}{\\sqrt{${n}}} = 2 \\times 1.96 \\times ${round(sigma / Math.sqrt(n), 4)} = ${width}$.`,
  };
}

export function genSampleSizeForCI(): GeneratedProblem {
  const sigma = randInt(2, 10);
  const w = randInt(1, 5);
  const z = 1.96;
  const n = Math.ceil((2 * z * sigma / w) ** 2);

  return {
    prompt: `How many observations are needed so that a 95% CI for $\\mu$ has total width at most $${w}$, given $\\sigma = ${sigma}$?\n\n*(Use $z_{0.025} = 1.96$.)*`,
    answer: n,
    tolerance: 0,
    solution: `$n \\ge \\left(\\frac{2 \\times 1.96 \\times ${sigma}}{${w}}\\right)^2 = \\left(${round(2 * 1.96 * sigma / w, 2)}\\right)^2 = ${round((2 * 1.96 * sigma / w) ** 2, 2)}$. Round up: $n = ${n}$.`,
  };
}

// ── Chapter 10: Delta Method ─────────────────────────────────────────────

export function genDeltaMethod(): GeneratedProblem {
  const transforms = [
    { g: 'g(x) = x^2', gPrime: (mu: number) => 2 * mu, label: 'x^2', gPrimeLabel: '2\\mu' },
    { g: 'g(x) = 1/x', gPrime: (mu: number) => -1 / (mu * mu), label: '1/x', gPrimeLabel: '-1/\\mu^2' },
    { g: 'g(x) = \\sqrt{x}', gPrime: (mu: number) => 1 / (2 * Math.sqrt(mu)), label: '\\sqrt{x}', gPrimeLabel: '1/(2\\sqrt{\\mu})' },
    { g: 'g(x) = \\log(x)', gPrime: (mu: number) => 1 / mu, label: '\\log(x)', gPrimeLabel: '1/\\mu' },
  ];

  const t = randChoice(transforms);
  const mu = randInt(2, 8);
  const sigma2 = randInt(1, 10);
  const gPrimeVal = t.gPrime(mu);
  const asymVar = round(sigma2 * gPrimeVal * gPrimeVal, 4);

  return {
    prompt: `Let $\\sqrt{n}(\\bar{X} - ${mu}) \\xrightarrow{d} N(0, ${sigma2})$. Using the delta method with $${t.g}$, what is the asymptotic variance of $\\sqrt{n}(g(\\bar{X}) - g(${mu}))$?`,
    answer: asymVar,
    tolerance: 0.01,
    solution: `$g'(\\mu) = ${t.gPrimeLabel}$ evaluated at $\\mu = ${mu}$ gives $g'(${mu}) = ${round(gPrimeVal, 4)}$.\n\nAsymptotic variance $= \\sigma^2 [g'(\\mu)]^2 = ${sigma2} \\times (${round(gPrimeVal, 4)})^2 = ${asymVar}$.`,
  };
}

function normalCdf(x: number): number {
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
  const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x) / Math.sqrt(2);
  const t = 1.0 / (1.0 + p * x);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return 0.5 * (1.0 + sign * y);
}
