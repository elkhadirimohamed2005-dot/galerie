function upDate(figure) {
  const photo = figure.querySelector("img");
  const zone = document.getElementById("image");
  zone.textContent = photo.alt;
  zone.style.backgroundImage = "url('" + photo.src + "')";
}

function unDo() {
  const zone = document.getElementById("image");
  zone.textContent = "Choisissez une image ci-dessous pour l’agrandir.";
  zone.style.backgroundImage = "none";
}

function ajouterTabindex() {
  console.log("Page chargée : ajout des attributs tabindex");
  const figures = document.querySelectorAll("figure");
  for (let i = 0; i < figures.length; i++) {
    figures[i].setAttribute("tabindex", "0");
  }
}
