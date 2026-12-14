const graph = document.getElementById('graph');
const drawer = document.getElementById('drawer');
const scrim = document.getElementById('scrim');
const dialogBackdrop = document.getElementById('dialogBackdrop');
const dialogTitle = document.getElementById('dialogTitle');
const dialogText = document.getElementById('dialogText');
const toast = document.getElementById('toast');

function drawGraph() {
  const box = graph.getBoundingClientRect();
  const w = Math.max(300, box.width), h = Math.max(300, box.height);
  const unit = Math.max(35, Math.min(64, h / 16));
  const ox = w * 0.5, oy = h * 0.5;
  const left = -Math.ceil(ox / unit), right = Math.ceil((w - ox) / unit);
  const top = Math.ceil(oy / unit), bottom = -Math.ceil((h - oy) / unit);
  let s = `<defs>
    <pattern id="minor" width="${unit/5}" height="${unit/5}" patternUnits="userSpaceOnUse"><path d="M ${unit/5} 0 L 0 0 0 ${unit/5}" fill="none" stroke="#e8e8ec" stroke-width="1"/></pattern>
    <pattern id="major" width="${unit}" height="${unit}" patternUnits="userSpaceOnUse"><path d="M ${unit} 0 L 0 0 0 ${unit}" fill="none" stroke="#bfc0c6" stroke-width="1.1"/></pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#minor)"/><rect width="100%" height="100%" fill="url(#major)"/>
  <path d="M0 ${oy} H${w} M${ox} 0 V${h}" stroke="#111" stroke-width="1.35" fill="none"/>
  <path d="M${ox-5} 7 L${ox} 1 L${ox+5} 7 M${w-7} ${oy-5} L${w-1} ${oy} L${w-7} ${oy+5}" stroke="#111" stroke-width="1.35" fill="none"/>`;
  for (let x = left; x <= right; x++) {
    if (x === 0) continue;
    const px = ox + x * unit;
    s += `<text x="${px}" y="${oy+20}" text-anchor="middle" font-size="15" fill="#333">${x}</text>`;
  }
  for (let y = top; y >= bottom; y--) {
    if (y === 0) continue;
    const py = oy - y * unit;
    s += `<text x="${ox-10}" y="${py+5}" text-anchor="end" font-size="15" fill="#333">${y}</text>`;
  }
  s += `<text x="${ox-10}" y="${oy+20}" text-anchor="end" font-size="15" fill="#333">0</text>`;
  graph.setAttribute('viewBox', `0 0 ${w} ${h}`);
  graph.innerHTML = s;
}
function openDrawer() { drawer.classList.add('open'); scrim.classList.add('visible'); drawer.setAttribute('aria-hidden','false'); }
function closeDrawer() { drawer.classList.remove('open'); scrim.classList.remove('visible'); drawer.setAttribute('aria-hidden','true'); }
function showDialog(title, message) { dialogTitle.textContent = title; dialogText.textContent = message; dialogBackdrop.classList.add('visible'); }
function showToast(message) { toast.textContent = message; toast.classList.add('visible'); window.clearTimeout(showToast.timer); showToast.timer = window.setTimeout(()=>toast.classList.remove('visible'), 2200); }

document.getElementById('openMenu').addEventListener('click', openDrawer);
scrim.addEventListener('click', closeDrawer);
document.getElementById('settingsButton').addEventListener('click', ()=>showDialog('Einstellungen','Hier ergänzen wir später die originalgetreuen Darstellungs- und Achseneinstellungen.'));
document.getElementById('dialogClose').addEventListener('click', ()=>dialogBackdrop.classList.remove('visible'));
dialogBackdrop.addEventListener('click', e=>{ if(e.target === dialogBackdrop) dialogBackdrop.classList.remove('visible'); });
document.querySelectorAll('.drawer-item').forEach(button => button.addEventListener('click', () => {
  const action = button.dataset.action;
  closeDrawer();
  const messages = {
    clear:['Alles löschen','Die Zeichenfläche ist bereits leer.'],
    open:['Öffnen','Der Datei-Dialog wird in einem späteren Entwicklungsschritt ergänzt.'],
    share:['Teilen','Die Teilen-Funktion ergänzen wir später.'],
    export:['Bild exportieren','Der Bildexport wird später ergänzt.'],
    exam:['Prüfungsmodus','Der eigene Prüfungsmodus wird in einem späteren Schritt umgesetzt.'],
    switch:['Rechner wechseln','Weitere Rechneransichten kommen später hinzu.'],
    settings:['Einstellungen','Hier ergänzen wir später die Einstellungen.'],
    help:['Hilfe & Feedback','Dieser Bereich wird später ergänzt.']
  };
  showDialog(...(messages[action] || ['Hinweis','Dieser Bereich folgt später.']));
}));
document.querySelectorAll('.rail-item').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.rail-item').forEach(item=>item.classList.remove('active'));
  button.classList.add('active');
  if (button.dataset.view !== 'Algebra') showToast(`${button.dataset.view} – Oberfläche folgt später`);
}));
document.querySelector('.plus-button').addEventListener('click', ()=>document.getElementById('expression').focus());
document.getElementById('expression').addEventListener('keydown', e=>{ if(e.key==='Enter') showToast('Die Rechenfunktion kommt in einem späteren Schritt.'); });
window.addEventListener('resize', drawGraph);
drawGraph();
