document.addEventListener("DOMContentLoaded", () => {
    // 1. Scroll-driven reveal animation fallback using IntersectionObserver
    const observerOptions = {
        root: null,
        rootMargin: "0px 0px -50px 0px", // triggers slightly before elements enter viewport
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, observerOptions);

    // Observe all scroll animate targets
    const animatableElements = document.querySelectorAll(".scroll-animate");
    animatableElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // 2. Mobile Navbar auto-close when a link is clicked
    const navLinks = document.querySelectorAll(".navbar .Navmenu .nav-link");
    const navbarCollapse = document.getElementById("navbarNav");

    if (navbarCollapse) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                if (navbarCollapse.classList.contains("show")) {
                    bsCollapse.hide();
                }
            });
        });
    }

    // 3. Navbar scroll effect (add background shadow after scroll)
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "#090d13";
            navbar.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.3)";
        } else {
            navbar.style.background = "#0d1117";
            navbar.style.boxShadow = "none";
        }
    });
});
