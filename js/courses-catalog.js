if (UniRegLayout.init("catalog", "Courses Catalog")) {
  const tableBody = document.getElementById("courseTableBody");
  const emptyState = document.getElementById("emptyState");
  const resultsCount = document.getElementById("resultsCount");

  const catalogSearch = document.getElementById("catalogSearch");
  const topbarSearch = document.getElementById("topbarSearch");
  const deptFilter = document.getElementById("deptFilter");
  const dayFilter = document.getElementById("dayFilter");
  const timeFilter = document.getElementById("timeFilter");
  const openOnlyFilter = document.getElementById("openOnlyFilter");
  const resetBtn = document.getElementById("resetFilters");

  function getSeatBadge(available, total) {
    if (available <= 0) return `<span class="pill full"><span class="dot"></span> Full (0/${total})</span>`;
    if (available <= 5) return `<span class="pill low"><span class="dot"></span> ${available} / ${total} left</span>`;
    return `<span class="pill open"><span class="dot"></span> ${available} / ${total} open</span>`;
  }

  function renderCourses(list, totalCount) {
    const enrolledCodes = UniRegStore.getEnrollments().map((e) => e.code);
    resultsCount.textContent = `Showing ${list.length} of ${totalCount} courses`;

    if (list.length === 0) {
      tableBody.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    tableBody.innerHTML = list
      .map((course) => {
        const available = Math.max(0, course.seatsTotal - course.enrolledCount);
        const isFull = available === 0;
        const isEnrolled = enrolledCodes.includes(course.code);

        let actionBtn = `<button type="button" class="btn primary sm" onclick="selectCourse('${course.code}')">+ Register</button>`;
        if (isEnrolled) {
          actionBtn = `<span class="pill approved">Enrolled</span>`;
        } else if (isFull) {
          actionBtn = `<button type="button" class="btn sm" disabled>Section Full</button>`;
        }

        return `
          <tr>
            <td><span class="pill code">${course.code}</span></td>
            <td>
              <strong>${course.name}</strong>
              <small>${course.deptName} · Room ${course.room || "TBA"}</small>
            </td>
            <td>${course.credits} Cr.</td>
            <td><span class="pill neutral">${course.prerequisite || "None"}</span></td>
            <td>${course.instructor}</td>
            <td>
              <strong>${course.days}</strong>
              <small>${course.time}</small>
            </td>
            <td>${getSeatBadge(available, course.seatsTotal)}</td>
            <td>${actionBtn}</td>
          </tr>
        `;
      })
      .join("");
  }

  try {
    const saved = JSON.parse(localStorage.getItem("unireg_catalog_filters") || "null");
    if (saved) {
      catalogSearch.value = saved.query || "";
      if (topbarSearch) topbarSearch.value = saved.query || "";
      deptFilter.value = saved.dept || "ALL";
      dayFilter.value = saved.day || "ALL";
      timeFilter.value = saved.period || "ALL";
      openOnlyFilter.checked = Boolean(saved.openOnly);
    }
  } catch (e) {}

  function applyFilters() {
    const courses = UniRegStore.getCourses();
    const query = catalogSearch.value.trim().toLowerCase();
    const dept = deptFilter.value;
    const day = dayFilter.value;
    const period = timeFilter.value;
    const openOnly = openOnlyFilter.checked;

    const filtered = courses.filter((c) => {
      const available = Math.max(0, c.seatsTotal - c.enrolledCount);
      const matchesQuery =
        !query ||
        c.code.toLowerCase().includes(query) ||
        c.name.toLowerCase().includes(query) ||
        c.instructor.toLowerCase().includes(query);

      const matchesDept = dept === "ALL" || c.dept === dept;
      const matchesDay = day === "ALL" || c.days === day;
      const matchesTime = period === "ALL" || c.period === period;
      const matchesSeats = !openOnly || available > 0;

      return matchesQuery && matchesDept && matchesDay && matchesTime && matchesSeats;
    });

    try {
      localStorage.setItem("unireg_catalog_filters", JSON.stringify({
        query: catalogSearch.value,
        dept,
        day,
        period,
        openOnly
      }));
    } catch (e) {}
    renderCourses(filtered, courses.length);
  }

  catalogSearch.addEventListener("input", () => {
    if (topbarSearch) topbarSearch.value = catalogSearch.value;
    applyFilters();
  });

  if (topbarSearch) {
    topbarSearch.addEventListener("input", () => {
      catalogSearch.value = topbarSearch.value;
      applyFilters();
    });
  }

  [deptFilter, dayFilter, timeFilter, openOnlyFilter].forEach((el) =>
    el.addEventListener("change", applyFilters)
  );

  resetBtn.addEventListener("click", () => {
    catalogSearch.value = "";
    if (topbarSearch) topbarSearch.value = "";
    deptFilter.value = "ALL";
    dayFilter.value = "ALL";
    timeFilter.value = "ALL";
    openOnlyFilter.checked = false;
    applyFilters();
  });

  window.selectCourse = function (code) {
    window.location.href = UniRegStore.withSession(`file:///home/moaz/Downloads/sa2/t3/course-registration.html?add=${encodeURIComponent(code)}`);
  };

  applyFilters();
}
