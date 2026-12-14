const graph = document.getElementById('graph');
const drawer = document.getElementById('drawer');
const scrim = document.getElementById('scrim');
const dialogBackdrop = document.getElementById('dialogBackdrop');
const dialogTitle = document.getElementById('dialogTitle');
const dialogText = document.getElementById('dialogText');
const toast = document.getElementById('toast');

/*
 * Das Koordinatensystem ist auf die Referenzaufnahme (1474 × 1024 px)
 * abgestimmt: Ursprung in der Mitte, ungefähr 62,5 px pro Einheit und
 * fünf kleine Rasterabschnitte pro Einheit.
 */
function drawGraph() {
  const rect = graph.getBoundingClientRect();
  const width = Math.max(1, rect.width);
  const height = Math.max(1, rect.height);
  const unit = height / 16.384; // bei 1024 px Höhe exakt 62,5 px
  const minor = unit / 5;
  const ox = width / 2;
  const oy = height / 2;
  const left = Math.floor((0 - ox) / unit) - 1;
  const right = Math.ceil((width - ox) / unit) + 1;
  const top = Math.ceil(oy / unit) + 1;
  const bottom = -Math.ceil((height - oy) / unit) - 1;

  let svg = `
    <defs>
      <pattern id="minorGrid" width="${minor}" height="${minor}" x="${ox}" y="${oy}" patternUnits="userSpaceOnUse">
        <path d="M ${minor} 0 L 0 0 0 ${minor}" fill="none" stroke="#e5e5e9" stroke-width="0.85"/>
      </pattern>
      <pattern id="majorGrid" width="${unit}" height="${unit}" x="${ox}" y="${oy}" patternUnits="userSpaceOnUse">
        <path d="M ${unit} 0 L 0 0 0 ${unit}" fill="none" stroke="#bfc0c6" stroke-width="1.05"/>
      </pattern>
      <clipPath id="plotClip"><rect x="0" y="0" width="${width}" height="${height}"/></clipPath>
    </defs>
    <g clip-path="url(#plotClip)">
      <rect x="0" y="0" width="${width}" height="${height}" fill="#fff"/>
      <rect x="0" y="0" width="${width}" height="${height}" fill="url(#minorGrid)"/>
      <rect x="0" y="0" width="${width}" height="${height}" fill="url(#majorGrid)"/>
      <path d="M 0 ${oy} H ${width}" fill="none" stroke="#242428" stroke-width="1.05"/>
      <path d="M ${ox} ${height} V 1" fill="none" stroke="#242428" stroke-width="1.15"/>
      <path d="M ${ox - 4.7} 5.7 L ${ox} 1 L ${ox + 4.7} 5.7" fill="none" stroke="#111" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/>
  `;

  // Beschriftung der x-Achse; Null steht links unterhalb des Ursprungs.
  for (let x = left; x <= right; x++) {
    if (x === 0) continue;
    const px = ox + x * unit;
    if (px < -15 || px > width + 15) continue;
    svg += `<text x="${px}" y="${oy + 20}" text-anchor="middle" font-family="Arial, sans-serif" font-size="15.5" font-weight="400" fill="#343438">${x}</text>`;
  }

  // Beschriftung der y-Achse.
  for (let y = top; y >= bottom; y--) {
    if (y === 0) continue;
    const py = oy - y * unit;
    if (py < -15 || py > height + 15) continue;
    svg += `<text x="${ox - 9}" y="${py + 5}" text-anchor="end" font-family="Arial, sans-serif" font-size="15.5" font-weight="400" fill="#343438">${y}</text>`;
  }
  svg += `<text x="${ox - 9}" y="${oy + 20}" text-anchor="end" font-family="Arial, sans-serif" font-size="15.5" font-weight="400" fill="#343438">0</text>`;
  svg += '</g>';

  graph.setAttribute('viewBox', `0 0 ${width} ${height}`);
  graph.setAttribute('preserveAspectRatio', 'none');
  graph.innerHTML = svg;
}

function openDrawer() {
  drawer.classList.add('open');
  scrim.classList.add('visible');
  drawer.setAttribute('aria-hidden', 'false');
}
function closeDrawer() {
  drawer.classList.remove('open');
  scrim.classList.remove('visible');
  drawer.setAttribute('aria-hidden', 'true');
}
function showDialog(title, message) {
  dialogTitle.textContent = title;
  dialogText.textContent = message;
  dialogBackdrop.classList.add('visible');
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('visible'), 2200);
}

document.getElementById('openMenu').addEventListener('click', openDrawer);
scrim.addEventListener('click', closeDrawer);
document.getElementById('settingsButton').addEventListener('click', () => showDialog('Einstellungen', 'Die originalgetreuen Darstellungs- und Achseneinstellungen ergänzen wir in einem späteren Schritt.'));
document.getElementById('dialogClose').addEventListener('click', () => dialogBackdrop.classList.remove('visible'));
dialogBackdrop.addEventListener('click', event => {
  if (event.target === dialogBackdrop) dialogBackdrop.classList.remove('visible');
});
document.querySelectorAll('.drawer-item').forEach(button => button.addEventListener('click', () => {
  const messages = {
    clear: ['Alles löschen', 'Die Zeichenfläche ist bereits leer.'],
    open: ['Öffnen', 'Der Datei-Dialog wird in einem späteren Entwicklungsschritt ergänzt.'],
    share: ['Teilen', 'Die Teilen-Funktion ergänzen wir später.'],
    export: ['Bild exportieren', 'Der Bildexport wird später ergänzt.'],
    exam: ['Prüfungsmodus', 'Der eigene Prüfungsmodus wird in einem späteren Schritt umgesetzt.'],
    switch: ['Rechner wechseln', 'Weitere Rechneransichten kommen später hinzu.'],
    settings: ['Einstellungen', 'Hier ergänzen wir später die Einstellungen.'],
    help: ['Hilfe & Feedback', 'Dieser Bereich wird später ergänzt.']
  };
  closeDrawer();
  showDialog(...(messages[button.dataset.action] || ['Hinweis', 'Dieser Bereich folgt später.']));
}));
document.querySelectorAll('.rail-item').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.rail-item').forEach(item => {
    item.classList.remove('active');
    item.removeAttribute('aria-current');
  });
  button.classList.add('active');
  button.setAttribute('aria-current', 'page');
  if (button.dataset.view !== 'Algebra') showToast(`${button.dataset.view} – Oberfläche folgt später`);
}));
document.getElementById('addInput').addEventListener('click', () => document.getElementById('expression').focus());
document.getElementById('expression').addEventListener('keydown', event => {
  if (event.key === 'Enter') showToast('Die Rechenfunktion kommt in einem späteren Schritt.');
});
window.addEventListener('resize', drawGraph);
if ('ResizeObserver' in window) new ResizeObserver(drawGraph).observe(graph);
drawGraph();
