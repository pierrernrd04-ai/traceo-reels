// Short muet (papier seul) pour Traceo, menu du 01/12/2026, script s01 « Stop au même tour » (rang 1, sans choix de Pierre). Temps en secondes.
// Mécanique : l'ordre négatif (#2 Negative Command). Accroche retenue après hookscore : « Stop au même tour tout l'hiver. Règle 30 minutes, regarde. » (80,2).
// Beats : 0 accroche · 3 le même tour, tampon STOP, je règle 30 min · 6 la boucle sort en 10 s environ, rues jamais courues · 10 retour à ta porte + lien en bio (boucle : « même tour »).
// Identité propre : papier vert nuit #13201B, encre #EAF2EC, accent rouge stop #E5484D, Anton, lit « thriller ».
const TRACEO = 'assets/logos/traceo.png';
window.SPEC = {
  title: 'Stop au même tour tout l\'hiver. Règle 30 minutes, regarde.',
  silent: true, duration: 13,
  media: { carte: { src: 'assets/carte-stop.mp4', width: 900 } },
  layout: { keys: [[0, 1920]] },
  zoom: { keys: [[0, 1]] },
  actors: [
    { id: 'carte', media: 'carte', offset: 0, from: 3.0, to: 9.95, pre: 0, ar: 1, keys: [[3.0, [90, 300, 760]]] },
  ],
  scenes: [
    { type: 'board', from: 0, to: 2.95, items: [
      { k: 'text', text: 'STOP', emph: 'STOP', emphAt: 0, size: 280, x: 540, y: 760, at: 0, shown: true },
      { k: 'text', text: 'au même tour', size: 120, x: 540, y: 990, at: 0, shown: true },
      { k: 'text', text: 'tout l\'hiver.', emph: 'l\'hiver.', emphAt: 0.9, size: 120, x: 540, y: 1140, at: 0.5 },
      { k: 'text', text: 'Règle 30 minutes, regarde.', size: 74, x: 540, y: 1320, at: 1.4 },
    ] },
    { type: 'board', from: 3.0, to: 5.95, items: [
      { k: 'text', text: 'Ton tour habituel ?', size: 84, x: 540, y: 1170, at: 3.05 },
      { k: 'text', text: 'Règle 30 minutes.', emph: '30 minutes.', emphAt: 4.7, size: 100, x: 540, y: 1290, at: 4.6 },
      { k: 'text', text: 'Au choix : 10 min à 4 h.', size: 56, x: 540, y: 1390, at: 5.0 },
    ] },
    { type: 'board', from: 6.0, to: 9.95, items: [
      { k: 'text', text: 'Ta boucle sort', size: 92, x: 540, y: 1170, at: 6.05 },
      { k: 'text', text: 'en 10 secondes environ,', emph: '10 secondes', emphAt: 6.6, size: 72, x: 540, y: 1270, at: 6.3 },
      { k: 'text', text: 'par des rues jamais courues.', emph: 'jamais', emphAt: 7.9, size: 68, x: 540, y: 1365, at: 7.5 },
    ] },
    { type: 'board', from: 10.0, items: [
      { k: 'logo', logo: TRACEO, s: 190, x: 540, y: 660, at: 10.05 },
      { k: 'text', text: 'Retour à ta porte.', emph: 'porte.', emphAt: 10.6, size: 104, x: 540, y: 880, at: 10.15 },
      { k: 'check', s: 100, x: 540, y: 1030, at: 10.7 },
      { k: 'text', text: 'Lien en bio', emph: 'Lien', emphAt: 11.4, size: 100, x: 540, y: 1180, at: 11.1 },
      { k: 'text', text: 'Plus jamais le même tour.', size: 62, x: 540, y: 1330, at: 11.6 },
    ] },
  ],
  music: { bed: 'thriller', offset: 2 },
  sfx: { swish: 0, accents: 0, strike: 0, extra: [[0.05, 'thud', -5], [0.5, 'pop', -8], [1.4, 'pop', -8], [3.9, 'thud', -5], [4.6, 'pop', -8], [6.05, 'pop', -7], [7.5, 'pop', -7], [10.1, 'pop', -6], [11.1, 'thud', -5]] },
};
