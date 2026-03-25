/* ===================== js/app.js ===================== */
/**
 * App — main controller.
 * Handles navigation, global search, delete, return book, toast, and init.
 * Exported as window.App
 */
const App = (() => {

    // Section title map
    const TITLES = {
        dashboard: 'Dashboard',
        students: 'Student Management',
        faculty: 'Faculty Management',
        courses: 'Courses & Subjects',
        timetable: 'Timetable / Scheduling',
        attendance: 'Attendance Tracking',
        exams: 'Exams & Results',
        fees: 'Fee Management',
        library: 'Library',
    };

    // Maps nav section key → modal type for the "+ Add New" topbar button
    const ADD_MAP = {
        students: 'student',
        faculty: 'faculty',
        courses: 'course',
        exams: 'exam',
        fees: 'fee',
        library: 'book',
        attendance: 'attendance',
    };

    // Maps nav section key → render function
    const RENDERERS = {
        dashboard: () => DashboardModule.render(),
        students: () => StudentsModule.render(),
        faculty: () => FacultyModule.render(),
        courses: () => CoursesModule.render(),
        //timetable:  () => TimetableModule.render(),
        attendance: () => AttendanceModule.render(),
        exams: () => ExamsModule.render(),
        fees: () => FeesModule.render(),
        library: () => LibraryModule.render(),
    };

    // Track which sections have been rendered already (lazy)
    const _rendered = new Set();

    // ---- Navigate to a section ----
    function navigate(sectionKey) {
        // Deactivate all nav items and sections
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

        // Activate nav item
        const navItem = document.querySelector(`.nav-item[data-section="${sectionKey}"]`);
        if (navItem) navItem.classList.add('active');

        // Activate section div
        const sec = document.getElementById('sec-' + sectionKey);
        if (sec) sec.classList.add('active');

        // Update topbar
        document.getElementById('page-title').textContent = TITLES[sectionKey] || sectionKey;
        document.getElementById('breadcrumb').textContent = 'Home / ' + (TITLES[sectionKey] || sectionKey);

        // Render section (lazy — only first time)
        if (!_rendered.has(sectionKey)) {
            const fn = RENDERERS[sectionKey];
            if (fn) fn();
            _rendered.add(sectionKey);
        } else {
            // Re-render charts in case canvas was replaced
            setTimeout(() => {
                if (sectionKey === 'dashboard') Charts.renderDashboard();
                if (sectionKey === 'students') Charts.renderStudents(StudentsData);
                if (sectionKey === 'faculty') Charts.renderFaculty(FacultyData);
                if (sectionKey === 'attendance') Charts.renderAttendance();
                if (sectionKey === 'exams') Charts.renderExams();
                if (sectionKey === 'fees') Charts.renderFees();
                if (sectionKey === 'library') Charts.renderLibrary(LibraryData);
            }, 60);
        }
    }

    // ---- Open add modal (context-aware) ----
    function openAddModal() {
        const active = document.querySelector('.nav-item.active');
        const sec = active ? active.dataset.section : 'students';
        Modal.open(ADD_MAP[sec] || 'student');
    }

    // ---- Open specific modal ----
    function openModal(type) {
        Modal.open(type);
    }

    // ---- Edit record ----
    function editRecord(type, id) {
        Modal.openEdit(type, id);
    }

    // ---- Delete record ----
    function deleteRecord(key, id) {
        if (!confirm('Delete this record? This cannot be undone.')) return;

        const dataMap = {
            students: StudentsData,
            faculty: FacultyData,
            courses: CoursesData,
            exams: ExamsData,
            fees: FeesData,
            library: LibraryData,
        };

        const arr = dataMap[key];
        if (!arr) return;
        const idx = arr.findIndex(r => r.id === id);
        if (idx !== -1) arr.splice(idx, 1);

        // Re-render the affected table + charts
        const reRenders = {
            students: () => { StudentsModule.renderTable();
                Charts.renderStudents(StudentsData); },
            faculty: () => { FacultyModule.renderTable();
                Charts.renderFaculty(FacultyData); },
            courses: () => { CoursesModule.renderTable(); },
            exams: () => { ExamsModule.renderTable(); },
            fees: () => { FeesModule.renderTable(); },
            library: () => { LibraryModule.renderTable(); },
        };
        if (reRenders[key]) reRenders[key]();
        toast('🗑️ Record deleted successfully.');
    }

    // ---- Return a library book ----
    function returnBook(id) {
        const book = LibraryData.find(b => b.id === id);
        if (book) {
            book.status = 'Returned';
            book.fine = '—';
        }
        LibraryModule.renderTable();
        toast('📗 Book marked as returned.');
    }

    // ---- Toast notification ----
    function toast(msg) {
        const el = document.getElementById('toast');
        el.textContent = msg;
        el.classList.add('show');
        setTimeout(() => el.classList.remove('show'), 2800);
    }

    // ---- Global search ----
    function _initGlobalSearch() {
        document.getElementById('global-search').addEventListener('input', function() {
            const q = this.value.toLowerCase().trim();
            if (!q) return;

            // Search students first
            const found = StudentsData.find(s =>
                s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q)
            );
            if (found) {
                navigate('students');
                const input = document.getElementById('stu-search');
                if (input) { input.value = this.value;
                    Filter.run('students'); }
                return;
            }

            // Search faculty
            const fac = FacultyData.find(f =>
                f.name.toLowerCase().includes(q) || f.empid.toLowerCase().includes(q)
            );
            if (fac) {
                navigate('faculty');
                const input = document.getElementById('fac-search');
                if (input) { input.value = this.value;
                    Filter.run('faculty'); }
            }
        });
    }

    // ---- Wire up sidebar navigation ----
    function _initNav() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', function() {
                navigate(this.dataset.section);
            });
        });
    }

    // ---- Init ----
    function init() {
        _initNav();
        _initGlobalSearch();

        // Render dashboard on load
        navigate('dashboard');
    }

    // Auto-init on DOMContentLoaded
    document.addEventListener('DOMContentLoaded', init);

    return { navigate, openAddModal, openModal, editRecord, deleteRecord, returnBook, toast };
})();