import { useRef, useEffect } from 'react';
// @ts-expect-error no type declarations for dist-min
import Plotly from 'plotly.js-dist-min';

export function Chart({
  data,
  layout,
  config,
  style,
}: {
  data: Record<string, unknown>[];
  layout: Record<string, unknown>;
  config?: Record<string, unknown>;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const PlotlyLib = Plotly.default ?? Plotly;
    PlotlyLib.newPlot(el, data, layout, config);

    return () => {
      PlotlyLib.purge(el);
    };
  }, [data, layout, config]);

  return <div ref={ref} style={style} />;
}
