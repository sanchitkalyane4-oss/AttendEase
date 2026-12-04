import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCsvContent,
  calculateClassesNeededFor75,
  calculatePercentage,
  calculateSafeSkipClasses,
  computeMonthlyBreakdown,
  computeOverallStats,
  computeSubjectStats,
  deleteSubjectCascade,
  filterAndSortRecords,
  getAttendanceHealth,
  getCalendarMonthGrid,
  getInitialDemoState,
  hasDuplicateAttendance,
  validateAttendanceInput,
  validateSubjectInput,
} from './attendance';

test('percentage calculation and health thresholds', () => {
  assert.equal(calculatePercentage(0, 0), 0);
  assert.equal(calculatePercentage(17, 20), 85);
  assert.equal(calculatePercentage(3, 4), 75);
  assert.equal(calculatePercentage(2, 3), 66.7);

  assert.equal(getAttendanceHealth(85), 'good');
  assert.equal(getAttendanceHealth(84.9), 'satisfactory');
  assert.equal(getAttendanceHealth(75), 'satisfactory');
  assert.equal(getAttendanceHealth(74.9), 'low');
});

test('75% recovery calculator computes exact consecutive classes needed', () => {
  // 6 / 10 = 60% -> need 6 consecutive classes => 12 / 16 = 75%
  assert.equal(calculateClassesNeededFor75(6, 10), 6);
  // 3 / 6 = 50% -> need 6 consecutive classes => 9 / 12 = 75%
  assert.equal(calculateClassesNeededFor75(3, 6), 6);
  // Already at 75% (3/4) -> need 0
  assert.equal(calculateClassesNeededFor75(3, 4), 0);
  // Above 75% (9/10 = 90%) -> safe to skip 2 => 9/12 = 75%
  assert.equal(calculateClassesNeededFor75(9, 10), 0);
  assert.equal(calculateSafeSkipClasses(9, 10), 2);
  assert.equal(calculateSafeSkipClasses(3, 4), 0);
});

test('demo data computes dynamic overall and subject stats accurately', () => {
  const demo = getInitialDemoState();
  const overall = computeOverallStats(demo.subjects, demo.records);

  assert.equal(overall.totalSubjects, 5);
  assert.equal(overall.totalConducted, demo.records.length);
  assert.equal(overall.totalPresent + overall.totalAbsent, overall.totalConducted);

  const cn = demo.subjects.find((s) => s.id === 'sub-cn');
  assert.ok(cn);
  const cnStats = computeSubjectStats(cn, demo.records);
  // Computer Networks in demo has 4 Present, 3 Absent = 57.1% -> needs 5 consecutive classes
  assert.equal(cnStats.present, 4);
  assert.equal(cnStats.absent, 3);
  assert.equal(cnStats.percentage, 57.1);
  assert.equal(cnStats.health, 'low');
  assert.equal(cnStats.classesNeededFor75, 5);
  assert.ok(overall.lowAttendanceSubjects.some((s) => s.subject.id === 'sub-cn'));
});

test('duplicate attendance prevention and input validation', () => {
  const demo = getInitialDemoState();
  assert.equal(hasDuplicateAttendance(demo.records, 'sub-ds', '2026-12-01'), true);
  assert.equal(
    hasDuplicateAttendance(demo.records, 'sub-ds', '2026-12-01', 'att-31'),
    false
  );
  assert.equal(hasDuplicateAttendance(demo.records, 'sub-ds', '2026-12-04'), false);

  const badSubject = validateSubjectInput({
    name: '',
    code: '',
    faculty: 'Prof X',
    semester: '3',
    totalClasses: 0,
  });
  assert.equal(badSubject.valid, false);
  assert.ok(badSubject.errors.name);
  assert.ok(badSubject.errors.totalClasses);

  const dupAttendance = validateAttendanceInput(
    {
      subjectId: 'sub-ds',
      date: '2026-12-01',
      topic: 'Duplicate check',
      status: 'Present',
      teacher: 'Dr. Ramesh Kulkarni',
    },
    demo.records
  );
  assert.equal(dupAttendance.valid, false);
  assert.ok(dupAttendance.errors.duplicate);
});

test('deleting a subject cascades safely to its attendance records', () => {
  const demo = getInitialDemoState();
  const initialCnCount = demo.records.filter((r) => r.subjectId === 'sub-cn').length;
  assert.ok(initialCnCount > 0);

  const next = deleteSubjectCascade(demo.subjects, demo.records, 'sub-cn');
  assert.equal(next.subjects.length, demo.subjects.length - 1);
  assert.equal(next.records.length, demo.records.length - initialCnCount);
  assert.equal(next.records.some((r) => r.subjectId === 'sub-cn'), false);
});

test('filtering, sorting, monthly breakdown, calendar grid, and CSV escaping', () => {
  const demo = getInitialDemoState();
  const filtered = filterAndSortRecords(demo.records, demo.subjects, {
    subjectId: 'sub-ai',
    status: 'Present',
    startDate: '2026-11-01',
    endDate: '2026-12-31',
    sortBy: 'date-desc',
  });
  assert.ok(filtered.length > 0);
  assert.ok(filtered.every((r) => r.subjectId === 'sub-ai' && r.status === 'Present'));
  assert.equal(filtered[0].date, '2026-12-02');

  const monthly = computeMonthlyBreakdown(demo.records);
  assert.equal(monthly.length, 4); // Sep, Oct, Nov, Dec 2026

  const grid = getCalendarMonthGrid(2026, 11, demo.records); // December 2026
  assert.equal(grid.length, 42);
  const dec4 = grid.find((c) => c.dateStr === '2026-12-04');
  assert.ok(dec4);
  assert.equal(dec4.inCurrentMonth, true);
  assert.equal(dec4.presentCount, 1);

  const csv = buildCsvContent(demo.subjects, [
    {
      id: 'x',
      subjectId: 'sub-ds',
      date: '2026-12-04',
      topic: 'Trees, Graphs & "Heaps"',
      status: 'Present',
      teacher: 'Dr. Ramesh Kulkarni',
      remarks: 'Note, line',
      createdAt: '2026-12-04T09:00:00Z',
    },
  ]);
  assert.match(csv, /^Date,Subject Code,Subject Name,Topic,Status,Teacher,Remarks/);
  assert.match(csv, /"Trees, Graphs & ""Heaps"""/);
});
