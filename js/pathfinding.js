// ---------------------------------------------------------------
// AlgoLab · Pathfinding Visualizer
// Grid is a 2D array of 0 (open) / 1 (wall). Frames grow the
// "visited" set node by node, then reveal the final path.
// ---------------------------------------------------------------

const ROWS = 14, COLS = 26;
let grid = [];
let start = { r: 2, c: 2 };
let end = { r: ROWS - 3, c: COLS - 3 };
let mode = 'wall'; // wall | start | end
let frames = [], cursor = 0, playing = false, playTimer = null;

const stage = document.getElementById('stage');
const algoSelect = document.getElementById('algoSelect');
const speedInput = document.getElementById('speedInput');
const stepCount = document.getElementById('stepCount');
const noteEl = document.getElementById('note');
const progressBar = document.getElementById('progressBar');
const pseudoEl = document.getElementById('pseudocode');
const complexityEl = document.getElementById('complexityGrid');

function key(r, c) { return r + ',' + c; }

function makeGrid() {
  grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
}

function neighbors(r, c) {
  return [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]
    .filter(([nr, nc]) => nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc] === 0);
}

function reconstruct(parent, endKey) {
  const path = [];
  let k = endKey;
  while (k && parent[k]) { path.unshift(k); k = parent[k]; }
  if (path.length) path.unshift(key(start.r, start.c));
  return path;
}

const ALGORITHMS = {
  bfs: {
    label: 'Breadth-First Search',
    explain: 'Explore the grid one ring at a time — everything 1 step away, then everything 2 steps away, and so on, like ripples spreading from a stone dropped in water. Guarantees the shortest path when every step costs the same.',
    complexity: { time: 'O(V+E)', space: 'O(V)', guarantees: 'Shortest path' },
    pseudocode: ['queue = [start]', 'while queue not empty', '  node = queue.pop_front()', '  for each open neighbor', '    if unvisited: mark visited, enqueue'],
    run() {
      const frames = []; const visitedOrder = []; const visitedSet = new Set(); const parent = {};
      const q = [key(start.r, start.c)]; visitedSet.add(key(start.r, start.c));
      const frontierSet = new Set(q);
      while (q.length) {
        const cur = q.shift();
        frontierSet.delete(cur);
        visitedOrder.push(cur);
        frames.push(frame(visitedOrder.slice(), [...frontierSet], cur, [], 2, `Exploring (${cur})`));
        if (cur === key(end.r, end.c)) break;
        const [r, c] = cur.split(',').map(Number);
        for (const [nr, nc] of neighbors(r, c)) {
          const nk = key(nr, nc);
          if (!visitedSet.has(nk)) { visitedSet.add(nk); parent[nk] = cur; q.push(nk); frontierSet.add(nk); }
        }
      }
      finish(frames, parent, visitedOrder);
      return frames;
    }
  },
  dfs: {
    label: 'Depth-First Search',
    explain: 'Charge as far as possible down one path before backing up. Like exploring a corn maze by always taking the next available turn and only turning back once you truly hit a dead end. Doesn\'t guarantee the shortest route.',
    complexity: { time: 'O(V+E)', space: 'O(V)', guarantees: 'A path (not shortest)' },
    pseudocode: ['stack = [start]', 'while stack not empty', '  node = stack.pop()', '  for each open neighbor', '    if unvisited: mark visited, push'],
    run() {
      const frames = []; const visitedOrder = []; const visitedSet = new Set(); const parent = {};
      const st = [key(start.r, start.c)];
      while (st.length) {
        const cur = st.pop();
        if (visitedSet.has(cur)) continue;
        visitedSet.add(cur); visitedOrder.push(cur);
        frames.push(frame(visitedOrder.slice(), st.slice(), cur, [], 2, `Diving into (${cur})`));
        if (cur === key(end.r, end.c)) break;
        const [r, c] = cur.split(',').map(Number);
        for (const [nr, nc] of neighbors(r, c)) {
          const nk = key(nr, nc);
          if (!visitedSet.has(nk)) { if (!(nk in parent)) parent[nk] = cur; st.push(nk); }
        }
      }
      finish(frames, parent, visitedOrder);
      return frames;
    }
  },
  dijkstra: {
    label: "Dijkstra's Algorithm",
    explain: 'Always explore from the closest unvisited cell so far, keeping a running "cost so far" for every cell. Works even when some paths cost more than others (like rough terrain), and always finds the truly cheapest route.',
    complexity: { time: 'O(E log V)', space: 'O(V)', guarantees: 'Shortest path (weighted)' },
    pseudocode: ['dist[start] = 0, others = ∞', 'pq = [(0, start)]', 'while pq not empty', '  pop node with smallest dist', '  relax open neighbors'],
    run() {
      const frames = []; const dist = {}; const parent = {}; const visitedOrder = []; const visitedSet = new Set();
      const startK = key(start.r, start.c);
      dist[startK] = 0;
      const pq = [[0, startK]];
      while (pq.length) {
        pq.sort((a, b) => a[0] - b[0]);
        const [d, cur] = pq.shift();
        if (visitedSet.has(cur)) continue;
        visitedSet.add(cur); visitedOrder.push(cur);
        frames.push(frame(visitedOrder.slice(), pq.map(p => p[1]), cur, [], 3, `Settling (${cur}) · dist ${d}`));
        if (cur === key(end.r, end.c)) break;
        const [r, c] = cur.split(',').map(Number);
        for (const [nr, nc] of neighbors(r, c)) {
          const nk = key(nr, nc); const nd = d + 1;
          if (dist[nk] === undefined || nd < dist[nk]) { dist[nk] = nd; parent[nk] = cur; pq.push([nd, nk]); }
        }
      }
      finish(frames, parent, visitedOrder);
      return frames;
    }
  },
  astar: {
    label: 'A* Search',
    explain: 'Like Dijkstra, but smarter — it also guesses how far each cell is from the goal (as the crow flies) and prioritizes cells that seem to be heading in the right direction. Usually reaches the goal exploring far fewer cells.',
    complexity: { time: 'O(E log V)', space: 'O(V)', guarantees: 'Shortest path (with heuristic)' },
    pseudocode: ['g[start]=0, f[start]=h(start)', 'open = [(f, start)]', 'while open not empty', '  pop node with smallest f', '  relax neighbors using g + h'],
    run() {
      const frames = []; const g = {}; const parent = {}; const visitedOrder = []; const visitedSet = new Set();
      const h = (r, c) => Math.abs(r - end.r) + Math.abs(c - end.c);
      const startK = key(start.r, start.c);
      g[startK] = 0;
      const open = [[h(start.r, start.c), startK]];
      while (open.length) {
        open.sort((a, b) => a[0] - b[0]);
        const [f, cur] = open.shift();
        if (visitedSet.has(cur)) continue;
        visitedSet.add(cur); visitedOrder.push(cur);
        frames.push(frame(visitedOrder.slice(), open.map(p => p[1]), cur, [], 3, `Expanding (${cur}) · f=${f}`));
        if (cur === key(end.r, end.c)) break;
        const [r, c] = cur.split(',').map(Number);
        for (const [nr, nc] of neighbors(r, c)) {
          const nk = key(nr, nc); const ng = g[cur] + 1;
          if (g[nk] === undefined || ng < g[nk]) { g[nk] = ng; parent[nk] = cur; open.push([ng + h(nr, nc), nk]); }
        }
      }
      finish(frames, parent, visitedOrder);
      return frames;
    }
  },
};

function frame(visited, frontier, current, path, line, note) {
  return { visited, frontier, current, path, line, note };
}

function finish(frames, parent, visitedOrder) {
  const endK = key(end.r, end.c);
  if (!visitedOrder.includes(endK)) {
    frames.push(frame(visitedOrder.slice(), [], null, [], 0, 'No path exists — try clearing some walls.'));
    return;
  }
  const path = reconstruct(parent, endK);
  for (let i = 1; i <= path.length; i++) {
    frames.push(frame(visitedOrder.slice(), [], null, path.slice(0, i), 0, i === path.length ? `Path found — ${path.length} steps!` : 'Tracing the shortest path back...'));
  }
}

function renderGrid() {
  stage.style.gridTemplateColumns = `repeat(${COLS}, 24px)`;
  stage.innerHTML = '';
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const div = document.createElement('div');
      div.className = 'cell';
      div.dataset.r = r; div.dataset.c = c;
      if (grid[r][c] === 1) div.classList.add('wall');
      if (r === start.r && c === start.c) div.classList.add('start');
      if (r === end.r && c === end.c) div.classList.add('end');
      div.addEventListener('mousedown', () => handleCellClick(r, c));
      div.addEventListener('mouseenter', (e) => { if (e.buttons === 1 && mode === 'wall') handleCellClick(r, c); });
      stage.appendChild(div);
    }
  }
}

function handleCellClick(r, c) {
  if (mode === 'start') { if (grid[r][c] === 0 && !(r === end.r && c === end.c)) start = { r, c }; }
  else if (mode === 'end') { if (grid[r][c] === 0 && !(r === start.r && c === start.c)) end = { r, c }; }
  else {
    if ((r === start.r && c === start.c) || (r === end.r && c === end.c)) return;
    grid[r][c] = grid[r][c] === 1 ? 0 : 1;
  }
  renderGrid();
  loadPath(false);
}

function loadPath(resetGrid) {
  pause();
  const algo = ALGORITHMS[algoSelect.value];
  frames = algo.run();
  cursor = 0;
  renderPseudocode(algo.pseudocode);
  renderComplexity(algo.complexity);
  renderExplain(algo.explain);
  render();
}

function renderPseudocode(lines) {
  pseudoEl.innerHTML = lines.map((l, i) => `<span class="pline" data-i="${i}">${l.replace(/</g, '&lt;')}</span>`).join('\n');
}
function renderComplexity(c) {
  complexityEl.innerHTML = `<div><b>${c.time}</b><span>Time</span></div><div><b>${c.space}</b><span>Space</span></div><div><b>${c.guarantees}</b><span>Guarantees</span></div>`;
}
function renderExplain(t) { const el = document.getElementById('easyAlgoText'); if (el) el.innerHTML = t || '—'; }

function render() {
  const f = frames[cursor];
  if (!f) return;
  document.querySelectorAll('.cell').forEach(el => el.classList.remove('visited', 'frontier', 'path'));
  f.visited.forEach(k => {
    const [r, c] = k.split(',');
    const el = stage.querySelector(`[data-r="${r}"][data-c="${c}"]`);
    if (el && !el.classList.contains('start') && !el.classList.contains('end')) el.classList.add('visited');
  });
  (f.frontier || []).forEach(k => {
    const [r, c] = k.split(',');
    const el = stage.querySelector(`[data-r="${r}"][data-c="${c}"]`);
    if (el && !el.classList.contains('start') && !el.classList.contains('end')) el.classList.add('frontier');
  });
  (f.path || []).forEach(k => {
    const [r, c] = k.split(',');
    const el = stage.querySelector(`[data-r="${r}"][data-c="${c}"]`);
    if (el && !el.classList.contains('start') && !el.classList.contains('end')) el.classList.add('path');
  });
  stepCount.textContent = `Step ${cursor + 1} / ${frames.length}`;
  noteEl.textContent = f.note || '\u00A0';
  progressBar.style.width = `${((cursor + 1) / frames.length) * 100}%`;
  const lines = pseudoEl.querySelectorAll('.pline');
  lines.forEach(l => l.classList.remove('active-line'));
  if (lines[f.line]) lines[f.line].classList.add('active-line');
}

function step(dir) { pause(); cursor = Math.min(Math.max(cursor + dir, 0), frames.length - 1); render(); }
function play() { if (playing) return; playing = true; document.getElementById('playBtn').textContent = '⏸ Pause'; tick(); }
function tick() {
  if (!playing) return;
  if (cursor >= frames.length - 1) { pause(); return; }
  cursor++; render();
  const speed = parseInt(speedInput.value, 10);
  playTimer = setTimeout(tick, Math.max(220 - speed * 2, 8));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  makeGrid();
  renderGrid();
  loadPath();

  algoSelect.addEventListener('change', () => loadPath());
  document.getElementById('playBtn').addEventListener('click', () => playing ? pause() : play());
  document.getElementById('prevBtn').addEventListener('click', () => step(-1));
  document.getElementById('nextBtn').addEventListener('click', () => step(1));
  document.getElementById('resetBtn').addEventListener('click', () => { pause(); cursor = 0; render(); });
  document.getElementById('clearBtn').addEventListener('click', () => { makeGrid(); renderGrid(); loadPath(); showToast('Grid cleared'); });
  document.getElementById('mazeBtn').addEventListener('click', () => {
    makeGrid();
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      if ((r === start.r && c === start.c) || (r === end.r && c === end.c)) continue;
      if (Math.random() < 0.28) grid[r][c] = 1;
    }
    renderGrid(); loadPath(); showToast('Random maze generated');
  });

  document.querySelectorAll('input[name="mode"]').forEach(r => r.addEventListener('change', (e) => { mode = e.target.value; }));

  document.addEventListener('mouseup', () => {});
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') { e.preventDefault(); playing ? pause() : play(); }
    if (e.code === 'ArrowRight') step(1);
    if (e.code === 'ArrowLeft') step(-1);
  });
});
