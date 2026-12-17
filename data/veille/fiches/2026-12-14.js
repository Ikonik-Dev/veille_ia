/* Fiches de veille ajoutées le 2026-12-14 (20). Format : voir README. */
window.VEILLE = (window.VEILLE || []).concat([
 {
  "id": "To0Ztw-brr8",
  "titre": "Capgemini Pau : développeurs assistés par IA et chaîne agentique",
  "chaine": "IA Pau",
  "duree": 725,
  "lot": "2026-12-14",
  "categorie": "Témoignage",
  "public": 3,
  "interet": 3,
  "dev": 3,
  "usages": [
   "metiers",
   "dev"
  ],
  "resume": "Conférence de dix minutes au festival IA Pau : un chef de projet et une conseillère en « delivery agentique » d'un pôle régional de Capgemini (une soixantaine de développeurs et DevOps) témoignent. Selon eux, l'IA n'a pas réduit leurs effectifs en 2026, mais elle a changé la façon de livrer le code.",
  "points": [
   "Impact sur les effectifs de développeurs et DevOps du pôle en 2026 : « zéro » ; des postes ont même été gagnés. L'intervenant est moins optimiste pour 2027.",
   "Le pôle recrute surtout des profils seniors, mais a encore recruté des juniors l'an dernier.",
   "Il refuse le terme « vibe coder » : on parle de développeurs assistés par IA, qui gardent du recul et valident le code généré, avec des revues de code.",
   "Changement d'état d'esprit en un an : on accepte davantage de ne pas tout relire, à condition d'avoir derrière une chaîne automatique de tests, de contrôle de robustesse et de sécurité. Comparaison avec le HTML de WordPress, que personne ne relit.",
   "Chaîne agentique type mise en place chez des clients : agents spécialisés (back-end, front-end, DevOps), puis un agent orchestrateur qui reçoit la « story » et délègue aux sous-agents.",
   "Un agent de revue de code, aligné sur les normes de sécurité, délègue à son tour les revues aux agents spécialisés ; une revue humaine peut suivre. Des validations humaines (« gates ») sont placées à intervalles réguliers.",
   "Les agents sont validés un par un avant d'être assemblés, pour qu'ils ne sortent pas de leur rôle.",
   "Facturation : au forfait, les gains de productivité font baisser le prix ; en assistance technique, la même personne produit plus. Aucun chiffre de gain n'est donné."
  ],
  "avis": "Témoignage de terrain, daté et localisé : selon ce pôle de développeurs, l'IA n'a pas réduit les effectifs en 2026 et l'embauche continue, y compris de juniors, mais le travail se déplace vers la vérification du code et le pilotage d'agents spécialisés avec des validations humaines. Réserves : un seul employeur, discours d'entreprise de services, aucun chiffre de productivité ni détail d'outillage ; l'intervenant est lui-même prudent pour l'année suivante.",
  "avisStructure": "Utile pour parler du métier de développeur à des personnes en reconversion : l'embauche continue selon ce pôle, mais le travail change de nature.",
  "avisDev": "Architecture concrète et transposable (sous-agents spécialisés, orchestrateur, agent de revue, validations humaines), proche de ce qu'on peut monter avec Claude Code ; réserve : schéma présenté sans détail d'outillage ni mesure de qualité.",
  "tags": [
   "agents de code",
   "revue de code",
   "emploi",
   "développeurs",
   "orchestration"
  ]
 },
 {
  "id": "1G9SWVxtwj0",
  "titre": "Qwen 4 : mémoire conditionnelle et IA locale avec 8 Go de VRAM",
  "chaine": "Nerdy Kings",
  "duree": 975,
  "lot": "2026-12-14",
  "categorie": "Technique",
  "public": 2,
  "interet": 2,
  "dev": 3,
  "usages": [
   "local",
   "actualite"
  ],
  "resume": "La vidéo explique l'architecture de Qwen 4 (Alibaba), un modèle à poids ouverts qui ajoute une grande table de mémoire inspirée des travaux de DeepSeek (« Engram »). Selon l'auteur, cette table peut être placée en RAM ou sur SSD, ce qui permet à des versions quantifiées de tourner avec 8 à 16 Go de VRAM ; il teste ensuite le modèle en local.",
  "points": [
   "Rappel : les modèles « Mixture of Experts » n'activent que quelques experts par token, mais tous les paramètres doivent rester accessibles rapidement.",
   "DeepSeek a publié en janvier 2026 une table de mémoire de combinaisons de tokens (n-grammes), retrouvées par une fonction de hachage : on récupère quelques lignes au lieu de tout calculer.",
   "Qwen 4 place une seule table d'environ 20,5 milliards de paramètres dès la deuxième couche ; 16 lignes lues par token, ce qui permet d'anticiper les accès et de la mettre en RAM ou sur SSD.",
   "Attention hybride : 30 couches d'attention linéaire (« Gated DeltaNet ») et 10 d'attention éparse, pour un contexte annoncé d'un million de tokens ; prédiction de plusieurs tokens à la fois pour accélérer.",
   "Scores donnés par Alibaba (éditeur) : 61,8 % sur un benchmark de développement logiciel, contre 42,2 % pour la version précédente de taille proche. Indice d'un évaluateur indépendant cité : 25 points contre 43 pour Qwen 4 Max.",
   "Limites citées : le modèle réfléchit longtemps et consomme beaucoup de tokens, et retrouve mal l'information dans de gros volumes de documents malgré le long contexte.",
   "Licence Apache 2.0 : téléchargement, modification et usage commercial possibles.",
   "Test : quantification autour de 4 bits, via llama.cpp et Open WebUI, sur une machine dédiée à l'IA locale (lien affilié avec réduction en description) ; scène 3D et jeu de vaisseau générés, corrects après une itération."
  ],
  "avis": "Bonne explication de pourquoi certains modèles récents deviennent utilisables sur des machines modestes : selon la vidéo, Qwen 4 place une grande table de mémoire en RAM ou sur SSD. Réserves : scores publiés par l'éditeur, test anecdotique sur des prompts de démonstration, machine de test présentée avec un lien affilié, plusieurs noms issus de sous-titres automatiques ; la faiblesse annoncée sur la recherche dans de longs documents reste à mesurer.",
  "avisStructure": "Utile pour un module sur l'IA locale et la souveraineté des données.",
  "avisDev": "Piste concrète pour un RAG local : un modèle à poids ouverts sous Apache 2.0 qui déporte une partie des paramètres en RAM ou sur SSD, à essayer avec llama.cpp ; réserve : faiblesse annoncée sur la recherche dans de longs documents, à mesurer avant de l'utiliser pour du RAG.",
  "tags": [
   "qwen",
   "ia locale",
   "architecture",
   "quantification",
   "llama.cpp",
   "vram"
  ]
 },
 {
  "id": "9GMMfCcQXB0",
  "titre": "Colibri : un très gros modèle sur PC portable, sans carte graphique",
  "chaine": "Melvynx",
  "duree": 48,
  "lot": "2026-12-14",
  "categorie": "Outil",
  "public": 2,
  "interet": 2,
  "dev": 2,
  "usages": [
   "local"
  ],
  "resume": "Short qui présente Colibri, un outil open source qui ferait tourner GLM-5.2 (744 milliards de paramètres) sur un PC portable sans carte graphique. Il garde environ 10 Go du modèle en RAM et lit le reste depuis le disque.",
  "points": [
   "Le modèle est lu au fur et à mesure depuis le disque, « un peu comme YouTube charge une vidéo ».",
   "Fonctionne hors ligne et expose une API compatible OpenAI et Anthropic : on peut le brancher sur ses outils, y compris Claude Code.",
   "C'est lent : une réponse peut prendre plusieurs minutes sur un portable ordinaire.",
   "Prérequis annoncés : au moins 16 Go de RAM et plus de 400 Go libres sur le disque.",
   "Chiffre de popularité (55 000 étoiles sur GitHub) donné sans source ; le lien passe par le site de l'auteur."
  ],
  "avis": "Illustre qu'on peut faire tourner un très gros modèle sans cloud, donc sans que les données sortent, en lisant le modèle depuis le disque. Réserves : très lent (plusieurs minutes par réponse), donc réservé à l'expérimentation ; short sans démonstration chiffrée, popularité non sourcée, lien de téléchargement via un site intermédiaire.",
  "avisStructure": "Exemple concret pour montrer qu'une IA peut fonctionner sans envoyer les données dans le cloud, au prix d'une forte lenteur.",
  "avisDev": "Intéressant pour comprendre le déchargement sur disque et pour tester un modèle local derrière une API compatible Anthropic ; réserve : plusieurs minutes par réponse, inutilisable pour un usage interactif.",
  "tags": [
   "ia locale",
   "inférence",
   "open source",
   "api",
   "glm"
  ]
 },
 {
  "id": "VSFAM7h3e7k",
  "titre": "Les skills officiels d'Obsidian pour donner une mémoire à un agent",
  "chaine": "pic poc",
  "duree": 43,
  "lot": "2026-12-14",
  "categorie": "Outil",
  "public": 2,
  "interet": 1,
  "dev": 3,
  "usages": [
   "dev",
   "quotidien"
  ],
  "resume": "Short qui présente sept skills publiés par Obsidian, une application de prise de notes en Markdown. Ils apprennent à un agent IA (Claude, ChatGPT, Cursor…) à lire et écrire dans les notes, qui servent alors de mémoire.",
  "points": [
   "Exemple : on donne à l'agent le lien d'un comparatif de smartphones, il en tire une note propre, sans publicité, rangée dans le dossier choisi.",
   "Les skills couvrent le Markdown, les tableaux, les kanbans et les cartes mentales, selon la description.",
   "Plus tard, l'agent cherche dans les notes pour retrouver un détail.",
   "Les notes restent sur l'ordinateur ; l'application est gratuite (lien vers les tarifs en description).",
   "La description donne le dépôt officiel comme source et précise que la vidéo a été faite avec l'aide de l'IA (voix et montage)."
  ],
  "avis": "Présentation de skills publiés par Obsidian qui permettent à un agent IA de lire et d'écrire dans des notes Markdown restées sur l'ordinateur, qui lui servent de mémoire. Réserves : la vidéo ne montre ni l'installation ni le contenu des skills, il faut lire le dépôt ; elle suppose de savoir utiliser un agent. Point positif : elle cite sa source et signale qu'elle est réalisée avec l'IA.",
  "avisDev": "À tester avec Claude Code : une mémoire de projet en fichiers Markdown locaux, lisible et versionnable ; réserve : la vidéo ne montre ni l'installation ni le contenu des skills, il faut lire le dépôt.",
  "tags": [
   "obsidian",
   "skills",
   "mémoire",
   "agents",
   "markdown"
  ]
 },
 {
  "id": "yYxIFto3IRY",
  "titre": "50 agents IA dans Minecraft bloqués par excès de prudence",
  "chaine": "L'information IA",
  "duree": 82,
  "lot": "2026-12-14",
  "categorie": "Analyse",
  "public": 3,
  "interet": 2,
  "dev": 2,
  "usages": [
   "comprendre",
   "dev"
  ],
  "resume": "Short qui raconte une expérience de chercheurs liés à Y Combinator : 50 agents IA lâchés dans Minecraft avec la consigne de bâtir une civilisation. Après une première nuit meurtrière, ils ont multiplié règles, permis et responsables, sans jamais construire de civilisation.",
  "points": [
   "La première nuit, les agents sont morts 22 fois (sur 34 morts dans toute la partie), alors que mourir ne leur coûtait que leur équipement.",
   "Ils se sont ensuite cachés dans des abris toutes les nuits.",
   "Après un vol de nourriture, une « enquête » de plusieurs heures de jeu a abouti à interdire de lancer de la nourriture ; l'agente visée a attendu deux jours pour manger.",
   "La cheffe, jamais élue (elle était première de la liste), a stoppé constructions et exploration ; au 8e jour, quatre agents ont passé 13 heures de jeu à nommer un responsable de l'engrais pour un bloc de blé.",
   "Les chercheurs parlent de « prudence qui s'accumule » et disent observer la même chose chez les agents qui codent : bloqués sur une étape ou effrayés de toucher à l'application en ligne.",
   "Sources indiquées en description (page du laboratoire, octobre 2026) ; durées en temps du jeu."
  ],
  "avis": "Récit d'une expérience où 50 agents IA, chargés de bâtir une civilisation dans Minecraft, se sont paralysés à force de règles et de prudence : un groupe d'agents n'est pas « intelligent » par défaut. Sources indiquées en description. Réserves : récit très court, expérience unique, interprétation donnée par les chercheurs eux-mêmes, parallèle avec les agents qui codent affirmé sans exemple.",
  "avisStructure": "Bon support de discussion pour un public non spécialiste sur les limites des agents.",
  "avisDev": "Rappel utile pour cadrer des agents de code : trop de garde-fous ou d'échecs initiaux peuvent les rendre inopérants, il faut des consignes claires sur ce qu'ils ont le droit de faire ; réserve : le parallèle avec le code est affirmé sans exemple.",
  "tags": [
   "agents",
   "multi-agents",
   "comportement",
   "expérience",
   "prudence"
  ]
 },
 {
  "id": "5TZrikfKrKs",
  "titre": "GPT-6.3 Astra : dix démonstrations virales",
  "chaine": "Melvynx",
  "duree": 170,
  "lot": "2026-12-14",
  "categorie": "Actualité",
  "public": 1,
  "interet": 1,
  "dev": 2,
  "usages": [
   "actualite"
  ],
  "resume": "Compilation de dix démonstrations du modèle GPT-6.3 Astra d'OpenAI, présenté comme sorti le 11 décembre : jeux, films et moteurs 3D générés par du code, analyse audio et vidéo. La vidéo finit sur une comparaison de coût avec Claude.",
  "points": [
   "Un jeu de tir 3D codé en 50 minutes, avec 2 % du forfait à 200 dollars, sans image téléchargée ; d'autres jeux et une animation médicale « entièrement en code ».",
   "Un « mode persistant » : une seule demande, puis des heures de travail autonome, parfois plus d'une journée (moteur de rendu 3D codé en 6 heures, film de 60 secondes en 4K produit pendant la nuit).",
   "Le modèle piloterait aussi des logiciels (Unreal Engine, Blender, une plateforme de génération d'images) : tout n'est donc pas du code.",
   "Nouveauté annoncée : il analyse le son et la vidéo directement, et non plus une transcription ou des images fixes ; quelqu'un en a fait un « détecteur de mensonges », que l'auteur dit ne pas savoir fiable.",
   "Un dirigeant d'une entreprise d'IA médicale annonce 20 bonnes réponses sur 20 à son test de radiologie : source intéressée, non vérifiée.",
   "Comparaison d'un développeur : 4 % de la limite pour 3 heures contre 40 % pour 5 heures avec Opus 5.5 ; sur Terminal-Bench, coût de 4,40 dollars contre près de 50 pour Claude Fable (65 %). Le score d'Astra est inaudible dans les sous-titres.",
   "Plusieurs démonstrations viennent de salariés d'OpenAI ; les chiffres de vues et de likes sont cités comme preuve."
  ],
  "avis": "Compilation de démonstrations de GPT-6.3 Astra (jeux, films, travail autonome de plusieurs heures, analyse du son et de la vidéo) qui donne une idée de ce que visent les agents longue durée. Réserves : vitrine de démonstrations choisies, plusieurs venant de salariés d'OpenAI ou de personnes intéressées, chiffres sans source, comparaisons de coût anecdotiques, vues et likes cités comme preuve. À regarder avec esprit critique.",
  "avisDev": "Donne une idée de ce que visent les agents de code longue durée et de la course au coût par tâche ; réserve : comparaisons de coût anecdotiques et non reproductibles en l'état.",
  "tags": [
   "openai",
   "gpt",
   "démonstrations",
   "agents de code",
   "benchmark"
  ]
 },
 {
  "id": "ct3vSqM57BY",
  "titre": "Remotion Create : un skill pour générer une vidéo en code React",
  "chaine": "Pépites Open Source",
  "duree": 61,
  "lot": "2026-12-14",
  "categorie": "Outil",
  "public": 1,
  "interet": 1,
  "dev": 2,
  "usages": [
   "creation",
   "dev"
  ],
  "resume": "Short qui présente Remotion Create, un skill pour agents de code (Claude Code, Codex, Cursor, Kimi Code, OpenCode). Sur une simple demande, l'agent crée un projet Remotion, installe les dépendances et ouvre Remotion Studio pour voir la vidéo se construire.",
  "points": [
   "Commande : /remotion-create suivie de la demande, par exemple une vidéo promo (« disquaire » selon la description).",
   "La vidéo est du code React : animations, textes, polices et audio sont écrits par l'agent.",
   "Le skill fait partie d'un pack de 14 skills Remotion (cartes animées, sous-titres, rendu final).",
   "Prérequis : Node.js, Git et un agent IA. Remotion a sa propre licence, à vérifier avant un usage professionnel.",
   "Chiffres de popularité (7 000 installations, 8 800 étoiles) donnés sans source ; lien obtenu en commentant un mot-clé."
  ],
  "avis": "Présentation d'un skill qui fait créer une vidéo en code React par un agent de code, de la création du projet à la prévisualisation. Réserves : suppose un environnement de développement, chiffres de popularité sans source, lien obtenu en commentant ; la vidéo signale elle-même que la licence de Remotion est à vérifier avant un usage professionnel.",
  "avisDev": "Exemple concret de skill qui enchaîne création de projet, dépendances et serveur de prévisualisation, à étudier comme modèle ; réserve : licence de Remotion à vérifier et lien distribué en message privé.",
  "tags": [
   "remotion",
   "skills",
   "vidéo",
   "react",
   "claude code"
  ]
 },
 {
  "id": "6daBMNf7xjE",
  "titre": "Les Échos : comment la rédaction a adopté l'IA",
  "chaine": "Paul Automatise",
  "duree": 63,
  "lot": "2026-12-14",
  "categorie": "Témoignage",
  "public": 2,
  "interet": 2,
  "dev": 0,
  "usages": [
   "metiers",
   "societe"
  ],
  "resume": "Court extrait d'entretien avec le directeur des rédactions des Échos sur l'usage de l'IA. Il évoque un accord avec OpenAI pour rémunérer les contenus et une adoption sur la base du volontariat.",
  "points": [
   "Ouverture : une tribune serait refusée parce qu'un détecteur de texte IA (Pangram selon la description, « Panda » dans les sous-titres) l'estime à 92 % générée.",
   "Accord annoncé avec OpenAI : être payés pour les contenus plutôt que pillés.",
   "Méthode : quelques journalistes testent et construisent des prompts, puis l'outil est installé seulement chez ceux qui le veulent.",
   "La diffusion se fait par l'exemple : les collègues voient les gains sur l'écran du voisin et demandent l'installation, sans pression.",
   "Il dit utiliser un nouvel outil (« le Dot », nom incertain) qui voit ce qu'il fait à l'écran ; il le juge impressionnant et parfois inquiétant.",
   "Message final : l'IA fait le répétitif, les journalistes vont sur le terrain."
  ],
  "avis": "Extrait d'entretien avec le directeur des rédactions des Échos : accord avec OpenAI pour rémunérer les contenus et adoption de l'IA par volontariat, avec un petit groupe pilote et une diffusion entre collègues. Réserves : extrait d'une minute, sans résultat mesuré, noms d'outils incertains ; l'usage d'un détecteur de texte IA pour refuser des tribunes n'est pas discuté, alors que la fiabilité de ces outils est en question.",
  "avisStructure": "La méthode d'adoption décrite (groupe pilote, volontariat, diffusion entre pairs) peut nourrir une démarche interne de conduite du changement.",
  "tags": [
   "adoption",
   "conduite du changement",
   "presse",
   "volontariat",
   "détection ia"
  ]
 },
 {
  "id": "knfkgJ9njks",
  "titre": "Rapport du Forum économique mondial : les métiers qui résistent à l'IA",
  "chaine": "unefilleia",
  "duree": 42,
  "lot": "2026-12-14",
  "categorie": "Ressource",
  "public": 2,
  "interet": 2,
  "dev": 0,
  "usages": [
   "metiers"
  ],
  "resume": "Short qui résume un rapport du Forum économique mondial sur l'avenir des emplois. Deux familles de métiers y seraient favorisées : les métiers physiques et du soin, et ceux de la technologie et de la transition énergétique.",
  "points": [
   "Métiers physiques : agriculture, bâtiment, soins infirmiers, restauration.",
   "Métiers de la technologie et de la transition énergétique : sécurité, automatisation, IA, ingénierie de l'environnement.",
   "Un tableau des métiers en croissance et en déclin est montré à l'écran.",
   "La description cite la source (Future of Jobs Report 2027, horizon 2032) et précise que ce sont des prévisions, et que l'IA n'est pas la seule cause (économie, démographie, géopolitique, climat)."
  ],
  "avis": "Résumé d'un rapport du Forum économique mondial : selon la vidéo, métiers physiques et du soin, et métiers de la technologie et de la transition énergétique seraient favorisés ; la description cite la source et rappelle qu'il s'agit de prévisions, et que l'IA n'est pas la seule cause. Réserves : la vidéo simplifie (titre sur les métiers qui « survivent » à l'IA) et ne détaille rien, il faut lire le rapport.",
  "avisStructure": "Point d'entrée vers une source primaire utile pour l'orientation des personnes en reconversion, à lire avant de s'en servir.",
  "tags": [
   "emploi",
   "prospective",
   "reconversion",
   "rapport",
   "compétences"
  ]
 },
 {
  "id": "nrU1k_uNEpU",
  "titre": "Deepfakes : comment les repérer et se protéger des arnaques",
  "chaine": "Samizdat",
  "duree": 180,
  "lot": "2026-12-14",
  "categorie": "Ressource",
  "public": 3,
  "interet": 3,
  "dev": 0,
  "usages": [
   "societe",
   "creation"
  ],
  "resume": "Reportage de sensibilisation sur les trucages vidéo et vocaux par IA (visage, voix, décor, objets), suivi d'un commentaire de la chaîne. Il donne trois conseils pratiques contre les arnaques.",
  "points": [
   "Changer de visage, de voix ou de décor ne demande plus que quelques minutes et une simple photo, selon le reportage ; il y a deux ans, il fallait du temps et des compétences.",
   "Démonstrations : transformation d'une bouteille d'eau en parfum, faux lapin caressé.",
   "Risques cités : faux influenceurs, faux produits, faux appels vidéo imitant un proche qui demande de l'argent.",
   "Conseils : douter des vidéos virales ; chercher la mention IA sous la vidéo (pas toujours présente) ; convenir avec ses proches d'un mot-clé secret pour s'identifier en cas d'urgence.",
   "Seconde partie : opinion de la chaîne, qui juge les mentions IA des plateformes trop discrètes et demande un bandeau obligatoire.",
   "La vidéo n'a pas de titre (seulement des mots-clés) et ne cite pas la source du reportage."
  ],
  "avis": "Sensibilisation claire aux trucages vidéo et vocaux par IA, avec des exemples parlants et trois conseils simples contre les arnaques, dont le mot-clé secret à convenir avec ses proches. Réserves : origine du reportage non indiquée, et la fin est un commentaire d'opinion de la chaîne à distinguer des faits.",
  "avisStructure": "Directement réutilisable en sensibilisation, pour les collègues comme pour les personnes accompagnées.",
  "tags": [
   "deepfake",
   "arnaques",
   "sensibilisation",
   "sécurité",
   "voix"
  ]
 },
 {
  "id": "LHsP_x2LksI",
  "titre": "Ergo d'Amazon : un modèle « gratuit » qui pousse vers le cloud",
  "chaine": "Nocode Factory",
  "duree": 73,
  "lot": "2026-12-14",
  "categorie": "Actualité",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "business",
   "actualite"
  ],
  "resume": "Short qui présente Ergo, un modèle d'IA d'Amazon téléchargeable gratuitement. Selon la vidéo, il est si gros qu'il faut en pratique le faire tourner sur les serveurs d'Amazon et payer à l'usage, comme l'imprimante donnée et l'encre facturée.",
  "points": [
   "Le modèle est présenté comme gratuit et utilisable par toute entreprise.",
   "Stratégie décrite : attirer les entreprises qui construisent des agents vers les serveurs d'Amazon.",
   "Coût moyen d'une tâche de code : 1,41 dollar selon Amazon (chiffre de l'éditeur) ; un coût jusqu'à 16 fois supérieur chez ChatGPT, sans source.",
   "L'auteur rapproche cela d'une formule attribuée au Forum économique mondial (« tu ne posséderas rien… »), sans source.",
   "Fin promotionnelle : l'agence de l'auteur intègre ce type d'IA pour des entreprises ; lien obtenu en commentant."
  ],
  "avis": "Le seul point utile est l'idée qu'un modèle « gratuit » peut rester coûteux à exécuter et créer une dépendance au fournisseur. Réserves : contenu promotionnel pour l'agence de l'auteur, chiffre de l'éditeur ou sans source, formule attribuée sans source, et titre accrocheur qui présente l'IA comme gratuite.",
  "tags": [
   "amazon",
   "modèles ouverts",
   "cloud",
   "coûts",
   "promotion"
  ]
 },
 {
  "id": "0KJrcdDvSUE",
  "titre": "Prospection automatisée : refaire le site d'un artisan sans lui demander",
  "chaine": "Eric Djavid - IA et Automatisations",
  "duree": 37,
  "lot": "2026-12-14",
  "categorie": "Business",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "business",
   "societe"
  ],
  "resume": "Short qui décrit une automatisation avec Claude : repérer sur Google Maps des entreprises au site daté, leur refaire un site avec leurs informations, le mettre en ligne et leur envoyer le lien via leur propre formulaire de contact.",
  "points": [
   "Le commerçant reçoit ce qui ressemble à une demande entrante normale, et découvre un site déjà refait.",
   "L'opération peut être répétée sur des centaines d'entreprises, selon la vidéo.",
   "La description fixe des règles : professionnels uniquement, 20 envois par jour au maximum, validation de chaque envoi.",
   "Code et guide d'installation envoyés en message privé contre un commentaire."
  ],
  "avis": "Description d'une automatisation de prospection : refaire le site d'entreprises sans leur demander et le leur envoyer via leur formulaire de contact. Réserves : contenu promotionnel, code envoyé contre un commentaire ; le procédé pose des questions que la vidéo n'aborde pas (réutilisation des informations et de l'image d'une entreprise sans accord, messages commerciaux envoyés par un formulaire prévu pour autre chose).",
  "tags": [
   "prospection",
   "automatisation",
   "claude",
   "éthique",
   "promotion"
  ]
 },
 {
  "id": "RXuljy7ixyg",
  "titre": "500 € par mois d'abonnements IA présentés comme une équipe",
  "chaine": "Le Raphiné - Astuces IA",
  "duree": 52,
  "lot": "2026-12-14",
  "categorie": "Témoignage",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "business",
   "dev"
  ],
  "resume": "L'auteur dit payer environ 500 € par mois d'abonnements IA (Claude, Grok, ChatGPT) et les compter comme des salaires. Il montre un Mac mini allumé en permanence où un agent « chef des opérations » répartit le travail entre d'autres agents.",
  "points": [
   "Chaque matin, l'agent principal propose dix idées de contenu.",
   "D'autres agents écrivent dans son style, regardent des vidéos en accéléré, publient et répondent aux messages Instagram.",
   "Le tout aurait été construit avec Claude Code ; les résultats arrivent sur un tableau de bord où l'auteur valide ou demande des modifications.",
   "Argument : 500 € par mois coûtent moins de la moitié d'un salaire.",
   "Aucun résultat mesuré n'est donné ; lien vers le site de l'auteur."
  ],
  "avis": "Un créateur montre son organisation d'agents IA (environ 500 € d'abonnements par mois) qui proposent des idées, écrivent, publient et répondent aux messages à sa place. Réserves : aucun résultat mesuré, comparaison avec un salaire simpliste (ni qualité ni temps de supervision), et confier des réponses aux messages à un agent pose des questions de transparence envers les interlocuteurs.",
  "tags": [
   "agents",
   "automatisation",
   "coûts",
   "création de contenu",
   "claude code"
  ]
 },
 {
  "id": "Bvy9CLhoJJk",
  "titre": "MiroFish : simuler des milliers de personnes pour tester une idée",
  "chaine": "Le Raphiné - Astuces IA",
  "duree": 76,
  "lot": "2026-12-14",
  "categorie": "Outil",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "comprendre",
   "business"
  ],
  "resume": "Short qui présente MiroFish, un logiciel open source qui invente des milliers de personnages et les fait débattre d'une idée sur deux faux réseaux sociaux. Il produit ensuite un rapport sur qui serait d'accord, qui non, et pourquoi.",
  "points": [
   "Exemple : un service de réceptionniste connectée pour cabinets dentaires à 100 € par mois ; un dentiste trouve ça cher, un patient s'inquiète de qui écoute ses appels.",
   "On peut ensuite discuter avec n'importe quel personnage simulé.",
   "Codé en dix jours et classé premier mondial, selon la vidéo, sans source ; financé par un groupe chinois du jeu vidéo (« Chanda » dans les sous-titres, nom incertain).",
   "Gratuit et installé sur son ordinateur, mais gourmand : les créateurs conseillent de commencer avec moins de 40 tours.",
   "La vidéo précise que ce ne sont pas de vrais clients, mais une IA qui les représente."
  ],
  "avis": "Présentation d'un logiciel qui simule des milliers de personnages pour débattre d'une idée. Bon exemple pour discuter des limites : des avis simulés reflètent les biais du modèle, pas un vrai public ; la vidéo le dit, mais présente quand même l'outil comme un moyen de valider une idée. Réserves : classement et financement cités sans source, nom incertain.",
  "tags": [
   "simulation",
   "agents",
   "open source",
   "marketing",
   "biais"
  ]
 },
 {
  "id": "bub7d_XdSsI",
  "titre": "Manus 2.0 : démonstration promotionnelle d'un agent généraliste",
  "chaine": "Gabzer MP4 youtubeur",
  "duree": 50,
  "lot": "2026-12-14",
  "categorie": "Outil",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "quotidien",
   "creation"
  ],
  "resume": "Short qui présente Manus 2.0, un agent en ligne qui crée jeux vidéo, présentations et montages vidéo à partir d'une consigne. Présenté comme l'outil le plus puissant du marché, sans comparaison.",
  "points": [
   "Montage vidéo : on fournit ses rushs et une consigne, l'agent les trie et sort une vidéo prête à publier en quelques secondes.",
   "Création d'un petit jeu en quelques minutes, montrée à l'écran.",
   "Un mode « flex » qui adapterait l'outil à la façon de travailler, sans explication.",
   "Lien envoyé en message privé contre un commentaire ; aucune information sur les données ni sur le prix."
  ],
  "avis": "Démonstration promotionnelle de Manus 2.0, un agent en ligne qui crée jeux, présentations et montages vidéo. Réserves : présenté comme le plus puissant du marché sans comparaison, affirmations non étayées, lien envoyé contre un commentaire, et rien sur le prix ni sur l'endroit où partent les fichiers fournis.",
  "tags": [
   "manus",
   "agents",
   "promotion",
   "montage vidéo"
  ]
 },
 {
  "id": "tqO_FCGYtj4",
  "titre": "Vendre des sites web créés par IA aux commerces locaux",
  "chaine": "Matheo Estrela",
  "duree": 86,
  "lot": "2026-12-14",
  "categorie": "Business",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "business"
  ],
  "resume": "L'auteur demande à ChatGPT quel business lancer en 2026, qui répond : vendre des sites web aux commerces locaux. Il utilise ensuite une plateforme qui repère les entreprises sans site et génère leur site sans coder.",
  "points": [
   "Chiffres attribués à ChatGPT : un site se vendrait 500 à 1 500 €, et huit ventes par mois rapporteraient 12 000 € ; aucune base.",
   "La plateforme affiche sur une carte les professionnels sans site (ici des kinésithérapeutes à Paris) et propose un script d'appel.",
   "Le site est généré après quelques choix (ambiance, couleurs, objectif) puis publié.",
   "Nom de la plateforme incertain (« craft.fr » dans les sous-titres).",
   "Introduction sans rapport avec le sujet (prix d'une voiture de luxe)."
  ],
  "avis": "Promesse de revenus en vendant aux commerces locaux des sites générés par IA, sur la base d'une réponse de ChatGPT. Réserves : chiffres de revenus sans aucune base, nom de la plateforme incertain, introduction sans rapport. Utile seulement comme contre-exemple pour apprendre à vérifier ce genre de promesse.",
  "tags": [
   "création de site",
   "no-code",
   "business",
   "promesse de revenus"
  ]
 },
 {
  "id": "Ja1CmgpGMl4",
  "titre": "Tâches planifiées dans Claude : automatiser sans outil no-code",
  "chaine": "Romain Hélias",
  "duree": 22,
  "lot": "2026-12-14",
  "categorie": "Outil",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "quotidien"
  ],
  "resume": "Très court short qui montre la fonction « tâche planifiée » de Claude, présente aussi dans ChatGPT. On fixe une heure, un jour et une action, et Claude l'exécute au moment voulu, sans passer par n8n ou Make.",
  "points": [
   "La fonction se trouve dans l'interface de Claude ; un équivalent existe dans ChatGPT, selon la vidéo.",
   "Présentée comme une alternative aux outils no-code d'automatisation.",
   "Aucun exemple concret de tâche n'est montré ; la vidéo s'interrompt en cours de phrase.",
   "Description centrée sur une communauté en ligne de l'auteur."
  ],
  "avis": "Signale la fonction « tâche planifiée » de Claude, qui exécute une action à une heure choisie, sans outil no-code ; un équivalent existe dans ChatGPT selon la vidéo. Réserves : trop court, aucun exemple concret, vidéo interrompue en cours de phrase, aucune mise en garde sur l'accès aux données ni le contrôle des résultats.",
  "tags": [
   "automatisation",
   "tâches planifiées",
   "claude",
   "chatgpt"
  ]
 },
 {
  "id": "ZPLe0WNyo1U",
  "titre": "ArtCraft : des alternatives gratuites aux logiciels Adobe",
  "chaine": "Paul Automatise",
  "duree": 51,
  "lot": "2026-12-14",
  "categorie": "Outil",
  "public": 1,
  "interet": 1,
  "dev": 0,
  "usages": [
   "autres"
  ],
  "resume": "Short qui présente ArtCraft, un ensemble de 13 applications gratuites et open source présentées comme remplaçant la suite Adobe, et même Word et PowerPoint. La vidéo affirme qu'Adobe est « officiellement mort ».",
  "points": [
   "Équivalences annoncées : retouche photo, montage vidéo avec timeline, développement photo, dessin vectoriel, édition de PDF.",
   "Le lot inclurait aussi traitement de texte, présentation et mise en page.",
   "Disponible sur Mac, Windows et dans le navigateur, selon la vidéo.",
   "Économie annoncée de 840 € par an, calculée sur le prix de la suite Adobe donné par l'auteur.",
   "Aucune démonstration de qualité ni comparaison réelle avec les logiciels remplacés ; liste envoyée en message privé."
  ],
  "avis": "Présentation d'un ensemble de logiciels gratuits et open source présentés comme remplaçant la suite Adobe. Réserves : titre accrocheur (« Adobe officiellement mort ») qui promet bien plus que ce qui est montré, aucune démonstration de qualité ni comparaison, rien sur la maturité ni l'origine de ces logiciels, liste envoyée en message privé ; sans lien réel avec l'IA.",
  "tags": [
   "open source",
   "alternatives",
   "adobe",
   "logiciels gratuits"
  ]
 },
 {
  "id": "3FAIlWWUcGI",
  "titre": "Windows : afficher toutes les applications installées",
  "chaine": "Le Raphiné - Astuces IA",
  "duree": 30,
  "lot": "2026-12-14",
  "categorie": "Ressource",
  "public": 1,
  "interet": 1,
  "dev": 0,
  "usages": [
   "autres"
  ],
  "resume": "Astuce Windows sans lien avec l'IA : la commande shell:AppsFolder (Windows + R) affiche toutes les applications installées, y compris celles qu'on ne voit pas ailleurs. On peut ensuite les désinstaller par clic droit.",
  "points": [
   "Ouvrir la fenêtre Exécuter avec Windows + R.",
   "Taper shell:AppsFolder (commande donnée en description) puis Entrée.",
   "Faire défiler la liste et désinstaller par clic droit ce qui ne sert plus.",
   "Tutoriel illustré sur le site de l'auteur."
  ],
  "avis": "Astuce Windows sans lien avec l'IA : une commande affiche toutes les applications installées pour désinstaller ce qui ne sert plus. Réserve : sur des postes gérés par un prestataire, la désinstallation peut être bloquée ou réservée à l'administrateur.",
  "tags": [
   "windows",
   "astuce",
   "applications",
   "débutants"
  ]
 },
 {
  "id": "eP3dSNeYOlY",
  "titre": "L'IA comme source de travail pour les développeurs",
  "chaine": "UNDER NDA",
  "duree": 1366,
  "lot": "2026-12-14",
  "categorie": "Analyse",
  "public": 2,
  "interet": 2,
  "dev": 2,
  "usages": [
   "metiers",
   "dev"
  ],
  "resume": "Un développeur expérimenté défend l'idée que l'IA, en poussant des non-spécialistes à créer applications et agents sans architecture ni garde-fous, va créer beaucoup de travail pour les développeurs. Selon lui, leur valeur se déplace de la syntaxe vers l'architecture, l'algorithmique, la sécurité et la responsabilité des systèmes.",
  "points": [
   "Chronologie selon l'auteur : il y a deux ans, du code « nul » ; il y a un an, un junior faible ; depuis environ deux mois, avec les derniers modèles, l'IA code plus vite et mieux que beaucoup de développeurs.",
   "Explosion de la production : 378 000 applications soumises par semaine sur l'App Store, forte hausse sur Steam et dans les cadrans de montres connectées (chiffres oraux ; seul l'App Store est sourcé en description).",
   "Incidents cités, sourcés en description : base de production effacée par un agent de code, faille ouverte sur un site généré (« 48 heures » à l'oral, 48 jours dans la description), fermeture d'une start-up de génération d'applications.",
   "Questions laissées de côté par ceux qui déploient : où vont les données des clients collées dans les chatbots, que faire si le service tombe en panne, qui est responsable quand un agent promet des remboursements, qui surveille la facture de tokens (anecdote d'un agent laissé tourner un week-end, sans source).",
   "Selon lui, le problème n'est pas la qualité du code mais l'absence de cadre : agents non « bornés », sans architecture ni algorithmique. Il cite la relecture d'architecture chez Amazon et l'apparition de « nettoyeurs de code généré » ; la description précise qu'Amazon conteste que l'IA soit la cause de ses pannes.",
   "Signaux d'emploi cités : un tiers des entreprises rouvriraient des postes supprimés ; offres d'ingénieur IA en hausse de 143 % (« tous les mois » à l'oral, « en un an » selon la description).",
   "Il affirme que coder relève d'une logique innée (« on l'a ou on l'a pas »), en s'appuyant sur le chiffre de 0,6 % de la population qui sait coder : opinion non étayée.",
   "La description nuance le titre : c'est un pari, pas une statistique ; le marché global des développeurs reste stable et les débutants sont en difficulté."
  ],
  "avis": "Thèse d'un développeur expérimenté : l'IA, en poussant des non-spécialistes à déployer applications et agents sans cadre, créerait du travail pour les développeurs, dont la valeur se déplacerait vers l'architecture, la sécurité et la responsabilité. Les risques évoqués (données, panne, responsabilité, coûts) sont concrets et la plupart des incidents sont sourcés en description. Réserves : discours de conviction sans méthode ni exemple technique, titre accrocheur que l'auteur nuance lui-même, chiffres oraux qui ne correspondent pas à la description, anecdote sans source et thèse non étayée d'une logique « innée ».",
  "avisStructure": "Bon support pour discuter avec des collègues des risques d'un déploiement d'agents sans cadre, sans reprendre la thèse de la logique « innée » auprès de personnes en reconversion.",
  "avisDev": "Utile pour orienter sa montée en compétences : architecture, cadrage des agents, sécurité et responsabilité plutôt que syntaxe, et liste de sources sur les incidents de « vibe coding » ; réserve : discours de conviction, sans méthode ni exemple technique.",
  "tags": [
   "métier de développeur",
   "architecture",
   "agents",
   "sécurité",
   "emploi",
   "vibe coding"
  ]
 }
]);
