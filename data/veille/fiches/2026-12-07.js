/* Fiches de veille ajoutées le 2026-12-07 (15). Format : voir README. */
window.VEILLE = (window.VEILLE || []).concat([
 {
  "id": "w0N7rR5lSgw",
  "titre": "free-programming-books : des ressources gratuites pour apprendre l'informatique",
  "chaine": "Dovacre",
  "duree": 69,
  "lot": "2026-12-07",
  "categorie": "Ressource",
  "interet": 3,
  "dev": 1,
  "usages": [
   "metiers"
  ],
  "resume": "Short qui présente free-programming-books, un dépôt GitHub qui recense des livres, cours et fiches mémo gratuits sur l'informatique. Selon la vidéo, ce sont des ressources mises à disposition par leurs auteurs ou éditeurs, pas des copies piratées.",
  "points": [
   "Le dépôt liste des cours en ligne, fiches mémo et livres entiers : Python, réseau, Linux, bases de données, cybersécurité, etc.",
   "Il serait l'un des dépôts les plus étoilés de GitHub ; le chiffre de 400 000 étoiles est donné sans capture ni source.",
   "Beaucoup de langues ; l'anglais domine, mais il existe une section en français.",
   "Un site de recherche permet de chercher dans la liste sans parcourir le dépôt.",
   "Les ressources sont hébergées ailleurs : certains liens sont cassés et la qualité varie (la description le précise)."
  ],
  "avis": "Directement utile pour orienter des personnes en reconversion vers le numérique vers des ressources gratuites et légales, y compris en français. Réserves : c'est une liste de liens, pas un parcours ; il faut trier et vérifier chaque ressource avant de la recommander.",
  "tags": [
   "ressources",
   "apprentissage",
   "gratuit",
   "github",
   "reconversion"
  ]
 },
 {
  "id": "dETlBYvwWqg",
  "titre": "Klap : découper une vidéo longue en clips courts",
  "chaine": "Création Singulière",
  "duree": 57,
  "lot": "2026-12-07",
  "categorie": "Outil",
  "interet": 1,
  "dev": 0,
  "usages": [
   "fondamentaux"
  ],
  "resume": "Short promotionnel pour Klap, un service en ligne qui transforme une vidéo longue (à partir d'un lien YouTube) en une vingtaine de clips courts sous-titrés. Le titre oppose l'outil au montage avec Claude.",
  "points": [
   "On colle le lien d'une vidéo, l'outil génère des clips montés avec sous-titres animés et cadrage sur la personne qui parle.",
   "Chaque passage reçoit un « score de viralité » pour choisir quoi publier en premier ; la méthode de calcul n'est pas expliquée.",
   "Les sous-titres, la durée et le cadrage restent modifiables.",
   "Publication directe sur les réseaux connectés, avec calendrier et statistiques.",
   "Essai gratuit sans carte bancaire selon la vidéo ; lien dans la bio, contenu présenté comme une recommandation commerciale."
  ],
  "avis": "Peu utile pour la structure, sauf besoin ponctuel de communication vidéo. Contenu promotionnel ; envoyer ses vidéos et connecter ses comptes à un service en ligne demande de vérifier les conditions d'utilisation.",
  "tags": [
   "vidéo",
   "montage",
   "réseaux-sociaux",
   "promotion"
  ]
 },
 {
  "id": "2b4k0iuPYjI",
  "titre": "Faire travailler Claude Code en équipe d'agents hiérarchisée",
  "chaine": "HOUSSEIN",
  "duree": 72,
  "lot": "2026-12-07",
  "categorie": "Technique",
  "interet": 1,
  "dev": 2,
  "usages": [
   "dev"
  ],
  "resume": "Short qui résume un atelier attribué à « un ingénieur de chez Claude » (non nommé) : plus de 65 agents organisés avec un chef d'équipe, des chefs de projet et des tâches très découpées. L'idée défendue est que de petites tâches coûtent moins de jetons et donnent de meilleures réponses qu'un gros prompt.",
  "points": [
   "Selon la vidéo, presque tout le monde utilise Opus 5.5 comme un moteur de recherche ; « 1 % » seulement ferait travailler plusieurs agents (chiffre sans source).",
   "Organisation décrite : un agent chef d'équipe qui voit l'ensemble, trois agents chefs de projet, puis des agents d'exécution.",
   "Le travail est découpé en petites tâches : chaque agent reste concentré sur une seule chose.",
   "Un très gros prompt coûterait plus de jetons et produirait de moins bonnes réponses.",
   "Prompt proposé pour démarrer : « tu es mon chef d'équipe, découpe ce projet et confie chaque morceau à un agent ».",
   "Aucune source sur l'atelier d'origine ; le guide est obtenu en commentant (collecte de contacts)."
  ],
  "avis": "Peu utile pour la structure. L'idée de découper une tâche en petites étapes peut servir à expliquer le travail avec des agents, mais la vidéo ne montre rien.",
  "avisDev": "Rappel du principe orchestrateur / sous-agents et du découpage en petites tâches, à essayer avec les sous-agents de Claude Code ; réserve : source invérifiable et aucune mesure du coût réel d'une telle équipe.",
  "tags": [
   "claude-code",
   "agents",
   "orchestration",
   "tokens"
  ]
 },
 {
  "id": "OwfAqKU5p7E",
  "titre": "Amazon : modèle ouvert Ergo, puces maison et Claude en infrastructure dédiée",
  "chaine": "IA et Stratégie",
  "duree": 2001,
  "lot": "2026-12-07",
  "categorie": "Analyse",
  "interet": 2,
  "dev": 2,
  "usages": [
   "fondamentaux",
   "local"
  ],
  "resume": "Analyse de la stratégie d'AWS après deux annonces : Ergo, un modèle à poids ouverts d'Amazon, et le déploiement de Claude dans des infrastructures dédiées chez les clients. Selon la vidéo, Amazon cherche à rendre les modèles interchangeables pour vendre l'infrastructure (puces, routage, centres de données).",
  "points": [
   "Chiffres financiers cités sans source affichée : 26 % du marché du cloud pour AWS, croissance de 39 %, 220 milliards de dollars d'investissements matériels en 2026, trésorerie libre négative.",
   "Ergo : mélange d'experts texte de 1 100 milliards de paramètres (55 milliards actifs), contexte d'un million de jetons, 1 $ / 3 $ le million de jetons sur Bedrock ; benchmarks évoqués sans détail.",
   "Même compressé en 4 bits, Ergo pèserait 626 Go : impossible à héberger pour une PME. La licence interdit la revente en API aux entreprises de plus de 20 M$ de chiffre d'affaires.",
   "Explication technique : la lecture du prompt (prefill) dépend du calcul, l'écriture mot par mot (decode) dépend de la bande passante mémoire ; la nouvelle puce d'AWS sépare les deux.",
   "Claude installé dans des infrastructures dédiées (AI Factories, puces Nitro) : isolation qui empêcherait AWS comme Anthropic de lire les données. La vidéo précise que cela ne supprime pas le Cloud Act.",
   "Trois exigences qui bloquaient les entreprises européennes selon la vidéo : localisation des données, zéro rétention, conformité (RGPD, NIS 2, DORA).",
   "Conseils : router les tâches courantes vers des modèles moins chers en mesurant le coût par tâche réussie, garder son orchestration portable, surveiller les frais de sortie ; pour une PME, ne rien migrer.",
   "Mistral Large 4 présenté comme l'option de souveraineté juridique européenne."
  ],
  "avis": "Bon éclairage de contexte sur la souveraineté des données : la distinction entre confidentialité technique et exposition au Cloud Act, et le conseil de ne pas se rendre captif d'un fournisseur, servent la formation sur la sécurité des données. Réserves : très nombreux chiffres non sourcés, noms de produits souvent déformés par la transcription, et fin de vidéo qui renvoie vers un contenu payant (Patreon).",
  "avisDev": "Explication claire de la différence prefill / decode et du goulot de la bande passante mémoire, utile pour comprendre les vitesses d'inférence en local ; réserve : chiffres et benchmarks invérifiables, plusieurs noms de puces et de modèles incertains.",
  "tags": [
   "aws",
   "souveraineté",
   "cloud-act",
   "modèles-ouverts",
   "inférence",
   "routage"
  ]
 },
 {
  "id": "78CsfHYxyOs",
  "titre": "Cinq plugins pour économiser ses limites Claude Code",
  "chaine": "Baptiste Simard - IA",
  "duree": 64,
  "lot": "2026-12-07",
  "categorie": "Outil",
  "interet": 1,
  "dev": 2,
  "usages": [
   "dev"
  ],
  "resume": "Short qui présente cinq plugins pour Claude Code (Ponytail, Unslop, Context7, Claude Code Setup, Playwright) comme moyen de consommer moins et d'éviter des erreurs. La liste complète de 25 plugins est obtenue en commentant.",
  "points": [
   "Ponytail : obligerait Claude à vérifier qu'un code est utile ou n'existe pas déjà avant de l'écrire, pour consommer moins.",
   "Unslop : repère les marques d'une interface « faite par IA » (dégradés violets, icônes emoji) et la redessine.",
   "Context7 : fournit à Claude la documentation à jour des outils utilisés, pour éviter le code écrit pour une ancienne version.",
   "Claude Code Setup, présenté comme plugin officiel d'Anthropic : analyse le projet, recommande skills et outils, retire l'inutile.",
   "Playwright : Claude ouvre un vrai navigateur et vérifie le fonctionnement des pages comme un visiteur.",
   "Aucune mesure de l'économie annoncée ; le titre (« tes limites durent plus longtemps ») n'est pas démontré. Promotion d'un live et collecte de contacts."
  ],
  "avis": "Peu utile pour la structure. Contenu promotionnel et très rapide.",
  "avisDev": "Deux pistes concrètes à tester sur un projet Symfony : la documentation à jour (Context7) et les tests en navigateur (Playwright) ; réserve : aucune démonstration, et chaque plugin ajouté consomme lui-même du contexte.",
  "tags": [
   "claude-code",
   "plugins",
   "context7",
   "playwright",
   "tokens"
  ]
 },
 {
  "id": "8sWptWvQR0E",
  "titre": "Cinq mots de l'IA expliqués simplement",
  "chaine": "AMdigital, by Adrian",
  "duree": 55,
  "lot": "2026-12-07",
  "categorie": "Ressource",
  "interet": 2,
  "dev": 0,
  "usages": [
   "fondamentaux"
  ],
  "resume": "Short qui définit cinq termes : LLM, token, hallucination, fine-tuning et RAG, pour des dirigeants de petites entreprises. Les définitions sont courtes et accompagnées d'un conseil pratique.",
  "points": [
   "LLM : une machine qui a lu énormément de texte et prédit le mot suivant.",
   "Token : un petit morceau de texte ; c'est l'unité de facturation quand on branche une IA à ses outils.",
   "Hallucination : une réponse fausse donnée avec aplomb ; conseil : relire tout ce qui part chez un client.",
   "Fine-tuning : réentraîner un modèle sur ses propres exemples ; long et cher, rarement la première chose à faire.",
   "RAG : brancher l'IA sur ses documents pour qu'elle y cherche avant de répondre."
  ],
  "avis": "Bon support de départ pour une séance de fondamentaux : vocabulaire juste, avec deux conseils utiles (relire, ne pas commencer par le fine-tuning). Réserve : très court, à compléter par la question de la confidentialité des documents dans un RAG.",
  "tags": [
   "vocabulaire",
   "llm",
   "rag",
   "hallucination",
   "formation"
  ]
 },
 {
  "id": "uS08NQKB9UQ",
  "titre": "Ergo, le modèle ouvert d'Amazon, en une minute",
  "chaine": "Loucash",
  "duree": 104,
  "lot": "2026-12-07",
  "categorie": "Actualité",
  "interet": 1,
  "dev": 1,
  "usages": [
   "fondamentaux",
   "local"
  ],
  "resume": "Short sur Ergo, modèle à poids ouverts publié par Amazon, présenté comme proche des modèles frontière. Selon la vidéo, il est gratuit à télécharger mais trop gros pour la plupart des acteurs, ce qui pousse à passer par le service payant d'Amazon.",
  "points": [
   "Ergo serait au niveau d'Opus 5.5 et de « GPT-6 Astra » sur des benchmarks publiés par Amazon lui-même, ce que la vidéo signale.",
   "Le faire tourner soi-même demanderait l'équivalent de 350 000 € de matériel Nvidia (chiffre non sourcé).",
   "Prix cité sur Amazon Bedrock : 2,77 € le million de jetons en sortie ; la vidéo d'IA et Stratégie du même lot cite 3 $.",
   "Sur des tâches de code : 1,41 $ par tâche en moyenne et trois fois plus rapide qu'Opus 5.5, selon des tests en partie réalisés par Amazon.",
   "Lecture proposée : donner le logiciel pour vendre l'infrastructure et les puces maison."
  ],
  "avis": "Peu utile pour la structure : actualité très courte, chiffres d'éditeur. La vidéo longue d'IA et Stratégie sur le même sujet est plus complète.",
  "tags": [
   "amazon",
   "modèles-ouverts",
   "benchmarks",
   "prix"
  ]
 },
 {
  "id": "TI1RxOGLYb8",
  "titre": "ECC : 72 agents et des centaines de skills pour Claude Code",
  "chaine": "damyx_ai",
  "duree": 41,
  "lot": "2026-12-07",
  "categorie": "Outil",
  "interet": 1,
  "dev": 2,
  "usages": [
   "dev"
  ],
  "resume": "Short qui présente ECC, un dépôt GitHub gratuit (licence MIT) d'agents et de skills pour Claude Code, installé en deux commandes de plugin. Il propose un enchaînement planifier, construire, sécuriser, tester.",
  "points": [
   "Annonce : 72 agents, 328 skills et plus de 300 000 étoiles sur GitHub (chiffres non montrés).",
   "Installation : « /plugin marketplace add » avec l'adresse du dépôt, puis « /plugin install ».",
   "Planifier : un agent rédige le plan ; construire : le code est écrit en commençant par les tests.",
   "Sécuriser : le code est passé au crible des « 10 failles les plus connues » ; tester : vérification d'une couverture de 80 %.",
   "Aucune démonstration réelle ; le guide est envoyé en échange d'un commentaire et d'un abonnement."
  ],
  "avis": "Peu utile pour la structure. Troisième vidéo de la veille sur ce dépôt, sans élément nouveau.",
  "avisDev": "Organisation en étapes (plan, tests d'abord, revue de sécurité, couverture) dont on peut s'inspirer pour ses propres skills ; réserve : aucune démonstration, et installer des centaines de skills tierces sans les lire pose un problème de sécurité.",
  "tags": [
   "claude-code",
   "agents",
   "skills",
   "github",
   "tests"
  ]
 },
 {
  "id": "90pPMiYBmrw",
  "titre": "Claude Code qui vous appelle au téléphone (Bland)",
  "chaine": "Paul Automatise",
  "duree": 52,
  "lot": "2026-12-07",
  "categorie": "Outil",
  "interet": 1,
  "dev": 1,
  "usages": [
   "dev"
  ],
  "resume": "Short qui montre Claude Code passer un appel téléphonique pour demander des consignes à l'oral, via le service Bland. L'installation se ferait en collant un message avec son numéro et sa clé API.",
  "points": [
   "Démonstration : l'auteur demande à Claude de l'appeler, répond à l'oral, l'appel est transcrit et Claude reprend le travail.",
   "Prérequis : Claude Code et une clé API Bland, avec essai gratuit ; pas besoin de numéro propre ni de Twilio.",
   "Claude Code installerait lui-même la skill après un appel de test.",
   "Usage proposé : vérifier chaque matin GitHub, Slack et les mails, et appeler en cas de problème.",
   "Rien sur le coût après l'essai, ni sur ce que devient la voix transcrite chez le prestataire. Collecte de contacts pour le guide."
  ],
  "avis": "Peu utile pour la structure. Faire transiter des échanges de travail par un service vocal tiers pose une question de confidentialité.",
  "tags": [
   "claude-code",
   "téléphone",
   "agents",
   "notifications"
  ]
 },
 {
  "id": "qDrPYU4bRkE",
  "titre": "Le métier de forward deployed engineer en une minute",
  "chaine": "Paul Automatise",
  "duree": 56,
  "lot": "2026-12-07",
  "categorie": "Analyse",
  "interet": 2,
  "dev": 1,
  "usages": [
   "metiers"
  ],
  "resume": "Short qui décrit le forward deployed engineer : quelqu'un qui entre dans une entreprise, cartographie ses processus et y intègre l'IA. Il demanderait d'être excellent à la fois en conseil et en ingénierie.",
  "points": [
   "Salaires annoncés sans source : 100 000 € par an en France, un million de dollars aux États-Unis.",
   "Deux compétences rarement réunies : le conseil (processus, politique interne, usages) et l'ingénierie (modèles, évaluations, garde-fous, sécurité).",
   "Méthode en trois étapes : observer les équipes pendant des semaines et cartographier les processus ; simplifier (souvent 5 étapes sur 10, dont peut-être 3 confiées à un modèle) ; construire, déployer, évaluer, maintenir.",
   "Conseil pour s'entraîner : proposer un audit gratuit des processus d'une petite entreprise, puis facturer la mise en place.",
   "Collecte de contacts pour obtenir le guide."
  ],
  "avis": "Utile comme repère sur un métier émergent et sur la méthode (comprendre et simplifier un processus avant d'y mettre de l'IA). Réserves : salaires non sourcés, poste réservé à des profils expérimentés ; complète la fiche déjà présente sur ce métier.",
  "tags": [
   "métiers",
   "fde",
   "conseil",
   "processus"
  ]
 },
 {
  "id": "Var6KzhZnKU",
  "titre": "L'IA agentique et la demande en processeurs",
  "chaine": "Kang et ses PC",
  "duree": 976,
  "lot": "2026-12-07",
  "categorie": "Analyse",
  "interet": 1,
  "dev": 1,
  "usages": [
   "local",
   "fondamentaux"
  ],
  "resume": "Vidéo qui explique pourquoi l'IA agentique solliciterait davantage les processeurs (CPU) que l'IA générative, et ce que cela pourrait changer sur les prix. Selon l'auteur, la hausse est probable mais pas forcément une explosion pour les particuliers.",
  "points": [
   "Démonstration de Claude in Chrome qui compare le prix d'un SSD sur cinq sites marchands et rédige une synthèse.",
   "Explication proposée : le GPU fait l'inférence, puis le CPU orchestre l'exécution (appels d'outils, recherche web, exécution de code) en tâches parallèles.",
   "Le ratio GPU / CPU dans les centres de données serait passé de 8 pour 1 à 4 pour 1, et tendrait vers 1 pour 1 (chiffres attribués aux fabricants, sans source précise).",
   "Projection de Morgan Stanley citée sans référence : marché du CPU à 210 milliards de dollars en 2030.",
   "Délais de livraison des processeurs serveur passés d'une ou deux semaines à six mois, selon la vidéo.",
   "Pour un particulier, un processeur milieu de gamme récent resterait suffisant ; seuls les modèles haut de gamme risqueraient de flamber.",
   "L'auteur reconnaît que banques et fabricants cités ont un conflit d'intérêts."
  ],
  "avis": "Peu utile pour la structure ; à la rigueur un repère avant un achat de matériel. Réserves : segment sponsorisé (chargeurs UGREEN avec liens affiliés), l'auteur fait la promotion de sa propre boutique de PC, chiffres non sourcés et explication technique simplifiée.",
  "tags": [
   "matériel",
   "processeur",
   "agents",
   "prix",
   "sponsor"
  ]
 },
 {
  "id": "VBwY5-4wbHM",
  "titre": "Reverse API Engineer : un agent qui fabrique une API à partir d'un site",
  "chaine": "Nocode Factory",
  "duree": 58,
  "lot": "2026-12-07",
  "categorie": "Outil",
  "interet": 1,
  "dev": 2,
  "usages": [
   "dev",
   "fondamentaux"
  ],
  "resume": "Short qui présente Reverse API Engineer, outil open source qui laisse un agent naviguer sur un site puis génère un outil réutilisable pour en extraire les données. L'exemple donné est la récupération de profils de dirigeants sur LinkedIn.",
  "points": [
   "Open source et gratuit, branché sur Claude ou ChatGPT selon la vidéo ; « plus de 5 000 utilisateurs » sans source.",
   "On donne un site et un objectif ; un agent navigue à sa place puis fabrique un outil que l'on peut relancer.",
   "Fonctionnerait même sur des sites où il faut être connecté (LinkedIn, Instagram, Reddit), selon la description.",
   "Aucune compétence en code nécessaire, selon l'auteur.",
   "Rien sur la légalité : collecter des profils de personnes touche aux données personnelles et aux conditions d'utilisation des plateformes.",
   "Promotion de l'agence de l'auteur et prise de rendez-vous en description."
  ],
  "avis": "Peu utile pour la structure, mais bon contre-exemple pour la formation sur les données : l'exemple proposé (aspirer des profils LinkedIn) pose des questions de RGPD que la vidéo ignore.",
  "avisDev": "Idée technique intéressante (observer le trafic d'un site pour générer un client d'API), à regarder sur ses propres sites ou des API ouvertes ; réserve : usage sur des plateformes tierces juridiquement risqué, et aucune démonstration.",
  "tags": [
   "scraping",
   "api",
   "agents",
   "rgpd",
   "open-source"
  ]
 },
 {
  "id": "dau2aXmENak",
  "titre": "Installer Python avec Anaconda",
  "chaine": "Sosdigital-Business",
  "duree": 78,
  "lot": "2026-12-07",
  "categorie": "Ressource",
  "interet": 1,
  "dev": 1,
  "usages": [
   "dev"
  ],
  "resume": "Short qui présente Anaconda comme solution aux difficultés d'installation de Python pour des étudiants. Il fait la promotion d'un guide d'installation pas à pas.",
  "points": [
   "Problème décrit : commandes introuvables, versions incompatibles, bibliothèques qui refusent de s'installer.",
   "Anaconda installerait d'un coup Python, Jupyter, Spyder et plus de 1 500 bibliothèques.",
   "Principe d'un environnement par projet, pour qu'un projet cassé n'affecte pas les autres.",
   "Le guide couvre Windows, macOS et Linux et une section de dépannage ; il n'est ni nommé ni décrit plus précisément.",
   "Transcription perturbée par la musique (noms d'outils déformés)."
  ],
  "avis": "Peu utile pour la structure : publicité pour un guide sans précision sur son prix ou son auteur. Le principe d'un environnement isolé par projet peut toutefois servir à des personnes qui débutent en Python.",
  "tags": [
   "python",
   "anaconda",
   "installation",
   "apprentissage"
  ]
 },
 {
  "id": "z1opF3dHRxY",
  "titre": "Cinq « codes secrets » pour ChatGPT",
  "chaine": "Monsieur J 🟢 APP",
  "duree": 69,
  "lot": "2026-12-07",
  "categorie": "Outil",
  "interet": 1,
  "dev": 0,
  "usages": [
   "fondamentaux"
  ],
  "resume": "Short qui présente cinq « codes » à ajouter à un prompt ChatGPT et un site qui générerait une application complète en deux minutes. Aucune démonstration ne vient étayer ces promesses.",
  "points": [
   "« #human » : réponse rédigée comme par un humain, présentée comme utile pour « passer les détecteurs d'IA ».",
   "« kill critic » : empêcherait ChatGPT d'être toujours d'accord.",
   "« Alt 3 » : trois versions de la réponse ; « L10 » : explication comme pour un enfant de 10 ans.",
   "Un site (« blogs.app » d'après la transcription, nom incertain) générerait en deux minutes une application publiable sur les stores, paiement compris ; promesse non démontrée.",
   "Ces « codes » ne sont que des mots ajoutés au prompt ; la vidéo ne montre leur effet sur aucune réponse.",
   "Titre de la vidéo sans rapport avec le contenu (« 5 décembre 2026 ») ; collecte de contacts."
  ],
  "avis": "Pas utile en l'état ; peut servir d'exemple, en formation, de contenu qui vend des « astuces secrètes » sans démonstration. L'objectif de contourner les détecteurs d'IA est à signaler.",
  "tags": [
   "prompts",
   "astuces",
   "esprit-critique",
   "promesses"
  ]
 },
 {
  "id": "UFyElYuk7sE",
  "titre": "« God Mode » : une extension pour lever les refus de Claude",
  "chaine": "Le Raphiné - Astuces IA",
  "duree": 45,
  "lot": "2026-12-07",
  "categorie": "Outil",
  "interet": 1,
  "dev": 1,
  "usages": [
   "fondamentaux"
  ],
  "resume": "Short qui fait la promotion d'une extension présentée comme « God Mode », censée faire répondre Claude aux demandes qu'il refuse, par exemple sur la cybersécurité. Le lien en description renvoie vers une skill de sécurité de la documentation d'Hermes Agent.",
  "points": [
   "Annonce : l'extension « supprimerait les réponses trompeuses » de Claude, ChatGPT et Gemini.",
   "Exemple donné : une demande d'aide sur la sécurité de son propre site, que Claude refuserait.",
   "Après installation dans Claude Code, Claude « dirait tout ce qu'il ne pouvait pas dire ».",
   "Le dépôt est cité sous un nom déformé par la transcription ; le lien en description pointe vers la documentation d'Hermes Agent, pas vers un outil pour Claude.",
   "Aucune démonstration ; il s'agit de contourner les protections du modèle."
  ],
  "avis": "À ne pas recommander : il s'agit de contourner les garde-fous d'un modèle en installant un composant tiers non vérifié. Peut servir d'exemple, dans la formation sur la sécurité, des extensions à ne pas installer.",
  "tags": [
   "jailbreak",
   "sécurité",
   "claude-code",
   "extensions"
  ]
 }
]);
