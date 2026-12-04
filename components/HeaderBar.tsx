'use client';

import { Menu, Moon, Plus, Sun } from 'lucide-react';
import { ModuleId, NAV_ITEMS } from './Sidebar';
import { StudentProfile, ThemeMode } from '@/lib/attendance';

interface HeaderBarProps {
  activeModule: ModuleId;
  profile: StudentProfile;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onQuickLogAttendance: () => void;
}

export function HeaderBar({
  activeModule,
  profile,
  theme,
  onToggleTheme,
  onOpenMobileMenu,
  onQuickLogAttendance,
}: HeaderBarProps) {
  const activeItem = NAV_ITEMS.find((i) => i.id === activeModule);
  const title = activeItem ? activeItem.label : 'Dashboard';

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 transition-colors shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 truncate">
            <span>{profile.university}</span>
            <span aria-hidden="true">/</span>
            <span>{profile.semester}</span>
            <span aria-hidden="true">/</span>
            <span className="text-slate-700 dark:text-slate-300 font-medium">{title}</span>
          </div>
          <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          onClick={onQuickLogAttendance}
          aria-label="Log Attendance"
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Log Attendance</span>
          <span className="sm:hidden">Log</span>
        </button>
      </div>
    </header>
  );
}
