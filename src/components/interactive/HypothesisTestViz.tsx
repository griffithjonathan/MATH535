import { useState, useMemo } from 'react';
import { Chart } from '@/components/ui/Chart';
import { SliderControl } from '@/components/ui/SliderControl';
import { normalPDF, normalCDF, quantileNormal, linspace } from '@/utils/distributions';

export default function HypothesisTestViz() {
  const [alpha, setAlpha] = useState(0.05);
  const [n, setN] = useState(25);
  const [effectSize, setEffectSize] = useState(0.5);
  const [sigma, setSigma] = useState(1);

  const mu0 = 0;
  const mu1 = effectSize;

  const data = useMemo(() => {
    const se = sigma / Math.sqrt(n);
    const zCrit = quantileNormal(1 - alpha / 2);
    const critLower = mu0 - zCrit * se;
    const critUpper = mu0 + zCrit * se;

    const power =
      1 - normalCDF(critUpper, mu1, se) + normalCDF(critLower, mu1, se);

    const xs = linspace(mu0 - 4 * se, mu1 + 4 * se, 500);
    const nullPDF = xs.map(x => normalPDF(x, mu0, se));
    const altPDF = xs.map(x => normalPDF(x, mu1, se));

    const rejNullX: number[] = [];
    const rejNullY: number[] = [];
    const rejAltX: number[] = [];
    const rejAltY: number[] = [];
    const typeIIx: number[] = [];
    const typeIIy: number[] = [];

    for (let i = 0; i < xs.length; i++) {
      if (xs[i] <= critLower || xs[i] >= critUpper) {
        rejNullX.push(xs[i]);
        rejNullY.push(nullPDF[i]);
        rejAltX.push(xs[i]);
        rejAltY.push(altPDF[i]);
      } else {
        typeIIx.push(xs[i]);
        typeIIy.push(altPDF[i]);
      }
    }

    const nValues = linspace(5, 200, 100).map(Math.round);
    const powerCurve = nValues.map(nv => {
      const seN = sigma / Math.sqrt(nv);
      const zc = quantileNormal(1 - alpha / 2);
      const cu = mu0 + zc * seN;
      const cl = mu0 - zc * seN;
      return 1 - normalCDF(cu, mu1, seN) + normalCDF(cl, mu1, seN);
    });

    return { xs, nullPDF, altPDF, critLower, critUpper, power, se, zCrit,
             rejNullX, rejNullY, rejAltX, rejAltY, typeIIx, typeIIy,
             nValues, powerCurve };
  }, [alpha, n, effectSize, sigma, mu0, mu1]);

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Hypothesis Test Visualizer</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        Two-sided z-test: H₀: μ = 0 vs H₁: μ ≠ 0. Adjust α, n, and effect size to see rejection regions and power.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
            <Chart
              data={[
                {
                  x: data.xs, y: data.nullPDF,
                  type: 'scatter', mode: 'lines',
                  line: { color: '#3b82f6', width: 2 },
                  name: 'H₀ distribution',
                },
                {
                  x: data.xs, y: data.altPDF,
                  type: 'scatter', mode: 'lines',
                  line: { color: '#22c55e', width: 2 },
                  name: 'H₁ distribution',
                },
                {
                  x: data.rejNullX, y: data.rejNullY,
                  type: 'scatter', mode: 'lines',
                  fill: 'tozeroy',
                  fillcolor: 'rgba(239,68,68,0.25)',
                  line: { color: 'rgba(239,68,68,0.6)', width: 0 },
                  name: `α = ${alpha} (Type I)`,
                },
                {
                  x: data.typeIIx, y: data.typeIIy,
                  type: 'scatter', mode: 'lines',
                  fill: 'tozeroy',
                  fillcolor: 'rgba(245,158,11,0.2)',
                  line: { color: 'rgba(245,158,11,0.5)', width: 0 },
                  name: `β = ${(1 - data.power).toFixed(3)} (Type II)`,
                },
                {
                  x: data.rejAltX, y: data.rejAltY,
                  type: 'scatter', mode: 'lines',
                  fill: 'tozeroy',
                  fillcolor: 'rgba(34,197,94,0.2)',
                  line: { color: 'rgba(34,197,94,0.5)', width: 0 },
                  name: `Power = ${data.power.toFixed(3)}`,
                },
              ]}
              layout={{
                height: 380,
                margin: { t: 30, r: 30, b: 50, l: 60 },
                xaxis: { title: 'x̄', gridcolor: '#334155', zerolinecolor: '#475569' },
                yaxis: { title: 'Density', gridcolor: '#334155', zerolinecolor: '#475569' },
                paper_bgcolor: 'rgba(0,0,0,0)',
                plot_bgcolor: 'rgba(0,0,0,0)',
                font: { color: '#94a3b8', size: 12 },
                legend: { x: 0.6, y: 0.95, font: { size: 10 } },
                shapes: [
                  { type: 'line', x0: data.critLower, x1: data.critLower, y0: 0, y1: 1, yref: 'paper', line: { color: '#ef4444', width: 1, dash: 'dot' } },
                  { type: 'line', x0: data.critUpper, x1: data.critUpper, y0: 0, y1: 1, yref: 'paper', line: { color: '#ef4444', width: 1, dash: 'dot' } },
                ],
              }}
              config={{ displayModeBar: false, responsive: true }}
              style={{ width: '100%' }}
            />
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
            <Chart
              data={[
                {
                  x: data.nValues, y: data.powerCurve,
                  type: 'scatter', mode: 'lines',
                  line: { color: '#8b5cf6', width: 2.5 },
                  name: 'Power',
                },
                {
                  x: [n], y: [data.power],
                  type: 'scatter', mode: 'markers',
                  marker: { color: '#ef4444', size: 10 },
                  name: `Current (n=${n})`,
                },
                {
                  x: [5, 200], y: [alpha, alpha],
                  type: 'scatter', mode: 'lines',
                  line: { color: '#94a3b8', width: 1, dash: 'dash' },
                  name: `α = ${alpha}`,
                },
              ]}
              layout={{
                height: 250,
                margin: { t: 20, r: 30, b: 50, l: 60 },
                xaxis: { title: 'Sample Size (n)', gridcolor: '#334155' },
                yaxis: { title: 'Power', range: [0, 1.05], gridcolor: '#334155' },
                paper_bgcolor: 'rgba(0,0,0,0)',
                plot_bgcolor: 'rgba(0,0,0,0)',
                font: { color: '#94a3b8', size: 12 },
                legend: { x: 0.6, y: 0.3, font: { size: 10 } },
              }}
              config={{ displayModeBar: false, responsive: true }}
              style={{ width: '100%' }}
            />
          </div>
        </div>

        <div className="space-y-5">
          <SliderControl label="Significance Level (α)" value={alpha} min={0.01} max={0.2} step={0.01} onChange={setAlpha} formatValue={v => v.toFixed(2)} />
          <SliderControl label="Sample Size (n)" value={n} min={5} max={200} step={1} onChange={setN} />
          <SliderControl label="Effect Size (μ₁ - μ₀)" value={effectSize} min={0.05} max={2} step={0.05} onChange={setEffectSize} formatValue={v => v.toFixed(2)} />
          <SliderControl label="σ (std dev)" value={sigma} min={0.5} max={3} step={0.1} onChange={setSigma} formatValue={v => v.toFixed(1)} />

          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-500 dark:text-slate-400 space-y-1">
            <p className="font-medium text-slate-700 dark:text-slate-300">Test Summary</p>
            <p>H₀: μ = {mu0} vs H₁: μ ≠ {mu0}</p>
            <p>True μ₁ = {mu1.toFixed(2)}</p>
            <p>SE = σ/√n = {data.se.toFixed(4)}</p>
            <p>Critical values: ±{data.critUpper.toFixed(4)}</p>
            <p>z* = ±{data.zCrit.toFixed(3)}</p>
            <p className="font-medium text-emerald-600 dark:text-emerald-400 mt-2">Power = {(data.power * 100).toFixed(1)}%</p>
          </div>

          <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-700 dark:text-amber-300">
            Required n for 80% power: {Math.ceil((quantileNormal(1 - alpha / 2) + quantileNormal(0.8)) ** 2 * sigma ** 2 / effectSize ** 2)}
          </div>
        </div>
      </div>
    </div>
  );
}
