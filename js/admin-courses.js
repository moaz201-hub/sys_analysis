if (UniRegLayout.init("admin-courses", "Manage Courses")) {
  const DEPT_NAMES = {
    CS: "Computer Science",
    IS: "Information Systems",
    ENG: "Engineering",
    BUS: "Business",
    SCI: "Science"
  };

  const msgBox = document.getElementById("adminCourseMsg");
  const tbody = document.getElementById("adminCourseBody");
  const countBadge = document.getElementById("courseCountBadge");
  const topbarSearch = document.getElementById("topbarSearch");

  function showMsg(text, isError = false) {
    msgBox.textContent = text;
    msgBox.className = isError ? "msg error" : "msg ok";
    msgBox.hidden = false;
  }

  function renderAdminCourses() {
    const courses = UniRegStore.getCourses();
    const query = (topbarSearch ? topbarSearch.value : "").trim().toLowerCase();
    const filtered = courses.filter(
      (c) =>
        !query ||
        c.code.toLowerCase().includes(query) ||
        c.name.toLowerCase().includes(query) ||
        c.instructor.toLowerCase().includes(query)
    );

    countBadge.textContent = `${courses.length} courses`;

    tbody.innerHTML = filtered
      .map(
        (c) => `
        <tr>
          <td><span class="pill code">${c.code}</span></td>
          <td><strong>${c.name}</strong><small>${c.deptName} · Room ${c.room || "TBA"}</small></td>
          <td>${c.credits}</td>
          <td><span class="pill neutral">${c.prerequisite || "None"}</span></td>
          <td>${c.instructor}</td>
          <td><strong>${c.days}</strong><small>${c.time}</small></td>
          <td>${c.enrolledCount} / ${c.seatsTotal}</td>
          <td>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn sm" onclick="editCourse('${c.code}')">Edit</button>
              <button type="button" class="btn danger sm" onclick="deleteCourse('${c.code}')">Delete</button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");
  }

  window.saveCourse = function () {
    const editingCode = document.getElementById("editingCode").value;
    const code = document.getElementById("cCode").value.trim().toUpperCase();
    const name = document.getElementById("cName").value.trim();
    const dept = document.getElementById("cDept").value;
    const credits = Number(document.getElementById("cCredits").value);
    const prerequisite = document.getElementById("cPrereq").value.trim() || "None";
    const instructor = document.getElementById("cInstructor").value.trim();
    const days = document.getElementById("cDays").value;
    const time = document.getElementById("cTime").value.trim();
    const period = document.getElementById("cPeriod").value;
    const room = document.getElementById("cRoom").value.trim() || "TBA";
    const seatsTotal = Number(document.getElementById("cSeats").value);

    if (!code || !name || !instructor || !time || credits < 1 || seatsTotal < 5) {
      return showMsg("Please fill in all required fields with valid values.", true);
    }

    const courses = UniRegStore.getCourses();

    if (editingCode) {
      const idx = courses.findIndex((c) => c.code === editingCode);
      if (idx === -1) return;
      courses[idx] = {
        ...courses[idx],
        code,
        name,
        dept,
        deptName: DEPT_NAMES[dept] || dept,
        credits,
        prerequisite,
        instructor,
        days,
        time,
        period,
        room,
        seatsTotal
      };
      UniRegStore.saveCourses(courses);
      showMsg(`Course ${code} (${name}) updated successfully.`);
    } else {
      if (courses.some((c) => c.code === code)) {
        return showMsg(`A course with code ${code} already exists.`, true);
      }
      courses.push({
        code,
        name,
        dept,
        deptName: DEPT_NAMES[dept] || dept,
        credits,
        prerequisite,
        instructor,
        days,
        time,
        period,
        room,
        seatsTotal,
        enrolledCount: 0
      });
      UniRegStore.saveCourses(courses);
      showMsg(`Course ${code} (${name}) added to the system.`);
    }

    resetCourseForm();
    renderAdminCourses();
  };

  window.editCourse = function (code) {
    const course = UniRegStore.getCourses().find((c) => c.code === code);
    if (!course) return;

    document.getElementById("editingCode").value = course.code;
    document.getElementById("cCode").value = course.code;
    document.getElementById("cCode").disabled = true;
    document.getElementById("cName").value = course.name;
    document.getElementById("cDept").value = course.dept;
    document.getElementById("cCredits").value = course.credits;
    document.getElementById("cPrereq").value = course.prerequisite || "None";
    document.getElementById("cInstructor").value = course.instructor;
    document.getElementById("cDays").value = course.days;
    document.getElementById("cTime").value = course.time;
    document.getElementById("cPeriod").value = course.period || "Morning";
    document.getElementById("cRoom").value = course.room || "";
    document.getElementById("cSeats").value = course.seatsTotal;

    document.getElementById("formTitle").textContent = `Edit Course: ${course.code}`;
    document.getElementById("submitCourseBtn").textContent = "Save Changes";
    document.getElementById("cancelEditBtn").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.resetCourseForm = function () {
    document.getElementById("courseForm").reset();
    document.getElementById("editingCode").value = "";
    document.getElementById("cCode").disabled = false;
    document.getElementById("formTitle").textContent = "Add New Course";
    document.getElementById("submitCourseBtn").textContent = "+ Add Course";
    document.getElementById("cancelEditBtn").hidden = true;
  };

  window.deleteCourse = function (code) {
    if (!confirm(`Delete course ${code} from the system?`)) return;
    const courses = UniRegStore.getCourses().filter((c) => c.code !== code);
    UniRegStore.saveCourses(courses);
    const enrollments = UniRegStore.getEnrollments().filter((e) => e.code !== code);
    UniRegStore.saveEnrollments(enrollments);
    showMsg(`Course ${code} has been deleted.`);
    renderAdminCourses();
  };

  if (topbarSearch) {
    topbarSearch.addEventListener("input", renderAdminCourses);
  }

  renderAdminCourses();
}
