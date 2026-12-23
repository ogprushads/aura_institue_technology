// Institute WhatsApp number: country code + number, digits only.
const WHATSAPP_NUMBER = "919087751113";
const waLink = text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

document.getElementById("wa").href = waLink("Hi, I would like to know about the Digital Marketing with AI course.");

// Mobile menu
const menu = document.getElementById("menu");
const links = document.getElementById("links");
function setMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
}
menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", e => { if (e.target.matches("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// Form validation
const form = document.getElementById("form");
const result = document.getElementById("result");
const cleanPhone = v => v.replace(/[\s-]/g, "").replace(/^(\+91|0)/, "");
const rules = {
  name: v => /^[\p{L}\p{M} .']{2,60}$/u.test(v) ? "" : "Enter your name (at least 2 letters).",
  phone: v => /^[6-9]\d{9}$/.test(cleanPhone(v)) ? "" : "Enter a valid 10-digit mobile number.",
  "course-select": v => v ? "" : "Choose a course."
};

function validate(id) {
  const field = document.getElementById(id);
  const error = rules[id](field.value.trim());
  field.setAttribute("aria-invalid", Boolean(error));
  document.getElementById(id + "-err").textContent = error;
  return !error;
}

Object.keys(rules).forEach(id => {
  const field = document.getElementById(id);
  field.addEventListener("blur", () => validate(id));
  field.addEventListener("input", () => { if (field.getAttribute("aria-invalid") === "true") validate(id); });
});

document.getElementById("message").addEventListener("input", e => {
  document.getElementById("count").textContent = `${e.target.value.length} / 300`;
});

form.addEventListener("submit", e => {
  e.preventDefault();
  result.textContent = "";
  const invalid = Object.keys(rules).filter(id => !validate(id));
  if (invalid.length) return document.getElementById(invalid[0]).focus();

  const d = Object.fromEntries(new FormData(form));
  const url = waLink(`Course enquiry: ${d.course}\nName: ${d.name.trim()}\nMobile: ${cleanPhone(d.phone)}\nQuestion: ${d.message.trim() || "-"}`);
  window.open(url, "_blank", "noopener");

  result.textContent = "Your message is ready. Press send in WhatsApp to complete the enquiry. ";
  const again = Object.assign(document.createElement("a"), { href: url, target: "_blank", rel: "noopener", textContent: "Open WhatsApp" });
  result.append(again);
});

// Gallery filters
const filterButtons = document.querySelectorAll("[data-filter]");
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(b => b.setAttribute("aria-pressed", b === button));
  document.querySelectorAll("[data-cat]").forEach(f => {
    f.hidden = button.dataset.filter !== "all" && f.dataset.cat !== button.dataset.filter;
  });
}));

// Do not autoplay for people who prefer reduced motion
const heroVideo = document.querySelector(".video video");
if (heroVideo && matchMedia("(prefers-reduced-motion: reduce)").matches) {
  heroVideo.autoplay = false;
  heroVideo.pause();
}
