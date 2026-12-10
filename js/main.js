// Formulari demostratiu: no s'envia res, només es mostra un missatge.
const form = document.getElementById("form-contacte");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("resultat").textContent =
      "Dades correctes. Això és una demo: el missatge no s'ha enviat.";
    form.reset();
  });
}
