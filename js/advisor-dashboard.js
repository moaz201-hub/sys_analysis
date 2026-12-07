if (UniRegLayout.init("advisor", "Advisor Dashboard")) {
  const msgBox = document.getElementById("advisorMsg");
  const reqBody = document.getElementById("requestsTableBody");
  const reqFilter = document.getElementById("reqStatusFilter");
  const sentAlertsBody = document.getElementById("sentAlertsBody");
  const topbarSearch = document.getElementById("topbarSearch");

  function showMsg(text, isError = false) {
    msgBox.textContent = text;
    msgBox.className = isError ? "msg error" : "msg ok";
    msgBox.hidden = false;
  }

  function renderDashboard() {
    const requests = UniRegStore.getRequests();
    const alerts = UniRegStore.getAlerts();
    const statusFilter = reqFilter.value;
    const query = (topbarSearch ? topbarSearch.value : "").trim().toLowerCase();

    document.getElementById("advPending").textContent = requests.filter((r) => r.status === "Pending").length;
    document.getElementById("advApproved").textContent = requests.filter((r) => r.status === "Approved").length;
    document.getElementById("advRejected").textContent = requests.filter((r) => r.status === "Rejected").length;
    document.getElementById("advAlerts").textContent = alerts.length;

    const filtered = requests.filter((r) => {
      const matchStatus = statusFilter === "ALL" || r.status === statusFilter;
      const matchQuery =
        !query ||
        r.studentName.toLowerCase().includes(query) ||
        r.courseCode.toLowerCase().includes(query) ||
        r.courseName.toLowerCase().includes(query);
      return matchStatus && matchQuery;
    });

    if (filtered.length === 0) {
      reqBody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--muted);">No registration requests match the current filter.</td></tr>`;
    } else {
      reqBody.innerHTML = filtered
        .map((r) => {
          const stCls = r.status.toLowerCase();
          const isPending = r.status === "Pending";
          return `
            <tr>
              <td><span class="pill neutral">${r.id}</span></td>
              <td><strong>${r.studentName}</strong><small>${r.studentId}</small></td>
              <td><span class="pill code">${r.courseCode}</span> ${r.courseName}<small>${r.credits} Cr.</small></td>
              <td><span class="pill eligible">${r.prereqStatus}</span></td>
              <td>${r.date}<small>${r.note || "-"}</small></td>
              <td><span class="pill ${stCls}">${r.status}</span></td>
              <td>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn success sm" ${isPending ? "" : "disabled"} onclick="decideRequest('${r.id}', 'Approved')">Approve</button>
                  <button type="button" class="btn danger sm" ${isPending ? "" : "disabled"} onclick="decideRequest('${r.id}', 'Rejected')">Reject</button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    sentAlertsBody.innerHTML = alerts
      .map(
        (a) => `
        <tr>
          <td>${a.date}</td>
          <td><strong>${a.studentName}</strong><small>${a.studentId}</small></td>
          <td>${a.title}</td>
          <td>${a.message}</td>
          <td><span class="pill ${a.read ? "neutral" : "open"}">${a.read ? "Read" : "Unread"}</span></td>
        </tr>
      `
      )
      .join("");
  }

  window.decideRequest = function (id, decision) {
    const requests = UniRegStore.getRequests();
    const idx = requests.findIndex((r) => r.id === id);
    if (idx === -1) return;

    requests[idx].status = decision;
    UniRegStore.saveRequests(requests);

    const req = requests[idx];
    if (req.studentId === "202604819") {
      let enrollments = UniRegStore.getEnrollments();
      if (decision === "Approved" && !enrollments.some((e) => e.code === req.courseCode)) {
        enrollments.push({ code: req.courseCode, status: "Approved", requestedAt: req.date });
        const courses = UniRegStore.getCourses();
        const cIdx = courses.findIndex((c) => c.code === req.courseCode);
        if (cIdx !== -1) {
          courses[cIdx].enrolledCount += 1;
          UniRegStore.saveCourses(courses);
        }
      } else if (decision === "Rejected") {
        enrollments = enrollments.filter((e) => e.code !== req.courseCode);
      }
      UniRegStore.saveEnrollments(enrollments);
    }

    const alerts = UniRegStore.getAlerts();
    alerts.unshift({
      id: `ALT-${Date.now().toString().slice(-4)}`,
      studentId: req.studentId,
      studentName: req.studentName,
      from: "Dr. Elena Vance",
      title: `Registration ${decision}: ${req.courseCode}`,
      message: `Your request for ${req.courseCode} (${req.courseName}) has been ${decision.toLowerCase()}.`,
      date: new Date().toISOString().slice(0, 10),
      read: false
    });
    UniRegStore.saveAlerts(alerts);

    UniRegLayout.init("advisor", "Advisor Dashboard");
    showMsg(`Request ${id} (${req.courseCode}) marked as ${decision}.`);
    renderDashboard();
  };

  window.sendAdvisorAlert = function () {
    const studentSelect = document.getElementById("alertStudent");
    const studentId = studentSelect.value;
    const studentName = studentSelect.options[studentSelect.selectedIndex].text.split(" (")[0];
    const title = document.getElementById("alertTitle").value.trim();
    const message = document.getElementById("alertMessage").value.trim();

    if (!title || !message) {
      return showMsg("Please provide both an alert title and message.", true);
    }

    const alerts = UniRegStore.getAlerts();
    alerts.unshift({
      id: `ALT-${Date.now().toString().slice(-4)}`,
      studentId,
      studentName,
      from: "Dr. Elena Vance",
      title,
      message,
      date: new Date().toISOString().slice(0, 10),
      read: false
    });
    UniRegStore.saveAlerts(alerts);

    document.getElementById("alertForm").reset();
    UniRegLayout.init("advisor", "Advisor Dashboard");
    showMsg(`Academic alert sent to ${studentName}.`);
    renderDashboard();
  };

  reqFilter.addEventListener("change", renderDashboard);
  if (topbarSearch) {
    topbarSearch.addEventListener("input", renderDashboard);
  }

  renderDashboard();
}
