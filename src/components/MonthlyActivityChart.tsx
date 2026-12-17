import { useState } from 'react';
import { BarChart3, Table2 } from 'lucide-react';
import {
  SAMPLE_MONTHLY_ACTIVITY,
  type SampleMonthlyPoint,
} from '../data/sampleYearData';

type DemoChartMetric = 'entries' | 'focusHours' | 'expenseUsd';
type DisplayMode = 'chart' | 'table';

export function MonthlyActivityChart() {
  const [metric, setMetric] = useState<DemoChartMetric>('entries');
  const [displayMode, setDisplayMode] = useState<DisplayMode>('chart');
  const [selectedMonth, setSelectedMonth] = useState<SampleMonthlyPoint>(
    SAMPLE_MONTHLY_ACTIVITY[9] // October peak sample month
  );

  const maxEntries = Math.max(...SAMPLE_MONTHLY_ACTIVITY.map((m) => m.entries));
  const maxFocus = Math.max(...SAMPLE_MONTHLY_ACTIVITY.map((m) => m.focusHours));
  const maxExpense = Math.max(...SAMPLE_MONTHLY_ACTIVITY.map((m) => m.expenseUsd));

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Monthly Activity &amp; Spend (Sample Data)
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Switch metrics or select any month to inspect the fictional 2026 sample highlights.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            role="tablist"
            aria-label="Sample chart metric"
          >
            <button
              type="button"
              role="tab"
              aria-selected={metric === 'entries'}
              onClick={() => setMetric('entries')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                metric === 'entries'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Activity Entries
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={metric === 'focusHours'}
              onClick={() => setMetric('focusHours')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                metric === 'focusHours'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Focus Hours
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={metric === 'expenseUsd'}
              onClick={() => setMetric('expenseUsd')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                metric === 'expenseUsd'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly Spend
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              setDisplayMode((prev) => (prev === 'chart' ? 'table' : 'chart'))
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {displayMode === 'chart' ? (
              <>
                <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Table View</span>
              </>
            ) : (
              <>
                <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Chart View</span>
              </>
            )}
          </button>
        </div>
      </div>

      {displayMode === 'chart' ? (
        /* 12-Month Bar Chart */
        <div className="mt-6">
          <div className="grid grid-cols-12 gap-1.5 sm:gap-2 pb-2 border-b border-slate-200">
            {SAMPLE_MONTHLY_ACTIVITY.map((point) => {
              const isSelected = selectedMonth.month === point.month;
              const rawVal = point[metric];
              const maxVal =
                metric === 'entries'
                  ? maxEntries
                  : metric === 'focusHours'
                  ? maxFocus
                  : maxExpense;
              const heightPct = Math.max(14, Math.round((rawVal / maxVal) * 100));

              return (
                <button
                  key={point.month}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedMonth(point)}
                  aria-label={`${point.monthFull}: ${point.entries} entries, ${point.focusHours} focus hours, $${point.expenseUsd} expenses`}
                  className={`group flex flex-col items-center rounded-md px-0.5 sm:px-1 pt-2 pb-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                    isSelected ? 'bg-slate-100' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="text-[11px] font-mono tabular-nums text-slate-500 mb-1.5 hidden sm:block">
                    {metric === 'expenseUsd' ? `$${point.expenseUsd}` : rawVal}
                  </span>
                  <div className="w-full h-36 flex items-end justify-center pb-1.5">
                    <div
                      className={`w-full max-w-6 rounded-t-sm transition-colors ${
                        metric === 'expenseUsd'
                          ? isSelected
                            ? 'bg-slate-900'
                            : 'bg-slate-500 group-hover:bg-slate-800'
                          : metric === 'focusHours'
                          ? isSelected
                            ? 'bg-emerald-700'
                            : 'bg-emerald-600/80 group-hover:bg-emerald-700'
                          : isSelected
                          ? 'bg-blue-700'
                          : 'bg-blue-600/80 group-hover:bg-blue-700'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs font-mono pt-1 ${
                      isSelected ? 'font-semibold text-slate-900' : 'text-slate-500'
                    }`}
                  >
                    {point.month}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* 12-Month Tabular View */
        <div className="mt-5 border border-slate-200 rounded-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-600">
                  <th className="py-2.5 px-3.5">Month</th>
                  <th className="py-2.5 px-3 text-right">Entries</th>
                  <th className="py-2.5 px-3 text-right">Focus Hours</th>
                  <th className="py-2.5 px-3 text-right">Tasks</th>
                  <th className="py-2.5 px-3.5 text-right">Sample Spend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {SAMPLE_MONTHLY_ACTIVITY.map((point) => {
                  const isSelected = selectedMonth.month === point.month;
                  return (
                    <tr
                      key={point.month}
                      onClick={() => setSelectedMonth(point)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-50/60' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-2 px-3.5 font-medium text-slate-900">
                        {point.monthFull}
                      </td>
                      <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700">
                        {point.entries}
                      </td>
                      <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700">
                        {point.focusHours} hrs
                      </td>
                      <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700">
                        {point.tasksCompleted}
                      </td>
                      <td className="py-2 px-3.5 text-right font-mono tabular-nums font-medium text-slate-900">
                        ${point.expenseUsd.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Selected Sample Month Inspector */}
      <div className="mt-5 pt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            {selectedMonth.monthFull} 2026 Sample Note
          </p>
          <p className="text-sm text-slate-700 mt-0.5">{selectedMonth.highlight}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums text-slate-600 shrink-0">
          <span>{selectedMonth.entries} entries</span>
          <span aria-hidden="true">·</span>
          <span>{selectedMonth.focusHours} focus hrs</span>
          <span aria-hidden="true">·</span>
          <span>{selectedMonth.tasksCompleted} tasks</span>
          <span aria-hidden="true">·</span>
          <span className="text-slate-900 font-semibold">
            ${selectedMonth.expenseUsd.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
