document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll(".nav-link");
    const current = window.location.pathname.split("/").pop();

    links.forEach(link => {
        if(link.getAttribute("href") === current) {
            link.classList.add("active");
        }
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    });

    document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));

    const bars = document.querySelectorAll(".progress-bar");
    const barObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.width = entry.target.dataset.width;
            }
        });
    });

    bars.forEach(bar => barObserver.observe(bar));
});
