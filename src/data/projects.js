// ===================================================================
//  PROJETS
//  Chaque projet est un bloc { … } suivi d'une virgule.
//  Pour AJOUTER un projet : copie un bloc entier (de { jusqu'à },),
//  colle-le dans la liste et change ses textes. L'ordre de la liste
//  = l'ordre sur la page Projets (ici : du plus récent au plus ancien).
//
//  Astuce apostrophe : dans un texte, utilise ’ (apostrophe courbe)
//  plutôt que ' qui fermerait le texte trop tôt.
//  Un texte entre [crochets] est provisoire : à remplacer.
//
//  - slug     : identifiant dans l'URL, en minuscules avec des tirets,
//               sans accents ni espaces (ex. 'robot-suiveur'). Unique.
//  - type     : 'pro', 'perso' ou 'cours' (couleur du badge)
//  - level    : 'BUT 1', 'BUT 2', 'BUT 3'… (sert au filtre de la page Projets)
//  - featured : 1, 2 ou 3 = mis en avant sur l'accueil dans cet ordre.
//               Supprime la ligne pour ne pas le mettre en avant.
//  - team     : coéquipiers à créditer, ou null
//  - image    : vignette de la carte. null = cadre « image à venir ». Sinon :
//               { src: 'images/projets/mon-slug/photo.webp', alt: 'Description',
//                 kind: 'photo', w: 1200, h: 800 }
//               (dépose le fichier dans public/images/projets/mon-slug/).
//  - gallery  : liste d'images du même format, avec une légende :
//               [{ src: '…', alt: '…', caption: '…', kind: 'photo', w: …, h: … }]
//               kind : 'photo' = l'image peut être recadrée dans la grille ;
//                      'schema' = jamais recadrée, sur fond blanc (schémas,
//                      plans, tableaux). Un schéma large prend toute la ligne.
//               w et h : largeur et hauteur de l'image en pixels (visibles
//               dans les propriétés du fichier) : évitent que la page saute.
//               Un clic sur une image l'affiche en grand.
//               Image pas encore disponible : un cadre « image à venir »,
//               avec sa légende, non cliquable :
//               { placeholder: true, name: 'routage-carte.webp', caption: '…', kind: 'schema' }
//               Quand la photo arrive, dépose-la dans le dossier du projet,
//               puis remplace « placeholder: true » par
//               src: 'images/projets/mon-slug/routage-carte.webp', w: …, h: …
//               (name peut rester : c'est lui que cite le paragraphe).
//  - video    : vidéo en tête de galerie, ou absent :
//               { src: '…mp4', poster: '…webp', caption: '…' }
//  - github   : lien vers le code, ou null
//  - skills   : « Compétences mobilisées », en fin de fiche. Le nom renvoie
//               vers la compétence sur la page Compétences :
//               [{ name: 'Concevoir', text: 'Ce que j’ai fait…' }]
//               (name : Concevoir, Vérifier, Maintenir ou Installer)
//  - details.story  : un bloc par paragraphe (titre + texte), avec ses images :
//               { title: '…', body: '…', images: ['photo.webp', 'schema.webp'] }
//               Liste à puces (facultatif) : list affiche une puce par élément
//               sous body, puis after ajoute un paragraphe après la liste :
//               { title: '…', body: 'Introduction :', list: ['élément 1 ;', 'élément 2.'],
//                 after: 'Paragraphe après la liste.', images: [] }
//               images = noms de fichiers pris dans la galerie du projet
//               (ou le nom du fichier vidéo, ex. 'video-de-demo.mp4').
//               Elles s’affichent à côté du paragraphe ; au-delà de 3, en
//               vignettes. La galerie du bas ne garde que les images qui ne
//               sont utilisées dans aucun paragraphe.
//               Carrousel : ajoute layout: 'carousel' au bloc pour montrer ses
//               images une par une (flèches, balayage au doigt, compteur,
//               légende), sous le texte en pleine largeur. Idéal pour des
//               folios ou une série de schémas :
//               { title: '…', body: '…', images: ['a.webp', 'b.webp'], layout: 'carousel' }
//  - hideCover : true = masque l'image en haut de la fiche (utile quand toutes
//               les images sont dans un carrousel). La carte du projet, sur
//               l'accueil et la page Projets, garde son image.
//  - details.stats  : les gros chiffres (valeur + explication), ou []
//  - details.lesson : « Ce que j'en retiens », ou null
// ===================================================================

export default [
  // ----------------------------- BUT 3 -----------------------------
  {
    slug: 'onduleur',
    type: 'cours',
    level: 'BUT 3',
    featured: 2,
    title: 'Création d’un onduleur',
    summary: 'Conception d’un onduleur qui convertit 36 V continu en 24 V alternatif, pour 150 VA.',
    context: 'BUT 3 · SAÉ 5.01, électronique de puissance',
    team: 'En binôme',
    tags: ['Électronique de puissance', 'Push-pull', 'MOSFET', 'Filtre LC', 'PSIM'],
    image: { src: 'images/projets/onduleur/photo-dessus-carte.webp', alt: 'Carte de l’onduleur, vue du dessus', kind: 'photo', w: 1600, h: 1200 },
    gallery: [
      { src: 'images/projets/onduleur/photo-dessus-carte.webp', alt: 'Carte de l’onduleur, vue du dessus', caption: 'Carte de l’onduleur, vue du dessus', kind: 'photo', w: 1600, h: 1200 },
      { src: 'images/projets/onduleur/schema-pont-en-h.webp', alt: 'Architecture en pont en H avec filtre passe-bas LC', caption: 'Architecture en pont en H avec filtre passe-bas LC', kind: 'schema', w: 1126, h: 466 },
      { src: 'images/projets/onduleur/schema-push-pull.webp', alt: 'Architecture push-pull avec un filtre passe-bas LC', caption: 'Architecture push-pull avec un filtre passe-bas LC', kind: 'schema', w: 1024, h: 468 },
      { src: 'images/projets/onduleur/simulation-sortie-push-pull.webp', alt: 'Simulation finale : courant et tension de sortie', caption: 'Simulation finale : courant et tension de sortie', kind: 'schema', w: 504, h: 300 },
      { src: 'images/projets/onduleur/simulation-spectre-push-pull.webp', alt: 'Simulation finale : spectre de fréquences de la sortie', caption: 'Simulation finale : spectre de fréquences de la sortie', kind: 'schema', w: 699, h: 615 },
      { src: 'images/projets/onduleur/simulation-mosfet-push-pull.webp', alt: 'Simulation finale : courant et tension d’un MOSFET', caption: 'Simulation finale : courant et tension d’un MOSFET', kind: 'schema', w: 556, h: 313 },
      { src: 'images/projets/onduleur/test-tensions-commande-mosfet.webp', alt: 'Test : tensions de commande des MOSFET à l’oscilloscope', caption: 'Test : tensions de commande des MOSFET à l’oscilloscope', kind: 'photo', w: 1600, h: 1200 },
      { src: 'images/projets/onduleur/test-sortie-entree-5v.webp', alt: 'Test : tension de sortie avec 5 V en entrée', caption: 'Test : tension de sortie avec 5 V en entrée', kind: 'schema', w: 721, h: 331 },
      { src: 'images/projets/onduleur/schema-carte-1-4.webp', alt: 'Schéma de la carte, partie 1 sur 4 : alimentation et contrôleur', caption: 'Schéma de la carte (1/4) : alimentation et contrôleur', kind: 'schema', w: 1196, h: 827 },
      { src: 'images/projets/onduleur/schema-carte-2-4.webp', alt: 'Schéma de la carte, partie 2 sur 4 : isolation galvanique', caption: 'Schéma de la carte (2/4) : isolation galvanique', kind: 'schema', w: 1192, h: 826 },
      { src: 'images/projets/onduleur/schema-carte-3-4.webp', alt: 'Schéma de la carte, partie 3 sur 4 : partie puissance', caption: 'Schéma de la carte (3/4) : partie puissance', kind: 'schema', w: 1192, h: 825 },
      { src: 'images/projets/onduleur/schema-carte-4-4.webp', alt: 'Schéma de la carte, partie 4 sur 4 : partie puissance', caption: 'Schéma de la carte (4/4) : partie puissance', kind: 'schema', w: 1201, h: 837 },
      { src: 'images/projets/onduleur/routage-carte.webp', alt: 'Routage de la carte de l’onduleur', caption: 'Routage de la carte', kind: 'schema', w: 539, h: 794 },
    ],
    github: null,
    skills: [
      { name: 'Concevoir', text: 'Proposer des solutions techniques et les dérisquer (choix de l’architecture et de la commande)' },
      { name: 'Vérifier', text: 'Définir et appliquer une procédure d’essai par paliers' },
    ],
    details: {
      story: [
        {
          title: 'Le point de départ',
          body: 'Concevoir un onduleur pour assurer l’alimentation d’une maison grâce à des batteries et des panneaux photovoltaïques. L’équivalent d’un « transformateur réseau » est présent en aval du montage. Création du cahier des charges :',
          list: [
            'tension de sortie de 24 V AC efficace ±10 % ;',
            'tension d’entrée de 25 à 40 V DC ;',
            'puissance nominale de 150 VA et courant nominal de 6,25 A, pour exploiter le point nominal du transformateur placé en aval ;',
            'des pertes minimales et une carte qui tient dans 195 × 70 mm.',
          ],
          images: ['photo-dessus-carte.webp'],
        },
        { title: 'Choisir l’architecture', body: 'Deux architectures ont été comparées. Le pont en H, avec 4 interrupteurs et un filtre LC, est simple à monter, mais ses pertes de conduction et de commutation sont élevées. Le push-pull, avec 2 transistors, un transformateur et un filtre LC, a moins de pertes de conduction, mais impose environ 72 V aux transistors, et son transformateur est sensible aux hautes fréquences.', images: ['schema-pont-en-h.webp', 'schema-push-pull.webp'] },
        { title: 'Choisir la commande', body: 'Après des recherches, deux types de commandes ont été comparés. La commande pleine onde (2 commutations par période à 50 Hz) limite les pertes, mais demande un filtrage plus exigeant. La commande MLI (porteuse d’environ 20 kHz) allège le filtre, mais ajoute des pertes de commutation et complique la commande. Surtout, la MLI n’est pas compatible avec le push-pull, sauf en utilisant un transformateur haute fréquence, une technologie dont mon binôme et moi ne maîtrisions pas le comportement. Choix retenu : push-pull avec filtre LC, en commande pleine onde.', images: [] },
        {
          title: 'Dimensionner',
          body: 'Il a fallu dimensionner les éléments en fonction du montage :',
          list: [
            'deux MOSFET à diode intégrée, d’au moins 72 V et 6 A ;',
            'un transformateur de rapport 1:1, à deux enroulements primaires de 36 V, 2 A et 50 Hz ;',
            'un filtre coupé à 70 Hz, avec un condensateur film de 60 nF / 250 V et une bobine de 82 mH bobinée à la main.',
          ],
          after: 'En simulation, la sortie atteint environ 26 V efficaces avec un THD d’environ 8,9 % (exigence : moins de 10 %). Le rendement est d’environ 96,5 % sous PSIM et 96,6 % par le calcul. L’échauffement des MOSFET a été étudié : il n’y avait pas besoin de radiateurs.',
          images: ['simulation-sortie-push-pull.webp', 'simulation-spectre-push-pull.webp', 'simulation-mosfet-push-pull.webp'],
        },
        {
          title: 'Concevoir la carte',
          body: 'Le schéma complet de la carte, en quatre parties, puis son routage.',
          layout: 'carousel',
          images: ['schema-carte-1-4.webp', 'schema-carte-2-4.webp', 'schema-carte-3-4.webp', 'schema-carte-4-4.webp', 'routage-carte.webp'],
        },
        { title: 'Tester la carte', body: 'Protocole par étapes : contrôle visuel, tests passifs (plan de masse, isolation galvanique, pistes, courts-circuits), tests sous tension par paliers (5 V, 10 V, 20 V, 36 V), puis test au point nominal avec wattmètres. Les tests passifs et la partie commande sont validés.', images: ['test-tensions-commande-mosfet.webp', 'test-sortie-entree-5v.webp'] },
        { title: 'Ce qui a coincé', body: 'La partie puissance n’est validée que jusqu’à 10 V : à 20 V et 36 V, la bobine sature, en présence ou non du transformateur réseau. Le courant de sortie a été limité à 1,1 A, en dessous des 6,25 A demandés : un compromis entre le THD, l’encombrement et le coût.', images: [] },
        { title: 'Résultats', body: 'Au point nominal (19,3 V en entrée), la carte absorbe 53,3 W et fournit 36,7 W utiles, soit un rendement de 68,8 %. C’est loin des 96 % calculés, en partie à cause de la bobine bobinée à la main et des résistances internes non prises en compte dans le calcul.', images: [] },
      ],
      stats: [
        { value: '150 VA', label: 'puissance nominale visée' },
        { value: '96,6 %', label: 'rendement calculé' },
        { value: '68,8 %', label: 'rendement mesuré au point nominal' },
      ],
      lesson: null,
    },
  },

  // ----------------------------- BUT 2 -----------------------------
  {
    slug: 'refuge-autonome',
    type: 'cours',
    level: 'BUT 2',
    featured: 1,
    title: 'Refuge autonome',
    summary: 'Rendre un refuge de montagne autonome en électricité, puis simuler un compteur Linky.',
    context: 'Projet de groupe · BUT 2 · 2025-2026',
    team: 'Projet de groupe avec des camarades de classe',
    tags: ['Photovoltaïque', 'QElectroTech', 'AOP', 'Mesure'],
    image: { src: 'images/projets/refuge-autonome/photo-de-la-carte-electronique.webp', alt: 'Photo de la carte électronique', kind: 'photo', w: 745, h: 546 },
    gallery: [
      { src: 'images/projets/refuge-autonome/photo-de-la-carte-electronique-vue-du-dessus.webp', alt: 'Photo de la carte électronique vue du dessus', caption: 'Photo de la carte électronique vue du dessus', kind: 'photo', w: 564, h: 535 },
      { src: 'images/projets/refuge-autonome/photo-de-la-carte-electronique.webp', alt: 'Photo de la carte électronique', caption: 'Photo de la carte électronique', kind: 'photo', w: 745, h: 546 },
      { src: 'images/projets/refuge-autonome/energie-consommee-estimee.webp', alt: 'Énergie consommée estimée', caption: 'Énergie consommée estimée', kind: 'schema', w: 658, h: 634 },
      { src: 'images/projets/refuge-autonome/analyse-fonctionnelle-d-un-compteur-linky.webp', alt: 'Analyse fonctionnelle d’un compteur linky', caption: 'Analyse fonctionnelle d’un compteur linky', kind: 'schema', w: 558, h: 738 },
      { src: 'images/projets/refuge-autonome/puissance-consommee-estimee.webp', alt: 'Puissance consommée estimée', caption: 'Puissance consommée estimée', kind: 'schema', w: 652, h: 612 },
      { src: 'images/projets/refuge-autonome/schema-qet.webp', alt: 'Schéma de la chaîne d’énergie (QElectroTech)', caption: 'Schéma de la chaîne d’énergie (QElectroTech)', kind: 'schema', w: 769, h: 475 },
      { src: 'images/projets/refuge-autonome/schema-structurel.webp', alt: 'Schéma structurel', caption: 'Schéma structurel', kind: 'schema', w: 1060, h: 744 },
      { src: 'images/projets/refuge-autonome/synthese-de-la-chaine-d-energie.webp', alt: 'Synthèse de la chaîne d’énergie', caption: 'Synthèse de la chaîne d’énergie', kind: 'schema', w: 906, h: 375 },
    ],
    github: null,
    skills: [
      { name: 'Concevoir', text: 'Proposer des solutions techniques liées à l’analyse fonctionnelle' },
      { name: 'Vérifier', text: 'Identifier les tests et mesures pour valider le fonctionnement du système' },
    ],
    details: {
      story: [
        { title: 'Le point de départ', body: 'Rendre un refuge de montagne autonome en électricité, en répondant à un appel d’offres avec du matériel imposé : 8 panneaux photovoltaïques, un régulateur de charge et un onduleur. Première étape : vérifier dans les documentations techniques que ces éléments étaient compatibles. Une synthèse de la chaîne d’énergie de l’installation a été dessinée.', images: ['synthese-de-la-chaine-d-energie.webp'] },
        {
          title: 'Dimensionner la production',
          body: 'Nous avons estimé la consommation du refuge à partir d’une liste d’appareils courants, en comptant certains (perceuse, éclairage) à pleine puissance : 1 001 W au total et environ 6,7 kWh utilisés par jour. Cela nous a permis d’estimer une consommation maximale, en puissance et en énergie, afin de simuler le pire des cas.',
          after: 'Côté production, on atteint presque 6 kWh, dont environ 2 kWh stockés en batteries pour le soir. La chaîne d’énergie a ensuite été dessinée sous QElectroTech.',
          images: ['puissance-consommee-estimee.webp', 'energie-consommee-estimee.webp', 'schema-qet.webp'],
        },
        { title: 'Simuler un compteur Linky', body: 'Deuxième partie du projet : simuler un compteur Linky qui affiche la puissance à différents points de la chaîne d’énergie. Après l’analyse fonctionnelle du compteur, chaque groupe a pris en charge la mesure de la puissance à un point de la chaîne d’énergie.', images: ['analyse-fonctionnelle-d-un-compteur-linky.webp'] },
        {
          title: 'Notre partie : mesurer la puissance',
          body: 'La partie de mon groupe concernait les panneaux solaires. La puissance se calcule par P = U × I ; étant en courant continu, le facteur de puissance vaut 1. Autour d’un multiplieur existant, nous avons réalisé : un pont diviseur comme capteur de tension, un capteur de courant à effet Hall, un AOP soustracteur pour que 0 A corresponde à 0 V, un AOP amplificateur pour adapter la plage du signal, et des borniers pour l’entrée et la sortie des signaux. Enfin, la carte a été routée et imprimée, et les composants soudés.',
          images: ['schema-structurel.webp', 'photo-de-la-carte-electronique.webp', 'photo-de-la-carte-electronique-vue-du-dessus.webp'],
        },
        { title: 'Résultats', body: 'La carte de mesure a été réalisée. Le microcontrôleur, qui devait faire le calcul final, n’a pas été programmé, faute de temps.', images: [] },
      ],
      stats: [
        { value: '8', label: 'panneaux photovoltaïques' },
        { value: '1 001 W', label: 'de puissance estimée' },
        { value: '6,7 kWh', label: 'de besoins maximaux par jour' },
      ],
      lesson: null,
    },
  },
  {
    slug: 'trottinette-electrique',
    type: 'cours',
    level: 'BUT 2',
    featured: 3,
    title: 'Trottinette électrique',
    summary: 'Remplacer la commande « tout ou rien » d’une trottinette par une commande de vitesse variable.',
    context: 'Projet de cours · BUT 2 · 2025-2026',
    team: null,
    tags: ['PWM', 'Variateur', 'MOSFET', 'Électronique de puissance'],
    image: { src: 'images/projets/trottinette-electrique/carte-de-commande.webp', alt: 'Carte de commande', kind: 'photo', w: 664, h: 370 },
    gallery: [
      { src: 'images/projets/trottinette-electrique/carte-de-commande.webp', alt: 'Carte de commande', caption: 'Carte de commande', kind: 'photo', w: 664, h: 370 },
      { src: 'images/projets/trottinette-electrique/carte-de-puissance-vue-du-dessous.webp', alt: 'Carte de puissance vue du dessous', caption: 'Carte de puissance vue du dessous', kind: 'photo', w: 426, h: 328 },
      { src: 'images/projets/trottinette-electrique/carte-de-puissance-vue-du-dessus-avec-les-condensa.webp', alt: 'Carte de puissance vue du dessus, avec les condensateurs C4 à tester', caption: 'Carte de puissance vue du dessus, avec les condensateurs C4 à tester', kind: 'photo', w: 543, h: 430 },
      { src: 'images/projets/trottinette-electrique/trottinette-electrique-demontee.webp', alt: 'Trottinette électrique démontée', caption: 'Trottinette électrique démontée', kind: 'photo', w: 348, h: 739 },
      { src: 'images/projets/trottinette-electrique/chaine-d-information-et-d-energie-avec-les-amelior.webp', alt: 'Chaîne d’information et d’énergie avec les améliorations en rouge', caption: 'Chaîne d’information et d’énergie avec les améliorations en rouge', kind: 'schema', w: 1161, h: 505 },
      { src: 'images/projets/trottinette-electrique/schema-structurel.webp', alt: 'Schéma structurel', caption: 'Schéma structurel', kind: 'schema', w: 723, h: 487 },
    ],
    github: null,
    skills: [
      { name: 'Concevoir', text: 'Proposer des solutions techniques liées à l’analyse fonctionnelle' },
      { name: 'Vérifier', text: 'Identifier les tests et mesures pour valider le fonctionnement du système' },
    ],
    details: {
      story: [
        { title: 'L’existant', body: 'Après démontage : un interrupteur marche/arrêt, un relais de puissance et de commande, deux batteries 12 V en série (24 V), un moteur à courant continu, une chaîne et une roue. La vitesse était unique, avec une commande « tout ou rien » : l’axe d’amélioration retenu est de la rendre variable.', images: ['trottinette-electrique-demontee.webp'] },
        { title: 'Analyse fonctionnelle', body: 'Le relais est remplacé par un hacheur, et l’interrupteur par un potentiomètre. Sur les chaînes d’information et d’énergie, les éléments de la version améliorée apparaissent en rouge. Un variateur à un seul quadrant a été retenu pour respecter les contraintes de temps et de coût.', images: ['chaine-d-information-et-d-energie-avec-les-amelior.webp'] },
        { title: 'La solution', body: 'Le hacheur, sans marche arrière ni régénération, est piloté en PWM : un MOSFET associé à une diode pour la puissance, un AOP en comparateur pour le signal de commande, un NE555 qui fournit le signal triangle, un potentiomètre pour la consigne de vitesse et un régulateur qui adapte les 24 V des batteries à la partie commande. Chaque élément a été étudié séparément, puis assemblé, avec des protocoles de test.', images: ['schema-structurel.webp', 'carte-de-commande.webp'] },
        { title: 'Ce qui a coincé', body: 'Le condensateur C4, censé lisser le courant d’alimentation et préserver les batteries, n’a pas pu être adapté : il chauffait ou perturbait le signal PWM. Un transistor de remplacement, en apparence équivalent, déformait le PWM avec des états transitoires, probablement à cause de sa capacité de grille : retour au modèle initial, de capacité plus faible.', images: ['carte-de-puissance-vue-du-dessus-avec-les-condensa.webp', 'carte-de-puissance-vue-du-dessous.webp'] },
        { title: 'Résultats', body: 'La carte a été conçue, mais la version finale n’a pas pu être imprimée.', images: [] },
      ],
      stats: [
        { value: '24 V', label: 'deux batteries 12 V en série' },
        { value: 'Un variateur', label: 'pour remplacer une commande tout ou rien' },
      ],
      lesson: null,
    },
  },
  {
    slug: 'nf-c-15-100',
    type: 'cours',
    level: 'BUT 2',
    title: 'NF C 15-100',
    summary: 'Électrifier une maison en respectant la norme NF C 15-100.',
    context: 'Projet de cours · BUT 2 · 2025-2026',
    team: null,
    tags: ['NF C 15-100', 'Tableau électrique', 'Nomenclature'],
    image: { src: 'images/projets/nf-c-15-100/tableau-de-repartition.webp', alt: 'Tableau de répartition', kind: 'schema', w: 960, h: 649 },
    gallery: [
      { src: 'images/projets/nf-c-15-100/nomenclature-1-2.webp', alt: 'Nomenclature (1/2)', caption: 'Nomenclature (1/2)', kind: 'schema', w: 967, h: 537 },
      { src: 'images/projets/nf-c-15-100/nomenclature-2-2.webp', alt: 'Nomenclature (2/2)', caption: 'Nomenclature (2/2)', kind: 'schema', w: 960, h: 441 },
      { src: 'images/projets/nf-c-15-100/prises-et-eclairage.webp', alt: 'Prises et éclairage', caption: 'Prises et éclairage', kind: 'schema', w: 966, h: 651 },
      { src: 'images/projets/nf-c-15-100/prises-eclairage-et-chauffage.webp', alt: 'Prises, éclairage et chauffage', caption: 'Prises, éclairage et chauffage', kind: 'schema', w: 960, h: 649 },
      { src: 'images/projets/nf-c-15-100/tableau-de-repartition.webp', alt: 'Tableau de répartition', caption: 'Tableau de répartition', kind: 'schema', w: 960, h: 649 },
    ],
    github: null,
    hideCover: true,
    skills: [
      { name: 'Concevoir', text: 'Proposer des solutions techniques liées à l’analyse fonctionnelle' },
      { name: 'Concevoir', text: 'Dérisquer les solutions techniques retenues (norme et notions de cours)' },
    ],
    details: {
      story: [
        { title: 'Le point de départ', body: 'Concevoir l’installation électrique d’une maison conforme à la NF C 15-100, la norme qui garantit la sécurité des personnes et des biens. Données imposées : surfaces des pièces, équipements fixes (chauffe-eau, sèche-linge…), puissance du chauffage installé et besoins spécifiques, comme les zones 1 et 2, qui comportaient un garage et un atelier avec un nombre minimal de prises imposé.', images: [] },
        { title: 'Ma démarche', body: 'D’abord les besoins des occupants, selon les exigences de la norme liées à la taille des pièces. Ensuite, la répartition des appareils par circuit et le choix de chaque disjoncteur, calibre et courbe : par exemple un circuit dédié de 32 A pour le four. Les plans ne viennent qu’après.', images: [] },
        { title: 'Livrables', body: 'Le schéma du tableau de répartition, un plan des prises et de l’éclairage, un plan prises, éclairage et chauffage, et une nomenclature en deux parties, chiffrée avec les prix Legrand et RS.', images: ['tableau-de-repartition.webp', 'prises-et-eclairage.webp', 'prises-eclairage-et-chauffage.webp', 'nomenclature-1-2.webp', 'nomenclature-2-2.webp'], layout: 'carousel' },
      ],
      stats: [{ value: '5 163,40 €', label: 'de budget matériel estimé' }],
      lesson: null,
    },
  },
  {
    slug: 'installation-electrique',
    type: 'cours',
    level: 'BUT 2',
    title: 'Installation électrique',
    summary: 'Reprise d’une installation industrielle existante et vérification sous Elec Calc.',
    context: 'Projet de cours · BUT 2 · 2025-2026',
    team: null,
    tags: ['Elec Calc', 'NF C 15-100'],
    image: { src: 'images/projets/installation-electrique/schema-elec-calc-1-2.webp', alt: 'Schéma rendu avec Elec Calc, version éducation (1/2)', kind: 'schema', w: 753, h: 424 },
    gallery: [
      { src: 'images/projets/installation-electrique/schema-elec-calc-1-2.webp', alt: 'Schéma rendu avec Elec Calc, version éducation (1/2)', caption: 'Schéma rendu avec Elec Calc, version éducation (1/2)', kind: 'schema', w: 753, h: 424 },
      { src: 'images/projets/installation-electrique/schema-elec-calc-2-2.webp', alt: 'Schéma rendu avec Elec Calc, version éducation (2/2)', caption: 'Schéma rendu avec Elec Calc, version éducation (2/2)', kind: 'schema', w: 594, h: 526 },
    ],
    github: null,
    hideCover: true,
    skills: [
      { name: 'Concevoir', text: 'Dérisquer les solutions techniques retenues' },
    ],
    details: {
      story: [
        { title: 'Le point de départ', body: 'Prendre en main Elec Calc, un logiciel de conception d’installations électriques industrielles, en reprenant une installation existante et ses caractéristiques. Ce projet m’a aussi familiarisée avec la NF C 15-100.', images: [] },
        { title: 'Ma démarche', body: 'Vérification de la section des conducteurs et du calibre des disjoncteurs selon la norme, puis export depuis le logiciel d’un dossier avec les éléments techniques et le schéma.', images: ['schema-elec-calc-1-2.webp', 'schema-elec-calc-2-2.webp'], layout: 'carousel' },
      ],
      stats: [],
      lesson: null,
    },
  },
  {
    slug: 'cablage-tgbt',
    type: 'cours',
    level: 'BUT 2',
    title: 'Câblage TGBT',
    summary: 'Câblage d’une maquette de bâtiment alimentée par une gestion automatisée de panneaux photovoltaïques.',
    context: 'Projet de cours · BUT 2 · 2025-2026',
    team: null,
    tags: ['SEE Electrical', 'DALI', 'Automate', 'Câblage'],
    image: { src: 'images/projets/cablage-tgbt/maquette-cablee.webp', alt: 'Armoire de la maquette, câblée et repérée', kind: 'photo', w: 1600, h: 563 },
    gallery: [
      { src: 'images/projets/cablage-tgbt/maquette-cablee.webp', alt: 'Armoire de la maquette, câblée et repérée', caption: 'Armoire de la maquette, câblée et repérée', kind: 'photo', w: 1600, h: 563 },
      { src: 'images/projets/cablage-tgbt/borniers-vers-les-etages-et-dispositif-du-sous-sol.webp', alt: 'Borniers vers les étages et dispositif du sous-sol', caption: 'Borniers vers les étages et dispositif du sous-sol', kind: 'photo', w: 919, h: 522 },
      { src: 'images/projets/cablage-tgbt/couloir-et-bureau.webp', alt: 'Couloir et bureau', caption: 'Couloir et bureau', kind: 'photo', w: 904, h: 516 },
      { src: 'images/projets/cablage-tgbt/salle-de-classe.webp', alt: 'Salle de classe', caption: 'Salle de classe', kind: 'photo', w: 937, h: 510 },
      { src: 'images/projets/cablage-tgbt/schema-de-principe.webp', alt: 'Schéma de principe', caption: 'Schéma de principe', kind: 'schema', w: 1161, h: 436 },
      { src: 'images/projets/cablage-tgbt/folio-04-tableau-de-distribution.webp', alt: 'Folio 4 : tableau de distribution', caption: 'Folio 4 : tableau de distribution', kind: 'schema', w: 1800, h: 1273 },
      { src: 'images/projets/cablage-tgbt/folio-05-couloir.webp', alt: 'Folio 5 : couloir', caption: 'Folio 5 : couloir', kind: 'schema', w: 1800, h: 1273 },
      { src: 'images/projets/cablage-tgbt/folio-06-prises-bureau-salle-de-classe.webp', alt: 'Folio 6 : prises du bureau et de la salle de classe', caption: 'Folio 6 : prises du bureau et de la salle de classe', kind: 'schema', w: 1800, h: 1273 },
      { src: 'images/projets/cablage-tgbt/folio-07-alimentation-led-capteur.webp', alt: 'Folio 7 : alimentation des LED 24 V et capteur de la salle de classe', caption: 'Folio 7 : alimentation des LED 24 V et capteur de la salle de classe', kind: 'schema', w: 1800, h: 1273 },
      { src: 'images/projets/cablage-tgbt/folio-08-module-entree-capteur.webp', alt: 'Folio 8 : commande du module d’entrée et capteur', caption: 'Folio 8 : commande du module d’entrée et capteur', kind: 'schema', w: 1800, h: 1273 },
      { src: 'images/projets/cablage-tgbt/folio-09-repartiteur-dali.webp', alt: 'Folio 9 : répartiteur DALI', caption: 'Folio 9 : répartiteur DALI', kind: 'schema', w: 1800, h: 1273 },
      { src: 'images/projets/cablage-tgbt/folio-13-code-couleurs-cables.webp', alt: 'Folio 13 : code couleurs et sections des câbles', caption: 'Folio 13 : code couleurs et sections des câbles', kind: 'schema', w: 1123, h: 344 },
      { src: 'images/projets/cablage-tgbt/folio-14-nomenclature.webp', alt: 'Folio 14 : nomenclature du matériel', caption: 'Folio 14 : nomenclature du matériel', kind: 'schema', w: 1800, h: 1273 },
    ],
    github: null,
    skills: [
      { name: 'Concevoir', text: 'Mener une démarche de conception à partir d’un schéma de principe' },
    ],
    details: {
      story: [
        { title: 'Le système', body: 'Une maquette de bâtiment alimentée par des panneaux solaires. Au sous-sol, un automate gère les charges par un bus DALI et des signaux TOR 24 V DC. À l’étage : un couloir, un bureau et une salle de classe, avec éclairages, prises, détecteurs de présence et boutons-poussoirs. Objectif : réaliser l’armoire avec les fournitures du client, câbler l’étage et le relier à l’automate.', images: ['couloir-et-bureau.webp', 'salle-de-classe.webp'] },
        { title: 'Comprendre le système', body: 'Analyse des fiches techniques du client et de la répartition des capteurs, spots, prises et boutons dans chaque pièce, puis un schéma de principe pour comprendre le fonctionnement d’ensemble.', images: ['schema-de-principe.webp'] },
        {
          title: 'Le schéma de câblage',
          body: 'Repérage des signaux qui arrivent aux borniers depuis le sous-sol et l’étage, puis création d’un dossier détaillé sous SEE Electrical :',
          list: [
            'schéma avec tableau de distribution ;',
            'circuits de chaque pièce ;',
            'alimentation des LED 24 V ;',
            'répartiteur DALI ;',
            'borniers ;',
            'code couleurs, noms et sections des câbles ;',
            'nomenclature du matériel.',
          ],
          images: ['folio-04-tableau-de-distribution.webp', 'folio-05-couloir.webp', 'folio-06-prises-bureau-salle-de-classe.webp', 'folio-07-alimentation-led-capteur.webp', 'folio-08-module-entree-capteur.webp', 'folio-09-repartiteur-dali.webp', 'folio-13-code-couleurs-cables.webp', 'folio-14-nomenclature.webp'],
          layout: 'carousel',
        },
        { title: 'Câbler la maquette', body: 'Repérage des bornes des appareils et des entrées utilisées, puis câblage de la maquette avec un tournevis dynamométrique, pour serrer au bon couple. Les câbles ont ensuite été repérés avec des bagues qui portent les mêmes noms que sur les schémas.', images: ['maquette-cablee.webp', 'borniers-vers-les-etages-et-dispositif-du-sous-sol.webp'] },
      ],
      stats: [],
      lesson: null,
    },
  },

  // ----------------------------- BUT 1 -----------------------------
  {
    slug: 'console-retrogaming',
    type: 'cours',
    level: 'BUT 1',
    title: 'Console rétrogaming',
    summary: 'Un prototype complet de console de jeu rétro, de la carte électronique aux jeux programmés en Python.',
    context: 'Projet de cours · BUT 1 · 2024-2025',
    team: null,
    tags: ['PCB', 'Soudure', 'Python'],
    image: { src: 'images/projets/console-retrogaming/face-avant-de-la-carte.webp', alt: 'Face avant de la carte', kind: 'photo', w: 1041, h: 652 },
    gallery: [
      { src: 'images/projets/console-retrogaming/face-avant-de-la-carte.webp', alt: 'Face avant de la carte', caption: 'Face avant de la carte', kind: 'photo', w: 1041, h: 652 },
      { src: 'images/projets/console-retrogaming/reparations-de-la-carte-entourees-en-rouge.webp', alt: 'Réparations de la carte, entourées en rouge', caption: 'Réparations de la carte, entourées en rouge', kind: 'photo', w: 1021, h: 715 },
      { src: 'images/projets/console-retrogaming/schema-structurel-1-2.webp', alt: 'Schéma structurel (1/2)', caption: 'Schéma structurel (1/2)', kind: 'schema', w: 1053, h: 718 },
      { src: 'images/projets/console-retrogaming/schema-structurel-2-2.webp', alt: 'Schéma structurel (2/2)', caption: 'Schéma structurel (2/2)', kind: 'schema', w: 1065, h: 718 },
    ],
    video: { src: 'images/projets/console-retrogaming/video-de-demo.mp4', poster: 'images/projets/console-retrogaming/video-de-demo.webp', caption: 'Démo du jeu Space Rescue sur la console' },
    github: null,
    skills: [
      { name: 'Vérifier', text: 'Appliquer une procédure d’essai' },
      { name: 'Vérifier', text: 'Identifier un dysfonctionnement et décrire ses effets' },
      { name: 'Concevoir', text: 'Réaliser un prototype matériel et logiciel' },
    ],
    details: {
      story: [
        { title: 'Ma démarche', body: 'Concevoir un prototype complet de console de jeu rétro, de la carte électronique aux jeux : analyse du cahier des charges, schéma structurel, routage (CAO), perçage, soudure, puis tests.', images: ['schema-structurel-1-2.webp', 'schema-structurel-2-2.webp'] },
        { title: 'Réparer la carte', body: 'Le premier test vérifie la continuité des pistes au multimètre. Certaines étaient sectionnées, ce qu’un contrôle visuel ne permettait pas de voir : en mode continuité, l’absence de bip localise la coupure. Une piste coupée bloque les signaux : la console peut ne pas démarrer, ou certains boutons ne répondent plus. Chaque piste a été réparée en soudant un fil étamé, puis retestée. Le repérage au crayon fait pendant le diagnostic se voit sur la photo.', images: ['reparations-de-la-carte-entourees-en-rouge.webp'] },
        { title: 'Les jeux', body: 'Une fois la carte fonctionnelle, nous avons programmé trois jeux en Python : Space Rescue, où il faut esquiver des astéroïdes ; Pong ; et Gunfight, un duel où il faut tirer plus vite que l’adversaire au signal sonore de la cloche.', images: ['video-de-demo.mp4', 'face-avant-de-la-carte.webp'] },
        { title: 'Résultats', body: 'Un prototype qui répond au cahier des charges, avec trois jeux.', images: [] },
      ],
      stats: [{ value: '3', label: 'jeux programmés en Python' }],
      lesson: null,
    },
  },
  {
    slug: 'variateur-de-lumiere',
    type: 'cours',
    level: 'BUT 1',
    title: 'Variateur de lumière',
    summary: 'Analyse d’un variateur existant, puis conception d’une version améliorée qui règle la lumière automatiquement.',
    context: 'Projet de cours · BUT 1 · 2024-2025',
    team: null,
    tags: ['Électronique', 'Dossier de fabrication', 'Tests'],
    image: { src: 'images/projets/variateur-de-lumiere/la-face-du-dessus-du-prototype-avec-les-composants.webp', alt: 'Face du dessus du prototype, avec les composants traversants', kind: 'photo', w: 432, h: 424 },
    gallery: [
      { src: 'images/projets/variateur-de-lumiere/la-face-du-dessous-du-prototype-on-peut-y-voire-le.webp', alt: 'Face du dessous du prototype : tracé des pistes et soudures', caption: 'Face du dessous du prototype : tracé des pistes et soudures', kind: 'photo', w: 513, h: 522 },
      { src: 'images/projets/variateur-de-lumiere/la-face-du-dessus-du-prototype-avec-les-composants.webp', alt: 'Face du dessus du prototype, avec les composants traversants', caption: 'Face du dessus du prototype, avec les composants traversants', kind: 'photo', w: 432, h: 424 },
      { src: 'images/projets/variateur-de-lumiere/le-prototype-existant-dont-nous-sommes-parti-compo.webp', alt: 'Le prototype de départ : un transistor (1) et deux circuits intégrés (2 et 3) qui amplifient le courant', caption: 'Le prototype de départ : un transistor (1) et deux circuits intégrés (2 et 3) qui amplifient le courant', kind: 'photo', w: 504, h: 357 },
    ],
    github: null,
    skills: [
      { name: 'Vérifier', text: 'Appliquer une procédure d’essai' },
      { name: 'Concevoir', text: 'Produire l’analyse fonctionnelle d’un système simple' },
      { name: 'Concevoir', text: 'Réaliser un prototype' },
      { name: 'Concevoir', text: 'Rédiger un dossier de fabrication à partir d’un dossier de conception' },
    ],
    details: {
      story: [
        { title: 'Le point de départ', body: 'Étudier un variateur existant à partir de documents incomplets : identifier ses fonctions et ses composants, puis reconstituer le schéma de la carte. Il repose surtout sur un transistor et deux circuits intégrés, qui amplifient le courant.', images: ['le-prototype-existant-dont-nous-sommes-parti-compo.webp'] },
        { title: 'Ma démarche', body: 'Conception d’une version plus performante, avec une régulation automatique de la lumière, puis réalisation d’un prototype et tests de conformité au cahier des charges.', images: ['la-face-du-dessus-du-prototype-avec-les-composants.webp', 'la-face-du-dessous-du-prototype-on-peut-y-voire-le.webp'] },
        { title: 'Résultats', body: 'Un compte rendu, une procédure de test et un dossier de fabrication exploitable par un fabricant ou un autre technicien : schéma structurel commenté, LED témoin, calcul des dimensions et de la densité de la carte, nomenclature, typon, schéma d’implantation, plan de perçage et routage complet.', images: [] },
      ],
      stats: [],
      lesson: null,
    },
  },
  {
    slug: 'borne-de-recharge',
    type: 'cours',
    level: 'BUT 1',
    title: 'Borne de recharge',
    summary: 'Étude d’une borne de recharge pour véhicule électrique et prototype de sa partie commande et protection.',
    context: 'Projet de cours · BUT 1 · 2024-2025',
    team: null,
    tags: ['Proteus', 'Analyse fonctionnelle', 'Prototypage'],
    image: { src: 'images/projets/borne-de-recharge/maquette-de-la-partie-commande-et-protection-2.webp', alt: 'Maquette de la partie commande et protection (vue 2)', kind: 'photo', w: 958, h: 442 },
    gallery: [
      { src: 'images/projets/borne-de-recharge/maquette-de-la-partie-commande-et-protection-2.webp', alt: 'Maquette de la partie commande et protection (vue 2)', caption: 'Maquette de la partie commande et protection (vue 2)', kind: 'photo', w: 958, h: 442 },
      { src: 'images/projets/borne-de-recharge/maquette-de-la-partie-commande-et-protection.webp', alt: 'Maquette de la partie commande et protection', caption: 'Maquette de la partie commande et protection', kind: 'photo', w: 339, h: 526 },
      { src: 'images/projets/borne-de-recharge/schema-electrique-de-la-partie-alimentation-couran.webp', alt: 'Schéma électrique de la partie alimentation courant fort', caption: 'Schéma électrique de la partie alimentation courant fort', kind: 'schema', w: 924, h: 633 },
      { src: 'images/projets/borne-de-recharge/schema-electrique-de-la-partie-puissance.webp', alt: 'Schéma électrique de la partie puissance', caption: 'Schéma électrique de la partie puissance', kind: 'schema', w: 850, h: 703 },
      { src: 'images/projets/borne-de-recharge/schema-fonctionnel.webp', alt: 'Schéma fonctionnel', caption: 'Schéma fonctionnel', kind: 'schema', w: 1036, h: 598 },
      { src: 'images/projets/borne-de-recharge/schema-structurel-de-la-partie-commande-et-protect.webp', alt: 'Schéma structurel de la partie commande et protection', caption: 'Schéma structurel de la partie commande et protection', kind: 'schema', w: 1069, h: 612 },
    ],
    github: null,
    skills: [
      { name: 'Vérifier', text: 'Décrire les effets d’un dysfonctionnement' },
      { name: 'Concevoir', text: 'Produire l’analyse fonctionnelle d’un système simple' },
      { name: 'Concevoir', text: 'Réaliser un prototype' },
    ],
    details: {
      story: [
        { title: 'Ma démarche', body: 'Analyse du fonctionnement global de la borne, résumé dans un schéma fonctionnel qui distingue la partie commande (courants faibles) et la partie puissance (courants forts), avec leurs entrées, sorties et fonctions. Viennent ensuite les schémas électriques. Notre groupe s’est concentré sur la partie commande et protection.', images: ['schema-fonctionnel.webp', 'schema-electrique-de-la-partie-alimentation-couran.webp', 'schema-electrique-de-la-partie-puissance.webp'] },
        { title: 'Le fonctionnement', body: 'Quatre étages : un capteur qui donne une tension proportionnelle au courant mesuré, une amplification qui en fait un signal exploitable, une détection de surintensité qui coupe la charge au-delà d’un seuil, et une commande de charge qui ne délivre le courant que si la commande est active et qu’il n’y a pas de surintensité.', images: ['schema-structurel-de-la-partie-commande-et-protect.webp'] },
        { title: 'Résultats', body: 'Schéma structurel sous Proteus, puis maquette sur plaque Labdec. Les dysfonctionnements apparus pendant les tests ont été identifiés et corrigés.', images: ['maquette-de-la-partie-commande-et-protection.webp', 'maquette-de-la-partie-commande-et-protection-2.webp'] },
      ],
      stats: [],
      lesson: null,
    },
  },
  {
    slug: 'feux-de-route',
    type: 'cours',
    level: 'BUT 1',
    title: 'Feux de route',
    summary: 'Programmation des feux d’un carrefour en T grâce à la méthode Grafcet.',
    context: 'Projet de cours · BUT 1 · 2024-2025',
    team: null,
    tags: ['Grafcet', 'SCL', 'Arduino', 'Proteus'],
    image: { src: 'images/projets/feux-de-route/grafcet-du-carrefour.webp', alt: 'Grafcet du carrefour', kind: 'schema', w: 1128, h: 709 },
    gallery: [
      { src: 'images/projets/feux-de-route/disposition-des-elements-sur-la-maquette.webp', alt: 'Disposition des éléments sur la maquette', caption: 'Disposition des éléments sur la maquette', kind: 'schema', w: 445, h: 469 },
      { src: 'images/projets/feux-de-route/grafcet-du-carrefour.webp', alt: 'Grafcet du carrefour', caption: 'Grafcet du carrefour', kind: 'schema', w: 1128, h: 709 },
    ],
    github: null,
    skills: [
      { name: 'Vérifier', text: 'Identifier un dysfonctionnement et décrire ses effets' },
      { name: 'Concevoir', text: 'Réaliser un prototype matériel et logiciel' },
    ],
    details: {
      story: [
        { title: 'Le fonctionnement', body: 'Deux groupes de feux : ceux de l’axe principal, face à face, et ceux de la rue secondaire. Par défaut, 5 s de vert, 1 s d’orange et 1 s de rouge, durées modifiables dans un menu. Des boutons simulent un piéton qui demande à traverser ou un véhicule qui arrive sur la voie secondaire.', images: ['disposition-des-elements-sur-la-maquette.webp'] },
        { title: 'Trois modes', body: 'Jour : cycle continu, sans tenir compte des boutons. Nuit : l’axe principal reste au vert, et un appui ou une détection déclenche un seul cycle. Automatique : alternance entre jour et nuit, sur un cycle simulé de 20 s.', images: [] },
        { title: 'Le menu technique', body: 'Il affiche le mode et les durées choisies, et détecte une panne sur un feu rouge (simulée en déconnectant sa LED). Au démarrage ou en cas de panne, tous les feux clignotent à l’orange. Pour relancer le cycle, il faut parcourir tout le menu technique : seul un technicien de maintenance peut le faire.', images: ['grafcet-du-carrefour.webp'] },
        { title: 'Ma démarche', body: 'Maquette sur circuit imprimé, programmation avec la méthode Grafcet, puis programme complémentaire pour le menu technique.', images: [] },
      ],
      stats: [
        { value: '3', label: 'modes : jour, nuit, automatique' },
        { value: '20 s', label: 'entre deux bascules en mode automatique' },
      ],
      lesson: null,
    },
  },
]
