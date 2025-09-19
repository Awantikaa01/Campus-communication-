// ================================
// AUTH FUNCTIONS (Login & Signup)
// ================================
function signup() {
  const name = document.getElementById("signupName").value;
  const user = document.getElementById("signupUser").value;
  const pass = document.getElementById("signupPass").value;
  const role = document.getElementById("signupRole").value;
  const course = document.getElementById("signupCourse").value;
  const dept = document.getElementById("signupDept").value;
  const year = document.getElementById("signupYear").value;

  if (name && user && pass) {
    localStorage.setItem(
      user,
      JSON.stringify({ name, pass, role, course, dept, year })
    );
    alert("Signup successful! Please login.");
    toggleSignup();
  } else {
    alert("Please fill all fields");
  }
}

function login() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;
  const data = JSON.parse(localStorage.getItem(user));

  if (data && data.pass === pass) {
    localStorage.setItem("currentUser", JSON.stringify(data));
    alert("Login successful!");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid credentials!");
  }
}

function toggleSignup() {
  const loginBox = document.getElementById("login-box");
  const signupBox = document.getElementById("signup-box");
  loginBox.style.display =
    loginBox.style.display === "none" ? "block" : "none";
  signupBox.style.display =
    signupBox.style.display === "none" ? "block" : "none";
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// ================================
// DASHBOARD LOADER
// ================================
window.onload = function () {
  // Check if we are on dashboard.html
  if (document.getElementById("userName")) {
    const currentUserKey = localStorage.getItem("currentUser");
    if (!currentUserKey) return (window.location.href = "index.html");

    const currentUser = JSON.parse(currentUserKey);

    // Fill user info
    document.getElementById("userName").textContent = currentUser.name;
    document.getElementById("userDept").textContent = currentUser.dept;
    document.getElementById("userYear").textContent = currentUser.year;
    document.getElementById("userCourse").textContent = currentUser.course;

    if (document.getElementById("userRole")) {
      document.getElementById("userRole").textContent = currentUser.role;
    }

    // Quick Events
    let events = JSON.parse(localStorage.getItem("events")) || [];
    const eventPreview = document.getElementById("eventPreview");
    if (eventPreview) {
      eventPreview.innerHTML = "";
      events.slice(-3).forEach((e) => {
        const li = document.createElement("li");
        li.textContent = `[${e.dept}] ${e.title} – ${e.date}`;
        eventPreview.appendChild(li);
      });
    }

    // Quick Notices / Teacher Info
    let teacherInfos = JSON.parse(localStorage.getItem("teacherInfos")) || [];
    const noticePreview = document.getElementById("noticePreview");
    if (noticePreview) {
      noticePreview.innerHTML = "";
      teacherInfos.slice(-3).forEach((i) => {
        const li = document.createElement("li");
        li.textContent = `[${i.dept}] ${i.text}`;
        noticePreview.appendChild(li);
      });
    }
  }
};

// ================================
// EMERGENCY ALERT FUNCTION
// ================================
function showEmergency() {
  const emergencyMessage = document.getElementById("emergencyMessage");
  emergencyMessage.style.display = "block";
  emergencyMessage.textContent = "🚨 Connecting to Campus Security...";

  // Hide message after 5 seconds
  setTimeout(() => {
    emergencyMessage.style.display = "none";
    emergencyMessage.textContent = "";
  }, 5000);
}


// ================================
// NOTIFICATION SYSTEM
// ================================
function showNotification(message) {
  const popup = document.getElementById("notificationPopup");
  popup.textContent = message;
  popup.style.display = "block";

  // Hide after 4 sec
  setTimeout(() => {
    popup.style.display = "none";
  }, 4000);
}

// Show notifications when new data is added
function checkForUpdates() {
  const lastEventCount = localStorage.getItem("lastEventCount") || 0;
  const lastNoticeCount = localStorage.getItem("lastNoticeCount") || 0;
  const lastChatCount = localStorage.getItem("lastChatCount") || 0;

  const events = JSON.parse(localStorage.getItem("events")) || [];
  const notices = JSON.parse(localStorage.getItem("teacherInfos")) || [];
  const chats = JSON.parse(localStorage.getItem("groupMessages")) || [];

  if (events.length > lastEventCount) {
    showNotification("📅 New Event Added!");
  }
  if (notices.length > lastNoticeCount) {
    showNotification("📢 New Notice Posted!");
  }
  if (chats.length > lastChatCount) {
    showNotification("💬 New Chat Message!");
  }

  // Update stored counts
  localStorage.setItem("lastEventCount", events.length);
  localStorage.setItem("lastNoticeCount", notices.length);
  localStorage.setItem("lastChatCount", chats.length);
}

// Manual trigger on 🔔 button click
document.getElementById("notifBtn").addEventListener("click", () => {
  showNotification("🔔 No new updates right now");
});

// Auto-check every 5 sec
setInterval(checkForUpdates, 5000);


// ================================
// SIMPLE CHATBOT
// ================================
const chatbotBtn = document.getElementById("chatbotBtn");
const chatbotWindow = document.getElementById("chatbotWindow");
const closeBot = document.getElementById("closeBot");
const chatInput = document.getElementById("chatInput");
const sendChat = document.getElementById("sendChat");
const chatMessages = document.getElementById("chatbotMessages");

chatbotBtn.onclick = () => chatbotWindow.style.display = "flex";
closeBot.onclick = () => chatbotWindow.style.display = "none";

function addMessage(sender, text) {
  const p = document.createElement("p");
  p.textContent = text;
  p.classList.add(sender);
  chatMessages.appendChild(p);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function botReply(userMsg) {
  const msg = userMsg.toLowerCase();

  if (msg.includes("event")) {
    addMessage("bot", "📅 Upcoming events: " + (localStorage.getItem("events") || "No events yet."));
  } else if (msg.includes("notice")) {
    addMessage("bot", "📢 Latest notices: " + (localStorage.getItem("teacherInfos") || "No notices yet."));
  } else if (msg.includes("emergency")) {
    addMessage("bot", "🚨 Contact campus security: 100 | Ambulance: 108");
  } else if (msg.includes("hello") || msg.includes("hi")) {
    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
    addMessage("bot", `Hello ${currentUser.name || "Student"}! How can I help you?`);
  } else {
    addMessage("bot", "🤖 I didn’t get that. Try asking about 'events', 'notices', or 'emergency'.");
  }
}

sendChat.onclick = () => {
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage("user", text);
  botReply(text);
  chatInput.value = "";
};
