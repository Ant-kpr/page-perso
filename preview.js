
const liensPreview = document.querySelectorAll(".telephone .ecran a");
const iframe = document.querySelector("#preview-projet");
const message = document.querySelector("#preview-message");
const nomPreview = document.querySelector("#preview-nom");

liensPreview.forEach(lien => {
  lien.addEventListener("click", event => {
    event.preventDefault();

    const url = lien.href;
    const nom = lien.textContent.trim();

    nomPreview.textContent = nom;

    if (lien.dataset.type === "repository") {
      iframe.hidden = true;
      iframe.removeAttribute("src");
      message.hidden = false;
      message.replaceChildren();

      const titre = document.createElement("h4");
      titre.textContent = nom;

      const description = document.createElement("p");
      description.textContent =
        "Ce projet est un dépôt GitHub et ne possède pas d'aperçu direct.";

      const bouton = document.createElement("a");
      bouton.href = url;
      bouton.target = "_blank";
      bouton.rel = "noopener noreferrer";
      bouton.textContent = "Voir le dépôt GitHub";

      message.append(titre, description, bouton);
      return;
    }

    message.hidden = true;
    iframe.hidden = false;
    iframe.src = url;
    iframe.title = `Aperçu de ${nom}`;
  });
});