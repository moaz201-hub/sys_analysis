if (UniRegLayout.init("registration", "Course Registration")) {
  const tableBody = document.getElementById("regTableBody");
  const msgBox = document.getElementById("enrollmentMessage");
  const statCredits = document.getElementById("statCredits");
  const statCourses = document.getElementById("statCourses");
  const statAvailable = document.getElementById("statAvailable");
  const completedHint = document.getElementById("completedHint");
  const topbarSearch = document.getElementById("topbarSearch");

  function showMessage(text, isError = false) {
    msgBox.textContent = text;
    msgBox.className = isError ? "msg error" : "msg ok";
    msgBox.hidden = false;
  }

  function hasTimeConflict(course, enrolledList) {
    return enrolledList.some((e) => {
      if (e.time !== course.time) return false;
      const daysA = e.days.split("/");
      const daysB = course.days.split("/");
      return daysA.some((d) => daysB.includes(d));
    });
  }

  function renderRegistration() {
    const courses = UniRegStore.getCourses();
    const settings = UniRegStore.getSettings();
    const enrollments = UniRegStore.getEnrollments();
    const enrolledDetails = UniRegStore.getEnrolledCoursesDetails();
    const completed = UniRegStore.getCompletedCourseCodes();
    const query = (topbarSearch ? topbarSearch.value : "").trim().toLowerCase();

    const totalCredits = enrolledDetails.reduce((sum, c) => sum + c.credits, 0);
    const eligibleCount = courses.filter(
      (c) =>
        !enrollments.some((e) => e.code === c.code) &&
        UniRegStore.isCourseEligible(c) &&
        c.seatsTotal - c.enrolledCount > 0
    ).length;

    statCredits.innerHTML = `${totalCredits} <small>/ ${settings.maxCredits}</small>`;
    statCourses.textContent = enrollments.length;
    statAvailable.textContent = eligibleCount;
    completedHint.textContent = `Completed courses: ${completed.join(", ")}`;

    const filtered = courses.filter(
      (c) =>
        !query ||
        c.code.toLowerCase().includes(query) ||
        c.name.toLowerCase().includes(query)
    );

    tableBody.innerHTML = filtered
      .map((course) => {
        const isEnrolled = enrollments.some((e) => e.code === course.code);
        const isEligible = UniRegStore.isCourseEligible(course);
        const availableSeats = Math.max(0, course.seatsTotal - course.enrolledCount);
        const isFull = availableSeats === 0;
        const conflict = !isEnrolled && hasTimeConflict(course, enrolledDetails);

        let statusBadge = `<span class="pill eligible">Eligible</span>`;
        if (isEnrolled) statusBadge = `<span class="pill approved">Enrolled</span>`;
        else if (!isEligible) statusBadge = `<span class="pill not-eligible">Missing ${course.prerequisite}</span>`;
        else if (conflict) statusBadge = `<span class="pill low">Time Conflict</span>`;
        else if (isFull) statusBadge = `<span class="pill full">Section Full</span>`;

        const disabled = !settings.registrationOpen || isEnrolled || !isEligible || isFull || conflict;
        let btnLabel = "Enroll";
        if (!settings.registrationOpen) btnLabel = "Closed";
        else if (isEnrolled) btnLabel = "Enrolled";
        else if (!isEligible) btnLabel = "Locked";
        else if (isFull) btnLabel = "Full";
        else if (conflict) btnLabel = "Conflict";

        return `
          <tr>
            <td><span class="pill code">${course.code}</span></td>
            <td>
              <strong>${course.name}</strong>
              <small>${course.deptName} · ${course.instructor}</small>
            </td>
            <td>${course.credits}</td>
            <td><span class="pill neutral">${course.prerequisite || "None"}</span></td>
            <td><strong>${course.days}</strong><small>${course.time}</small></td>
            <td>${availableSeats} / ${course.seatsTotal}</td>
            <td>${statusBadge}</td>
            <td>
              <button type="button" class="btn primary sm" ${disabled ? "disabled" : ""} onclick="enrollCourse('${course.code}')">
                ${btnLabel}
              </button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  window.enrollCourse = function (code) {
    const settings = UniRegStore.getSettings();
    if (!settings.registrationOpen) {
      return showMessage("Registration is currently closed by Administration.", true);
    }

    const courses = UniRegStore.getCourses();
    const courseIdx = courses.findIndex((c) => c.code === code);
    if (courseIdx === -1) return;
    const course = courses[courseIdx];

    const enrollments = UniRegStore.getEnrollments();
    if (enrollments.some((e) => e.code === code)) {
      return showMessage(`${code} is already in your schedule.`, true);
    }

    if (!UniRegStore.isCourseEligible(course)) {
      return showMessage(
        `Cannot enroll in ${code}: prerequisite ${course.prerequisite} has not been completed.`,
        true
      );
    }

    if (course.enrolledCount >= course.seatsTotal) {
      return showMessage(`Cannot enroll in ${code}: section is full.`, true);
    }

    const enrolledDetails = UniRegStore.getEnrolledCoursesDetails();
    if (hasTimeConflict(course, enrolledDetails)) {
      return showMessage(`Time conflict detected with another course at ${course.days} ${course.time}.`, true);
    }

    const currentCredits = enrolledDetails.reduce((sum, c) => sum + c.credits, 0);
    if (currentCredits + course.credits > settings.maxCredits) {
      return showMessage(
        `Credit limit exceeded (${currentCredits + course.credits} / ${settings.maxCredits} credits).`,
        true
      );
    }

    const today = new Date().toISOString().slice(0, 10);
    enrollments.push({ code: course.code, status: "Approved", requestedAt: today });
    UniRegStore.saveEnrollments(enrollments);

    courses[courseIdx].enrolledCount += 1;
    UniRegStore.saveCourses(courses);

    const user = UniRegStore.getCurrentUser();
    const requests = UniRegStore.getRequests();
    requests.unshift({
      id: `REQ-${Date.now().toString().slice(-4)}`,
      studentId: user ? user.studentId : "202604819",
      studentName: user ? user.name : "Marwan Rivera",
      courseCode: course.code,
      courseName: course.name,
      credits: course.credits,
      prereqStatus: "Eligible",
      status: "Approved",
      date: today,
      note: "Self-enrolled (prerequisites verified)."
    });
    UniRegStore.saveRequests(requests);

    showMessage(`Enrolled in ${course.code} - ${course.name}. Added to your schedule.`);
    renderRegistration();
  };

  if (topbarSearch) {
    topbarSearch.addEventListener("input", renderRegistration);
  }

  renderRegistration();

  const params = new URLSearchParams(window.location.search);
  const addCode = params.get("add");
  if (addCode) {
    const courses = UniRegStore.getCourses();
    const target = courses.find((c) => c.code === addCode);
    if (target) {
      showMessage(`Selected ${target.code} - ${target.name} from catalog. Click "Enroll" in the table below to confirm.`);
    }
  }
}
