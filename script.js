document.querySelector("#menu-toggle").addEventListener("click", () => {
  const menu = document.querySelector("#menu");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
});

const bouton = document.querySelector("#bouton");
if (bouton) {
  bouton.addEventListener("click", () => {
    alert("Merci pour ta visite !");
  });
}
