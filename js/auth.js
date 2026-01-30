// ===== Helper functions to handle cookies =====

// Set a cookie (name, value, expiry in days)
console.log("auth.js file loaded");
function setCookie(name, value, days) {
  let expires = "";
  if (days) {
      const date = new Date();
      date.setTime(date.getTime() + (days*24*60*60*1000));
      expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + encodeURIComponent(JSON.stringify(value)) + expires + "; path=/";
}

// Get a cookie by name
function getCookie(name) {
  const nameEQ = name + "=";
  const ca = document.cookie.split(';');
  for(let i=0; i < ca.length; i++) {
      let c = ca[i].trim();
      if (c.indexOf(nameEQ) === 0) {
          return JSON.parse(decodeURIComponent(c.substring(nameEQ.length)));
      }
  }
  return null;
}

// Delete a cookieconsole.log("auth.js file loaded");

function deleteCookie(name) {
  document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

// ===== Signup function =====
function signup() {
  event.preventDefault(); // 🔥 STOPS reload
  console.log("Signup function called");
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
      alert("All fields are required!");
      return;
  }

  let users = getCookie("users") || [];

  // Check if email already exists
  if (users.find(u => u.email === email)) {
      alert("Email already registered. Please login.");
      return;
  }

  users.push({ name, email, password });
  setCookie("users", users, 7); // Users stored for 7 days
  
  // Auto-login after signup
  setCookie("loggedUser", { name, email, password }, 1);

  console.log("Signup data saved:", users);
  alert("Signup successful! Welcome to GroceryHub!");
  window.location.href = "index.html";
}

//  Login function 
function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  let users = getCookie("users") || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
      alert("Invalid credentials!");
      return;
  }

  // Save logged-in user in cookie
  setCookie("loggedUser", user, 1); // Logged-in session expires in 1 day
  console.log("Logged in user:", user);

  alert("Login successful!");
  window.location.href = "index.html";
}

//  Logout function 
function logout() {
  deleteCookie("loggedUser");
  console.log("User logged out");
  window.location.href = "login.html";
}

//  Protect pages (call this at the top of restricted pages) 
function protectPage() {
  const loggedUser = getCookie("loggedUser");
  if (!loggedUser) {
      alert("Please login first!");
      window.location.href = "login.html";
  } else {
      console.log("Access granted. Logged in as:", loggedUser.name);
  }
}

//  Update navbar based on auth state 
function updateNavbar() {
  const loggedUser = getCookie("loggedUser");
  const navbar = document.querySelector('.navbar ul');
  
  if (!navbar) return;

  if (loggedUser) {
      // User is logged in - hide Login & Signup, show Logout
      navbar.innerHTML = `
          <li><a href="index.html">Home</a></li>
          <li><a href="products.html">Products</a></li>
          <li><a href="cart.html">Cart</a></li>
          <li><a href="#" onclick="logout()">Logout</a></li>
      `;
  } else {
      // User is not logged in - show Login & Signup, hide Logout
      navbar.innerHTML = `
          <li><a href="index.html">Home</a></li>
          <li><a href="products.html">Products</a></li>
          <li><a href="signup.html">Signup</a></li>
          <li><a href="login.html">Login</a></li>
      `;
  }
}

// Initialize auth state on page load 
document.addEventListener('DOMContentLoaded', function() {
  updateNavbar();
});