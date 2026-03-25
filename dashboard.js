/* ===================== js/modules/dashboard.js ===================== */
const DashboardModule = (() => {

    function render() {
        const el = document.getElementById('sec-dashboard');
        el.innerHTML = `
      <div class="alert alert-info">📅 &nbsp;<strong id="today-date"></strong> &nbsp;|&nbsp; Semester 2, AY 2025–26 &nbsp;|&nbsp; 3 exams this week</div>

      <div class="stat-grid">
        <div class="stat-card"><div class="stat-icon" style="background:#ddeeff">🎓</div><div class="stat-label">Total Students</div><div class="stat-value">2,847</div><div class="stat-sub stat-up">↑ 124 this semester</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#e8f5e9">👨‍🏫</div><div class="stat-label">Faculty Members</div><div class="stat-value">186</div><div class="stat-sub stat-up">↑ 8 new joins</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#ede7f6">📚</div><div class="stat-label">Active Courses</div><div class="stat-value">64</div><div class="stat-sub">7 departments</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#fff3e0">💰</div><div class="stat-label">Fee Collected</div><div class="stat-value">₹84L</div><div class="stat-sub stat-down">↓ ₹12L pending</div></div>
      </div>

      <div class="two-col">
        <div class="card">
          <div class="card-header"><div><div class="card-title">Monthly Admissions 2025–26</div><div class="card-subtitle">New enrollments per month</div></div></div>
          <div class="chart-wrap"><canvas id="chart-admissions"></canvas></div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Department Enrollment</div></div>
          <div class="chart-wrap"><canvas id="chart-dept"></canvas></div>
        </div>
      </div>

      <div class="two-col">
        <div class="card">
          <div class="card-header"><div class="card-title">Today's Highlights</div></div>
          <div class="info-row"><div class="info-label">✅ Avg Attendance</div><div><strong>87.4%</strong> — 2,484 present</div></div>
          <div class="info-row"><div class="info-label">📝 Upcoming Exams</div><div><strong>3 exams</strong> in next 7 days</div></div>
          <div class="info-row"><div class="info-label">📖 Library Checkouts</div><div><strong>42 books</strong> today · 18 overdue</div></div>
          <div class="info-row"><div class="info-label">💰 Fee Due Alerts</div><div><strong>134 students</strong> past due</div></div>
          <div class="info-row"><div class="info-label">👨‍🏫 Faculty on Leave</div><div><strong>4 faculty</strong> absent today</div></div>
          <div class="info-row"><div class="info-label">🎓 New Admissions</div><div><strong>6 students</strong> enrolled today</div></div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Fee Collection — This Semester</div></div>
          <div class="chart-wrap-sm"><canvas id="chart-fee-dash"></canvas></div>
          <div class="chart-legend" style="justify-content:center;margin-top:14px">
            <div class="legend-item"><div class="legend-dot" style="background:#2e7d32"></div>Collected ₹84L</div>
            <div class="legend-item"><div class="legend-dot" style="background:#c62828"></div>Pending ₹12L</div>
            <div class="legend-item"><div class="legend-dot" style="background:#1a56a0"></div>Scholarship ₹8.4L</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div class="card-title">Recent Activity</div><span class="badge badge-blue">Live</span></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Person</th><th>Action</th><th>Department</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>${_recentRows()}</tbody>
          </table>
        </div>
      </div>
    `;

        document.getElementById('today-date').textContent =
            new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

        setTimeout(() => Charts.renderDashboard(), 60);
    }

    function _recentRows() {
        const rows = [
            { ini: 'AN', bg: '#e8f0fb', tc: '#1a56a0', name: 'Ananya Naik', roll: 'Bsc2024001', action: 'New Enrollment', dept: 'Bsc', date: 'Mar 16 · 10:22 AM', badge: 'badge-green', label: 'Active' },
            { ini: 'RN', bg: '#e0f2f1', tc: '#00695c', name: 'Rahul Naik', roll: 'Bcom2023045', action: 'Fee Payment', dept: 'Bcom', date: 'Mar 15 · 3:14 PM', badge: 'badge-green', label: 'Paid' },
            { ini: 'PH', bg: '#ede7f6', tc: '#4527a0', name: 'Priya Hegde', roll: 'BCA2022078', action: 'Result Published', dept: 'BCA', date: 'Mar 14 · 11:00 AM', badge: 'badge-blue', label: 'Published' },
            { ini: 'VN', bg: '#fff3e0', tc: '#e65100', name: 'Vikram Naik', roll: 'MCA2025012', action: 'Leave Request', dept: 'MCA', date: 'Mar 14 · 9:45 AM', badge: 'badge-amber', label: 'Pending' },
            { ini: 'DG', bg: '#fce4ec', tc: '#c2185b', name: 'Deepa Moger', roll: 'Mcom2024019', action: 'Fee Default Alert', dept: 'Mcom', date: 'Mar 13 · 2:30 PM', badge: 'badge-red', label: 'Overdue' },
        ];
        return rows.map(r => `
      <tr>
        <td><div class="person-cell">
          <div class="avatar" style="background:${r.bg};color:${r.tc}">${r.ini}</div>
          <div><div class="person-name">${r.name}</div><div class="person-sub">${r.roll}</div></div>
        </div></td>
        <td>${r.action}</td>
        <td>${r.dept}</td>
        <td>${r.date}</td>
        <td><span class="badge ${r.badge}">${r.label}</span></td>
      </tr>
    `).join('');
    }

    return { render };
})();