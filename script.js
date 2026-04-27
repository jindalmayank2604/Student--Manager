const menuButton = document.querySelector("#menuButton");
const navLinks = document.querySelector("#navLinks");
const themeToggle = document.querySelector("#themeToggle");
const themeKey = "ssp.theme";

function applyTheme(theme) {
  const isNight = theme === "night";
  document.body.classList.toggle("night-mode", isNight);

  if (themeToggle) {
    themeToggle.textContent = isNight ? "☀" : "☾";
    themeToggle.setAttribute("aria-label", isNight ? "Switch to day mode" : "Switch to night mode");
  }
}

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

applyTheme(localStorage.getItem(themeKey) || "day");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("night-mode") ? "day" : "night";
    localStorage.setItem(themeKey, nextTheme);
    applyTheme(nextTheme);
  });
}
