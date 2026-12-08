/* Gauri Tawade portfolio – vanilla JavaScript */
document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Typing animation ---------- */
  const roles = ["Full Stack Developer", "Software Developer", "AI Engineer"];
  const typedEl = document.getElementById("typed");
  let roleIndex = 0, charIndex = 0, deleting = false;

  function type() {
    const word = roles[roleIndex];
    typedEl.textContent = word.slice(0, charIndex);
    if (!deleting && charIndex < word.length) charIndex++;
    else if (deleting && charIndex > 0) charIndex--;
    else {
      deleting = !deleting;
      if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
      return setTimeout(type, deleting ? 1600 : 300);
    }
    setTimeout(type, deleting ? 45 : 90);
  }
  reduceMotion ? (typedEl.textContent = roles[0]) : type();

  /* ---------- Close mobile menu after a link tap (smooth scroll is CSS) ---------- */
  const navMenu = document.getElementById("navMenu");
  document.querySelectorAll("#navMenu .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    });
  });

  /* ---------- Active nav link while scrolling ---------- */
  const navLinks = document.querySelectorAll(".nav-link");
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section").forEach(s => sectionObserver.observe(s));

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  /* ---------- Theme toggle (remembered per visitor) ---------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const setTheme = theme => {
    root.setAttribute("data-theme", theme);
    themeBtn.innerHTML = theme === "dark" ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
    try { localStorage.setItem("theme", theme); } catch (e) { /* storage unavailable */ }
  };
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  setTheme(saved || "dark");
  themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

  /* ---------- Interactive project cards: 3D tilt following the pointer ---------- */
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".project-card").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => (card.style.transform = ""));
    });
  }

  /* ---------- What I do: flip cards on tap, click or Enter/Space ---------- */
  document.querySelectorAll(".flip-card").forEach(card => {
    const flip = () => card.classList.toggle("flipped");
    card.addEventListener("click", () => { if (!window.matchMedia("(hover: hover)").matches) flip(); });
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
  });

  /* ---------- Contact form: validates, then opens the visitor's email app ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const fields = ["name", "email", "message"].map(id => document.getElementById(id));
    let valid = true;
    fields.forEach(f => {
      const ok = f.checkValidity() && f.value.trim() !== "";
      f.classList.toggle("is-invalid", !ok);
      if (!ok) valid = false;
    });
    if (!valid) {
      status.textContent = "Fill in your name, a valid email and a message.";
      return;
    }
    const [name, email, message] = fields.map(f => f.value.trim());
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:tawadegauri402@gmail.com?subject=${subject}&body=${body}`;
    status.textContent = "Opening your email app to send the message.";
    form.reset();
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
