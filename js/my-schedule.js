if (UniRegLayout.init("schedule", "My Schedule")) {
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu"];
  const timetableGrid = document.getElementById("timetableGrid");
  const tableBody = document.getElementById("scheduleTableBody");
  const msgBox = document.getElementById("scheduleMsg");
  const schCourses = document.getElementById("schCourses");
  const schCredits = document.getElementById("schCredits");
  const schSessions = document.getElementById("schSessions");
  const topbarSearch = document.getElementById("topbarSearch");

  function showMsg(text) {
    msgBox.textContent = text;
    msgBox.className = "msg ok";
    msgBox.hidden = false;
  }

  function renderSchedule() {
    const enrolled = UniRegStore.getEnrolledCoursesDetails();
    const query = (topbarSearch ? topbarSearch.value : "").trim().toLowerCase();

    const totalCredits = enrolled.reduce((sum, c) => sum + c.credits, 0);
    let sessionCount = 0;
    enrolled.forEach((c) => { sessionCount += c.days.split("/").length; });

    schCourses.textContent = enrolled.length;
    schCredits.textContent = totalCredits;
    schSessions.textContent = sessionCount;

    timetableGrid.innerHTML = DAYS.map((day) => {
      const dayCourses = enrolled
        .filter((c) => c.days.split("/").includes(day))
        .sort((a, b) => a.time.localeCompare(b.time));

      const slotsHtml =
        dayCourses.length > 0
          ? dayCourses
              .map(
                (c) => `
            <div class="slot-card">
              <strong>${c.code} · ${c.name}</strong>
              <div class="slot-meta">${UniRegIcons.clock}<span>${c.time}</span></div>
              <div class="slot-meta">${UniRegIcons.mapPin}<span>${c.room || "TBA"} · ${c.instructor}</span></div>
            </div>`
              )
              .join("")
          : `<div class="slot-empty">No classes scheduled</div>`;

      return `
        <div class="day-col">
          <h4>${day}</h4>
          ${slotsHtml}
        </div>
      `;
    }).join("");

    const filtered = enrolled.filter(
      (c) =>
        !query ||
        c.code.toLowerCase().includes(query) ||
        c.name.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--muted);">No registered courses found.</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered
      .map((c) => {
        const statusCls = c.enrollmentStatus === "Pending" ? "pending" : "approved";
        return `
          <tr>
            <td><span class="pill code">${c.code}</span></td>
            <td><strong>${c.name}</strong><small>${c.deptName}</small></td>
            <td>${c.credits} Cr.</td>
            <td>${c.instructor}</td>
            <td><strong>${c.days}</strong><small>${c.time} · Room ${c.room || "TBA"}</small></td>
            <td><span class="pill ${statusCls}">${c.enrollmentStatus}</span></td>
            <td>
              <button type="button" class="btn danger sm" onclick="dropCourse('${c.code}')">Drop Course</button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  window.dropCourse = function (code) {
    if (!confirm(`Are you sure you want to drop ${code} from your schedule?`)) return;

    const enrollments = UniRegStore.getEnrollments().filter((e) => e.code !== code);
    UniRegStore.saveEnrollments(enrollments);

    const courses = UniRegStore.getCourses();
    const idx = courses.findIndex((c) => c.code === code);
    if (idx !== -1 && courses[idx].enrolledCount > 0) {
      courses[idx].enrolledCount -= 1;
      UniRegStore.saveCourses(courses);
    }

    showMsg(`${code} has been dropped from your schedule and its seat has been released.`);
    renderSchedule();
  };

  if (topbarSearch) {
    topbarSearch.addEventListener("input", renderSchedule);
  }

  renderSchedule();
}
