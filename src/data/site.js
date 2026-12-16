// ===================================================================
//  INFOS GÉNÉRALES DU SITE
//  Pour modifier : change le texte entre les guillemets '…', enregistre,
//  le site se met à jour tout seul.
//  - Un texte entre [crochets] est un contenu provisoire à remplacer.
//  - Pour une info absente, mets null (sans guillemets) : elle sera masquée.
//  - Apostrophe dans un texte : utilise ’ (apostrophe courbe), car
//    l'apostrophe droite ' fermerait le texte trop tôt.
//  - Photo : dépose l'image dans public/images/ puis indique son nom
//    dans photo.src (texte alt = description de l'image, obligatoire).
//  - CV : dépose le PDF dans public/cv/ puis écris
//      cv: 'cv/CV_Manon_Juignet.pdf',
//    et sa taille dans cvSize (ex. '1 Mo').
// ===================================================================

export default {
  name: 'Manon Juignet',

  // Une ligne sous le nom
  role: 'BUT GEII à l’IUT de Rennes · alternante chez Enedis',

  // Accroche : 1 à 2 phrases sur ce que tu cherches et pour quand
  tagline: 'Recherche école d’ingénieur et alternance pour 2027',

  // Disponibilité affichée sur l'accueil (null pour la masquer)
  availability: null,

  // « En bref » : petites cartes sous l'accroche (ajoute ou retire des lignes)
  // Chaque carte peut mener quelque part :
  //   to: '/parcours' ou '/parcours#alternance'  → page ou ancre du site
  //   action: 'contact'                          → ouvre la fenêtre « Me contacter »
  //   cta: 'Mon parcours'                        → texte du lien en bas de la carte
  // Sans to ni action, la carte reste simple, sans lien.
  highlights: [
    { label: 'Formation', value: 'BUT Génie Électrique et Informatique Industrielle, parcours Électricité et maîtrise de l’énergie (EME), IUT de Rennes', to: '/parcours', cta: 'Mon parcours' },
    { label: 'Alternance', value: 'Enedis', to: '/parcours#alternance', cta: 'Mes missions' },
    { label: 'Recherche', value: 'Alternance et école d’ingénieurs dès septembre 2027', action: 'contact', cta: 'Me contacter' },
    { label: 'Domaines', value: 'Réseaux électriques, électrotechnique, énergie', to: '/competences', cta: 'Mes compétences' },
  ],

  // Phrases d'introduction des pages (null pour les masquer)
  projectsIntro: 'Les projets que j’ai réalisés à l’IUT de Rennes, du prototype électronique au schéma électrique.',
  parcoursIntro: 'Mon BUT GEII à l’IUT de Rennes, en alternance chez Enedis.',

  email: 'manon.juignet@icloud.com',
  linkedin: 'https://www.linkedin.com/in/manon-juignet-/',
  // GitHub : à remplir plus tard (ex. 'https://github.com/…'). Tant que la
  // valeur est null, aucun lien GitHub n’est affiché.
  github: null,

  photo: { src: 'images/manon-juignet.webp', alt: 'Portrait de Manon Juignet', w: 800, h: 800 },
  cv: 'cv/CV_Manon_Juignet.pdf',
  // Taille du PDF, affichée à côté des liens vers le CV (à mettre à jour
  // si le fichier change)
  cvSize: '90 Ko',
}
