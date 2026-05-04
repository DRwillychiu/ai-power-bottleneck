import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import type { Forecast, Metric } from '../lib/types';
import { METRIC_LABELS, SCENARIO_LABELS } from '../lib/types';

type Props = {
  forecasts: Forecast[];
  metric: Metric;
  getRegionName: (id: string) => string;
};

const REGION_COLORS: Record<string, string> = {
  global: '#525252',
  'north-america': '#2563eb',
  europe: '#16a34a',
  'asia-pacific': '#dc2626',
  china: '#ea580c',
};

const SCENARIO_SYMBOL: Record<string, string> = {
  base: 'circle',
  upside: 'triangle',
  downside: 'diamond',
};

export default function MetricChart({ forecasts, metric, getRegionName }: Props) {
  const option = useMemo(() => {
    if (forecasts.length === 0) {
      return {
        title: {
          text: 'No data for current filters',
          left: 'center',
          top: 'center',
          textStyle: { color: '#a1a1aa', fontSize: 14, fontWeight: 'normal' },
        },
        xAxis: { show: false },
        yAxis: { show: false },
      };
    }

    const byRegion = new Map<string, Forecast[]>();
    for (const f of forecasts) {
      if (!byRegion.has(f.region_id)) byRegion.set(f.region_id, []);
      byRegion.get(f.region_id)!.push(f);
    }

    const series = Array.from(byRegion.entries()).map(([region, items]) => ({
      name: getRegionName(region),
      type: 'scatter',
      data: items.map((f) => ({
        value: [f.year, f.value],
        forecast: f,
        symbol: SCENARIO_SYMBOL[f.scenario] ?? 'circle',
        symbolSize: 18,
      })),
      itemStyle: { color: REGION_COLORS[region] ?? '#71717a' },
    }));

    const years = forecasts.map((f) => f.year);
    const minYear = Math.min(...years) - 1;
    const maxYear = Math.max(...years) + 1;

    return {
      grid: { top: 40, right: 24, bottom: 60, left: 60 },
      tooltip: {
        trigger: 'item',
        formatter: (p: any) => {
          const f: Forecast = p.data.forecast;
          const unit = f.unit ? ` ${f.unit}` : '';
          return `
            <div style="font-weight:600">${getRegionName(f.region_id)} · ${f.year}</div>
            <div>${METRIC_LABELS[f.metric]}: <b>${f.value}${unit}</b></div>
            <div style="color:#71717a">Scenario: ${SCENARIO_LABELS[f.scenario]}</div>
            <div style="color:#a1a1aa;font-size:11px;margin-top:4px">${f.id}</div>
          `;
        },
      },
      legend: { top: 0 },
      xAxis: {
        type: 'value',
        name: 'Year',
        min: minYear,
        max: maxYear,
        minInterval: 1,
        nameLocation: 'middle',
        nameGap: 30,
        axisLabel: { formatter: (v: number) => v.toFixed(0) },
      },
      yAxis: {
        type: 'value',
        name: METRIC_LABELS[metric],
        nameLocation: 'middle',
        nameGap: 45,
      },
      series,
    };
  }, [forecasts, metric, getRegionName]);

  return (
    <ReactECharts
      option={option}
      style={{ height: 400 }}
      notMerge
      opts={{ renderer: 'svg' }}
    />
  );
}
