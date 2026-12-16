

document.addEventListener("DOMContentLoaded", function () {
  const menu = document.getElementById("menu");
  const menuButton = document.getElementById("menuButton");
  const menuClose = document.getElementById("menuClose");
  const toast = document.getElementById("toast");

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  if (menu && menuButton && menuClose) {
    menuButton.addEventListener("click", function () {
      menu.hidden = false;
    });

    menuClose.addEventListener("click", function () {
      menu.hidden = true;
    });
  }

  const settings = document.getElementById("settingsButton");

  if (settings) {
    settings.addEventListener("click", function () {
      showToast("Paramètres sélectionnés.");
    });
  }

  const history = document.getElementById("historyButton");

  if (history) {
    history.addEventListener("click", function () {
      showToast("Historique sélectionné.");
    });
  }

  document.querySelectorAll("#menu a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.hidden = true;
    });
  });
});
