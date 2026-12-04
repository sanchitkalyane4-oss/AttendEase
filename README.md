# AttendEase – Smart Student Attendance Management System

AttendEase is a modern, responsive Student Attendance Management web application built for tracking subject-wise classroom attendance, monitoring university attendance shortages, calculating recovery targets, and generating exportable attendance reports. Designed with the structure of a university LMS attendance portal and the visual clarity of a modern SaaS dashboard, it persists all data locally in browser Local Storage with zero backend dependencies.

---

## Project Objectives

1. Provide students with a single workspace to maintain subject-wise attendance logs and classroom topic histories.
2. Eliminate manual percentage tracking by dynamically computing overall and per-subject attendance percentages from real logged records.
3. Highlight attendance shortages below the 75% university eligibility threshold and calculate exact recovery requirements.
4. Support daily, weekly, monthly, and subject-wise reporting with search, date-range filtering, sorting, and CSV export.
5. Deliver a responsive, accessible interface supporting both light and dark themes across desktop, tablet, and mobile viewports.

---

## Technologies Used

- **Next.js 15 (App Router)** & **React 19** with **TypeScript**
- **Tailwind CSS v4** (custom dual-theme light & dark mode support)
- **Lucide React** icons & **Motion** route/module transitions
- **Browser Local Storage** (`attendease_reva_state_v1`) for persistent offline-first state
- **Standalone Static Edition** (`public/AttendEase/`): pure **HTML5**, **CSS3**, and **Vanilla ES6 JavaScript** openable directly in any browser

---

## Features

- **Dashboard**: Real-time totals for subjects, conducted classes, attended classes, missed classes, overall percentage, low-attendance warnings, subject progress meters with a 75% reference marker, monthly overview bar chart, and recent attendance logs.
- **Subject Management (CRUD)**: Create, inspect, edit, search, and safely delete subjects with automatic cascade cleanup of linked attendance records.
- **Attendance Management (CRUD)**: Log, filter, search, sort, edit, and delete class attendance entries with strict duplicate prevention (same subject + same date).
- **Attendance Calculator & 75% Recovery Planner**: Displays exact percentages, Good (`>= 85%`), Satisfactory (`75%–84.9%`), and Low Attendance Warning (`< 75%`) standings, calculates minimum consecutive classes required to reach 75%, and includes an interactive What-If Attendance Planner.
- **Attendance Reports**: Switch between Daily, Weekly (ISO week), Monthly, and Subject-wise summaries with date-range filters, search, sorting, and one-click CSV export.
- **Interactive Calendar**: Monthly grid navigation with Present/Absent counts per date and a date-inspection detail panel with quick logging.
- **Settings**: Editable student academic profile, Light/Dark theme toggle, Reset Demo Data, and Clear All Attendance Data with confirmation dialogs.

---

## CRUD Implementation

| Entity | Create | Read | Update | Delete |
| :--- | :--- | :--- | :--- | :--- |
| **Subjects** | Add Subject modal with validation (name, code, faculty, semester, total planned classes) | Searchable subject grid + individual Subject Detail modal with class history | Edit Subject modal updating metadata immediately | Confirmation dialog safely deletes subject and cascades to linked attendance records |
| **Attendance** | Log Attendance modal with duplicate check (blocks duplicate subject + date) | Filterable, searchable, sortable table + Dashboard recent list + Calendar view | Edit date, topic, status (`Present` / `Absent`), teacher, and remarks | Confirmation dialog deletes record and recalculates all metrics |

---

## Attendance Calculation Formula

$$\text{Attendance Percentage} = \left( \frac{\text{Present Classes}}{\text{Total Conducted Classes}} \right) \times 100$$

### Minimum Consecutive Classes to Reach 75%

Given $P$ present classes and $T$ total conducted classes where $\frac{P}{T} < 0.75$, AttendEase solves $\frac{P + x}{T + x} \ge \frac{3}{4}$:

$$x = \max(0,\; 3T - 4P)$$

### Standing Thresholds

- **85.0% and above**: Good
- **75.0% to 84.9%**: Satisfactory
- **Below 75.0%**: Low Attendance Warning

---

## Project Folder Structure

```text
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AttendEaseApp.tsx
│   ├── AttendanceView.tsx
│   ├── CalculatorView.tsx
│   ├── CalendarView.tsx
│   ├── DashboardView.tsx
│   ├── HeaderBar.tsx
│   ├── Modals.tsx
│   ├── ReportsView.tsx
│   ├── SettingsView.tsx
│   ├── Sidebar.tsx
│   ├── StatusText.tsx
│   └── SubjectsView.tsx
├── lib/
│   ├── attendance.ts
│   ├── attendance.test.ts
│   └── storage.ts
├── public/
│   └── AttendEase/
│       ├── index.html
│       ├── style.css
│       ├── script.js
│       └── README.md
└── README.md
```

---

## Installation Instructions

```bash
# 1. Clone the repository
git clone <your-repository-url>
cd attendease

# 2. Install dependencies
npm install
```

---

## Execution Instructions

### Option A: Run the Next.js Application

```bash
# Start development server on http://localhost:3000
npm run dev

# Run pure-logic unit tests
npx --yes tsx --test lib/attendance.test.ts

# Build for production
npm run build
npm start
```

### Option B: Open the Standalone Static Edition

Open `public/AttendEase/index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari) — no server or build step required.

---

## Screenshots

- **Dashboard Overview**: KPI summary cards, low-attendance alert banner, subject-wise progress bars, monthly overview chart, and recent attendance table.
- **Subject & Attendance Management**: Responsive subject cards, detail modal, searchable attendance table, and validation modals.
- **Calculator, Reports & Calendar**: 75% recovery table, What-If simulator, CSV report generator, and interactive monthly calendar grid.

---

## Author

- **Name**: Sanchit
- **University**: REVA University
- **Program**: B.Tech Computer Science Engineering (AI & ML)
- **Year**: Second Year

---

## License

This project is licensed under the MIT License for academic demonstration and portfolio use.
