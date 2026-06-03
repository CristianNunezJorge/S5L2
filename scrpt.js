const overlay = document.querySelector(".overlay");
const btnApri = document.getElementById("apri-contatti");
const btnChiudi = document.getElementById("chiudi-contatti");
const formContatti = document.querySelector(".modal form");

btnApri.addEventListener("click", () => {
  overlay.removeAttribute("hidden");
  document.body.style.overflow = "hidden";
});

function chiudiModale() {
  overlay.setAttribute("hidden", "");
  document.body.style.overflow = "";
  formContatti.reset();
}

btnChiudi.addEventListener("click", chiudiModale);

btnChiudi.addEventListener("click", () => {
  overlay.removeAttribute("hidden", "");
});

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    overlay.setAttribute("hidden", "");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Esc") {
    chiudiModale();
  }
});

formContatti.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Messaggio inviato con successo!");
  formContatti.reset();
});
