// ===================================================================
//  COMPÉTENCES DU BUT GEII (page « Compétences »)
//
//  Une compétence = un bloc { … } avec :
//  - id    : ancre de la section dans l'adresse (#/competences#concevoir),
//            en minuscules, sans accents. Les projets y renvoient avec
//            skills: [{ name: 'Concevoir', … }] (le nom suffit).
//  - code, name, title : affichés en tête de section
//  - levels : un bloc par niveau (BUT 1 · novice, BUT 2 · intermédiaire…)
//    - items : une carte par « Je suis capable de… »
//      - claim  : la phrase, en titre de la carte
//      - proof  : la preuve, en lien :
//                 { project: 'slug-du-projet' } → fiche du projet
//                 { label: 'Alternance chez Enedis' } → bloc Alternance
//                 Plusieurs preuves : une liste [{ … }, { … }]
//      - text   : le texte de la carte
//      - images : chemins d'images (public/…), ou [] : aucune image n’est
//                 alors affichée. Exemple :
//                 images: ['images/alternance/cellule-hta.webp']
//
//  Astuce apostrophe : utilise ’ (apostrophe courbe) dans les textes.
// ===================================================================

const ENEDIS = { label: 'Alternance chez Enedis' }

export default [
  {
    id: 'concevoir',
    code: 'C1',
    name: 'Concevoir',
    title: 'Concevoir la partie GEII d’un système industriel',
    levels: [
      {
        level: 'BUT 1 · novice',
        items: [
          {
            claim: 'Je suis capable de produire l’analyse fonctionnelle d’un système simple.',
            proof: { project: 'borne-de-recharge' },
            text: 'Analyse du système pour comprendre le rôle de chaque sous-ensemble, en distinguant la partie commande (courants faibles) et la partie puissance (courants forts), avec les entrées, sorties, liaisons et fonctions.',
            images: ['images/projets/borne-de-recharge/schema-fonctionnel.webp'],
          },
          {
            claim: 'Je suis capable de réaliser un prototype pour des solutions techniques matérielles et logicielles.',
            proof: { project: 'console-retrogaming' },
            text: 'Un prototype complet, de la carte électronique à la programmation de trois jeux : analyse du cahier des charges, conception de la carte en CAO, vérification et assemblage, puis programmation. Le prototype répond au cahier des charges.',
            images: [
              'images/projets/console-retrogaming/face-avant-de-la-carte.webp',
              'images/projets/console-retrogaming/schema-structurel-1-2.webp',
            ],
          },
          {
            claim: 'Je suis capable de rédiger un dossier de fabrication à partir d’un dossier de conception.',
            proof: { project: 'variateur-de-lumiere' },
            text: 'À partir d’un schéma partiel et d’une version à améliorer selon un cahier des charges, un dossier exploitable par un fabricant ou un autre technicien : schéma structurel commenté, LED témoin, dimensions et densité de la carte, nomenclature, typon, implantation, perçage et routage.',
            images: ['images/projets/variateur-de-lumiere/la-face-du-dessus-du-prototype-avec-les-composants.webp'],
          },
        ],
      },
      {
        level: 'BUT 2 · intermédiaire',
        items: [
          {
            claim: 'Je suis capable de proposer des solutions techniques liées à l’analyse fonctionnelle.',
            proof: { project: 'trottinette-electrique' },
            text: 'Analyse fonctionnelle de l’existant, puis choix d’un axe d’amélioration : rendre la vitesse variable, avec un variateur à un quadrant pour respecter les contraintes de temps et de coût. Sur la chaîne d’information et d’énergie, l’existant est en blanc et les améliorations en rouge.',
            images: ['images/projets/trottinette-electrique/chaine-d-information-et-d-energie-avec-les-amelior.webp'],
          },
          {
            claim: 'Je suis capable de dérisquer les solutions techniques retenues.',
            proof: { project: 'nf-c-15-100' },
            text: 'Prise en compte des risques, des contraintes et de la norme, par exemple dans le choix des disjoncteurs selon leur calibre et leur courbe, pour garantir la sécurité et le bon fonctionnement de l’installation.',
            images: ['images/projets/nf-c-15-100/tableau-de-repartition.webp'],
          },
        ],
      },
    ],
  },
  {
    id: 'verifier',
    code: 'C2',
    name: 'Vérifier',
    title: 'Vérifier la partie GEII d’un système industriel',
    levels: [
      {
        level: 'BUT 1 · novice',
        items: [
          {
            claim: 'Je suis capable d’appliquer une procédure d’essai.',
            proof: [{ project: 'variateur-de-lumiere' }, { project: 'console-retrogaming' }],
            text: 'Après l’impression des cartes, test de continuité des pistes au multimètre pour repérer les coupures. Pour la console, une seconde phase analyse les signaux de la partie programmation : une tension nulle vaut 0, une tension maximale vaut 1.',
            images: [],
          },
          {
            claim: 'Je suis capable d’identifier un dysfonctionnement.',
            proof: { project: 'console-retrogaming' },
            text: 'Des pistes sectionnées, invisibles à l’œil nu, ont été localisées au multimètre en mode continuité, par l’absence de bip. Chaque piste réparée est retestée.',
            images: [],
          },
          {
            claim: 'Je suis capable de décrire les effets d’un dysfonctionnement.',
            proof: { project: 'console-retrogaming' },
            text: 'Une piste endommagée bloque les signaux : la console peut ne pas démarrer, ou certains boutons ne répondent plus. La réparation, par un fil étamé soudé, a rétabli la carte.',
            images: ['images/projets/console-retrogaming/reparations-de-la-carte-entourees-en-rouge.webp'],
          },
        ],
      },
      {
        level: 'BUT 2 · intermédiaire',
        items: [
          {
            claim: 'Je suis capable d’identifier les tests et mesures à mettre en place pour valider le fonctionnement d’un système.',
            proof: ENEDIS,
            text: 'Je vérifie les protections de clients qui produisent ou consomment de l’électricité en HTA (20 kV). Le disjoncteur et ses dispositifs sont logés dans des cellules. La procédure d’essai s’adapte à chaque client, aux points de test (qui varient selon le fabricant) et au matériel, comme la valise d’injection, tout en respectant un cahier des charges dimensionné selon le réseau, la puissance et le type de client.',
            images: [],
          },
          {
            claim: 'Je suis capable de certifier le fonctionnement d’un nouvel équipement industriel.',
            proof: ENEDIS,
            text: 'La vérification suit un protocole et une liste de tests, exécutés en entier, pour contrôler chaque critère de la chaîne de protection. Les résultats sont consignés dans une fiche de synthèse, dont les valeurs changent d’un client à l’autre.',
            images: [],
          },
        ],
      },
    ],
  },
  {
    id: 'maintenir',
    code: 'C3',
    name: 'Maintenir',
    title: 'Maintenir la partie GEII d’un système industriel',
    levels: [
      {
        level: 'BUT 2 · intermédiaire',
        items: [
          {
            claim: 'Je suis capable d’exécuter l’entretien et le contrôle d’un système en respectant une procédure.',
            proof: ENEDIS,
            text: 'Maintenance des cellules de protection de clients en 20 kV : contrôles périodiques, réglage des seuils de déclenchement, et parfois modification de la configuration de l’automate qui pilote le disjoncteur.',
            images: [],
          },
          {
            claim: 'Je suis capable d’exécuter une opération de maintenance.',
            proof: ENEDIS,
            text: 'Interventions sur la chaîne de comptage des clients de plus de 36 kVA : vérification des mesures, relève des données, remplacement de la pile du compteur et contrôle du boîtier IP, avec un rapport à la fin de chaque intervention.',
            images: [],
          },
          {
            claim: 'Je suis capable de diagnostiquer un dysfonctionnement dans un système.',
            proof: ENEDIS,
            text: 'Dépannages et recherches de pertes non techniques dans des armoires de comptage. Les causes varient, par exemple un fusible défectueux ou un boîtier IP mal couvert par le réseau. La démarche : localiser la panne, formuler des hypothèses, puis les tester.',
            images: [],
          },
          {
            claim: 'Je suis capable d’identifier la cause racine d’un dysfonctionnement.',
            proof: ENEDIS,
            text: 'Lors d’une recherche de pertes, le diagramme de Fresnel, observé au vérificateur de branchements, a montré deux fils de mesure de courant inversés : la consommation mesurée était environ deux tiers plus basse que la réalité.',
            images: [],
          },
        ],
      },
    ],
  },
  {
    id: 'installer',
    code: 'C4',
    name: 'Installer',
    title: 'Installer la partie GEII d’un système industriel',
    levels: [
      {
        level: 'BUT 2 · intermédiaire',
        items: [
          {
            claim: 'Je suis capable d’appliquer la procédure d’installation d’un système.',
            proof: ENEDIS,
            text: 'Mises en service d’armoires de comptage, avec installation du compteur et du boîtier IP, et identification des éléments de la chaîne de comptage et de leurs fonctions. Une analyse des risques guide le choix des EPI et des outils, notamment pour l’insertion des fusibles. Le travail se fait en binôme, avec une répartition des tâches adaptée à l’environnement.',
            images: [],
          },
          {
            claim: 'Je suis capable d’exécuter la mise en service d’un système en respectant la procédure.',
            proof: ENEDIS,
            text: 'Participation à des mises en service de protections HTA chez des clients en 20 kV. Sur site : identification des constituants, évaluation des risques par un TOP (temps d’observation préalable) et des VAT (vérifications d’absence de tension), choix des gants selon le niveau de tension et des outils selon l’usage. Des mesures vérifient la conformité du compteur ou des disjoncteurs HTA par rapport au cahier des charges. En fin de mise en service, un rapport et une fiche de synthèse sont remis.',
            images: [],
          },
        ],
      },
    ],
  },
]
