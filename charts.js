/* ===================== js/charts/charts.js ===================== */
/**
 * Charts module — wraps Chart.js with a simple API.
 * Exported as window.Charts
 */
const Charts = (() => {
    const _instances = {};

    // Colour palette
    const C = {
        accent: '#1a56a0',
        green: '#2e7d32',
        red: '#c62828',
        amber: '#e65100',
        purple: '#4527a0',
        teal: '#00695c',
        pink: '#c2185b',
        aLight: 'rgba(26,86,160,.1)',
        gLight: 'rgba(46,125,50,.1)',
    };
    const MULTI = [C.accent, C.teal, C.purple, C.amber, C.pink, C.green];

    // Shared scale config
    const SC = {
        y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,.05)' }, ticks: { font: { size: 11 } } },
        x: { grid: { display: false }, ticks: { font: { size: 11 } } },
    };

    /**
     * Create or replace a chart.
     * @param {string} id - canvas element id
     * @param {string} type - chart type
     * @param {object} data - Chart.js data object
     * @param {object} opts - additional Chart.js options
     */
    function make(id, type, data, opts = {}) {
        const canvas = document.getElementById(id);
        if (!canvas) return;
        if (_instances[id]) _instances[id].destroy();
        _instances[id] = new Chart(canvas, {
            type,
            data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    ...(opts.legend || {}),
                },
                scales: opts.scales || {},
                ...opts,
            },
        });
    }

    /** Render all dashboard charts */
    function renderDashboard() {
        make('chart-admissions', 'line', {
            labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
            datasets: [{ data: [18, 24, 142, 310, 85, 42, 18, 22, 38, 124], borderColor: C.accent, backgroundColor: C.aLight, fill: true, tension: .4, pointRadius: 4, pointBackgroundColor: C.accent }],
        }, { scales: SC });

        make('chart-dept', 'doughnut', {
            labels: ['B.sc', 'B.com', 'BCA', 'M.sc', 'M.com', 'MCA'],
            datasets: [{ data: [820, 640, 550, 440, 397, 180], backgroundColor: MULTI, borderWidth: 0, hoverOffset: 6 }],
        }, { legend: { display: true, position: 'bottom', labels: { boxWidth: 12, font: { size: 11 }, padding: 10 } } });

        make('chart-fee-dash', 'doughnut', {
            labels: ['Collected', 'Pending', 'Scholarship'],
            datasets: [{ data: [84, 12, 8.4], backgroundColor: [C.green, C.red, C.accent], borderWidth: 0, hoverOffset: 6 }],
        }, {});
    }

    /** Render student section charts */
    function renderStudents(students) {
        const dC = {},
            yC = {};
        students.forEach(s => {
            dC[s.dept] = (dC[s.dept] || 0) + 1;
            yC[s.year] = (yC[s.year] || 0) + 1;
        });

        make('chart-stu-dept', 'bar', {
            labels: Object.keys(dC),
            datasets: [{ data: Object.values(dC), backgroundColor: MULTI, borderRadius: 6, borderSkipped: false }],
        }, { scales: SC });

        make('chart-stu-year', 'bar', {
            labels: Object.keys(yC),
            datasets: [{ data: Object.values(yC), backgroundColor: C.accent, borderRadius: 6, borderSkipped: false }],
        }, { scales: SC });
    }

    /** Render faculty section charts */
    function renderFaculty(faculty) {
        const dC = {},
            gC = {};
        faculty.forEach(f => {
            dC[f.dept] = (dC[f.dept] || 0) + 1;
            gC[f.desig] = (gC[f.desig] || 0) + 1;
        });

        make('chart-fac-dept', 'bar', {
            labels: Object.keys(dC),
            datasets: [{ data: Object.values(dC), backgroundColor: MULTI, borderRadius: 6, borderSkipped: false }],
        }, { scales: { y: { beginAtZero: true, ticks: { stepSize: 1, font: { size: 11 } } }, x: { grid: { display: false }, ticks: { font: { size: 10 } } } } });

        make('chart-fac-desig', 'doughnut', {
            labels: Object.keys(gC),
            datasets: [{ data: Object.values(gC), backgroundColor: [C.accent, C.teal, C.purple, C.amber], borderWidth: 0, hoverOffset: 6 }],
        }, { legend: { display: true, position: 'bottom', labels: { boxWidth: 12, font: { size: 11 }, padding: 10 } } });
    }

    /** Render attendance charts */
    function renderAttendance() {
        make('chart-att-trend', 'line', {
            labels: ['Wk1', 'Wk2', 'Wk3', 'Wk4', 'Wk5', 'Wk6', 'Wk7', 'Wk8'],
            datasets: [{ data: [82, 85, 84, 88, 86, 90, 87, 87], borderColor: C.accent, backgroundColor: C.aLight, fill: true, tension: .4, pointRadius: 4, pointBackgroundColor: C.accent }],
        }, { scales: { y: { min: 70, max: 100, grid: { color: 'rgba(0,0,0,.05)' }, ticks: { font: { size: 11 } } }, x: { grid: { display: false }, ticks: { font: { size: 11 } } } } });

        make('chart-att-dept', 'bar', {
            labels: ['B.sc', 'B.com', 'BCA', 'M.sc', 'M.com', 'MCA'],
            datasets: [{ data: [91, 88, 85, 80, 72, 65], backgroundColor: MULTI, borderRadius: 6, borderSkipped: false }],
        }, { scales: { y: { min: 0, max: 100, grid: { color: 'rgba(0,0,0,.05)' }, ticks: { font: { size: 11 } } }, x: { grid: { display: false }, ticks: { font: { size: 11 } } } } });
    }

    /** Render exam charts */
    function renderExams() {
        make('chart-grades', 'bar', {
            labels: ['O (90+)', 'A+ (80-89)', 'A (70-79)', 'B (60-69)', 'C (50-59)', 'F (<40)'],
            datasets: [{ data: [22, 36, 31, 17, 8, 7], backgroundColor: [C.green, C.accent, C.teal, C.amber, C.purple, C.red], borderRadius: 6, borderSkipped: false }],
        }, { scales: { y: { beginAtZero: true, ticks: { font: { size: 11 } } }, x: { grid: { display: false }, ticks: { font: { size: 10 } } } } });

        make('chart-passfail', 'bar', {
            labels: ['B.sc', 'B.com', 'BCA', 'M.sc', 'M.com', 'MCA'],
            datasets: [
                { label: 'Pass', data: [118, 95, 88, 76, 82, 65], backgroundColor: C.green, borderRadius: 6 },
                { label: 'Fail', data: [6, 8, 7, 5, 4, 3], backgroundColor: C.red, borderRadius: 6 },
            ],
        }, { legend: { display: true, position: 'bottom', labels: { boxWidth: 12, font: { size: 11 }, padding: 10 } }, scales: SC });
    }

    /** Render fee charts */
    function renderFees() {
        make('chart-fee-trend', 'bar', {
            labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
            datasets: [{ data: [12, 18, 22, 14, 10, 8], backgroundColor: C.green, borderRadius: 6 }],
        }, { scales: SC });

        make('chart-fee-dept', 'bar', {
            labels: ['B.sc', 'B.com', 'BCA', 'M.sc', 'M.com', 'MCA'],
            datasets: [{ data: [28, 22, 18, 8, 8, 9], backgroundColor: MULTI, borderRadius: 6, borderSkipped: false }],
        }, { scales: SC });
    }

    /** Render library charts (live data) */
    function renderLibrary(library) {
        make('chart-lib-dept', 'bar', {
            labels: ['B.sc', 'B.com', 'BCA', 'M.sc', 'M.com', 'MCA'],
            datasets: [{ data: [42, 18, 24, 14, 8, 12], backgroundColor: MULTI, borderRadius: 6, borderSkipped: false }],
        }, { scales: SC });

        const issued = library.filter(b => b.status === 'Issued').length;
        const overdue = library.filter(b => b.status === 'Overdue').length;
        const returned = library.filter(b => b.status === 'Returned').length;

        make('chart-lib-status', 'doughnut', {
            labels: ['Issued', 'Overdue', 'Returned'],
            datasets: [{ data: [issued, overdue, returned], backgroundColor: [C.green, C.red, C.accent], borderWidth: 0, hoverOffset: 6 }],
        }, {});
    }

    return { make, renderDashboard, renderStudents, renderFaculty, renderAttendance, renderExams, renderFees, renderLibrary };
})();