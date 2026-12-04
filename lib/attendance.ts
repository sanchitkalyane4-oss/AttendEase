export type AttendanceStatus = 'Present' | 'Absent';

export type AttendanceHealth = 'good' | 'satisfactory' | 'low';

export type ThemeMode = 'light' | 'dark';

export interface StudentProfile {
  name: string;
  university: string;
  course: string;
  year: string;
  branch: string;
  semester: string;
  academicYear: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  faculty: string;
  semester: string;
  totalClasses: number; // Planned total classes for the semester
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  subjectId: string;
  date: string; // YYYY-MM-DD
  topic: string;
  status: AttendanceStatus;
  teacher: string;
  remarks: string;
  createdAt: string;
}

export interface AttendEaseState {
  profile: StudentProfile;
  subjects: Subject[];
  records: AttendanceRecord[];
  theme: ThemeMode;
}

export interface SubjectStats {
  subject: Subject;
  conducted: number;
  present: number;
  absent: number;
  percentage: number;
  health: AttendanceHealth;
  classesNeededFor75: number;
  safeSkipClasses: number;
}

export interface OverallStats {
  totalSubjects: number;
  totalConducted: number;
  totalPresent: number;
  totalAbsent: number;
  overallPercentage: number;
  health: AttendanceHealth;
  classesNeededFor75: number;
  safeSkipClasses: number;
  lowAttendanceSubjects: SubjectStats[];
}

export interface MonthlySummary {
  monthKey: string; // YYYY-MM
  label: string;
  conducted: number;
  present: number;
  absent: number;
  percentage: number;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export const DEFAULT_PROFILE: StudentProfile = {
  name: 'Sanchit',
  university: 'REVA University',
  course: 'B.Tech Computer Science Engineering (AI & ML)',
  year: 'Second Year',
  branch: 'AI & ML',
  semester: 'Semester 3',
  academicYear: '2026–2027',
};

export const DEMO_SUBJECTS: Subject[] = [
  {
    id: 'sub-ds',
    name: 'Data Structures',
    code: 'B24CS301',
    faculty: 'Dr. Ramesh Kulkarni',
    semester: 'Semester 3',
    totalClasses: 45,
    createdAt: '2026-09-01T09:00:00.000Z',
  },
  {
    id: 'sub-dm',
    name: 'Discrete Mathematics',
    code: 'B24MA302',
    faculty: 'Prof. Ananya Deshmukh',
    semester: 'Semester 3',
    totalClasses: 42,
    createdAt: '2026-09-01T09:05:00.000Z',
  },
  {
    id: 'sub-ai',
    name: 'Artificial Intelligence',
    code: 'B24AI303',
    faculty: 'Dr. Vikramaditya Rao',
    semester: 'Semester 3',
    totalClasses: 48,
    createdAt: '2026-09-01T09:10:00.000Z',
  },
  {
    id: 'sub-dbms',
    name: 'Database Management Systems',
    code: 'B24CS304',
    faculty: 'Prof. Sneha Nair',
    semester: 'Semester 3',
    totalClasses: 44,
    createdAt: '2026-09-01T09:15:00.000Z',
  },
  {
    id: 'sub-cn',
    name: 'Computer Networks',
    code: 'B24CS305',
    faculty: 'Dr. Karthik Hegde',
    semester: 'Semester 3',
    totalClasses: 40,
    createdAt: '2026-09-01T09:20:00.000Z',
  },
];

export const DEMO_RECORDS: AttendanceRecord[] = [
  // September 2026
  {
    id: 'att-01',
    subjectId: 'sub-ds',
    date: '2026-09-14',
    topic: 'Asymptotic Notation & Time Complexity',
    status: 'Present',
    teacher: 'Dr. Ramesh Kulkarni',
    remarks: 'Completed tutorial sheet 1',
    createdAt: '2026-09-14T10:00:00.000Z',
  },
  {
    id: 'att-02',
    subjectId: 'sub-dm',
    date: '2026-09-15',
    topic: 'Propositional Logic & Truth Tables',
    status: 'Present',
    teacher: 'Prof. Ananya Deshmukh',
    remarks: '',
    createdAt: '2026-09-15T11:00:00.000Z',
  },
  {
    id: 'att-03',
    subjectId: 'sub-ai',
    date: '2026-09-16',
    topic: 'Intelligent Agents & Environments',
    status: 'Present',
    teacher: 'Dr. Vikramaditya Rao',
    remarks: 'Case study discussed',
    createdAt: '2026-09-16T09:30:00.000Z',
  },
  {
    id: 'att-04',
    subjectId: 'sub-dbms',
    date: '2026-09-17',
    topic: 'Entity-Relationship Modeling',
    status: 'Absent',
    teacher: 'Prof. Sneha Nair',
    remarks: 'Medical leave',
    createdAt: '2026-09-17T14:00:00.000Z',
  },
  {
    id: 'att-05',
    subjectId: 'sub-cn',
    date: '2026-09-18',
    topic: 'OSI Reference Model Layers',
    status: 'Present',
    teacher: 'Dr. Karthik Hegde',
    remarks: '',
    createdAt: '2026-09-18T11:30:00.000Z',
  },

  // October 2026
  {
    id: 'att-06',
    subjectId: 'sub-ds',
    date: '2026-10-05',
    topic: 'Singly & Doubly Linked Lists',
    status: 'Present',
    teacher: 'Dr. Ramesh Kulkarni',
    remarks: 'Lab implementation checked',
    createdAt: '2026-10-05T10:00:00.000Z',
  },
  {
    id: 'att-07',
    subjectId: 'sub-ds',
    date: '2026-10-12',
    topic: 'Stacks, Queues & Circular Buffers',
    status: 'Present',
    teacher: 'Dr. Ramesh Kulkarni',
    remarks: '',
    createdAt: '2026-10-12T10:00:00.000Z',
  },
  {
    id: 'att-08',
    subjectId: 'sub-dm',
    date: '2026-10-06',
    topic: 'Predicate Calculus & Quantifiers',
    status: 'Absent',
    teacher: 'Prof. Ananya Deshmukh',
    remarks: 'Missed morning session',
    createdAt: '2026-10-06T11:00:00.000Z',
  },
  {
    id: 'att-09',
    subjectId: 'sub-dm',
    date: '2026-10-13',
    topic: 'Set Theory, Relations & Partial Orders',
    status: 'Present',
    teacher: 'Prof. Ananya Deshmukh',
    remarks: '',
    createdAt: '2026-10-13T11:00:00.000Z',
  },
  {
    id: 'att-10',
    subjectId: 'sub-ai',
    date: '2026-10-07',
    topic: 'Uninformed Search: BFS & DFS',
    status: 'Present',
    teacher: 'Dr. Vikramaditya Rao',
    remarks: 'Quiz 1 conducted',
    createdAt: '2026-10-07T09:30:00.000Z',
  },
  {
    id: 'att-11',
    subjectId: 'sub-ai',
    date: '2026-10-14',
    topic: 'Heuristic Search & A* Algorithm',
    status: 'Present',
    teacher: 'Dr. Vikramaditya Rao',
    remarks: '',
    createdAt: '2026-10-14T09:30:00.000Z',
  },
  {
    id: 'att-12',
    subjectId: 'sub-dbms',
    date: '2026-10-08',
    topic: 'Relational Algebra & Calculus',
    status: 'Present',
    teacher: 'Prof. Sneha Nair',
    remarks: '',
    createdAt: '2026-10-08T14:00:00.000Z',
  },
  {
    id: 'att-13',
    subjectId: 'sub-dbms',
    date: '2026-10-15',
    topic: 'SQL Joins, Views & Subqueries',
    status: 'Absent',
    teacher: 'Prof. Sneha Nair',
    remarks: 'Hackathon preparation',
    createdAt: '2026-10-15T14:00:00.000Z',
  },
  {
    id: 'att-14',
    subjectId: 'sub-cn',
    date: '2026-10-09',
    topic: 'Framing, Error Detection & CRC',
    status: 'Absent',
    teacher: 'Dr. Karthik Hegde',
    remarks: 'Absent due to transit delay',
    createdAt: '2026-10-09T11:30:00.000Z',
  },
  {
    id: 'att-15',
    subjectId: 'sub-cn',
    date: '2026-10-16',
    topic: 'CSMA/CD & Ethernet Switching',
    status: 'Present',
    teacher: 'Dr. Karthik Hegde',
    remarks: 'Packet Tracer lab',
    createdAt: '2026-10-16T11:30:00.000Z',
  },

  // November 2026
  {
    id: 'att-16',
    subjectId: 'sub-ds',
    date: '2026-11-02',
    topic: 'Binary Search Trees & Traversals',
    status: 'Present',
    teacher: 'Dr. Ramesh Kulkarni',
    remarks: '',
    createdAt: '2026-11-02T10:00:00.000Z',
  },
  {
    id: 'att-17',
    subjectId: 'sub-ds',
    date: '2026-11-09',
    topic: 'AVL Trees & Rotations',
    status: 'Present',
    teacher: 'Dr. Ramesh Kulkarni',
    remarks: 'Assignment 2 submitted',
    createdAt: '2026-11-09T10:00:00.000Z',
  },
  {
    id: 'att-18',
    subjectId: 'sub-ds',
    date: '2026-11-16',
    topic: 'Heaps & Priority Queues',
    status: 'Absent',
    teacher: 'Dr. Ramesh Kulkarni',
    remarks: 'University technical fest duty',
    createdAt: '2026-11-16T10:00:00.000Z',
  },
  {
    id: 'att-19',
    subjectId: 'sub-dm',
    date: '2026-11-03',
    topic: 'Graph Theory, Euler & Hamilton Paths',
    status: 'Present',
    teacher: 'Prof. Ananya Deshmukh',
    remarks: '',
    createdAt: '2026-11-03T11:00:00.000Z',
  },
  {
    id: 'att-20',
    subjectId: 'sub-dm',
    date: '2026-11-10',
    topic: 'Combinatorics & Pigeonhole Principle',
    status: 'Present',
    teacher: 'Prof. Ananya Deshmukh',
    remarks: 'Tutorial graded',
    createdAt: '2026-11-10T11:00:00.000Z',
  },
  {
    id: 'att-21',
    subjectId: 'sub-dm',
    date: '2026-11-17',
    topic: 'Recurrence Relations & Generating Functions',
    status: 'Present',
    teacher: 'Prof. Ananya Deshmukh',
    remarks: '',
    createdAt: '2026-11-17T11:00:00.000Z',
  },
  {
    id: 'att-22',
    subjectId: 'sub-ai',
    date: '2026-11-04',
    topic: 'Adversarial Search & Alpha-Beta Pruning',
    status: 'Present',
    teacher: 'Dr. Vikramaditya Rao',
    remarks: '',
    createdAt: '2026-11-04T09:30:00.000Z',
  },
  {
    id: 'att-23',
    subjectId: 'sub-ai',
    date: '2026-11-11',
    topic: 'Constraint Satisfaction Problems',
    status: 'Present',
    teacher: 'Dr. Vikramaditya Rao',
    remarks: 'Mini project review',
    createdAt: '2026-11-11T09:30:00.000Z',
  },
  {
    id: 'att-24',
    subjectId: 'sub-ai',
    date: '2026-11-18',
    topic: 'First-Order Logic & Resolution',
    status: 'Present',
    teacher: 'Dr. Vikramaditya Rao',
    remarks: '',
    createdAt: '2026-11-18T09:30:00.000Z',
  },
  {
    id: 'att-25',
    subjectId: 'sub-dbms',
    date: '2026-11-05',
    topic: 'Functional Dependencies & 3NF',
    status: 'Present',
    teacher: 'Prof. Sneha Nair',
    remarks: '',
    createdAt: '2026-11-05T14:00:00.000Z',
  },
  {
    id: 'att-26',
    subjectId: 'sub-dbms',
    date: '2026-11-12',
    topic: 'BCNF & Lossless Join Decomposition',
    status: 'Present',
    teacher: 'Prof. Sneha Nair',
    remarks: 'Lab viva completed',
    createdAt: '2026-11-12T14:00:00.000Z',
  },
  {
    id: 'att-27',
    subjectId: 'sub-dbms',
    date: '2026-11-19',
    topic: 'ACID Properties & Concurrency Control',
    status: 'Present',
    teacher: 'Prof. Sneha Nair',
    remarks: '',
    createdAt: '2026-11-19T14:00:00.000Z',
  },
  {
    id: 'att-28',
    subjectId: 'sub-cn',
    date: '2026-11-06',
    topic: 'IPv4 Subnetting & CIDR Addressing',
    status: 'Absent',
    teacher: 'Dr. Karthik Hegde',
    remarks: 'Sick leave',
    createdAt: '2026-11-06T11:30:00.000Z',
  },
  {
    id: 'att-29',
    subjectId: 'sub-cn',
    date: '2026-11-13',
    topic: 'Distance Vector & Link State Routing',
    status: 'Present',
    teacher: 'Dr. Karthik Hegde',
    remarks: '',
    createdAt: '2026-11-13T11:30:00.000Z',
  },
  {
    id: 'att-30',
    subjectId: 'sub-cn',
    date: '2026-11-20',
    topic: 'TCP Congestion Control & Windowing',
    status: 'Absent',
    teacher: 'Dr. Karthik Hegde',
    remarks: 'Family function',
    createdAt: '2026-11-20T11:30:00.000Z',
  },

  // December 2026 (Current Month)
  {
    id: 'att-31',
    subjectId: 'sub-ds',
    date: '2026-12-01',
    topic: 'Graph Representations: Adjacency List & Matrix',
    status: 'Present',
    teacher: 'Dr. Ramesh Kulkarni',
    remarks: 'Pre-exam revision',
    createdAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: 'att-32',
    subjectId: 'sub-ai',
    date: '2026-12-02',
    topic: 'Bayesian Networks & Probabilistic Reasoning',
    status: 'Present',
    teacher: 'Dr. Vikramaditya Rao',
    remarks: '',
    createdAt: '2026-12-02T09:30:00.000Z',
  },
  {
    id: 'att-33',
    subjectId: 'sub-dbms',
    date: '2026-12-03',
    topic: 'B+ Tree Indexing & Query Optimization',
    status: 'Present',
    teacher: 'Prof. Sneha Nair',
    remarks: 'Case study walkthrough',
    createdAt: '2026-12-03T14:00:00.000Z',
  },
  {
    id: 'att-34',
    subjectId: 'sub-cn',
    date: '2026-12-04',
    topic: 'DNS, HTTP/2 & TLS Handshake',
    status: 'Present',
    teacher: 'Dr. Karthik Hegde',
    remarks: 'Wireshark capture demo',
    createdAt: '2026-12-04T09:00:00.000Z',
  },
];

export function getInitialDemoState(): AttendEaseState {
  return {
    profile: { ...DEFAULT_PROFILE },
    subjects: DEMO_SUBJECTS.map((s) => ({ ...s })),
    records: DEMO_RECORDS.map((r) => ({ ...r })),
    theme: 'light',
  };
}

export function calculatePercentage(present: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((present / total) * 1000) / 10; // 1 decimal place
}

export function getAttendanceHealth(percentage: number): AttendanceHealth {
  if (percentage >= 85) return 'good';
  if (percentage >= 75) return 'satisfactory';
  return 'low';
}

export function getHealthLabel(health: AttendanceHealth): string {
  switch (health) {
    case 'good':
      return 'Good';
    case 'satisfactory':
      return 'Satisfactory';
    case 'low':
      return 'Low Attendance Warning';
  }
}

/**
 * Exact minimum consecutive future classes required to reach >= 75%:
 * (P + x) / (T + x) >= 0.75  =>  4P + 4x >= 3T + 3x  =>  x >= 3T - 4P
 */
export function calculateClassesNeededFor75(present: number, total: number): number {
  if (total <= 0) return 0;
  const needed = 3 * total - 4 * present;
  return needed > 0 ? needed : 0;
}

/**
 * Maximum consecutive future classes that can be missed while staying >= 75%:
 * P / (T + y) >= 0.75  =>  4P >= 3T + 3y  =>  y <= (4P - 3T) / 3
 */
export function calculateSafeSkipClasses(present: number, total: number): number {
  if (total <= 0) return 0;
  const margin = Math.floor((4 * present - 3 * total) / 3);
  return margin > 0 ? margin : 0;
}

export function computeSubjectStats(
  subject: Subject,
  records: AttendanceRecord[]
): SubjectStats {
  const subjectRecords = records.filter((r) => r.subjectId === subject.id);
  const conducted = subjectRecords.length;
  const present = subjectRecords.filter((r) => r.status === 'Present').length;
  const absent = conducted - present;
  const percentage = calculatePercentage(present, conducted);
  const health = conducted === 0 ? 'satisfactory' : getAttendanceHealth(percentage);

  return {
    subject,
    conducted,
    present,
    absent,
    percentage,
    health,
    classesNeededFor75: calculateClassesNeededFor75(present, conducted),
    safeSkipClasses: calculateSafeSkipClasses(present, conducted),
  };
}

export function computeOverallStats(
  subjects: Subject[],
  records: AttendanceRecord[]
): OverallStats {
  const validSubjectIds = new Set(subjects.map((s) => s.id));
  const validRecords = records.filter((r) => validSubjectIds.has(r.subjectId));
  const totalConducted = validRecords.length;
  const totalPresent = validRecords.filter((r) => r.status === 'Present').length;
  const totalAbsent = totalConducted - totalPresent;
  const overallPercentage = calculatePercentage(totalPresent, totalConducted);
  const health = totalConducted === 0 ? 'satisfactory' : getAttendanceHealth(overallPercentage);

  const subjectStats = subjects.map((s) => computeSubjectStats(s, validRecords));
  const lowAttendanceSubjects = subjectStats.filter(
    (st) => st.conducted > 0 && st.percentage < 75
  );

  return {
    totalSubjects: subjects.length,
    totalConducted,
    totalPresent,
    totalAbsent,
    overallPercentage,
    health,
    classesNeededFor75: calculateClassesNeededFor75(totalPresent, totalConducted),
    safeSkipClasses: calculateSafeSkipClasses(totalPresent, totalConducted),
    lowAttendanceSubjects,
  };
}

const MONTH_NAMES_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function formatMonthLabel(monthKey: string): string {
  const [y, m] = monthKey.split('-');
  const monthIdx = Number(m) - 1;
  if (Number.isNaN(monthIdx) || monthIdx < 0 || monthIdx > 11) return monthKey;
  return `${MONTH_NAMES_SHORT[monthIdx]} ${y}`;
}

export function computeMonthlyBreakdown(records: AttendanceRecord[]): MonthlySummary[] {
  const map = new Map<string, { conducted: number; present: number; absent: number }>();

  for (const record of records) {
    if (!record.date || record.date.length < 7) continue;
    const monthKey = record.date.slice(0, 7);
    const current = map.get(monthKey) ?? { conducted: 0, present: 0, absent: 0 };
    current.conducted += 1;
    if (record.status === 'Present') {
      current.present += 1;
    } else {
      current.absent += 1;
    }
    map.set(monthKey, current);
  }

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([monthKey, counts]) => ({
      monthKey,
      label: formatMonthLabel(monthKey),
      conducted: counts.conducted,
      present: counts.present,
      absent: counts.absent,
      percentage: calculatePercentage(counts.present, counts.conducted),
    }));
}

export function hasDuplicateAttendance(
  records: AttendanceRecord[],
  subjectId: string,
  date: string,
  excludeRecordId?: string
): boolean {
  return records.some(
    (r) =>
      r.subjectId === subjectId &&
      r.date === date &&
      (excludeRecordId ? r.id !== excludeRecordId : true)
  );
}

export function validateSubjectInput(input: {
  name: string;
  code: string;
  faculty: string;
  semester: string;
  totalClasses: number | string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name.trim()) errors.name = 'Subject name is required.';
  if (!input.code.trim()) errors.code = 'Subject code is required.';
  if (!input.faculty.trim()) errors.faculty = 'Faculty name is required.';
  if (!input.semester.trim()) errors.semester = 'Semester is required.';

  const parsedTotal = Number(input.totalClasses);
  if (
    input.totalClasses === '' ||
    Number.isNaN(parsedTotal) ||
    !Number.isInteger(parsedTotal) ||
    parsedTotal < 1 ||
    parsedTotal > 300
  ) {
    errors.totalClasses = 'Total planned classes must be a whole number between 1 and 300.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateAttendanceInput(
  input: {
    subjectId: string;
    date: string;
    topic: string;
    status: string;
    teacher: string;
  },
  existingRecords: AttendanceRecord[],
  excludeRecordId?: string
): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.subjectId.trim()) errors.subjectId = 'Please select a subject.';
  if (!input.date.trim()) {
    errors.date = 'Attendance date is required.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.date = 'Enter a valid date in YYYY-MM-DD format.';
  }
  if (!input.topic.trim()) errors.topic = 'Class topic or description is required.';
  if (input.status !== 'Present' && input.status !== 'Absent') {
    errors.status = 'Select Present or Absent.';
  }
  if (!input.teacher.trim()) errors.teacher = 'Teacher name is required.';

  if (
    !errors.subjectId &&
    !errors.date &&
    hasDuplicateAttendance(existingRecords, input.subjectId, input.date, excludeRecordId)
  ) {
    errors.duplicate =
      'An attendance record already exists for this subject on the selected date.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function deleteSubjectCascade(
  subjects: Subject[],
  records: AttendanceRecord[],
  subjectId: string
): { subjects: Subject[]; records: AttendanceRecord[] } {
  return {
    subjects: subjects.filter((s) => s.id !== subjectId),
    records: records.filter((r) => r.subjectId !== subjectId),
  };
}

export interface RecordFilterOptions {
  subjectId?: string;
  status?: 'All' | AttendanceStatus;
  startDate?: string;
  endDate?: string;
  search?: string;
  sortBy?: 'date-desc' | 'date-asc' | 'subject-asc' | 'status-asc';
}

export function filterAndSortRecords(
  records: AttendanceRecord[],
  subjects: Subject[],
  options: RecordFilterOptions
): AttendanceRecord[] {
  const subjectMap = new Map(subjects.map((s) => [s.id, s]));
  const query = (options.search ?? '').trim().toLowerCase();

  const filtered = records.filter((r) => {
    if (options.subjectId && options.subjectId !== 'all' && r.subjectId !== options.subjectId) {
      return false;
    }
    if (options.status && options.status !== 'All' && r.status !== options.status) {
      return false;
    }
    if (options.startDate && r.date < options.startDate) {
      return false;
    }
    if (options.endDate && r.date > options.endDate) {
      return false;
    }
    if (query) {
      const sub = subjectMap.get(r.subjectId);
      const haystack = [
        r.date,
        r.topic,
        r.teacher,
        r.remarks,
        r.status,
        sub?.name ?? '',
        sub?.code ?? '',
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const sortBy = options.sortBy ?? 'date-desc';
  return [...filtered].sort((a, b) => {
    if (sortBy === 'date-asc') {
      return a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt);
    }
    if (sortBy === 'subject-asc') {
      const nameA = subjectMap.get(a.subjectId)?.name ?? '';
      const nameB = subjectMap.get(b.subjectId)?.name ?? '';
      return nameA.localeCompare(nameB) || b.date.localeCompare(a.date);
    }
    if (sortBy === 'status-asc') {
      return a.status.localeCompare(b.status) || b.date.localeCompare(a.date);
    }
    return b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt);
  });
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildCsvContent(
  subjects: Subject[],
  records: AttendanceRecord[]
): string {
  const subjectMap = new Map(subjects.map((s) => [s.id, s]));
  const headers = [
    'Date',
    'Subject Code',
    'Subject Name',
    'Topic',
    'Status',
    'Teacher',
    'Remarks',
  ];

  const rows = records.map((r) => {
    const sub = subjectMap.get(r.subjectId);
    return [
      r.date,
      sub?.code ?? '',
      sub?.name ?? 'Unknown Subject',
      r.topic,
      r.status,
      r.teacher,
      r.remarks,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

export function getIsoWeekKey(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const date = new Date(Date.UTC(y, m - 1, d));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export interface CalendarCell {
  dateStr: string;
  dayNumber: number;
  inCurrentMonth: boolean;
  presentCount: number;
  absentCount: number;
  records: AttendanceRecord[];
}

export function getCalendarMonthGrid(
  year: number,
  monthZeroIndexed: number,
  records: AttendanceRecord[]
): CalendarCell[] {
  const firstDay = new Date(Date.UTC(year, monthZeroIndexed, 1));
  const startWeekday = firstDay.getUTCDay(); // 0 = Sun
  const daysInMonth = new Date(Date.UTC(year, monthZeroIndexed + 1, 0)).getUTCDate();

  const recordsByDate = new Map<string, AttendanceRecord[]>();
  for (const r of records) {
    const list = recordsByDate.get(r.date) ?? [];
    list.push(r);
    recordsByDate.set(r.date, list);
  }

  const cells: CalendarCell[] = [];

  // Leading days from previous month
  const prevMonthDays = new Date(Date.UTC(year, monthZeroIndexed, 0)).getUTCDate();
  for (let i = startWeekday - 1; i >= 0; i--) {
    const dayNum = prevMonthDays - i;
    const d = new Date(Date.UTC(year, monthZeroIndexed - 1, dayNum));
    const dateStr = d.toISOString().slice(0, 10);
    const dayRecords = recordsByDate.get(dateStr) ?? [];
    cells.push({
      dateStr,
      dayNumber: dayNum,
      inCurrentMonth: false,
      presentCount: dayRecords.filter((r) => r.status === 'Present').length,
      absentCount: dayRecords.filter((r) => r.status === 'Absent').length,
      records: dayRecords,
    });
  }

  // Days in current month
  for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
    const d = new Date(Date.UTC(year, monthZeroIndexed, dayNum));
    const dateStr = d.toISOString().slice(0, 10);
    const dayRecords = recordsByDate.get(dateStr) ?? [];
    cells.push({
      dateStr,
      dayNumber: dayNum,
      inCurrentMonth: true,
      presentCount: dayRecords.filter((r) => r.status === 'Present').length,
      absentCount: dayRecords.filter((r) => r.status === 'Absent').length,
      records: dayRecords,
    });
  }

  // Trailing days to complete 42 cells (6 rows x 7 cols)
  const remaining = 42 - cells.length;
  for (let dayNum = 1; dayNum <= remaining; dayNum++) {
    const d = new Date(Date.UTC(year, monthZeroIndexed + 1, dayNum));
    const dateStr = d.toISOString().slice(0, 10);
    const dayRecords = recordsByDate.get(dateStr) ?? [];
    cells.push({
      dateStr,
      dayNumber: dayNum,
      inCurrentMonth: false,
      presentCount: dayRecords.filter((r) => r.status === 'Present').length,
      absentCount: dayRecords.filter((r) => r.status === 'Absent').length,
      records: dayRecords,
    });
  }

  return cells;
}

export function formatReadableDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const monthName = MONTH_NAMES_SHORT[m - 1] ?? '';
  return `${String(d).padStart(2, '0')} ${monthName} ${y}`;
}
