// ==========================================================
// DataPulse Solutions — interactions
// ==========================================================

// current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// mobile nav toggle
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// close mobile nav after tapping a link
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// back-to-top button: appears after scrolling past the hero
const backToTop = document.getElementById("back-to-top");

window.addEventListener(
  "scroll",
  () => {
    backToTop.classList.toggle("visible", window.scrollY > 480);
  },
  { passive: true },
);

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// contact form: basic validation + mailto handoff
// NOTE: this form has no backend. It opens the visitor's email client
// pre-filled with their message. To collect submissions directly on a
// server instead, replace the code below with a fetch() call to your
// own API endpoint or form service (e.g. Formspree, EmailJS, a serverless function).
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const CONTACT_EMAIL = "omar.gehad.analytics@gmail.com";

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    status.textContent = "من فضلك أكمل جميع الحقول قبل الإرسال.";
    status.classList.add("error");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    status.textContent = "من فضلك أدخل بريد إلكتروني صحيح.";
    status.classList.add("error");
    return;
  }

  status.classList.remove("error");
  status.textContent = "جاري فتح برنامج البريد الإلكتروني...";

  const subject = encodeURIComponent(
    `طلب استشارة من ${name} — DataPulse Solutions`,
  );
  const body = encodeURIComponent(
    `الاسم: ${name}\nالبريد الإلكتروني: ${email}\n\nالرسالة:\n${message}`,
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  setTimeout(() => {
    status.textContent = "تم فتح برنامج البريد — أرسل الرسالة لإتمام الطلب.";
  }, 600);
});
