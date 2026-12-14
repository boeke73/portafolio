// Año actual
const y = new Date().getFullYear();
document.querySelectorAll("#year, #year-top").forEach((el) => (el.textContent = y));

// Aparición al hacer scroll
const targets = document.querySelectorAll(
  ".section-head, .lede, .work, .index-list li, .table tbody tr, .timeline li, .contact-item"
);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });
}
