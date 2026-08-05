// ---------------------------------------------------------------
// AlgoLab · Tower of Hanoi — recursion made visible
// ---------------------------------------------------------------

let numDisks = 4;
let rods = { A: [], B: [], C: [] };
let moves = [];
let cursor = 0, playing = false, playTimer = null;

const stage = document.getElementById('stage');
const diskInput = document.getElementById('diskInput');
const speedInput = document.getElementById('speedInput');
const stepCount = document.getElementById('stepCount');
const noteEl = document.getElementById('note');
const progressBar = document.getElementById('progressBar');
const moveCountEl = document.getElementById('moveCount');

function generateMoves(n, from, to, via, out) {
  if (n === 0) return;
  generateMoves(n - 1, from, via, to, out);
  out.push({ from, to, disk: n, note: `Move disk ${n} from ${from} → ${to}` });
  generateMoves(n - 1, via, to, from, out);
}

function reset() {
  pause();
  rods = { A: Array.from({ length: numDisks }, (_, i) => numDisks - i), B: [], C: [] };
  moves = [];
  generateMoves(numDisks, 'A', 'C', 'B', moves);
  cursor = 0;
  moveCountEl.textContent = `${moves.length} moves (2^${numDisks} − 1)`;
  render(true);
}

function stateAtStep(step) {
  const r = { A: Array.from({ length: numDisks }, (_, i) => numDisks - i), B: [], C: [] };
  for (let i = 0; i < step; i++) {
    const m = moves[i];
    const disk = r[m.from].pop();
    r[m.to].push(disk);
  }
  return r;
}

function render() {
  const state = stateAtStep(cursor);
  ['A', 'B', 'C'].forEach(rod => {
    const el = document.getElementById('rod' + rod);
    el.innerHTML = state[rod].map(d => {
      const width = 40 + d * (140 / numDisks);
      return `<div class="hanoi-disk" style="width:${width}px;background:hsl(${(d * 47) % 360} 70% 60%)">${d}</div>`;
    }).join('');
  });
  stepCount.textContent = `Step ${cursor} / ${moves.length}`;
  noteEl.textContent = cursor === 0 ? 'Ready — press Play to watch the recursion unfold.' : (cursor === moves.length ? 'Solved! Every disk moved to rod C.' : moves[cursor - 1].note);
  progressBar.style.width = moves.length ? `${(cursor / moves.length) * 100}%` : '0%';
}

function step(dir) {
  pause();
  cursor = Math.min(Math.max(cursor + dir, 0), moves.length);
  render();
}

function play() {
  if (playing) return;
  if (cursor >= moves.length) cursor = 0;
  playing = true;
  document.getElementById('playBtn').textContent = '⏸ Pause';
  tick();
}
function tick() {
  if (!playing) return;
  if (cursor >= moves.length) { pause(); return; }
  cursor++; render();
  const speed = parseInt(speedInput.value, 10);
  playTimer = setTimeout(tick, Math.max(900 - speed * 8, 30));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  diskInput.addEventListener('change', () => { numDisks = parseInt(diskInput.value, 10); reset(); });
  document.getElementById('playBtn').addEventListener('click', () => playing ? pause() : play());
  document.getElementById('prevBtn').addEventListener('click', () => step(-1));
  document.getElementById('nextBtn').addEventListener('click', () => step(1));
  document.getElementById('resetBtn').addEventListener('click', () => { cursor = 0; pause(); render(); });
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
    if (e.code === 'Space') { e.preventDefault(); playing ? pause() : play(); }
    if (e.code === 'ArrowRight') step(1);
    if (e.code === 'ArrowLeft') step(-1);
  });
  numDisks = parseInt(diskInput.value, 10);
  reset();
});
