/* ============================================================
   DONNÉES DU PORTFOLIO — c'est le seul fichier à modifier
   pour ajouter / changer un projet.
   ============================================================ */

// Profil (haut à droite)
const PROFIL = {
  nom: "Benjamin - Akehal daponte",
  photo: "ASSETS/Profile_Picture.jpeg",
  disponibilite: "Temps Partiel",   // "Libre" (vert) | "Temps Partiel" (orange) | "Indisponible" (rouge)
  avatar: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/AVATAR_GIF.gif?raw=true",   // gif affiché à gauche de la page profil
  avatarHit: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/AVATAR_hit_GIF.gif?raw=true",   // gif affiché quand on clique sur l'avatar
  avatarShow: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/AVATAR_show_GIF.gif?raw=true",   // gif qui apparaît en bas à droite d'une page de jeu (tout en bas) quand le jeu a un "commentaire"
  dureeCoup: 650,   // durée (en ms) pendant laquelle le gif "hit" reste affiché avant de revenir à l'avatar normal
  metier: "Game / Technical designer",   // cadre sous l'avatar (page profil)
  bulle: "Bienvenue sur mon portfolio de game designer. Découvrez mes expériences, compétences et projets qui illustrent ma passion pour le design de jeux vidéo.",   // bulle de dialogue au survol de l'avatar
  cv: "ASSETS/cv-benjamin-akehal--daponte.pdf",   // fichier téléchargé par le bouton à droite du nom
  competences: ["Game Design", "Level Design", "Unreal Engine", "Game Jams"],   // pour le futur cadre Skills (pas affiché pour l'instant)
  liens: [ { nom: "GitHub", url: "https://github.com/Mik0ia" } ],               // pas affiché pour l'instant
  naissance: { jour: 9, mois: 12, annee: 2006 },   // niveau et barre d'XP calculés automatiquement

  /* ---------- Cadre "Stats" de la page profil ---------- */
  stats: {
    // Jauge 1 : durée totale du diplôme et nombre d'années déjà passées (décimales possibles : 1.5)
    diplome: { label: "Diplôme", anneesTotal: 3, anneesFaites: 3,
                survol: "Bachelor en Game Design de 3 ans à Brassart - Aix-en-Provence." },   // survol : texte de la bulle au survol de la jauge

    // Jauge 2 : (années de pro de base + durée du stage DÉJÀ effectuée, en années) / prochain palier
    pro: { label: "Pro (junior)", anneesPro: 0, prochainPalier: 2,
            survol: "Expérience professionnelle cumulée avant d'être 'Confirmé'." },

    // Jauge 3 : progression entre la date de début et la date de fin du stage (format AAAA-MM-JJ).
    // Une fois la date de fin dépassée, la jauge reste pleine.
    stage: { label: "Stage", debut: "2026-07-06", fin: "2027-01-06",
             survol: "Stage de 6 mois en cours, du 6 juillet au 6 janvier." }          // ⚠ ajuste les dates réelles de ton stage
  },

  // Les 4 statistiques brutes : un texte + un nombre (décimales acceptées), tout est modifiable
  statsBrutes: [
    { texte: "Projets",              auto: "projets" },   // compté automatiquement : nombre de jeux dans la liste PROJETS ci-dessous
    { texte: "Langues",              valeur: 2.5 },
    { texte: "Logiciels maîtrisés",  auto: "logiciels" },   // compté automatiquement : nombre de skills au niveau "Expert" (liste SKILLS)
    { texte: "Litres de Crazy Tiger bus", valeur: 4 }
  ]
};

/* Chaque projet :
   id     : nombre entier UNIQUE (1, 2, 3...). Il sert à retrouver le texte du jeu dans textes.js.
            Ne change plus l'id d'un jeu une fois son texte écrit ; pour un nouveau jeu, prends le numéro suivant.
   type   : "Jeu Vidéo" | "Jeu de Société" | "Jeu Mobile"
   statut : "En cours" | "Terminé" | "En pause" | "Indisponible"
   image  : lien d'un jpg 500x500 (vide = placeholder)
   nom    : affiché au survol de la cartouche
   description : texte affiché sous la grosse cartouche 3D au survol (et dans le cadre de la page de présentation)
   video  : (facultatif) lien YouTube lu sur la page de présentation du jeu, dans le cadre "vidéo".
            Formats acceptés : https://www.youtube.com/watch?v=XXXXXXXXXXX | https://youtu.be/XXXXXXXXXXX | .../embed/... | .../shorts/...
            Pas de "video" (ou lien vide) = le cadre vidéo n'apparaît pas.
   commentaire : (facultatif) texte dit par l'avatar. Quand on scrolle tout en bas de la page du jeu, l'avatar apparaît
            dans le coin inférieur droit et une bulle de dialogue affiche ce texte.
            Pas de "commentaire" (ou texte vide) = l'avatar n'apparaît pas.
            Exemple :  commentaire: "Merci d'avoir lu jusqu'ici ! N'hésite pas à tester le jeu."
   medailles : (facultatif) liste de médailles, affichées de gauche à droite en bas à gauche de la cartouche.
            Chaque médaille :  { type: "bronze" | "argent" | "or", description: "texte de la bulle" }
            - page du jeu : les médailles se survolent, la description s'affiche dans une bulle de BD
            - accueil : les médailles sont visibles sur les cartouches mais ne se survolent pas
            Pas de "medailles" (ou liste vide) = aucune médaille.
            Exemple :  medailles: [ { type: "or", description: "1er prix de la Game Jam" }, { type: "bronze", description: "Prix du public" } ]
*/
const PROJETS = [
  { id: 1, type: "Jeu Vidéo", statut: "Terminé", image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/KC-5125_LOGO.png?raw=true", nom: "KC-5125",
    video: "https://youtu.be/ufGmag99ZkA", commentaire : "Dans ce projet, j'ai réalisé tous les Assets 3D et le Level Design.",   // ← colle ici le lien YouTube de la vidéo du jeu
    medailles: [   // ⚠ exemples : remplace-les par tes vraies médailles
      { type: "or", description: "4e sur 104 à la Mini Jame Gam #39" }
    ],
    description: "Un jeu d'horreur et de simulation de vol réalisé en 72 h lors d'une Mini Game Jam avec 2 de mes camarades de classe." },
  { id: 2, type: "Jeu Vidéo", statut: "Terminé",  image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/Mask_Operator_LOGO.png?raw=true",nom: "M.A.S.K Operator", video : "https://youtu.be/QF6UFinslqA?si=7tTyoIm4Lr_Gb_vd", 
    description: "Un FPS multijoueur asymétrique où les joueurs doivent réparer un générateur, dirigés par l'Opérateur, qui peut activer les différents modes de vue de leurs masques.",     
    medailles: [   // ⚠ exemples : remplace-les par tes vraies médailles
      { type: "or", description: "Prix du jury pour 'Meilleur développement'."}
    ], commentaire : "Nous avons réalisé ce jeu pour la 'Global Game Jam 2026' à Toulon (Var), et nous avons remporté le prix du jury 'Meilleur développement'." },
  { id: 3, type: "Jeu Vidéo", statut: "En cours", image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/Hearts_of_Auraliz_LOGO.png?raw=true", nom: "Hearts of Auraliz",
    description: "Un JRPG inspiré des années 2000, où on incarne Onde, qui doit apprendre à accepter sa partie refoulée pour retrouver son frère.", video : "https://youtu.be/3OmQrtZMm8o?si=rF9JlL9NaghHNBkm",
    medailles: [   // ⚠ exemples : remplace-les par tes vraies médailles
      { type: "argent", description: "Jury de Projet Personnel de Fin d'Études : 14,75/20."}
    ], commentaire : "Pour ce projet, j'ai fait l'intégralité du code et du Rig, ainsi que les Animations des ennemis. Pour les modélisations des personnages et les textures, j'ai eu l'aide de Maélys Puertas et Lisa Gasquy." },
  { id: 4, type: "Jeu Vidéo", statut: "Terminé",  image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/Bienvenue_dans_la_boite_LOGO.png?raw=true", nom: "Bienvenue dans la boite",
    description: "Une expérience de jeu d'horreur psychologique sous pression, réalisée pour la Jam Academy 2026 en 48 h avec une équipe d'étudiants.", video : "https://youtu.be/sQyV0iS2uXI?si=krelrUgQiagsbtet",
    medailles: [   // ⚠ exemples : remplace-les par tes vraies médailles
      { type: "or", description: "4e sur 41 à la Jam Academy 2026"}
    ], commentaire : "Ce projet a été réalisé pour la Jam Academy 2026, une Game Jam organisée par mon école 'Brassart Aix-en-Provence' et des écoles partenaires."},
  { id: 5, type: "Jeu Vidéo", statut: "Terminé", image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/Project_Humanize_LOGO.png?raw=true", nom: "Project : HUMANIZE",
    description: "Une expérience VR qui prend place dans l'esprit d'une intelligence qui vous emmène dans sa représentation des émotions : Sérénité et Liberté.", video : "https://youtu.be/skhaoye5Evs?si=Ew0DuPUe3VwuA8Zh" },
  { id: 6, type: "Jeu Vidéo", statut: "Terminé",  image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/Strokes_of_Madness_LOGO.png?raw=true", nom: "Strokes of Madness",
    description: "Un jeu dans lequel vous devez échapper à un monde surréaliste en pliant la gravité et en cartographiant votre sortie avec seulement un stylo.", video : "https://youtu.be/aoujy-BPc3A?si=v_l6DDu8jO8S6JNi", 
    medailles: [   // ⚠ exemples : remplace-les par tes vraies médailles
    { type: "bronze", description: "29e sur 104 à la Mini Jame Gam #48"}
    ], },
  { id: 7, type: "Jeu Vidéo", statut: "En pause", image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/Kenshin_Neko_LOGO.png?raw=true", nom: "Kenshin Neko",
    description: "Un court plateformer réalisé sous Unreal Engine en 1 mois, où vous incarnez un chat samouraï qui doit venger son maître.", video : "https://youtu.be/rxA72Ajj74o?si=Hyj6fA03QaMgVDjZ" },

  { id: 8, type: "Jeu de Société", statut: "En cours",  image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/ZTS_LOGO.png?raw=true", nom: "Zelda Triforce Showdown",
    description: "Un jeu de cartes à collectionner inspiré de l'univers de The Legend of Zelda : votre but sera de compléter votre Triforce avant vos adversaires ou d'être le seul survivant du champ de bataille pour l'emporter.", video : "https://youtu.be/8BUOZ74izR4" },
  { id: 9, type: "Jeu de Société", statut: "Indisponible", image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/TERRA_LOGO.png?raw=true", nom: "Terra Card Game",
    description: "Un jeu de cartes à collectionner simple et stratégique où chaque joueur incarne un chef d'armée et doit triompher des autres pour être le dernier sur le champ de bataille." },
  { id: 11, type: "Jeu de Société", statut: "En cours", image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/Contes_de_louest_LOGO.png?raw=true", nom: "Les Contes de l'Ouest",
    description: "Un jeu de rôle initiatique qui prend place au Far West, destiné à des joueurs de 10 ans et plus.", commentaire : "Cela fait maintenant plus de 3 ans que nous travaillons sur le jeu et nous cherchons activement une maison d'édition ou un imprimeur pour nous auto-éditer." },

  { id: 10, type: "Jeu Mobile", statut: "Terminé", image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/Untouchable_Meal_LOGO.png?raw=true", nom: "Untouchable Meal",
    description: "Un jeu d'ambiance RP multijoueur inspiré de l'Undercover et du Loup-Garou où les joueurs doivent aider Al Capone à récupérer la marchandise sans se faire démasquer par leurs ennemis." },
    
  { id: 12, type: "Jeu Vidéo", statut: "Terminé", image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/CARTOUCHES/Pas2Cadeaux_LOGO.png?raw=true", nom: "Pas 2 Cadeaux !",
    description: "Un jeu de tir en top down en coop ou vous devez récupérer les cadeaux volé par le boss de la mafia." }
];

/* ============================================================
   SKILLS (cadre "SKILLS" de la page profil)
   Ils s'affichent les uns sous les autres, dans l'ordre de cette liste.
   Si ça dépasse du cadre, la page défile.

   image       : lien d'un jpg/png carré (vide = placeholder)
   nom         : nom du skill
   description : texte affiché à côté du logo
   niveau      : "Amateur" (cadre bronze) | "Intermédiaire" (cadre argent) | "Expert" (cadre or)
                 -> le niveau s'affiche aussi dans une bulle au survol du skill
                 -> chaque skill au niveau "Expert" compte dans "Logiciels maîtrisés" (tous les skills sont des logiciels)
   ============================================================ */
const SKILLS = [
  // ⚠ exemples : remplace-les par tes vrais skills et tes vrais logos
  { image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/SKILLS/UE_LOGO.png?raw=true", nom: "Unreal Engine", niveau: "Expert",
    description: "Blueprints, prototypage de mécaniques et de niveaux, utilisé sur la plupart de mes projets." },
  { image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/SKILLS/Canva_LOGO.png?raw=true", nom: "Canva", niveau: "Expert",
    description: "Création de jeux de société et de jeux de cartes, ainsi que de présentations travaillées." },
  { image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/SKILLS/Blender_LOGO.png?raw=true", nom: "Blender", niveau: "Intermédiaire",
    description: "Modélisation, Rig et Animation de modèles 3D variés, spécialisés dans le style rétro." },
  { image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/SKILLS/Unity_LOGO.png?raw=true", nom: "Unity", niveau: "Intermédiaire",
    description: "Prototypage rapide et développement en C# pour des projets de Game Jam." },
  { image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/SKILLS/GitHub_LOGO.png?raw=true", nom: "Github", niveau: "Intermédiaire",
    description: "Indispensable à mes projets pour les stocker, ainsi que pour héberger des ressources." },
  { image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/SKILLS/Figma_LOGO.png?raw=true", nom: "Figma", niveau: "Intermédiaire",
    description: "Prototypage d'UI et création d'assets 2D pour tous les types de projets." },
  { image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/SKILLS/Claude_LOGO.png?raw=true", nom: "Claude", niveau: "Intermédiaire",
    description: "Outil pratique pour le vibe coding, le prototypage de jeux sur navigateur et autres." },
  { image: "https://github.com/Mik0ia/BAD_Portfolio/blob/main/ASSETS/SKILLS/Pt_LOGO.png?raw=true", nom: "Substance Painter 3D", niveau: "Amateur",
    description: "Création de textures pour mes assets 3D ; cet outil nécessite encore de l'apprentissage." },
];
