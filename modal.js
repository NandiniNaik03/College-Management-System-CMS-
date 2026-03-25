/* ===================== js/modal.js ===================== */
/**
 * Modal module — manages all add/edit popups.
 * Exported as window.Modal
 */
const Modal = (() => {

  // ---- Form field definitions ----
  const FORMS = {
    student: {
      title: 'Enroll New Student',
      fields: [
        { id:'sn', label:'Full Name',       type:'text',   ph:'Ananya Sharma',   required:true,  half:true  },
        { id:'sr', label:'Roll Number',     type:'text',   ph:'CS2026001',       required:true,  half:true  },
        { id:'se', label:'Email',           type:'email',  ph:'student@edu.in',                  half:true  },
        { id:'sp', label:'Mobile',          type:'text',   ph:'+91 XXXXXXXXXX',                  half:true  },
        { id:'sd', label:'Department',      type:'select', opts:['Computer Science','Mechanical','Electronics','Civil','MBA'], half:true },
        { id:'sy', label:'Year',            type:'select', opts:['1st Year','2nd Year','3rd Year','4th Year'], half:true },
        { id:'sb', label:'Date of Birth',   type:'date',                                         half:true  },
        { id:'sj', label:'Date of Joining', type:'date',                                         half:true  },
        { id:'sa', label:'Address',         type:'textarea', ph:'Residential address',           full:true  },
      ],
    },

    faculty: {
      title: 'Add New Faculty',
      fields: [
        { id:'fn', label:'Full Name',         type:'text',   ph:'Dr. / Mr. / Ms.', required:true, half:true },
        { id:'fi', label:'Employee ID',       type:'text',   ph:'FAC099',          required:true, half:true },
        { id:'fe', label:'Email',             type:'email',  ph:'faculty@college.in',             half:true },
        { id:'fp', label:'Mobile',            type:'text',   ph:'+91 XXXXXXXXXX',                 half:true },
        { id:'fd', label:'Department',        type:'select', opts:['Computer Science','Mechanical','Electronics','Civil','MBA','Mathematics'], half:true },
        { id:'fg', label:'Designation',       type:'select', opts:['Professor','Assoc. Professor','Asst. Professor','Lecturer'], half:true },
        { id:'fq', label:'Qualification',     type:'text',   ph:'Ph.D / M.Tech / MBA',           half:true },
        { id:'fx', label:'Experience (Yrs)',  type:'number', ph:'8',                              half:true },
        { id:'fs', label:'Specialization',    type:'text',   ph:'e.g. Machine Learning',         full:true },
      ],
    },

    course: {
      title: 'Add New Program',
      fields: [
        { id:'cn', label:'Program Name',    type:'text',   ph:'B.Tech Computer Science', required:true, full:true },
        { id:'cc', label:'Program Code',    type:'text',   ph:'BTCS',                   required:true, half:true },
        { id:'cd', label:'Duration',        type:'select', opts:['2 Years','3 Years','4 Years','5 Years'], half:true },
        { id:'ch', label:'Department Head', type:'select', opts:['Dr. Rajesh Iyer','Dr. Meena Pillai','Mr. Suresh Babu','Dr. Kavitha Rao','Ms. Nisha Thomas','Prof. Anil Kumar'], half:true },
        { id:'cs', label:'Seats / Semester',type:'number', ph:'120',                               half:true },
        { id:'cf', label:'Annual Fee (₹)',  type:'number', ph:'226000',                            half:true },
      ],
    },

    exam: {
      title: 'Schedule Exam',
      fields: [
        { id:'et', label:'Exam Type',    type:'select', opts:['Mid Semester I','Mid Semester II','End Semester','Internal Assessment','Practical'], half:true },
        { id:'es', label:'Subject',      type:'text',   ph:'Data Structures', required:true, half:true },
        { id:'ed', label:'Department',   type:'select', opts:['Computer Science','Mechanical','Electronics','Civil','MBA'], half:true },
        { id:'ea', label:'Exam Date',    type:'date',   required:true, half:true },
        { id:'em', label:'Start Time',   type:'text',   ph:'9:00 AM',  half:true },
        { id:'eu', label:'Duration',     type:'select', opts:['1 Hour','2 Hours','3 Hours'], half:true },
        { id:'eh', label:'Hall / Room',  type:'text',   ph:'Hall A',   half:true },
        { id:'ei', label:'Invigilator',  type:'select', opts:['Dr. Rajesh Iyer','Dr. Meena Pillai','Mr. Suresh Babu','Prof. Anil Kumar','Ms. Nisha Thomas'], half:true },
      ],
    },

    fee: {
      title: 'Record Fee Payment',
      fields: [
        { id:'pn', label:'Student Name',      type:'text',   ph:'Full name',   required:true, half:true },
        { id:'pr', label:'Roll Number',       type:'text',   ph:'CS2024001',   required:true, half:true },
        { id:'pa', label:'Amount (₹)',        type:'number', ph:'113000',      required:true, half:true },
        { id:'pm', label:'Payment Mode',      type:'select', opts:['Online — UPI','Online — Net Banking','Demand Draft','Cash','Cheque'], half:true },
        { id:'pt', label:'Transaction ID',    type:'text',   ph:'TXN / DD No.',               half:true },
        { id:'pd', label:'Payment Date',      type:'date',                                    half:true },
        { id:'pf', label:'Fee Type',          type:'select', opts:['Full Semester Fee','Tuition Only','Exam Fee','Fine / Penalty'], half:true },
        { id:'ps', label:'Semester',          type:'select', opts:['Semester 1','Semester 2','Semester 3','Semester 4','Semester 5','Semester 6','Semester 7','Semester 8'], half:true },
      ],
    },

    book: {
      title: 'Issue Book',
      fields: [
        { id:'bt',   label:'Book Title',  type:'text',   ph:'Full book title', required:true, full:true },
        { id:'ba',   label:'Author',      type:'text',   ph:'Author name',                   half:true },
        { id:'bi',   label:'ISBN',        type:'text',   ph:'978-XXXXXXXXXX',                half:true },
        { id:'bs',   label:'Issued To',   type:'text',   ph:'Student name',    required:true, half:true },
        { id:'br',   label:'Roll Number', type:'text',   ph:'CS2024001',       required:true, half:true },
        { id:'bd',   label:'Issue Date',  type:'date',                                        half:true },
        { id:'bdue', label:'Due Date',    type:'date',                                        half:true },
      ],
    },

    attendance: {
      title: 'Mark Attendance Session',
      fields: [
        { id:'ad', label:'Department', type:'select', opts:['Computer Science','Mechanical','Electronics','Civil','MBA'], half:true },
        { id:'as', label:'Subject',    type:'select', opts:['CS401 — Data Structures','CS402 — DBMS','MA401 — Discrete Maths','CS403 — OS'], half:true },
        { id:'at', label:'Date',       type:'date',   half:true },
        { id:'af', label:'Faculty',    type:'select', opts:['Dr. Rajesh Iyer','Dr. Meena Pillai','Mr. Suresh Babu'], half:true },
        { id:'an', label:'Notes',      type:'textarea', ph:'Any special notes about this class...', full:true },
      ],
    },
  };

  let _type   = '';
  let _editId = null;

  // ---- Build HTML for a form ----
  function _buildForm(type, prefill = {}) {
    const form = FORMS[type];
    if (!form) return '';
    return `<div class="form-grid">
      ${form.fields.map(f => {
        const cls = f.full ? 'form-group full' : 'form-group';
        const val = prefill[f.id] || '';
        let inp = '';
        if (f.type === 'select') {
          inp = `<select id="${f.id}">${f.opts.map(o => `<option${o === val ? ' selected' : ''}>${o}</option>`).join('')}</select>`;
        } else if (f.type === 'textarea') {
          inp = `<textarea id="${f.id}" placeholder="${f.ph || ''}">${val}</textarea>`;
        } else {
          inp = `<input type="${f.type}" id="${f.id}" placeholder="${f.ph || ''}" value="${val}" ${f.required ? 'required' : ''}/>`;
        }
        return `<div class="${cls}">
          <label>${f.label}${f.required ? '<span style="color:var(--red)"> *</span>' : ''}</label>
          ${inp}
          <span class="field-error" id="${f.id}-err">This field is required.</span>
        </div>`;
      }).join('')}
    </div>`;
  }

  // ---- Open modal (add mode) ----
  function open(type, prefill = {}) {
    _type   = type;
    _editId = null;
    const form = FORMS[type];
    if (!form) return;
    document.getElementById('modal-title').textContent = form.title;
    document.getElementById('modal-body').innerHTML    = _buildForm(type, prefill);
    document.getElementById('save-btn').textContent   = 'Save';
    document.getElementById('modal-overlay').classList.add('open');
  }

  // ---- Open modal (edit mode) ----
  function openEdit(type, id) {
    _type   = type;
    _editId = id;
    const maps = { student:'students', faculty:'faculty', course:'courses', exam:'exams', fee:'fees', book:'library' };
    const arr  = window[maps[type] + 'Data'] || [];  // e.g. StudentsData
    const rec  = arr.find(r => r.id === id);
    const pre  = {};
    if (type === 'student' && rec) { pre.sn = rec.name; pre.sr = rec.roll; pre.se = rec.email; pre.sd = rec.dept; pre.sy = rec.year; }
    if (type === 'faculty'  && rec) { pre.fn = rec.name; pre.fi = rec.empid; pre.fd = rec.dept; pre.fg = rec.desig; pre.fq = rec.qual; }
    if (type === 'exam'     && rec) { pre.et = rec.type; pre.es = rec.subj; pre.ed = rec.dept; pre.eh = rec.hall; pre.ei = rec.inv; }
    if (type === 'course'   && rec) { pre.cn = rec.name; pre.cc = rec.code; pre.cd = rec.dur; pre.ch = rec.head; }
    if (type === 'fee'      && rec) { pre.pn = rec.name; pre.pr = rec.roll; pre.pm = rec.mode; }
    const form = FORMS[type];
    if (!form) return;
    document.getElementById('modal-title').textContent =
      'Edit ' + form.title.replace(/^(Add New |Enroll New |Schedule |Record )/, '');
    document.getElementById('modal-body').innerHTML    = _buildForm(type, pre);
    document.getElementById('save-btn').textContent   = 'Update';
    document.getElementById('modal-overlay').classList.add('open');
  }

  // ---- Close modal ----
  function close() {
    document.getElementById('modal-overlay').classList.remove('open');
  }

  // ---- Helper: get trimmed value by id ----
  const gv = id => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };

  // ---- Save / Update ----
  function save() {
    const form = FORMS[_type];
    if (!form) return;

    // Validate required fields
    let valid = true;
    form.fields.filter(f => f.required).forEach(f => {
      const el  = document.getElementById(f.id);
      const err = document.getElementById(f.id + '-err');
      if (el && !el.value.trim()) {
        if (err) err.classList.add('show');
        el.style.borderColor = 'var(--red)';
        valid = false;
      } else {
        if (err) err.classList.remove('show');
        if (el)  el.style.borderColor = '';
      }
    });
    if (!valid) { App.toast('⚠️ Please fill in all required fields.'); return; }

    const nid = Date.now();

    if (!_editId) {
      // ---- INSERT ----
      switch (_type) {
        case 'student': {
          const name = gv('sn');
          const ini  = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
          StudentsData.push({ id:nid, name, ini, bg:'#e8f0fb', tc:'#1a56a0', roll:gv('sr'), email:gv('se'), dept:gv('sd'), year:gv('sy'), cgpa:8.0, att:100, fee:'Paid', status:'Active' });
          StudentsModule.renderTable();
          Charts.renderStudents(StudentsData);
          break;
        }
        case 'faculty': {
          const name = gv('fn');
          const ini  = name.replace(/^(Dr\.|Mr\.|Ms\.|Prof\.)\s*/, '').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
          FacultyData.push({ id:nid, name, ini, bg:'#e0f2f1', tc:'#00695c', empid:gv('fi'), desig:gv('fg'), dept:gv('fd'), subj:0, exp:parseInt(gv('fx')) || 0, qual:gv('fq'), status:'Active' });
          FacultyModule.renderTable();
          Charts.renderFaculty(FacultyData);
          break;
        }
        case 'course':
          CoursesData.push({ id:nid, name:gv('cn'), code:gv('cc'), dur:gv('cd'), subj:0, stu:0, head:gv('ch'), seats:gv('cs') + '/sem', status:'Active' });
          CoursesModule.renderTable();
          break;
        case 'exam':
          ExamsData.push({ id:nid, type:gv('et'), subj:gv('es'), dept:gv('ed'), date:gv('ea') || 'TBD', time:gv('em') || '9:00 AM', hall:gv('eh') || '—', inv:gv('ei'), status:'Upcoming' });
          ExamsModule.renderTable();
          break;
        case 'fee': {
          const amt = parseInt(gv('pa')) || 0;
          FeesData.push({ id:nid, name:gv('pn'), roll:gv('pr'), amount:'₹' + amt.toLocaleString('en-IN'), mode:gv('pm'), txn:gv('pt') || '—', date:gv('pd') || 'Today', status:'Confirmed' });
          FeesModule.renderTable();
          break;
        }
        case 'book':
          LibraryData.push({ id:nid, title:gv('bt'), author:gv('ba') || '—', student:gv('bs'), roll:gv('br'), issue:gv('bd') || 'Today', due:gv('bdue') || '—', fine:'—', status:'Issued' });
          LibraryModule.renderTable();
          break;
        case 'attendance':
          App.toast('✅ Attendance session created for ' + gv('as'));
          close();
          return;
      }
    } else {
      // ---- UPDATE ----
      switch (_type) {
        case 'student': {
          const r = StudentsData.find(x => x.id === _editId);
          if (r) { r.name = gv('sn'); r.roll = gv('sr'); r.email = gv('se') || r.email; r.dept = gv('sd'); r.year = gv('sy'); }
          StudentsModule.renderTable();
          Charts.renderStudents(StudentsData);
          break;
        }
        case 'faculty': {
          const r = FacultyData.find(x => x.id === _editId);
          if (r) { r.name = gv('fn'); r.empid = gv('fi'); r.dept = gv('fd'); r.desig = gv('fg'); r.qual = gv('fq') || r.qual; }
          FacultyModule.renderTable();
          Charts.renderFaculty(FacultyData);
          break;
        }
        case 'exam': {
          const r = ExamsData.find(x => x.id === _editId);
          if (r) { r.type = gv('et'); r.subj = gv('es'); r.dept = gv('ed'); r.hall = gv('eh') || r.hall; r.inv = gv('ei'); }
          ExamsModule.renderTable();
          break;
        }
        case 'course': {
          const r = CoursesData.find(x => x.id === _editId);
          if (r) { r.name = gv('cn'); r.code = gv('cc'); r.dur = gv('cd'); r.head = gv('ch'); }
          CoursesModule.renderTable();
          break;
        }
        case 'fee': {
          const r = FeesData.find(x => x.id === _editId);
          if (r) { r.name = gv('pn'); r.roll = gv('pr'); r.mode = gv('pm'); }
          FeesModule.renderTable();
          break;
        }
      }
    }

    close();
    App.toast(_editId ? '✅ Record updated successfully!' : '✅ Record added successfully!');
  }

  // Close on overlay click
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('modal-overlay').addEventListener('click', e => {
      if (e.target === document.getElementById('modal-overlay')) close();
    });
  });

  return { open, openEdit, close, save };
})();
