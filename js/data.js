/* =========================================================
   CONTENU DU PORTFOLIO — tout ce qui est à personnaliser est ici
   (les passages marqués « à compléter » sont des exemples à remplacer)
   ========================================================= */

const PROFILE = {
  first: "Emma",
  last: "Adelisse",
  name: "Emma Adelisse",
  role: "Étudiante en graphique & digitale design"
};

/* ---- Fiche signalétique (l'identité reste masquée : elle se révèle à la fin) ---- */
const INFO = {
  formation: [
    { date: "En cours", text: "BUT MMI — Métiers du Multimédia et de l'Internet (3ᵉ année)" },
    { date: "À compléter", text: "Diplôme précédent — Établissement" }
  ],
  parcours: [
    { date: "À compléter", text: "Stage / projet / expérience : ce que tu y as fait" },
    { date: "À compléter", text: "Autre expérience marquante" }
  ],
  recherche: {
    short: "Stage dispo !",
    text: "Je recherche un stage du 2 mars au 18 juin, en graphisme et en montage vidéo. Motivée, soucieuse du détail et passionnée par le numérique."
  }
};

/* ---- Post-its de qualités (3 à 5, un mot-clé chacun) ---- */
const QUALITIES = [
  { kw: "Motivée",     text: "Toujours partante pour relever un nouveau défi créatif." },
  { kw: "Minutieuse",  text: "Soucieuse du détail : alignements, typographie, finitions." },
  { kw: "Passionnée",  text: "Le numérique et le graphisme, c'est ce qui me fait avancer." },
  { kw: "Créative",    text: "Je lie connaissances techniques et sens aigu de l'esthétique." }
];

/* ---- Projets : un dossier par affaire (à compléter) ----
   weapons = arme du crime (logiciels) · scene = scène de crime (visuel du rendu)
   clue = indice retenu (compétence prouvée) */
const PROJECTS = [
  {
    n: "01", tab: "Affaire 01", name: "Projet 1", color: "#c0392b", stamp: "CLASSÉ",
    weapons: ["Photoshop", "Illustrator"],
    scene: "assets/project-web.svg", sceneCaption: "scène de création",
    summary: "À compléter : le contexte, ta mission, les contraintes et le résultat final de ce projet.",
    clue: "Direction artistique & mise en page"
  },
  {
    n: "02", tab: "Affaire 02", name: "Projet 2", color: "#2f6fb5", stamp: "CLASSÉ",
    weapons: ["After Effects", "Premiere Pro"],
    scene: "assets/project-app.svg", sceneCaption: "scène de création",
    summary: "À compléter : ce que tu as conçu, comment tu as procédé et ce que tu en as retiré.",
    clue: "Animation & montage vidéo"
  },
  {
    n: "03", tab: "Affaire 03", name: "Projet 3", color: "#c99a1c", stamp: "CLASSÉ",
    weapons: ["Illustrator", "Photoshop"],
    scene: "assets/project-identity.svg", sceneCaption: "scène de création",
    summary: "À compléter : identité visuelle, logo, charte… présente ta démarche étape par étape.",
    clue: "Création d'identité visuelle"
  },
  {
    n: "04", tab: "Affaire bonus", name: "Affaire bonus", color: "#2e8b57", stamp: "BONUS",
    weapons: ["Au choix"],
    scene: "assets/deco-1.svg", sceneCaption: "projet perso",
    summary: "Un clin d'œil pour le recruteur qui est allé au bout de la pile : un projet personnel.",
    clue: "Curiosité & envie de créer"
  }
];

/* ---- Timeline (viseur de caméra) — à compléter ---- */
const TIMELINE = [
  { date: "2023", title: "Début du BUT MMI", text: "Entrée en formation Métiers du Multimédia et de l'Internet." },
  { date: "2024", title: "À compléter", text: "Un projet, un stage ou un moment clé de ta deuxième année." },
  { date: "2025", title: "À compléter", text: "Une expérience ou un projet marquant de ta troisième année." },
  { date: "2026", title: "Stage", text: "Disponible du 2 mars au 18 juin pour un stage en graphisme et montage vidéo." }
];

/* ---- Rapport d'expertise : compétences techniques (niveaux à ajuster) ---- */
const SKILLS = [
  { name: "Graphisme",      level: 88, note: "Compétence clé" },
  { name: "Montage vidéo",  level: 82, note: "Compétence clé" },
  { name: "Adobe Photoshop",     level: 90, note: "Retouche, photomontage, textures" },
  { name: "Adobe Illustrator",   level: 85, note: "Vectoriel, logos, illustrations" },
  { name: "Adobe Premiere Pro",  level: 80, note: "Montage vidéo" },
  { name: "Adobe After Effects", level: 72, note: "Motion design, animation" }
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
