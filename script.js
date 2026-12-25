const btnPierre = document.querySelector("#btn-pierre");
const btnPapier = document.querySelector("#btn-papier");
const btnCiseaux = document.querySelector("#btn-ciseaux");

const texteOrdi = document.querySelector("#choix-ordi");
const texteVerdict = document.querySelector("#verdict");

function choixOrdinateur() {
  const options = ["pierre", "papier", "ciseaux"];
  const indexHasard = Math.floor(Math.random() * 3);
  return options[indexHasard];
}

function jouer(choixJoueur) {
  const choixOrdi = choixOrdinateur();

  texteOrdi.textContent = "L'ordinateur a choisi : " + choixOrdi;

  if (choixJoueur === choixOrdi) {
    texteVerdict.textContent = "Égalité !";
  } else if (
    (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
    (choixJoueur === "papier" && choixOrdi === "pierre") ||
    (choixJoueur === "ciseaux" && choixOrdi === "papier")
  ) {
    texteVerdict.textContent = "Bravo, vous avez gagné !";
  } else {
    texteVerdict.textContent = "Perdu, l'ordinateur gagne !";
  }
}

btnPierre.addEventListener("click", () => jouer("pierre"));
btnPapier.addEventListener("click", () => jouer("papier"));
btnCiseaux.addEventListener("click", () => jouer("ciseaux"));
