const options = ["pierre", "papier", "ciseaux"];
const bat = { pierre: "ciseaux", papier: "pierre", ciseaux: "papier" };
let scoreJoueur = 0;
let scoreOrdi = 0;
const get = (id) => document.getElementById(id);

function afficherScore() {
  get("score-joueur").textContent = scoreJoueur;
  get("score-ordi").textContent = scoreOrdi;
}

function jouer(joueur) {
  const ordi = options[Math.floor(Math.random() * 3)];
  get("detail").textContent = "Vous : " + joueur + " | Ordinateur : " + ordi;
  let texte = "Perdu !", classe = "perdu";
  if (joueur === ordi) {
    texte = "Égalité !"; classe = "egalite";
  } else if (bat[joueur] === ordi) {
    scoreJoueur++; texte = "Gagné !"; classe = "gagne";
  } else {
    scoreOrdi++;
  }
  get("resultat").textContent = texte;
  get("resultat").className = classe;
  afficherScore();
}

document.querySelectorAll("[data-choix]").forEach((b) => {
  b.addEventListener("click", () => jouer(b.dataset.choix));
});

get("reset").addEventListener("click", () => {
  scoreJoueur = 0;
  scoreOrdi = 0;
  get("detail").textContent = "À vous de jouer !";
  get("resultat").textContent = "";
  afficherScore();
});
