// Short muet (papier seul) pour Traceo, menu du 13/12/2026, script s01 « Dimanche 10 h, démo » (rang 1, sans choix de Pierre). Temps en secondes.
// Mécanique : Cold Open Demo (#18). Accroche du menu gardée après hookscore : « Dimanche 10 h, tu règles 12 km. Regarde ta boucle sortir. » (50,6 ; 5 variantes testées).
// Beats : 0 accroche · 3 Traceo compare plusieurs itinéraires · 6 il garde celui qui a le plus de rues nouvelles · 10 retour à ta porte + lien en bio.
// Identité propre : papier lin rosé #F4E8E4, encre aubergine #2A1A2E, accent cerise #B3263E, TeX Gyre Termes 700, lit « lofi-nuit » (nouveau, rendu avec music.mjs).
const TRACEO = 'assets/logos/traceo.png';
window.SPEC = {
  title: 'Dimanche 10 h, tu règles 12 km. Regarde ta boucle sortir.',
  silent: true, duration: 13,
  media: { carte: { src: 'assets/carte-demo.mp4', width: 900 } },
  layout: { keys: [[0, 1920]] },
  zoom: { keys: [[0, 1]] },
  actors: [
    { id: 'carte', media: 'carte', offset: 0, from: 3.0, to: 9.95, pre: 0, ar: 1, keys: [[3.0, [90, 300, 760]]] },
  ],
  scenes: [
    { type: 'board', from: 0, to: 2.95, items: [
      { k: 'text', text: 'Dimanche 10 h,', emph: 'Dimanche', emphAt: 0, size: 110, x: 540, y: 780, at: 0, shown: true },
      { k: 'text', text: 'tu règles 12 km.', emph: '12 km.', emphAt: 0.5, size: 104, x: 540, y: 915, at: 0.3 },
      { k: 'text', text: 'Regarde ta boucle', size: 84, x: 540, y: 1140, at: 1.3 },
      { k: 'text', text: 'sortir.', size: 84, x: 540, y: 1240, at: 1.5 },
    ] },
    { type: 'board', from: 3.0, to: 5.95, items: [
      { k: 'text', text: 'Traceo compare', emph: 'compare', emphAt: 3.4, size: 88, x: 540, y: 1190, at: 3.2 },
      { k: 'text', text: 'plusieurs itinéraires.', size: 76, x: 540, y: 1305, at: 3.6 },
    ] },
    { type: 'board', from: 6.0, to: 9.95, items: [
      { k: 'text', text: 'Il garde celui qui a', size: 76, x: 540, y: 1190, at: 6.05 },
      { k: 'text', text: 'le plus de rues nouvelles.', emph: 'nouvelles.', emphAt: 6.6, size: 76, x: 540, y: 1295, at: 6.3 },
    ] },
    { type: 'board', from: 10.0, items: [
      { k: 'logo', logo: TRACEO, s: 190, x: 540, y: 660, at: 10.05 },
      { k: 'text', text: 'Retour', size: 110, x: 540, y: 875, at: 10.15 },
      { k: 'text', text: 'à ta porte.', emph: 'porte.', emphAt: 10.7, size: 100, x: 540, y: 1000, at: 10.4 },
      { k: 'check', s: 100, x: 540, y: 1140, at: 10.8 },
      { k: 'text', text: 'Lien en bio', emph: 'Lien', emphAt: 11.4, size: 104, x: 540, y: 1290, at: 11.1 },
      { k: 'text', text: 'Ta sortie du dimanche.', size: 56, x: 540, y: 1430, at: 11.6 },
    ] },
  ],
  music: { bed: 'lofi-nuit', offset: 2 },
  sfx: { swish: 0, accents: 0, strike: 0, extra: [[0.05, 'thud', -5], [0.3, 'pop', -8], [1.3, 'pop', -8], [3.2, 'pop', -8], [3.6, 'pop', -9], [6.05, 'ding', -8], [8.0, 'pop', -9], [10.1, 'pop', -6], [11.1, 'thud', -5]] },
};
