'use client';

import {
  LayoutDashboard,
  BookOpen,
  ClipboardCheck,
  Calculator,
  FileBarChart2,
  CalendarDays,
  Settings,
  GraduationCap,
  X,
} from 'lucide-react';
import { StudentProfile } from '@/lib/attendance';

export type ModuleId =
  | 'dashboard'
  | 'subjects'
  | 'attendance'
  | 'calculator'
  | 'reports'
  | 'calendar'
  | 'settings';

export const NAV_ITEMS: { id: ModuleId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'subjects', label: 'Subjects', icon: BookOpen },
  { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
  { id: 'calculator', label: 'Calculator', icon: Calculator },
  { id: 'reports', label: 'Reports', icon: FileBarChart2 },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  activeModule: ModuleId;
  onSelectModule: (module: ModuleId) => void;
  profile: StudentProfile;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  lowCount: number;
}

export function Sidebar({
  activeModule,
  onSelectModule,
  profile,
  mobileOpen,
  onCloseMobile,
  lowCount,
}: SidebarProps) {
  const navContent = (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shrink-0">
            <GraduationCap className="w-4.5 h-4.5" aria-hidden="true" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
            AttendEase
          </span>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-2 -mr-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav aria-label="Main navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectModule(item.id);
                onCloseMobile();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-4.5 h-4.5 shrink-0 ${
                    isActive
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </span>
              {item.id === 'calculator' && lowCount > 0 && (
                <span className="font-mono text-xs font-semibold text-rose-600 dark:text-rose-400 tabular-nums">
                  {lowCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Student Identity Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 shrink-0">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
            {profile.name}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
            {profile.university}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500 truncate">
            {profile.branch} · {profile.year}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
        {navContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
