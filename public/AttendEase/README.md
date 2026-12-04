# AttendEase – Smart Student Attendance Management System (Static Edition)

This standalone folder contains the zero-dependency HTML5, CSS3, and ES6 JavaScript build of **AttendEase** for direct browser execution (`index.html`), prepared for **Sanchit** (REVA University, B.Tech CSE AI & ML, Second Year).

## Folder Structure

```text
AttendEase/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Quick Start

1. Open `index.html` directly in Chrome, Firefox, Edge, or Safari.
2. All 7 modules (Dashboard, Subjects CRUD, Attendance CRUD, 75% Calculator, Reports + CSV Export, Calendar, Settings) run offline with automatic `localStorage` persistence.

## Attendance Formula

- `Attendance Percentage = (Present Classes / Total Conducted Classes) × 100`
- `Classes Needed for 75% = max(0, 3 × Total - 4 × Present)`

## Author

- **Sanchit** — REVA University, B.Tech CSE (AI & ML), Second Year
- License: MIT
