document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  const yr = document.getElementById("currentYear");
  if (yr) yr.textContent = String(new Date().getFullYear());

  const form = document.getElementById("staticForm");
  const status = document.getElementById("staticStatus");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.style.display = "block";
      status.textContent = "Static website notice: No backend server is attached. Please use the verified contact details or official PO-RALG / NECTA channels.";
      form.reset();
    });
  }
});
