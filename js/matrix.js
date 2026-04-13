/* ==========================================
   js/matrix.js — Matrix Rain Effect
   ========================================== */

const mc   = document.getElementById('matrix-canvas');
const mctx = mc.getContext('2d');

function setMatrixSize() {
  mc.width  = window.innerWidth;
  mc.height = window.innerHeight;
}
setMatrixSize();
window.addEventListener('resize', setMatrixSize);

/* ---- Characters ---- */
const chars =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz' +
  '0123456789<>/{}[]()=+-*&^%$#@!~;:,.?|\\' +
  'あいうえおかきくけこさしすせそたちつてとなにぬねの';

const COL_W = 16;

function makeDrops() {
  const cols = Math.floor(mc.width / COL_W);
  return Array(cols).fill(1);
}
let drops = makeDrops();
window.addEventListener('resize', () => { drops = makeDrops(); });

/* ---- Draw frame ---- */
function drawMatrix() {
  // Semi-transparent fade
  mctx.fillStyle = 'rgba(10,10,10,0.05)';
  mctx.fillRect(0, 0, mc.width, mc.height);

  mctx.font = '12px Fira Code';

  for (let i = 0; i < drops.length; i++) {
    const char = chars[Math.floor(Math.random() * chars.length)];
    const x    = i * COL_W;
    const y    = drops[i] * COL_W;

    // Head char brighter (green), rest cyan
    mctx.fillStyle = Math.random() > 0.9 ? '#00ff88' : '#00d4ff';
    mctx.fillText(char, x, y);

    // Reset drop randomly after it leaves screen
    if (y > mc.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
}

setInterval(drawMatrix, 45);
