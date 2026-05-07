// Smooth scroll + hover effects
document.addEventListener("DOMContentLoaded", () => {
  // Animate stats on scroll into view
  const stats = document.querySelectorAll(".tpx-stat-value");
  if ("IntersectionObserver" in window && stats.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.animation = "fadeInUp 0.6s ease forwards";
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    stats.forEach((s) => obs.observe(s));
  }

  // Konami code easter egg → glow everywhere
  let kc = [], target = "ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a".split(" ");
  document.addEventListener("keydown", (e) => {
    kc.push(e.key);
    if (kc.length > target.length) kc.shift();
    if (kc.join(" ") === target.join(" ")) {
      document.body.style.animation = "pulseGlow 1s ease-in-out 3";
      kc = [];
    }
  });
});
