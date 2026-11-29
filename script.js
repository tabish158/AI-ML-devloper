const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".hero-copy,.hero-art").forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
form.addEventListener("submit", async event => {
  event.preventDefault();
  const endpoint = window.PORTFOLIO_CONFIG?.formEndpoint?.trim();
  if (!endpoint) {
    status.textContent = "The form is not connected yet. Add your Formspree endpoint in config.js, then redeploy.";
    status.style.color = "#f0c27b";
    return;
  }
  const button = form.querySelector("button");
  button.disabled = true;
  button.querySelector("span").textContent = "…";
  status.textContent = "Sending your message…";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error("Submission failed");
    form.reset();
    status.textContent = "Thanks — your message has been submitted.";
    status.style.color = "#5be3c1";
  } catch {
    status.textContent = "Sorry, the message could not be sent. Please try again later.";
    status.style.color = "#f0c27b";
  } finally {
    button.disabled = false;
    button.querySelector("span").textContent = "↗";
  }
});
