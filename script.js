const themeButton = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");
const yearElement = document.querySelector("#year");

function getSavedTheme() {
  try {
    return localStorage.getItem("personal-site-theme");
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("personal-site-theme", theme);
  } catch {
    // The theme still works for this visit when storage is unavailable.
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeButton?.setAttribute("aria-pressed", String(isDark));
  themeButton?.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
  if (themeLabel) themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
}

const savedTheme = getSavedTheme();
const preferredTheme = window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : preferredTheme);

themeButton?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  saveTheme(nextTheme);
});

if (yearElement) yearElement.textContent = String(new Date().getFullYear());

