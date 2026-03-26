/* ===================== js/modules/exams.js ===================== */
const ExamsModule = (() => {

    function render() {
        const el = document.getElementById('sec-exams');
        el.innerHTML = `
      <div class="stat-grid">
        <div class="stat-card"><div class="stat-icon" style="background:#fff3e0">📅</div><div class="stat-label">Upcoming Exams</div><div class="stat-value" id="exam-up">—</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#ddeeff">⏳</div><div class="stat-label">Results Pending</div><div class="stat-value" style="color:var(--amber)" id="exam-pend">—</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#e8f5e9">✅</div><div class="stat-label">Pass Rate (Last Sem)</div><div class="stat-value stat-up">94%</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#ede7f6">🏆</div><div class="stat-label">Distinctions</div><div class="stat-value">387</div><div class="stat-sub">Scored 75%+</div></div>
      </div>

      <div class="two-col">
        <div class="card">
          <div class="card-header"><div class="card-title">Grade Distribution — Last Semester</div></div>
          <div class="chart-wrap"><canvas id="chart-grades"></canvas></div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Pass vs Fail — By Department</div></div>
          <div class="chart-wrap"><canvas id="chart-passfail"></canvas></div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">Exam Schedule</div>
          <button class="btn btn-primary btn-sm" onclick="App.openModal('exam')">+ Schedule Exam</button>
        </div>
        <div class="filter-bar">
          <input type="text" placeholder="Search subject, dept, type..." id="exam-search" oninput="Filter.run('exams')"/>
          <select id="exam-status" onchange="Filter.run('exams')">
            <option value="">All Status</option>
            <option>Upcoming</option><option>Results Pending</option><option>Published</option>
          </select>
          <span class="filter-count" id="exam-count"></span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Type</th><th>Subject</th><th>Dept</th><th>Date</th><th>Time</th><th>Hall</th><th>Invigilator</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody id="exam-tbody"></tbody>
          </table>
          <div class="no-results" id="exam-nores">No exams found.</div>
        </div>
      </div>

      <div class="two-col">
        <div class="card">
          <div class="card-header">
            <div><div class="card-title">Results — Discrete Mathematics</div><div class="card-subtitle">CS End Semester · Feb 25, 2026</div></div>
            <span class="badge badge-green">Published</span>
          </div>
          <div class="info-row"><span class="info-label">Subject Code</span><span class="info-value">MA401</span></div>
          <div class="info-row"><span class="info-label">Total Students</span><span class="info-value">120</span></div>
          <div class="info-row"><span class="info-label">Pass Rate</span><span class="info-value" style="color:var(--green)">94.2%</span></div>
          <div class="info-row"><span class="info-label">Average Score</span><span class="info-value">72.4 / 100</span></div>
          <div class="info-row"><span class="info-label">Highest Score</span><span class="info-value">96 — Priya Hegde</span></div>
          <div class="info-row"><span class="info-label">Lowest Pass</span><span class="info-value">40 — Rohit Moger</span></div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Top Scorers</div></div>
          <table>
            <thead><tr><th>Student</th><th>Roll No</th><th>Marks</th><th>Grade</th><th>Result</th></tr></thead>
            <tbody>
              <tr><td>Priya Hegde</td>   <td>BCA2022078</td><td>96</td><td>O</td>  <td><span class="badge badge-green">Pass</span></td></tr>
              <tr><td>Ananya Naik</td> <td>Bsc2024001</td><td>87</td><td>A+</td> <td><span class="badge badge-green">Pass</span></td></tr>
              <tr><td>Siddharth Gonda</td> <td>MCA2023033</td><td>76</td><td>A</td>  <td><span class="badge badge-green">Pass</span></td></tr>
              <tr><td>Kiran Bhat</td>    <td>BCA2024019</td><td>62</td><td>B</td>  <td><span class="badge badge-green">Pass</span></td></tr>
              <tr><td>Rohit Moger</td>   <td>Msc2024042</td><td>35</td><td>F</td>  <td><span class="badge badge-red">Fail</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
        renderTable();
        setTimeout(() => Charts.renderExams(), 60);
    }

    function renderTable() {
        const tbody = document.getElementById('exam-tbody');
        if (!tbody) return;
        tbody.innerHTML = ExamsData.map(e => {
            const sb = e.status === 'Upcoming' ? 'badge-amber' :
                e.status === 'Results Pending' ? 'badge-blue' :
                'badge-green';
            return `
        <tr data-search="${e.subj.toLowerCase()} ${e.dept.toLowerCase()} ${e.type.toLowerCase()}"
            data-status="${e.status}">
          <td>${e.type}</td>
          <td><strong>${e.subj}</strong></td>
          <td>${e.dept}</td>
          <td>${e.date}</td>
          <td>${e.time}</td>
          <td>${e.hall}</td>
          <td>${e.inv}</td>
          <td><span class="badge ${sb}">${e.status}</span></td>
          <td>
            <div class="action-btns">
              <button class="btn btn-sm" onclick="App.editRecord('exam',${e.id})">Edit</button>
              <button class="btn btn-sm btn-danger" onclick="App.deleteRecord('exams',${e.id})">Del</button>
            </div>
          </td>
        </tr>`;
        }).join('');

        const up = document.getElementById('exam-up');
        const pend = document.getElementById('exam-pend');
        if (up) up.textContent = ExamsData.filter(e => e.status === 'Upcoming').length;
        if (pend) pend.textContent = ExamsData.filter(e => e.status === 'Results Pending').length;
        Filter.run('exams');
    }

    return { render, renderTable };
})();