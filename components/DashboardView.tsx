'use client';

import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import {
  AttendanceRecord,
  MonthlySummary,
  OverallStats,
  Subject,
  SubjectStats,
  formatReadableDate,
} from '@/lib/attendance';
import { AttendanceStatusText, HealthIndicator } from './StatusText';
import { ModuleId } from './Sidebar';

interface DashboardViewProps {
  overall: OverallStats;
  subjectStats: SubjectStats[];
  monthly: MonthlySummary[];
  records: AttendanceRecord[];
  subjects: Subject[];
  onNavigate: (module: ModuleId) => void;
  onInspectSubject: (stats: SubjectStats) => void;
  onQuickLog: () => void;
}

export function DashboardView({
  overall,
  subjectStats,
  monthly,
  records,
  subjects,
  onNavigate,
  onInspectSubject,
  onQuickLog,
}: DashboardViewProps) {
  const subjectMap = new Map(subjects.map((s) => [s.id, s]));
  const recentRecords = [...records]
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
    .slice(0, 6);

  const maxMonthlyConducted = Math.max(1, ...monthly.map((m) => m.conducted));

  return (
    <div className="space-y-6">
      {/* KPI Summary Strip */}
      <section aria-label="Attendance overview metrics">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Total Subjects</span>
              <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            </div>
            <p className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-2">
              {overall.totalSubjects}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Active courses</p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Classes Conducted</span>
              <ClipboardCheck className="w-4 h-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            </div>
            <p className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-2">
              {overall.totalConducted}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Logged sessions</p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Classes Attended</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            </div>
            <p className="font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-2">
              {overall.totalPresent}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Marked Present</p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Classes Missed</span>
              <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            </div>
            <p className="font-mono text-2xl font-bold text-rose-700 dark:text-rose-400 tabular-nums mt-2">
              {overall.totalAbsent}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Marked Absent</p>
          </div>

          <div className="col-span-2 lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Overall Attendance</span>
              <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            </div>
            <p className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-2">
              {overall.overallPercentage.toFixed(1)}%
            </p>
            <div className="mt-1">
              <HealthIndicator health={overall.health} compact />
            </div>
          </div>
        </div>
      </section>

      {/* Low Attendance Warnings */}
      {overall.lowAttendanceSubjects.length > 0 && (
        <section
          aria-label="Low attendance warnings"
          className="bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/80 rounded-xl p-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-base font-semibold text-rose-950 dark:text-rose-100">
                Low Attendance Warnings ({overall.lowAttendanceSubjects.length}{' '}
                {overall.lowAttendanceSubjects.length === 1 ? 'Subject' : 'Subjects'} Below 75%)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:underline whitespace-nowrap"
            >
              <span>Open Recovery Calculator</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="divide-y divide-rose-200/80 dark:divide-rose-900/60">
            {overall.lowAttendanceSubjects.map((st) => (
              <div
                key={st.subject.id}
                className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
              >
                <div className="min-w-0">
                  <span className="font-medium text-rose-950 dark:text-rose-100">
                    {st.subject.name}
                  </span>
                  <span className="text-rose-700 dark:text-rose-300 text-xs ml-2 font-mono">
                    {st.subject.code}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <span className="font-mono font-semibold text-rose-700 dark:text-rose-300 tabular-nums">
                    {st.percentage.toFixed(1)}% ({st.present}/{st.conducted})
                  </span>
                  <span className="text-rose-800 dark:text-rose-200">
                    Need{' '}
                    <strong className="font-mono tabular-nums">{st.classesNeededFor75}</strong>{' '}
                    consecutive {st.classesNeededFor75 === 1 ? 'class' : 'classes'} for 75%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main 2-Column Workspace: Subject Progress + Monthly Overview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Subject-wise Attendance Progress */}
        <section
          aria-label="Subject-wise attendance progress"
          className="xl:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6"
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Subject-Wise Attendance Progress
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Minimum 75% threshold marked across all enrolled courses
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('subjects')}
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
            >
              Manage Subjects
            </button>
          </div>

          {subjectStats.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No subjects configured yet.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('subjects')}
                className="mt-3 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition-colors"
              >
                Add First Subject
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {subjectStats.map((st) => {
                const barColor =
                  st.conducted === 0
                    ? 'bg-slate-300 dark:bg-slate-700'
                    : st.health === 'good'
                    ? 'bg-indigo-600 dark:bg-indigo-500'
                    : st.health === 'satisfactory'
                    ? 'bg-violet-600 dark:bg-violet-500'
                    : 'bg-rose-600 dark:bg-rose-500';

                return (
                  <div key={st.subject.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-4 mb-1.5">
                      <button
                        type="button"
                        onClick={() => onInspectSubject(st)}
                        className="text-left group min-w-0"
                      >
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate block">
                          {st.subject.name}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono">{st.subject.code}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{st.subject.faculty}</span>
                        </span>
                      </button>

                      <div className="text-right shrink-0">
                        <span className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                          {st.conducted > 0 ? `${st.percentage.toFixed(1)}%` : '—'}
                        </span>
                        <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                          {st.present}/{st.conducted} classes
                        </div>
                      </div>
                    </div>

                    <div className="relative h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                        style={{ width: `${Math.min(100, Math.max(0, st.percentage))}%` }}
                      />
                      {/* 75% Reference Tick */}
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-slate-500/80 dark:bg-slate-400/80"
                        style={{ left: '75%' }}
                        title="75% minimum requirement"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Monthly Attendance Overview Chart */}
        <section
          aria-label="Monthly attendance overview"
          className="xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6"
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Monthly Attendance Overview
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Present vs. absent distribution by month
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
            >
              Full Reports
            </button>
          </div>

          {monthly.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              No monthly attendance data recorded yet.
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-5 text-xs text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-indigo-600 dark:bg-indigo-500" />
                  Present
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-rose-500 dark:bg-rose-400" />
                  Absent
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 pt-1">
                {monthly.map((m) => {
                  const totalWidth = (m.conducted / maxMonthlyConducted) * 100;
                  const presentWidth = m.conducted > 0 ? (m.present / m.conducted) * 100 : 0;
                  return (
                    <div key={m.monthKey} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {m.label}
                        </span>
                        <span className="font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                          {m.present}P / {m.absent}A ·{' '}
                          <strong className="text-slate-900 dark:text-white">
                            {m.percentage.toFixed(1)}%
                          </strong>
                        </span>
                      </div>
                      <div className="h-3.5 w-full rounded-md bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full flex rounded-md overflow-hidden"
                          style={{ width: `${Math.max(8, totalWidth)}%` }}
                        >
                          <div
                            className="h-full bg-indigo-600 dark:bg-indigo-500"
                            style={{ width: `${presentWidth}%` }}
                          />
                          <div
                            className="h-full bg-rose-500 dark:bg-rose-400"
                            style={{ width: `${100 - presentWidth}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Recent Attendance Records */}
      <section
        aria-label="Recent attendance records"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Recent Attendance Records
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Latest logged classroom sessions
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('attendance')}
            className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
          >
            View All Records
          </button>
        </div>

        {recentRecords.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No attendance records logged yet.
            </p>
            <button
              type="button"
              onClick={onQuickLog}
              className="mt-3 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition-colors"
            >
              Log First Attendance
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-6">Date</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Topic</th>
                  <th className="py-3 px-4">Teacher</th>
                  <th className="py-3 px-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {recentRecords.map((rec) => {
                  const sub = subjectMap.get(rec.subjectId);
                  return (
                    <tr
                      key={rec.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3 px-6 font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums whitespace-nowrap">
                        {formatReadableDate(rec.date)}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {sub?.name ?? 'Removed Subject'}
                        </span>
                        {sub?.code && (
                          <span className="ml-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                            {sub.code}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300 max-w-xs truncate">
                        {rec.topic}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {rec.teacher}
                      </td>
                      <td className="py-3 px-6 text-right whitespace-nowrap">
                        <div className="inline-flex justify-end">
                          <AttendanceStatusText status={rec.status} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
