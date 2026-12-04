import {
  AttendEaseState,
  DEFAULT_PROFILE,
  getInitialDemoState,
} from './attendance';

const STORAGE_KEY = 'attendease_reva_state_v1';

export function loadAttendEaseState(): AttendEaseState {
  if (typeof window === 'undefined') {
    return getInitialDemoState();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = getInitialDemoState();
      saveAttendEaseState(initial);
      return initial;
    }

    const parsed = JSON.parse(raw) as Partial<AttendEaseState>;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !Array.isArray(parsed.subjects) ||
      !Array.isArray(parsed.records)
    ) {
      const fallback = getInitialDemoState();
      saveAttendEaseState(fallback);
      return fallback;
    }

    return {
      profile: {
        ...DEFAULT_PROFILE,
        ...(parsed.profile ?? {}),
      },
      subjects: parsed.subjects,
      records: parsed.records,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return getInitialDemoState();
  }
}

export function saveAttendEaseState(state: AttendEaseState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted-mode errors gracefully
  }
}

export function clearAttendanceOnly(current: AttendEaseState): AttendEaseState {
  const next: AttendEaseState = {
    ...current,
    records: [],
  };
  saveAttendEaseState(next);
  return next;
}

export function resetToDemoState(themeOverride?: 'light' | 'dark'): AttendEaseState {
  const demo = getInitialDemoState();
  if (themeOverride) {
    demo.theme = themeOverride;
  }
  saveAttendEaseState(demo);
  return demo;
}
