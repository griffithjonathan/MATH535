import { useState, useMemo } from 'react';
import { Chart } from '@/components/ui/Chart';
import { SliderControl } from '@/components/ui/SliderControl';
import {
  normalPDF, gammaPDF, betaPDF, chiSquaredPDF, tPDF, fPDF,
  exponentialPDF, linspace,
} from '@/utils/distributions';

type DistFamily = 'normal' | 'gamma' | 'beta' | 'chi-squared' | 't' | 'F' | 'exponential';

interface DistConfig {
  label: string;
  params: { key: string; label: string; min: number; max: number; step: number; default: number }[];
  pdf: (x: number, params: Record<string, number>) => number;
  xRange: (params: Record<string, number>) => [number, number];
}

const distributions: Record<DistFamily, DistConfig> = {
  normal: {
    label: 'Normal',
    params: [
      { key: 'mu', label: 'μ (mean)', min: -5, max: 5, step: 0.1, default: 0 },
      { key: 'sigma', label: 'σ (std dev)', min: 0.1, max: 5, step: 0.1, default: 1 },
    ],
    pdf: (x, p) => normalPDF(x, p.mu, p.sigma),
    xRange: (p) => [p.mu - 4 * p.sigma, p.mu + 4 * p.sigma],
  },
  gamma: {
    label: 'Gamma',
    params: [
      { key: 'alpha', label: 'α (shape)', min: 0.1, max: 10, step: 0.1, default: 2 },
      { key: 'beta', label: 'β (rate)', min: 0.1, max: 5, step: 0.1, default: 1 },
    ],
    pdf: (x, p) => gammaPDF(x, p.alpha, p.beta),
    xRange: (p) => [0, Math.max(10, (p.alpha + 3 * Math.sqrt(p.alpha)) / p.beta)],
  },
  beta: {
    label: 'Beta',
    params: [
      { key: 'alpha', label: 'α', min: 0.1, max: 10, step: 0.1, default: 2 },
      { key: 'beta', label: 'β', min: 0.1, max: 10, step: 0.1, default: 5 },
    ],
    pdf: (x, p) => betaPDF(x, p.alpha, p.beta),
    xRange: () => [0.001, 0.999],
  },
  'chi-squared': {
    label: 'Chi-Squared',
    params: [
      { key: 'k', label: 'k (degrees of freedom)', min: 1, max: 30, step: 1, default: 5 },
    ],
    pdf: (x, p) => chiSquaredPDF(x, p.k),
    xRange: (p) => [0, Math.max(15, p.k + 4 * Math.sqrt(2 * p.k))],
  },
  t: {
    label: "Student's t",
    params: [
      { key: 'nu', label: 'ν (degrees of freedom)', min: 1, max: 50, step: 1, default: 5 },
    ],
    pdf: (x, p) => tPDF(x, p.nu),
    xRange: () => [-5, 5],
  },
  F: {
    label: 'F',
    params: [
      { key: 'd1', label: 'd₁ (numerator df)', min: 1, max: 30, step: 1, default: 5 },
      { key: 'd2', label: 'd₂ (denominator df)', min: 1, max: 30, step: 1, default: 10 },
    ],
    pdf: (x, p) => fPDF(x, p.d1, p.d2),
    xRange: () => [0.01, 6],
  },
  exponential: {
    label: 'Exponential',
    params: [
      { key: 'lambda', label: 'λ (rate)', min: 0.1, max: 5, step: 0.1, default: 1 },
    ],
    pdf: (x, p) => exponentialPDF(x, p.lambda),
    xRange: (p) => [0, 5 / p.lambda],
  },
};

export default function DistributionExplorer() {
  const [family, setFamily] = useState<DistFamily>('normal');
  const config = distributions[family];

  const [params, setParams] = useState<Record<string, number>>(() =>
    Object.fromEntries(config.params.map(p => [p.key, p.default]))
  );

  const handleFamilyChange = (f: DistFamily) => {
    setFamily(f);
    const newConfig = distributions[f];
    setParams(Object.fromEntries(newConfig.params.map(p => [p.key, p.default])));
  };

  const plotData = useMemo(() => {
    const [xMin, xMax] = config.xRange(params);
    const xs = linspace(xMin, xMax, 400);
    const ys = xs.map(x => config.pdf(x, params));
    return { xs, ys };
  }, [config, params]);

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Distribution Explorer</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        Choose a distribution family and adjust parameters to see the PDF update in real time.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <Chart
            data={[
              {
                x: plotData.xs,
                y: plotData.ys,
                type: 'scatter',
                mode: 'lines',
                fill: 'tozeroy',
                fillcolor: 'rgba(59,130,246,0.15)',
                line: { color: '#3b82f6', width: 2.5 },
                hovertemplate: 'x = %{x:.3f}<br>f(x) = %{y:.4f}<extra></extra>',
              },
            ]}
            layout={{
              height: 400,
              margin: { t: 30, r: 30, b: 50, l: 60 },
              xaxis: { title: 'x', gridcolor: '#334155', zerolinecolor: '#475569' },
              yaxis: { title: 'f(x)', gridcolor: '#334155', zerolinecolor: '#475569' },
              paper_bgcolor: 'rgba(0,0,0,0)',
              plot_bgcolor: 'rgba(0,0,0,0)',
              font: { color: '#94a3b8', size: 12 },
              title: { text: `${config.label} Distribution — PDF`, font: { size: 14, color: '#e2e8f0' } },
            }}
            config={{ displayModeBar: false, responsive: true }}
            style={{ width: '100%' }}
          />
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Distribution Family
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(distributions) as DistFamily[]).map(f => (
                <button
                  key={f}
                  onClick={() => handleFamilyChange(f)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                    f === family
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {distributions[f].label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">Parameters</h3>
            {config.params.map(p => (
              <SliderControl
                key={p.key}
                label={p.label}
                value={params[p.key]}
                min={p.min}
                max={p.max}
                step={p.step}
                onChange={v => setParams(prev => ({ ...prev, [p.key]: v }))}
                formatValue={v => v.toFixed(1)}
              />
            ))}
          </div>

          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-500 dark:text-slate-400 space-y-1">
            <p className="font-medium text-slate-700 dark:text-slate-300">Quick Stats</p>
            {family === 'normal' && (
              <>
                <p>Mean = {params.mu.toFixed(2)}</p>
                <p>Variance = {(params.sigma ** 2).toFixed(2)}</p>
              </>
            )}
            {family === 'gamma' && (
              <>
                <p>Mean = {(params.alpha / params.beta).toFixed(3)}</p>
                <p>Variance = {(params.alpha / params.beta ** 2).toFixed(3)}</p>
              </>
            )}
            {family === 'beta' && (
              <>
                <p>Mean = {(params.alpha / (params.alpha + params.beta)).toFixed(3)}</p>
                <p>Variance = {((params.alpha * params.beta) / ((params.alpha + params.beta) ** 2 * (params.alpha + params.beta + 1))).toFixed(4)}</p>
              </>
            )}
            {family === 'chi-squared' && (
              <>
                <p>Mean = {params.k}</p>
                <p>Variance = {(2 * params.k).toFixed(1)}</p>
              </>
            )}
            {family === 't' && (
              <>
                <p>Mean = {params.nu > 1 ? '0' : 'undefined'}</p>
                <p>Variance = {params.nu > 2 ? (params.nu / (params.nu - 2)).toFixed(3) : 'undefined'}</p>
              </>
            )}
            {family === 'F' && (
              <>
                <p>Mean = {params.d2 > 2 ? (params.d2 / (params.d2 - 2)).toFixed(3) : 'undefined'}</p>
              </>
            )}
            {family === 'exponential' && (
              <>
                <p>Mean = {(1 / params.lambda).toFixed(3)}</p>
                <p>Variance = {(1 / params.lambda ** 2).toFixed(3)}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
