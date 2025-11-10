const menuOpen = document.getElementById("menuOpen");
const menuClose = document.getElementById("menuClose");
const navLinks = document.getElementById("navLinks");

menuOpen.addEventListener("click", () => {
  navLinks.classList.add("show");
  menuOpen.classList.add("hide");
  menuClose.classList.remove("hide");
});

menuClose.addEventListener("click", () => {
  navLinks.classList.remove("show");
  menuClose.classList.add("hide");
  menuOpen.classList.remove("hide");
});
