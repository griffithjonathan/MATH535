import { useState, useMemo, useCallback } from 'react';
import { Chart } from '@/components/ui/Chart';
import { SliderControl } from '@/components/ui/SliderControl';
import {
  randomNormal, randomExponential, randomUniform,
  normalPDF, linspace, sampleMean,
} from '@/utils/distributions';

type PopDist = 'uniform' | 'exponential' | 'skewed' | 'bimodal';

const popConfigs: Record<PopDist, {
  label: string;
  generate: () => number;
  mu: number;
  sigma: number;
}> = {
  uniform: {
    label: 'Uniform(0, 1)',
    generate: () => randomUniform(0, 1),
    mu: 0.5,
    sigma: Math.sqrt(1 / 12),
  },
  exponential: {
    label: 'Exponential(1)',
    generate: () => randomExponential(1),
    mu: 1,
    sigma: 1,
  },
  skewed: {
    label: 'Chi-squared(3)',
    generate: () => {
      let sum = 0;
      for (let i = 0; i < 3; i++) sum += randomNormal(0, 1) ** 2;
      return sum;
    },
    mu: 3,
    sigma: Math.sqrt(6),
  },
  bimodal: {
    label: 'Bimodal Mix',
    generate: () => Math.random() < 0.5 ? randomNormal(-2, 0.8) : randomNormal(2, 0.8),
    mu: 0,
    sigma: Math.sqrt(4 + 0.64),
  },
};

export default function CLTSimulator() {
  const [pop, setPop] = useState<PopDist>('exponential');
  const [sampleSize, setSampleSize] = useState(30);
  const [numSamples, setNumSamples] = useState(1000);
  const [seed, setSeed] = useState(0);

  const config = popConfigs[pop];

  const runSimulation = useCallback(() => setSeed(s => s + 1), []);

  const data = useMemo(() => {
    void seed;
    const means: number[] = [];
    for (let i = 0; i < numSamples; i++) {
      const sample: number[] = [];
      for (let j = 0; j < sampleSize; j++) {
        sample.push(config.generate());
      }
      means.push(sampleMean(sample));
    }

    const sigmaXbar = config.sigma / Math.sqrt(sampleSize);
    const xMin = config.mu - 4 * sigmaXbar;
    const xMax = config.mu + 4 * sigmaXbar;
    const xs = linspace(xMin, xMax, 200);
    const normalCurve = xs.map(x => normalPDF(x, config.mu, sigmaXbar));

    return { means, xs, normalCurve, sigmaXbar };
  }, [pop, sampleSize, numSamples, seed, config]);

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Central Limit Theorem Simulator</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        Choose any population distribution and watch the sampling distribution of the mean converge to a normal as sample size increases.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <Chart
            data={[
              {
                x: data.means,
                type: 'histogram',
                histnorm: 'probability density',
                nbinsx: 50,
                marker: { color: 'rgba(59,130,246,0.5)', line: { color: '#3b82f6', width: 1 } },
                name: 'Sample Means',
                hovertemplate: 'x̄ ≈ %{x:.3f}<br>density = %{y:.3f}<extra></extra>',
              },
              {
                x: data.xs,
                y: data.normalCurve,
                type: 'scatter',
                mode: 'lines',
                line: { color: '#ef4444', width: 2.5, dash: 'dash' },
                name: `N(${config.mu.toFixed(1)}, ${data.sigmaXbar.toFixed(3)}²)`,
              },
            ]}
            layout={{
              height: 420,
              margin: { t: 40, r: 30, b: 50, l: 60 },
              xaxis: { title: 'Sample Mean (x̄)', gridcolor: '#334155', zerolinecolor: '#475569' },
              yaxis: { title: 'Density', gridcolor: '#334155', zerolinecolor: '#475569' },
              paper_bgcolor: 'rgba(0,0,0,0)',
              plot_bgcolor: 'rgba(0,0,0,0)',
              font: { color: '#94a3b8', size: 12 },
              legend: { x: 0.65, y: 0.95, font: { size: 11 } },
              title: {
                text: `Sampling Distribution of X̄ (n = ${sampleSize})`,
                font: { size: 14, color: '#e2e8f0' },
              },
              bargap: 0.05,
            }}
            config={{ displayModeBar: false, responsive: true }}
            style={{ width: '100%' }}
          />
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Population Distribution
            </label>
            <div className="space-y-1.5">
              {(Object.keys(popConfigs) as PopDist[]).map(p => (
                <button
                  key={p}
                  onClick={() => setPop(p)}
                  className={`w-full px-3 py-2 text-sm text-left rounded-lg transition-colors ${
                    p === pop
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {popConfigs[p].label}
                </button>
              ))}
            </div>
          </div>

          <SliderControl
            label="Sample Size (n)"
            value={sampleSize}
            min={1}
            max={200}
            step={1}
            onChange={setSampleSize}
          />

          <SliderControl
            label="Number of Samples"
            value={numSamples}
            min={100}
            max={5000}
            step={100}
            onChange={setNumSamples}
          />

          <button
            onClick={runSimulation}
            className="w-full py-2 text-sm font-medium rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
          >
            Resimulate
          </button>

          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-500 dark:text-slate-400 space-y-1">
            <p className="font-medium text-slate-700 dark:text-slate-300">CLT Prediction</p>
            <p>E(X̄) = μ = {config.mu.toFixed(2)}</p>
            <p>SD(X̄) = σ/√n = {data.sigmaXbar.toFixed(4)}</p>
            <p className="mt-2 italic">
              {sampleSize >= 30
                ? 'n ≥ 30: CLT approximation should be good'
                : 'n < 30: CLT may not yet be accurate for non-normal populations'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
