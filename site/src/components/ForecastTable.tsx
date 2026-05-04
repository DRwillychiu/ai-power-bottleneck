import { useMemo, useState } from 'react';
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table';
import type { Forecast, Source } from '../lib/types';
import { METRIC_LABELS, SCENARIO_LABELS } from '../lib/types';

type Props = {
  forecasts: Forecast[];
  sourceMap: Map<string, Source>;
  getRegionName: (id: string) => string;
};

export default function ForecastTable({ forecasts, sourceMap, getRegionName }: Props) {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'year', desc: false }]);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const columns = useMemo<ColumnDef<Forecast>[]>(
    () => [
      {
        id: 'region',
        header: 'Region',
        accessorFn: (row) => getRegionName(row.region_id),
        cell: (info) => info.getValue() as string,
      },
      {
        id: 'metric',
        header: 'Metric',
        accessorFn: (row) => METRIC_LABELS[row.metric],
        cell: (info) => info.getValue() as string,
      },
      {
        id: 'year',
        header: 'Year',
        accessorKey: 'year',
        cell: (info) => info.getValue() as number,
      },
      {
        id: 'value',
        header: 'Value',
        accessorKey: 'value',
        cell: ({ row }) => (
          <span className="font-medium tabular-nums">
            {row.original.value}
            {row.original.unit ? (
              <span className="ml-1 text-xs text-zinc-500">{row.original.unit}</span>
            ) : null}
          </span>
        ),
      },
      {
        id: 'scenario',
        header: 'Scenario',
        accessorFn: (row) => SCENARIO_LABELS[row.scenario],
        cell: (info) => info.getValue() as string,
      },
      {
        id: 'source',
        header: 'Source',
        cell: ({ row }) => {
          const src = sourceMap.get(row.original.source_id);
          if (!src) return <span className="text-xs text-red-600">missing</span>;
          return (
            <span className="text-xs">
              {src.publisher}
              {!src.verified && (
                <span className="ml-1 rounded bg-amber-100 px-1 text-amber-700">unverified</span>
              )}
            </span>
          );
        },
      },
    ],
    [sourceMap, getRegionName],
  );

  const table = useReactTable({
    data: forecasts,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (forecasts.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 p-8 text-center text-sm text-zinc-500">
        No data for current filters.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-200">
      <table className="w-full text-sm">
        <thead className="bg-zinc-50">
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((h) => (
                <th
                  key={h.id}
                  onClick={h.column.getToggleSortingHandler()}
                  className="cursor-pointer px-3 py-2 text-left font-semibold text-zinc-700 hover:bg-zinc-100"
                >
                  {flexRender(h.column.columnDef.header, h.getContext())}
                  {h.column.getIsSorted() === 'asc'
                    ? ' ↑'
                    : h.column.getIsSorted() === 'desc'
                      ? ' ↓'
                      : ''}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => {
            const expanded = expandedRow === row.original.id;
            const source = sourceMap.get(row.original.source_id);
            return (
              <RowFragment
                key={row.id}
                cells={row.getVisibleCells()}
                expanded={expanded}
                onToggle={() =>
                  setExpandedRow(expanded ? null : row.original.id)
                }
                forecast={row.original}
                source={source}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function RowFragment({
  cells,
  expanded,
  onToggle,
  forecast,
  source,
}: {
  cells: any[];
  expanded: boolean;
  onToggle: () => void;
  forecast: Forecast;
  source: Source | undefined;
}) {
  return (
    <>
      <tr
        onClick={onToggle}
        className={`cursor-pointer border-t border-zinc-100 hover:bg-zinc-50 ${
          expanded ? 'bg-zinc-50' : ''
        }`}
      >
        {cells.map((cell) => (
          <td key={cell.id} className="px-3 py-2 align-top">
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        ))}
      </tr>
      {expanded && (
        <tr className="border-t border-zinc-100 bg-zinc-50/50">
          <td colSpan={cells.length} className="px-3 py-3">
            <div className="space-y-2 text-xs">
              <div>
                <span className="font-semibold">Forecast id:</span>{' '}
                <code className="rounded bg-zinc-100 px-1">{forecast.id}</code>
              </div>
              <div>
                <span className="font-semibold">Published:</span> {forecast.published_date}
              </div>
              {forecast.notes && (
                <div>
                  <span className="font-semibold">Notes:</span> {forecast.notes}
                </div>
              )}
              {source ? (
                <div className="rounded border border-zinc-200 bg-white p-3">
                  <div className="font-semibold">{source.title}</div>
                  <div className="mt-0.5 text-zinc-600">
                    {source.publisher} · {source.date}
                  </div>
                  {source.url ? (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-blue-600 underline"
                    >
                      Open source ↗
                    </a>
                  ) : (
                    <div className="mt-1 text-amber-700">URL pending verification</div>
                  )}
                  {source.notes && <div className="mt-2 text-zinc-500">{source.notes}</div>}
                </div>
              ) : (
                <div className="text-red-600">Source not found.</div>
              )}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
