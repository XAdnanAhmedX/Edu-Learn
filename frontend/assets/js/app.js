/**
 * Shared helper to highlight active navigation links.
 * This keeps each HTML file simple and beginner friendly.
 */
(function setActiveLink() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll("[data-nav]");

  links.forEach((link) => {
    const target = link.getAttribute("href");
    if (target === currentPath) {
      link.classList.add("active");
    }
  });
})();
