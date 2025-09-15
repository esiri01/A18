// Dynamic year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu toggle
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("show");
});

// Contact form
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thanks — we’ll be in touch!");
  this.reset();
});
