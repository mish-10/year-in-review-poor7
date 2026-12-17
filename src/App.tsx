import { useState } from 'react';
import { Award, Printer, TrendingUp } from 'lucide-react';
import { DemoUploadPanel } from './components/DemoUploadPanel';
import { MonthlyActivityChart } from './components/MonthlyActivityChart';
import {
  PREDEFINED_YEARLY_SUMMARY,
  SAMPLE_ACHIEVEMENTS,
  SAMPLE_CHALLENGES,
  SAMPLE_EXPENSE_CATEGORIES,
  SAMPLE_PRODUCTIVITY_STATS,
  SAMPLE_PROFILE,
  SAMPLE_RECOMMENDATIONS,
  SAMPLE_YEARLY_OVERVIEW,
} from './data/sampleYearData';

type DemoSectionFilter = 'all' | 'achievements' | 'productivity' | 'expenses';

const EXPENSE_BAR_COLORS = [
  'bg-slate-900',
  'bg-blue-700',
  'bg-emerald-700',
  'bg-amber-600',
  'bg-slate-400',
];

export default function App() {
  const [sectionFilter, setSectionFilter] = useState<DemoSectionFilter>('all');
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setDemoNotice(msg);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 print:static">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Year-in-Review Analyst
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#overview"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#upload-demo"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Upload Demo
            </a>
            <a
              href="#achievements"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Achievements
            </a>
            <a
              href="#trends-spend"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Trends &amp; Spend
            </a>
            <a
              href="#yearly-summary"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Summary
            </a>
          </nav>

          <div className="shrink-0 print:hidden">
            <button
              type="button"
              onClick={() => {
                showNotice('Opened browser print preview for this static sample dashboard.');
                window.print();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print Demo View</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Section Jump Links (Non-sticky to preserve viewport space) */}
      <nav
        aria-label="Mobile section links"
        className="md:hidden bg-white border-b border-slate-200 px-4 py-2.5 overflow-x-auto print:hidden"
      >
        <div className="flex items-center gap-5 text-xs font-medium text-slate-600">
          <a href="#overview" className="hover:text-slate-900 whitespace-nowrap shrink-0">
            Overview
          </a>
          <a href="#upload-demo" className="hover:text-slate-900 whitespace-nowrap shrink-0">
            Upload Demo
          </a>
          <a href="#achievements" className="hover:text-slate-900 whitespace-nowrap shrink-0">
            Achievements
          </a>
          <a href="#trends-spend" className="hover:text-slate-900 whitespace-nowrap shrink-0">
            Trends &amp; Spend
          </a>
          <a href="#yearly-summary" className="hover:text-slate-900 whitespace-nowrap shrink-0">
            Summary
          </a>
        </div>
      </nav>

      <main
        id="top"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8"
      >
        {/* Prototype Intro & Demonstration Controls */}
        <section className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700">
              {SAMPLE_PROFILE.editionLabel} · {SAMPLE_PROFILE.personaName}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 text-balance">
              Year-in-Review Analyst – Basic Edition
            </h1>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Frontend prototype demonstrating a structured annual review dashboard.{' '}
              {SAMPLE_PROFILE.datasetNote}
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto print:hidden"
            role="tablist"
            aria-label="Dashboard focus filter"
          >
            {(
              [
                { id: 'all', label: 'All Sections' },
                { id: 'achievements', label: 'Achievements' },
                { id: 'productivity', label: 'Productivity' },
                { id: 'expenses', label: 'Expenses' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={sectionFilter === tab.id}
                onClick={() => setSectionFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sectionFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {demoNotice && (
          <div
            className="bg-white border border-slate-200 rounded-md px-4 py-3 flex items-center justify-between gap-4 text-xs text-slate-700"
            role="status"
          >
            <span>{demoNotice}</span>
            <button
              type="button"
              onClick={() => setDemoNotice(null)}
              className="text-slate-500 hover:text-slate-900 font-medium cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 1. Yearly Overview */}
        <section id="overview" aria-labelledby="overview-heading">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
            <div>
              <h2
                id="overview-heading"
                className="text-xl font-bold text-slate-900"
              >
                Yearly Overview
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Static sample figures for fictional review year {SAMPLE_PROFILE.reviewYear}
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500">
              Sample Dataset · No Live Processing
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SAMPLE_YEARLY_OVERVIEW.map((card) => (
              <div
                key={card.label}
                className="bg-white border border-slate-200 rounded-lg p-5"
              >
                <p className="text-xs font-medium text-slate-500">{card.label}</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-2">
                  {card.value}
                </p>
                <p className="text-xs text-slate-600 mt-1">{card.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Demonstration Upload Interface */}
        <DemoUploadPanel onShowDemoToast={showNotice} />

        {/* 3. Achievement Cards */}
        {(sectionFilter === 'all' || sectionFilter === 'achievements') && (
          <section id="achievements" aria-labelledby="achievements-heading">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2
                  id="achievements-heading"
                  className="text-xl font-bold text-slate-900"
                >
                  Sample Achievement Highlights
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Hardcoded milestone cards illustrating key wins across four quarters
                </p>
              </div>
              <Award className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SAMPLE_ACHIEVEMENTS.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-lg p-5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {item.quarter} · {item.category}
                    </span>
                    <span className="font-mono font-semibold text-emerald-700">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mt-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {item.impact}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 4. Monthly Activity Chart + Productivity Statistics + Expense Summary */}
        {(sectionFilter === 'all' ||
          sectionFilter === 'productivity' ||
          sectionFilter === 'expenses') && (
          <section
            id="trends-spend"
            className="space-y-6"
            aria-label="Monthly activity, productivity statistics, and expense summary"
          >
            <MonthlyActivityChart />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Productivity Statistics */}
              {(sectionFilter === 'all' || sectionFilter === 'productivity') && (
                <div
                  className={`${
                    sectionFilter === 'productivity'
                      ? 'lg:col-span-12'
                      : 'lg:col-span-6'
                  } bg-white border border-slate-200 rounded-lg p-6`}
                >
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        Productivity Statistics
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Sample cadence and deep-work metrics
                      </p>
                    </div>
                    <TrendingUp
                      className="w-4 h-4 text-blue-700 shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <dl className="mt-4 divide-y divide-slate-100">
                    {SAMPLE_PRODUCTIVITY_STATS.map((stat) => (
                      <div
                        key={stat.label}
                        className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4 text-sm"
                      >
                        <dt className="text-slate-600">{stat.label}</dt>
                        <dd className="font-mono tabular-nums font-medium text-slate-900 text-right">
                          {stat.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Expense Summary */}
              {(sectionFilter === 'all' || sectionFilter === 'expenses') && (
                <div
                  className={`${
                    sectionFilter === 'expenses' ? 'lg:col-span-12' : 'lg:col-span-6'
                  } bg-white border border-slate-200 rounded-lg p-6`}
                >
                  <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        Expense Summary
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Sample annual spending breakdown by category
                      </p>
                    </div>
                    <span className="text-sm font-mono tabular-nums font-semibold text-slate-900">
                      $18,420 total
                    </span>
                  </div>

                  {/* Stacked proportion overview bar */}
                  <div
                    className="mt-4 h-2.5 w-full rounded-sm overflow-hidden flex gap-0.5 bg-slate-100"
                    aria-hidden="true"
                  >
                    {SAMPLE_EXPENSE_CATEGORIES.map((cat, idx) => (
                      <div
                        key={cat.category}
                        className={EXPENSE_BAR_COLORS[idx % EXPENSE_BAR_COLORS.length]}
                        style={{ width: `${cat.sharePct}%` }}
                        title={`${cat.category}: ${cat.sharePct}%`}
                      />
                    ))}
                  </div>

                  <div className="mt-4 space-y-3.5">
                    {SAMPLE_EXPENSE_CATEGORIES.map((cat, idx) => (
                      <div key={cat.category}>
                        <div className="flex items-baseline justify-between text-sm">
                          <span className="font-medium text-slate-800 inline-flex items-center gap-2">
                            <span
                              className={`w-2 h-2 rounded-xs shrink-0 ${
                                EXPENSE_BAR_COLORS[idx % EXPENSE_BAR_COLORS.length]
                              }`}
                              aria-hidden="true"
                            />
                            <span>{cat.category}</span>
                          </span>
                          <span className="font-mono tabular-nums text-slate-900">
                            ${cat.amountUsd.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex-1 h-1.5 bg-slate-100 rounded-xs overflow-hidden">
                            <div
                              className={`h-full ${
                                EXPENSE_BAR_COLORS[idx % EXPENSE_BAR_COLORS.length]
                              }`}
                              style={{ width: `${cat.sharePct}%` }}
                            />
                          </div>
                          <span className="text-xs font-mono tabular-nums text-slate-500 w-24 text-right">
                            {cat.sharePct}% · {cat.transactions}x
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 5. Challenges and Recommendations */}
        <section
          aria-labelledby="challenges-rec-heading"
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <h2
              id="challenges-rec-heading"
              className="text-base font-semibold text-slate-900 pb-4 border-b border-slate-200"
            >
              Sample Challenges
            </h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {SAMPLE_CHALLENGES.map((item) => (
                <li key={item.title} className="py-3.5 first:pt-0 last:pb-0">
                  <p className="text-xs font-mono text-amber-700">{item.period}</p>
                  <h3 className="text-sm font-semibold text-slate-900 mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <h2 className="text-base font-semibold text-slate-900 pb-4 border-b border-slate-200">
              Sample Recommendations
            </h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {SAMPLE_RECOMMENDATIONS.map((rec) => (
                <li key={rec.title} className="py-3.5 first:pt-0 last:pb-0">
                  <p className="text-xs font-mono text-blue-700">{rec.focusArea}</p>
                  <h3 className="text-sm font-semibold text-slate-900 mt-1">
                    {rec.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {rec.action}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Predefined Yearly Summary (Static Text) */}
        <section
          id="yearly-summary"
          className="bg-white border border-slate-200 rounded-lg p-6"
          aria-labelledby="summary-heading"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-4 border-b border-slate-200">
            <h2 id="summary-heading" className="text-lg font-bold text-slate-900">
              {PREDEFINED_YEARLY_SUMMARY.title}
            </h2>
            <span className="text-xs font-mono text-slate-500">
              Static Predefined Copy
            </span>
          </div>

          <div className="mt-4 space-y-4 max-w-4xl text-sm text-slate-700 leading-relaxed">
            <p>{PREDEFINED_YEARLY_SUMMARY.overview}</p>
            <p>{PREDEFINED_YEARLY_SUMMARY.balanceNote}</p>
            <p className="text-xs text-slate-500 pt-3 border-t border-slate-100">
              {PREDEFINED_YEARLY_SUMMARY.closingTakeaway}
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Year-in-Review Analyst – Basic Edition</span>
          <span>
            Frontend prototype · Hardcoded sample data · Ready for static deployment
          </span>
        </div>
      </footer>
    </div>
  );
}
