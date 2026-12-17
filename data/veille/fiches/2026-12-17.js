/* Fiches de veille ajoutées le 2026-12-17 (2). Format : voir README. */
window.VEILLE = (window.VEILLE || []).concat([
 {
  "id": "Ev1G_0ydITw",
  "titre": "Des skills plutôt que des agents : une méthode en trois étapes",
  "chaine": "Jérémy Guillo",
  "duree": 72,
  "lot": "2026-12-17",
  "categorie": "Technique",
  "public": 2,
  "interet": 2,
  "dev": 2,
  "usages": [
   "quotidien",
   "dev"
  ],
  "resume": "Short qui défend l'idée qu'il n'est pas nécessaire de créer des agents IA : il suffit de donner à l'assistant un mode d'emploi, appelé skill. Il propose une méthode en trois étapes pour en construire un.",
  "points": [
   "Selon la vidéo, deux ingénieurs d'Anthropic ont donné une conférence invitant à créer des skills plutôt que des agents ; aucune source n'est donnée.",
   "« Un skill, c'est simplement des fichiers et des dossiers sur votre ordinateur », selon l'auteur.",
   "Étape 1 : demander à l'assistant de vous interroger sur la tâche jusqu'à pouvoir la faire seul, puis lui demander d'en faire un skill.",
   "Étape 2 : lui donner une boîte à outils (modèles, fichiers, scripts, outils) enregistrée dans le skill.",
   "Étape 3 : lui faire vérifier son propre travail avant de le rendre ; selon l'auteur, c'est l'étape que presque tout le monde oublie.",
   "Le premier skill sera mauvais : il faut le corriger par des retours, comme un nouvel assistant. Fin promotionnelle : webinaire contre un commentaire."
  ],
  "avis": "Méthode simple et utile pour passer de la conversation ponctuelle à des consignes réutilisables, avec une étape de vérification souvent oubliée. Réserves : très court, conférence citée sans source, promesse d'automatiser toute une activité, non étayée, et renvoi vers un webinaire commercial.",
  "avisStructure": "La démarche (se faire interroger par l'IA, formaliser la tâche, prévoir une vérification) peut servir dans un atelier sur la rédaction de consignes réutilisables, quel que soit l'assistant utilisé.",
  "avisDev": "Rappelle une bonne pratique pour écrire des skills Claude Code : partir d'un entretien, y joindre outils et modèles, et inclure une auto-vérification ; réserve : aucun exemple concret de skill n'est montré.",
  "tags": [
   "skills",
   "agents",
   "claude",
   "méthode",
   "automatisation"
  ]
 },
 {
  "id": "_UHon3s0HxU",
  "titre": "Magnitude : un gros modèle réparti entre carte graphique, mémoire et disque",
  "chaine": "Seb4Code",
  "duree": 64,
  "lot": "2026-12-17",
  "categorie": "Outil",
  "public": 2,
  "interet": 2,
  "dev": 2,
  "usages": [
   "local",
   "dev"
  ],
  "resume": "Short qui présente Magnitude, un dépôt GitHub pour faire tourner un gros modèle d'IA sur son propre ordinateur. L'outil répartit les « petits spécialistes » du modèle entre carte graphique, mémoire et disque selon leur utilité.",
  "points": [
   "Beaucoup de gros modèles sont découpés en centaines de petits spécialistes, dont environ 5 % travaillent à chaque mot, selon la vidéo.",
   "Magnitude garde les plus utiles dans la carte graphique, les suivants en mémoire, et le reste sur le disque, plus lent.",
   "Usages cités : un assistant de code hors connexion et sans abonnement, ou tester l'IA sur du code confidentiel sans qu'il sorte de la machine.",
   "Mise en garde de l'auteur : la vitesse dépend du matériel ; tester avant de promettre quoi que ce soit à sa hiérarchie.",
   "Popularité annoncée (plus de 6 000 étoiles en une semaine) sans source ; les liens passent par un formulaire externe."
  ],
  "avis": "Explique simplement pourquoi certains gros modèles deviennent utilisables sur un ordinateur ordinaire, et pourquoi c'est intéressant pour garder ses données chez soi. Réserves : aucune démonstration ni mesure de vitesse, popularité non sourcée ; l'auteur reste lui-même prudent sur les performances.",
  "avisStructure": "Exemple accessible pour un module sur l'IA locale et la confidentialité : les données restent sur la machine, au prix d'une vitesse qui dépend du matériel.",
  "avisDev": "Même famille de techniques que Colibri et Qwen 4 (déchargement d'experts vers la RAM et le disque), à essayer pour un assistant de code hors ligne ; réserve : aucune mesure fournie, à tester sur sa propre machine.",
  "tags": [
   "ia locale",
   "inférence",
   "mixture of experts",
   "confidentialité",
   "github"
  ]
 }
]);
