import { useState, useMemo, useCallback } from 'react';
import { Chart } from '@/components/ui/Chart';
import { SliderControl } from '@/components/ui/SliderControl';
import { quantileNormal, randomNormal } from '@/utils/distributions';

export default function CISimulator() {
  const [mu, setMu] = useState(5);
  const [sigma, setSigma] = useState(2);
  const [n, setN] = useState(20);
  const [confLevel, setConfLevel] = useState(0.95);
  const [numIntervals, setNumIntervals] = useState(50);
  const [seed, setSeed] = useState(1);

  const resimulate = useCallback(() => setSeed(s => s + 1), []);

  const data = useMemo(() => {
    void seed;
    const z = quantileNormal(1 - (1 - confLevel) / 2);
    const me = z * sigma / Math.sqrt(n);

    const intervals: { lower: number; upper: number; xbar: number; covers: boolean }[] = [];

    for (let i = 0; i < numIntervals; i++) {
      const sample = Array.from({ length: n }, () => randomNormal(mu, sigma));
      const xbar = sample.reduce((s, x) => s + x, 0) / n;
      const lower = xbar - me;
      const upper = xbar + me;
      intervals.push({ lower, upper, xbar, covers: lower <= mu && mu <= upper });
    }

    const coverageCount = intervals.filter(iv => iv.covers).length;
    const coveragePct = coverageCount / numIntervals;

    return { intervals, coveragePct, coverageCount, z, me };
  }, [mu, sigma, n, confLevel, numIntervals, seed]);

  const plotData = useMemo(() => {
    const shapes: Record<string, unknown>[] = [];
    const xMarkers: number[] = [];
    const yMarkers: number[] = [];
    const markerColors: string[] = [];

    data.intervals.forEach((iv, i) => {
      const color = iv.covers ? '#3b82f6' : '#ef4444';
      shapes.push({
        type: 'line',
        x0: iv.lower, x1: iv.upper,
        y0: i, y1: i,
        line: { color, width: 2 },
      });
      xMarkers.push(iv.xbar);
      yMarkers.push(i);
      markerColors.push(color);
    });

    return { shapes, xMarkers, yMarkers, markerColors };
  }, [data]);

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Confidence Interval Simulator</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        See how repeated sampling produces confidence intervals — some capture the true parameter, some don't.
        The coverage rate should converge to the nominal confidence level.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <Chart
            data={[
              {
                x: plotData.xMarkers,
                y: plotData.yMarkers,
                type: 'scatter',
                mode: 'markers',
                marker: { color: plotData.markerColors, size: 4 },
                name: 'x̄',
                hovertemplate: 'x̄ = %{x:.3f}<br>Interval %{y}<extra></extra>',
              },
            ]}
            layout={{
              height: Math.max(400, numIntervals * 9),
              margin: { t: 30, r: 30, b: 50, l: 60 },
              xaxis: {
                title: 'Value',
                gridcolor: '#334155',
                zerolinecolor: '#475569',
              },
              yaxis: {
                title: 'Sample #',
                gridcolor: '#334155',
                range: [-1, numIntervals],
              },
              paper_bgcolor: 'rgba(0,0,0,0)',
              plot_bgcolor: 'rgba(0,0,0,0)',
              font: { color: '#94a3b8', size: 12 },
              shapes: [
                ...plotData.shapes,
                {
                  type: 'line',
                  x0: mu, x1: mu,
                  y0: -1, y1: numIntervals,
                  line: { color: '#22c55e', width: 2, dash: 'dash' },
                },
              ],
              showlegend: false,
            }}
            config={{ displayModeBar: false, responsive: true }}
            style={{ width: '100%' }}
          />
        </div>

        <div className="space-y-5">
          <SliderControl label="True μ" value={mu} min={0} max={10} step={0.5} onChange={setMu} formatValue={v => v.toFixed(1)} />
          <SliderControl label="σ (known)" value={sigma} min={0.5} max={5} step={0.5} onChange={setSigma} formatValue={v => v.toFixed(1)} />
          <SliderControl label="Sample Size (n)" value={n} min={5} max={100} step={5} onChange={setN} />
          <SliderControl
            label="Confidence Level"
            value={confLevel}
            min={0.8}
            max={0.99}
            step={0.01}
            onChange={setConfLevel}
            formatValue={v => `${(v * 100).toFixed(0)}%`}
          />
          <SliderControl label="Number of Intervals" value={numIntervals} min={10} max={100} step={5} onChange={setNumIntervals} />

          <button
            onClick={resimulate}
            className="w-full py-2 text-sm font-medium rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
          >
            Resimulate
          </button>

          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-xs space-y-1">
            <p className="font-medium text-slate-700 dark:text-slate-300">Coverage Results</p>
            <p className="text-slate-500 dark:text-slate-400">
              z* = {data.z.toFixed(3)} | ME = {data.me.toFixed(3)}
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              {data.coverageCount} / {numIntervals} intervals contain μ
            </p>
            <p className={`text-lg font-bold ${
              Math.abs(data.coveragePct - confLevel) < 0.05
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-amber-600 dark:text-amber-400'
            }`}>
              Coverage: {(data.coveragePct * 100).toFixed(1)}%
            </p>
            <p className="text-slate-400 dark:text-slate-500 italic">
              Nominal: {(confLevel * 100).toFixed(0)}%
            </p>
          </div>

          <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 text-xs text-blue-700 dark:text-blue-300">
            <span className="inline-block w-3 h-0.5 bg-blue-500 mr-1 align-middle" /> Blue intervals capture μ<br />
            <span className="inline-block w-3 h-0.5 bg-red-500 mr-1 align-middle" /> Red intervals miss μ<br />
            <span className="inline-block w-3 h-0.5 bg-green-500 mr-1 align-middle" style={{ borderStyle: 'dashed' }} /> Green dashed line = true μ
          </div>
        </div>
      </div>
    </div>
  );
}
