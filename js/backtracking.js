// ---------------------------------------------------------------
// AlgoLab · Backtracking Visualizer
// Three classic problems, three shapes of "try / undo": a board
// (N-Queens), a grid (Rat in a Maze) and a list (Subset Sum).
// ---------------------------------------------------------------

const MAZES = {
  a: [
    [0,0,0,1,0,0],
    [1,1,0,1,0,1],
    [0,0,0,0,0,0],
    [0,1,1,1,1,0],
    [0,0,0,0,1,0],
    [1,1,1,0,0,0],
  ],
  b: [
    [0,0,0,0,0,0],
    [0,1,1,1,1,0],
    [0,0,0,0,1,0],
    [1,1,0,1,1,0],
    [0,0,0,0,0,0],
    [0,1,1,1,1,0],
  ],
};

const BT = {
  nqueens: {
    label: 'N-Queens', type: 'board',
    explain: 'Place queens on a chessboard, one per row, so none can attack each other. Try a column for the current row — if it\'s under attack, try the next column. If every column fails, go back to the previous row and try its next option. Try, fail, undo, retry.',
    complexity: { time: 'O(n!)', space: 'O(n)', notes: 'worst case, heavily pruned' },
    pseudocode: ['place queens row by row', 'for col in 0..n-1', '  if safe(row,col): place, recurse row+1', '  else: skip', 'if placed row fails: undo & try next col'],
    params: [{ key: 'n', label: 'Board size', type: 'range', min: 4, max: 8, value: 5 }],
    run({ n }) {
      const frames = [];
      const queens = new Array(n).fill(-1);
      let solved = false;
      const isSafe = (row, col) => {
        for (let r = 0; r < row; r++) {
          const c = queens[r];
          if (c === col || Math.abs(c - col) === Math.abs(r - row)) return false;
        }
        return true;
      };
      const push = (trying, conflict, note, success) => frames.push({ queens: queens.slice(), trying, conflict, note, success: !!success });
      function backtrack(row) {
        if (solved) return;
        if (row === n) { push(null, false, `Solved — all ${n} queens placed with no attacks.`, true); solved = true; return; }
        for (let col = 0; col < n; col++) {
          if (solved) return;
          if (isSafe(row, col)) {
            queens[row] = col;
            push([row, col], false, `Row ${row}: queen at column ${col} is safe.`);
            backtrack(row + 1);
            if (solved) return;
            queens[row] = -1;
            push([row, col], true, `Row ${row + 1} had no safe column — backtrack and undo (${row},${col}).`);
          } else {
            push([row, col], true, `Row ${row}, column ${col} is attacked — skip.`);
          }
        }
      }
      backtrack(0);
      if (!solved) push(null, false, 'No solution exists for this size.');
      return frames;
    }
  },

  maze: {
    label: 'Rat in a Maze', type: 'maze',
    explain: 'Walk through a maze trying each direction in turn. If a path leads to a dead end, walk back to the last junction and try the next unexplored direction — exactly like solving a real paper maze with a pencil.',
    complexity: { time: 'O(4^(R·C))', space: 'O(R·C)', notes: 'worst case, pruned by walls' },
    pseudocode: ['if cell is wall or visited: return', 'mark visited, push to path', 'if cell is goal: done', 'try down, right, up, left', 'if all fail: pop path (backtrack)'],
    params: [{ key: 'preset', label: 'Maze', type: 'select', options: [['a', 'Maze A'], ['b', 'Maze B']], value: 'a' }],
    run({ preset }) {
      const grid = MAZES[preset];
      const R = grid.length, C = grid[0].length;
      const end = [R - 1, C - 1];
      const visited = Array.from({ length: R }, () => new Array(C).fill(false));
      const path = [];
      const frames = [];
      let solved = false;
      const push = (cur, backtrackFlag, note, success) =>
        frames.push({ grid, path: path.map(p => p.slice()), current: cur, backtrack: backtrackFlag, note, success: !!success });
      function go(r, c) {
        if (solved) return;
        if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] === 1 || visited[r][c]) return;
        visited[r][c] = true;
        path.push([r, c]);
        push([r, c], false, `Step into (${r},${c}).`);
        if (r === end[0] && c === end[1]) { solved = true; push([r, c], false, 'Reached the goal!', true); return; }
        const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
        for (const [dr, dc] of dirs) { go(r + dr, c + dc); if (solved) return; }
        path.pop();
        push([r, c], true, `Dead end at (${r},${c}) — backtrack.`);
      }
      go(0, 0);
      if (!solved) push(null, false, 'No path exists in this maze.');
      return frames;
    }
  },

  subset: {
    label: 'Subset Sum', type: 'subset',
    explain: 'Can any combination of these numbers add up exactly to a target? Try including the next number, and recurse. If that path can\'t possibly work (or overshoots the target), undo it — exclude the number instead — and keep exploring.',
    complexity: { time: 'O(2ⁿ)', space: 'O(n)', notes: 'exponential, pruned early' },
    pseudocode: ['try including nums[i], recurse i+1', 'if sum == target: success', 'undo (exclude), recurse i+1 without it', 'if sum exceeds target: backtrack immediately'],
    params: [
      { key: 'nums', label: 'Numbers', type: 'text', value: '5, 3, 9, 2, 7' },
      { key: 'target', label: 'Target sum', type: 'range', min: 3, max: 20, value: 14 },
    ],
    run({ nums, target }) {
      const arr = nums.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n)).slice(0, 8);
      const frames = [];
      const chosen = [];
      let solved = false;
      const push = (idx, type, note) => frames.push({ nums: arr, chosen: chosen.slice(), idx, type, note });
      function backtrack(i, sum) {
        if (solved) return;
        if (sum === target) { push(i, 'success', `Sum ${sum} hits the target ${target}!`); solved = true; return; }
        if (i >= arr.length || sum > target) {
          push(Math.min(i, arr.length - 1), 'backtrack', sum > target ? `Sum ${sum} overshot ${target} — backtrack.` : 'Out of numbers — backtrack.');
          return;
        }
        chosen.push(i);
        push(i, 'current', `Include ${arr[i]} → running sum ${sum + arr[i]}.`);
        backtrack(i + 1, sum + arr[i]);
        if (solved) return;
        chosen.pop();
        push(i, 'backtrack', `Backtrack — remove ${arr[i]} from the subset.`);
        push(i, 'current', `Skip ${arr[i]} and move on.`);
        backtrack(i + 1, sum);
      }
      backtrack(0, 0);
      if (!solved) push(arr.length - 1, 'none', `No subset of these numbers sums to ${target}.`);
      return frames;
    }
  },
};

let frames = [], cursor = 0, playing = false, playTimer = null;

const stage = document.getElementById('stage');
const algoSelect = document.getElementById('algoSelect');
const paramGroup = document.getElementById('paramGroup');
const speedInput = document.getElementById('speedInput');
const stepCount = document.getElementById('stepCount');
const noteEl = document.getElementById('note');
const progressBar = document.getElementById('progressBar');
const pseudoEl = document.getElementById('pseudocode');
const complexityEl = document.getElementById('complexityGrid');

function renderParams(algo) {
  paramGroup.innerHTML = algo.params.map(p => {
    if (p.type === 'range') return `<label for="p_${p.key}">${p.label}</label><input type="range" id="p_${p.key}" min="${p.min}" max="${p.max}" value="${p.value}" />`;
    if (p.type === 'select') return `<label for="p_${p.key}">${p.label}</label><select id="p_${p.key}">${p.options.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>`;
    return `<label for="p_${p.key}">${p.label}</label><input type="text" id="p_${p.key}" value="${p.value}" style="width:170px" />`;
  }).join('');
}
function readParams(algo) {
  const out = {};
  algo.params.forEach(p => { const el = document.getElementById('p_' + p.key); out[p.key] = p.type === 'range' ? parseInt(el.value, 10) : el.value; });
  return out;
}

function loadBT() {
  pause();
  const algo = BT[algoSelect.value];
  frames = algo.run(readParams(algo));
  cursor = 0;
  renderPseudocode(algo.pseudocode);
  renderComplexity(algo.complexity);
  renderExplain(algo.explain);
  render();
}
function renderPseudocode(lines) { pseudoEl.innerHTML = lines.map((l, i) => `<span class="pline" data-i="${i}">${l.replace(/</g, '&lt;')}</span>`).join('\n'); }
function renderComplexity(c) { complexityEl.innerHTML = `<div><b>${c.time}</b><span>Time</span></div><div><b>${c.space}</b><span>Space</span></div><div><b style="font-size:.68rem">${c.notes}</b><span>Notes</span></div>`; }

function renderExplain(t) { const el = document.getElementById('easyAlgoText'); if (el) el.innerHTML = t || '—'; }

function renderBoard(f) {
  const n = f.queens.length;
  stage.innerHTML = '';
  const inner = document.createElement('div');
  inner.className = 'grid-stage';
  inner.style.gridTemplateColumns = `repeat(${n}, 40px)`;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const div = document.createElement('div');
      div.className = 'cell queen';
      div.style.width = '40px'; div.style.height = '40px';
      if (f.queens[r] === c) { div.textContent = '♛'; }
      if (f.trying && f.trying[0] === r && f.trying[1] === c) div.classList.add(f.conflict ? 'attack' : 'safe-try');
      inner.appendChild(div);
    }
  }
  stage.appendChild(inner);
}

function renderMaze(f) {
  const grid = f.grid;
  const R = grid.length, C = grid[0].length;
  stage.innerHTML = '';
  const inner = document.createElement('div');
  inner.className = 'grid-stage';
  inner.style.gridTemplateColumns = `repeat(${C}, 40px)`;
  const pathSet = new Set(f.path.map(p => p.join(',')));
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      const div = document.createElement('div');
      div.className = 'cell';
      div.style.width = '40px'; div.style.height = '40px';
      if (grid[r][c] === 1) div.classList.add('wall');
      if (r === 0 && c === 0) div.classList.add('start');
      if (r === R - 1 && c === C - 1) div.classList.add('end');
      if (pathSet.has(r + ',' + c)) div.classList.add('path');
      if (f.current && f.current[0] === r && f.current[1] === c) div.classList.add(f.backtrack ? 'attack' : 'safe-try');
      inner.appendChild(div);
    }
  }
  stage.appendChild(inner);
}

function renderSubset(f) {
  stage.innerHTML = `<div class="chip-row">${f.nums.map((v, i) => {
    let cls = 'chip';
    if (f.chosen.includes(i)) cls += ' include';
    else if (i < f.idx) cls += ' exclude';
    if (i === f.idx) cls += f.type === 'backtrack' ? ' backtrack' : f.type === 'current' ? ' current' : '';
    return `<div class="${cls}">${v}</div>`;
  }).join('')}</div><p style="text-align:center;margin-top:16px;font-family:var(--font-mono);color:var(--ink-soft)">Chosen subset: [${f.chosen.map(i => f.nums[i]).join(', ')}] · sum = ${f.chosen.reduce((s, i) => s + f.nums[i], 0)}</p>`;
}

function render() {
  const f = frames[cursor];
  if (!f) return;
  const type = BT[algoSelect.value].type;
  if (type === 'board') renderBoard(f);
  else if (type === 'maze') renderMaze(f);
  else renderSubset(f);

  stepCount.textContent = `Step ${cursor + 1} / ${frames.length}`;
  noteEl.textContent = (f.note || '\u00A0') + (f.success ? ' 🎉' : '');
  progressBar.style.width = `${((cursor + 1) / frames.length) * 100}%`;
}

function step(dir) { pause(); cursor = Math.min(Math.max(cursor + dir, 0), frames.length - 1); render(); }
function play() { if (playing) return; playing = true; document.getElementById('playBtn').textContent = '⏸ Pause'; tick(); }
function tick() {
  if (!playing) return;
  if (cursor >= frames.length - 1) { pause(); return; }
  cursor++; render();
  const speed = parseInt(speedInput.value, 10);
  playTimer = setTimeout(tick, Math.max(480 - speed * 4, 20));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  renderParams(BT[algoSelect.value]);
  loadBT();

  algoSelect.addEventListener('change', () => { renderParams(BT[algoSelect.value]); loadBT(); });
  document.getElementById('applyBtn').addEventListener('click', loadBT);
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
