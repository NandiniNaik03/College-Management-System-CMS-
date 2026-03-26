/* ===================== js/modules/fees.js ===================== */
const FeesModule = (() => {

    function render() {
        const el = document.getElementById('sec-fees');
        el.innerHTML = `
      <div class="stat-grid">
        <div class="stat-card"><div class="stat-icon" style="background:#e8f5e9">💵</div><div class="stat-label">Total Collected</div><div class="stat-value stat-up">₹84L</div><div class="stat-sub">This semester</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#ffebee">⏰</div><div class="stat-label">Pending</div><div class="stat-value stat-down">₹12L</div><div class="stat-sub">134 defaulters</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#ddeeff">🎓</div><div class="stat-label">Scholarships</div><div class="stat-value" style="color:var(--accent)">₹8.4L</div><div class="stat-sub">42 students</div></div>
        <div class="stat-card"><div class="stat-icon" style="background:#fff3e0">📊</div><div class="stat-label">Collection Rate</div><div class="stat-value">87.5%</div></div>
      </div>

      <div class="two-col">
        <div class="card">
          <div class="card-header"><div class="card-title">Monthly Collection Trend</div></div>
          <div class="chart-wrap"><canvas id="chart-fee-trend"></canvas></div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Collection by Department</div></div>
          <div class="chart-wrap"><canvas id="chart-fee-dept"></canvas></div>
        </div>
      </div>

      <div class="two-col">
        <div class="card">
          <div class="card-header"><div class="card-title">Fee Structure </div></div>
          <div class="info-row"><span class="info-label">Tuition Fee</span><span class="info-value">₹85,000</span></div>
          <div class="info-row"><span class="info-label">Development Fee</span><span class="info-value">₹12,000</span></div>
          <div class="info-row"><span class="info-label">Lab Charges</span><span class="info-value">₹8,500</span></div>
          <div class="info-row"><span class="info-label">Library Fee</span><span class="info-value">₹3,000</span></div>
          <div class="info-row"><span class="info-label">Exam Fee</span><span class="info-value">₹2,500</span></div>
          <div class="info-row"><span class="info-label">Sports &amp; Activity</span><span class="info-value">₹2,000</span></div>
          <hr class="divider"/>
          <div class="info-row"><span style="font-weight:600">Total Per Semester</span><span class="info-value" style="color:var(--accent);font-size:15px">₹1,13,000</span></div>
          <div class="info-row"><span class="info-label">Annual Total</span><span class="info-value">₹2,26,000</span></div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">Top Defaulters</div><span class="badge badge-red">134 students</span></div>
          ${_defaulterRows()}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div><div class="card-title">Payment Transactions</div><div class="card-subtitle">Recent fee payments — current semester</div></div>
          <button class="btn btn-primary btn-sm" onclick="App.openModal('fee')">+ Record Payment</button>
        </div>
        <div class="filter-bar">
          <input type="text" placeholder="Search name, roll no, txn ID..." id="fee-search" oninput="Filter.run('fees')"/>
          <select id="fee-status" onchange="Filter.run('fees')">
            <option value="">All Status</option>
            <option>Confirmed</option><option>Partial</option><option>Overdue</option>
          </select>
          <span class="filter-count" id="fee-count"></span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Student</th><th>Roll No</th><th>Amount</th><th>Mode</th><th>Transaction ID</th><th>Date</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody id="fee-tbody"></tbody>
          </table>
          <div class="no-results" id="fee-nores">No transactions found.</div>
        </div>
      </div>
    `;
        renderTable();
        setTimeout(() => Charts.renderFees(), 60);
    }

    function _defaulterRows() {
        const rows = [
            { ini: 'DM', bg: '#fce4ec', tc: '#c2185b', name: 'Deepa Moger', sub: 'Mcom2024019 · ₹55,500 due', days: '30d Overdue', badge: 'badge-red' },
            { ini: 'AJ', bg: '#fff3e0', tc: '#e65100', name: 'Arjun Joshi', sub: 'Bsc2023041 · ₹1,13,000 due', days: '45d Overdue', badge: 'badge-red' },
            { ini: 'PN', bg: '#ede7f6', tc: '#4527a0', name: 'Pooja Naik', sub: 'Bcom2024056 · ₹85,000 due', days: 'Pending', badge: 'badge-amber' },
            { ini: 'SK', bg: '#e0f2f1', tc: '#00695c', name: 'Sunil Krishnan', sub: 'Msc2025008 · ₹1,13,000 due', days: 'Pending', badge: 'badge-amber' },
        ];
        return rows.map(r => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border)">
        <div class="person-cell">
          <div class="avatar" style="background:${r.bg};color:${r.tc};width:28px;height:28px;font-size:11px">${r.ini}</div>
          <div><div class="person-name" style="font-size:13px">${r.name}</div><div class="person-sub">${r.sub}</div></div>
        </div>
        <span class="badge ${r.badge}">${r.days}</span>
      </div>`).join('');
    }

    function renderTable() {
        const tbody = document.getElementById('fee-tbody');
        if (!tbody) return;
        tbody.innerHTML = FeesData.map(f => {
            const sb = f.status === 'Confirmed' ? 'badge-green' :
                f.status === 'Partial' ? 'badge-amber' :
                'badge-red';
            return `
        <tr data-search="${f.name.toLowerCase()} ${f.roll.toLowerCase()} ${f.txn.toLowerCase()}"
            data-status="${f.status}">
          <td>${f.name}</td>
          <td><span class="mono">${f.roll}</span></td>
          <td><strong>${f.amount}</strong></td>
          <td>${f.mode}</td>
          <td><span class="mono">${f.txn}</span></td>
          <td>${f.date}</td>
          <td><span class="badge ${sb}">${f.status}</span></td>
          <td>
            <div class="action-btns">
              <button class="btn btn-sm" onclick="App.editRecord('fee',${f.id})">Edit</button>
              <button class="btn btn-sm btn-danger" onclick="App.deleteRecord('fees',${f.id})">Del</button>
            </div>
          </td>
        </tr>`;
        }).join('');
        Filter.run('fees');
    }

    return { render, renderTable };
})();