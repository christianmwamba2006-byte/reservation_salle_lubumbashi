document.addEventListener("DOMContentLoaded", () => {
  const btnOpenLeft = document.getElementById("btnOpenDrawerLeft");
  const btnOpenRight = document.getElementById("btnOpenDrawerRight");
  const drawerLeft = document.getElementById("mobileDrawerLeft");
  const drawerRight = document.getElementById("mobileDrawerRight");
  const closeButtons = document.querySelectorAll(".btn-close-drawer");

  // Création du fond sombre (Backdrop)
  const backdrop = document.createElement("div");
  backdrop.classList.add("drawer-backdrop");
  document.body.appendChild(backdrop);

  function openDrawer(drawer) {
    drawer.classList.add("open");
    backdrop.classList.add("show");
  }

  function closeAllDrawers() {
    if (drawerLeft) drawerLeft.classList.remove("open");
    if (drawerRight) drawerRight.classList.remove("open");
    backdrop.classList.remove("show");
  }

  if (btnOpenLeft) {
    btnOpenLeft.addEventListener("click", () => openDrawer(drawerLeft));
  }

  if (btnOpenRight) {
    btnOpenRight.addEventListener("click", () => openDrawer(drawerRight));
  }

  closeButtons.forEach((btn) => {
    btn.addEventListener("click", closeAllDrawers);
  });

  backdrop.addEventListener("click", closeAllDrawers);
});