const themeToggle = document.getElementById("theme-toggle");

function refreshThemeIcon() {
  if (!themeToggle) return;
  const dark = document.documentElement.getAttribute("data-theme") === "dark";
  themeToggle.innerHTML = dark ? "&#9728;" : "&#9790;";
}
refreshThemeIcon();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ms-theme", next);
    refreshThemeIcon();
  });
}

const heads = document.querySelectorAll(".dish-head");

function closePanel(head) {
  const panel = document.getElementById(head.getAttribute("aria-controls"));
  head.setAttribute("aria-expanded", "false");
  head.classList.remove("open");
  panel.style.maxHeight = null;
}

function openPanel(head) {
  const panel = document.getElementById(head.getAttribute("aria-controls"));
  head.setAttribute("aria-expanded", "true");
  head.classList.add("open");
  panel.style.maxHeight = panel.scrollHeight + "px";
}

heads.forEach((head) => {
  head.addEventListener("click", () => {
    const isOpen = head.getAttribute("aria-expanded") === "true";
    heads.forEach((other) => {
      if (other !== head) closePanel(other);
    });
    if (isOpen) closePanel(head);
    else openPanel(head);
  });
});

window.addEventListener("resize", () => {
  heads.forEach((head) => {
    if (head.getAttribute("aria-expanded") === "true") {
      const panel = document.getElementById(head.getAttribute("aria-controls"));
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

document.querySelectorAll(".dish-img").forEach((img) => {
  img.addEventListener("error", () => {
    img.src = "https://placehold.co/640x420/241a10/e9c98a?text=Maison+Saffron";
  });
});
