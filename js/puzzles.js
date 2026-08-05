// ---------------------------------------------------------------
// AlgoLab · Classic Puzzles Visualizer
// ---------------------------------------------------------------

function eightNeighbors(state) {
  const idx = state.indexOf(0);
  const r = Math.floor(idx / 3), c = idx % 3;
  const moves = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const result = [];
  moves.forEach(([dr, dc]) => {
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3) {
      const nidx = nr * 3 + nc;
      const next = state.slice();
      [next[idx], next[nidx]] = [next[nidx], next[idx]];
      result.push(next);
    }
  });
  return result;
}
function scrambleFrom(goal, steps) {
  let state = goal.slice(); let prevKey = null;
  for (let i = 0; i < steps; i++) {
    const opts = eightNeighbors(state).filter(s => s.join(',') !== prevKey);
    const pick = opts[i % opts.length];
    prevKey = state.join(',');
    state = pick;
  }
  return state;
}
function bfsSolve8(start, goal) {
  const goalKey = goal.join(',');
  if (start.join(',') === goalKey) return [start];
  const visited = new Set([start.join(',')]);
  const queue = [{ state: start, path: [start] }];
  while (queue.length) {
    const { state, path } = queue.shift();
    for (const next of eightNeighbors(state)) {
      const key = next.join(',');
      if (visited.has(key)) continue;
      visited.add(key);
      const newPath = [...path, next];
      if (key === goalKey) return newPath;
      queue.push({ state: next, path: newPath });
    }
  }
  return [start];
}

function tttWinner(b) {
  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  for (const [a, b1, c] of lines) if (b[a] && b[a] === b[b1] && b[a] === b[c]) return b[a];
  if (b.every(x => x)) return 'draw';
  return null;
}
function minimax(b, player) {
  const winner = tttWinner(b);
  if (winner === 'X') return 1;
  if (winner === 'O') return -1;
  if (winner === 'draw') return 0;
  const scores = [];
  for (let i = 0; i < 9; i++) {
    if (!b[i]) { b[i] = player; scores.push(minimax(b, player === 'X' ? 'O' : 'X')); b[i] = null; }
  }
  return player === 'X' ? Math.max(...scores) : Math.min(...scores);
}

const PUZZLES = {
  eightpuzzle: {
    label: '8-Puzzle (BFS Solver)',
    explain: 'Slide numbered tiles around a 3x3 grid to reach the goal arrangement, moving one tile into the blank space at a time. BFS explores every possible slide, one move away, then two moves away, and so on — guaranteeing it finds a solution using the fewest possible moves.',
    complexity: { time: 'O(b^d)', space: 'O(b^d)', notes: 'b≈2.7 branching, d=solution depth — BFS guarantees the fewest moves' },
    pseudocode: ['queue = [start state]', 'while queue not empty:', '  state = queue.pop_front()', '  for each valid slide: if unseen and it\'s the goal, done', '  else enqueue it'],
    params: [],
    run() {
      const goal = [1, 2, 3, 4, 5, 6, 7, 8, 0];
      const start = scrambleFrom(goal, 6);
      const path = bfsSolve8(start, goal);
      const frames = [];
      path.forEach((state, i) => {
        let moved = null;
        if (i > 0) { const prev = path[i - 1]; for (let j = 0; j < 9; j++) if (prev[j] !== state[j] && state[j] !== 0) moved = j; }
        frames.push({ state, moved, note: i === 0 ? `Scrambled start state — ${path.length - 1} moves from solved.` : `Move ${i}: slide a tile into the blank.`, found: i === path.length - 1 });
      });
      if (frames.length) frames[frames.length - 1].note = `Solved in ${path.length - 1} moves — BFS guarantees this is optimal.`;
      return frames;
    },
    render(f, stage) {
      let html = '<div style="display:grid;grid-template-columns:repeat(3,64px);gap:8px">';
      f.state.forEach((v, i) => {
        let cls = 'tile' + (v === 0 ? ' blank' : '') + (f.moved === i ? ' moved' : '');
        html += `<div class="${cls}">${v === 0 ? '' : v}</div>`;
      });
      html += '</div>';
      stage.innerHTML = html;
    }
  },

  minimax: {
    label: 'Tic-Tac-Toe Minimax',
    explain: 'To find the best move, imagine playing out every possible game to the very end, assuming your opponent always plays their smartest possible response too. Score each ending (win, lose, or draw) and work backward to see which move now leads to the best guaranteed outcome.',
    complexity: { time: 'O(9!)', space: 'O(9)', notes: 'tiny enough to search completely; real engines add pruning' },
    pseudocode: ['for each empty cell:', '  simulate X playing there', '  minimax(board, O) plays out every reply', '  score: +1 X wins, 0 draw, -1 O wins', 'pick the cell with the highest score'],
    params: [],
    run() {
      const board = ['X', null, 'O', null, 'X', null, 'O', null, null];
      const frames = [];
      const empties = board.map((v, i) => v ? null : i).filter(v => v !== null);
      const scores = {};
      frames.push({ board, scores: {}, current: null, best: undefined, note: `X to move — evaluating every empty cell with minimax.` });
      empties.forEach(i => {
        const b2 = board.slice(); b2[i] = 'X';
        const score = minimax(b2, 'O');
        scores[i] = score;
        frames.push({ board, scores: { ...scores }, current: i, best: undefined, note: `Cell ${i}: if X plays here, best eventual outcome = ${score} (+1 X wins, 0 draw, -1 O wins).` });
      });
      const best = empties.reduce((a, b) => scores[a] >= scores[b] ? a : b);
      frames.push({ board, scores: { ...scores }, current: null, best, note: `Best move for X: cell ${best} (guaranteed outcome ${scores[best]}).`, found: true });
      return frames;
    },
    render(f, stage) {
      let html = '<div style="display:grid;grid-template-columns:repeat(3,76px);gap:8px">';
      f.board.forEach((v, i) => {
        let cls = 'ttt-cell';
        if (f.best === i) cls += ' best';
        const style = (f.current === i && f.best === undefined) ? 'style="background:var(--yellow)"' : '';
        const scoreVal = f.scores[i] !== undefined ? `<span class="score">${f.scores[i]}</span>` : '';
        html += `<div class="${cls}" ${style}>${v || ''}${scoreVal}</div>`;
      });
      html += '</div>';
      stage.innerHTML = html;
    }
  },
};

let frames = [], cursor = 0, playing = false, playTimer = null;

const stage = document.getElementById('stage');
const algoSelect = document.getElementById('algoSelect');
const speedInput = document.getElementById('speedInput');
const stepCount = document.getElementById('stepCount');
const noteEl = document.getElementById('note');
const progressBar = document.getElementById('progressBar');
const pseudoEl = document.getElementById('pseudocode');
const complexityEl = document.getElementById('complexityGrid');

function loadPuzzle() {
  pause();
  const algo = PUZZLES[algoSelect.value];
  frames = algo.run();
  cursor = 0;
  renderPseudocode(algo.pseudocode);
  renderComplexity(algo.complexity);
  renderExplain(algo.explain);
  render();
}
function renderPseudocode(lines) { pseudoEl.innerHTML = lines.map((l, i) => `<span class="pline" data-i="${i}">${l.replace(/</g, '&lt;')}</span>`).join('\n'); }
function renderComplexity(c) { complexityEl.innerHTML = `<div><b>${c.time}</b><span>Time</span></div><div><b>${c.space}</b><span>Space</span></div><div><b style="font-size:.62rem">${c.notes}</b><span>Notes</span></div>`; }

function renderExplain(t) { const el = document.getElementById('easyAlgoText'); if (el) el.innerHTML = t || '—'; }

function render() {
  const f = frames[cursor];
  if (!f) return;
  PUZZLES[algoSelect.value].render(f, stage);
  stepCount.textContent = `Step ${cursor + 1} / ${frames.length}`;
  noteEl.textContent = f.note || '\u00A0';
  progressBar.style.width = `${((cursor + 1) / frames.length) * 100}%`;
}

function step(dir) { pause(); cursor = Math.min(Math.max(cursor + dir, 0), frames.length - 1); render(); }
function play() { if (playing) return; playing = true; document.getElementById('playBtn').textContent = '⏸ Pause'; tick(); }
function tick() {
  if (!playing) return;
  if (cursor >= frames.length - 1) { pause(); return; }
  cursor++; render();
  const speed = parseInt(speedInput.value, 10);
  playTimer = setTimeout(tick, Math.max(650 - speed * 5, 40));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  loadPuzzle();
  algoSelect.addEventListener('change', loadPuzzle);
  document.getElementById('applyBtn').addEventListener('click', loadPuzzle);
  document.getElementById('playBtn').addEventListener('click', () => playing ? pause() : play());
  document.getElementById('prevBtn').addEventListener('click', () => step(-1));
  document.getElementById('nextBtn').addEventListener('click', () => step(1));
  document.getElementById('resetBtn').addEventListener('click', () => { pause(); cursor = 0; render(); });
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT'].includes(e.target.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); playing ? pause() : play(); }
    if (e.code === 'ArrowRight') step(1);
    if (e.code === 'ArrowLeft') step(-1);
  });
});
