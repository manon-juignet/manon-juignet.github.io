// ===================================================================
//  PARCOURS : formation, alternance, compétences et outils
//
//  Astuce apostrophe : dans un texte, utilise ’ (apostrophe courbe)
//  plutôt que ' qui fermerait le texte trop tôt.
//  Un texte entre [crochets] est provisoire : à remplacer.
//
//  FRISE (timeline) : une entrée par bloc { … }, de la plus récente à la
//  plus ancienne. Pour ajouter une entrée, copie un bloc et modifie-le.
//  - kind   : 'formation' ou 'experience' (icône et couleur)
//  - period : dates affichées telles quelles (ex. '2024 – 2026')
//  - points : liste de courtes lignes, ou []
//
//  JOBS ÉTUDIANTS (jobs) : section « Jobs étudiants », juste après la
//  frise, en petites cartes, du plus récent au plus ancien.
//  - title  : intitulé du job
//  - place  : employeur ou lieu, ou null
//  - period : dates affichées telles quelles (ex. 'Juillet 2025')
//  - rhythm : rythme (ex. '24 heures par semaine'), ou null
//  - points : les missions, en une ou deux lignes
//
//  ALTERNANCE : le bloc détaillé « Alternance chez Enedis ».
//  missions = une carte par mission (titre + texte).
//
//  COMPÉTENCES : elles sont dans src/data/competences.js.
//  OUTILS : des groupes avec un titre et une liste d'outils.
//  Ajoute ou supprime des lignes librement, entre guillemets et
//  séparées par des virgules.
// ===================================================================

export const timeline = [
  {
    kind: 'experience',
    period: 'Sept. 2025 – août 2027',
    title: 'Alternance chez Enedis',
    place: null,
    description: 'Technicienne à l’Agence d’Interventions Spécialisées',
    points: [],
  },
  {
    kind: 'formation',
    period: '2024 – 2027',
    title: 'BUT Génie Électrique et Informatique Industrielle (GEII)',
    place: 'IUT de Rennes',
    description: null,
    points: ['BUT 1 : 2024-2025', 'BUT 2 : 2025-2026, parcours Électricité et maîtrise de l’énergie (EME)', 'BUT 3 : 2026-2027, parcours Électricité et maîtrise de l’énergie (EME)'],
  },
  {
    kind: 'formation',
    period: '2024',
    title: 'Bac STI2D, option Énergies et environnement',
    place: null,
    description: null,
    points: [],
  },
]

export const jobs = [
  {
    title: 'Intérimaire, trieuse (matin)',
    place: null,
    period: 'Juillet 2025',
    rhythm: null,
    points: ['Réception des commandes et organisation des cartons sur les palettes, puis mise à disposition sur le quai d’expédition pour Carrefour.'],
  },
  {
    title: 'Cours particuliers, aide aux devoirs',
    place: null,
    period: 'Janvier à mai 2025',
    rhythm: null,
    points: ['Identification et rectification des lacunes, mise en place de la méthodologie et aide aux devoirs en mathématiques, niveau collège.'],
  },
  {
    title: 'Employée polyvalente',
    place: 'McDonald’s',
    period: 'Août 2024',
    rhythm: '24 heures par semaine',
    points: ['Poste à frites, service à table, préparation des desserts et boissons, assemblage des commandes, drive et fermeture du restaurant (nettoyage).'],
  },
  {
    title: 'Cours particuliers, aide aux devoirs et préparation au brevet des collèges',
    place: null,
    period: 'Janvier à juillet 2024',
    rhythm: null,
    points: ['Identification et rectification des lacunes, mise en place de la méthodologie et aide aux devoirs.'],
  },
  {
    title: 'Employée polyvalente',
    place: 'McDonald’s',
    period: 'Août 2023',
    rhythm: '24 heures par semaine',
    points: ['Poste à frites, service à table, préparation des desserts et boissons, assemblage des commandes, drive.'],
  },
  {
    title: 'Employée polyvalente en mairie, « dispositif argent de poche »',
    place: 'Mairie de Saint-Méen-le-Grand',
    period: 'Juillet à octobre 2022',
    rhythm: '4 missions de 4 heures',
    points: ['Assistance dans les différents services de la mairie, comme l’administration, le restaurant scolaire et les services techniques.'],
  },
]

export const alternance = {
  title: 'Mon alternance chez Enedis',
  place: null,
  intro: 'Mes missions à l’AIS.',
  // Vidéo de présentation (null pour la masquer). Le MP4 et son image
  // d’aperçu sont dans public/videos/.
  video: { src: 'videos/alternance.mp4', poster: 'videos/alternance.webp', title: 'Mon alternance en 3 minutes' },
  missions: [
    {
      title: 'Protections HTA (20 kV)',
      body: 'Contrôle et maintenance des protections : essais avec un kit d’injection, vérification de toute la chaîne de protection et fiche de synthèse des valeurs. Réglage des seuils de déclenchement, parfois en configurant l’automate qui pilote le disjoncteur.',
    },
    {
      title: 'Chaînes de comptage',
      body: 'Maintenance chez les clients de plus de 36 kVA : vérification des mesures au vérificateur de branchement (diagramme de Fresnel), comparaison avec le compteur et les courants réels, relève des données, remplacement de la pile de sauvegarde, contrôle du boîtier IP, puis rapport d’intervention.',
    },
    {
      title: 'Mises en service',
      body: 'Mise en service de coffrets de comptage (compteur et boîtier IP) et aide à la mise en service de protections HTA.',
    },
    {
      title: 'Diagnostic et pertes non techniques',
      body: 'Localiser la panne, émettre des hypothèses, tester. Exemple : grâce au diagramme de Fresnel, j’ai trouvé deux mesures de courant inversées (deux fils permutés entre deux phases). La consommation mesurée était environ 2/3 plus basse que la réalité.',
    },
    {
      title: 'Sécurité',
      body: 'Analyse de risques, choix des EPI et des outils (gants adaptés au niveau de tension), temps d’observation préalable (TOP) et vérification d’absence de tension (VAT).',
    },
  ],
}

export const tools = [
  { title: 'Programmation et automatisme', items: ['Python', 'Ladder', 'Grafcet', 'SCL'] },
  { title: 'Schémas et CAO', items: ['QElectroTech', 'SEE Electrical', 'Elec Calc', 'Proteus'] },
  { title: 'Électronique', items: ['Conception et routage de PCB', 'Soudure', 'AOP', 'MOSFET'] },
  { title: 'Terrain', items: ['Vérification de protections clients', 'Mise en service comptage', 'Contrôle d’armoires de comptage'] },
  { title: 'Normes', items: ['NF C 15-100', 'NF C 13-100', 'NF C 15-400'] },
  { title: 'Langues', items: ['Anglais B1 (TOEIC prévu cette année)'] },
]
