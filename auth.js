const API = "https://mybackend.yaseenmd965.workers.dev"  // ← CHANGE THIS AFTER DEPLOYING WORKER

async function register() {
  const email = document.getElementById("regEmail").value
  const pass = document.getElementById("regPass").value
  const res = await fetch(API + "/api/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({email, password: pass})
  })
  const msg = document.getElementById("regMsg")
  if (res.ok) {
    msg.className = "success"; msg.textContent = "Registered! Now login →"
  } else {
    msg.className = "error"; msg.textContent = "Email already exists"
  }
}

async function login() {
  const email = document.getElementById("email").value
  const pass = document.getElementById("pass").value
  const res = await fetch(API + "/api/login", {
    method: "POST",
    credentials: "include",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({email, password: pass})
  })
  const msg = document.getElementById("loginMsg")
  if (res.ok) {
    location.href = "dashboard.html"
  } else {
    msg.className = "error"; msg.textContent = "Wrong email or password"
  }
}

async function checkAuth() {
  const res = await fetch(API + "/api/me", {credentials: "include"})
  const user = await res.json()
  if (!user && location.pathname.includes("dashboard.html")) {
    location.href = "login.html"
  }
  if (user && document.getElementById("userEmail")) {
    document.getElementById("userEmail").textContent = "Welcome back, " + user.email + "!"
  }
}

function logout() {
  document.cookie = "auth=; Max-Age=0; path=/"
  location.href = "login.html"
}

// Auto-run
if (document.getElementById("registerForm")) document.getElementById("registerForm").onsubmit = e => {e.preventDefault(); register()}
if (document.getElementById("loginForm")) document.getElementById("loginForm").onsubmit = e => {e.preventDefault(); login()}

checkAuth()
