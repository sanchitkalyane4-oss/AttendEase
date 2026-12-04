'use client';

import { useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import {
  AttendanceRecord,
  Subject,
  formatReadableDate,
  getCalendarMonthGrid,
} from '@/lib/attendance';
import { AttendanceStatusText } from './StatusText';

const MONTH_FULL_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface CalendarViewProps {
  subjects: Subject[];
  records: AttendanceRecord[];
  onLogForDate: (dateStr: string) => void;
}

export function CalendarView({ subjects, records, onLogForDate }: CalendarViewProps) {
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11); // December 2026
  const [selectedDate, setSelectedDate] = useState('2026-12-04');

  const subjectMap = new Map(subjects.map((s) => [s.id, s]));
  const cells = getCalendarMonthGrid(viewYear, viewMonth, records);
  const selectedRecords = records.filter((r) => r.date === selectedDate);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goCurrentMonth = () => {
    setViewYear(2026);
    setViewMonth(11);
    setSelectedDate('2026-12-04');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Monthly Calendar Grid */}
      <section
        aria-label="Monthly attendance calendar"
        className="xl:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {MONTH_FULL_NAMES[viewMonth]} {viewYear}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select any date to inspect logged Present and Absent classes
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label="Previous month"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goCurrentMonth}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Dec 2026
            </button>
            <button
              type="button"
              onClick={goNextMonth}
              aria-label="Next month"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600 dark:text-slate-300 mb-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-500" />
            Present logged
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-rose-600 dark:bg-rose-500" />
            Absent logged
          </span>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1.5 mb-1.5">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="py-2 text-center text-xs font-semibold text-slate-500 dark:text-slate-400"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Date Cells */}
        <div className="grid grid-cols-7 gap-1.5">
          {cells.map((cell) => {
            const isSelected = cell.dateStr === selectedDate;
            const hasRecords = cell.records.length > 0;
            return (
              <button
                key={cell.dateStr}
                type="button"
                onClick={() => setSelectedDate(cell.dateStr)}
                aria-label={`${formatReadableDate(cell.dateStr)}, ${cell.presentCount} present, ${cell.absentCount} absent`}
                aria-pressed={isSelected}
                className={`min-h-[68px] sm:min-h-[78px] p-2 rounded-lg border text-left flex flex-col justify-between transition-colors ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 dark:border-indigo-500'
                    : cell.inCurrentMonth
                    ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                    : 'border-slate-100 dark:border-slate-800/50 bg-slate-50/60 dark:bg-slate-950/40 text-slate-400 dark:text-slate-600'
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    isSelected
                      ? 'text-indigo-700 dark:text-indigo-300'
                      : cell.inCurrentMonth
                      ? 'text-slate-800 dark:text-slate-200'
                      : 'text-slate-400 dark:text-slate-600'
                  }`}
                >
                  {cell.dayNumber}
                </span>

                {hasRecords && (
                  <div className="space-y-0.5 text-[11px] font-mono tabular-nums">
                    {cell.presentCount > 0 && (
                      <div className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-xs bg-emerald-600 dark:bg-emerald-400 shrink-0" />
                        <span>{cell.presentCount}P</span>
                      </div>
                    )}
                    {cell.absentCount > 0 && (
                      <div className="flex items-center gap-1 text-rose-700 dark:text-rose-400">
                        <span className="w-1.5 h-1.5 rounded-xs bg-rose-600 dark:bg-rose-400 shrink-0" />
                        <span>{cell.absentCount}A</span>
                      </div>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Date Detail Panel */}
      <section
        aria-label="Selected date attendance details"
        className="xl:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6"
      >
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Selected Date</p>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mt-0.5 font-mono">
              {formatReadableDate(selectedDate)}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onLogForDate(selectedDate)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Log Here</span>
          </button>
        </div>

        {selectedRecords.length === 0 ? (
          <div className="py-10 text-center">
            <CalendarDays
              className="w-8 h-8 text-slate-300 dark:text-slate-700 mx-auto mb-3"
              aria-hidden="true"
            />
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No classes recorded on {formatReadableDate(selectedDate)}.
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Click &ldquo;Log Here&rdquo; to add an attendance entry for this date.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 mt-2">
            {selectedRecords.map((rec) => {
              const sub = subjectMap.get(rec.subjectId);
              return (
                <div key={rec.id} className="py-3.5 first:pt-2 last:pb-0 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {sub?.name ?? 'Unknown Subject'}
                    </span>
                    <AttendanceStatusText status={rec.status} />
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{rec.topic}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {sub?.code && <span className="font-mono">{sub.code} · </span>}
                    <span>{rec.teacher}</span>
                    {rec.remarks && <span> · {rec.remarks}</span>}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
