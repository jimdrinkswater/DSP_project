const root = document.documentElement;
const toggle = document.querySelector("[data-grid-toggle]");
const fields = document.querySelectorAll(".field--select");
const carousel = document.querySelector("[data-carousel]");

toggle?.addEventListener("click", () => {
  const isOn = root.dataset.grid !== "off";
  root.dataset.grid = isOn ? "off" : "on";
  toggle.setAttribute("aria-pressed", String(!isOn));
});

fields.forEach((field) => {
  field.addEventListener("click", () => {
    field.classList.toggle("is-open");
  });
});

carousel?.addEventListener("click", (event) => {
  const card = event.target.closest(".thumb");
  if (!card) return;
  carousel.querySelectorAll(".thumb").forEach((item) => item.classList.remove("is-active"));
  card.classList.add("is-active");
});
