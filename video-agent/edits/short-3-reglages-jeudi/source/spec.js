// Short muet (papier seul) pour Traceo, menu du 10/12/2026, script s01 « 3 réglages du jeudi » (rang 1, sans choix de Pierre). Temps en secondes.
// Mécanique : Numbered With A Favourite (#11). Accroche gardée après hookscore : « 3 réglages pour ta boucle du jeudi. Le 3e, ta montre l'attend. » (47,8 ; 5 variantes testées, celle du menu reste la meilleure).
// Beats : 0 accroche · 3 réglage 1 distance ou durée · 6 réglages 2 mode nuit et 3 export Strava, Garmin ou GPX · 10 le 3e, ta montre l'attendait + lien en bio.
// Identité propre : papier sable #F1E9DC, encre brun nuit #2A2320, accent orange brûlé #D9622B, Gillius ADF 700, lit « piano-feutre ».
const TRACEO = 'assets/logos/traceo.png';
window.SPEC = {
  title: '3 réglages pour ta boucle du jeudi. Le 3e, ta montre l\'attend.',
  silent: true, duration: 13,
  media: { carte: { src: 'assets/carte-reglages.mp4', width: 900 } },
  layout: { keys: [[0, 1920]] },
  zoom: { keys: [[0, 1]] },
  actors: [
    { id: 'carte', media: 'carte', offset: 0, from: 3.0, to: 9.95, pre: 0, ar: 1, keys: [[3.0, [90, 300, 760]]] },
  ],
  scenes: [
    { type: 'board', from: 0, to: 2.95, items: [
      { k: 'text', text: '3 réglages', emph: '3', emphAt: 0, size: 160, x: 540, y: 760, at: 0, shown: true },
      { k: 'text', text: 'pour ta boucle', size: 104, x: 540, y: 950, at: 0, shown: true },
      { k: 'text', text: 'du jeudi.', emph: 'jeudi.', emphAt: 0.5, size: 104, x: 540, y: 1070, at: 0.3 },
      { k: 'text', text: 'Le 3e, ta montre l\'attend.', size: 74, x: 540, y: 1290, at: 1.4 },
    ] },
    { type: 'board', from: 3.0, to: 5.95, items: [
      { k: 'text', text: '1. Distance ou durée.', emph: '1.', emphAt: 3.3, size: 88, x: 540, y: 1190, at: 3.2 },
      { k: 'text', text: '2 à 42 km, ou 10 min à 4 h.', size: 62, x: 540, y: 1310, at: 3.8 },
    ] },
    { type: 'board', from: 6.0, to: 9.95, items: [
      { k: 'text', text: '2. Mode nuit.', emph: '2.', emphAt: 6.2, size: 88, x: 540, y: 1180, at: 6.05 },
      { k: 'text', text: '3. Export Strava,', emph: '3.', emphAt: 8.2, size: 76, x: 540, y: 1295, at: 8.0 },
      { k: 'text', text: 'Garmin ou GPX.', size: 76, x: 540, y: 1385, at: 8.2 },
    ] },
    { type: 'board', from: 10.0, items: [
      { k: 'logo', logo: TRACEO, s: 190, x: 540, y: 660, at: 10.05 },
      { k: 'text', text: 'Le 3e,', size: 100, x: 540, y: 870, at: 10.15 },
      { k: 'text', text: 'ta montre l\'attendait.', emph: 'montre', emphAt: 10.7, size: 84, x: 540, y: 985, at: 10.4 },
      { k: 'check', s: 100, x: 540, y: 1120, at: 10.8 },
      { k: 'text', text: 'Lien en bio', emph: 'Lien', emphAt: 11.4, size: 104, x: 540, y: 1270, at: 11.1 },
      { k: 'text', text: 'Ta boucle neuve, prête pour jeudi.', size: 56, x: 540, y: 1410, at: 11.6 },
    ] },
  ],
  music: { bed: 'piano-feutre', offset: 2 },
  sfx: { swish: 0, accents: 0, strike: 0, extra: [[0.05, 'thud', -5], [0.3, 'pop', -8], [1.4, 'pop', -8], [3.2, 'pop', -8], [4.9, 'ding', -9], [6.05, 'pop', -7], [6.4, 'ding', -9], [8.0, 'pop', -7], [8.7, 'ding', -9], [10.1, 'pop', -6], [11.1, 'thud', -5]] },
};
