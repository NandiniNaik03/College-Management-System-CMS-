/* ===================== js/modules/faculty.js ===================== */
const FacultyModule = (() => {

  function render() {
    const el = document.getElementById('sec-faculty');
    el.innerHTML = `
      <div class="stat-grid">
        <div class="stat-card"><div class="stat-icon" style="background:#ddeeff">👨‍🏫</div><div class="stat-label">Total Faculty</div><div class="stat-value" id="fac-total">—</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#ede7f6">🎖️</div><div class="stat-label">Professors</div><div class="stat-value" id="fac-prof">—</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#e8f5e9">📋</div><div class="stat-label">Assoc. Professors</div><div class="stat-value" id="fac-assoc">—</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#fff3e0">📌</div><div class="stat-label">Asst. Professors</div><div class="stat-value" id="fac-asst">—</div></div>
      </div>

      <div class="two-col" style="margin-bottom:18px">
        <div class="card" style="margin-bottom:0"><div class="card-header"><div class="card-title">Faculty by Department</div></div><div class="chart-wrap"><canvas id="chart-fac-dept"></canvas></div></div>
        <div class="card" style="margin-bottom:0"><div class="card-header"><div class="card-title">Designation Split</div></div><div class="chart-wrap"><canvas id="chart-fac-desig"></canvas></div></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">Faculty Directory</div>
          <button class="btn btn-primary btn-sm" onclick="App.openModal('faculty')">+ Add Faculty</button>
        </div>
        <div class="filter-bar">
          <input type="text" placeholder="Search name, ID, dept..." id="fac-search" oninput="Filter.run('faculty')"/>
          <select id="fac-dept" onchange="Filter.run('faculty')">
            <option value="">All Departments</option>
            <option>Computer Science</option><option>Mechanical</option>
            <option>Electronics</option><option>Civil</option><option>MBA</option><option>Mathematics</option>
          </select>
          <select id="fac-desig" onchange="Filter.run('faculty')">
            <option value="">All Designations</option>
            <option>Professor</option><option>Assoc. Professor</option><option>Asst. Professor</option>
          </select>
          <span class="filter-count" id="fac-count"></span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Faculty</th><th>ID</th><th>Designation</th><th>Department</th><th>Subjects</th><th>Exp</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody id="fac-tbody"></tbody>
          </table>
          <div class="no-results" id="fac-nores">No faculty found.</div>
        </div>
      </div>
    `;
    renderTable();
    setTimeout(() => Charts.renderFaculty(FacultyData), 60);
  }

  function renderTable() {
    const tbody = document.getElementById('fac-tbody');
    if (!tbody) return;
    tbody.innerHTML = FacultyData.map(f => {
      const sb = f.status === 'Active' ? 'badge-green' : 'badge-amber';
      return `
        <tr data-search="${f.name.toLowerCase()} ${f.empid.toLowerCase()} ${f.dept.toLowerCase()}"
            data-dept="${f.dept}" data-desig="${f.desig}">
          <td><div class="person-cell">
            <div class="avatar" style="background:${f.bg};color:${f.tc}">${f.ini}</div>
            <div><div class="person-name">${f.name}</div><div class="person-sub">${f.qual}</div></div>
          </div></td>
          <td><span class="mono">${f.empid}</span></td>
          <td>${f.desig}</td>
          <td>${f.dept}</td>
          <td>${f.subj}</td>
          <td>${f.exp} yrs</td>
          <td><span class="badge ${sb}">${f.status}</span></td>
          <td>
            <div class="action-btns">
              <button class="btn btn-sm" onclick="App.editRecord('faculty',${f.id})">Edit</button>
              <button class="btn btn-sm btn-danger" onclick="App.deleteRecord('faculty',${f.id})">Del</button>
            </div>
          </td>
        </tr>`;
    }).join('');
    updateStats();
    Filter.run('faculty');
  }

  function updateStats() {
    const el = id => document.getElementById(id);
    if (!el('fac-total')) return;
    el('fac-total').textContent = FacultyData.length;
    el('fac-prof').textContent  = FacultyData.filter(f => f.desig === 'Professor').length;
    el('fac-assoc').textContent = FacultyData.filter(f => f.desig === 'Assoc. Professor').length;
    el('fac-asst').textContent  = FacultyData.filter(f => f.desig === 'Asst. Professor').length;
  }

  return { render, renderTable, updateStats };
})();
