// Point d'entrée unique du contenu pour les composants.
// Manon : tu n'as pas besoin de toucher ce fichier, modifie plutôt src/data/.
import { frDeep } from './utils/typo'
import siteData from './data/site'
import projectsData from './data/projects'
import * as parcoursData from './data/parcours'
import competencesData from './data/competences'

export const site = frDeep(siteData)
export const projects = frDeep(projectsData)
export const timeline = frDeep(parcoursData.timeline ?? [])
export const jobs = frDeep(parcoursData.jobs ?? [])
export const alternance = frDeep(parcoursData.alternance ?? null)
export const competences = frDeep(competencesData ?? [])
export const tools = frDeep(parcoursData.tools ?? [])

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.featured - b.featured)

export function findProject(slug) {
  return projects.find((p) => p.slug === slug)
}

export function neighbours(slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  return {
    previous: i > 0 ? projects[i - 1] : null,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : null,
  }
}

/** Compétence par son nom (« Concevoir ») ou son id (« concevoir »). */
export function findCompetence(nameOrId) {
  const k = String(nameOrId).toLowerCase()
  return competences.find((c) => c.id === k || c.name.toLowerCase() === k)
}

/**
 * Image (avec légende, kind, w, h) : soit un objet déjà complet
 * { src, caption, alt, kind, w, h }, rendu tel quel ; soit un chemin,
 * cherché dans les galeries des projets.
 */
export function findImage(src) {
  if (src && typeof src === 'object') return src
  for (const p of projects) {
    const img = (p.gallery ?? []).find((g) => g.src === src)
    if (img) return img
    if (p.image?.src === src) return p.image
  }
  return { src, alt: '', kind: 'photo' }
}
