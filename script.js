const menu = document.querySelector("#menu");
const menuButton = document.querySelector("#menuButton");
const menuClose = document.querySelector("#menuClose");
const toast = document.querySelector("#toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

menuButton.addEventListener("click", () => {
  menu.hidden = false;
  menuClose.focus();
});

menuClose.addEventListener("click", () => {
  menu.hidden = true;
  menuButton.focus();
});

document.querySelector("#settingsButton").addEventListener("click", () => {
  showToast("Paramètres sécurisés");
});

document.querySelector("#historyButton").addEventListener("click", () => {
  showToast("Historique complet");
});
