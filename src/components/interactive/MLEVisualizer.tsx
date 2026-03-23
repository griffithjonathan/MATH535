import { useState, useMemo } from 'react';
import { Chart } from '@/components/ui/Chart';
import { SliderControl } from '@/components/ui/SliderControl';
import { linspace, normalPDF } from '@/utils/distributions';

type Model = 'normal-mean' | 'bernoulli' | 'exponential';

export default function MLEVisualizer() {
  const [model, setModel] = useState<Model>('normal-mean');
  const [trueParam, setTrueParam] = useState(2);
  const [n, setN] = useState(10);
  const [seed, setSeed] = useState(1);

  const modelConfig: Record<Model, {
    label: string;
    paramName: string;
    paramRange: [number, number];
    trueRange: [number, number, number];
    generateData: (theta: number, n: number) => number[];
    logLik: (theta: number, data: number[]) => number;
  }> = {
    'normal-mean': {
      label: 'Normal μ (σ²=1 known)',
      paramName: 'μ',
      paramRange: [-3, 7],
      trueRange: [-2, 5, 0.1],
      generateData: (mu, n) => {
        const rng = seedRng(seed);
        return Array.from({ length: n }, () => mu + boxMuller(rng));
      },
      logLik: (mu, data) => {
        return -0.5 * data.reduce((s, x) => s + (x - mu) ** 2, 0);
      },
    },
    bernoulli: {
      label: 'Bernoulli p',
      paramName: 'p',
      paramRange: [0.01, 0.99],
      trueRange: [0.1, 0.9, 0.05],
      generateData: (p, n) => {
        const rng = seedRng(seed);
        return Array.from({ length: n }, () => rng() < p ? 1 : 0);
      },
      logLik: (p, data) => {
        const k = data.reduce((s, x) => s + x, 0);
        const n = data.length;
        if (p <= 0 || p >= 1) return -Infinity;
        return k * Math.log(p) + (n - k) * Math.log(1 - p);
      },
    },
    exponential: {
      label: 'Exponential λ',
      paramName: 'λ',
      paramRange: [0.1, 5],
      trueRange: [0.5, 4, 0.1],
      generateData: (lambda, n) => {
        const rng = seedRng(seed);
        return Array.from({ length: n }, () => -Math.log(rng()) / lambda);
      },
      logLik: (lambda, data) => {
        if (lambda <= 0) return -Infinity;
        const sumX = data.reduce((s, x) => s + x, 0);
        return data.length * Math.log(lambda) - lambda * sumX;
      },
    },
  };

  const cfg = modelConfig[model];

  const { data, thetaVals, llVals, mle, llAtMLE } = useMemo(() => {
    const data = cfg.generateData(trueParam, n);
    const thetaVals = linspace(cfg.paramRange[0], cfg.paramRange[1], 500);
    const llVals = thetaVals.map(t => cfg.logLik(t, data));
    const maxIdx = llVals.reduce((mi, v, i) => (v > llVals[mi] ? i : mi), 0);
    const mle = thetaVals[maxIdx];
    const llAtMLE = llVals[maxIdx];
    return { data, thetaVals, llVals, mle, llAtMLE };
  }, [model, trueParam, n, seed, cfg]);

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">MLE Visualizer</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        See how the likelihood function changes with data and find the maximum likelihood estimate.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
            <Chart
              data={[
                {
                  x: thetaVals,
                  y: llVals,
                  type: 'scatter',
                  mode: 'lines',
                  line: { color: '#3b82f6', width: 2.5 },
                  name: 'Log-Likelihood',
                  hovertemplate: `${cfg.paramName} = %{x:.3f}<br>ℓ(${cfg.paramName}) = %{y:.2f}<extra></extra>`,
                },
                {
                  x: [mle],
                  y: [llAtMLE],
                  type: 'scatter',
                  mode: 'markers',
                  marker: { color: '#ef4444', size: 12, symbol: 'star' },
                  name: `MLE = ${mle.toFixed(3)}`,
                },
                {
                  x: [trueParam],
                  y: [cfg.logLik(trueParam, data)],
                  type: 'scatter',
                  mode: 'markers',
                  marker: { color: '#22c55e', size: 10, symbol: 'diamond' },
                  name: `True ${cfg.paramName} = ${trueParam.toFixed(2)}`,
                },
              ]}
              layout={{
                height: 380,
                margin: { t: 30, r: 30, b: 50, l: 70 },
                xaxis: { title: cfg.paramName, gridcolor: '#334155', zerolinecolor: '#475569' },
                yaxis: { title: `ℓ(${cfg.paramName})`, gridcolor: '#334155', zerolinecolor: '#475569' },
                paper_bgcolor: 'rgba(0,0,0,0)',
                plot_bgcolor: 'rgba(0,0,0,0)',
                font: { color: '#94a3b8', size: 12 },
                legend: { x: 0.01, y: 0.99, font: { size: 11 } },
                showlegend: true,
              }}
              config={{ displayModeBar: false, responsive: true }}
              style={{ width: '100%' }}
            />
          </div>

          {model === 'normal-mean' && (
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
              <Chart
                data={[
                  {
                    x: data,
                    y: Array(data.length).fill(0),
                    type: 'scatter',
                    mode: 'markers',
                    marker: { color: '#3b82f6', size: 8 },
                    name: 'Data',
                  },
                  {
                    x: linspace(trueParam - 4, trueParam + 4, 200),
                    y: linspace(trueParam - 4, trueParam + 4, 200).map(x => normalPDF(x, trueParam, 1)),
                    type: 'scatter',
                    mode: 'lines',
                    line: { color: '#22c55e', width: 1.5, dash: 'dash' },
                    name: 'True PDF',
                  },
                  {
                    x: linspace(mle - 4, mle + 4, 200),
                    y: linspace(mle - 4, mle + 4, 200).map(x => normalPDF(x, mle, 1)),
                    type: 'scatter',
                    mode: 'lines',
                    line: { color: '#ef4444', width: 1.5 },
                    name: 'MLE PDF',
                  },
                ]}
                layout={{
                  height: 220,
                  margin: { t: 20, r: 30, b: 40, l: 70 },
                  xaxis: { title: 'x', gridcolor: '#334155' },
                  yaxis: { title: 'f(x)', gridcolor: '#334155' },
                  paper_bgcolor: 'rgba(0,0,0,0)',
                  plot_bgcolor: 'rgba(0,0,0,0)',
                  font: { color: '#94a3b8', size: 11 },
                  legend: { x: 0.65, y: 0.95, font: { size: 10 } },
                }}
                config={{ displayModeBar: false, responsive: true }}
                style={{ width: '100%' }}
              />
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Model</label>
            <div className="space-y-1.5">
              {(Object.keys(modelConfig) as Model[]).map(m => (
                <button
                  key={m}
                  onClick={() => { setModel(m); setTrueParam(modelConfig[m].trueRange[0] + (modelConfig[m].trueRange[1] - modelConfig[m].trueRange[0]) / 2); }}
                  className={`w-full px-3 py-2 text-sm text-left rounded-lg transition-colors ${
                    m === model
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {modelConfig[m].label}
                </button>
              ))}
            </div>
          </div>

          <SliderControl
            label={`True ${cfg.paramName}`}
            value={trueParam}
            min={cfg.trueRange[0]}
            max={cfg.trueRange[1]}
            step={cfg.trueRange[2]}
            onChange={setTrueParam}
            formatValue={v => v.toFixed(2)}
          />

          <SliderControl
            label="Sample Size (n)"
            value={n}
            min={2}
            max={100}
            step={1}
            onChange={setN}
          />

          <button
            onClick={() => setSeed(s => s + 1)}
            className="w-full py-2 text-sm font-medium rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
          >
            New Sample
          </button>

          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-500 dark:text-slate-400 space-y-1">
            <p className="font-medium text-slate-700 dark:text-slate-300">Results</p>
            <p>MLE: {cfg.paramName}̂ = {mle.toFixed(4)}</p>
            <p>True {cfg.paramName} = {trueParam.toFixed(4)}</p>
            <p>|Bias| = {Math.abs(mle - trueParam).toFixed(4)}</p>
            <p>n = {n}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function seedRng(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function boxMuller(rng: () => number): number {
  const u1 = rng() || 0.0001;
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}
