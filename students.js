/* ===================== js/modules/students.js ===================== */
const StudentsModule = (() => {

  function render() {
    const el = document.getElementById('sec-students');
    el.innerHTML = `
      <div class="stat-grid">
        <div class="stat-card"><div class="stat-icon" style="background:#ddeeff">🎓</div><div class="stat-label">Total Students</div><div class="stat-value" id="stu-total">—</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#e8f5e9">✅</div><div class="stat-label">Active</div><div class="stat-value stat-up" id="stu-active">—</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#fff3e0">⚠️</div><div class="stat-label">Low Attendance</div><div class="stat-value" style="color:var(--amber)" id="stu-lowatt">—</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#ffebee">💳</div><div class="stat-label">Fee Defaulters</div><div class="stat-value stat-down" id="stu-feedef">—</div></div>
      </div>

      <div class="two-col" style="margin-bottom:18px">
        <div class="card" style="margin-bottom:0"><div class="card-header"><div class="card-title">By Department</div></div><div class="chart-wrap"><canvas id="chart-stu-dept"></canvas></div></div>
        <div class="card" style="margin-bottom:0"><div class="card-header"><div class="card-title">Year-wise Distribution</div></div><div class="chart-wrap"><canvas id="chart-stu-year"></canvas></div></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div><div class="card-title">Student Directory</div><div class="card-subtitle" id="stu-subtitle"></div></div>
          <button class="btn btn-primary btn-sm" onclick="App.openModal('student')">+ Enroll Student</button>
        </div>
        <div class="filter-bar">
          <input type="text" placeholder="Search name, roll no, email..." id="stu-search" oninput="Filter.run('students')"/>
          <select id="stu-dept" onchange="Filter.run('students')">
            <option value="">All Departments</option>
            <option>Computer Science</option><option>Mechanical</option>
            <option>Electronics</option><option>Civil</option><option>MBA</option>
          </select>
          <select id="stu-status" onchange="Filter.run('students')">
            <option value="">All Status</option>
            <option>Active</option><option>Low Attendance</option><option>Fee Default</option>
          </select>
          <span class="filter-count" id="stu-count"></span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Student</th><th>Roll No</th><th>Dept</th><th>Year</th><th>CGPA</th><th>Attendance</th><th>Fee</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody id="stu-tbody"></tbody>
          </table>
          <div class="no-results" id="stu-nores">No students found matching your filters.</div>
        </div>
      </div>
    `;
    renderTable();
    setTimeout(() => Charts.renderStudents(StudentsData), 60);
  }

  function renderTable() {
    const tbody = document.getElementById('stu-tbody');
    if (!tbody) return;
    tbody.innerHTML = StudentsData.map(s => {
      const ac = s.att >= 80 ? 'var(--green)' : s.att >= 75 ? 'var(--amber)' : 'var(--red)';
      const fb = s.fee === 'Paid' ? 'badge-green' : s.fee === 'Partial' ? 'badge-amber' : 'badge-red';
      const sb = s.status === 'Active' ? 'badge-green' : s.status === 'Low Attendance' ? 'badge-amber' : 'badge-red';
      return `
        <tr data-search="${s.name.toLowerCase()} ${s.roll.toLowerCase()} ${s.email.toLowerCase()}"
            data-dept="${s.dept}" data-status="${s.status}">
          <td><div class="person-cell">
            <div class="avatar" style="background:${s.bg};color:${s.tc}">${s.ini}</div>
            <div><div class="person-name">${s.name}</div><div class="person-sub">${s.email}</div></div>
          </div></td>
          <td>${s.roll}</td>
          <td>${s.dept}</td>
          <td>${s.year}</td>
          <td>${s.cgpa}</td>
          <td>
            <div style="display:flex;align-items:center;gap:8px">
              <div class="progress" style="width:60px">
                <div class="progress-fill" style="width:${s.att}%;background:${ac}"></div>
              </div>
              <span style="color:${ac};font-weight:500">${s.att}%</span>
            </div>
          </td>
          <td><span class="badge ${fb}">${s.fee}</span></td>
          <td><span class="badge ${sb}">${s.status}</span></td>
          <td>
            <div class="action-btns">
              <button class="btn btn-sm" onclick="App.editRecord('student',${s.id})">Edit</button>
              <button class="btn btn-sm btn-danger" onclick="App.deleteRecord('students',${s.id})">Del</button>
            </div>
          </td>
        </tr>`;
    }).join('');
    updateStats();
    Filter.run('students');
  }

  function updateStats() {
    const el = id => document.getElementById(id);
    if (!el('stu-total')) return;
    el('stu-total').textContent  = StudentsData.length;
    el('stu-active').textContent = StudentsData.filter(s => s.status === 'Active').length;
    el('stu-lowatt').textContent = StudentsData.filter(s => s.att < 75).length;
    el('stu-feedef').textContent = StudentsData.filter(s => s.fee === 'Overdue').length;
  }

  return { render, renderTable, updateStats };
})();
