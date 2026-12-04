'use client';

import { CheckCircle2, AlertTriangle, XCircle, ShieldCheck } from 'lucide-react';
import { AttendanceHealth, AttendanceStatus } from '@/lib/attendance';

export function HealthIndicator({
  health,
  compact = false,
}: {
  health: AttendanceHealth;
  compact?: boolean;
}) {
  if (health === 'good') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
        <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Good</span>
      </span>
    );
  }
  if (health === 'satisfactory') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 whitespace-nowrap">
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Satisfactory</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-700 dark:text-rose-400 whitespace-nowrap">
      <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{compact ? 'Low (<75%)' : 'Low Attendance Warning'}</span>
    </span>
  );
}

export function AttendanceStatusText({ status }: { status: AttendanceStatus }) {
  if (status === 'Present') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Present</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-700 dark:text-rose-400 whitespace-nowrap">
      <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>Absent</span>
    </span>
  );
}
