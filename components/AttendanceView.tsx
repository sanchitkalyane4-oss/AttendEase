'use client';

import { useState } from 'react';
import { ClipboardCheck, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import {
  AttendanceRecord,
  AttendanceStatus,
  Subject,
  filterAndSortRecords,
  formatReadableDate,
} from '@/lib/attendance';
import { AttendanceStatusText } from './StatusText';

interface AttendanceViewProps {
  subjects: Subject[];
  records: AttendanceRecord[];
  onAddRecord: () => void;
  onEditRecord: (record: AttendanceRecord) => void;
  onDeleteRecord: (record: AttendanceRecord) => void;
}

export function AttendanceView({
  subjects,
  records,
  onAddRecord,
  onEditRecord,
  onDeleteRecord,
}: AttendanceViewProps) {
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'All' | AttendanceStatus>('All');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'subject-asc' | 'status-asc'>(
    'date-desc'
  );

  const subjectMap = new Map(subjects.map((s) => [s.id, s]));
  const filtered = filterAndSortRecords(records, subjects, {
    subjectId: subjectFilter,
    status: statusFilter,
    search,
    sortBy,
  });

  return (
    <div className="space-y-6">
      {/* Filter & Action Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search topic, teacher, remarks..."
                aria-label="Search attendance records"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              aria-label="Filter by subject"
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              <option value="all">All Subjects</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} — {s.name}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | AttendanceStatus)}
              aria-label="Filter by status"
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              <option value="All">All Statuses</option>
              <option value="Present">Present Only</option>
              <option value="Absent">Absent Only</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as 'date-desc' | 'date-asc' | 'subject-asc' | 'status-asc'
                )
              }
              aria-label="Sort attendance records"
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="subject-asc">Subject (A–Z)</option>
              <option value="status-asc">Status (Absent/Present)</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onAddRecord}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Log Attendance</span>
          </button>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>
            Showing <strong className="font-mono text-slate-900 dark:text-white tabular-nums">{filtered.length}</strong> of{' '}
            <strong className="font-mono text-slate-900 dark:text-white tabular-nums">{records.length}</strong> records
          </span>
          {(search || subjectFilter !== 'all' || statusFilter !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSubjectFilter('all');
                setStatusFilter('All');
              }}
              className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {records.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4">
              <ClipboardCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              No attendance records logged
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Log your first classroom session to begin tracking your attendance percentage.
            </p>
            <button
              type="button"
              onClick={onAddRecord}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Log Attendance</span>
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No attendance records match the selected filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-6">Date</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Class / Topic</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Teacher</th>
                  <th className="py-3 px-4">Remarks</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {filtered.map((rec) => {
                  const sub = subjectMap.get(rec.subjectId);
                  const subLabel = sub?.name ?? 'Unknown Subject';
                  return (
                    <tr
                      key={rec.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3.5 px-6 font-mono text-xs text-slate-700 dark:text-slate-300 tabular-nums whitespace-nowrap">
                        {formatReadableDate(rec.date)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {subLabel}
                        </div>
                        {sub?.code && (
                          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                            {sub.code}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 dark:text-slate-200 max-w-xs">
                        {rec.topic}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <AttendanceStatusText status={rec.status} />
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {rec.teacher}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400 max-w-[180px] truncate">
                        {rec.remarks || '—'}
                      </td>
                      <td className="py-3.5 px-6 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onEditRecord(rec)}
                            aria-label={`Edit attendance for ${subLabel} on ${rec.date}`}
                            className="p-2 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors"
                          >
                            <Pencil className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRecord(rec)}
                            aria-label={`Delete attendance for ${subLabel} on ${rec.date}`}
                            className="p-2 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
