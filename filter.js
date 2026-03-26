/* ===================== js/filter.js ===================== */
/**
 * Filter module — live search + dropdown filtering for all table sections.
 * Exported as window.Filter
 */
const Filter = (() => {

  /**
   * Configuration map:
   * Each key maps to a table section with:
   *   tbody    — id of <tbody>
   *   noResults— id of no-results div
   *   count    — id of "showing X of Y" span
   *   getFilters — function returning current filter values
   */
  const CONFIG = {
    students: {
      tbody:     'stu-tbody',
      noResults: 'stu-nores',
      count:     'stu-count',
      getFilters: () => ({
        q:      (document.getElementById('stu-search')  || {}).value?.toLowerCase() || '',
        dept:   (document.getElementById('stu-dept')    || {}).value || '',
        status: (document.getElementById('stu-status')  || {}).value || '',
      }),
    },
    faculty: {
      tbody:     'fac-tbody',
      noResults: 'fac-nores',
      count:     'fac-count',
      getFilters: () => ({
        q:     (document.getElementById('fac-search') || {}).value?.toLowerCase() || '',
        dept:  (document.getElementById('fac-dept')   || {}).value || '',
        desig: (document.getElementById('fac-desig')  || {}).value || '',
      }),
    },
    courses: {
      tbody:     'crs-tbody',
      noResults: 'crs-nores',
      count:     'crs-count',
      getFilters: () => ({
        q:   (document.getElementById('crs-search') || {}).value?.toLowerCase() || '',
        dur: (document.getElementById('crs-dur')    || {}).value || '',
      }),
    },
    attendance: {
      tbody:     'att-tbody',
      noResults: 'att-nores',
      count:     'att-count',
      getFilters: () => ({
        q:    (document.getElementById('att-search') || {}).value?.toLowerCase() || '',
        dept: (document.getElementById('att-dept')   || {}).value || '',
        risk: (document.getElementById('att-risk')   || {}).value || '',
      }),
    },
    exams: {
      tbody:     'exam-tbody',
      noResults: 'exam-nores',
      count:     'exam-count',
      getFilters: () => ({
        q:      (document.getElementById('exam-search') || {}).value?.toLowerCase() || '',
        status: (document.getElementById('exam-status') || {}).value || '',
      }),
    },
    fees: {
      tbody:     'fee-tbody',
      noResults: 'fee-nores',
      count:     'fee-count',
      getFilters: () => ({
        q:      (document.getElementById('fee-search') || {}).value?.toLowerCase() || '',
        status: (document.getElementById('fee-status') || {}).value || '',
      }),
    },
    library: {
      tbody:     'lib-tbody',
      noResults: 'lib-nores',
      count:     'lib-count',
      getFilters: () => ({
        q:      (document.getElementById('lib-search') || {}).value?.toLowerCase() || '',
        status: (document.getElementById('lib-status') || {}).value || '',
      }),
    },
  };

  /**
   * Run filters for a named section.
   * Reads data-* attributes from each <tr>:
   *   data-search  — lowercase concatenated searchable text
   *   data-dept    — department name
   *   data-status  — status value
   *   data-desig   — designation
   *   data-dur     — duration
   *   data-risk    — 'risk' if at risk, '' otherwise
   */
  function run(key) {
    const cfg = CONFIG[key];
    if (!cfg) return;

    const f    = cfg.getFilters();
    const rows = document.querySelectorAll('#' + cfg.tbody + ' tr');
    let visible = 0;

    rows.forEach(row => {
      let show = true;

      // Text search
      if (f.q && !row.dataset.search?.includes(f.q)) show = false;

      // Department filter
      if (f.dept && row.dataset.dept !== f.dept) show = false;

      // Status filter
      if (f.status && row.dataset.status !== f.status) show = false;

      // Designation filter (faculty)
      if (f.desig && row.dataset.desig !== f.desig) show = false;

      // Duration filter (courses)
      if (f.dur && row.dataset.dur !== f.dur) show = false;

      // At-risk filter (attendance)
      if (f.risk === 'risk' && row.dataset.risk !== 'risk') show = false;

      row.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    // No-results message
    const nr = document.getElementById(cfg.noResults);
    if (nr) nr.style.display = visible === 0 ? 'block' : 'none';

    // Counter
    const ct = document.getElementById(cfg.count);
    if (ct) ct.textContent = `Showing ${visible} of ${rows.length}`;
  }

  /** Run filters across ALL sections (called after data changes) */
  function runAll() {
    Object.keys(CONFIG).forEach(run);
  }

  return { run, runAll };
})();
