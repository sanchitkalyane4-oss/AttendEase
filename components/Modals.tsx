'use client';

import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import {
  AttendanceRecord,
  AttendanceStatus,
  Subject,
  SubjectStats,
  formatReadableDate,
  validateAttendanceInput,
  validateSubjectInput,
} from '@/lib/attendance';
import { AttendanceStatusText, HealthIndicator } from './StatusText';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  destructive = true,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="w-full max-w-md rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
        <div className="flex items-start gap-3">
          {destructive && (
            <div className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 shrink-0">
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h2
              id="confirm-dialog-title"
              className="font-display text-base font-semibold text-slate-900 dark:text-white"
            >
              {title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {description}
            </p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors ${
              destructive
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

interface SubjectModalProps {
  open: boolean;
  editingSubject: Subject | null;
  defaultSemester: string;
  onClose: () => void;
  onSave: (data: {
    name: string;
    code: string;
    faculty: string;
    semester: string;
    totalClasses: number;
  }) => void;
}

function SubjectModalContent({
  editingSubject,
  defaultSemester,
  onClose,
  onSave,
}: Omit<SubjectModalProps, 'open'>) {
  const [name, setName] = useState(editingSubject?.name ?? '');
  const [code, setCode] = useState(editingSubject?.code ?? '');
  const [faculty, setFaculty] = useState(editingSubject?.faculty ?? '');
  const [semester, setSemester] = useState(editingSubject?.semester ?? defaultSemester);
  const [totalClasses, setTotalClasses] = useState(
    editingSubject ? String(editingSubject.totalClasses) : '45'
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateSubjectInput({
      name,
      code,
      faculty,
      semester,
      totalClasses,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    onSave({
      name: name.trim(),
      code: code.trim().toUpperCase(),
      faculty: faculty.trim(),
      semester: semester.trim(),
      totalClasses: Number(totalClasses),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subject-modal-title"
    >
      <div className="w-full max-w-lg rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2
            id="subject-modal-title"
            className="font-display text-lg font-semibold text-slate-900 dark:text-white"
          >
            {editingSubject ? 'Edit Subject' : 'Add New Subject'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close subject dialog"
            className="p-2 -mr-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="subject-name"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Subject Name
            </label>
            <input
              id="subject-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Operating Systems"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="subject-code"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Subject Code
              </label>
              <input
                id="subject-code"
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g., B24CS306"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
              {errors.code && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.code}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="subject-total"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Total Planned Classes
              </label>
              <input
                id="subject-total"
                type="number"
                min={1}
                max={300}
                value={totalClasses}
                onChange={(e) => setTotalClasses(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
              {errors.totalClasses && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.totalClasses}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="subject-faculty"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Faculty / Teacher Name
              </label>
              <input
                id="subject-faculty"
                type="text"
                value={faculty}
                onChange={(e) => setFaculty(e.target.value)}
                placeholder="e.g., Dr. Kavita Rao"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
              {errors.faculty && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.faculty}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="subject-semester"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Semester
              </label>
              <input
                id="subject-semester"
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                placeholder="e.g., Semester 3"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
              {errors.semester && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.semester}
                </p>
              )}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
            >
              {editingSubject ? 'Save Changes' : 'Create Subject'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function SubjectModal({ open, editingSubject, defaultSemester, onClose, onSave }: SubjectModalProps) {
  if (!open) return null;
  return (
    <SubjectModalContent
      key={editingSubject?.id ?? 'new-subject'}
      editingSubject={editingSubject}
      defaultSemester={defaultSemester}
      onClose={onClose}
      onSave={onSave}
    />
  );
}

interface SubjectDetailModalProps {
  stats: SubjectStats | null;
  records: AttendanceRecord[];
  onClose: () => void;
  onLogForSubject: (subjectId: string) => void;
}

export function SubjectDetailModal({
  stats,
  records,
  onClose,
  onLogForSubject,
}: SubjectDetailModalProps) {
  if (!stats) return null;
  const subjectRecords = records
    .filter((r) => r.subjectId === stats.subject.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subject-detail-title"
    >
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        <div className="flex items-start justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
              {stats.subject.code} · {stats.subject.semester}
            </p>
            <h2
              id="subject-detail-title"
              className="font-display text-lg font-semibold text-slate-900 dark:text-white mt-0.5"
            >
              {stats.subject.name}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Faculty: {stats.subject.faculty}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close subject details"
            className="p-2 -mr-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Attendance</p>
              <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                {stats.percentage.toFixed(1)}%
              </p>
              <div className="mt-1">
                <HealthIndicator health={stats.health} compact />
              </div>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Conducted / Planned</p>
              <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                {stats.conducted} / {stats.subject.totalClasses}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Present</p>
              <p className="font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
                {stats.present}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Absent</p>
              <p className="font-mono text-xl font-bold text-rose-600 dark:text-rose-400 tabular-nums mt-1">
                {stats.absent}
              </p>
            </div>
          </div>

          {stats.classesNeededFor75 > 0 ? (
            <div className="p-4 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-sm text-rose-800 dark:text-rose-200">
              Attend{' '}
              <strong className="font-mono tabular-nums">
                {stats.classesNeededFor75}
              </strong>{' '}
              consecutive upcoming{' '}
              {stats.classesNeededFor75 === 1 ? 'class' : 'classes'} to reach the 75% minimum requirement.
            </div>
          ) : (
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300">
              On track above 75%. Margin available:{' '}
              <strong className="font-mono tabular-nums">
                {stats.safeSkipClasses}
              </strong>{' '}
              {stats.safeSkipClasses === 1 ? 'class' : 'classes'} can be missed before dropping below 75%.
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Class History ({subjectRecords.length})
              </h3>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onLogForSubject(stats.subject.id);
                }}
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Log class for {stats.subject.code}
              </button>
            </div>

            {subjectRecords.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">
                No attendance records logged for this subject yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
                {subjectRecords.map((rec) => (
                  <div
                    key={rec.id}
                    className="px-4 py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900 dark:text-slate-100 truncate">
                        {rec.topic}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        <span className="font-mono tabular-nums">
                          {formatReadableDate(rec.date)}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{rec.teacher}</span>
                        {rec.remarks && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span>{rec.remarks}</span>
                          </>
                        )}
                      </p>
                    </div>
                    <AttendanceStatusText status={rec.status} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface AttendanceModalProps {
  open: boolean;
  subjects: Subject[];
  existingRecords: AttendanceRecord[];
  editingRecord: AttendanceRecord | null;
  presetSubjectId?: string;
  presetDate?: string;
  onClose: () => void;
  onSave: (data: {
    subjectId: string;
    date: string;
    topic: string;
    status: AttendanceStatus;
    teacher: string;
    remarks: string;
  }) => void;
}

function AttendanceModalContent({
  subjects,
  existingRecords,
  editingRecord,
  presetSubjectId,
  presetDate,
  onClose,
  onSave,
}: Omit<AttendanceModalProps, 'open'>) {
  const initialSubId = editingRecord?.subjectId ?? presetSubjectId ?? subjects[0]?.id ?? '';
  const initialSub = subjects.find((s) => s.id === initialSubId);

  const [subjectId, setSubjectId] = useState(initialSubId);
  const [date, setDate] = useState(editingRecord?.date ?? presetDate ?? '2026-12-04');
  const [topic, setTopic] = useState(editingRecord?.topic ?? '');
  const [status, setStatus] = useState<AttendanceStatus>(editingRecord?.status ?? 'Present');
  const [teacher, setTeacher] = useState(editingRecord?.teacher ?? initialSub?.faculty ?? '');
  const [remarks, setRemarks] = useState(editingRecord?.remarks ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubjectChange = (nextId: string) => {
    setSubjectId(nextId);
    const sub = subjects.find((s) => s.id === nextId);
    if (sub && !editingRecord) {
      setTeacher(sub.faculty);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateAttendanceInput(
      { subjectId, date, topic, status, teacher },
      existingRecords,
      editingRecord?.id
    );
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    onSave({
      subjectId,
      date,
      topic: topic.trim(),
      status,
      teacher: teacher.trim(),
      remarks: remarks.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="attendance-modal-title"
    >
      <div className="w-full max-w-lg rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2
            id="attendance-modal-title"
            className="font-display text-lg font-semibold text-slate-900 dark:text-white"
          >
            {editingRecord ? 'Edit Attendance Record' : 'Log Class Attendance'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close attendance dialog"
            className="p-2 -mr-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
          {errors.duplicate && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-xs font-medium text-rose-700 dark:text-rose-300"
            >
              {errors.duplicate}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="att-subject"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Subject
              </label>
              <select
                id="att-subject"
                value={subjectId}
                onChange={(e) => handleSubjectChange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                {subjects.length === 0 && <option value="">No subjects available</option>}
                {subjects.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.code} — {sub.name}
                  </option>
                ))}
              </select>
              {errors.subjectId && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.subjectId}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="att-date"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Attendance Date
              </label>
              <input
                id="att-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
              {errors.date && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.date}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="att-topic"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Class / Topic Description
            </label>
            <input
              id="att-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Dijkstra Shortest Path Algorithm"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
            {errors.topic && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.topic}</p>
            )}
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
              Attendance Status
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStatus('Present')}
                aria-pressed={status === 'Present'}
                className={`py-2.5 px-4 rounded-lg border text-sm font-medium transition-colors ${
                  status === 'Present'
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Present
              </button>
              <button
                type="button"
                onClick={() => setStatus('Absent')}
                aria-pressed={status === 'Absent'}
                className={`py-2.5 px-4 rounded-lg border text-sm font-medium transition-colors ${
                  status === 'Absent'
                    ? 'bg-rose-600 border-rose-600 text-white'
                    : 'bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Absent
              </button>
            </div>
            {errors.status && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.status}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="att-teacher"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Teacher Name
            </label>
            <input
              id="att-teacher"
              type="text"
              value={teacher}
              onChange={(e) => setTeacher(e.target.value)}
              placeholder="e.g., Dr. Ramesh Kulkarni"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
            {errors.teacher && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.teacher}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="att-remarks"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Remarks (Optional)
            </label>
            <input
              id="att-remarks"
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="e.g., Assignment submitted, Lab completed"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={subjects.length === 0}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-medium transition-colors"
            >
              {editingRecord ? 'Save Record' : 'Save Attendance'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AttendanceModal({
  open,
  subjects,
  existingRecords,
  editingRecord,
  presetSubjectId,
  presetDate,
  onClose,
  onSave,
}: AttendanceModalProps) {
  if (!open) return null;
  return (
    <AttendanceModalContent
      key={editingRecord?.id ?? `${presetSubjectId ?? 'default'}-${presetDate ?? 'default'}`}
      subjects={subjects}
      existingRecords={existingRecords}
      editingRecord={editingRecord}
      presetSubjectId={presetSubjectId}
      presetDate={presetDate}
      onClose={onClose}
      onSave={onSave}
    />
  );
}
