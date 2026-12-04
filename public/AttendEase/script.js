(function () {
  'use strict';

  const STORAGE_KEY = 'attendease_static_state_v1';

  const DEFAULT_PROFILE = {
    name: 'Sanchit',
    university: 'REVA University',
    course: 'B.Tech Computer Science Engineering (AI & ML)',
    year: 'Second Year',
    branch: 'AI & ML',
    semester: 'Semester 3',
    academicYear: '2026-2027',
  };

  const DEMO_SUBJECTS = [
    { id: 'sub-ds', name: 'Data Structures', code: 'B24CS301', faculty: 'Dr. Ramesh Kulkarni', semester: 'Semester 3', totalClasses: 45 },
    { id: 'sub-dm', name: 'Discrete Mathematics', code: 'B24MA302', faculty: 'Prof. Ananya Deshmukh', semester: 'Semester 3', totalClasses: 42 },
    { id: 'sub-ai', name: 'Artificial Intelligence', code: 'B24AI303', faculty: 'Dr. Vikramaditya Rao', semester: 'Semester 3', totalClasses: 48 },
    { id: 'sub-dbms', name: 'Database Management Systems', code: 'B24CS304', faculty: 'Prof. Sneha Nair', semester: 'Semester 3', totalClasses: 44 },
    { id: 'sub-cn', name: 'Computer Networks', code: 'B24CS305', faculty: 'Dr. Karthik Hegde', semester: 'Semester 3', totalClasses: 40 },
  ];

  const DEMO_RECORDS = [
    { id: 'att-01', subjectId: 'sub-ds', date: '2026-09-14', topic: 'Asymptotic Notation & Time Complexity', status: 'Present', teacher: 'Dr. Ramesh Kulkarni', remarks: 'Tutorial sheet 1' },
    { id: 'att-02', subjectId: 'sub-dm', date: '2026-09-15', topic: 'Propositional Logic & Truth Tables', status: 'Present', teacher: 'Prof. Ananya Deshmukh', remarks: '' },
    { id: 'att-03', subjectId: 'sub-ai', date: '2026-09-16', topic: 'Intelligent Agents & Environments', status: 'Present', teacher: 'Dr. Vikramaditya Rao', remarks: 'Case study' },
    { id: 'att-04', subjectId: 'sub-dbms', date: '2026-09-17', topic: 'Entity-Relationship Modeling', status: 'Absent', teacher: 'Prof. Sneha Nair', remarks: 'Medical leave' },
    { id: 'att-05', subjectId: 'sub-cn', date: '2026-09-18', topic: 'OSI Reference Model Layers', status: 'Present', teacher: 'Dr. Karthik Hegde', remarks: '' },
    { id: 'att-06', subjectId: 'sub-ds', date: '2026-10-05', topic: 'Singly & Doubly Linked Lists', status: 'Present', teacher: 'Dr. Ramesh Kulkarni', remarks: 'Lab checked' },
    { id: 'att-07', subjectId: 'sub-dm', date: '2026-10-06', topic: 'Predicate Calculus & Quantifiers', status: 'Absent', teacher: 'Prof. Ananya Deshmukh', remarks: '' },
    { id: 'att-08', subjectId: 'sub-ai', date: '2026-10-07', topic: 'Uninformed Search: BFS & DFS', status: 'Present', teacher: 'Dr. Vikramaditya Rao', remarks: 'Quiz 1' },
    { id: 'att-09', subjectId: 'sub-dbms', date: '2026-10-08', topic: 'SQL Joins, Views & Subqueries', status: 'Absent', teacher: 'Prof. Sneha Nair', remarks: 'Hackathon prep' },
    { id: 'att-10', subjectId: 'sub-cn', date: '2026-10-09', topic: 'Framing, Error Detection & CRC', status: 'Absent', teacher: 'Dr. Karthik Hegde', remarks: '' },
    { id: 'att-11', subjectId: 'sub-ds', date: '2026-11-02', topic: 'Binary Search Trees & Traversals', status: 'Present', teacher: 'Dr. Ramesh Kulkarni', remarks: '' },
    { id: 'att-12', subjectId: 'sub-dm', date: '2026-11-03', topic: 'Graph Theory & Euler Paths', status: 'Present', teacher: 'Prof. Ananya Deshmukh', remarks: '' },
    { id: 'att-13', subjectId: 'sub-ai', date: '2026-11-04', topic: 'Adversarial Search & Alpha-Beta', status: 'Present', teacher: 'Dr. Vikramaditya Rao', remarks: '' },
    { id: 'att-14', subjectId: 'sub-dbms', date: '2026-11-05', topic: 'Functional Dependencies & 3NF', status: 'Present', teacher: 'Prof. Sneha Nair', remarks: '' },
    { id: 'att-15', subjectId: 'sub-cn', date: '2026-11-06', topic: 'IPv4 Subnetting & CIDR', status: 'Absent', teacher: 'Dr. Karthik Hegde', remarks: 'Sick leave' },
    { id: 'att-16', subjectId: 'sub-cn', date: '2026-11-20', topic: 'TCP Congestion Control', status: 'Absent', teacher: 'Dr. Karthik Hegde', remarks: '' },
    { id: 'att-17', subjectId: 'sub-ds', date: '2026-12-01', topic: 'Graph Representations', status: 'Present', teacher: 'Dr. Ramesh Kulkarni', remarks: 'Revision' },
    { id: 'att-18', subjectId: 'sub-ai', date: '2026-12-02', topic: 'Bayesian Networks', status: 'Present', teacher: 'Dr. Vikramaditya Rao', remarks: '' },
    { id: 'att-19', subjectId: 'sub-dbms', date: '2026-12-03', topic: 'B+ Tree Indexing', status: 'Present', teacher: 'Prof. Sneha Nair', remarks: '' },
    { id: 'att-20', subjectId: 'sub-cn', date: '2026-12-04', topic: 'DNS, HTTP/2 & TLS Handshake', status: 'Present', teacher: 'Dr. Karthik Hegde', remarks: 'Wireshark demo' },
  ];

  function createDemoState() {
    return {
      profile: Object.assign({}, DEFAULT_PROFILE),
      subjects: DEMO_SUBJECTS.map(function (s) { return Object.assign({}, s); }),
      records: DEMO_RECORDS.map(function (r) { return Object.assign({}, r); }),
      theme: 'light',
    };
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const demo = createDemoState();
        saveState(demo);
        return demo;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.subjects) || !Array.isArray(parsed.records)) {
        return createDemoState();
      }
      return {
        profile: Object.assign({}, DEFAULT_PROFILE, parsed.profile || {}),
        subjects: parsed.subjects,
        records: parsed.records,
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
      };
    } catch {
      return createDemoState();
    }
  }

  function saveState(nextState) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Ignore storage write errors
    }
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function calcPct(present, total) {
    if (total <= 0) return 0;
    return Math.round((present / total) * 1000) / 10;
  }

  function calcNeededFor75(present, total) {
    if (total <= 0) return 0;
    return Math.max(0, 3 * total - 4 * present);
  }

  function getHealth(pct) {
    if (pct >= 85) return { key: 'good', label: 'Good' };
    if (pct >= 75) return { key: 'satisfactory', label: 'Satisfactory' };
    return { key: 'low', label: 'Low Attendance Warning' };
  }

  function computeSubjectStats(subject, records) {
    const subRecords = records.filter(function (r) { return r.subjectId === subject.id; });
    const conducted = subRecords.length;
    const present = subRecords.filter(function (r) { return r.status === 'Present'; }).length;
    const absent = conducted - present;
    const pct = calcPct(present, conducted);
    return {
      subject: subject,
      conducted: conducted,
      present: present,
      absent: absent,
      percentage: pct,
      health: conducted === 0 ? { key: 'satisfactory', label: 'No logs' } : getHealth(pct),
      needed75: calcNeededFor75(present, conducted),
    };
  }

  let state = loadState();
  let activeModule = 'dashboard';
  let reportTab = 'daily';
  let calYear = 2026;
  let calMonth = 11;
  let selectedDate = '2026-12-04';
  let confirmCallback = null;

  const filters = {
    subjectSearch: '',
    attSearch: '',
    attSubject: 'all',
    attStatus: 'All',
    repSearch: '',
    repSubject: 'all',
    repFrom: '',
    repTo: '',
    repSort: 'date-desc',
  };

  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }

  function openModal(id) {
    document.getElementById(id).hidden = false;
  }

  function closeModal(id) {
    document.getElementById(id).hidden = true;
  }

  function askConfirm(title, message, onConfirm) {
    document.getElementById('confirm-modal-heading').textContent = title;
    document.getElementById('confirm-modal-message').textContent = message;
    confirmCallback = onConfirm;
    openModal('confirm-modal');
  }

  function updateSidebarAndHeader() {
    const profileBox = document.getElementById('sidebar-profile');
    profileBox.innerHTML =
      '<strong>' + escHtml(state.profile.name) + '</strong>' +
      '<span>' + escHtml(state.profile.university) + ' · ' + escHtml(state.profile.branch) + '</span>';

    const titleMap = {
      dashboard: 'Dashboard',
      subjects: 'Subjects',
      attendance: 'Attendance',
      calculator: 'Calculator',
      reports: 'Reports',
      calendar: 'Calendar',
      settings: 'Settings',
    };
    const label = titleMap[activeModule] || 'Dashboard';
    document.getElementById('topbar-title').textContent = label;
    document.getElementById('topbar-breadcrumb').textContent =
      state.profile.university + ' / ' + state.profile.semester + ' / ' + label;

    document.querySelectorAll('.nav-item').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.module === activeModule);
    });

    const lowCount = state.subjects
      .map(function (s) { return computeSubjectStats(s, state.records); })
      .filter(function (st) { return st.conducted > 0 && st.percentage < 75; }).length;
    const countEl = document.getElementById('nav-low-count');
    countEl.hidden = lowCount === 0;
    countEl.textContent = String(lowCount);
  }

  function renderDashboard(root) {
    const subStats = state.subjects.map(function (s) { return computeSubjectStats(s, state.records); });
    const conducted = state.records.length;
    const present = state.records.filter(function (r) { return r.status === 'Present'; }).length;
    const absent = conducted - present;
    const overallPct = calcPct(present, conducted);
    const lowList = subStats.filter(function (st) { return st.conducted > 0 && st.percentage < 75; });
    const subMap = new Map(state.subjects.map(function (s) { return [s.id, s]; }));

    let html = '<div class="kpi-grid">' +
      '<div class="card"><div class="muted-text">Total Subjects</div><div class="kpi-value mono">' + state.subjects.length + '</div></div>' +
      '<div class="card"><div class="muted-text">Classes Conducted</div><div class="kpi-value mono">' + conducted + '</div></div>' +
      '<div class="card"><div class="muted-text">Classes Attended</div><div class="kpi-value mono status-present">' + present + '</div></div>' +
      '<div class="card"><div class="muted-text">Classes Missed</div><div class="kpi-value mono status-absent">' + absent + '</div></div>' +
      '<div class="card"><div class="muted-text">Overall Attendance</div><div class="kpi-value mono">' + overallPct.toFixed(1) + '%</div></div>' +
      '</div>';

    if (lowList.length > 0) {
      html += '<div class="card-alert"><strong>Low Attendance Warnings (' + lowList.length + ' below 75%)</strong><ul style="margin:8px 0 0 18px;padding:0">' +
        lowList.map(function (st) {
          return '<li>' + escHtml(st.subject.name) + ' (' + st.percentage.toFixed(1) + '%) — attend <strong class="mono">' + st.needed75 + '</strong> consecutive classes to reach 75%</li>';
        }).join('') + '</ul></div>';
    }

    html += '<div class="card"><h2 style="margin:0 0 14px;font-size:1rem">Subject-Wise Attendance Progress</h2>';
    if (subStats.length === 0) {
      html += '<p class="muted-text">No subjects found. Add a subject to begin.</p>';
    } else {
      html += subStats.map(function (st) {
        const cls = st.conducted > 0 && st.percentage < 75 ? 'low' : '';
        return '<div style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;font-size:0.88rem"><span><strong>' +
          escHtml(st.subject.name) + '</strong> <span class="muted-text mono">' + escHtml(st.subject.code) + '</span></span><span class="mono">' +
          st.present + '/' + st.conducted + ' (' + st.percentage.toFixed(1) + '%)</span></div>' +
          '<div class="progress-track"><div class="progress-fill ' + cls + '" style="width:' + Math.min(100, st.percentage) + '%"></div></div></div>';
      }).join('');
    }
    html += '</div>';

    const recent = state.records.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, 6);
    html += '<div class="card"><h2 style="margin:0 0 14px;font-size:1rem">Recent Attendance Records</h2><div class="table-wrap"><table><thead><tr><th>Date</th><th>Subject</th><th>Topic</th><th>Teacher</th><th>Status</th></tr></thead><tbody>' +
      (recent.length === 0
        ? '<tr><td colspan="5" class="muted-text">No records logged yet.</td></tr>'
        : recent.map(function (r) {
          const sub = subMap.get(r.subjectId);
          return '<tr><td class="mono">' + escHtml(r.date) + '</td><td>' + escHtml(sub ? sub.name : 'Unknown') + '</td><td>' +
            escHtml(r.topic) + '</td><td>' + escHtml(r.teacher) + '</td><td class="' +
            (r.status === 'Present' ? 'status-present' : 'status-absent') + '">' + escHtml(r.status) + '</td></tr>';
        }).join('')) +
      '</tbody></table></div></div>';

    root.innerHTML = html;
  }

  function renderSubjects(root) {
    const q = filters.subjectSearch.trim().toLowerCase();
    const list = state.subjects
      .map(function (s) { return computeSubjectStats(s, state.records); })
      .filter(function (st) {
        if (!q) return true;
        return st.subject.name.toLowerCase().includes(q) || st.subject.code.toLowerCase().includes(q) || st.subject.faculty.toLowerCase().includes(q);
      });

    let html = '<div class="toolbar"><div class="toolbar-inputs"><input id="subject-search" type="search" placeholder="Search subjects..." value="' +
      escHtml(filters.subjectSearch) + '" /></div><button id="add-subject-btn" type="button" class="btn btn-primary">+ Add Subject</button></div>';

    if (list.length === 0) {
      html += '<div class="card"><p class="muted-text">No subjects match your query.</p></div>';
    } else {
      html += '<div class="grid-2">' + list.map(function (st) {
        return '<div class="card"><div style="display:flex;justify-content:space-between;align-items:start;gap:12px"><div><div class="mono muted-text" style="font-size:0.75rem">' +
          escHtml(st.subject.code) + ' · ' + escHtml(st.subject.semester) + '</div><h3 style="margin:4px 0">' + escHtml(st.subject.name) +
          '</h3><div class="muted-text">' + escHtml(st.subject.faculty) + '</div></div><div class="mono" style="font-size:1.2rem;font-weight:700">' +
          st.percentage.toFixed(1) + '%</div></div><div class="progress-track"><div class="progress-fill ' + (st.percentage < 75 && st.conducted > 0 ? 'low' : '') +
          '" style="width:' + Math.min(100, st.percentage) + '%"></div></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px">' +
          '<span class="mono muted-text">' + st.present + 'P / ' + st.absent + 'A (' + st.conducted + '/' + st.subject.totalClasses + ')</span>' +
          '<div style="display:flex;gap:8px"><button type="button" class="btn btn-outline" data-view-sub="' + escHtml(st.subject.id) + '">View</button>' +
          '<button type="button" class="btn btn-outline" data-edit-sub="' + escHtml(st.subject.id) + '">Edit</button>' +
          '<button type="button" class="btn btn-outline" data-del-sub="' + escHtml(st.subject.id) + '">Delete</button></div></div></div>';
      }).join('') + '</div>';
    }

    root.innerHTML = html;

    document.getElementById('subject-search').addEventListener('input', function (e) {
      filters.subjectSearch = e.target.value;
      renderModule();
    });
    document.getElementById('add-subject-btn').addEventListener('click', function () {
      openSubjectModal(null);
    });
    root.querySelectorAll('[data-view-sub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDetailModal(btn.dataset.viewSub);
      });
    });
    root.querySelectorAll('[data-edit-sub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const sub = state.subjects.find(function (s) { return s.id === btn.dataset.editSub; });
        if (sub) openSubjectModal(sub);
      });
    });
    root.querySelectorAll('[data-del-sub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const sub = state.subjects.find(function (s) { return s.id === btn.dataset.delSub; });
        if (!sub) return;
        askConfirm('Delete Subject?', 'Delete "' + sub.name + '" and all associated attendance records?', function () {
          state.subjects = state.subjects.filter(function (s) { return s.id !== sub.id; });
          state.records = state.records.filter(function (r) { return r.subjectId !== sub.id; });
          saveState(state);
          renderAll();
        });
      });
    });
  }

  function renderAttendance(root) {
    const subMap = new Map(state.subjects.map(function (s) { return [s.id, s]; }));
    const q = filters.attSearch.trim().toLowerCase();
    const list = state.records.filter(function (r) {
      if (filters.attSubject !== 'all' && r.subjectId !== filters.attSubject) return false;
      if (filters.attStatus !== 'All' && r.status !== filters.attStatus) return false;
      if (q) {
        const sub = subMap.get(r.subjectId);
        const text = [r.date, r.topic, r.teacher, r.remarks, sub ? sub.name : '', sub ? sub.code : ''].join(' ').toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    }).sort(function (a, b) { return b.date.localeCompare(a.date); });

    let html = '<div class="card toolbar"><div class="toolbar-inputs">' +
      '<input id="att-search" type="search" placeholder="Search topic, teacher..." value="' + escHtml(filters.attSearch) + '" />' +
      '<select id="att-filter-sub"><option value="all">All Subjects</option>' +
      state.subjects.map(function (s) {
        return '<option value="' + escHtml(s.id) + '"' + (filters.attSubject === s.id ? ' selected' : '') + '>' + escHtml(s.name) + '</option>';
      }).join('') + '</select>' +
      '<select id="att-filter-status"><option value="All">All Statuses</option>' +
      '<option value="Present"' + (filters.attStatus === 'Present' ? ' selected' : '') + '>Present</option>' +
      '<option value="Absent"' + (filters.attStatus === 'Absent' ? ' selected' : '') + '>Absent</option></select>' +
      '</div><button id="add-att-btn" type="button" class="btn btn-primary">+ Log Attendance</button></div>';

    html += '<div class="card table-wrap"><table><thead><tr><th>Date</th><th>Subject</th><th>Topic</th><th>Status</th><th>Teacher</th><th>Remarks</th><th>Actions</th></tr></thead><tbody>' +
      (list.length === 0
        ? '<tr><td colspan="7" class="muted-text">No attendance records found.</td></tr>'
        : list.map(function (r) {
          const sub = subMap.get(r.subjectId);
          return '<tr><td class="mono">' + escHtml(r.date) + '</td><td>' + escHtml(sub ? sub.name : 'Unknown') + '</td><td>' +
            escHtml(r.topic) + '</td><td class="' + (r.status === 'Present' ? 'status-present' : 'status-absent') + '">' +
            escHtml(r.status) + '</td><td>' + escHtml(r.teacher) + '</td><td class="muted-text">' + escHtml(r.remarks || '—') +
            '</td><td><button type="button" class="btn btn-outline" data-edit-att="' + escHtml(r.id) + '">Edit</button> ' +
            '<button type="button" class="btn btn-outline" data-del-att="' + escHtml(r.id) + '">Delete</button></td></tr>';
        }).join('')) + '</tbody></table></div>';

    root.innerHTML = html;

    document.getElementById('att-search').addEventListener('input', function (e) { filters.attSearch = e.target.value; renderModule(); });
    document.getElementById('att-filter-sub').addEventListener('change', function (e) { filters.attSubject = e.target.value; renderModule(); });
    document.getElementById('att-filter-status').addEventListener('change', function (e) { filters.attStatus = e.target.value; renderModule(); });
    document.getElementById('add-att-btn').addEventListener('click', function () { openAttendanceModal(null); });

    root.querySelectorAll('[data-edit-att]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const rec = state.records.find(function (r) { return r.id === btn.dataset.editAtt; });
        if (rec) openAttendanceModal(rec);
      });
    });
    root.querySelectorAll('[data-del-att]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const rec = state.records.find(function (r) { return r.id === btn.dataset.delAtt; });
        if (!rec) return;
        askConfirm('Delete Attendance Record?', 'Remove "' + rec.topic + '" on ' + rec.date + '?', function () {
          state.records = state.records.filter(function (r) { return r.id !== rec.id; });
          saveState(state);
          renderAll();
        });
      });
    });
  }

  function renderCalculator(root) {
    const total = state.records.length;
    const present = state.records.filter(function (r) { return r.status === 'Present'; }).length;
    const pct = calcPct(present, total);
    const subStats = state.subjects.map(function (s) { return computeSubjectStats(s, state.records); });

    root.innerHTML =
      '<div class="card"><h2 style="margin:0 0 8px;font-size:1rem">Attendance Percentage Formula</h2>' +
      '<div class="mono" style="padding:12px;background:var(--surface-alt);border-radius:8px">Attendance Percentage = (Present Classes / Total Conducted Classes) × 100</div>' +
      '<div class="kpi-grid" style="margin-top:16px"><div><div class="muted-text">Overall %</div><div class="kpi-value mono">' + pct.toFixed(1) + '%</div></div>' +
      '<div><div class="muted-text">Present</div><div class="kpi-value mono status-present">' + present + '</div></div>' +
      '<div><div class="muted-text">Absent</div><div class="kpi-value mono status-absent">' + (total - present) + '</div></div>' +
      '<div><div class="muted-text">Conducted</div><div class="kpi-value mono">' + total + '</div></div></div></div>' +
      '<div class="card table-wrap"><h2 style="margin:0 0 12px;font-size:1rem">Subject-Wise 75% Target Analysis</h2>' +
      '<table><thead><tr><th>Subject</th><th>Present</th><th>Absent</th><th>Conducted</th><th>Percentage</th><th>Status</th><th>Classes Needed for 75%</th></tr></thead><tbody>' +
      subStats.map(function (st) {
        return '<tr><td><strong>' + escHtml(st.subject.name) + '</strong></td><td class="mono">' + st.present + '</td><td class="mono">' +
          st.absent + '</td><td class="mono">' + st.conducted + '</td><td class="mono">' + st.percentage.toFixed(1) + '%</td><td class="status-' +
          st.health.key + '">' + escHtml(st.health.label) + '</td><td class="mono">' +
          (st.needed75 > 0 ? 'Attend ' + st.needed75 + ' consecutive' : 'On track') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function renderReports(root) {
    const subMap = new Map(state.subjects.map(function (s) { return [s.id, s]; }));
    const q = filters.repSearch.trim().toLowerCase();
    const filtered = state.records.filter(function (r) {
      if (filters.repSubject !== 'all' && r.subjectId !== filters.repSubject) return false;
      if (filters.repFrom && r.date < filters.repFrom) return false;
      if (filters.repTo && r.date > filters.repTo) return false;
      if (q) {
        const sub = subMap.get(r.subjectId);
        if (![r.topic, r.teacher, r.date, sub ? sub.name : ''].join(' ').toLowerCase().includes(q)) return false;
      }
      return true;
    }).sort(function (a, b) {
      return filters.repSort === 'date-asc' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
    });

    const pCount = filtered.filter(function (r) { return r.status === 'Present'; }).length;
    const aCount = filtered.length - pCount;

    let bodyHtml = '';
    if (reportTab === 'daily') {
      bodyHtml = '<table><thead><tr><th>Date</th><th>Subject</th><th>Topic</th><th>Teacher</th><th>Status</th></tr></thead><tbody>' +
        filtered.map(function (r) {
          const sub = subMap.get(r.subjectId);
          return '<tr><td class="mono">' + escHtml(r.date) + '</td><td>' + escHtml(sub ? sub.name : 'Unknown') + '</td><td>' + escHtml(r.topic) + '</td><td>' + escHtml(r.teacher) + '</td><td class="' + (r.status === 'Present' ? 'status-present' : 'status-absent') + '">' + escHtml(r.status) + '</td></tr>';
        }).join('') + '</tbody></table>';
    } else if (reportTab === 'monthly') {
      const mMap = new Map();
      filtered.forEach(function (r) {
        const key = r.date.slice(0, 7);
        const cur = mMap.get(key) || { c: 0, p: 0, a: 0 };
        cur.c += 1;
        if (r.status === 'Present') cur.p += 1; else cur.a += 1;
        mMap.set(key, cur);
      });
      bodyHtml = '<table><thead><tr><th>Month</th><th>Conducted</th><th>Present</th><th>Absent</th><th>Percentage</th></tr></thead><tbody>' +
        Array.from(mMap.entries()).map(function (entry) {
          return '<tr><td class="mono">' + escHtml(entry[0]) + '</td><td class="mono">' + entry[1].c + '</td><td class="mono">' + entry[1].p + '</td><td class="mono">' + entry[1].a + '</td><td class="mono">' + calcPct(entry[1].p, entry[1].c).toFixed(1) + '%</td></tr>';
        }).join('') + '</tbody></table>';
    } else if (reportTab === 'weekly') {
      const wMap = new Map();
      filtered.forEach(function (r) {
        const key = r.date.slice(0, 7) + ' (W' + Math.ceil(Number(r.date.slice(8, 10)) / 7) + ')';
        const cur = wMap.get(key) || { c: 0, p: 0, a: 0 };
        cur.c += 1;
        if (r.status === 'Present') cur.p += 1; else cur.a += 1;
        wMap.set(key, cur);
      });
      bodyHtml = '<table><thead><tr><th>Week Bucket</th><th>Conducted</th><th>Present</th><th>Absent</th><th>Percentage</th></tr></thead><tbody>' +
        Array.from(wMap.entries()).map(function (entry) {
          return '<tr><td class="mono">' + escHtml(entry[0]) + '</td><td class="mono">' + entry[1].c + '</td><td class="mono">' + entry[1].p + '</td><td class="mono">' + entry[1].a + '</td><td class="mono">' + calcPct(entry[1].p, entry[1].c).toFixed(1) + '%</td></tr>';
        }).join('') + '</tbody></table>';
    } else {
      bodyHtml = '<table><thead><tr><th>Subject</th><th>Conducted</th><th>Present</th><th>Absent</th><th>Percentage</th></tr></thead><tbody>' +
        state.subjects.map(function (s) {
          const st = computeSubjectStats(s, filtered);
          return '<tr><td>' + escHtml(s.name) + '</td><td class="mono">' + st.conducted + '</td><td class="mono">' + st.present + '</td><td class="mono">' + st.absent + '</td><td class="mono">' + st.percentage.toFixed(1) + '%</td></tr>';
        }).join('') + '</tbody></table>';
    }

    root.innerHTML =
      '<div class="toolbar"><div class="tab-row">' +
      ['daily', 'weekly', 'monthly', 'subject'].map(function (t) {
        return '<button type="button" class="tab-btn ' + (reportTab === t ? 'active' : '') + '" data-rep-tab="' + t + '">' + t.charAt(0).toUpperCase() + t.slice(1) + '</button>';
      }).join('') +
      '</div><button id="export-csv-btn" type="button" class="btn btn-primary">Export CSV</button></div>' +
      '<div class="card toolbar"><div class="toolbar-inputs">' +
      '<input id="rep-search" type="search" placeholder="Search..." value="' + escHtml(filters.repSearch) + '" />' +
      '<input id="rep-from" type="date" value="' + escHtml(filters.repFrom) + '" />' +
      '<input id="rep-to" type="date" value="' + escHtml(filters.repTo) + '" />' +
      '<select id="rep-sort"><option value="date-desc"' + (filters.repSort === 'date-desc' ? ' selected' : '') + '>Newest</option><option value="date-asc"' + (filters.repSort === 'date-asc' ? ' selected' : '') + '>Oldest</option></select>' +
      '</div></div>' +
      '<div class="kpi-grid"><div class="card"><div class="muted-text">Filtered Total</div><div class="kpi-value mono">' + filtered.length + '</div></div>' +
      '<div class="card"><div class="muted-text">Present</div><div class="kpi-value mono status-present">' + pCount + '</div></div>' +
      '<div class="card"><div class="muted-text">Absent</div><div class="kpi-value mono status-absent">' + aCount + '</div></div>' +
      '<div class="card"><div class="muted-text">Rate</div><div class="kpi-value mono">' + calcPct(pCount, filtered.length).toFixed(1) + '%</div></div></div>' +
      '<div class="card table-wrap">' + bodyHtml + '</div>';

    root.querySelectorAll('[data-rep-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () { reportTab = btn.dataset.repTab; renderModule(); });
    });
    document.getElementById('rep-search').addEventListener('input', function (e) { filters.repSearch = e.target.value; renderModule(); });
    document.getElementById('rep-from').addEventListener('change', function (e) { filters.repFrom = e.target.value; renderModule(); });
    document.getElementById('rep-to').addEventListener('change', function (e) { filters.repTo = e.target.value; renderModule(); });
    document.getElementById('rep-sort').addEventListener('change', function (e) { filters.repSort = e.target.value; renderModule(); });
    document.getElementById('export-csv-btn').addEventListener('click', function () {
      const headers = ['Date', 'Subject Code', 'Subject Name', 'Topic', 'Status', 'Teacher', 'Remarks'];
      const rows = filtered.map(function (r) {
        const sub = subMap.get(r.subjectId);
        return [r.date, sub ? sub.code : '', sub ? sub.name : '', r.topic, r.status, r.teacher, r.remarks]
          .map(function (v) { return '"' + String(v || '').replace(/"/g, '""') + '"'; }).join(',');
      });
      const csv = [headers.join(',')].concat(rows).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'attendease-report.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  function renderCalendar(root) {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const firstWeekday = new Date(Date.UTC(calYear, calMonth, 1)).getUTCDay();
    const daysInMonth = new Date(Date.UTC(calYear, calMonth + 1, 0)).getUTCDate();
    const subMap = new Map(state.subjects.map(function (s) { return [s.id, s]; }));

    let cells = '';
    for (let i = 0; i < firstWeekday; i += 1) {
      cells += '<div class="calendar-cell outside"></div>';
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      const dateStr = calYear + '-' + String(calMonth + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      const dayRecs = state.records.filter(function (r) { return r.date === dateStr; });
      const p = dayRecs.filter(function (r) { return r.status === 'Present'; }).length;
      const a = dayRecs.length - p;
      cells += '<button type="button" class="calendar-cell ' + (selectedDate === dateStr ? 'selected' : '') + '" data-cal-date="' + dateStr + '">' +
        '<span class="mono">' + d + '</span><span class="mono" style="font-size:0.72rem">' +
        (p > 0 ? '<span class="status-present">' + p + 'P</span> ' : '') +
        (a > 0 ? '<span class="status-absent">' + a + 'A</span>' : '') + '</span></button>';
    }

    const dayDetails = state.records.filter(function (r) { return r.date === selectedDate; });

    root.innerHTML =
      '<div class="grid-2"><div class="card"><div class="toolbar" style="margin-bottom:14px"><h2 style="margin:0;font-size:1rem">' +
      months[calMonth] + ' ' + calYear + '</h2><div style="display:flex;gap:8px"><button id="cal-prev" type="button" class="btn btn-outline">&larr;</button>' +
      '<button id="cal-next" type="button" class="btn btn-outline">&rarr;</button></div></div>' +
      '<div class="calendar-grid" style="margin-bottom:6px;text-align:center;font-size:0.75rem;color:var(--text-muted)"><div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div></div>' +
      '<div class="calendar-grid">' + cells + '</div></div>' +
      '<div class="card"><h2 style="margin:0 0 12px;font-size:1rem">Classes on <span class="mono">' + escHtml(selectedDate) + '</span></h2>' +
      (dayDetails.length === 0
        ? '<p class="muted-text">No classes recorded on this date.</p>'
        : dayDetails.map(function (r) {
          const sub = subMap.get(r.subjectId);
          return '<div style="padding:10px 0;border-bottom:1px solid var(--border)"><strong>' + escHtml(sub ? sub.name : 'Unknown') +
            '</strong> — <span class="' + (r.status === 'Present' ? 'status-present' : 'status-absent') + '">' + escHtml(r.status) +
            '</span><div class="muted-text">' + escHtml(r.topic) + ' · ' + escHtml(r.teacher) + '</div></div>';
        }).join('')) + '</div></div>';

    document.getElementById('cal-prev').addEventListener('click', function () {
      if (calMonth === 0) { calMonth = 11; calYear -= 1; } else { calMonth -= 1; }
      renderModule();
    });
    document.getElementById('cal-next').addEventListener('click', function () {
      if (calMonth === 11) { calMonth = 0; calYear += 1; } else { calMonth += 1; }
      renderModule();
    });
    root.querySelectorAll('[data-cal-date]').forEach(function (btn) {
      btn.addEventListener('click', function () { selectedDate = btn.dataset.calDate; renderModule(); });
    });
  }

  function renderSettings(root) {
    root.innerHTML =
      '<div class="grid-2"><form id="profile-form" class="card"><h2 style="margin:0 0 14px;font-size:1rem">Student Profile</h2>' +
      '<div class="form-group"><label for="set-name">Student Name</label><input id="set-name" value="' + escHtml(state.profile.name) + '" required /></div>' +
      '<div class="form-group"><label for="set-univ">University</label><input id="set-univ" value="' + escHtml(state.profile.university) + '" required /></div>' +
      '<div class="form-group"><label for="set-course">Course</label><input id="set-course" value="' + escHtml(state.profile.course) + '" required /></div>' +
      '<div class="form-grid-2"><div class="form-group"><label for="set-year">Year</label><input id="set-year" value="' + escHtml(state.profile.year) + '" /></div>' +
      '<div class="form-group"><label for="set-branch">Branch</label><input id="set-branch" value="' + escHtml(state.profile.branch) + '" /></div></div>' +
      '<div class="form-grid-2"><div class="form-group"><label for="set-sem">Semester</label><input id="set-sem" value="' + escHtml(state.profile.semester) + '" /></div>' +
      '<div class="form-group"><label for="set-acad">Academic Year</label><input id="set-acad" value="' + escHtml(state.profile.academicYear) + '" /></div></div>' +
      '<div class="modal-footer"><button type="submit" class="btn btn-primary">Save Profile</button></div></form>' +
      '<div class="card" style="display:flex;flex-direction:column;gap:12px"><h2 style="margin:0;font-size:1rem">Theme &amp; Data</h2>' +
      '<button id="set-theme-btn" type="button" class="btn btn-outline">Toggle Theme (Current: ' + escHtml(state.theme) + ')</button>' +
      '<button id="reset-demo-btn" type="button" class="btn btn-outline">Reset Demo Data</button>' +
      '<button id="clear-data-btn" type="button" class="btn btn-danger">Clear All Attendance Data</button></div></div>';

    document.getElementById('profile-form').addEventListener('submit', function (e) {
      e.preventDefault();
      state.profile = {
        name: document.getElementById('set-name').value.trim() || DEFAULT_PROFILE.name,
        university: document.getElementById('set-univ').value.trim() || DEFAULT_PROFILE.university,
        course: document.getElementById('set-course').value.trim() || DEFAULT_PROFILE.course,
        year: document.getElementById('set-year').value.trim() || DEFAULT_PROFILE.year,
        branch: document.getElementById('set-branch').value.trim() || DEFAULT_PROFILE.branch,
        semester: document.getElementById('set-sem').value.trim() || DEFAULT_PROFILE.semester,
        academicYear: document.getElementById('set-acad').value.trim() || DEFAULT_PROFILE.academicYear,
      };
      saveState(state);
      renderAll();
    });

    document.getElementById('set-theme-btn').addEventListener('click', function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState(state);
      applyTheme();
      renderModule();
    });

    document.getElementById('reset-demo-btn').addEventListener('click', function () {
      askConfirm('Reset Demo Data?', 'Restore Sanchit demo subjects and sample attendance records?', function () {
        const theme = state.theme;
        state = createDemoState();
        state.theme = theme;
        saveState(state);
        renderAll();
      });
    });

    document.getElementById('clear-data-btn').addEventListener('click', function () {
      askConfirm('Clear All Attendance Data?', 'Delete all logged attendance entries while keeping subjects?', function () {
        state.records = [];
        saveState(state);
        renderAll();
      });
    });
  }

  function openSubjectModal(subject) {
    document.getElementById('subject-modal-heading').textContent = subject ? 'Edit Subject' : 'Add Subject';
    document.getElementById('sub-id').value = subject ? subject.id : '';
    document.getElementById('sub-name').value = subject ? subject.name : '';
    document.getElementById('sub-code').value = subject ? subject.code : '';
    document.getElementById('sub-faculty').value = subject ? subject.faculty : '';
    document.getElementById('sub-semester').value = subject ? subject.semester : state.profile.semester;
    document.getElementById('sub-total').value = subject ? String(subject.totalClasses) : '45';
    document.getElementById('subject-form-error').hidden = true;
    openModal('subject-modal');
  }

  function openDetailModal(subjectId) {
    const sub = state.subjects.find(function (s) { return s.id === subjectId; });
    if (!sub) return;
    const st = computeSubjectStats(sub, state.records);
    const recs = state.records.filter(function (r) { return r.subjectId === subjectId; });
    document.getElementById('detail-modal-heading').textContent = sub.code + ' — ' + sub.name;
    document.getElementById('detail-modal-body').innerHTML =
      '<p><strong>Faculty:</strong> ' + escHtml(sub.faculty) + ' · <strong>Percentage:</strong> <span class="mono">' +
      st.percentage.toFixed(1) + '%</span> (' + st.present + '/' + st.conducted + ')</p>' +
      recs.map(function (r) {
        return '<div style="padding:8px 0;border-bottom:1px solid var(--border)"><span class="mono">' + escHtml(r.date) +
          '</span> — ' + escHtml(r.topic) + ' (<span class="' + (r.status === 'Present' ? 'status-present' : 'status-absent') +
          '">' + escHtml(r.status) + '</span>)</div>';
      }).join('');
    openModal('detail-modal');
  }

  function openAttendanceModal(record) {
    document.getElementById('att-modal-heading').textContent = record ? 'Edit Attendance Record' : 'Log Class Attendance';
    document.getElementById('att-id').value = record ? record.id : '';
    const select = document.getElementById('att-subject');
    select.innerHTML = state.subjects.map(function (s) {
      return '<option value="' + escHtml(s.id) + '">' + escHtml(s.code + ' — ' + s.name) + '</option>';
    }).join('');
    if (record) {
      select.value = record.subjectId;
      document.getElementById('att-date').value = record.date;
      document.getElementById('att-topic').value = record.topic;
      document.getElementById('att-status').value = record.status;
      document.getElementById('att-teacher').value = record.teacher;
      document.getElementById('att-remarks').value = record.remarks || '';
    } else {
      const firstSub = state.subjects[0];
      document.getElementById('att-date').value = '2026-12-04';
      document.getElementById('att-topic').value = '';
      document.getElementById('att-status').value = 'Present';
      document.getElementById('att-teacher').value = firstSub ? firstSub.faculty : '';
      document.getElementById('att-remarks').value = '';
    }
    document.getElementById('att-form-error').hidden = true;
    openModal('attendance-modal');
  }

  function renderModule() {
    const root = document.getElementById('module-root');
    if (activeModule === 'dashboard') renderDashboard(root);
    else if (activeModule === 'subjects') renderSubjects(root);
    else if (activeModule === 'attendance') renderAttendance(root);
    else if (activeModule === 'calculator') renderCalculator(root);
    else if (activeModule === 'reports') renderReports(root);
    else if (activeModule === 'calendar') renderCalendar(root);
    else if (activeModule === 'settings') renderSettings(root);
  }

  function renderAll() {
    applyTheme();
    updateSidebarAndHeader();
    renderModule();
  }

  document.querySelectorAll('.nav-item').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeModule = btn.dataset.module;
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('mobile-backdrop').hidden = true;
      renderAll();
    });
  });

  document.getElementById('open-mobile-menu').addEventListener('click', function () {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('mobile-backdrop').hidden = false;
  });
  document.getElementById('close-mobile-menu').addEventListener('click', function () {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('mobile-backdrop').hidden = true;
  });
  document.getElementById('mobile-backdrop').addEventListener('click', function () {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('mobile-backdrop').hidden = true;
  });

  document.getElementById('theme-toggle-btn').addEventListener('click', function () {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState(state);
    renderAll();
  });

  document.getElementById('quick-log-btn').addEventListener('click', function () {
    openAttendanceModal(null);
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeModal(btn.dataset.closeModal);
    });
  });

  document.getElementById('confirm-cancel-btn').addEventListener('click', function () {
    confirmCallback = null;
    closeModal('confirm-modal');
  });

  document.getElementById('confirm-ok-btn').addEventListener('click', function () {
    const fn = confirmCallback;
    confirmCallback = null;
    closeModal('confirm-modal');
    if (fn) fn();
  });

  document.getElementById('subject-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const id = document.getElementById('sub-id').value;
    const name = document.getElementById('sub-name').value.trim();
    const code = document.getElementById('sub-code').value.trim().toUpperCase();
    const faculty = document.getElementById('sub-faculty').value.trim();
    const semester = document.getElementById('sub-semester').value.trim();
    const total = Number(document.getElementById('sub-total').value);
    const err = document.getElementById('subject-form-error');

    if (!name || !code || !faculty || !semester || !Number.isInteger(total) || total < 1) {
      err.textContent = 'Please complete all fields with a valid positive total class count.';
      err.hidden = false;
      return;
    }

    if (id) {
      state.subjects = state.subjects.map(function (s) {
        return s.id === id ? { id: id, name: name, code: code, faculty: faculty, semester: semester, totalClasses: total } : s;
      });
    } else {
      state.subjects.push({ id: 'sub-' + Date.now(), name: name, code: code, faculty: faculty, semester: semester, totalClasses: total });
    }
    saveState(state);
    closeModal('subject-modal');
    renderAll();
  });

  document.getElementById('attendance-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const id = document.getElementById('att-id').value;
    const subjectId = document.getElementById('att-subject').value;
    const date = document.getElementById('att-date').value;
    const topic = document.getElementById('att-topic').value.trim();
    const status = document.getElementById('att-status').value;
    const teacher = document.getElementById('att-teacher').value.trim();
    const remarks = document.getElementById('att-remarks').value.trim();
    const err = document.getElementById('att-form-error');

    if (!subjectId || !date || !topic || !teacher) {
      err.textContent = 'Subject, date, topic, and teacher name are required.';
      err.hidden = false;
      return;
    }

    const dup = state.records.some(function (r) {
      return r.subjectId === subjectId && r.date === date && (id ? r.id !== id : true);
    });
    if (dup) {
      err.textContent = 'Duplicate entry: attendance for this subject and date already exists.';
      err.hidden = false;
      return;
    }

    if (id) {
      state.records = state.records.map(function (r) {
        return r.id === id ? { id: id, subjectId: subjectId, date: date, topic: topic, status: status, teacher: teacher, remarks: remarks } : r;
      });
    } else {
      state.records.unshift({ id: 'att-' + Date.now(), subjectId: subjectId, date: date, topic: topic, status: status, teacher: teacher, remarks: remarks });
    }
    saveState(state);
    closeModal('attendance-modal');
    renderAll();
  });

  renderAll();
})();
