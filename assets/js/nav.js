document.addEventListener("DOMContentLoaded", function () {
    const current = window.location.pathname.split("/").pop() || "index.html";
    const links = document.querySelectorAll(".nav-link");

    links.forEach(link => {
        const href = link.getAttribute("href");
        if (!href) return;

        const normalizedHref = href.trim();
        if (normalizedHref === current ||
            (current === "" && normalizedHref === "index.html")) {
            link.classList.add("active");
        }
    });
});
