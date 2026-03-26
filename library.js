/* ===================== js/modules/library.js ===================== */
const LibraryModule = (() => {

  function render() {
    const el = document.getElementById('sec-library');
    el.innerHTML = `
      <div class="stat-grid">
        <div class="stat-card"><div class="stat-icon" style="background:#ddeeff">📚</div><div class="stat-label">Total Books</div><div class="stat-value">24,680</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#e8f5e9">📤</div><div class="stat-label">Issued Today</div><div class="stat-value" style="color:var(--accent)" id="lib-issued">—</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#ffebee">⏰</div><div class="stat-label">Overdue</div><div class="stat-value stat-down" id="lib-overdue">—</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#e8f5e9">🆕</div><div class="stat-label">New Arrivals</div><div class="stat-value stat-up">67</div><div class="stat-sub">This month</div></div>
      </div>

      <div class="two-col">
        <div class="card">
          <div class="card-header"><div class="card-title">Checkouts by Department</div></div>
          <div class="chart-wrap"><canvas id="chart-lib-dept"></canvas></div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Issue Status Breakdown</div></div>
          <div class="chart-wrap-sm"><canvas id="chart-lib-status"></canvas></div>
          <div class="chart-legend" style="justify-content:center;margin-top:12px">
            <div class="legend-item"><div class="legend-dot" style="background:#2e7d32"></div>Issued</div>
            <div class="legend-item"><div class="legend-dot" style="background:#c62828"></div>Overdue</div>
            <div class="legend-item"><div class="legend-dot" style="background:#1a56a0"></div>Returned</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div><div class="card-title">Book Issue Log</div><div class="card-subtitle">All issued books — current month</div></div>
          <button class="btn btn-primary btn-sm" onclick="App.openModal('book')">+ Issue Book</button>
        </div>
        <div class="filter-bar">
          <input type="text" placeholder="Search title, student, roll no..." id="lib-search" oninput="Filter.run('library')"/>
          <select id="lib-status" onchange="Filter.run('library')">
            <option value="">All Status</option>
            <option>Issued</option><option>Overdue</option><option>Returned</option>
          </select>
          <span class="filter-count" id="lib-count"></span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Book Title</th><th>Author</th><th>Issued To</th><th>Roll No</th><th>Issue Date</th><th>Due Date</th><th>Fine</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody id="lib-tbody"></tbody>
          </table>
          <div class="no-results" id="lib-nores">No records found.</div>
        </div>
      </div>
    `;
    renderTable();
    setTimeout(() => Charts.renderLibrary(LibraryData), 60);
  }

  function renderTable() {
    const tbody = document.getElementById('lib-tbody');
    if (!tbody) return;
    tbody.innerHTML = LibraryData.map(b => {
      const sb = b.status === 'Issued'   ? 'badge-green'
               : b.status === 'Overdue'  ? 'badge-red'
               : 'badge-teal';
      return `
        <tr data-search="${b.title.toLowerCase()} ${b.student.toLowerCase()} ${b.roll.toLowerCase()}"
            data-status="${b.status}">
          <td><strong>${b.title}</strong></td>
          <td>${b.author}</td>
          <td>${b.student}</td>
          <td><span class="mono">${b.roll}</span></td>
          <td>${b.issue}</td>
          <td>${b.due}</td>
          <td>${b.fine}</td>
          <td><span class="badge ${sb}">${b.status}</span></td>
          <td>
            <div class="action-btns">
              <button class="btn btn-sm btn-success" onclick="App.returnBook(${b.id})">Return</button>
              <button class="btn btn-sm btn-danger"  onclick="App.deleteRecord('library',${b.id})">Del</button>
            </div>
          </td>
        </tr>`;
    }).join('');

    const li = document.getElementById('lib-issued');
    const lo = document.getElementById('lib-overdue');
    if (li) li.textContent = LibraryData.filter(b => b.status === 'Issued').length;
    if (lo) lo.textContent = LibraryData.filter(b => b.status === 'Overdue').length;
    Filter.run('library');
    Charts.renderLibrary(LibraryData);
  }

  return { render, renderTable };
})();
