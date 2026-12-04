'use client';

import { useState } from 'react';
import { Calculator as CalcIcon } from 'lucide-react';
import {
  OverallStats,
  SubjectStats,
  calculateClassesNeededFor75,
  calculatePercentage,
  calculateSafeSkipClasses,
  getAttendanceHealth,
} from '@/lib/attendance';
import { HealthIndicator } from './StatusText';

interface CalculatorViewProps {
  overall: OverallStats;
  subjectStats: SubjectStats[];
}

export function CalculatorView({ overall, subjectStats }: CalculatorViewProps) {
  const [selectedScope, setSelectedScope] = useState<string>('overall');
  const [extraPresent, setExtraPresent] = useState<number>(5);
  const [extraAbsent, setExtraAbsent] = useState<number>(0);

  const activeSubject = subjectStats.find((s) => s.subject.id === selectedScope);
  const basePresent = activeSubject ? activeSubject.present : overall.totalPresent;
  const baseConducted = activeSubject ? activeSubject.conducted : overall.totalConducted;

  const simPresent = basePresent + Math.max(0, extraPresent);
  const simConducted = baseConducted + Math.max(0, extraPresent) + Math.max(0, extraAbsent);
  const simPercentage = calculatePercentage(simPresent, simConducted);
  const simHealth = simConducted === 0 ? 'satisfactory' : getAttendanceHealth(simPercentage);
  const simNeeded = calculateClassesNeededFor75(simPresent, simConducted);
  const simMargin = calculateSafeSkipClasses(simPresent, simConducted);

  return (
    <div className="space-y-6">
      {/* Formula & Indicator Legend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <CalcIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Attendance Calculation Formula
            </h2>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
            Attendance Percentage = (Present Classes / Total Conducted Classes) × 100
          </div>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Overall %</p>
              <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
                {overall.overallPercentage.toFixed(1)}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Present</p>
              <p className="font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">
                {overall.totalPresent}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Absent</p>
              <p className="font-mono text-xl font-bold text-rose-600 dark:text-rose-400 tabular-nums mt-0.5">
                {overall.totalAbsent}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Conducted</p>
              <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
                {overall.totalConducted}
              </p>
            </div>
          </div>
        </section>

        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-3">
            University Standing Criteria
          </h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <HealthIndicator health="good" />
              <span className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                85.0% and above
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <HealthIndicator health="satisfactory" />
              <span className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                75.0% to 84.9%
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <HealthIndicator health="low" />
              <span className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                Below 75.0%
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Subject-wise Recovery Table */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Subject-Wise Percentage &amp; 75% Target Analysis
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Consecutive future classes required to reach 75% (or safe buffer classes above 75%)
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-3 px-6">Subject</th>
                <th className="py-3 px-4 text-right">Present</th>
                <th className="py-3 px-4 text-right">Absent</th>
                <th className="py-3 px-4 text-right">Conducted</th>
                <th className="py-3 px-4 text-right">Percentage</th>
                <th className="py-3 px-4">Indicator</th>
                <th className="py-3 px-6 text-right">75% Requirement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {subjectStats.map((st) => (
                <tr
                  key={st.subject.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-3.5 px-6 whitespace-nowrap">
                    <div className="font-medium text-slate-900 dark:text-slate-100">
                      {st.subject.name}
                    </div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {st.subject.code}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                    {st.present}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-rose-700 dark:text-rose-400">
                    {st.absent}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                    {st.conducted}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                    {st.conducted > 0 ? `${st.percentage.toFixed(1)}%` : '—'}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {st.conducted > 0 ? (
                      <HealthIndicator health={st.health} compact />
                    ) : (
                      <span className="text-xs text-slate-400">No classes</span>
                    )}
                  </td>
                  <td className="py-3.5 px-6 text-right whitespace-nowrap text-xs">
                    {st.conducted === 0 ? (
                      <span className="text-slate-400">Log first class</span>
                    ) : st.classesNeededFor75 > 0 ? (
                      <span className="font-medium text-rose-700 dark:text-rose-400">
                        Attend{' '}
                        <strong className="font-mono tabular-nums">
                          {st.classesNeededFor75}
                        </strong>{' '}
                        consecutive {st.classesNeededFor75 === 1 ? 'class' : 'classes'}
                      </span>
                    ) : (
                      <span className="text-slate-600 dark:text-slate-300">
                        Safe margin:{' '}
                        <strong className="font-mono tabular-nums text-slate-900 dark:text-white">
                          {st.safeSkipClasses}
                        </strong>{' '}
                        {st.safeSkipClasses === 1 ? 'class' : 'classes'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Attendance Recovery & What-If Simulator */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <div className="mb-5">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            What-If Attendance Planner
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Project how upcoming attended or missed classes will affect your attendance standing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="sim-scope"
              className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
            >
              Select Subject or Overall
            </label>
            <select
              id="sim-scope"
              value={selectedScope}
              onChange={(e) => setSelectedScope(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              <option value="overall">Overall Attendance</option>
              {subjectStats.map((st) => (
                <option key={st.subject.id} value={st.subject.id}>
                  {st.subject.code} — {st.subject.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="sim-present"
              className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
            >
              Upcoming Classes Attended
            </label>
            <input
              id="sim-present"
              type="number"
              min={0}
              max={100}
              value={extraPresent}
              onChange={(e) => setExtraPresent(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono tabular-nums text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <div>
            <label
              htmlFor="sim-absent"
              className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
            >
              Upcoming Classes Missed
            </label>
            <input
              id="sim-absent"
              type="number"
              min={0}
              max={100}
              value={extraAbsent}
              onChange={(e) => setExtraAbsent(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono tabular-nums text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Projected Percentage</p>
              <p className="font-mono text-2xl font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                {simPercentage.toFixed(1)}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Projected Totals</p>
              <p className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                {simPresent} / {simConducted} classes
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-1">
            <HealthIndicator health={simHealth} />
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {simNeeded > 0
                ? `Still need ${simNeeded} more consecutive class${simNeeded === 1 ? '' : 'es'} for 75%.`
                : `Safe buffer of ${simMargin} class${simMargin === 1 ? '' : 'es'} above 75%.`}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
