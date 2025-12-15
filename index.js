const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const links = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
});

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${entry.target.id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    },
    { threshold: 0.6 }
);

sections.forEach(section => observer.observe(section));
