// Short muet (papier seul) pour Traceo, menu du 30/11/2026, script s01 « 18 h, déjà nuit » (rang 1, sans choix de Pierre). Temps en secondes.
// Mécanique : la démo à froid (#18 Cold Open Demo). Accroche retenue après hookscore : « Nuit noire à 18 h : ta carte reste lisible. Regarde. » (50,6).
// Beats : 0 accroche · 3 je règle 40 min, mode nuit (la carte grise passe en carte contrastée) · 6 la boucle sort en 10 s environ · 10 retour à ma porte + lien en bio.
// Identité propre : papier nuit #0F1519, encre gris clair #E8EDF0, accent ambre réverbère #F2C14E, Fira Sans ExtraBold, lit « sonar ».
const TRACEO = 'assets/logos/traceo.png';
window.SPEC = {
  title: 'Nuit noire à 18 h : ta carte reste lisible. Regarde.',
  silent: true, duration: 13,
  media: { carte: { src: 'assets/carte-nuit.mp4', width: 900 } },
  layout: { keys: [[0, 1920]] },
  zoom: { keys: [[0, 1]] },
  actors: [
    { id: 'carte', media: 'carte', offset: 0, from: 3.0, to: 9.95, pre: 0, ar: 1, keys: [[3.0, [90, 300, 760]]] },
  ],
  scenes: [
    { type: 'board', from: 0, to: 2.95, items: [
      { k: 'text', text: '18 H', emph: '18 H', emphAt: 0, size: 64, x: 540, y: 680, at: 0, shown: true },
      { k: 'text', text: 'Nuit noire.', emph: 'noire.', emphAt: 0.3, size: 170, x: 540, y: 860, at: 0, shown: true },
      { k: 'text', text: 'Ta carte reste', size: 104, x: 540, y: 1080, at: 0.8 },
      { k: 'text', text: 'lisible.', emph: 'lisible.', emphAt: 1.6, size: 140, x: 540, y: 1220, at: 1.2 },
      { k: 'text', text: 'Regarde.', size: 80, x: 540, y: 1380, at: 2.0 },
    ] },
    { type: 'board', from: 3.0, to: 5.95, items: [
      { k: 'text', text: 'Je règle 40 minutes.', emph: '40 minutes.', emphAt: 3.5, size: 88, x: 540, y: 1180, at: 3.1 },
      { k: 'text', text: 'Mode nuit.', emph: 'nuit.', emphAt: 4.5, size: 120, x: 540, y: 1310, at: 4.2 },
    ] },
    { type: 'board', from: 6.0, to: 9.95, items: [
      { k: 'text', text: 'La boucle sort', size: 92, x: 540, y: 1170, at: 6.05 },
      { k: 'text', text: 'en 10 secondes environ.', emph: '10 secondes', emphAt: 6.8, size: 74, x: 540, y: 1270, at: 6.4 },
      { k: 'text', text: 'Carte contrastée.', emph: 'contrastée.', emphAt: 8.0, size: 84, x: 540, y: 1375, at: 7.6 },
    ] },
    { type: 'board', from: 10.0, items: [
      { k: 'logo', logo: TRACEO, s: 190, x: 540, y: 660, at: 10.05 },
      { k: 'text', text: 'Retour à ma porte.', emph: 'porte.', emphAt: 10.6, size: 100, x: 540, y: 880, at: 10.15 },
      { k: 'check', s: 100, x: 540, y: 1030, at: 10.7 },
      { k: 'text', text: 'Lien en bio', emph: 'Lien', emphAt: 11.4, size: 96, x: 540, y: 1180, at: 11.1 },
      { k: 'text', text: '18 h, nuit noire : réglé.', size: 60, x: 540, y: 1330, at: 11.6 },
    ] },
  ],
  music: { bed: 'sonar', offset: 2 },
  sfx: { swish: 0, accents: 0, strike: 0, extra: [[0.3, 'thud', -6], [0.8, 'pop', -8], [2.0, 'pop', -8], [3.1, 'pop', -8], [4.3, 'thud', -6], [6.05, 'pop', -7], [8.0, 'pop', -7], [10.1, 'pop', -6], [11.1, 'thud', -5]] },
};
