/* ===================== js/modules/timetable.js ===================== */
const TimetableModule = (() => {

    const SLOTS = [{
            time: '9–10',
            days: [
                { cls: 'tt-math', sub: 'Discrete Maths', room: 'Room 301 · Dr. Pillai' },
                { cls: 'tt-cs', sub: 'Algorithms', room: 'Room 204 · Dr. Iyer' },
                { cls: 'tt-eng', sub: 'Tech English', room: 'Room 102 · Ms. Thomas' },
                { cls: 'tt-phy', sub: 'Physics', room: 'Room 105 · Dr. Roy' },
            ]
        },
        {
            time: '10–11',
            days: [
                { cls: 'tt-math', sub: 'Discrete Maths', room: 'Room 301 · Dr. Pillai' },
                { cls: 'tt-cs', sub: 'Data Structures', room: 'Room 204 · Dr. Iyer' },
                { cls: 'tt-phy', sub: 'Physics', room: 'Room 105 · Dr. Roy' },
                { cls: 'tt-cs', sub: 'Algorithms', room: 'Room 204 · Dr. Iyer' },
                { cls: 'tt-math', sub: 'Discrete Maths', room: 'Room 301 · Dr. Pillai' },
            ]
        },
        {
            time: '11–1',
            days: [
                { cls: 'tt-lab', sub: 'DS Lab', room: 'Lab 1 · Mr. Babu' },
                null,
                { cls: 'tt-lab', sub: 'Physics Lab', room: 'Lab 3 · Dr. Roy' },
                null,
                { cls: 'tt-lab', sub: 'Programming Lab', room: 'Lab 1 · Mr. Babu' },
            ]
        },
        {
            time: '2–3',
            days: [
                { cls: 'tt-eng', sub: 'Tech English', room: 'Room 102' },
                { cls: 'tt-phy', sub: 'Physics', room: 'Room 105' },
                { cls: 'tt-elec', sub: 'Comp. Networks', room: 'Room 204 · Mr. Babu' },
                { cls: 'tt-math', sub: 'Discrete Maths', room: 'Room 301' },
                { cls: 'tt-cs', sub: 'Data Structures', room: 'Room 204' },
            ]
        },
        {
            time: '3–4',
            days: [
                { cls: 'tt-elec', sub: 'Comp. Networks', room: 'Room 204 · Mr. Babu' },
                { cls: 'tt-cs', sub: 'DBMS', room: 'Room 204 · Mr. Babu' },
                null,
                { cls: 'tt-cs', sub: 'DBMS', room: 'Room 204 · Mr. Babu' },
                { cls: 'tt-elec', sub: 'Comp. Networks', room: 'Room 204' },
            ]
        },
    ];

    function render() {
        const el = document.getElementById('sec-timetable');

        const legendHTML = [
            { cls: 'tt-cs', label: 'CS — Comp Sci' },
            { cls: 'tt-math', label: 'Maths' },
            { cls: 'tt-phy', label: 'Physics' },
            { cls: 'tt-eng', label: 'English' },
            { cls: 'tt-lab', label: 'Lab' },
            { cls: 'tt-elec', label: 'Networks' },
        ].map(l => `<span class="badge" style="font-size:11px" id="leg-${l.cls}">${l.label}</span>`).join('');

        const gridRows = SLOTS.map(slot => {
            const cells = slot.days.map(d =>
                d ?
                `<div class="tt-cell ${d.cls}"><div class="tt-sub-name">${d.sub}</div><div class="tt-room">${d.room}</div></div>` :
                `<div class="tt-empty"></div>`
            ).join('');
            return `<div class="tt-time">${slot.time}</div>${cells}`;
        }).join('');

        el.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Weekly Timetable — B.Tech CS Semester 4</div>
            <div class="card-subtitle">Room assignments included · click any cell to edit</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">${legendHTML}</div>
        </div>

        <div class="tt-grid">
          <div></div>
          <div class="tt-header">Monday</div>
          <div class="tt-header">Tuesday</div>
          <div class="tt-header">Wednesday</div>
          <div class="tt-header">Thursday</div>
          <div class="tt-header">Friday</div>
          ${gridRows}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div><div class="card-title">Faculty Schedule — Dr. Rajesh Iyer (FAC001)</div></div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Day</th><th>Time Slot</th><th>Subject</th><th>Class</th><th>Room</th></tr></thead>
            <tbody>
              <tr><td>Monday</td>   <td>9:00 – 10:00</td><td>Data Structures</td><td>B.Tech CS Sem 4</td><td>Room 204</td></tr>
              <tr><td>Monday</td>   <td>11:00 – 1:00</td><td>Operating Systems</td><td>B.Tech CS Sem 5</td><td>Room 206</td></tr>
              <tr><td>Tuesday</td>  <td>10:00 – 11:00</td><td>Data Structures</td><td>B.Tech CS Sem 4</td><td>Room 204</td></tr>
              <tr><td>Wednesday</td><td>9:00 – 10:00</td><td>Algorithms</td><td>M.Tech CS Sem 2</td><td>Room 303</td></tr>
              <tr><td>Thursday</td> <td>10:00 – 11:00</td><td>Algorithms</td><td>B.Tech CS Sem 4</td><td>Room 204</td></tr>
              <tr><td>Friday</td>   <td>3:00 – 4:00</td><td>Data Structures</td><td>B.Tech CS Sem 4</td><td>Room 204</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;

        // Apply legend badge colours after render
        const colours = {
            'leg-tt-cs': ['#ddeeff', '#1a56a0'],
            'leg-tt-math': ['#e8f5e9', '#2e7d32'],
            'leg-tt-phy': ['#fff3e0', '#e65100'],
            'leg-tt-eng': ['#ede7f6', '#4527a0'],
            'leg-tt-lab': ['#fce4ec', '#c2185b'],
            'leg-tt-elec': ['#e0f2f1', '#00695c'],
        };
        Object.entries(colours).forEach(([id, [bg, color]]) => {
            const badge = document.getElementById(id);
            if (badge) Object.assign(badge.style, { background: bg, color });
        });
    }

    return { render };
})();