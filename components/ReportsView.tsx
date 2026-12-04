'use client';

import { useState } from 'react';
import { Download, Search } from 'lucide-react';
import {
  AttendanceRecord,
  Subject,
  buildCsvContent,
  calculatePercentage,
  computeMonthlyBreakdown,
  computeSubjectStats,
  filterAndSortRecords,
  formatReadableDate,
  getAttendanceHealth,
  getIsoWeekKey,
} from '@/lib/attendance';
import { AttendanceStatusText, HealthIndicator } from './StatusText';

type ReportTab = 'daily' | 'weekly' | 'monthly' | 'subject';

interface ReportsViewProps {
  subjects: Subject[];
  records: AttendanceRecord[];
}

export function ReportsView({ subjects, records }: ReportsViewProps) {
  const [activeTab, setActiveTab] = useState<ReportTab>('daily');
  const [search, setSearch] = useState('');
  const [subjectId, setSubjectId] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'subject-asc' | 'status-asc'>(
    'date-desc'
  );
  const [exportNotice, setExportNotice] = useState('');

  const subjectMap = new Map(subjects.map((s) => [s.id, s]));

  const filteredRecords = filterAndSortRecords(records, subjects, {
    subjectId,
    startDate: startDate || undefined,
    endDate: endDate || undefined,
    search,
    sortBy,
  });

  const presentCount = filteredRecords.filter((r) => r.status === 'Present').length;
  const absentCount = filteredRecords.length - presentCount;
  const filteredPct = calculatePercentage(presentCount, filteredRecords.length);

  // Weekly aggregation
  const weeklyMap = new Map<string, { conducted: number; present: number; absent: number }>();
  for (const r of filteredRecords) {
    const key = getIsoWeekKey(r.date);
    const cur = weeklyMap.get(key) ?? { conducted: 0, present: 0, absent: 0 };
    cur.conducted += 1;
    if (r.status === 'Present') cur.present += 1;
    else cur.absent += 1;
    weeklyMap.set(key, cur);
  }
  const weeklyRows = Array.from(weeklyMap.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([week, stats]) => ({
      week,
      ...stats,
      percentage: calculatePercentage(stats.present, stats.conducted),
    }));

  const monthlyRows = [...computeMonthlyBreakdown(filteredRecords)].reverse();
  const subjectRows = subjects
    .filter((s) => subjectId === 'all' || s.id === subjectId)
    .map((s) => computeSubjectStats(s, filteredRecords));

  const handleExportCsv = () => {
    const csv = buildCsvContent(subjects, filteredRecords);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `attendease-report-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportNotice(`Exported ${filteredRecords.length} records to CSV.`);
    window.setTimeout(() => setExportNotice(''), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Report Type Tabs + Export CSV */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Report format"
          className="inline-flex items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 self-start"
        >
          {(
            [
              { id: 'daily', label: 'Daily' },
              { id: 'weekly', label: 'Weekly' },
              { id: 'monthly', label: 'Monthly' },
              { id: 'subject', label: 'Subject-Wise' },
            ] as { id: ReportTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {exportNotice && (
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {exportNotice}
            </span>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredRecords.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search topic, teacher..."
              aria-label="Search reports"
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            aria-label="Filter report by subject"
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            <option value="all">All Subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.code} — {s.name}
              </option>
            ))}
          </select>

          <div>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              aria-label="From date"
              title="From date"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <div>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              aria-label="To date"
              title="To date"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(
                e.target.value as 'date-desc' | 'date-asc' | 'subject-asc' | 'status-asc'
              )
            }
            aria-label="Sort report records"
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            <option value="date-desc">Date (Newest)</option>
            <option value="date-asc">Date (Oldest)</option>
            <option value="subject-asc">Subject (A–Z)</option>
            <option value="status-asc">Status</option>
          </select>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Filtered Sessions</p>
          <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">
            {filteredRecords.length}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Present Summary</p>
          <p className="font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
            {presentCount}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Absent Summary</p>
          <p className="font-mono text-xl font-bold text-rose-600 dark:text-rose-400 tabular-nums mt-1">
            {absentCount}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Report Rate</p>
          <p className="font-mono text-xl font-bold text-indigo-600 dark:text-indigo-400 tabular-nums mt-1">
            {filteredRecords.length > 0 ? `${filteredPct.toFixed(1)}%` : '—'}
          </p>
        </div>
      </div>

      {/* Report Data Output */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        {activeTab === 'daily' && (
          <div className="overflow-x-auto">
            {filteredRecords.length === 0 ? (
              <p className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                No attendance records match the current report filters.
              </p>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-6">Date</th>
                    <th className="py-3 px-4">Code</th>
                    <th className="py-3 px-4">Subject</th>
                    <th className="py-3 px-4">Topic</th>
                    <th className="py-3 px-4">Teacher</th>
                    <th className="py-3 px-6 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {filteredRecords.map((r) => {
                    const sub = subjectMap.get(r.subjectId);
                    return (
                      <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-6 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {formatReadableDate(r.date)}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {sub?.code ?? '—'}
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                          {sub?.name ?? 'Unknown'}
                        </td>
                        <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{r.topic}</td>
                        <td className="py-3 px-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                          {r.teacher}
                        </td>
                        <td className="py-3 px-6 text-right whitespace-nowrap">
                          <div className="inline-flex justify-end">
                            <AttendanceStatusText status={r.status} />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'weekly' && (
          <div className="overflow-x-auto">
            {weeklyRows.length === 0 ? (
              <p className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                No weekly data available for the current filters.
              </p>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-6">ISO Week</th>
                    <th className="py-3 px-4 text-right">Conducted</th>
                    <th className="py-3 px-4 text-right">Present</th>
                    <th className="py-3 px-4 text-right">Absent</th>
                    <th className="py-3 px-4 text-right">Attendance %</th>
                    <th className="py-3 px-6 text-right">Standing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {weeklyRows.map((w) => (
                    <tr key={w.week} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3.5 px-6 font-mono font-medium text-slate-900 dark:text-white">
                        {w.week}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums">{w.conducted}</td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                        {w.present}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-rose-700 dark:text-rose-400">
                        {w.absent}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold tabular-nums">
                        {w.percentage.toFixed(1)}%
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <div className="inline-flex justify-end">
                          <HealthIndicator health={getAttendanceHealth(w.percentage)} compact />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'monthly' && (
          <div className="overflow-x-auto">
            {monthlyRows.length === 0 ? (
              <p className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                No monthly data available for the current filters.
              </p>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-6">Month</th>
                    <th className="py-3 px-4 text-right">Conducted</th>
                    <th className="py-3 px-4 text-right">Present</th>
                    <th className="py-3 px-4 text-right">Absent</th>
                    <th className="py-3 px-4 text-right">Attendance %</th>
                    <th className="py-3 px-6 text-right">Standing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {monthlyRows.map((m) => (
                    <tr key={m.monthKey} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3.5 px-6 font-medium text-slate-900 dark:text-white">
                        {m.label}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums">{m.conducted}</td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                        {m.present}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-rose-700 dark:text-rose-400">
                        {m.absent}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold tabular-nums">
                        {m.percentage.toFixed(1)}%
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <div className="inline-flex justify-end">
                          <HealthIndicator health={getAttendanceHealth(m.percentage)} compact />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'subject' && (
          <div className="overflow-x-auto">
            {subjectRows.length === 0 ? (
              <p className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                No subjects found.
              </p>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-6">Subject</th>
                    <th className="py-3 px-4">Faculty</th>
                    <th className="py-3 px-4 text-right">Conducted</th>
                    <th className="py-3 px-4 text-right">Present</th>
                    <th className="py-3 px-4 text-right">Absent</th>
                    <th className="py-3 px-4 text-right">Percentage</th>
                    <th className="py-3 px-6 text-right">Standing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {subjectRows.map((st) => (
                    <tr key={st.subject.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3.5 px-6 whitespace-nowrap">
                        <div className="font-medium text-slate-900 dark:text-white">
                          {st.subject.name}
                        </div>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {st.subject.code}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {st.subject.faculty}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums">{st.conducted}</td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                        {st.present}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-rose-700 dark:text-rose-400">
                        {st.absent}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold tabular-nums">
                        {st.conducted > 0 ? `${st.percentage.toFixed(1)}%` : '—'}
                      </td>
                      <td className="py-3.5 px-6 text-right whitespace-nowrap">
                        {st.conducted > 0 ? (
                          <div className="inline-flex justify-end">
                            <HealthIndicator health={st.health} compact />
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">No data</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
