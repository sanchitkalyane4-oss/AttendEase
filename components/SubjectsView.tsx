'use client';

import { useState } from 'react';
import { BookOpen, Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { Subject, SubjectStats } from '@/lib/attendance';
import { HealthIndicator } from './StatusText';

interface SubjectsViewProps {
  subjectStats: SubjectStats[];
  onAddSubject: () => void;
  onEditSubject: (subject: Subject) => void;
  onDeleteSubject: (subject: Subject) => void;
  onInspectSubject: (stats: SubjectStats) => void;
}

export function SubjectsView({
  subjectStats,
  onAddSubject,
  onEditSubject,
  onDeleteSubject,
  onInspectSubject,
}: SubjectsViewProps) {
  const [search, setSearch] = useState('');

  const filtered = subjectStats.filter((st) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      st.subject.name.toLowerCase().includes(q) ||
      st.subject.code.toLowerCase().includes(q) ||
      st.subject.faculty.toLowerCase().includes(q) ||
      st.subject.semester.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Action & Search Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search subjects by name, code, or faculty..."
            aria-label="Search subjects"
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>

        <button
          type="button"
          onClick={onAddSubject}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Add Subject</span>
        </button>
      </div>

      {/* Empty States */}
      {subjectStats.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            No subjects added yet
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
            Add your B.Tech CSE (AI &amp; ML) courses to start logging attendance and calculating 75% eligibility targets.
          </p>
          <button
            type="button"
            onClick={onAddSubject}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add First Subject</span>
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            No subjects matched &ldquo;{search}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearch('')}
            className="mt-3 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((st) => (
            <article
              key={st.subject.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-indigo-300 dark:hover:border-indigo-800 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                      {st.subject.code} · {st.subject.semester}
                    </p>
                    <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white mt-1">
                      {st.subject.name}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {st.subject.faculty}
                    </p>
                  </div>
                  <span className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums shrink-0">
                    {st.conducted > 0 ? `${st.percentage.toFixed(1)}%` : '—'}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        st.conducted === 0
                          ? 'bg-slate-300 dark:bg-slate-700'
                          : st.health === 'good'
                          ? 'bg-indigo-600 dark:bg-indigo-500'
                          : st.health === 'satisfactory'
                          ? 'bg-violet-600 dark:bg-violet-500'
                          : 'bg-rose-600 dark:bg-rose-500'
                      }`}
                      style={{ width: `${Math.min(100, Math.max(0, st.percentage))}%` }}
                    />
                  </div>
                </div>

                {/* Key Metrics Row */}
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-mono tabular-nums">
                    {st.present}P / {st.absent}A ({st.conducted} of {st.subject.totalClasses})
                  </span>
                  {st.conducted > 0 ? (
                    <HealthIndicator health={st.health} compact />
                  ) : (
                    <span className="text-slate-400 dark:text-slate-500">No logs yet</span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onInspectSubject(st)}
                  aria-label={`View details for '${st.subject.name}'`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Details</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onEditSubject(st.subject)}
                    aria-label={`Edit '${st.subject.name}'`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteSubject(st.subject)}
                    aria-label={`Delete '${st.subject.name}'`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
