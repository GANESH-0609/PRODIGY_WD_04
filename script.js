/* script.js
   - typing effect
   - theme toggle (localStorage)
   - smooth scroll for nav anchors
   - reveal on scroll (IntersectionObserver)
   - simple contact form demo
*/

// ===== typing effect =====
const phrases = [
  "Frontend Developer",
  "Software Development Student",
  "HTML • CSS • JavaScript • React",
  "Building clean & responsive UIs"
];

let tIndex = 0, charIndex = 0;
const typingEl = document.querySelector(".typing");

function typeLoop() {
  if (!typingEl) return;
  const current = phrases[tIndex];
  typingEl.textContent = current.slice(0, charIndex);
  charIndex++;
  if (charIndex > current.length) {
    // pause then delete
    setTimeout(() => {
      deleteLoop();
    }, 900);
    return;
  }
  setTimeout(typeLoop, 80);
}

function deleteLoop() {
  const current = phrases[tIndex];
  if (!typingEl) return;
  typingEl.textContent = current.slice(0, charIndex);
  charIndex--;
  if (charIndex < 0) {
    tIndex = (tIndex + 1) % phrases.length;
    setTimeout(typeLoop, 300);
    return;
  }
  setTimeout(deleteLoop, 40);
}

// ===== theme toggle =====
const toggleBtn = document.getElementById("toggleTheme");
function applyTheme(theme) {
  if (theme === "dark") document.body.classList.add("dark");
  else document.body.classList.remove("dark");
  localStorage.setItem("portfolioTheme", theme);
}
toggleBtn?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  applyTheme(isDark ? "dark" : "light");
  toggleBtn.textContent = isDark ? "☀️" : "🌙";
});
// restore
const saved = localStorage.getItem("portfolioTheme") || "light";
applyTheme(saved);
toggleBtn && (toggleBtn.textContent = saved === "dark" ? "☀️" : "🌙");

// ===== smooth scroll for internal links =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// ===== reveal on scroll (simple) =====
const revealEls = document.querySelectorAll(".hidden");
const obs = new IntersectionObserver((entries) => {
  entries.forEach(ent => {
    if (ent.isIntersecting) {
      ent.target.classList.add("reveal");
      obs.unobserve(ent.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => obs.observe(el));

// add 'hidden' to important blocks for reveal
document.addEventListener("DOMContentLoaded", () => {
  // start typing
  setTimeout(typeLoop, 400);

  // mark sections for reveal
  const toReveal = document.querySelectorAll("section, .project-card, .timeline-box, .skill-card, .skill-card, .project-card");
  toReveal.forEach(el => {
    el.classList.add("hidden");
    obs.observe(el);
  });

  // simple contact form demo
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Message sent (demo). You can contact via email: ganeshhtiwariiii@gmail.com");
      form.reset();
    });
  }

  // small accessibility: keyboard toggle (T)
  document.addEventListener("keydown", (ev) => {
    if (ev.key.toLowerCase() === "t") {
      const isDark = document.body.classList.toggle("dark");
      applyTheme(isDark ? "dark" : "light");
    }
  });
});
