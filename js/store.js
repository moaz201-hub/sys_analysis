(function () {
  const KEYS = {
    THEME: "theme",
    USERS: "unireg_users",
    CURRENT_USER: "unireg_current_user",
    COURSES: "unireg_courses",
    SETTINGS: "unireg_settings",
    ENROLLMENTS: "unireg_enrollments",
    TERMS: "unireg_terms",
    REQUESTS: "unireg_requests",
    ALERTS: "unireg_alerts"
  };

  const ICONS = {
    cap: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    checkSquare: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    info: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`
  };

  const BASE_PATH = "";

  const ROLE_ACCESS = {
    student: {
      home: BASE_PATH + "courses-catalog.html",
      label: "Student Portal",
      pages: ["catalog", "registration", "schedule", "record", "auth"],
      nav: [
        { id: "catalog", href: BASE_PATH + "courses-catalog.html", label: "Courses Catalog", icon: "book" },
        { id: "registration", href: BASE_PATH + "course-registration.html", label: "Course Registration", icon: "edit" },
        { id: "schedule", href: BASE_PATH + "my-schedule.html", label: "My Schedule", icon: "calendar" },
        { id: "record", href: BASE_PATH + "academic-record.html", label: "Academic Record", icon: "clipboard" },
        { id: "auth", href: BASE_PATH + "auth-profile.html", label: "Account & Profile", icon: "user" }
      ]
    },
    advisor: {
      home: BASE_PATH + "advisor-dashboard.html",
      label: "Advisor Portal",
      pages: ["advisor", "auth"],
      nav: [
        { id: "advisor", href: BASE_PATH + "advisor-dashboard.html", label: "Advisor Dashboard", icon: "checkSquare" },
        { id: "auth", href: BASE_PATH + "auth-profile.html", label: "Account & Profile", icon: "user" }
      ]
    },
    admin: {
      home: BASE_PATH + "admin-courses.html",
      label: "Admin Portal",
      pages: ["admin-courses", "admin-settings", "auth"],
      nav: [
        { id: "admin-courses", href: BASE_PATH + "admin-courses.html", label: "Manage Courses", icon: "layers" },
        { id: "admin-settings", href: BASE_PATH + "admin-settings.html", label: "Registration Settings", icon: "sliders" },
        { id: "auth", href: BASE_PATH + "auth-profile.html", label: "Account & Profile", icon: "user" }
      ]
    }
  };

  const DEFAULT_USERS = [
    {
      name: "Marwan Rivera",
      studentId: "202604819",
      email: "marwan@capital.edu",
      password: "password123",
      phone: "+20 100 555 0142",
      department: "Computer Science",
      level: "Level 3",
      role: "student"
    },
    {
      name: "Dr. Elena Vance",
      studentId: "ADV001",
      email: "elena@capital.edu",
      password: "password123",
      phone: "+20 100 555 0199",
      department: "Computer Science",
      level: "Advisor",
      role: "advisor"
    },
    {
      name: "System Admin",
      studentId: "ADM001",
      email: "admin@capital.edu",
      password: "password123",
      phone: "+20 100 555 0100",
      department: "Administration",
      level: "Admin",
      role: "admin"
    }
  ];

  const DEFAULT_COURSES = [
    {
      code: "CS201",
      name: "Data Structures",
      dept: "CS",
      deptName: "Computer Science",
      credits: 3,
      prerequisite: "CS101",
      instructor: "Dr. Tarek El-Mansy",
      days: "Sun/Tue",
      time: "09:00 - 10:30",
      period: "Morning",
      room: "B-201",
      seatsTotal: 40,
      enrolledCount: 26
    },
    {
      code: "CS202",
      name: "Database Systems",
      dept: "CS",
      deptName: "Computer Science",
      credits: 3,
      prerequisite: "CS102",
      instructor: "Prof. Karim Abdel-Rahman",
      days: "Sun/Tue",
      time: "12:30 - 14:00",
      period: "Afternoon",
      room: "B-105",
      seatsTotal: 45,
      enrolledCount: 26
    },
    {
      code: "CS203",
      name: "Algorithms",
      dept: "CS",
      deptName: "Computer Science",
      credits: 3,
      prerequisite: "CS201",
      instructor: "Dr. Nadia Hassan",
      days: "Mon/Wed",
      time: "10:30 - 12:00",
      period: "Morning",
      room: "C-302",
      seatsTotal: 35,
      enrolledCount: 31
    },
    {
      code: "CS204",
      name: "Software Engineering",
      dept: "CS",
      deptName: "Computer Science",
      credits: 3,
      prerequisite: "None",
      instructor: "Dr. Salma Mahmoud",
      days: "Mon/Wed",
      time: "14:00 - 15:30",
      period: "Afternoon",
      room: "A-110",
      seatsTotal: 40,
      enrolledCount: 28
    },
    {
      code: "CS205",
      name: "Operating Systems",
      dept: "CS",
      deptName: "Computer Science",
      credits: 3,
      prerequisite: "CS201",
      instructor: "Dr. Sherif Nabil",
      days: "Thu",
      time: "16:30 - 18:30",
      period: "Evening",
      room: "Lab-4",
      seatsTotal: 35,
      enrolledCount: 35
    },
    {
      code: "CS301",
      name: "Advanced Algorithms",
      dept: "CS",
      deptName: "Computer Science",
      credits: 3,
      prerequisite: "CS201",
      instructor: "Dr. Nadia Hassan",
      days: "Sun/Tue",
      time: "10:30 - 12:00",
      period: "Morning",
      room: "C-204",
      seatsTotal: 35,
      enrolledCount: 22
    },
    {
      code: "CS320",
      name: "Enterprise Databases",
      dept: "IS",
      deptName: "Information Systems",
      credits: 3,
      prerequisite: "CS102",
      instructor: "Prof. Karim Abdel-Rahman",
      days: "Mon/Wed",
      time: "09:00 - 10:30",
      period: "Morning",
      room: "B-208",
      seatsTotal: 40,
      enrolledCount: 25
    },
    {
      code: "CS330",
      name: "Systems Programming",
      dept: "CS",
      deptName: "Computer Science",
      credits: 3,
      prerequisite: "CS210",
      instructor: "Dr. Sherif Nabil",
      days: "Sun/Tue",
      time: "14:00 - 15:30",
      period: "Afternoon",
      room: "Lab-2",
      seatsTotal: 30,
      enrolledCount: 19
    },
    {
      code: "CS340",
      name: "Computer Networks",
      dept: "ENG",
      deptName: "Engineering",
      credits: 3,
      prerequisite: "CS210",
      instructor: "Dr. Omar Farouk",
      days: "Thu",
      time: "09:00 - 11:30",
      period: "Morning",
      room: "E-101",
      seatsTotal: 40,
      enrolledCount: 29
    },
    {
      code: "BUS210",
      name: "Management Information Systems",
      dept: "BUS",
      deptName: "Business",
      credits: 3,
      prerequisite: "None",
      instructor: "Dr. Laila Mansour",
      days: "Mon/Wed",
      time: "12:30 - 14:00",
      period: "Afternoon",
      room: "D-112",
      seatsTotal: 45,
      enrolledCount: 20
    },
    {
      code: "MATH220",
      name: "Numerical Methods",
      dept: "SCI",
      deptName: "Science",
      credits: 3,
      prerequisite: "MATH152",
      instructor: "Dr. Hany Zaki",
      days: "Thu",
      time: "12:30 - 15:00",
      period: "Afternoon",
      room: "S-203",
      seatsTotal: 35,
      enrolledCount: 18
    }
  ];

  const DEFAULT_SETTINGS = {
    registrationOpen: true,
    maxCredits: 18,
    defaultCapacity: 40,
    totalRequiredCredits: 128,
    bannerText: "Fall 2026 early registration is open until Thursday, September 18 at 11:59 PM."
  };

  const DEFAULT_ENROLLMENTS = [
    { code: "CS301", status: "Approved", requestedAt: "2026-09-01" },
    { code: "CS320", status: "Approved", requestedAt: "2026-09-01" },
    { code: "CS330", status: "Approved", requestedAt: "2026-09-02" },
    { code: "CS340", status: "Approved", requestedAt: "2026-09-02" }
  ];

  const DEFAULT_TERMS = [
    {
      name: "Fall 2024",
      courses: [
        { code: "CS101", title: "Introduction to Programming", credits: 3, grade: "A" },
        { code: "MATH151", title: "Calculus I", credits: 4, grade: "B+" },
        { code: "ENG101", title: "Academic Writing", credits: 3, grade: "A-" },
        { code: "PHYS101", title: "Physics I", credits: 4, grade: "B" }
      ]
    },
    {
      name: "Spring 2025",
      courses: [
        { code: "CS102", title: "Object-Oriented Programming", credits: 3, grade: "A-" },
        { code: "MATH152", title: "Calculus II", credits: 4, grade: "C+" },
        { code: "CS120", title: "Discrete Mathematics", credits: 3, grade: "B" },
        { code: "STAT201", title: "Probability & Statistics", credits: 3, grade: "F" }
      ]
    },
    {
      name: "Fall 2025",
      courses: [
        { code: "CS201", title: "Data Structures", credits: 3, grade: "B+" },
        { code: "CS210", title: "Computer Organization", credits: 3, grade: "A" },
        { code: "MATH210", title: "Linear Algebra", credits: 3, grade: "B-" },
        { code: "STAT201", title: "Probability & Statistics", credits: 3, grade: "B" }
      ]
    }
  ];

  const DEFAULT_REQUESTS = [
    {
      id: "REQ-1001",
      studentId: "202604819",
      studentName: "Marwan Rivera",
      courseCode: "CS204",
      courseName: "Software Engineering",
      credits: 3,
      prereqStatus: "Eligible",
      status: "Pending",
      date: "2026-09-05",
      note: "Needed for Level 3 core track."
    },
    {
      id: "REQ-1002",
      studentId: "202605112",
      studentName: "Maya Lin",
      courseCode: "CS203",
      courseName: "Algorithms",
      credits: 3,
      prereqStatus: "Eligible",
      status: "Pending",
      date: "2026-09-05",
      note: "Completed CS201 with A-."
    },
    {
      id: "REQ-1003",
      studentId: "202604819",
      studentName: "Marwan Rivera",
      courseCode: "CS301",
      courseName: "Advanced Algorithms",
      credits: 3,
      prereqStatus: "Eligible",
      status: "Approved",
      date: "2026-09-01",
      note: "Approved by Dr. Elena Vance."
    }
  ];

  const DEFAULT_ALERTS = [
    {
      id: "ALT-1",
      studentId: "202604819",
      studentName: "Marwan Rivera",
      from: "Dr. Elena Vance",
      title: "Registration Reminder",
      message: "Please finalize your Fall 2026 elective selection before September 18.",
      date: "2026-09-04",
      read: false
    },
    {
      id: "ALT-2",
      studentId: "202604819",
      studentName: "Marwan Rivera",
      from: "Dr. Elena Vance",
      title: "Prerequisite Cleared",
      message: "Your retake of STAT201 (Grade B) has been recorded in your academic transcript.",
      date: "2026-09-02",
      read: false
    }
  ];

  function loadHashState() {
    try {
      const h = window.location.hash || "";
      if (h.startsWith("#s=")) {
        return JSON.parse(decodeURIComponent(h.slice(3)));
      }
    } catch (e) {}
    return null;
  }

  function buildSessionHash() {
    try {
      const uid = localStorage.getItem(KEYS.CURRENT_USER);
      const theme = localStorage.getItem(KEYS.THEME) || "dark";
      const payload = { theme };
      if (uid) {
        payload.uid = uid;
        const users = JSON.parse(localStorage.getItem(KEYS.USERS) || "[]");
        const u = users.find((x) => x.studentId === uid);
        if (u) payload.user = u;
      }
      return "#s=" + encodeURIComponent(JSON.stringify(payload));
    } catch (e) {
      return "";
    }
  }

  function withSession(url) {
    const clean = url.split("#")[0];
    return clean + buildSessionHash();
  }

  function loadWindowState() {
    try {
      if (typeof window.name === "string" && window.name.startsWith("UNIREG_STATE:")) {
        return JSON.parse(window.name.slice(13));
      }
    } catch (e) {}
    return null;
  }

  function saveWindowState() {
    try {
      const state = {};
      Object.values(KEYS).forEach((k) => {
        const v = localStorage.getItem(k);
        if (v !== null) state[k] = v;
      });
      window.name = "UNIREG_STATE:" + JSON.stringify(state);
    } catch (e) {}
  }

  function syncFromWindowName() {
    const winState = loadWindowState();
    if (winState) {
      Object.values(KEYS).forEach((k) => {
        if (winState[k] !== undefined) localStorage.setItem(k, winState[k]);
      });
    }
    const hashState = loadHashState();
    if (hashState) {
      if (hashState.theme) localStorage.setItem(KEYS.THEME, hashState.theme);
      if (hashState.uid) localStorage.setItem(KEYS.CURRENT_USER, hashState.uid);
      if (hashState.user) {
        const users = JSON.parse(localStorage.getItem(KEYS.USERS) || "[]");
        if (!users.some((u) => u.studentId === hashState.user.studentId)) {
          users.push(hashState.user);
          localStorage.setItem(KEYS.USERS, JSON.stringify(users));
        }
      }
    }
  }

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      saveWindowState();
    } catch (e) {}
  }

  function seed() {
    syncFromWindowName();
    if (!localStorage.getItem(KEYS.USERS)) write(KEYS.USERS, DEFAULT_USERS);
    if (!localStorage.getItem(KEYS.COURSES)) write(KEYS.COURSES, DEFAULT_COURSES);
    if (!localStorage.getItem(KEYS.SETTINGS)) write(KEYS.SETTINGS, DEFAULT_SETTINGS);
    if (!localStorage.getItem(KEYS.ENROLLMENTS)) write(KEYS.ENROLLMENTS, DEFAULT_ENROLLMENTS);
    if (!localStorage.getItem(KEYS.TERMS)) write(KEYS.TERMS, DEFAULT_TERMS);
    if (!localStorage.getItem(KEYS.REQUESTS)) write(KEYS.REQUESTS, DEFAULT_REQUESTS);
    if (!localStorage.getItem(KEYS.ALERTS)) write(KEYS.ALERTS, DEFAULT_ALERTS);
    try {
      const rawUsers = localStorage.getItem(KEYS.USERS) || "";
      if (/northbridge|alex/i.test(rawUsers)) {
        [KEYS.USERS, KEYS.REQUESTS, KEYS.ALERTS].forEach((k) => {
          const val = localStorage.getItem(k);
          if (val) {
            localStorage.setItem(
              k,
              val
                .replace(/Northbridge/g, "Capital")
                .replace(/northbridge/g, "capital")
                .replace(/Alex/g, "Marwan")
                .replace(/alex/g, "marwan")
            );
          }
        });
      }
    } catch (e) {}
    saveWindowState();
  }

  seed();

  window.UniRegIcons = ICONS;

  window.UniRegStore = {
    KEYS,
    withSession,
    ROLE_ACCESS,
    getUsers: () => read(KEYS.USERS, DEFAULT_USERS),
    saveUsers: (u) => write(KEYS.USERS, u),
    getCurrentUserId: () => localStorage.getItem(KEYS.CURRENT_USER),
    setCurrentUserId: (id) => {
      if (id) localStorage.setItem(KEYS.CURRENT_USER, id);
      else localStorage.removeItem(KEYS.CURRENT_USER);
      saveWindowState();
    },
    getCurrentUser: () => {
      const id = localStorage.getItem(KEYS.CURRENT_USER);
      if (!id) return null;
      return read(KEYS.USERS, DEFAULT_USERS).find((u) => u.studentId === id) || null;
    },

    getCourses: () => read(KEYS.COURSES, DEFAULT_COURSES),
    saveCourses: (c) => write(KEYS.COURSES, c),

    getSettings: () => read(KEYS.SETTINGS, DEFAULT_SETTINGS),
    saveSettings: (s) => write(KEYS.SETTINGS, s),

    getEnrollments: () => read(KEYS.ENROLLMENTS, DEFAULT_ENROLLMENTS),
    saveEnrollments: (e) => write(KEYS.ENROLLMENTS, e),

    getTerms: () => read(KEYS.TERMS, DEFAULT_TERMS),
    saveTerms: (t) => write(KEYS.TERMS, t),

    getRequests: () => read(KEYS.REQUESTS, DEFAULT_REQUESTS),
    saveRequests: (r) => write(KEYS.REQUESTS, r),

    getAlerts: () => read(KEYS.ALERTS, DEFAULT_ALERTS),
    saveAlerts: (a) => write(KEYS.ALERTS, a),

    getCompletedCourseCodes: () => {
      const terms = read(KEYS.TERMS, DEFAULT_TERMS);
      const latest = {};
      terms.forEach((t) => t.courses.forEach((c) => { latest[c.code] = c.grade; }));
      return Object.keys(latest).filter((code) => latest[code] !== "F");
    },

    isCourseEligible: (course) => {
      if (!course.prerequisite || course.prerequisite === "None") return true;
      const completed = window.UniRegStore.getCompletedCourseCodes();
      return completed.includes(course.prerequisite);
    },

    getEnrolledCoursesDetails: () => {
      const courses = read(KEYS.COURSES, DEFAULT_COURSES);
      const enrollments = read(KEYS.ENROLLMENTS, DEFAULT_ENROLLMENTS);
      return enrollments
        .map((enr) => {
          const course = courses.find((c) => c.code === enr.code);
          return course ? { ...course, enrollmentStatus: enr.status, requestedAt: enr.requestedAt } : null;
        })
        .filter(Boolean);
    }
  };

  window.UniRegLayout = {
    init(activePage, pageTitle) {
      const root = document.documentElement;
      const savedTheme = localStorage.getItem(KEYS.THEME) || "dark";
      root.dataset.theme = savedTheme;

      const user = window.UniRegStore.getCurrentUser();

      if (!user && activePage !== "auth") {
        window.location.replace(withSession(BASE_PATH + "auth-profile.html"));
        return false;
      }

      const role = user ? (user.role || "student") : null;
      const roleConfig = role ? (ROLE_ACCESS[role] || ROLE_ACCESS.student) : null;

      if (user && !roleConfig.pages.includes(activePage)) {
        window.location.replace(withSession(roleConfig.home));
        return false;
      }

      const alerts = user && role === "student" ? window.UniRegStore.getAlerts() : [];
      const unreadCount = alerts.filter((a) => !a.read).length;

      const initials = user
        ? user.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase()
        : "?";

      const sidebar = document.getElementById("sidebar");
      if (sidebar) {
        let navHtml = "";
        if (user && roleConfig) {
          navHtml = `
            <div class="menu-group-label">${roleConfig.label}</div>
            ${roleConfig.nav
              .map(
                (item) => `
              <a href="${item.href}" class="${activePage === item.id ? "active" : ""}">
                <span class="ico">${ICONS[item.icon]}</span> ${item.label}
              </a>`
              )
              .join("")}
          `;
        } else {
          navHtml = `
            <div class="menu-group-label">Authentication</div>
            <a href="${BASE_PATH}auth-profile.html" class="active">
              <span class="ico">${ICONS.user}</span> Sign In / Sign Up
            </a>
          `;
        }

        const roleCardHtml = user
          ? `
          <div class="role-badge-card">
            <span class="ico">${ICONS.shield}</span>
            <div>
              <strong>${roleConfig.label}</strong>
              <small>${user.studentId}</small>
            </div>
          </div>`
          : "";

        sidebar.innerHTML = `
          <div class="brand">
            <div class="brand-logo">${ICONS.cap}</div>
            <div>
              <strong>UniReg</strong>
              <small>Capital Univ.</small>
            </div>
          </div>
          <nav class="menu" aria-label="Main">
            ${navHtml}
          </nav>
          ${roleCardHtml}
        `;
      }

      const topbar = document.getElementById("topbar");
      if (topbar) {
        const showSearchAndNotif = Boolean(user);
        topbar.innerHTML = `
          <button class="icon-btn menu-toggle" id="menuToggle" aria-label="Open menu">${ICONS.menu}</button>
          <h1 class="page-title">${pageTitle}</h1>
          <div class="topbar-actions">
            ${
              showSearchAndNotif && activePage !== "auth"
                ? `<label class="search" id="topbarSearchWrap">
                    <span>${ICONS.search}</span>
                    <input type="search" id="topbarSearch" placeholder="Search course code or title...">
                  </label>`
                : ""
            }
            <button class="icon-btn" id="themeToggle" aria-label="Toggle dark / light theme" title="Toggle theme">
              <svg class="icon-sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
              <svg class="icon-moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
            </button>
            ${
              showSearchAndNotif && role === "student"
                ? `<button class="icon-btn" id="notifBtn" aria-label="Notifications" title="Academic Alerts">
                    ${ICONS.bell}${unreadCount > 0 ? `<span class="badge" id="notifBadge">${unreadCount}</span>` : ""}
                  </button>`
                : ""
            }
            ${
              user
                ? `<a href="${BASE_PATH}auth-profile.html" class="user" title="Account & Profile">
                    <span class="avatar">${initials}</span>
                    <span class="user-info">
                      <strong>${user.name}</strong>
                      <small>${user.studentId}</small>
                    </span>
                  </a>`
                : ""
            }
            <div class="notif-dropdown" id="notifDropdown" hidden>
              <div class="notif-head">
                <span>Academic Alerts</span>
                <button type="button" class="btn sm ghost" id="markReadBtn">Mark all read</button>
              </div>
              <div class="notif-list" id="notifList"></div>
            </div>
          </div>
        `;
      }

      const themeBtn = document.getElementById("themeToggle");
      if (themeBtn) {
        themeBtn.addEventListener("click", () => {
          const next = root.dataset.theme === "dark" ? "light" : "dark";
          root.dataset.theme = next;
          localStorage.setItem(KEYS.THEME, next);
          saveWindowState();
        });
      }

      const overlay = document.getElementById("overlay");
      const menuToggle = document.getElementById("menuToggle");
      if (menuToggle && sidebar && overlay) {
        menuToggle.addEventListener("click", () => {
          sidebar.classList.add("open");
          overlay.classList.add("show");
        });
        overlay.addEventListener("click", () => {
          sidebar.classList.remove("open");
          overlay.classList.remove("show");
        });
      }

      const notifBtn = document.getElementById("notifBtn");
      const notifDropdown = document.getElementById("notifDropdown");
      const notifList = document.getElementById("notifList");
      const markReadBtn = document.getElementById("markReadBtn");

      function renderNotifs() {
        const list = window.UniRegStore.getAlerts();
        if (!notifList) return;
        if (list.length === 0) {
          notifList.innerHTML = `<div class="notif-item"><small>No academic alerts yet.</small></div>`;
          return;
        }
        notifList.innerHTML = list
          .map(
            (a) => `
          <div class="notif-item ${a.read ? "" : "unread"}">
            <strong>${a.title}</strong>
            <div>${a.message}</div>
            <small>From ${a.from} · ${a.date}</small>
          </div>`
          )
          .join("");
      }

      if (notifBtn && notifDropdown) {
        notifBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          renderNotifs();
          notifDropdown.hidden = !notifDropdown.hidden;
        });
        document.addEventListener("click", (e) => {
          if (!notifDropdown.hidden && !notifDropdown.contains(e.target) && e.target !== notifBtn) {
            notifDropdown.hidden = true;
          }
        });
      }

      if (markReadBtn) {
        markReadBtn.addEventListener("click", () => {
          const updated = window.UniRegStore.getAlerts().map((a) => ({ ...a, read: true }));
          window.UniRegStore.saveAlerts(updated);
          const badge = document.getElementById("notifBadge");
          if (badge) badge.remove();
          renderNotifs();
        });
      }

      const banner = document.getElementById("regBanner");
      if (banner) {
        const settings = window.UniRegStore.getSettings();
        if (settings.registrationOpen) {
          banner.className = "alert";
          banner.innerHTML = `<span class="alert-content">${ICONS.info} <span>${settings.bannerText}</span></span><span class="pill open">Registration Open</span>`;
        } else {
          banner.className = "alert closed";
          banner.innerHTML = `<span class="alert-content">${ICONS.lock} <span>Student course registration is currently <strong>CLOSED</strong> by Administration.</span></span><span class="pill full">Registration Closed</span>`;
        }
      }

      return true;
    }
  };

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || !href.includes(".html")) return;
    e.preventDefault();
    saveWindowState();
    window.location.href = withSession(href);
  });

  window.addEventListener("pageshow", () => {
    const t = localStorage.getItem(KEYS.THEME) || "dark";
    document.documentElement.dataset.theme = t;
  });
})();
