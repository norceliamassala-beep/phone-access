
const menu = document.querySelector("#menu");
const menuButton = document.querySelector("#menuButton");
const menuClose = document.querySelector("#menuClose");
const toast = document.querySelector("#toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// Menu principal
menuButton.addEventListener("click", () => {
  menu.hidden = false;
});

menuClose.addEventListener("click", () => {
  menu.hidden = true;
});

// Paramètres
document.querySelector("#settingsButton").addEventListener("click", () => {
  showToast("Rubrique Paramètres : bientôt disponible.");
});

// Historique
document.querySelector("#historyButton").addEventListener("click", () => {
  showToast("Rubrique Activité : bientôt disponible.");
});

// Navigation du menu
document.querySelectorAll("#menu a").forEach(link => {
  link.addEventListener("click", () => {
    menu.hidden = true;
  });
});
