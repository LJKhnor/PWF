// Labo 6 — Exercice 1 : musiciens en pagaille
// ------------------------------------------------------------------
// DONNÉES FOURNIES : ne les modifiez pas.
const musiciens = [
  { nom: "Mozart", prenom: "Wolfgang Amadeus", image: "WAMozart.jpg",
    naissance: { jour: 27, mois: 1, annee: 1756 }, mort: { jour: 5, mois: 12, annee: 1791 } },
  { nom: "Bach", prenom: "Johann Sebastian", image: "JSBach.jpg",
    naissance: { jour: 31, mois: 3, annee: 1685 }, mort: { jour: 28, mois: 7, annee: 1750 } },
  { nom: "Vivaldi", prenom: "Antonio Lucio", image: "Vivaldi.jpg",
    naissance: { jour: 4, mois: 3, annee: 1678 }, mort: { jour: 28, mois: 7, annee: 1741 } },
  { nom: "Ravel", prenom: "Joseph Maurice", image: "Ravel.jpg",
    naissance: { jour: 7, mois: 3, annee: 1875 }, mort: { jour: 28, mois: 12, annee: 1937 } },
  { nom: "Beethoven", prenom: "Ludwig van", image: "Ludwig.jpg",
    naissance: { jour: 17, mois: 12, annee: 1770 }, mort: { jour: 26, mois: 3, annee: 1827 } },
  { nom: "Gershwin", prenom: "Jacob", image: "Gershwin.jpg",
    naissance: { jour: 26, mois: 9, annee: 1898 }, mort: { jour: 11, mois: 7, annee: 1937 } },
  { nom: "Bernstein", prenom: "Leonard", image: "LeoBernstein.jpg",
    naissance: { jour: 25, mois: 8, annee: 1918 }, mort: { jour: 14, mois: 10, annee: 1990 } },
];

// FONCTION FOURNIE : elle ajoute du HTML à la fin de la galerie.
// Utilisez-la sans la modifier. Vous verrez comment elle fonctionne au chapitre 7.
function ajouteHTML(html) {
  document.getElementById("galerie").innerHTML += html;
}

// ------------------------------------------------------------------
// VOTRE CODE COMMENCE ICI

// Étape 5 : les noms des mois (l'indice 0 correspond à janvier)
const mois = ["janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

// Étape 6 : transforme { jour: 27, mois: 1, annee: 1756 } en "27 janvier 1756"
function formateDate(date) {
  const nomMois = mois[date.mois - 1]; // mois 1 → case 0
  return `${date.jour} ${nomMois} ${date.annee}`;
}

// Étapes 3 et 7 : fabrique le HTML d'une fiche à partir d'un musicien
function creeFiche(musicien) {
  return `
    <article class="musicien">
      <h2>${musicien.nom}</h2>
      <h3>${musicien.prenom}</h3>
      <img src="${musicien.image}" alt="Portrait de ${musicien.prenom} ${musicien.nom}">
      <p>${formateDate(musicien.naissance)}<br>-<br>${formateDate(musicien.mort)}</p>
    </article>`;
}

// Étape 4 : une fiche par musicien
for (const musicien of musiciens) {
  ajouteHTML(creeFiche(musicien));
}
