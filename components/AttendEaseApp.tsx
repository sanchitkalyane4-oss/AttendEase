'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AttendEaseState,
  AttendanceRecord,
  AttendanceStatus,
  StudentProfile,
  Subject,
  SubjectStats,
  ThemeMode,
  computeMonthlyBreakdown,
  computeOverallStats,
  computeSubjectStats,
  deleteSubjectCascade,
} from '@/lib/attendance';
import {
  clearAttendanceOnly,
  loadAttendEaseState,
  resetToDemoState,
  saveAttendEaseState,
} from '@/lib/storage';
import { Sidebar, ModuleId } from './Sidebar';
import { HeaderBar } from './HeaderBar';
import { DashboardView } from './DashboardView';
import { SubjectsView } from './SubjectsView';
import { AttendanceView } from './AttendanceView';
import { CalculatorView } from './CalculatorView';
import { ReportsView } from './ReportsView';
import { CalendarView } from './CalendarView';
import { SettingsView } from './SettingsView';
import {
  AttendanceModal,
  ConfirmDialog,
  SubjectDetailModal,
  SubjectModal,
} from './Modals';

const emptySubscribe = () => () => {};

function AttendEaseWorkspace() {
  const [state, setState] = useState<AttendEaseState>(() => loadAttendEaseState());
  const [activeModule, setActiveModule] = useState<ModuleId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Subject modals
  const [subjectModalOpen, setSubjectModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [inspectingSubjectId, setInspectingSubjectId] = useState<string | null>(null);
  const [deletingSubject, setDeletingSubject] = useState<Subject | null>(null);

  // Attendance modals
  const [attendanceModalOpen, setAttendanceModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<AttendanceRecord | null>(null);
  const [presetSubjectId, setPresetSubjectId] = useState<string | undefined>(undefined);
  const [presetDate, setPresetDate] = useState<string | undefined>(undefined);
  const [deletingRecord, setDeletingRecord] = useState<AttendanceRecord | null>(null);

  // Data management confirmations
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  useEffect(() => {
    saveAttendEaseState(state);
  }, [state]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  const subjectStats = state.subjects.map((s) => computeSubjectStats(s, state.records));
  const overallStats = computeOverallStats(state.subjects, state.records);
  const monthlyBreakdown = computeMonthlyBreakdown(state.records);
  const inspectingStats: SubjectStats | null = inspectingSubjectId
    ? subjectStats.find((st) => st.subject.id === inspectingSubjectId) ?? null
    : null;

  const handleToggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleSetTheme = (theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  };

  // Subject CRUD
  const handleOpenAddSubject = () => {
    setEditingSubject(null);
    setSubjectModalOpen(true);
  };

  const handleOpenEditSubject = (subject: Subject) => {
    setEditingSubject(subject);
    setSubjectModalOpen(true);
  };

  const handleSaveSubject = (data: {
    name: string;
    code: string;
    faculty: string;
    semester: string;
    totalClasses: number;
  }) => {
    if (editingSubject) {
      setState((prev) => ({
        ...prev,
        subjects: prev.subjects.map((s) =>
          s.id === editingSubject.id ? { ...s, ...data } : s
        ),
      }));
    } else {
      const newSubject: Subject = {
        id: `sub-${Date.now()}`,
        ...data,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        subjects: [...prev.subjects, newSubject],
      }));
    }
    setSubjectModalOpen(false);
    setEditingSubject(null);
  };

  const handleConfirmDeleteSubject = () => {
    if (!deletingSubject) return;
    setState((prev) => {
      const next = deleteSubjectCascade(prev.subjects, prev.records, deletingSubject.id);
      return {
        ...prev,
        subjects: next.subjects,
        records: next.records,
      };
    });
    if (inspectingSubjectId === deletingSubject.id) {
      setInspectingSubjectId(null);
    }
    setDeletingSubject(null);
  };

  // Attendance CRUD
  const handleOpenAddAttendance = (options?: { subjectId?: string; date?: string }) => {
    setEditingRecord(null);
    setPresetSubjectId(options?.subjectId);
    setPresetDate(options?.date);
    setAttendanceModalOpen(true);
  };

  const handleOpenEditAttendance = (record: AttendanceRecord) => {
    setEditingRecord(record);
    setPresetSubjectId(undefined);
    setPresetDate(undefined);
    setAttendanceModalOpen(true);
  };

  const handleSaveAttendance = (data: {
    subjectId: string;
    date: string;
    topic: string;
    status: AttendanceStatus;
    teacher: string;
    remarks: string;
  }) => {
    if (editingRecord) {
      setState((prev) => ({
        ...prev,
        records: prev.records.map((r) =>
          r.id === editingRecord.id ? { ...r, ...data } : r
        ),
      }));
    } else {
      const newRecord: AttendanceRecord = {
        id: `att-${Date.now()}`,
        ...data,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        records: [newRecord, ...prev.records],
      }));
    }
    setAttendanceModalOpen(false);
    setEditingRecord(null);
  };

  const handleConfirmDeleteAttendance = () => {
    if (!deletingRecord) return;
    setState((prev) => ({
      ...prev,
      records: prev.records.filter((r) => r.id !== deletingRecord.id),
    }));
    setDeletingRecord(null);
  };

  // Profile & Data Management
  const handleSaveProfile = (profile: StudentProfile) => {
    setState((prev) => ({ ...prev, profile }));
  };

  const handleConfirmResetDemo = () => {
    const reset = resetToDemoState(state.theme);
    setState(reset);
    setConfirmResetOpen(false);
  };

  const handleConfirmClearAll = () => {
    const cleared = clearAttendanceOnly(state);
    setState(cleared);
    setConfirmClearOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Sidebar
        activeModule={activeModule}
        onSelectModule={setActiveModule}
        profile={state.profile}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        lowCount={overallStats.lowAttendanceSubjects.length}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <HeaderBar
          activeModule={activeModule}
          profile={state.profile}
          theme={state.theme}
          onToggleTheme={handleToggleTheme}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onQuickLogAttendance={() => handleOpenAddAttendance()}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeModule === 'dashboard' && (
                <DashboardView
                  overall={overallStats}
                  subjectStats={subjectStats}
                  monthly={monthlyBreakdown}
                  records={state.records}
                  subjects={state.subjects}
                  onNavigate={setActiveModule}
                  onInspectSubject={(st) => setInspectingSubjectId(st.subject.id)}
                  onQuickLog={() => handleOpenAddAttendance()}
                />
              )}

              {activeModule === 'subjects' && (
                <SubjectsView
                  subjectStats={subjectStats}
                  onAddSubject={handleOpenAddSubject}
                  onEditSubject={handleOpenEditSubject}
                  onDeleteSubject={setDeletingSubject}
                  onInspectSubject={(st) => setInspectingSubjectId(st.subject.id)}
                />
              )}

              {activeModule === 'attendance' && (
                <AttendanceView
                  subjects={state.subjects}
                  records={state.records}
                  onAddRecord={() => handleOpenAddAttendance()}
                  onEditRecord={handleOpenEditAttendance}
                  onDeleteRecord={setDeletingRecord}
                />
              )}

              {activeModule === 'calculator' && (
                <CalculatorView overall={overallStats} subjectStats={subjectStats} />
              )}

              {activeModule === 'reports' && (
                <ReportsView subjects={state.subjects} records={state.records} />
              )}

              {activeModule === 'calendar' && (
                <CalendarView
                  subjects={state.subjects}
                  records={state.records}
                  onLogForDate={(dateStr) => handleOpenAddAttendance({ date: dateStr })}
                />
              )}

              {activeModule === 'settings' && (
                <SettingsView
                  key={`${state.profile.name}-${state.profile.semester}-${state.profile.academicYear}`}
                  profile={state.profile}
                  theme={state.theme}
                  onSaveProfile={handleSaveProfile}
                  onSetTheme={handleSetTheme}
                  onRequestResetDemo={() => setConfirmResetOpen(true)}
                  onRequestClearAll={() => setConfirmClearOpen(true)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Modals & Confirmation Dialogs */}
      <SubjectModal
        open={subjectModalOpen}
        editingSubject={editingSubject}
        defaultSemester={state.profile.semester}
        onClose={() => {
          setSubjectModalOpen(false);
          setEditingSubject(null);
        }}
        onSave={handleSaveSubject}
      />

      <SubjectDetailModal
        stats={inspectingStats}
        records={state.records}
        onClose={() => setInspectingSubjectId(null)}
        onLogForSubject={(subjectId) => handleOpenAddAttendance({ subjectId })}
      />

      <AttendanceModal
        open={attendanceModalOpen}
        subjects={state.subjects}
        existingRecords={state.records}
        editingRecord={editingRecord}
        presetSubjectId={presetSubjectId}
        presetDate={presetDate}
        onClose={() => {
          setAttendanceModalOpen(false);
          setEditingRecord(null);
        }}
        onSave={handleSaveAttendance}
      />

      <ConfirmDialog
        open={Boolean(deletingSubject)}
        title={`Delete '${deletingSubject?.name ?? ''}'?`}
        description={`Removing this subject will also delete all associated attendance records (${
          deletingSubject
            ? state.records.filter((r) => r.subjectId === deletingSubject.id).length
            : 0
        } entries). This action cannot be undone.`}
        confirmLabel="Delete Subject"
        onConfirm={handleConfirmDeleteSubject}
        onCancel={() => setDeletingSubject(null)}
      />

      <ConfirmDialog
        open={Boolean(deletingRecord)}
        title="Delete Attendance Record?"
        description={`Remove the ${deletingRecord?.status ?? ''} entry from ${
          deletingRecord?.date ?? ''
        } (${deletingRecord?.topic ?? ''})? Percentages will recalculate immediately.`}
        confirmLabel="Delete Record"
        onConfirm={handleConfirmDeleteAttendance}
        onCancel={() => setDeletingRecord(null)}
      />

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset to Demo Data?"
        description="This restores Sanchit's 5 REVA University subjects and realistic sample attendance records, replacing any custom edits."
        confirmLabel="Reset Demo Data"
        destructive={false}
        onConfirm={handleConfirmResetDemo}
        onCancel={() => setConfirmResetOpen(false)}
      />

      <ConfirmDialog
        open={confirmClearOpen}
        title="Clear All Attendance Records?"
        description="This permanently removes every attendance entry while keeping your configured subjects and student profile. This cannot be undone."
        confirmLabel="Clear All Records"
        onConfirm={handleConfirmClearAll}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  );
}

export function AttendEaseApp() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient) {
    return (
      <div
        className="min-h-screen flex bg-slate-50 dark:bg-slate-950 p-6 lg:p-8"
        aria-busy="true"
        aria-label="Loading attendance workspace"
      >
        <div className="max-w-7xl w-full mx-auto space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[0, 1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="h-28 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse"
              />
            ))}
          </div>
          <div className="h-80 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse" />
        </div>
      </div>
    );
  }

  return <AttendEaseWorkspace />;
}
