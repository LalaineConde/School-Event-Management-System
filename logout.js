document.addEventListener('DOMContentLoaded', function() {
    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        window.location.href = "home.html"; // Replace with the actual URL you want to redirect to after logout
    }
});


