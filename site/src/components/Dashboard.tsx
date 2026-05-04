import { useMemo, useState } from 'react';
import type { Forecast, Region, Milestone, Source, Metric, Scenario } from '../lib/types';
import { METRIC_LABELS, SCENARIO_LABELS } from '../lib/types';
import MetricChart from './MetricChart';
import ForecastTable from './ForecastTable';

type Props = {
  forecasts: Forecast[];
  regions: Region[];
  milestones: Milestone[];
  sources: Source[];
};

const ALL_METRICS: Metric[] = [
  'demand_gw',
  'supply_gw',
  'gap_gw',
  'growth_pct',
  'queue_years',
  'buildout_years',
  'capex_usd_bn',
];

export default function Dashboard({ forecasts, regions, milestones, sources }: Props) {
  const regionChoices = useMemo(
    () => [{ id: 'global', name: 'Global' }, ...regions.map((r) => ({ id: r.id, name: r.name }))],
    [regions],
  );

  const [selectedRegions, setSelectedRegions] = useState<Set<string>>(
    () => new Set(regionChoices.map((r) => r.id)),
  );
  const [selectedMetric, setSelectedMetric] = useState<Metric>('demand_gw');
  const [selectedScenarios, setSelectedScenarios] = useState<Set<Scenario>>(
    () => new Set(['base', 'upside', 'downside']),
  );

  const availableMetrics = useMemo(() => {
    const set = new Set(forecasts.map((f) => f.metric));
    return ALL_METRICS.filter((m) => set.has(m));
  }, [forecasts]);

  const effectiveMetric: Metric = availableMetrics.includes(selectedMetric)
    ? selectedMetric
    : availableMetrics[0] ?? 'demand_gw';

  const filtered = useMemo(
    () =>
      forecasts.filter(
        (f) =>
          selectedRegions.has(f.region_id) &&
          f.metric === effectiveMetric &&
          selectedScenarios.has(f.scenario),
      ),
    [forecasts, selectedRegions, effectiveMetric, selectedScenarios],
  );

  const sourceMap = useMemo(() => new Map(sources.map((s) => [s.id, s])), [sources]);
  const regionNameMap = useMemo(
    () => new Map(regionChoices.map((r) => [r.id, r.name])),
    [regionChoices],
  );
  const getRegionName = (id: string) => regionNameMap.get(id) ?? id;

  function toggleRegion(id: string) {
    setSelectedRegions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleScenario(s: Scenario) {
    setSelectedScenarios((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
  }

  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
        <FilterGroup label="Region">
          {regionChoices.map((r) => (
            <Chip
              key={r.id}
              active={selectedRegions.has(r.id)}
              onClick={() => toggleRegion(r.id)}
              activeColor="bg-zinc-900"
            >
              {r.name}
            </Chip>
          ))}
        </FilterGroup>

        <FilterGroup label="Metric" className="mt-4">
          {availableMetrics.map((m) => (
            <Chip
              key={m}
              active={effectiveMetric === m}
              onClick={() => setSelectedMetric(m)}
              activeColor="bg-blue-600"
            >
              {METRIC_LABELS[m]}
            </Chip>
          ))}
        </FilterGroup>

        <FilterGroup label="Scenario" className="mt-4">
          {(['base', 'upside', 'downside'] as Scenario[]).map((s) => (
            <Chip
              key={s}
              active={selectedScenarios.has(s)}
              onClick={() => toggleScenario(s)}
              activeColor="bg-emerald-600"
            >
              {SCENARIO_LABELS[s]}
            </Chip>
          ))}
        </FilterGroup>
      </section>

      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat label="Forecasts shown" value={filtered.length} />
        <Stat label="Regions selected" value={selectedRegions.size} />
        <Stat label="Total forecasts" value={forecasts.length} />
        <Stat label="Sources" value={sources.length} />
      </section>

      <section>
        <h2 className="text-xl font-semibold">Chart</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Symbol shape encodes scenario · color encodes region · hover for source detail.
        </p>
        <div className="mt-4 rounded-lg border border-zinc-200 p-4">
          <MetricChart forecasts={filtered} metric={effectiveMetric} getRegionName={getRegionName} />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Data</h2>
        <p className="mt-1 text-sm text-zinc-500">Click any row to expand source details.</p>
        <div className="mt-4">
          <ForecastTable forecasts={filtered} sourceMap={sourceMap} getRegionName={getRegionName} />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Milestones</h2>
        <ul className="mt-4 space-y-3">
          {milestones.map((m) => (
            <li key={m.id} className="rounded-lg border border-zinc-200 p-4">
              <div className="flex items-baseline justify-between gap-3">
                <div className="text-sm text-zinc-500">
                  {m.year_range ? `${m.year_range[0]}–${m.year_range[1]}` : m.year} ·{' '}
                  {getRegionName(m.region_id)}
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    m.severity === 'critical'
                      ? 'bg-red-100 text-red-700'
                      : m.severity === 'warning'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-zinc-100 text-zinc-700'
                  }`}
                >
                  {m.severity}
                </span>
              </div>
              <div className="mt-1 font-semibold">{m.title}</div>
              <p className="mt-2 text-sm text-zinc-600">{m.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function FilterGroup({
  label,
  className = '',
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{label}</div>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  activeColor,
  children,
}: {
  active: boolean;
  onClick: () => void;
  activeColor: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-sm transition ${
        active
          ? `${activeColor} text-white`
          : 'bg-white text-zinc-700 ring-1 ring-zinc-200 hover:bg-zinc-100'
      }`}
    >
      {children}
    </button>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-zinc-200 p-3">
      <div className="text-xs uppercase tracking-wider text-zinc-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold tabular-nums">{value}</div>
    </div>
  );
}
