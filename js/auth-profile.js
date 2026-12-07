UniRegLayout.init("auth", "Account & Profile");

function handleAuth(action) {
  const $ = (id) => document.getElementById(id);
  const users = UniRegStore.getUsers();
  const msg = $("authMsg");

  const showMsg = (text) => {
    msg.textContent = text;
    msg.className = "msg error";
    msg.hidden = false;
  };
  const mark = (ids) => ids.forEach((i) => $(i).classList.add("invalid"));
  document.querySelectorAll("#authSection input").forEach((i) => i.classList.remove("invalid"));
  msg.hidden = true;

  if (action === "show-login" || action === "show-register") {
    const isLogin = action === "show-login";
    $("loginForm").hidden = !isLogin;
    $("registerForm").hidden = isLogin;
    $("tabLogin").classList.toggle("active", isLogin);
    $("tabRegister").classList.toggle("active", !isLogin);
    $("tabLogin").setAttribute("aria-selected", isLogin);
    $("tabRegister").setAttribute("aria-selected", !isLogin);
    return;
  }

  if (action === "login") {
    const id = $("loginUser").value.trim().toLowerCase();
    const pass = $("loginPass").value;
    if (!id || !pass) {
      mark(["loginUser", "loginPass"]);
      return showMsg("Enter your email or ID and your password.");
    }
    const user = users.find((u) => u.email.toLowerCase() === id || u.studentId.toLowerCase() === id);
    if (!user || user.password !== pass) {
      return showMsg("Email / ID or password is incorrect.");
    }
    UniRegStore.setCurrentUserId(user.studentId);
    $("loginForm").reset();
    UniRegLayout.init("auth", "Account & Profile");
    return handleAuth("init");
  }

  if (action === "register") {
    const name = $("regName").value.trim();
    const studentId = $("regId").value.trim();
    const email = $("regEmail").value.trim();
    const department = $("regDept").value;
    const level = $("regLevel").value;
    const pass = $("regPass").value;
    const pass2 = $("regPass2").value;

    if (name.length < 3) { mark(["regName"]); return showMsg("Enter your full name."); }
    if (!/^\d{6,12}$/.test(studentId)) { mark(["regId"]); return showMsg("Student ID must be 6-12 digits."); }
    if (!/^\S+@\S+\.\S+$/.test(email)) { mark(["regEmail"]); return showMsg("Enter a valid email address."); }
    if (pass.length < 6) { mark(["regPass"]); return showMsg("Password must be at least 6 characters."); }
    if (pass !== pass2) { mark(["regPass2"]); return showMsg("Passwords do not match."); }
    if (users.some((u) => u.studentId === studentId || u.email.toLowerCase() === email.toLowerCase())) {
      return showMsg("An account with this student ID or email already exists.");
    }

    users.push({
      name,
      studentId,
      email,
      password: pass,
      phone: "",
      department: department || "Computer Science",
      level: level || "Level 1",
      role: "student"
    });
    UniRegStore.saveUsers(users);
    UniRegStore.setCurrentUserId(studentId);
    $("registerForm").reset();
    UniRegLayout.init("auth", "Account & Profile");
    return handleAuth("init");
  }

  if (action === "logout") {
    UniRegStore.setCurrentUserId(null);
    UniRegLayout.init("auth", "Account & Profile");
    return handleAuth("init");
  }

  if (action === "init") {
    const user = UniRegStore.getCurrentUser();
    const loggedIn = Boolean(user);
    $("authSection").hidden = loggedIn;
    $("profileSection").hidden = !loggedIn;
    if (!loggedIn) {
      handleAuth("show-login");
    } else {
      handleProfile("load");
    }
  }
}

function handleProfile(action) {
  const $ = (id) => document.getElementById(id);
  const users = UniRegStore.getUsers();
  const currentId = UniRegStore.getCurrentUserId();
  const index = users.findIndex((u) => u.studentId === currentId);
  if (index === -1) return;
  const user = users[index];
  const msg = $("profileMsg");

  const setMode = (editing) => {
    $("profileView").hidden = editing;
    $("profileForm").hidden = !editing;
    $("editBtn").hidden = editing;
  };

  if (action === "load" || action === "cancel") {
    const initials = user.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    const dash = (v) => v || "-";
    const roleCfg = UniRegStore.ROLE_ACCESS[user.role || "student"] || UniRegStore.ROLE_ACCESS.student;
    $("portalHomeBtn").href = roleCfg.home;
    $("pAvatar").textContent = initials;
    $("pName").textContent = user.name;
    $("pSub").textContent = `${(user.role || "student").toUpperCase()} | ${dash(user.department)}`;
    $("vName").textContent = user.name;
    $("vId").textContent = user.studentId;
    $("vEmail").textContent = user.email;
    $("vPhone").textContent = dash(user.phone);
    $("vDept").textContent = dash(user.department);
    $("vLevel").textContent = dash(user.level);
    setMode(false);
    if (action === "load") msg.hidden = true;
    return;
  }

  if (action === "edit") {
    $("eName").value = user.name;
    $("eId").value = user.studentId;
    $("eEmail").value = user.email;
    $("ePhone").value = user.phone || "";
    $("eDept").value = user.department || "";
    $("eLevel").value = user.level || "";
    $("ePass").value = "";
    msg.hidden = true;
    setMode(true);
    return;
  }

  if (action === "save") {
    const name = $("eName").value.trim();
    const email = $("eEmail").value.trim();
    const phone = $("ePhone").value.trim();
    const pass = $("ePass").value;
    let error = "";

    if (name.length < 3) error = "Enter your full name.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) error = "Enter a valid email address.";
    else if (phone && !/^[+\d][\d\s-]{6,}$/.test(phone)) error = "Enter a valid phone number.";
    else if (pass && pass.length < 6) error = "New password must be at least 6 characters.";
    else if (users.some((u, i) => i !== index && u.email.toLowerCase() === email.toLowerCase())) {
      error = "This email is used by another account.";
    }

    if (error) {
      msg.textContent = error;
      msg.className = "msg error";
      msg.hidden = false;
      return;
    }

    Object.assign(user, {
      name,
      email,
      phone,
      department: $("eDept").value,
      level: $("eLevel").value
    });
    if (pass) user.password = pass;
    users[index] = user;
    UniRegStore.saveUsers(users);
    UniRegLayout.init("auth", "Account & Profile");
    handleProfile("load");
    msg.textContent = "Profile updated successfully.";
    msg.className = "msg ok";
    msg.hidden = false;
  }
}

handleAuth("init");
