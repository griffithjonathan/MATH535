const LANCZOS_COEFFICIENTS = [
  76.18009172947146, -86.50532032941677, 24.01409824083091,
  -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5,
];

export function gammaLn(z: number): number {
  let x = z;
  let y = z;
  let tmp = x + 5.5;
  tmp -= (x + 0.5) * Math.log(tmp);
  let ser = 1.000000000190015;
  for (let j = 0; j < 6; j++) {
    ser += LANCZOS_COEFFICIENTS[j] / ++y;
  }
  return -tmp + Math.log((2.5066282746310005 * ser) / x);
}

export function gamma(z: number): number {
  return Math.exp(gammaLn(z));
}

export function beta(a: number, b: number): number {
  return Math.exp(gammaLn(a) + gammaLn(b) - gammaLn(a + b));
}

export function normalPDF(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

export function normalCDF(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

export function erf(x: number): number {
  const t = 1.0 / (1.0 + 0.3275911 * Math.abs(x));
  const y =
    1.0 -
    (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t *
      Math.exp(-x * x);
  return x >= 0 ? y : -y;
}

export function gammaPDF(x: number, alpha: number, betaParam: number): number {
  if (x <= 0) return 0;
  return (
    (Math.pow(betaParam, alpha) / gamma(alpha)) *
    Math.pow(x, alpha - 1) *
    Math.exp(-betaParam * x)
  );
}

export function betaPDF(x: number, a: number, b: number): number {
  if (x <= 0 || x >= 1) return 0;
  return (
    (Math.pow(x, a - 1) * Math.pow(1 - x, b - 1)) / beta(a, b)
  );
}

export function chiSquaredPDF(x: number, k: number): number {
  return gammaPDF(x, k / 2, 0.5);
}

export function tPDF(x: number, nu: number): number {
  return (
    (gamma((nu + 1) / 2) / (Math.sqrt(nu * Math.PI) * gamma(nu / 2))) *
    Math.pow(1 + (x * x) / nu, -(nu + 1) / 2)
  );
}

export function fPDF(x: number, d1: number, d2: number): number {
  if (x <= 0) return 0;
  const num =
    Math.pow(d1 / d2, d1 / 2) *
    Math.pow(x, d1 / 2 - 1) *
    Math.pow(1 + (d1 * x) / d2, -(d1 + d2) / 2);
  const den = beta(d1 / 2, d2 / 2);
  return num / den;
}

export function exponentialPDF(x: number, lambda: number): number {
  if (x < 0) return 0;
  return lambda * Math.exp(-lambda * x);
}

export function uniformPDF(x: number, a: number, b: number): number {
  if (x < a || x > b) return 0;
  return 1 / (b - a);
}

export function linspace(start: number, end: number, n: number): number[] {
  const step = (end - start) / (n - 1);
  return Array.from({ length: n }, (_, i) => start + step * i);
}

export function randomNormal(mu = 0, sigma = 1): number {
  const u1 = Math.random();
  const u2 = Math.random();
  return mu + sigma * Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

export function randomExponential(lambda: number): number {
  return -Math.log(Math.random()) / lambda;
}

export function randomUniform(a: number, b: number): number {
  return a + Math.random() * (b - a);
}

export function sampleMean(data: number[]): number {
  return data.reduce((s, x) => s + x, 0) / data.length;
}

export function sampleVariance(data: number[]): number {
  const mean = sampleMean(data);
  return data.reduce((s, x) => s + (x - mean) ** 2, 0) / (data.length - 1);
}

export function quantileNormal(p: number): number {
  if (p <= 0) return -Infinity;
  if (p >= 1) return Infinity;
  if (p === 0.5) return 0;

  const a = [
    -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.383577518672690e2, -3.066479806614716e1, 2.506628277459239e0,
  ];
  const b = [
    -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ];
  const d = [
    7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996,
    3.754408661907416,
  ];

  const pLow = 0.02425;
  const pHigh = 1 - pLow;
  let q: number, r: number;

  if (p < pLow) {
    q = Math.sqrt(-2 * Math.log(p));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  } else if (p <= pHigh) {
    q = p - 0.5;
    r = q * q;
    return (
      ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
    );
  } else {
    q = Math.sqrt(-2 * Math.log(1 - p));
    return (
      -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
}
