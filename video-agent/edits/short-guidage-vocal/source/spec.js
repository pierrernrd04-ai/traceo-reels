// Short muet (papier seul) pour Traceo, menu du 09/12/2026, script s01 « Mercredi 19 h, guidage vocal » (rang 1, sans choix de Pierre). Temps en secondes.
// Mécanique : Cold Open Demo (#18). Accroche gardée après hookscore : « Mercredi 19 h, ton guidage vocal parle. Règle 8 km, écoute. » (50,6 ; 5 variantes testées, celle du menu reste la meilleure).
// Beats : 0 accroche · 3 je règle 8 km, la boucle se trace · 6 la boucle sort en 10 s environ, le guidage vocal te guide · 10 tu cours, le téléphone guide + lien en bio.
// Identité propre : papier violet nuit #1B1830, encre lavande pâle #EFEAF7, accent lilas #B69CFF, TeX Gyre Heros 700, lit « jazz-feutre ».
const TRACEO = 'assets/logos/traceo.png';
window.SPEC = {
  title: 'Mercredi 19 h, ton guidage vocal parle. Règle 8 km, écoute.',
  silent: true, duration: 13,
  media: { carte: { src: 'assets/carte-voix.mp4', width: 900 } },
  layout: { keys: [[0, 1920]] },
  zoom: { keys: [[0, 1]] },
  actors: [
    { id: 'carte', media: 'carte', offset: 0, from: 3.0, to: 9.95, pre: 0, ar: 1, keys: [[3.0, [90, 300, 760]]] },
  ],
  scenes: [
    { type: 'board', from: 0, to: 2.95, items: [
      { k: 'text', text: 'Mercredi 19 h.', emph: '19 h.', emphAt: 0, size: 150, x: 540, y: 760, at: 0, shown: true },
      { k: 'text', text: 'Ton guidage vocal', emph: 'vocal', emphAt: 0.4, size: 104, x: 540, y: 960, at: 0, shown: true },
      { k: 'text', text: 'parle.', size: 104, x: 540, y: 1080, at: 0.4 },
      { k: 'text', text: 'Règle 8 km, écoute.', size: 78, x: 540, y: 1290, at: 1.4 },
    ] },
    { type: 'board', from: 3.0, to: 5.95, items: [
      { k: 'text', text: 'Règle 8 km.', emph: '8 km.', emphAt: 4.1, size: 100, x: 540, y: 1200, at: 3.9 },
      { k: 'text', text: 'Au choix : 2 à 42 km.', size: 60, x: 540, y: 1320, at: 4.5 },
    ] },
    { type: 'board', from: 6.0, to: 9.95, items: [
      { k: 'text', text: 'Ta boucle sort', size: 96, x: 540, y: 1170, at: 6.05 },
      { k: 'text', text: 'en 10 secondes environ.', emph: '10 secondes', emphAt: 6.6, size: 70, x: 540, y: 1270, at: 6.3 },
      { k: 'text', text: 'La voix te guide.', emph: 'voix', emphAt: 7.7, size: 76, x: 540, y: 1375, at: 7.4 },
    ] },
    { type: 'board', from: 10.0, items: [
      { k: 'logo', logo: TRACEO, s: 190, x: 540, y: 660, at: 10.05 },
      { k: 'text', text: 'Tu cours,', size: 94, x: 540, y: 870, at: 10.15 },
      { k: 'text', text: 'le téléphone guide.', emph: 'guide.', emphAt: 10.7, size: 88, x: 540, y: 985, at: 10.4 },
      { k: 'check', s: 100, x: 540, y: 1120, at: 10.8 },
      { k: 'text', text: 'Lien en bio', emph: 'Lien', emphAt: 11.4, size: 104, x: 540, y: 1270, at: 11.1 },
      { k: 'text', text: 'Plus besoin de regarder l\'écran.', size: 56, x: 540, y: 1410, at: 11.6 },
    ] },
  ],
  music: { bed: 'jazz-feutre', offset: 2 },
  sfx: { swish: 0, accents: 0, strike: 0, extra: [[0.05, 'thud', -5], [0.4, 'pop', -8], [1.4, 'pop', -8], [3.9, 'pop', -8], [6.05, 'pop', -7], [6.5, 'ding', -9], [8.1, 'ding', -9], [10.1, 'pop', -6], [11.1, 'thud', -5]] },
};
