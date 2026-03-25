/* ===================== js/modules/attendance.js ===================== */
const AttendanceModule = (() => {

  function render() {
    const el = document.getElementById('sec-attendance');
    el.innerHTML = `
      <div class="stat-grid">
        <div class="stat-card"><div class="stat-icon" style="background:#ddeeff">📊</div><div class="stat-label">Today's Average</div><div class="stat-value">87.4%</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#e8f5e9">✅</div><div class="stat-label">Present</div><div class="stat-value stat-up">2,484</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#ffebee">❌</div><div class="stat-label">Absent</div><div class="stat-value stat-down">363</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#fff3e0">⚠️</div><div class="stat-label">Below 75% (Risk)</div><div class="stat-value" style="color:var(--amber)" id="att-risk-count">—</div><div class="stat-sub">May be detained</div></div>
      </div>

      <div class="two-col">
        <div class="card">
          <div class="card-header"><div class="card-title">Attendance Trend — Last 8 Weeks</div></div>
          <div class="chart-wrap"><canvas id="chart-att-trend"></canvas></div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Department-wise Today</div></div>
          <div class="chart-wrap"><canvas id="chart-att-dept"></canvas></div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Attendance Log</div>
            <div class="card-subtitle">Cumulative records — current semester</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="App.openModal('attendance')">+ Mark Attendance</button>
        </div>
        <div class="filter-bar">
          <input type="text" placeholder="Search student name or roll no..." id="att-search" oninput="Filter.run('attendance')"/>
          <select id="att-dept" onchange="Filter.run('attendance')">
            <option value="">All Departments</option>
            <option>Computer Science</option><option>Mechanical</option>
            <option>Electronics</option><option>Civil</option><option>MBA</option>
          </select>
          <select id="att-risk" onchange="Filter.run('attendance')">
            <option value="">All Students</option>
            <option value="risk">At Risk (&lt;75%) only</option>
          </select>
          <span class="filter-count" id="att-count"></span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Student</th><th>Roll No</th><th>Department</th><th>Total Classes</th><th>Attended</th><th>Attendance %</th><th>Risk Status</th></tr>
            </thead>
            <tbody id="att-tbody"></tbody>
          </table>
          <div class="no-results" id="att-nores">No records found.</div>
        </div>
      </div>
    `;
    renderTable();
    setTimeout(() => Charts.renderAttendance(), 60);
  }

  function renderTable() {
    const tbody = document.getElementById('att-tbody');
    if (!tbody) return;

    let atRisk = 0;
    tbody.innerHTML = AttendanceData.map(a => {
      const pct  = Math.round((a.att / a.total) * 100);
      const risk = pct < 75;
      const col  = pct >= 80 ? 'var(--green)' : pct >= 75 ? 'var(--amber)' : 'var(--red)';
      if (risk) atRisk++;
      return `
        <tr data-search="${a.name.toLowerCase()} ${a.roll.toLowerCase()}"
            data-dept="${a.dept}"
            data-risk="${risk ? 'risk' : ''}">
          <td>${a.name}</td>
          <td><span class="mono">${a.roll}</span></td>
          <td>${a.dept}</td>
          <td>${a.total}</td>
          <td>${a.att}</td>
          <td>
            <div style="display:flex;align-items:center;gap:8px">
              <div class="progress" style="width:80px">
                <div class="progress-fill" style="width:${pct}%;background:${col}"></div>
              </div>
              <strong style="color:${col}">${pct}%</strong>
            </div>
          </td>
          <td>${risk
            ? '<span class="badge badge-red">At Risk</span>'
            : '<span class="badge badge-green">Safe</span>'}</td>
        </tr>`;
    }).join('');

    const rc = document.getElementById('att-risk-count');
    if (rc) rc.textContent = atRisk;
    Filter.run('attendance');
  }

  return { render, renderTable };
})();
