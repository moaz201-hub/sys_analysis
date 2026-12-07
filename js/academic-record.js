if (UniRegLayout.init("record", "Academic Record")) {
  const gradePoints = {
    "A+": 4.0, "A": 4.0, "A-": 3.7,
    "B+": 3.3, "B": 3.0, "B-": 2.7,
    "C+": 2.3, "C": 2.0, "C-": 1.7,
    "D+": 1.3, "D": 1.0, "F": 0.0
  };

  function termGpa(courses) {
    let hours = 0;
    let total = 0;
    courses.forEach((c) => {
      hours += c.credits;
      total += (gradePoints[c.grade] || 0) * c.credits;
    });
    return hours === 0 ? 0 : total / hours;
  }

  function cumulative(termList) {
    const latest = {};
    termList.forEach((t) => {
      t.courses.forEach((c) => {
        latest[c.code] = c;
      });
    });

    let hours = 0;
    let earned = 0;
    let total = 0;
    Object.values(latest).forEach((course) => {
      hours += course.credits;
      total += (gradePoints[course.grade] || 0) * course.credits;
      if (course.grade !== "F") earned += course.credits;
    });

    return {
      gpa: hours === 0 ? 0 : total / hours,
      earned
    };
  }

  function showSummary() {
    const terms = UniRegStore.getTerms();
    const settings = UniRegStore.getSettings();
    const totalRequired = settings.totalRequiredCredits || 128;
    const enrolled = UniRegStore.getEnrolledCoursesDetails();

    const result = cumulative(terms);
    const registered = enrolled.reduce((sum, c) => sum + c.credits, 0);
    const remaining = Math.max(0, totalRequired - result.earned - registered);

    document.getElementById("gpa").textContent = result.gpa.toFixed(2);
    document.getElementById("earned").textContent = result.earned;
    document.getElementById("registered").textContent = registered;
    document.getElementById("remaining").textContent = remaining;
    document.getElementById("requiredSub").textContent = `Out of ${totalRequired} required`;
  }

  function showCurrentCourses() {
    const enrolled = UniRegStore.getEnrolledCoursesDetails();
    const tbody = document.getElementById("currentBody");

    if (enrolled.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--muted);">No courses currently registered for this term.</td></tr>`;
      return;
    }

    tbody.innerHTML = enrolled
      .map((c) => {
        const cls = c.enrollmentStatus === "Pending" ? "pending" : "approved";
        return `
          <tr>
            <td><span class="pill code">${c.code}</span></td>
            <td><strong>${c.name}</strong><small>${c.deptName}</small></td>
            <td>${c.credits}</td>
            <td><span class="pill ${cls}">${c.enrollmentStatus}</span></td>
          </tr>
        `;
      })
      .join("");
  }

  function showHistory() {
    const terms = UniRegStore.getTerms();
    const selected = document.getElementById("termFilter").value;
    const query = (document.getElementById("topbarSearch")?.value || "").trim().toLowerCase();
    let html = "";

    terms.forEach((term, i) => {
      if (selected !== "all" && Number(selected) !== i) return;

      const filteredCourses = term.courses.filter(
        (c) => !query || c.code.toLowerCase().includes(query) || c.title.toLowerCase().includes(query)
      );
      if (filteredCourses.length === 0 && query) return;

      let hours = 0;
      const rows = filteredCourses
        .map((c) => {
          hours += c.credits;
          const cls = c.grade === "F" ? "failed" : "";
          return `
            <tr class="${cls}">
              <td><span class="pill code">${c.code}</span></td>
              <td>${c.title}</td>
              <td>${c.credits}</td>
              <td><strong>${c.grade}</strong></td>
            </tr>
          `;
        })
        .join("");

      const cum = cumulative(terms.slice(0, i + 1));

      html += `
        <div class="term">
          <h3>${term.name}</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Code</th><th>Course</th><th>Credits</th><th>Grade</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <p class="term-info">
            Hours: ${hours} | Term GPA: <strong>${termGpa(term.courses).toFixed(2)}</strong> | Cumulative GPA: <strong>${cum.gpa.toFixed(2)}</strong>
          </p>
        </div>
      `;
    });

    document.getElementById("history").innerHTML =
      html || `<div class="box-body" style="color:var(--muted);">No matching records found.</div>`;
  }

  function fillTermFilter() {
    const terms = UniRegStore.getTerms();
    const select = document.getElementById("termFilter");
    select.innerHTML =
      `<option value="all">All terms</option>` +
      terms.map((t, i) => `<option value="${i}">${t.name}</option>`).join("");
    select.addEventListener("change", showHistory);
  }

  const topbarSearch = document.getElementById("topbarSearch");
  if (topbarSearch) {
    topbarSearch.addEventListener("input", showHistory);
  }

  showSummary();
  showCurrentCourses();
  fillTermFilter();
  showHistory();
}
