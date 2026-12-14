const THEME_KEY = "portfolio-theme";

const themeToggle = document.getElementById("theme-toggle");

const themeIcon = document.getElementById("theme-icon");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀" : "☾";
}

function getInitialTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
     return savedTheme;
  }
  return "light";
}

function toggleTheme() {
     const currentTheme = document.documentElement.getAttribute("data-theme");
     const nextTheme = currentTheme === "dark" ? "light" : "dark";
     applyTheme(nextTheme);
     localStorage.setItem(THEME_KEY, nextTheme);
}

themeToggle.addEventListener("click", toggleTheme);
applyTheme(getInitialTheme());