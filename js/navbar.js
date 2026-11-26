const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function openSidebar() {
    sidebar.classList.add("active");
    sidebarOverlay.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
    sidebar.classList.remove("active");
    sidebarOverlay.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
}

// Toggle hamburger
menuToggle.addEventListener("click", function () {
    if (sidebar.classList.contains("active")) {
        closeSidebar();
    } else {
        openSidebar();
    }
});

// Close when clicking outside
sidebarOverlay.addEventListener("click", closeSidebar);

// Close after selecting a link
document.querySelectorAll(".sidebar .nav-link").forEach(link => {
    link.addEventListener("click", function () {
        if (window.innerWidth <= 900) {
            closeSidebar();
        }
    });
});

// Close with Escape
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeSidebar();
    }
});

// Reset when returning to desktop
window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
        closeSidebar();
    }
});
// ADMIN PROFILE DROPDOWN

const profileButton = document.getElementById("profileButton");
const profileMenu = document.getElementById("profileMenu");

if (profileButton && profileMenu) {

    profileButton.addEventListener("click", function () {
        profileMenu.classList.toggle("active");
    });

    document.addEventListener("click", function (event) {

        if (!event.target.closest("#profileDropdown")) {
            profileMenu.classList.remove("active");
        }

    });

}