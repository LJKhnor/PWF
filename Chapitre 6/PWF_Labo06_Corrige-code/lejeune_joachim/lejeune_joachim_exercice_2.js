// Labo 6 — Exercice 2 : paragraphes et prototypes
// ------------------------------------------------------------------
// FONCTION FOURNIE : elle ajoute du HTML à la fin du cadre.
// Utilisez-la sans la modifier. Vous verrez comment elle fonctionne au chapitre 7.
function ajouteAuCadre(html) {
  document.getElementById("cadre").innerHTML += html;
}

// DONNÉES FOURNIES pour l'étape 7 : ne les modifiez pas.
const proprietesP4 = {
  texte: "On voit bien que tu n’as pas rencontré certains de mes étudiants, Louis !",
  auteur: "Enseignant anonyme",
  couleur: "olive",
  gras: false,
};

// ------------------------------------------------------------------
// VOTRE CODE COMMENCE ICI

// Étape 2 : deux paragraphes
const p1 = {
  texte: "Quelle prétention de prétendre que l’informatique est récente : Adam et Ève avaient déjà un Apple !",
  auteur: "Anonyme",
  couleur: "purple",
  gras: true,
};
const p2 = {
  texte: "Cookie : anciennement petit gâteau sucré qu’on acceptait avec plaisir. Aujourd’hui : petit fichier informatique drôlement salé qu’il faut refuser avec véhémence.",
  auteur: "Luc Fayard",
  couleur: "darkgreen",
  gras: false,
};

// Étape 4 : un premier prototype
const protoPara = {
  toString: function () {
    return this.texte + " (" + this.auteur + ")";
  },
};
Object.setPrototypeOf(p1, protoPara);
Object.setPrototypeOf(p2, protoPara);

// Étape 5 : la méthode affiche, rangée une seule fois dans le prototype
protoPara.affiche = function () {
  const graisse = this.gras ? "bold" : "normal";
  ajouteAuCadre(`<p style="color: ${this.couleur}; font-weight: ${graisse};">
    ${this.texte}<br>---<em>${this.auteur}</em></p>`);
};
p1.affiche();
p2.affiche();

// Étape 6 : p3 hérite de protoPara dès sa création
const p3 = Object.create(protoPara);
p3.texte = "Y’a rien de plus con qu’un ordinateur.";
p3.auteur = "Louis Schuffenecker";
p3.couleur = "blue";
p3.gras = true;
p3.affiche();

// Étape 7 : p4 hérite de protoPara, rempli d'un coup avec Object.assign
const p4 = Object.create(protoPara);
Object.assign(p4, proprietesP4);
p4.affiche();

// Étape 9 : un constructeur de paragraphes
function Paragraphe(texte, auteur, couleur, gras) {
  this.texte = texte;
  this.auteur = auteur;
  this.couleur = couleur;
  this.gras = gras;
}
Paragraphe.prototype.affiche = protoPara.affiche;   // on réutilise la même fonction
Paragraphe.prototype.toString = protoPara.toString;

// Étape 10 : un paragraphe fabriqué avec le moule
const p5 = new Paragraphe("Il y a 10 sortes de personnes : celles qui comprennent le binaire et les autres.", "Proverbe de développeur", "crimson", true);
p5.affiche();
