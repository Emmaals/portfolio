/* =========================================================
   CONTENU DU PORTFOLIO — tout ce qui est à personnaliser est ici
   (les passages marqués « à compléter » sont des exemples à remplacer)
   NB : les textes de la fiche signalétique, du dossier final et des
   4 pages de projets sont DANS tes images (assets/*.webp).
   ========================================================= */

const PROFILE = {
  first: "Emma",
  last: "Adelisse",
  name: "Emma Adelisse",
  role: "Étudiante en graphique & digitale design"
};

/* ---- Post-its de qualités : image (ton visuel) + texte qui apparaît au zoom ---- */
const QUALITIES = [
  { kw: "Motivée",   img: "assets/postit-motivee.webp",   text: "Toujours partante pour relever un nouveau défi créatif." },
  { kw: "Créative",  img: "assets/postit-creative.webp",  text: "Je lie connaissances techniques et sens aigu de l'esthétique." },
  { kw: "Autonome",  img: "assets/postit-autonome.webp",  text: "Je mène un projet de A à Z, de l'idée à la livraison." },
  { kw: "Organisée", img: "assets/postit-organisee.webp", text: "Soucieuse du détail : rigueur dans les fichiers et les finitions." }
];

/* ---- Projets : chaque affaire = une page-image (assets/projet-N.webp) ----
   Les onglets sont placés par pourcentage sur l'image du dossier
   (left / width, en % de la largeur de l'image). */
const PROJECTS = [
  { n: "01", name: "La Conquête",      img: "assets/projet-1.webp", tab: { l: 1.8,  w: 13.5 }, alt: "Affaire n°01 — La Conquête (Photoshop)" },
  { n: "02", name: "Menu La Cabane",   img: "assets/projet-2.webp", tab: { l: 15.3, w: 14.0 }, alt: "Affaire n°02 — Menu La Cabane (Canva)" },
  { n: "03", name: "Vidéo promo",      img: "assets/projet-3.webp", tab: { l: 29.3, w: 12.6 }, alt: "Affaire n°03 — Vidéo promo (Adobe Premiere Pro)" },
  { n: "04", name: "Ferme des Loups",  img: "assets/projet-4.webp", tab: { l: 41.9, w: 17.8 }, alt: "Affaire n°04 — Ferme des Loups (Photoshop, Illustrator)" }
];

/* ---- Chronologie (viseur de caméra) : de la plus ancienne à la plus récente ---- */
const TIMELINE = [
  { date: "2021 – 2024",       title: "Baccalauréat Général",              text: "Jean Guéhénno, Fougères, France." },
  { date: "2024 – Présent",    title: "BUT MMI",                           text: "Métiers du Multimédia et de l'Internet — IUT Saint-Lô, France." },
  { date: "Août – Déc. 2025",  title: "Semestre à l'étranger",             text: "Cégep de Matane, Matane, Canada." },
  { date: "Avril – Juin 2026", title: "Stage",                             text: "La n°3 agency, Blainville-sur-Mer, France." }
];

/* ---- Contact (le badge est une image : on place des zones cliquables dessus) ---- */
const CONTACT = {
  email: "emma.adelisse07@gmail.com",
  phone: "06 43 79 30 19"
};

/* ---- Fils rouges : chaque paire relie deux cartes (ids des éléments) ---- */
const LINKS = [
  ["c-info", "c-q0"], ["c-q0", "c-me"], ["c-me", "c-q1"], ["c-q1", "c-q3"],
  ["c-q3", "c-proj"], ["c-proj", "c-skills"], ["c-skills", "c-time"],
  ["c-time", "c-q2"], ["c-q2", "c-info"]
];
