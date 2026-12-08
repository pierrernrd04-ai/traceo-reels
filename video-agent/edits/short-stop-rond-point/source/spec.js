// Short muet (papier seul) pour Traceo, menu du 08/12/2026, script s01 « Stop au même rond-point » (rang 1, sans choix de Pierre). Temps en secondes.
// Mécanique : l'ordre négatif (#2 Negative Command). Accroche retenue après hookscore : « Stop au demi-tour au même rond-point. Règle 7 km, regarde. » (80,2 ; 5 variantes testées ; celle du menu notait 78,9).
// Beats : 0 accroche · 3 le demi-tour au rond-point, tampon STOP, je règle 7 km · 6 la boucle sort en 10 s environ, rues jamais courues · 10 retour à ta porte + lien en bio.
// Identité propre : papier asphalte #22272C, encre blanc marquage #F4F2EC, accent jaune signalisation #F2B705, Liberation Sans Narrow 700, lit « trip-hop ».
const TRACEO = 'assets/logos/traceo.png';
window.SPEC = {
  title: 'Stop au demi-tour au même rond-point. Règle 7 km, regarde.',
  silent: true, duration: 13,
  media: { carte: { src: 'assets/carte-rond-point.mp4', width: 900 } },
  layout: { keys: [[0, 1920]] },
  zoom: { keys: [[0, 1]] },
  actors: [
    { id: 'carte', media: 'carte', offset: 0, from: 3.0, to: 9.95, pre: 0, ar: 1, keys: [[3.0, [90, 300, 760]]] },
  ],
  scenes: [
    { type: 'board', from: 0, to: 2.95, items: [
      { k: 'text', text: 'STOP', emph: 'STOP', emphAt: 0, size: 250, x: 540, y: 740, at: 0, shown: true },
      { k: 'text', text: 'au demi-tour', emph: 'demi-tour', emphAt: 0.3, size: 110, x: 540, y: 970, at: 0, shown: true },
      { k: 'text', text: 'au même rond-point.', size: 84, x: 540, y: 1100, at: 0.5 },
      { k: 'text', text: 'Règle 7 km, regarde.', size: 76, x: 540, y: 1290, at: 1.4 },
    ] },
    { type: 'board', from: 3.0, to: 5.95, items: [
      { k: 'text', text: 'Encore le même rond-point ?', size: 70, x: 540, y: 1170, at: 3.05 },
      { k: 'text', text: 'Règle 7 km.', emph: '7 km.', emphAt: 4.7, size: 96, x: 540, y: 1290, at: 4.6 },
      { k: 'text', text: 'Au choix : 2 à 42 km.', size: 58, x: 540, y: 1390, at: 5.0 },
    ] },
    { type: 'board', from: 6.0, to: 9.95, items: [
      { k: 'text', text: 'Ta boucle sort', size: 96, x: 540, y: 1170, at: 6.05 },
      { k: 'text', text: 'en 10 secondes environ,', emph: '10 secondes', emphAt: 6.6, size: 70, x: 540, y: 1270, at: 6.3 },
      { k: 'text', text: 'par des rues jamais courues.', emph: 'jamais', emphAt: 7.9, size: 62, x: 540, y: 1365, at: 7.5 },
    ] },
    { type: 'board', from: 10.0, items: [
      { k: 'logo', logo: TRACEO, s: 190, x: 540, y: 660, at: 10.05 },
      { k: 'text', text: 'Retour à ta porte.', emph: 'porte.', emphAt: 10.6, size: 94, x: 540, y: 880, at: 10.15 },
      { k: 'check', s: 100, x: 540, y: 1030, at: 10.7 },
      { k: 'text', text: 'Lien en bio', emph: 'Lien', emphAt: 11.4, size: 104, x: 540, y: 1180, at: 11.1 },
      { k: 'text', text: 'Le rond-point peut attendre.', size: 58, x: 540, y: 1330, at: 11.6 },
    ] },
  ],
  music: { bed: 'trip-hop', offset: 4 },
  sfx: { swish: 0, accents: 0, strike: 0, extra: [[0.05, 'thud', -5], [0.5, 'pop', -8], [1.4, 'pop', -8], [3.9, 'thud', -5], [4.6, 'pop', -8], [6.05, 'pop', -7], [7.5, 'pop', -7], [10.1, 'pop', -6], [11.1, 'thud', -5]] },
};
