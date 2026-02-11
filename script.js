// سنة الفوتر
const y = document.getElementById("y");
if (y) y.textContent = new Date().getFullYear();

// Typing effect
const typingEl = document.getElementById("typing");
if (typingEl) {
  const fullText = typingEl.textContent.trim();
  typingEl.textContent = "";
  let i = 0;

  const type = () => {
    typingEl.textContent = fullText.slice(0, i);
    i++;
    if (i <= fullText.length) setTimeout(type, 28);
  };

  setTimeout(type, 400);
}
// Scroll reveal (يشتغل مرة وحدة)
const els = document.querySelectorAll(".section, .panel, .hero-card");

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target); // مهم: يوقف المراقبة بعد أول مرة
      }
    });
  },
  { threshold: 0.12 }
);

els.forEach(el => io.observe(el));
