function loginUser() {
  let role = document.getElementById("role").value;
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;

  if (role === "" || name === "" || email === "" || phone === "") {
    alert("Please fill all details!");
    return;
  }

  // Save login info
  localStorage.setItem("loggedIn", "true");
  localStorage.setItem("userName", name);
  localStorage.setItem("userRole", role);

  alert("Login successful!");

  // Redirect to feed page
  window.location.href = "feed.html";
}


