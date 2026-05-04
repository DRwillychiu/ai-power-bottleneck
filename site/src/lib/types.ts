export type Region = {
  id: string;
  name: string;
  name_zh?: string;
  key_markets: string[];
  summary: string;
};

export type Metric =
  | 'demand_gw'
  | 'supply_gw'
  | 'gap_gw'
  | 'growth_pct'
  | 'queue_years'
  | 'buildout_years'
  | 'capex_usd_bn';

export type Scenario = 'base' | 'upside' | 'downside';

export type Forecast = {
  id: string;
  region_id: string;
  metric: Metric;
  year: number;
  value: number;
  unit?: string;
  scenario: Scenario;
  source_id: string;
  published_date: string;
  notes?: string;
};

export type MilestoneSeverity = 'info' | 'warning' | 'critical';

export type Milestone = {
  id: string;
  year: number;
  year_range?: [number, number];
  region_id: string;
  title: string;
  description: string;
  severity: MilestoneSeverity;
  source_ids?: string[];
};

export type Source = {
  id: string;
  title: string;
  publisher: string;
  authors?: string[];
  date: string;
  url?: string;
  type: string;
  access?: string;
  verified: boolean;
  notes?: string;
};

export const METRIC_LABELS: Record<Metric, string> = {
  demand_gw: 'Demand (GW)',
  supply_gw: 'Supply (GW)',
  gap_gw: 'Gap (GW)',
  growth_pct: 'Growth (%)',
  queue_years: 'Grid hookup queue (years)',
  buildout_years: 'Transmission buildout (years)',
  capex_usd_bn: 'Capex (USD bn)',
};

export const SCENARIO_LABELS: Record<Scenario, string> = {
  base: 'Base',
  upside: 'High',
  downside: 'Low',
};
