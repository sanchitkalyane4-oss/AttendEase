'use client';

import { useState } from 'react';
import { Moon, RotateCcw, Save, Sun, Trash2 } from 'lucide-react';
import { StudentProfile, ThemeMode } from '@/lib/attendance';

interface SettingsViewProps {
  profile: StudentProfile;
  theme: ThemeMode;
  onSaveProfile: (next: StudentProfile) => void;
  onSetTheme: (theme: ThemeMode) => void;
  onRequestResetDemo: () => void;
  onRequestClearAll: () => void;
}

export function SettingsView({
  profile,
  theme,
  onSaveProfile,
  onSetTheme,
  onRequestResetDemo,
  onRequestClearAll,
}: SettingsViewProps) {
  const [form, setForm] = useState<StudentProfile>(profile);
  const [savedNotice, setSavedNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.university.trim() || !form.course.trim()) {
      setErrorMsg('Student name, university, and course cannot be empty.');
      return;
    }
    setErrorMsg('');
    onSaveProfile({
      name: form.name.trim(),
      university: form.university.trim(),
      course: form.course.trim(),
      year: form.year.trim(),
      branch: form.branch.trim(),
      semester: form.semester.trim(),
      academicYear: form.academicYear.trim(),
    });
    setSavedNotice('Profile settings saved.');
    window.setTimeout(() => setSavedNotice(''), 3000);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Student Profile Form */}
      <section className="xl:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <div className="mb-5">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Student Academic Profile
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Displayed across your LMS dashboard, sidebar, and exported reports
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300"
            >
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="prof-name"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Student Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <div>
              <label
                htmlFor="prof-univ"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                University
              </label>
              <input
                id="prof-univ"
                type="text"
                value={form.university}
                onChange={(e) => setForm({ ...form, university: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="prof-course"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Course / Degree Program
            </label>
            <input
              id="prof-course"
              type="text"
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="prof-year"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Year
              </label>
              <input
                id="prof-year"
                type="text"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <div>
              <label
                htmlFor="prof-branch"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Branch / Specialization
              </label>
              <input
                id="prof-branch"
                type="text"
                value={form.branch}
                onChange={(e) => setForm({ ...form, branch: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="prof-sem"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Semester
              </label>
              <input
                id="prof-sem"
                type="text"
                value={form.semester}
                onChange={(e) => setForm({ ...form, semester: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <div>
              <label
                htmlFor="prof-acad"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Academic Year
              </label>
              <input
                id="prof-acad"
                type="text"
                value={form.academicYear}
                onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
          </div>

          <div className="pt-3 flex items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {savedNotice}
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>Save Profile</span>
            </button>
          </div>
        </form>
      </section>

      {/* Appearance & Data Controls */}
      <div className="xl:col-span-5 space-y-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Appearance
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-4">
            Switch between clean light mode and dark mode
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onSetTheme('light')}
              aria-pressed={theme === 'light'}
              className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border text-sm font-medium transition-colors ${
                theme === 'light'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Sun className="w-4 h-4" aria-hidden="true" />
              <span>Light Theme</span>
            </button>

            <button
              type="button"
              onClick={() => onSetTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border text-sm font-medium transition-colors ${
                theme === 'dark'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Moon className="w-4 h-4" aria-hidden="true" />
              <span>Dark Theme</span>
            </button>
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Data Management
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              All subjects and attendance logs persist automatically in browser Local Storage
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <button
              type="button"
              onClick={onRequestResetDemo}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Demo Data</span>
            </button>

            <button
              type="button"
              onClick={onRequestClearAll}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/40 text-sm font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-950/70 transition-colors"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Clear All Attendance Data</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
