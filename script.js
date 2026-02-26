const EVENT = {
  // Cambia estos datos y se actualiza la landing automáticamente.
  // Formato recomendado (ISO): "2026-05-10T09:00:00-05:00"
  startsAt: null,
  dateLabel: "Por confirmar",
  cityLabel: "Por confirmar",
  venueLabel: "Por confirmar",
  addressLabel: "Por confirmar",
};

function qs(sel, root = document) {
  return root.querySelector(sel);
}

function qsa(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = value;
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function updateCountdown(targetDate) {
  const now = new Date();
  const diffMs = targetDate.getTime() - now.getTime();

  const clamped = Math.max(0, diffMs);
  const totalSeconds = Math.floor(clamped / 1000);

  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const map = {
    days: String(days),
    hours: pad2(hours),
    minutes: pad2(minutes),
    seconds: pad2(seconds),
  };

  qsa("[data-key]").forEach((el) => {
    const key = el.getAttribute("data-key");
    if (!key) return;
    if (!(key in map)) return;
    el.textContent = map[key];
  });
}

function initCountdown() {
  if (!EVENT.startsAt) return;
  const targetDate = new Date(EVENT.startsAt);
  if (Number.isNaN(targetDate.getTime())) return;

  updateCountdown(targetDate);
  window.setInterval(() => updateCountdown(targetDate), 1000);
}

function initLabels() {
  setText("eventDateLabel", EVENT.dateLabel);
  setText("eventCityLabel", EVENT.cityLabel);
  setText("eventVenueLabel", EVENT.venueLabel);
  setText("eventAddressLabel", EVENT.addressLabel);
}

function initMobileMenu() {
  const menuBtn = qs("#menuBtn");
  const closeBtn = qs("#closeMenuBtn");
  const backdrop = qs("#menuBackdrop");
  const menu = qs("#mobileMenu");
  if (!menuBtn || !closeBtn || !backdrop || !menu) return;

  const open = () => {
    menu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };
  const close = () => {
    menu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  menuBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", close);

  qsa("[data-close-menu]", menu).forEach((a) => a.addEventListener("click", close));

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (menu.hidden) return;
    close();
  });
}

initLabels();
initCountdown();
initMobileMenu();
