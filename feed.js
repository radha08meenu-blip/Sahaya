// Toggle like/unlike
function likePost(btn) {
  if (btn.classList.contains("liked")) {
    btn.classList.remove("liked");
    btn.innerText = "❤️ Like";
  } else {
    btn.classList.add("liked");
    btn.innerText = "❤️ Liked";
  }
}

// Order food alert
function orderFood() {
  alert("✅ Order placed successfully! Please come and collect the food.");
}

// Share post alert
function sharePost() {
  alert("🔗 Post shared!");
}

// Navigate to profile page
function goProfile() {
  window.location.href = "profile.html";
}
