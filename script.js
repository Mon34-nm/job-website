// =======================
// APPLY JOB FUNCTION
// =======================
function applyJob() {
  alert("Application Submitted Successfully!");
}


// =======================
// SEARCH JOB FUNCTION
// =======================
function searchJobs() {
  let input = document.getElementById("search").value.toLowerCase();
  let cards = document.getElementsByClassName("job-card");

  for (let i = 0; i < cards.length; i++) {
    let text = cards[i].innerText.toLowerCase();
    if (text.includes(input)) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}


// =======================
// REGISTER FUNCTION
// =======================
function register() {
  let user = document.getElementById("regUser").value;
  let pass = document.getElementById("regPass").value;

  if (user === "" || pass === "") {
    alert("Please fill all fields!");
    return;
  }

  // Save data in browser
  localStorage.setItem("username", user);
  localStorage.setItem("password", pass);

  alert("Registration Successful!");
  window.location.href = "login.html";
}


// =======================
// LOGIN FUNCTION
// =======================
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    alert("Login Successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid Username or Password!");
  }
}