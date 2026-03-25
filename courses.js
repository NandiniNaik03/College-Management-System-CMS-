/* ===================== js/modules/courses.js ===================== */
const CoursesModule = (() => {

  function render() {
    const el = document.getElementById('sec-courses');
    el.innerHTML = `
      <div class="stat-grid">
        <div class="stat-card"><div class="stat-icon" style="background:#ddeeff">🏫</div><div class="stat-label">Programs</div><div class="stat-value" id="crs-total">—</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#e8f5e9">📚</div><div class="stat-label">Total Subjects</div><div class="stat-value">64</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#ede7f6">🏢</div><div class="stat-label">Departments</div><div class="stat-value">7</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#fff3e0">🔖</div><div class="stat-label">Electives</div><div class="stat-value">18</div></div>
      </div>
      <div class="card">
        <div class="card-header">
          <div class="card-title">Programs Offered</div>
          <button class="btn btn-primary btn-sm" onclick="App.openModal('course')">+ Add Program</button>
        </div>
        <div class="filter-bar">
          <input type="text" placeholder="Search programs..." id="crs-search" oninput="Filter.run('courses')"/>
          <select id="crs-dur" onchange="Filter.run('courses')">
            <option value="">All Durations</option>
            <option>2 Years</option><option>3 Years</option><option>4 Years</option>
          </select>
          <span class="filter-count" id="crs-count"></span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Program</th><th>Code</th><th>Duration</th><th>Subjects</th><th>Students</th><th>Head</th><th>Seats</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody id="crs-tbody"></tbody>
          </table>
          <div class="no-results" id="crs-nores">No programs found.</div>
        </div>
      </div>
    `;
    renderTable();
  }

  function renderTable() {
    const tbody = document.getElementById('crs-tbody');
    if (!tbody) return;
    tbody.innerHTML = CoursesData.map(c => `
      <tr data-search="${c.name.toLowerCase()} ${c.code.toLowerCase()}" data-dur="${c.dur}">
        <td><strong>${c.name}</strong></td>
        <td><span class="mono">${c.code}</span></td>
        <td>${c.dur}</td><td>${c.subj}</td>
        <td>${c.stu.toLocaleString()}</td><td>${c.head}</td><td>${c.seats}</td>
        <td><span class="badge badge-green">${c.status}</span></td>
        <td>
          <div class="action-btns">
            <button class="btn btn-sm" onclick="App.editRecord('course',${c.id})">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="App.deleteRecord('courses',${c.id})">Del</button>
          </div>
        </td>
      </tr>`).join('');
    const el = document.getElementById('crs-total');
    if (el) el.textContent = CoursesData.length;
    Filter.run('courses');
  }

  return { render, renderTable };
})();
