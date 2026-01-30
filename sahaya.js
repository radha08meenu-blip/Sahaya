/*******************************
 * SAHAYA PROFILE PAGE SCRIPT
 *******************************/

// ✅ 1. Protect profile page (redirect if not logged in)
if (localStorage.getItem("loggedIn") !== "true") {
    window.location.replace("login1.html");
}

// ✅ 2. Tab switching function
function showTab(tabId) {
    const tabs = document.querySelectorAll('.tab');
    const sidebarItems = document.querySelectorAll('.profile-sidebar li');

    tabs.forEach(tab => tab.classList.remove('active'));
    sidebarItems.forEach(item => item.classList.remove('active'));

    document.getElementById(tabId).classList.add('active');

    const activeItem = document.querySelector(`.profile-sidebar li[onclick="showTab('${tabId}')"]`);
    if (activeItem) activeItem.classList.add('active');
}

// ✅ 3. Profile picture upload & preview
const imageInput = document.getElementById("profileImageInput");
const previewImage = document.getElementById("profilePreview");

if (imageInput) {
    imageInput.addEventListener("change", function () {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                previewImage.src = e.target.result;

                // Save image in localStorage (optional)
                localStorage.setItem("profilePic", e.target.result);
            };
            reader.readAsDataURL(file);
        }
    });
}

// ✅ 4. Load saved profile picture (if exists)
const savedPic = localStorage.getItem("profilePic");
if (savedPic && previewImage) {
    previewImage.src = savedPic;
}

// ✅ 5. Logout function (redirect to login page)
function logout() {
    if (confirm("Are you sure you want to logout?")) {
        localStorage.removeItem("loggedIn"); // clear login session

        // Optional: clear profile data
        // localStorage.removeItem("profilePic");

        window.location.replace("login1.html");
    }
}

// ✅ 6. Prevent going back to profile after logout
window.history.pushState(null, "", window.location.href);
window.onpopstate = function () {
    window.history.pushState(null, "", window.location.href);
};
