/* ==========================================================
   CONFIGURATION DU SITE — c'est le seul fichier à modifier
   pour changer les textes, les liens et les projets.
   ========================================================== */

const SITE = {
  brand: "Barkey",
  brandAccent: "Tech",
  logo: "assets/logo.png", // ton logo (carré, fond transparent ou foncé)
  tagline: "Mes applications et plateformes, au même endroit.",
  heroTitle: "Des outils simples pour mieux apprendre, vendre et travailler.",
  heroText:
    "Bienvenue sur ma plateforme. Découvre mes projets, ouvre-les en un clic et utilise ceux qui t'intéressent.",

  about: {
    title: "À propos de moi",
    name: "Aboubakar Assidikh Youssouf",
    photo: "", // ex: "assets/aboubakar.jpg" (laisse vide pour ne pas afficher de photo)
    paragraphs: [
      "Je suis entrepreneur à N'Djaména, au Tchad. Technicien en informatique de formation, je crée des applications et des plateformes simples pour répondre à des besoins concrets.",
      "Je partage aussi mes connaissances à travers des contenus éducatifs en ligne, et je dirige Barkey Light, mon activité dans l'énergie solaire."
    ]
  },

  // Liens de contact : laisse "" pour masquer un lien
  contact: {
    title: "Me contacter",
    text: "Une question, une idée ou envie de collaborer ? Écris-moi.",
    links: [
      { label: "WhatsApp", url: "" },
      { label: "TikTok", url: "" },
      { label: "Facebook", url: "" },
      { label: "Email", url: "" }
    ]
  },

  footerText: "Tous droits réservés."
};

/* ==========================================================
   PROJETS
   - Pour AJOUTER un projet : copie un bloc { ... }, colle-le dans la liste.
   - Pour RETIRER un projet : supprime son bloc (ou mets "visible: false").
   - L'ordre dans la liste = l'ordre d'affichage.
   - image : chemin vers une image (ex: "assets/devisrapide.png").
             Laisse "" pour afficher une couleur avec l'initiale du nom.
   - buttonLabel : le texte du bouton (ex: "Voir l'application",
                   "Télécharger l'application", "Accéder à la plateforme").
   ========================================================== */

const PROJECTS = [
  {
    name: "Devis Rapide",
    description: "Crée et envoie tes devis professionnels en quelques instants.",
    details:
      "Une application simple pour générer des devis propres depuis ton téléphone, sans compétences techniques. (Texte d'exemple : à remplacer.)",
    image: "",
    buttonLabel: "Voir l'application",
    link: "https://devisrapide.barkey.tech",
    visible: true
  },
  {
    name: "Soladima",
    description: "Une solution pensée pour simplifier ton quotidien.",
    details:
      "Description détaillée du projet Soladima. (Texte d'exemple : à remplacer par ta propre présentation.)",
    image: "",
    buttonLabel: "Voir l'application",
    link: "https://soladima.barkey.tech",
    visible: true
  },
  {
    name: "Learn",
    description: "Ma plateforme d'apprentissage en ligne, accessible partout.",
    details:
      "Un espace de formation (LMS) pour suivre des cours et progresser à ton rythme. (Texte d'exemple : à remplacer.)",
    image: "",
    buttonLabel: "Accéder à la plateforme",
    link: "https://learn.barkey.tech",
    visible: true
  }
];
