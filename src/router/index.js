import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import { site, findProject } from '../content'
import { prefersReducedMotion } from '../composables/useReducedMotion'

const routes = [
  { path: '/', name: 'home', component: Home, meta: { title: null } },
  {
    path: '/projets',
    name: 'projects',
    component: () => import('../pages/Projects.vue'),
    meta: { title: 'Projets' },
  },
  {
    path: '/projets/:slug',
    name: 'project',
    component: () => import('../pages/ProjectDetail.vue'),
    meta: { title: 'Projet' },
  },
  {
    path: '/parcours',
    name: 'parcours',
    component: () => import('../pages/Parcours.vue'),
    meta: { title: 'Parcours' },
  },
  {
    path: '/competences',
    name: 'competences',
    component: () => import('../pages/Competences.vue'),
    meta: { title: 'Compétences' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../pages/NotFound.vue'),
    meta: { title: 'Page introuvable' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    const behavior = prefersReducedMotion() ? 'auto' : 'instant'
    // Ancre (#/competences#concevoir) : la page est chargée à la demande,
    // on attend qu'elle soit affichée avant de faire défiler.
    if (to.hash) {
      return new Promise((resolve) => {
        const tryScroll = (n) => {
          if (document.querySelector(to.hash)) return resolve({ el: to.hash, top: 80, behavior })
          if (n > 0) return setTimeout(() => tryScroll(n - 1), 50)
          resolve({ top: 0, behavior })
        }
        tryScroll(20)
      })
    }
    return { top: 0, behavior }
  },
})

// Nouvelle page : on remonte en haut avant la transition (sauf retour
// arrière / avant du navigateur, où scrollBehavior restaure la position,
// et sauf ancre #…)
let fromHistory = false
if (typeof window !== 'undefined') window.addEventListener('popstate', () => (fromHistory = true))
router.beforeEach((to, from) => {
  if (!fromHistory && !to.hash && to.path !== from.path) window.scrollTo({ top: 0, behavior: 'instant' })
  fromHistory = false
})

// Titre de l'onglet
router.afterEach((to) => {
  let title = to.meta.title
  if (to.name === 'project') title = findProject(to.params.slug)?.title ?? 'Projet introuvable'
  document.title = title ? `${title} · ${site.name}` : `${site.name} · Portfolio`
})

export default router
