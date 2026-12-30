const TEXTE_PAR_DEFAUT = "Survolez une image, ou utilisez la touche Tab, pour l’afficher ici.";

// Affiche en grand l'image survolée ou sélectionnée au clavier
function upDate(previewPic) {
  const zone = document.getElementById("image");
  zone.textContent = previewPic.alt;
  zone.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Remet la zone d'affichage dans son état initial
function unDo() {
  const zone = document.getElementById("image");
  zone.textContent = TEXTE_PAR_DEFAUT;
  zone.style.backgroundImage = "";
}

// Appelée au chargement : rend chaque image accessible au clavier
function ajouterTabindex() {
  console.log("Page chargée : ajout des attributs tabindex");
  const images = document.querySelectorAll(".preview");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
