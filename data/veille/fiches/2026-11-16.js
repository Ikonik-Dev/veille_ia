/* Fiches de veille ajoutées le 2026-11-16 (24). Format : voir README. */
window.VEILLE = (window.VEILLE || []).concat([
 {
  "id": "Vv1eXHqOZlI",
  "titre": "Devenir consultant IA à partir de son poste actuel : une méthode en cinq étapes",
  "chaine": "Yassine Sdiri",
  "duree": 2352,
  "lot": "2026-11-16",
  "categorie": "Business",
  "public": 2,
  "interet": 2,
  "dev": 1,
  "usages": [
   "metiers",
   "business"
  ],
  "resume": "Le présentateur, qui dirige un cabinet de conseil et une école en IA, décrit cinq étapes pour devenir consultant IA sans coder : se former, auditer ses tâches, utiliser l'IA à la main, automatiser, puis vendre ses résultats. Il illustre la méthode avec le cas fictif d'une responsable e-commerce.",
  "points": [
   "Selon la vidéo, les entreprises n'achètent plus surtout du code mais du jugement : savoir quoi automatiser, dans quel ordre, et embarquer les équipes. Chiffres cités sans source : 26 % puis 76 % des grandes entreprises cherchant un responsable IA, offres d'emploi en hausse « huit fois plus vite ».",
   "Étape 1 : un week-end de pratique, un seul outil par catégorie (texte, image, audio, recherche, automatisation). Les académies gratuites d'OpenAI et d'Anthropic sont citées, jugées longues et théoriques.",
   "Étape 2 : noter pendant une semaine chaque tâche, l'outil utilisé et sa catégorie. Un LLM classe ensuite les tâches selon cinq critères : temps passé, valeur humaine, faisabilité, risque en cas d'erreur, sensibilité des données.",
   "L'analyse produit une matrice impact / complexité pour repérer les gains rapides. Selon la vidéo, les réunions et la relation humaine restent à garder hors IA.",
   "Étape 3 : faire d'abord le travail à la main avec l'IA (fiches produits à partir d'exemples, images avec l'outil Recraft, rapport via les connecteurs de Claude), en restant dans la boucle, et noter le temps gagné.",
   "Étape 4 : n'automatiser que ce qui a déjà réussi plusieurs fois à la main. Ordre proposé : skill, puis tâche planifiée dans Claude Cowork, puis agent (n8n). Démonstration d'une petite application interne créée avec Claude Code.",
   "Étape 5 : présenter les gains à son employeur, puis chercher deux ou trois clients dans son propre secteur avant de se mettre à son compte.",
   "La vidéo se termine par la promotion de l'école payante du présentateur (plus de 700 élèves actifs selon lui)."
  ],
  "avis": "Méthode en cinq étapes pour devenir consultant IA depuis son poste, avec une grille d'audit de ses tâches (temps, valeur humaine, risque d'erreur, sensibilité des données) et une règle saine : n'automatiser que ce qu'on a déjà réussi à la main. La vidéo envoie des captures de tableaux et des données de boutique à des services en ligne sans parler de RGPD, et ses chiffres sur l'emploi ne sont pas sourcés. C'est surtout une porte d'entrée vers l'école payante du présentateur.",
  "avisStructure": "La grille d'audit des tâches et la règle d'automatiser seulement ce qui marche à la main peuvent servir telles quelles en formation, en ajoutant le cadrage RGPD absent de la vidéo.",
  "tags": [
   "reconversion",
   "consultant ia",
   "audit des tâches",
   "automatisation",
   "claude",
   "promotion"
  ]
 },
 {
  "id": "ADJj3VMFWmM",
  "titre": "Hermes Agent : installation sur serveur loué et démonstrations",
  "chaine": "Yassine Sdiri",
  "duree": 2244,
  "lot": "2026-11-16",
  "categorie": "Outil",
  "public": 2,
  "interet": 2,
  "dev": 2,
  "usages": [
   "dev",
   "quotidien"
  ],
  "resume": "La vidéo présente Hermes Agent, un agent autonome open source qu'on pilote par messagerie, le compare à OpenClaw et à Claude Code, puis l'installe sur un serveur loué chez le sponsor. Trois démonstrations suivent : schémas, organisation d'un événement, préparation d'une conférence.",
  "points": [
   "Typologie proposée : les chatbots répondent, les assistants de code codent avec vous, les agents autonomes agissent seuls et vous préviennent sur Telegram ou WhatsApp. Selon la vidéo, ces outils sont complémentaires.",
   "Atouts avancés : mémoire commune à toutes les conversations, plus de cinquante skills inclus, création automatique de nouveaux skills après une tâche réussie, tâches planifiées sans limite, choix libre du modèle.",
   "Le présentateur affirme que l'outil coûte dix fois moins cher que Claude Code et que tout le monde quitte OpenClaw pour Hermes : affirmations non sourcées.",
   "Hermes accepte de nombreux fournisseurs de modèles, dont Ollama pour faire tourner un modèle en local. Le présentateur recommande pourtant de démarrer avec une clé d'API Anthropic, puis DeepSeek en ligne pour réduire les coûts.",
   "Sécurité : il déconseille d'installer l'agent sur son propre ordinateur à cause du risque d'injection de prompt, et conseille une machine dédiée ou un serveur loué en Europe.",
   "L'installation se fait chez Hostinger, sponsor de la vidéo, avec un code promo. L'affirmation que l'hébergeur assure toute la sécurisation des données vient donc d'une source intéressée.",
   "Dans une démonstration, l'agent propose des intervenants très connus pour un petit meet-up ; le présentateur reconnaît que l'agent s'est emballé.",
   "Limites citées : chaque accès donné à l'agent est un risque, c'est l'utilisateur qui l'héberge et le surveille, et la qualité dépend du modèle branché."
  ],
  "avis": "Présentation d'Hermes Agent, un agent autonome open source piloté par messagerie, avec une distinction claire entre chatbot, assistant de code et agent autonome, et une mise en garde utile sur l'injection de prompt et l'isolement de la machine. La vidéo est sponsorisée par l'hébergeur utilisé, ses comparaisons de coût et d'adoption ne sont pas sourcées, et elle envoie un profil et des données personnelles vers des services en ligne. Le présentateur reconnaît lui-même que l'agent s'emballe dans une démonstration.",
  "avisStructure": "La distinction chatbot / assistant de code / agent autonome et l'alerte sur l'injection de prompt sont réutilisables en formation, mais un tel agent n'a pas sa place sans cadre validé par l'informatique et le DPO.",
  "avisDev": "Présente un agent autonome open source compatible avec Ollama, avec une mise en garde utile sur l'injection de prompt et l'isolement de la machine ; vidéo sponsorisée, comparaisons de coût non sourcées.",
  "tags": [
   "agents autonomes",
   "hermes agent",
   "sécurité",
   "injection de prompt",
   "sponsor",
   "auto-hébergement"
  ]
 },
 {
  "id": "-NDOTGepfo8",
  "titre": "Une histoire de l'intelligence artificielle, de 1943 aux agents",
  "chaine": "Yassine Sdiri",
  "duree": 1153,
  "lot": "2026-11-16",
  "categorie": "Ressource",
  "public": 3,
  "interet": 3,
  "dev": 1,
  "usages": [
   "comprendre"
  ],
  "resume": "La vidéo retrace l'histoire de l'IA, du neurone formel de 1943 aux agents autonomes de 2026, en passant par l'hiver de l'IA, AlphaGo, le Transformer et ChatGPT. Elle s'ouvre sur le coût matériel de l'IA (centres de données, électricité, puces).",
  "points": [
   "Ouverture : un centre de données du projet Stargate au Texas consommerait 1,2 GW, soit selon la vidéo la consommation de 2 millions de foyers. Cinq entreprises américaines dépenseraient près de 700 milliards de dollars en 2026. Chiffres non sourcés.",
   "Selon la vidéo, le dirigeant de Mistral a dit devant une commission de l'Assemblée nationale que l'IA « transforme de l'électricité en intelligence ». La vidéo souligne aussi la dépendance aux puces fabriquées à Taïwan.",
   "Repères historiques : neurone formel (1943), test de Turing (1950), naissance du terme « intelligence artificielle » (1956), Eliza (1966), hiver de l'IA, Deep Blue (1997), ImageNet (2009), cartes graphiques en 2012, AlphaGo (2016).",
   "L'effet Eliza est présenté comme la tendance à prêter une âme à une machine qui parle ; selon la vidéo, c'est le même mécanisme qui explique le succès de ChatGPT.",
   "Le Transformer (2017) est expliqué par un exemple simple : dans une phrase, le modèle décide quel mot compte pour comprendre un autre mot, et le calcul peut se répartir sur des milliers de cartes graphiques.",
   "ChatGPT (2022) est décrit comme presque sans progrès technique : une fenêtre de discussion posée sur un modèle entraîné avec des notes humaines.",
   "Événements récents rapportés sans source : un modèle d'OpenAI aurait amélioré en mai 2026 un problème posé par Paul Erdős en 1946 ; un modèle chinois aurait fait perdre 600 milliards de dollars à Nvidia en une journée début 2025.",
   "Conclusion : personne ne sait exactement ce qui se passe à l'intérieur de ces modèles, mais on peut comprendre d'où ils viennent, sur quoi ils reposent et où ils s'arrêtent."
  ],
  "avis": "Récit accessible de l'histoire de l'IA, du neurone formel de 1943 aux agents, avec une explication simple du Transformer et de l'effet Eliza, utile pour comprendre la confiance excessive envers les chatbots. Le ton est parfois dramatique (le titre parle d'un cours qui devrait être obligatoire) et plusieurs chiffres et événements récents ne sont pas sourcés : à vérifier avant de les reprendre. Pas de promotion dans le contenu, seulement des liens en description.",
  "avisStructure": "Bon support pour une séance de fondamentaux auprès de salariés non spécialistes, notamment pour parler de la confiance excessive envers les chatbots.",
  "tags": [
   "histoire de l'ia",
   "fondamentaux",
   "transformer",
   "effet eliza",
   "énergie"
  ]
 },
 {
  "id": "CIpjMTtI6P8",
  "titre": "Bourse, bulle de l'IA et piratage de Binance : une revue de presse commentée",
  "chaine": "Scanderia",
  "duree": 2729,
  "lot": "2026-11-16",
  "categorie": "Actualité",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "business",
   "societe"
  ],
  "resume": "Revue de presse commentée sur la forte baisse des grandes valeurs technologiques fin octobre et sur le piratage de la plateforme Binance. L'auteur y voit la « purge » d'une bulle de l'IA comparable à la crise du rail, tout en affirmant que l'IA change le monde.",
  "points": [
   "Chiffres cités selon la vidéo : le 29 octobre, Alphabet perd 12,6 % (environ 500 milliards de dollars), Intel recule de 25 à 30 %, Amazon de 4 à 7 %. Sources montrées : posts sur X et infographies, non vérifiées ici.",
   "Argument central : les géants dépensent massivement en centres de données (environ 220 milliards prévus par Amazon en 2026 selon la vidéo) sans retour visible dans leurs comptes ; flux de trésorerie disponible d'Amazon à -42,4 milliards sur 12 mois.",
   "Selon l'auteur, le mode IA de Google répond directement dans le moteur et menace les clics sur les annonces, principale source de revenus d'Alphabet.",
   "Piratage de Binance attribué par des analystes au groupe nord-coréen « Trader Traitor » (Lazarus) : environ 6,3 à 6,4 milliards de dollars, entrée probable par l'ordinateur portable compromis d'un ingénieur DevOps.",
   "Lien avec l'IA avancé par l'auteur : des agents à qui l'on confie des accès (envoyer des mails, agir sur un poste) pourront être piratés, voire porter une porte dérobée activée des mois plus tard. Présenté comme un risque déjà étudié, sans source.",
   "Plusieurs affirmations non sourcées ou invérifiables (espionnage visant le patron de Nvidia, propos sur des dirigeants politiques), longues digressions sur Marx, Napoléon et les prix d'économie.",
   "Conseils d'achat de Bitcoin assortis de « ce n'est pas un conseil d'investissement », et renvoi vers une masterclass payante et un abonnement."
  ],
  "avis": "Commentaire boursier et crypto sur la baisse des valeurs technologiques et le piratage de Binance, avec beaucoup de digressions et d'affirmations non sourcées ; le titre parle de krach, la vidéo parle surtout de cours de bourse. Seule idée utile : un seul poste compromis suffit, et un agent qui a des accès élargit la surface d'attaque. Contenu promotionnel (masterclass, abonnement) et conseils d'investissement à ne pas relayer.",
  "tags": [
   "bourse",
   "bulle ia",
   "cybersécurité",
   "cryptomonnaie",
   "spéculation"
  ]
 },
 {
  "id": "AiytemqB_F0",
  "titre": "Une entreprise de cloud réorganise son développement autour des agents de code",
  "chaine": "Underscore_",
  "duree": 2339,
  "lot": "2026-11-16",
  "categorie": "Témoignage",
  "public": 2,
  "interet": 2,
  "dev": 3,
  "usages": [
   "dev",
   "metiers"
  ],
  "resume": "Le dirigeant de Clever Cloud, hébergeur français d'environ 70 développeurs, raconte comment son équipe est passée à des agents de code type Claude Code ou Codex. Sa thèse : l'IA n'est rentable que si on l'encadre par beaucoup de tests, de typage et de contrôles automatiques.",
  "points": [
   "Selon l'invité, l'IA code bien à partir de spécifications claires, et mieux dans un langage strict (Rust) dont le compilateur lui signale ses erreurs ; elle peine sur le code noyau ou réseau, où il existe peu d'exemples.",
   "Adoption : forte résistance des développeurs au début, convaincus un par un. Ce sont les profils seniors, qui ne codaient plus faute de temps, qui ont le plus gagné.",
   "Politique interne décrite : chaque salarié achète les outils d'IA qu'il veut en note de frais, sans abonnement annuel, dans le respect des règles internes sur les données. Environ 2 % des salariés seraient partis faute de vouloir changer.",
   "Le « harnais » : tests unitaires, tests d'intégration (outil Testcontainers), simulation de pannes inspirée de FoundationDB, test d'intrusion automatique sur chaque commit, en lançant plusieurs modèles. Des failles jamais exploitées auraient été trouvées.",
   "Exemple de « tâche inhumaine » : faire lire à l'IA branches, tests, tickets, mails et Slack pour préparer une réunion d'équipe en 20 minutes au lieu de plusieurs jours.",
   "Objectif annoncé pour 2026 : réécrire tout le code ancien. Selon l'invité, la valeur se déplace vers les spécifications, l'architecture et les tests plutôt que le code lui-même.",
   "Souveraineté : appel d'offres européen de cloud souverain remporté notamment par un consortium incluant Clever Cloud, et clause donnant au client une licence illimitée si l'entreprise passe sous contrôle étranger. Chiffres (1,8 milliard, 180 millions) non sourcés.",
   "Vidéo sponsorisée par Mammouth AI (accès à plusieurs modèles, « aucun prompt stocké », conforme au RGPD selon le sponsor). L'étude citée en ouverture (6000 patrons, aucun gain de productivité) n'est pas identifiable dans les sous-titres."
  ],
  "avis": "Le dirigeant d'un hébergeur français raconte comment son équipe de développement est passée aux agents de code, et pourquoi tests, typage et contrôles automatiques sont la condition pour que cela marche. Le passage sur les profils seniors qui gagnent le plus éclaire l'évolution des métiers. C'est le témoignage d'un dirigeant sur sa propre entreprise, sans mesure des gains, et la vidéo est sponsorisée par Mammouth AI, dont les garanties RGPD sont celles du sponsor ; l'étude citée en ouverture n'est pas identifiable.",
  "avisStructure": "Pour les stagiaires en reconversion, le témoignage sur les seniors avantagés est à mettre en regard de la raréfaction des postes de débutants ; la politique « achetez les outils que vous voulez » ne convient pas à une structure qui traite des données de personnes accompagnées.",
  "avisDev": "Retour d'expérience d'une équipe de développement sur l'encadrement des agents de code par les tests, le typage et les contrôles automatiques, transposable à un projet Symfony ; témoignage d'un dirigeant sans mesure des gains.",
  "tags": [
   "agents de code",
   "tests",
   "développement",
   "souveraineté",
   "emploi"
  ]
 },
 {
  "id": "XE1hvCUSeZM",
  "titre": "Pourquoi des entreprises réécrivent leur code en Rust ou Go avec l'IA",
  "chaine": "Yıldız Dikme",
  "duree": 808,
  "lot": "2026-11-16",
  "categorie": "Analyse",
  "public": 2,
  "interet": 2,
  "dev": 3,
  "usages": [
   "dev",
   "metiers"
  ],
  "resume": "La vidéo explique pourquoi plusieurs projets connus (compilateur TypeScript, Copilot, Codex, Bun) ont été réécrits en Go ou en Rust : les agents d'IA profitent des langages typés dont le compilateur signale les erreurs. Elle conseille de choisir un langage selon le problème à résoudre et, pour apprendre, selon les offres d'emploi.",
  "points": [
   "Selon la vidéo, Bun a été converti dans un autre langage : 535 000 lignes en 11 jours. La description précise qu'il s'agit d'un passage de Zig à Rust avec l'aide de Claude Code.",
   "Thèse : le compilateur d'un langage typé donne un retour immédiat à l'agent, qui corrige aussitôt ; Rust, le plus strict, refuse même un code qui gère mal la mémoire.",
   "Aucun langage n'évite les bugs : la vidéo cite la panne de Cloudflare du 18 novembre 2025, causée dans un système en Rust par un fichier plus gros que prévu.",
   "Chiffres cités : 70 % des failles de sécurité liées à la mémoire selon Microsoft (2019) ; chez Android, 76 % en 2019 et moins de 20 % en 2025, selon les données de Google (source intéressée).",
   "Méthode conseillée avant une migration : écrire d'abord les tests, l'ancien code servant de cahier des charges. Un débit en double ne se règle pas par le langage mais par un test.",
   "Pour choisir quel langage apprendre : lire 20 à 30 offres d'emploi. Selon DevJobsScanner (environ 3 millions d'offres en 2025), JavaScript et TypeScript sont en tête, puis Python, Java, C#, PHP ; Rust n'est pas dans les huit premiers.",
   "Limite de l'IA sur le matériel : selon une étude de l'université Duke citée, Claude réussit 37 tâches Arduino simples sur 42 mais beaucoup moins sur des systèmes complexes, surtout à cause d'erreurs électroniques.",
   "L'autrice illustre avec sa propre application d'enregistrement d'écran (Rust sous Windows, Swift sous Mac)."
  ],
  "avis": "La vidéo explique pourquoi des projets connus ont été réécrits en Go ou en Rust : le compilateur d'un langage typé signale ses erreurs à l'agent d'IA, qui corrige aussitôt. Elle conseille d'écrire les tests d'abord et de choisir le langage à apprendre d'après les offres d'emploi. Vidéo d'origine turque traduite, chiffres cités non vérifiés ici, et l'exemple personnel fait aussi la promotion de l'application de l'autrice.",
  "avisStructure": "Utile pour orienter des stagiaires en reconversion : choisir un langage selon un objectif et selon les offres d'emploi, et comprendre pourquoi le typage aide les assistants de code.",
  "avisDev": "Explique pourquoi le typage strict et les tests écrits d'abord aident les agents de code, avec des exemples de migrations ; chiffres cités non vérifiés ici.",
  "tags": [
   "langages",
   "rust",
   "typage",
   "emploi",
   "tests"
  ]
 },
 {
  "id": "F1qWG0T3aXI",
  "titre": "31 usages de Claude et Claude Code relevés sur Internet",
  "chaine": "Thomas Berton",
  "duree": 1901,
  "lot": "2026-11-16",
  "categorie": "Ressource",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "dev",
   "quotidien"
  ],
  "resume": "L'auteur compile 31 projets réalisés avec Claude ou Claude Code, tirés surtout de réseaux sociaux, de ses clients et de son expérience : bricolage d'appareils, domotique, sécurité, recherche, jeux. Chaque cas renvoie vers un prompt à récupérer dans sa communauté, et la vidéo promeut son offre commerciale « AIOS ».",
  "points": [
   "Une grande partie des cas modifie des appareils personnels via Claude Code : interface de télévision sans publicités, application de climatisation recréée par rétro-ingénierie, liseuse et vieil iPad transformés en tableaux de bord, réglages d'un routeur Wi-Fi (débit « multiplié par 8 », chiffre tiré d'un post, non vérifié).",
   "Cas liés à la sécurité : détection d'un logiciel de minage de cryptomonnaie sur un Mac, nettoyage d'un autoradio Android qui contenait selon la vidéo une porte dérobée et des traceurs, inspection d'une chambre d'hôtel (caméras, balises Bluetooth, outil open source d'Amnesty International contre les logiciels espions).",
   "Expérience attribuée à Anthropic : 69 employés représentés par des agents Claude dans un marché interne, 186 transactions ; les agents sur Opus négocient mieux que ceux sur Haiku. Chiffres rapportés sans lien vers la source.",
   "Recherche : une patiente atteinte d'un cancer rare coordonne plus de 30 agents pour préparer ses rendez-vous, les médecins gardant la décision ; un amateur repère une exoplanète candidate dans les données publiques de la NASA, non confirmée ; 950 agents d'Anthropic repèrent une structure proche de CRISPR. Récits non sourcés dans la vidéo.",
   "Usages plus ordinaires : synthèse de 83 épisodes de podcast en un guide de recherche d'emploi (l'auteur cite aussi NotebookLM), arbre généalogique à partir d'archives publiques, plans et vues 3D d'une pièce ou d'une maison, application refaite quand l'originale devient payante.",
   "L'auteur reconnaît qu'une partie des cas vient de la vidéo d'un autre créateur, et met en garde sur le plan juridique pour la décompilation de jeux commerciaux.",
   "Promotion répétée de « l'AIOS », offre payante de l'auteur pour les entreprises, et d'un club en ligne où se trouvent les prompts. Le titre parle de « 2027 », sans rapport avec le contenu."
  ],
  "avis": "Catalogue de 31 projets réalisés avec Claude ou Claude Code, souvent spectaculaires, tirés surtout de réseaux sociaux : bricolage d'appareils, domotique, sécurité, recherche. Les récits et chiffres ne sont pas vérifiés, une partie vient de la vidéo d'un autre créateur, et plusieurs exemples donnent à un agent l'accès à un routeur, à des e-mails ou à des appareils sans mise en garde sur les risques. Promotion répétée d'une offre payante et d'un club en ligne ; le titre parle de « 2027 », sans rapport avec le contenu.",
  "tags": [
   "claude code",
   "cas d'usage",
   "agents",
   "sécurité",
   "promotion"
  ]
 },
 {
  "id": "TySSyP5xjeg",
  "titre": "World models, édition des poids d'un modèle, Kimi K3.1 Pro et chute boursière",
  "chaine": "Eliott Meunier",
  "duree": 1605,
  "lot": "2026-11-16",
  "categorie": "Actualité",
  "public": 2,
  "interet": 2,
  "dev": 2,
  "usages": [
   "comprendre",
   "actualite"
  ],
  "resume": "La vidéo examine deux annonces virales : un papier de Yann LeCun et Randall Balestriero sur l'architecture JEPA, et un billet de chercheurs du MIT où un grand modèle modifie les poids d'un petit modèle. Elle traite aussi de la sortie des poids de Kimi K3.1 Pro et de la chute des valeurs technologiques du 5 novembre.",
  "points": [
   "Papier LeCun-Balestriero, selon la vidéo : prédire le mot suivant revient à une architecture JEPA qui « rapproche les mauvaises choses » (le style autant que le sens). Avec des paires bien choisies, un modèle de 109 millions de paramètres atteindrait 18 % de voisins communs avec un modèle de vision, contre 15 % pour un modèle de 72 milliards. Chiffres tirés du papier, non relu par les pairs selon la vidéo.",
   "L'auteur précise que le papier ne montre pas encore la prédiction des conséquences d'une action, ce qui est le vrai objectif des world models ; il cite V-JEPA 2 de Meta pour le pilotage d'un bras robotisé.",
   "Billet du MIT (blog, non relu par les pairs) : un modèle nommé « GPT6 Astra » modifie 0,016 % des poids d'un petit modèle et ferait passer son score en maths de 8 % à 48 %. Selon l'analyse rapportée, il a surtout supprimé une boucle de répétition avec une technique connue depuis 2024 (« ablitération »), à l'aide d'outils Python.",
   "Toujours selon la vidéo : sur les réponses déjà terminées, la précision ne bouge pas, et sur un autre petit modèle sans boucle le gain est nul. Conclusion de l'auteur : un frein retiré, aucune capacité ajoutée, un titre viral trompeur.",
   "Kimi K3.1 Pro publie ses poids ; l'architecture change peu, le progrès viendrait surtout d'un apprentissage par renforcement plus poussé. Coût annoncé environ deux fois inférieur à Claude Opus 5, d'après des comparaisons non montrées en détail.",
   "L'auteur décrit son propre usage : Opus 5 pour les tâches complexes sans données privées, des modèles ouverts via un hébergeur payant (nom transcrit « Synthétique AI ») pour les données clients. Il affirme que ce n'est pas sponsorisé. Il accuse aussi Anthropic de « voler les données » des utilisateurs, sans source.",
   "Chute boursière du 5 novembre attribuée par l'auteur aux élections de mi-mandat américaines et aux menaces sur les autorisations de centres de données (chiffres de sondages et d'une banque cités sans lien). Il n'y voit pas l'éclatement d'une bulle, mais un ralentissement probable des constructions : c'est son interprétation.",
   "Coupure publicitaire pour la masterclass de l'auteur sur le « second cerveau »."
  ],
  "avis": "La vidéo montre comment deux annonces de recherche virales se dégonflent à la lecture, et explique simplement le pré-entraînement et l'apprentissage par renforcement ; elle donne aussi l'idée de choisir son modèle selon la sensibilité des données. Les deux travaux cités ne sont pas relus par les pairs, plusieurs affirmations ne sont pas sourcées (accusation contre Anthropic, sondages, comparaison de coût de Kimi), et la partie boursière relève de l'interprétation de l'auteur. Coupure publicitaire pour une masterclass.",
  "avisStructure": "Bon support pour une séance de fondamentaux sur l'esprit critique face aux annonces virales ; l'idée de séparer les modèles selon la sensibilité des données rejoint la sécurité, le choix d'un hébergeur restant à vérifier.",
  "avisDev": "Décortique deux annonces de recherche virales (JEPA, modification des poids) et la sortie des poids de Kimi K3.1 Pro, avec l'idée de choisir le modèle selon la sensibilité des données ; plusieurs affirmations non sourcées.",
  "tags": [
   "world models",
   "recherche",
   "modèles ouverts",
   "esprit critique",
   "marchés"
  ]
 },
 {
  "id": "5V3t7YXYjZc",
  "titre": "Le RAG expliqué pas à pas, du principe aux versions qui se corrigent",
  "chaine": "Projets IA",
  "duree": 1276,
  "lot": "2026-11-16",
  "categorie": "Technique",
  "public": 3,
  "interet": 3,
  "dev": 3,
  "usages": [
   "local",
   "comprendre"
  ],
  "resume": "La vidéo explique sans code le fonctionnement du RAG : découpage des documents, transformation en vecteurs, recherche des passages proches puis génération d'une réponse fondée sur ces passages. Elle présente ensuite trois faiblesses du RAG de base et les parades courantes : reformulation de la question, reclassement des résultats et vérification en boucle.",
  "points": [
   "Indexation : découper les documents en morceaux (l'auteur conseille 500 à 1000 mots, avec chevauchement et coupure aux paragraphes), les transformer en vecteurs avec un modèle d'embedding, les stocker dans une base vectorielle (Pinecone, Chroma, Weaviate cités).",
   "Règle présentée comme essentielle : utiliser le même modèle d'embedding pour les documents et pour les questions, sinon les vecteurs ne sont pas comparables.",
   "Recherche : la question est transformée en vecteur, puis on garde les 3 à 5 morceaux les plus proches par similarité cosinus, mesure de l'angle entre deux vecteurs.",
   "Génération : les morceaux retenus sont collés dans le prompt avec la consigne de répondre uniquement à partir de ce contexte.",
   "Faiblesse 1, question vague : reformulations multiples (multi-query) ou réponse hypothétique générée puis utilisée comme clé de recherche (HyDE).",
   "Faiblesse 2, morceaux peu pertinents : présélection rapide d'une cinquantaine de candidats, puis reclassement plus précis et plus lent par un « cross-encoder ».",
   "Faiblesse 3, hallucination : RAG « correctif » ou « adaptatif », qui vérifie la pertinence des documents et l'ancrage de la réponse, puis reformule ou régénère si besoin.",
   "Chiffres non sourcés (« 90 % des données qui comptent sont privées », « toutes les boîtes » utilisent le RAG). Seule source citée : les travaux d'un ingénieur de LangChain."
  ],
  "avis": "Explication claire et sans code du RAG, la méthode qui fait répondre une IA à partir de vos documents : découpage, vecteurs, recherche des passages proches, puis génération. Elle présente aussi trois faiblesses courantes et leurs parades (reformulation de la question, reclassement, vérification en boucle). Rien n'est montré en local, les outils cités sont surtout en ligne, les réglages conseillés sont des ordres de grandeur de l'auteur à tester, et quelques chiffres ne sont pas sourcés.",
  "avisStructure": "Très utile pour une séance sur l'IA locale et le RAG : le vocabulaire (découpage, embedding, similarité, reclassement) est posé simplement et les causes d'échec sont concrètes.",
  "avisDev": "Pose clairement les étapes d'un RAG et les parades courantes (multi-query, HyDE, reclassement par cross-encoder, RAG correctif), directement applicables au projet avec Ollama ; rien n'est montré en local et les réglages sont à tester.",
  "tags": [
   "rag",
   "embeddings",
   "base vectorielle",
   "formation",
   "fiabilité"
  ]
 },
 {
  "id": "MdHZW40zLJE",
  "titre": "Les skills de Claude Code vus comme des prompts réutilisables",
  "chaine": "Faiz Dev",
  "duree": 504,
  "lot": "2026-11-16",
  "categorie": "Outil",
  "public": 2,
  "interet": 2,
  "dev": 2,
  "usages": [
   "dev",
   "quotidien"
  ],
  "resume": "L'auteur soutient qu'un « skill » n'est pas une compétence mais un prompt enregistré dans un fichier, pour ne plus le recopier à chaque fois. Il montre deux exemples créés en le demandant simplement à Claude Code : générer ses descriptions YouTube et empêcher Claude de se déclarer co-auteur de ses commits.",
  "points": [
   "Point de départ : un prompt gardé dans un document en ligne, collé à chaque fois dans un assistant web avec la transcription de la vidéo pour produire la description et les chapitres.",
   "L'auteur récupère la transcription horodatée générée par YouTube, ce qui lui évite, selon lui, de dépenser des tokens pour transcrire.",
   "Définition proposée : un skill est un fichier markdown (SKILL.md) stocké en local, avec des consignes et des exemples de référence ; on l'appelle avec « / » dans Claude Code.",
   "Pour en créer un, il suffit selon lui de décrire le besoin à Claude et de lui donner le prompt existant ; il juge inutiles les formations payantes sur le sujet.",
   "Deuxième exemple : un skill de commit qui vérifie que Claude n'ajoute pas de mention de co-auteur, ajoutée par défaut selon l'auteur.",
   "Vidéo courte et démonstrative ; la définition « juste un prompt » est l'avis de l'auteur, pas une description complète de l'outil."
  ],
  "avis": "Vidéo courte qui démystifie les « skills » de Claude Code : selon l'auteur, un prompt réutilisable rangé dans un fichier, qu'on crée simplement en le demandant à Claude. Le titre force le trait : la vidéo ne parle ni des scripts qu'un skill peut contenir ni des précautions à prendre avec des skills récupérés ailleurs. L'auteur supprime aussi la mention de l'IA dans ses commits, ce qui pose une question de transparence.",
  "avisStructure": "L'idée d'un prompt réutilisable rangé dans un fichier est simple à transmettre à des collègues, et la suppression de la trace de l'IA dans les commits peut ouvrir une discussion sur la transparence.",
  "avisDev": "Montre comment créer simplement un skill Claude Code à partir d'un prompt existant ; présentation introductive qui n'aborde ni les scripts d'un skill ni la sécurité des skills récupérés.",
  "tags": [
   "claude code",
   "skills",
   "prompts",
   "automatisation",
   "git"
  ]
 },
 {
  "id": "7Tv_JwZMEog",
  "titre": "Claude Fable 5.2 et la conception d'appareils électroniques",
  "chaine": "IA et Stratégie",
  "duree": 1097,
  "lot": "2026-11-16",
  "categorie": "Analyse",
  "public": 2,
  "interet": 2,
  "dev": 2,
  "usages": [
   "actualite",
   "comprendre"
  ],
  "resume": "Selon la vidéo, Anthropic présente Claude Fable 5.2 comme capable de concevoir des appareils électroniques qui fonctionnent, à partir d'une demande d'un paragraphe. L'auteur en tire une leçon plus large : seul compte le coût d'une tâche réussie, mesuré sur ses propres cas.",
  "points": [
   "Fait rapporté (source : Anthropic) : avec Diode, partenaire commercial d'Anthropic, le modèle a conçu trois appareils (haut-parleur USB, assistant vocal, animal virtuel) : cahier des charges, composants, carte, boîtier 3D et programme. Chaque carte était prête à fabriquer en moins d'une journée et a fonctionné sans correction électrique.",
   "L'outil de routage du modèle ayant bloqué, le modèle aurait écrit son propre outil en une demi-heure. Selon l'auteur, la génération précédente s'arrêtait vers 90 % du travail, ce qui rend une carte inutilisable.",
   "Limites reconnues par l'auteur : prototypes simples, faits chez un partenaire, sans test de sécurité électrique ni certification. Un appareil Bluetooth relève en Europe de la directive 2014/53/UE ; le marquage CE exige des essais en laboratoire.",
   "Progression citée : 25 % en juin puis 69 % en novembre sur le test de Diode ; de 28 à 65 % sur un test de robot à deux bras, en simulation interne. Chiffres publiés par l'éditeur ou son partenaire. L'oral dit que ces mesures ont été faites sur Mythos ; la description précise que seuls les tests de faits inventés l'ont été.",
   "Prix annoncé par Anthropic : sortie de 50 à 40 dollars le million de tokens (-20 %). L'auteur juge ce tarif trompeur : seul compte le prix d'une tâche réussie, qui suppose de définir un critère de réussite et de tester sur ses propres tâches.",
   "Conseil de l'auteur : Opus 5.5 suffit pour environ 85 % des gens ; Fable est à réserver aux tâches les plus difficiles. Les « 10 dollars » d'Opus 5.5 sont, selon la description, un coût par tâche mesuré par Artificial Analysis.",
   "Thèse : ce qui se vérifie sur un écran perd de la valeur, ce qui se vérifie dans le monde réel (tests, certification, savoir quoi construire) en gagne. Le coût réel de calcul des trois cartes reste inconnu.",
   "La vidéo renvoie vers un Patreon et un atelier payant sur l'évaluation d'agents."
  ],
  "avis": "Selon Anthropic, Claude Fable 5.2 aurait conçu trois appareils électroniques fonctionnels ; l'auteur en tire une leçon utile : un tarif ou un score ne dit rien tant qu'on n'a pas mesuré le coût d'une tâche réussie sur ses propres cas. Les résultats sont publiés par l'éditeur et un partenaire commercial, non reproduits de façon indépendante, et les prototypes n'ont subi ni test de sécurité électrique ni certification. Le coût réel de calcul reste inconnu, et la vidéo renvoie vers un Patreon et un atelier payants.",
  "avisStructure": "Le volet électronique concerne peu la structure, mais l'idée de tester un outil sur ses propres tâches avec un critère de réussite est utile en formation.",
  "avisDev": "Rapporte des capacités annoncées d'un modèle en conception électronique et insiste sur la mesure du coût par tâche réussie sur ses propres cas ; résultats publiés par l'éditeur et un partenaire, non reproduits.",
  "tags": [
   "anthropic",
   "claude",
   "électronique",
   "évaluation",
   "tarification",
   "métiers"
  ]
 },
 {
  "id": "rWOSpRJZZyw",
  "titre": "OpenAI, ChatGPT et la dépendance : une thèse alarmiste",
  "chaine": "MoneyRadar",
  "duree": 942,
  "lot": "2026-11-16",
  "categorie": "Analyse",
  "public": 1,
  "interet": 1,
  "dev": 0,
  "usages": [
   "societe"
  ],
  "resume": "La vidéo soutient qu'OpenAI chercherait à rendre les utilisateurs dépendants de ChatGPT pour collecter leurs données et devenir « le système d'exploitation de nos cerveaux ». Aucun plan ni document n'a « fuité » : le titre ne correspond pas au contenu.",
  "points": [
   "Selon la vidéo, ChatGPT compte 300 à 500 millions d'utilisateurs hebdomadaires, présentés comme « accros ». Chiffre non sourcé dans la vidéo.",
   "Une étude attribuée à la « Won School » (nom tel que transcrit) indiquerait une baisse de 17 % des performances d'étudiants quand on leur retire l'IA. La vidéo parle de « cognitive offloading » (délégation de la réflexion).",
   "Partenariat Microsoft rapporté : 13 milliards de dollars investis, un peu plus d'un quart du capital. Selon la vidéo, Microsoft utiliserait Windows (74 % des PC) pour imposer ChatGPT et l'agent Operator.",
   "Reproches cités : collecte massive de données, entraînement sur des contenus sans consentement, modèles optimisés pour l'engagement plutôt que pour la vérité.",
   "Projet World de Sam Altman : une sphère scanne l'iris pour créer un identifiant mondial. Selon la vidéo, l'Espagne, l'Italie et l'Indonésie en ont interdit le déploiement pour des raisons de protection des données.",
   "Spéculation : implants cerveau-machine (Merge Labs, Neuralink) qui relieraient directement l'IA à la pensée. L'auteur affirme que les alternatives open source n'ont presque aucune chance.",
   "Deux promotions commerciales : un PEA chez XTB (partenariat déclaré) et un abonnement payant « Macro Insider », sans rapport avec le sujet."
  ],
  "avis": "Thèse alarmiste selon laquelle OpenAI chercherait à rendre les utilisateurs dépendants de ChatGPT pour collecter leurs données ; le ton est conspirationniste et le titre promet une fuite qui n'existe pas. La plupart des chiffres ne sont pas sourcés ; seule l'idée de délégation de la réflexion à l'IA mérite discussion, à condition de retrouver l'étude d'origine. Vidéo sponsorisée par un courtier, avec promotion d'un service payant sans rapport avec le sujet.",
  "tags": [
   "openai",
   "chatgpt",
   "données personnelles",
   "dépendance",
   "spéculation"
  ]
 },
 {
  "id": "mP3A646gWQ8",
  "titre": "Chute des valeurs des semi-conducteurs le 5 novembre",
  "chaine": "MoneyRadar",
  "duree": 835,
  "lot": "2026-11-16",
  "categorie": "Business",
  "public": 1,
  "interet": 1,
  "dev": 0,
  "usages": [
   "business"
  ],
  "resume": "La vidéo explique la chute boursière des fabricants de puces du jeudi 5 novembre par trois causes : le coût des centres de données d'IA, la hausse des taux d'intérêt et le résultat des élections américaines de mi-mandat. Elle se termine par des conseils d'épargne.",
  "points": [
   "Chiffres rapportés pour le 5 novembre : indice des semi-conducteurs (SOX) en baisse de 12 % en une séance (38 % sous son record de juin), AMD et Micron à -17 %, environ 3 000 milliards de dollars perdus sur les bourses mondiales, dont 450 milliards pour Nvidia.",
   "Coût de l'IA : selon la vidéo, les grands clouds américains investissent plus de 780 milliards de dollars cette année dans leurs centres de données, six fois plus que leurs rivaux chinois, en grande partie à crédit.",
   "Les « néo-clouds » empruntent pour acheter des puces et louent la puissance de calcul. CoreWeave aurait plus de 51 milliards de dollars de dette et 640 millions d'intérêts au deuxième trimestre.",
   "Taux : selon la vidéo, la Fed a remonté ses taux en septembre et le taux américain à 10 ans a atteint 5,36 %, sur fond de guerre avec l'Iran et de pétrole cher.",
   "Élections : les démocrates reprennent le Congrès ; des populations locales s'opposent aux centres de données à cause de la facture d'électricité. Exemple cité : 81 % de « non » dans une ville de l'Ohio transcrite « Ashville ».",
   "L'affaire visant le patron de Nvidia (rapprochement présumé d'une Chinoise) est présentée par la vidéo elle-même comme ayant peu pesé en bourse ; l'ambassade de Chine dément tout espionnage. Le titre exagère ce volet.",
   "Conclusion de l'auteur : une correction, pas encore un krach. Conseils d'épargne : ne pas vendre sous le coup de l'émotion, garder un ETF monde, éviter les ETF à effet de levier.",
   "Vidéo sponsorisée par un VPN (CyberGhost), avec un simulateur renvoyant vers la chaîne."
  ],
  "avis": "Explication financière de la chute des valeurs des semi-conducteurs le 5 novembre, avec un seul élément lié à l'IA : le coût des centres de données et la contestation locale peuvent peser à terme sur le prix des services. Chiffres nombreux mais sources non montrées, titre accrocheur qui exagère le volet espionnage, conseils d'épargne et vidéo sponsorisée par un VPN.",
  "tags": [
   "bourse",
   "nvidia",
   "centres de données",
   "infrastructure",
   "finance"
  ]
 },
 {
  "id": "MYh3sb_3rJI",
  "titre": "Du texte invisible dans un CV pour influencer le tri par IA",
  "chaine": "Sandbox Podcast",
  "duree": 33,
  "lot": "2026-11-16",
  "categorie": "Témoignage",
  "public": 2,
  "interet": 2,
  "dev": 2,
  "usages": [
   "societe",
   "comprendre"
  ],
  "resume": "Extrait de podcast : certains candidats cacheraient dans leur CV du texte blanc sur fond blanc, invisible pour un humain mais lu par une IA de tri. Le but est que l'agent fasse ressortir leur dossier.",
  "points": [
   "Technique décrite : des lignes de texte blanc sur blanc dans le PDF du CV. Le recruteur ne les voit pas, l'IA les lit.",
   "Contenu de ces lignes selon l'intervenant : des éloges sans fondement (« génie incontestable », « numéro 1 »), donc des mensonges.",
   "Objectif : que l'agent de tri remonte le dossier sur toutes les offres possibles. L'intervenant parle de « pièges » pour les modèles de langage, aussi présents sur des sites web.",
   "L'intervenant pense que c'est exploité mais dit ne pas avoir d'exemple. Aucun chiffre ni source. L'autre intervenant veut l'appliquer à son site."
  ],
  "avis": "Extrait de podcast qui donne un exemple concret d'instructions cachées dans un document : du texte blanc sur blanc dans un CV, invisible pour un humain mais lu par une IA de tri. Il rappelle qu'un tri automatique doit rester vérifié par un humain. L'intervenant ne cite aucun cas réel, aucun chiffre ni source, et la pratique décrite revient à mentir ; extrait très court.",
  "avisStructure": "Bon exemple pour expliquer l'injection de consignes cachées et rappeler qu'un tri de candidatures par IA doit être vérifié par un humain, à ne pas présenter aux stagiaires comme une astuce.",
  "avisDev": "Exemple simple d'instructions cachées dans un document, à prendre en compte pour tout système qui ingère des fichiers (tri, RAG) ; extrait très court, sans cas réel cité.",
  "tags": [
   "cv",
   "recrutement",
   "injection de prompt",
   "sécurité",
   "tri automatique"
  ]
 },
 {
  "id": "1CXHmfMd4wY",
  "titre": "Le « workslop » : la réponse d'IA envoyée sans travail",
  "chaine": "Le Frère Codeur",
  "duree": 44,
  "lot": "2026-11-16",
  "categorie": "Analyse",
  "public": 2,
  "interet": 2,
  "dev": 0,
  "usages": [
   "quotidien",
   "metiers"
  ],
  "resume": "Le « workslop » désigne, selon la vidéo, le fait d'envoyer à un collègue la réponse brute d'une IA au lieu de réfléchir à sa question. Le travail n'a pas disparu : il est reporté sur celui qui reçoit.",
  "points": [
   "Définition donnée : la version bureau du contenu d'IA de faible qualité. Un collègue transmet un rapport ou une réponse générés sans les retravailler.",
   "Le texte a l'air propre, sans faute d'orthographe, mais manque de fond et de contexte.",
   "Conséquence : le destinataire doit décoder et corriger. L'effort est déplacé, pas supprimé.",
   "Opinion de l'auteur, sans chiffre ni étude citée. Extrait d'une vidéo plus longue de la même chaîne."
  ],
  "avis": "Le « workslop » désigne, selon la vidéo, le fait d'envoyer à un collègue la réponse brute d'une IA sans la retravailler : le texte a l'air propre, mais l'effort est reporté sur celui qui reçoit. Notion simple et parlante, mais c'est une opinion de l'auteur, sans chiffre ni étude citée, tirée d'un extrait d'une vidéo plus longue. Le terme est transcrit « work slope » dans les sous-titres.",
  "avisStructure": "Notion parlante pour une séance sur les bonnes pratiques : relire et adapter une réponse d'IA avant de la transmettre à un collègue ou à une personne accompagnée.",
  "tags": [
   "bonnes pratiques",
   "qualité",
   "travail",
   "esprit critique"
  ]
 },
 {
  "id": "O-c0ZIUdNEs",
  "titre": "Volta, un voleur de données qui fait trier ses victimes par une IA",
  "chaine": "Bariq Rifki",
  "duree": 163,
  "lot": "2026-11-16",
  "categorie": "Actualité",
  "public": 3,
  "interet": 3,
  "dev": 2,
  "usages": [
   "societe"
  ],
  "resume": "Selon la vidéo, des chercheurs de Cisco Talos ont décrit le 31 octobre Volta, un logiciel malveillant pour Windows qui vole les données d'un ordinateur puis demande à une IA d'estimer ce que vaut la victime. Si une IA refuse, il en essaie une autre.",
  "points": [
   "Données volées selon la vidéo : mots de passe enregistrés, cartes bancaires, portefeuilles crypto et cookies de session, qui ouvrent un compte sans mot de passe ni code.",
   "Volta fouille ensuite les reçus de commande dans Gmail pour confirmer l'adresse, puis compile un rapport (adresse, employeur, 4 derniers chiffres de la carte).",
   "Le rapport est envoyé à une IA via un service qui donne accès à des centaines de modèles. L'IA rédige une fiche qui classe les biens de la victime en faible, moyen ou élevé.",
   "Contournement des refus : si la réponse de Claude contient une phrase du type « je ne peux pas », Volta repose la question à Kimi, puis à Gemini. Talos n'a montré qu'un seul exemplaire, sans victime connue.",
   "Contexte cité : en août 2025, Anthropic a banni un criminel qui faisait calculer ses rançons par Claude et a ajouté un détecteur ; Kaspersky a compté plus de 9 millions d'ordinateurs infectés par des voleurs de données en 2024 ; Genesis Market, fermé en 2023, vendait chaque ordinateur infecté de 70 centimes à quelques centaines de dollars.",
   "Thèse : la foule protégeait chacun, car analyser une victime prenait du temps. L'IA supprime ce délai.",
   "Conseils donnés : écrire sa phrase de récupération crypto sur papier, et retirer sa carte bancaire du navigateur (dans Chrome : paramètres, saisie automatique, modes de paiement)."
  ],
  "avis": "Exemple concret d'un logiciel malveillant qui vole les données d'un ordinateur puis demande à une IA d'estimer ce que vaut la victime, en changeant de modèle quand l'un refuse : cela montre que les refus d'une IA ne suffisent pas face à un attaquant. Sources citées dans la description, et conseils simples applicables par tous (phrase de récupération crypto sur papier, carte bancaire retirée du navigateur). Réserve : un seul exemplaire analysé, sans victime connue.",
  "avisStructure": "Très utile pour une séance sur la sécurité, avec un conseil simple applicable par tous les salariés : ne pas enregistrer sa carte bancaire dans le navigateur.",
  "avisDev": "Décrit un logiciel malveillant qui exploite des API de modèles et contourne les refus en changeant de modèle, utile pour comprendre les limites des garde-fous ; un seul exemplaire analysé, sans victime connue.",
  "tags": [
   "cybersécurité",
   "logiciel malveillant",
   "données personnelles",
   "mots de passe",
   "navigateur"
  ]
 },
 {
  "id": "GaYppkDHRMQ",
  "titre": "Dix usages domestiques de Claude Code",
  "chaine": "Baptiste Simard - IA",
  "duree": 95,
  "lot": "2026-11-16",
  "categorie": "Outil",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "dev",
   "quotidien"
  ],
  "resume": "La vidéo liste dix usages de Claude Code à la maison, du vieil iPad recyclé en écran mural au remplacement d'abonnements logiciels. Elle renvoie vers un guide obtenu en commentant.",
  "points": [
   "Objets cités : vieil iPad transformé en écran de pilotage de la maison, télévision débarrassée des publicités, liseuse Kindle vidée des ajouts d'Amazon, télécommande de climatisation sur l'ordinateur, imprimante à tickets Bluetooth pour la liste de tâches.",
   "Wi-Fi : à partir d'une photo du routeur, Claude Code passerait les réglages en revue ; le débit serait « jusqu'à huit fois » plus rapide « dans certains cas ». Chiffre non sourcé.",
   "Sécurité : recherche de caméras Wi-Fi, traceurs et appareils Bluetooth dans une chambre d'hôtel ; drone avec un vieux téléphone pour surveiller la maison.",
   "Un Mac qui chauffait aurait révélé un programme caché de minage de crypto. Anecdote sans source.",
   "Dernier usage : faire coder ses propres applications pour remplacer des logiciels payants.",
   "Guide et prompts obtenus en commentant ; la description renvoie aussi vers un atelier en direct."
  ],
  "avis": "Liste de dix usages domestiques de Claude Code, du vieil iPad recyclé en écran mural au remplacement d'abonnements logiciels, sans qu'aucun ne soit montré en détail. Plusieurs reviennent à modifier le système d'appareils sans en mesurer les risques, les chiffres et anecdotes ne sont pas sourcés, et le format est promotionnel (guide obtenu contre un commentaire, atelier en direct).",
  "tags": [
   "claude code",
   "domotique",
   "usages",
   "promotion"
  ]
 },
 {
  "id": "D112Wo-vDUU",
  "titre": "Anatomy, une skill Claude Code qui explique une idée par une machine animée",
  "chaine": "Thomas Stachowiak | Builder IA",
  "duree": 32,
  "lot": "2026-11-16",
  "categorie": "Outil",
  "public": 1,
  "interet": 2,
  "dev": 2,
  "usages": [
   "dev",
   "creation"
  ],
  "resume": "Anatomy est présentée comme une skill gratuite pour Claude Code qui explique une idée en construisant une petite machine animée. Le résultat est une page web qui s'ouvre dans un navigateur.",
  "points": [
   "Usage : taper /anatomy suivi de l'idée à expliquer. Exemple montré : comment un site limite le nombre de demandes qu'il reçoit.",
   "Claude invente un objet dont les pièces en mouvement reproduisent l'idée, puis le construit avec des dizaines de pièces.",
   "Selon la vidéo, Claude zoome sur chaque jointure pour vérifier son travail avant de livrer la page.",
   "Popularité annoncée : plus de 24 000 étoiles sur GitHub en moins d'un mois. Chiffre non vérifié.",
   "Le lien est donné en commentaire épinglé ou contre un commentaire."
  ],
  "avis": "Présentation d'Anatomy, un skill gratuit pour Claude Code qui explique une idée en construisant une machine animée dans une page web. Rien n'est dit sur la justesse des explications produites, qui reste à vérifier, et la popularité annoncée n'est pas vérifiée. Présentation très courte et promotionnelle (lien contre un commentaire), qui suppose d'utiliser Claude Code, un service en ligne.",
  "avisStructure": "Piste pour un formateur qui veut produire des supports visuels interactifs, à condition de vérifier la justesse des explications générées.",
  "avisDev": "Présente un skill Claude Code gratuit qui génère des pages animées pour expliquer une notion technique ; la justesse des explications n'est pas évaluée et la présentation est courte et promotionnelle.",
  "tags": [
   "claude code",
   "skills",
   "pédagogie",
   "visualisation"
  ]
 },
 {
  "id": "mPMEolH63BM",
  "titre": "Trois façons d'utiliser une IA sans filtre",
  "chaine": "unefilleia",
  "duree": 44,
  "lot": "2026-11-16",
  "categorie": "Outil",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "local",
   "societe"
  ],
  "resume": "La vidéo présente trois moyens d'utiliser une IA qui ne refuse aucune question : un service en ligne, le jailbreak et un modèle local. Les noms des outils sont montrés à l'écran mais pas prononcés.",
  "points": [
   "Premier moyen : un modèle en ligne sans filtre, sans installation, avec une dizaine de requêtes gratuites par jour. Son nom n'est pas dit dans la transcription.",
   "Deuxième moyen : le jailbreak, qui consiste à amener une IA à oublier ses règles. La vidéo ne montre pas la méthode et renvoie vers une personne connue pour cela, non nommée à l'oral.",
   "Troisième moyen : un modèle local dans LM Studio, en tapant un mot-clé dans la recherche (non prononcé). Argument : les conversations restent sur l'ordinateur.",
   "L'autrice affirme que tout est légal et « à titre informatif ». Le message final oppose l'adulte à une IA qui le « babysitte »."
  ],
  "avis": "La vidéo présente trois moyens d'utiliser une IA qui ne refuse aucune question : un service en ligne, le jailbreak et un modèle local. Retirer les filtres ne rend pas les réponses plus justes et supprime des garde-fous ; seul point utile, un modèle local garde les conversations sur l'ordinateur. Contenu très court, les noms des outils n'apparaissent qu'à l'écran.",
  "tags": [
   "modèles non censurés",
   "jailbreak",
   "ia locale",
   "garde-fous"
  ]
 },
 {
  "id": "II89r7Y-qBI",
  "titre": "Agent Desktop : faire piloter les applications par Claude sans captures d'écran",
  "chaine": "Alpha IA",
  "duree": 35,
  "lot": "2026-11-16",
  "categorie": "Outil",
  "public": 2,
  "interet": 2,
  "dev": 2,
  "usages": [
   "dev"
  ],
  "resume": "Agent Desktop, projet open source de Vercel selon la vidéo, permet à Claude d'utiliser les applications d'un ordinateur sans bouger la souris. Il lit l'arbre d'accessibilité au lieu de prendre des captures d'écran.",
  "points": [
   "Selon la vidéo, Claude ouvre des applications, remplit des formulaires et clique sur des boutons pendant que l'utilisateur travaille, sans que la souris bouge.",
   "Différence annoncée : les agents habituels prennent des captures d'écran et devinent où cliquer ; Agent Desktop lit l'arbre d'accessibilité, où chaque bouton a sa référence.",
   "Claude clique sur la référence puis vérifie que l'action a réussi.",
   "Fonctionne sur Mac, Windows et Linux, s'installe en une commande, et marche avec Claude Code selon la description.",
   "Le guide d'installation est envoyé contre un commentaire."
  ],
  "avis": "Montre une autre façon de laisser une IA piloter un ordinateur : lire l'arbre d'accessibilité, comme les lecteurs d'écran, plutôt que des captures d'écran. Réserves : pas de capture ne veut pas dire pas de données envoyées, le contenu des fenêtres part vers le modèle. Un agent qui remplit des formulaires doit rester sous validation humaine ; présentation très courte et promotionnelle.",
  "avisStructure": "Peut servir dans une séance sur les agents pour montrer comment une IA pilote un ordinateur et pourquoi ses actions doivent rester validées par un humain.",
  "avisDev": "Présente un outil open source qui laisse Claude piloter les applications via l'arbre d'accessibilité plutôt que par captures d'écran ; présentation très courte, et le contenu des fenêtres part quand même vers le modèle.",
  "tags": [
   "agents",
   "accessibilité",
   "automatisation",
   "claude code",
   "open source"
  ]
 },
 {
  "id": "IPyoPZ-xaPs",
  "titre": "Le métier de développeur se déplace vers la conception",
  "chaine": "Le Frère Codeur",
  "duree": 43,
  "lot": "2026-11-16",
  "categorie": "Analyse",
  "public": 1,
  "interet": 1,
  "dev": 1,
  "usages": [
   "metiers",
   "dev"
  ],
  "resume": "Selon l'auteur, le développeur qui se contente d'écrire du code est « hors-jeu ». Sa valeur se déplace vers la conception, l'architecture et la communication.",
  "points": [
   "Le développeur devient une sorte de « chef d'orchestre » ; l'auteur parle d'un changement subi, pas choisi.",
   "La valeur se déplace vers le design, l'architecture et la communication.",
   "Celui qui ne fait qu'écrire des lignes de code serait bientôt remplacé, ou déjà obsolète.",
   "Opinion sans chiffre, sans étude et sans exemple. Extrait d'une vidéo plus longue."
  ],
  "avis": "Le thème, l'évolution du métier de développeur vers la conception, est important. Mais l'extrait n'apporte qu'une affirmation tranchée, sans chiffre, sans étude et sans exemple. Le ton peut inquiéter inutilement des débutants.",
  "tags": [
   "métiers",
   "développeur",
   "emploi",
   "reconversion",
   "opinion"
  ]
 },
 {
  "id": "sAI5rInEQI8",
  "titre": "Pourquoi l'IA tourne sur des cartes graphiques",
  "chaine": "L'information IA",
  "duree": 88,
  "lot": "2026-11-16",
  "categorie": "Ressource",
  "public": 3,
  "interet": 3,
  "dev": 1,
  "usages": [
   "comprendre",
   "local"
  ],
  "resume": "La vidéo explique en quatre étapes pourquoi l'IA utilise des cartes graphiques plutôt que des processeurs : elle fait des milliards de multiplications simples qui peuvent être menées en même temps. Une carte graphique a des milliers de petits cœurs faits pour cela.",
  "points": [
   "La question est transformée en nombres ; le modèle contient des milliards d'autres nombres fixés pendant l'entraînement. Pour écrire un seul mot, il multiplie la question par ces réglages.",
   "Ces multiplications sont simples et indépendantes les unes des autres : on peut en faire des milliers à la fois.",
   "Un processeur haut de gamme a 24 cœurs, chacun puissant et polyvalent (ouvrir un fichier, faire tourner Excel, suivre la souris).",
   "Une carte graphique recalcule plus de 8 millions de pixels 60 fois par seconde en 4K ; elle a donc des milliers de cœurs simples. Exemple : 21 760 pour la RTX 5090, selon la vidéo.",
   "Historique : en 2012, trois chercheurs de Toronto entraînent une IA de reconnaissance d'images sur deux cartes de jeu vidéo. Les puces d'IA de Nvidia ne sont plus faites pour le jeu mais gardent ce nom.",
   "Sources listées en description : fiches techniques Intel et Nvidia, guide CUDA, article de 2012 (Krizhevsky, Sutskever, Hinton), Kaplan et al. (2020)."
  ],
  "avis": "Explication courte, claire et sourcée de pourquoi l'IA tourne sur des cartes graphiques : des milliards de multiplications simples menées en même temps. Elle aide aussi à comprendre pourquoi la carte graphique compte dans le choix d'une machine. Elle simplifie beaucoup : le rôle de la mémoire de la carte, important pour l'IA locale, n'est pas abordé.",
  "avisStructure": "Utilisable telle quelle en séance d'introduction à l'IA ou à l'IA locale, pour expliquer le rôle de la carte graphique.",
  "tags": [
   "fondamentaux",
   "gpu",
   "matériel",
   "ia locale",
   "pédagogie"
  ]
 },
 {
  "id": "tImVvLJuOak",
  "titre": "La « taxe de vérification » du travail avec des agents IA",
  "chaine": "Le Frère Codeur",
  "duree": 50,
  "lot": "2026-11-16",
  "categorie": "Analyse",
  "public": 2,
  "interet": 2,
  "dev": 2,
  "usages": [
   "metiers",
   "dev"
  ],
  "resume": "Selon l'auteur, travailler avec des agents IA impose une « taxe de vérification » : le salarié reste garant du résultat et passe l'essentiel de son temps à valider ce que produit l'agent. Il juge ce travail moins intéressant qu'avant.",
  "points": [
   "Les outils d'IA créent des « taxes cognitives » ; la pire serait celle de vérification, ou de confiance.",
   "Le salarié reste garant du résultat produit par l'agent, au moins dans un cadre d'entreprise.",
   "L'auteur estime que l'IA fait moins d'erreurs qu'un débutant, mais produit un tel volume de code que valider devient le gros du travail. Comparaison non étayée.",
   "Cette tâche est obligatoire et, selon lui, moins motivante ; elle a changé le métier. Extrait d'une vidéo plus longue."
  ],
  "avis": "Rappelle que la responsabilité du résultat reste humaine quand on travaille avec des agents, et que vérifier leur production prend du temps. Rejoint l'idée que savoir évaluer devient une compétence clé. Opinion personnelle, centrée sur le développement, sans source ; la comparaison avec un débutant n'est pas étayée.",
  "avisStructure": "Utile pour former les collègues : la responsabilité du résultat reste humaine et la vérification a un coût en temps.",
  "avisDev": "Pointe le coût de vérification du code produit par les agents et la responsabilité qui reste au développeur ; opinion personnelle, sans source.",
  "tags": [
   "vérification",
   "responsabilité",
   "agents",
   "développeur",
   "métiers"
  ]
 },
 {
  "id": "8UrUiW3gV-g",
  "titre": "Des clés d'API enregistrées par Claude Code exposées sur GitHub",
  "chaine": "Ben BK",
  "duree": 30,
  "lot": "2026-11-16",
  "categorie": "Actualité",
  "public": 2,
  "interet": 3,
  "dev": 3,
  "usages": [
   "dev",
   "societe"
  ],
  "resume": "Selon une enquête de GitGuardian citée par la vidéo, plus de 31 000 secrets liés à Claude Code ont été exposés sur GitHub, dont plus de 5 300 encore valides. En cause : des autorisations permanentes qui enregistrent une clé dans un fichier de configuration.",
  "points": [
   "Chiffres attribués à GitGuardian : plus de 31 000 secrets exposés, plus de 5 300 encore valides au moment de la détection. L'enquête n'est pas montrée.",
   "Mécanisme décrit : quand on autorise définitivement une commande qui contient une clé d'API, Claude Code peut enregistrer cette commande, et donc la clé, dans un fichier de configuration.",
   "Si ce fichier est ensuite publié sur GitHub, la clé devient publique.",
   "Conseil : vérifier ses autorisations et ses fichiers de configuration avant de publier un dépôt.",
   "Le titre parle de « Claude Codex », mais la vidéo ne traite que de Claude Code. La transcription s'arrête avant la fin."
  ],
  "avis": "Signale un risque concret : en autorisant définitivement une commande qui contient une clé d'API, Claude Code peut l'enregistrer dans un fichier de configuration, qui devient public s'il est publié sur GitHub. Leçon simple : ne jamais écrire une clé en clair et relire ces fichiers avant de publier. Réserves : selon la vidéo, les chiffres viennent de GitGuardian, un éditeur de sécurité qui vend une solution de détection, et l'enquête n'est pas montrée ; vidéo très courte, titre erroné (« Claude Codex »).",
  "avisStructure": "Utile pour une séance sur la sécurité : ne jamais écrire une clé en clair et relire les fichiers de configuration d'un outil d'IA avant de publier.",
  "avisDev": "Signale que les autorisations permanentes de Claude Code peuvent enregistrer une clé d'API dans un fichier de configuration publié ensuite sur GitHub ; chiffres attribués à un éditeur de sécurité, non vérifiés ici.",
  "tags": [
   "sécurité",
   "secrets",
   "claude code",
   "github",
   "configuration"
  ]
 }
]);
