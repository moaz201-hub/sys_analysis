if (UniRegLayout.init("admin-settings", "Registration Settings")) {
  const msgBox = document.getElementById("settingsMsg");
  const regToggleBtn = document.getElementById("regToggleBtn");
  const regStatusPill = document.getElementById("regStatusPill");
  const maxCreditsInput = document.getElementById("maxCreditsInput");
  const defaultCapInput = document.getElementById("defaultCapInput");
  const bannerTextInput = document.getElementById("bannerTextInput");
  const capacityTableBody = document.getElementById("capacityTableBody");
  const topbarSearch = document.getElementById("topbarSearch");

  function showMsg(text, isError = false) {
    msgBox.textContent = text;
    msgBox.className = isError ? "msg error" : "msg ok";
    msgBox.hidden = false;
  }

  function renderSettings() {
    const settings = UniRegStore.getSettings();
    regToggleBtn.classList.toggle("on", settings.registrationOpen);
    regToggleBtn.setAttribute("aria-pressed", settings.registrationOpen);
    regStatusPill.textContent = settings.registrationOpen ? "Registration Open" : "Registration Closed";
    regStatusPill.className = settings.registrationOpen ? "pill open" : "pill full";

    maxCreditsInput.value = settings.maxCredits;
    defaultCapInput.value = settings.defaultCapacity;
    bannerTextInput.value = settings.bannerText;
  }

  function renderCapacities() {
    const courses = UniRegStore.getCourses();
    const query = (topbarSearch ? topbarSearch.value : "").trim().toLowerCase();
    const filtered = courses.filter(
      (c) => !query || c.code.toLowerCase().includes(query) || c.name.toLowerCase().includes(query)
    );

    capacityTableBody.innerHTML = filtered
      .map(
        (c) => `
        <tr>
          <td><span class="pill code">${c.code}</span></td>
          <td><strong>${c.name}</strong><small>${c.days} · ${c.time}</small></td>
          <td>${c.instructor}</td>
          <td>${c.enrolledCount} students</td>
          <td>
            <input type="number" class="control" id="cap-${c.code}" value="${c.seatsTotal}" min="${Math.max(1, c.enrolledCount)}" max="300" style="width:100px;">
          </td>
          <td>
            <button type="button" class="btn primary sm" onclick="updateSectionCapacity('${c.code}')">Update Seats</button>
          </td>
        </tr>
      `
      )
      .join("");
  }

  window.toggleRegPeriod = function () {
    const settings = UniRegStore.getSettings();
    settings.registrationOpen = !settings.registrationOpen;
    UniRegStore.saveSettings(settings);
    renderSettings();
    showMsg(`Student registration period is now ${settings.registrationOpen ? "OPEN" : "CLOSED"}.`);
  };

  window.saveGlobalSettings = function () {
    const settings = UniRegStore.getSettings();
    const maxCredits = Number(maxCreditsInput.value);
    const defaultCapacity = Number(defaultCapInput.value);
    const bannerText = bannerTextInput.value.trim();

    if (maxCredits < 9 || maxCredits > 24 || defaultCapacity < 5) {
      return showMsg("Please enter valid credit and capacity limits.", true);
    }

    settings.maxCredits = maxCredits;
    settings.defaultCapacity = defaultCapacity;
    settings.bannerText = bannerText || settings.bannerText;
    UniRegStore.saveSettings(settings);
    renderSettings();
    showMsg("Global registration settings saved.");
  };

  window.applyDefaultCapacityToAll = function () {
    const defaultCap = Number(defaultCapInput.value);
    if (defaultCap < 5) return showMsg("Default capacity must be at least 5.", true);

    const courses = UniRegStore.getCourses().map((c) => ({
      ...c,
      seatsTotal: Math.max(defaultCap, c.enrolledCount)
    }));
    UniRegStore.saveCourses(courses);
    renderCapacities();
    showMsg(`Updated all sections to at least ${defaultCap} seats.`);
  };

  window.updateSectionCapacity = function (code) {
    const input = document.getElementById(`cap-${code}`);
    const newCap = Number(input.value);
    const courses = UniRegStore.getCourses();
    const idx = courses.findIndex((c) => c.code === code);
    if (idx === -1) return;

    if (newCap < courses[idx].enrolledCount) {
      return showMsg(`Capacity cannot be lower than currently enrolled students (${courses[idx].enrolledCount}).`, true);
    }

    courses[idx].seatsTotal = newCap;
    UniRegStore.saveCourses(courses);
    renderCapacities();
    showMsg(`Maximum seat capacity for ${code} updated to ${newCap}.`);
  };

  if (topbarSearch) {
    topbarSearch.addEventListener("input", renderCapacities);
  }

  renderSettings();
  renderCapacities();
}
