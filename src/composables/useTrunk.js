// Position du « fil rouge » (CircuitTrunk), partagée par les composants
// qui s'y branchent. Calculée en JS au redimensionnement, à partir du bord
// réel du contenu (.container-site), puis publiée en variables CSS :
//   --trunk-x : abscisse du fil (px, depuis le bord gauche de la page)
//   --gap     : distance entre le fil et le bord du contenu (px)
// Sous 380 px de large, le fil est masqué (html[data-trunk="off"]).
import { reactive } from 'vue'

export const trunk = reactive({ x: 0, gap: 0, on: true })

const OFFSET = 52 // écart visé entre le fil et le contenu sur grand écran

export function measureTrunk() {
  const ref = document.querySelector('.container-site')
  if (!ref) return
  const r = ref.getBoundingClientRect()
  const contentLeft = r.left + parseFloat(getComputedStyle(ref).paddingLeft)
  const w = document.documentElement.clientWidth
  const minEdge = w < 640 ? 6 : 12
  trunk.x = Math.round(Math.max(minEdge, contentLeft - OFFSET))
  trunk.gap = Math.round(contentLeft - trunk.x)
  trunk.on = w >= 380
  const root = document.documentElement
  root.style.setProperty('--trunk-x', `${trunk.x}px`)
  root.style.setProperty('--gap', `${trunk.gap}px`)
  root.dataset.trunk = trunk.on ? 'on' : 'off'
}
