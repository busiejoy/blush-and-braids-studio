const bookingForm = document.getElementById("booking-form");
const whatsappNumber = "2349021618472";

bookingForm.addEventListener("submit", function (event) {event.preventDefault();

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("booking-date").value;
  const time = document.getElementById("booking-time").value;

  const [year, month, day] = date.split("-").map(Number);

  const formattedDate = new Date(year, month - 1, day)
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric"});

  const prices = {"Knotless Braids": "₦15,000",
    "Cornrows": "₦3,000",
    "Boho Braids": "₦12,000",
    "Wig Installation": "₦16,000",
    "Natural Hair Styling": "₦4,000",
    "Kinky Twist": "₦10,000",
    "Ponytail": "₦10,000",
    "Passion Twists": "₦18,000",
    "Stitch Braids": "₦7,000",
    "Weave-on": "₦10,000",
    "Fulani Braids":"₦10,000",
    "Hair Locs": "₦20,000",
    "Other":"Price on request"};

  const message = `Hello! I'd like to book an appointment.

Name: ${name}
Phone: ${phone}
Service: ${service}
Price: ${prices[service]}
Preferred date: ${formattedDate}
Preferred time: ${time}

Please let me know if this appointment is available. Thank you!`;

const whatsappURL =
  `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;

window.open(whatsappURL, "_blank");
});

// Mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}
menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));

// Earliest bookable date is today
const dateInput = document.getElementById("booking-date");
const today = new Date();
dateInput.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

// Fade-in on scroll
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("visible");
      observer.unobserve(el);
      setTimeout(() => el.classList.remove("reveal", "visible"), 800);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".section-heading, .about-content, .why-card, .gallery-item, .contact-item, #booking-form")
    .forEach(el => { el.classList.add("reveal"); observer.observe(el); });
}
