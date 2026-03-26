# EduAdmin Pro — College Management System
### HTML + CSS + Vanilla JS · No build tools required

---

## 📁 Project Structure

```
college-management/
│
├── index.html                  ← Entry point — open this in a browser
│
├── css/
│   ├── reset.css               ← CSS variables, box-sizing reset
│   ├── layout.css              ← Sidebar, topbar, main area, toast
│   ├── components.css          ← Buttons, cards, tables, badges, charts
│   ├── modules.css             ← Timetable grid, bar charts, mono text
│   └── modal.css               ← Modal overlay, form grid, field styles
│
├── js/
│   ├── data/
│   │   ├── students.js         ← StudentsData[]
│   │   ├── faculty.js          ← FacultyData[]
│   │   ├── courses.js          ← CoursesData[]
│   │   ├── attendance.js       ← AttendanceData[]
│   │   ├── exams.js            ← ExamsData[]
│   │   ├── fees.js             ← FeesData[]
│   │   └── library.js          ← LibraryData[]
│   │
│   ├── charts/
│   │   └── charts.js           ← Charts module (Chart.js wrappers)
│   │
│   ├── modules/
│   │   ├── dashboard.js        ← Dashboard section HTML + charts
│   │   ├── students.js         ← Students section HTML + table render
│   │   ├── faculty.js          ← Faculty section HTML + table render
│   │   ├── courses.js          ← Courses section HTML + table render
│   │   ├── timetable.js        ← Timetable grid builder
│   │   ├── attendance.js       ← Attendance log + charts
│   │   ├── exams.js            ← Exam schedule + result charts
│   │   ├── fees.js             ← Fees + defaulters + charts
│   │   └── library.js          ← Library log + charts
│   │
│   ├── modal.js                ← Modal system: open, edit, save, validate
│   ├── filter.js               ← Live search + filter for all tables
│   └── app.js                  ← Navigation, delete, init, global search
```

---

## 🚀 How to Run

1. **No installation needed.**
2. Open `index.html` directly in any modern browser (Chrome, Firefox, Edge, Safari).
3. Or serve with a local server for best results:
   ```bash
   # Python 3
   python -m http.server 8080

   # Node.js (npx)
   npx serve .

   # VS Code
   Install "Live Server" extension → right-click index.html → Open with Live Server
   ```

---

## 🧩 Modules Included

| Module            | Features                                                                 |
|-------------------|--------------------------------------------------------------------------|
| Dashboard         | KPI stats, admissions trend chart, dept doughnut, fee pie, activity log  |
| Students          | Directory, dept/year bar charts, search + filter, add/edit/delete        |
| Faculty           | Directory, dept bar + designation doughnut, search + filter, add/edit    |
| Courses           | Programs list, filter by duration, add/edit/delete                       |
| Timetable         | Weekly grid (Mon–Fri), color-coded subjects, faculty schedule table      |
| Attendance        | 8-week trend chart, dept bar chart, at-risk filter, mark attendance      |
| Exams             | Schedule table, grade distribution chart, pass/fail chart, results       |
| Fee Management    | Collection charts, fee structure, defaulters panel, payment log          |
| Library           | Checkout charts, issue log, return books, overdue tracking               |

---

## ✨ Key Features

- **Live search** — type in any module to instantly filter the table
- **Dropdown filters** — filter by department, status, designation, duration
- **Add records** — modal forms with required-field validation
- **Edit records** — click Edit on any row to pre-fill and update
- **Delete records** — with confirmation dialog
- **Charts** — Chart.js powered: line, bar, doughnut charts per module
- **Toast notifications** — bottom-right feedback for all actions
- **Global search** — topbar search navigates to matching student/faculty

---

## 🛠 Technologies

| Technology  | Purpose                        |
|-------------|--------------------------------|
| HTML5       | Structure & semantic markup    |
| CSS3        | Variables, grid, flexbox, animations |
| Vanilla JS  | All interactivity, no framework |
| Chart.js 4  | All data visualizations        |
| DM Sans     | UI typography (Google Fonts)   |
| DM Mono     | Codes & IDs (Google Fonts)     |

---

## 📦 Adding Real Data

Each data file in `js/data/` exports a plain JS array (e.g. `StudentsData`).
Replace the sample records with your real data in the same object format.

**Example — add a student:**
```js
// js/data/students.js
const StudentsData = [
  {
    id: 101,
    name: 'Your Student Name',
    ini: 'YS',          // 2-letter initials for avatar
    bg: '#e8f0fb',      // avatar background colour
    tc: '#1a56a0',      // avatar text colour
    roll: 'CS2026001',
    email: 'student@college.in',
    dept: 'Computer Science',
    year: '1st Year',
    cgpa: 8.5,
    att: 90,            // attendance percentage
    fee: 'Paid',        // 'Paid' | 'Partial' | 'Overdue'
    status: 'Active',   // 'Active' | 'Low Attendance' | 'Fee Default'
  },
  // ... more records
];
```

---

*Built with HTML + CSS + Vanilla JS — no npm, no bundler, no framework.*
