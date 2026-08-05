// ---------------------------------------------------------------
// AlgoLab · Dynamic Programming Visualizer
// Every algorithm fills a table (1D or 2D). A frame is one cell
// write: which cell is being computed, which cells it depended on,
// and the value it settled on.
// ---------------------------------------------------------------

function frame(table, rowLabels, colLabels, opts = {}) {
  return {
    table: table.map(r => r.slice()),
    rowLabels: rowLabels.slice(),
    colLabels: colLabels.slice(),
    current: opts.current || null,
    deps: opts.deps || [],
    line: opts.line ?? 0,
    note: opts.note || '',
  };
}

const DP = {
  fib: {
    label: 'Fibonacci (Memoized)',
    explain: 'To find the 10th Fibonacci number you need the 9th and 8th — which need the 7th, and so on. Instead of recalculating the same small numbers over and over, save each answer in a table the moment you compute it, and just look it up next time.',
    complexity: { time: 'O(n)', space: 'O(n)', notes: 'vs O(2ⁿ) naive recursion' },
    pseudocode: ['dp[0]=0, dp[1]=1', 'for i from 2 to n', '  dp[i] = dp[i-1] + dp[i-2]', 'return dp[n]'],
    params: [{ key: 'n', label: 'n', type: 'range', min: 3, max: 18, value: 10 }],
    run({ n }) {
      const cols = Array.from({ length: n + 1 }, (_, i) => `F(${i})`);
      const row = new Array(n + 1).fill(null);
      const frames = [];
      row[0] = 0; frames.push(frame([row], ['dp'], cols, { current: [0, 0], line: 0, note: 'Base case dp[0] = 0' }));
      if (n >= 1) { row[1] = 1; frames.push(frame([row], ['dp'], cols, { current: [0, 1], line: 0, note: 'Base case dp[1] = 1' })); }
      for (let i = 2; i <= n; i++) {
        frames.push(frame([row], ['dp'], cols, { current: [0, i], deps: [[0, i - 1], [0, i - 2]], line: 2, note: `Looking at dp[${i - 1}] and dp[${i - 2}]` }));
        row[i] = row[i - 1] + row[i - 2];
        frames.push(frame([row], ['dp'], cols, { current: [0, i], deps: [[0, i - 1], [0, i - 2]], line: 2, note: `dp[${i}] = ${row[i - 1]} + ${row[i - 2]} = ${row[i]}` }));
      }
      frames.push(frame([row], ['dp'], cols, { current: [0, n], line: 3, note: `Answer: F(${n}) = ${row[n]}` }));
      return frames;
    }
  },

  knapsack: {
    label: '0/1 Knapsack',
    explain: 'You have a bag with limited space and a pile of items, each with a weight and a value — pick items to maximize total value without going over the weight limit. The table tracks the best value possible for every combination of "items considered so far" and "space used so far," so you never re-solve the same mini version of the problem twice.',
    complexity: { time: 'O(n·W)', space: 'O(n·W)', notes: 'pseudo-polynomial' },
    pseudocode: ['for each item i', '  for cap from 0 to W', '    if weight[i] > cap: dp[i][cap] = dp[i-1][cap]', '    else: dp[i][cap] = max(dp[i-1][cap], val[i]+dp[i-1][cap-w[i]])'],
    params: [
      { key: 'items', label: 'Items (val:wt, comma-sep)', type: 'text', value: '6:2, 10:3, 12:4, 8:2' },
      { key: 'cap', label: 'Capacity', type: 'range', min: 4, max: 14, value: 8 },
    ],
    run({ items, cap }) {
      const parsed = items.split(',').map(s => s.trim()).filter(Boolean).map(s => {
        const [v, w] = s.split(':').map(x => parseInt(x.trim(), 10));
        return { v: v || 0, w: w || 1 };
      }).slice(0, 8);
      const n = parsed.length;
      const table = Array.from({ length: n + 1 }, () => new Array(cap + 1).fill(0));
      const rowLabels = ['—', ...parsed.map((it, i) => `item${i + 1} (v${it.v}/w${it.w})`)];
      const colLabels = Array.from({ length: cap + 1 }, (_, c) => `W=${c}`);
      const frames = [];
      for (let i = 1; i <= n; i++) {
        const { v, w } = parsed[i - 1];
        for (let c = 0; c <= cap; c++) {
          if (w > c) {
            table[i][c] = table[i - 1][c];
            frames.push(frame(table, rowLabels, colLabels, { current: [i, c], deps: [[i - 1, c]], line: 2, note: `item${i} too heavy (w${w} > ${c}) → carry dp[${i - 1}][${c}]` }));
          } else {
            const without = table[i - 1][c];
            const withIt = v + table[i - 1][c - w];
            table[i][c] = Math.max(without, withIt);
            frames.push(frame(table, rowLabels, colLabels, { current: [i, c], deps: [[i - 1, c], [i - 1, c - w]], line: 3, note: `max(skip=${without}, take=${v}+${table[i - 1][c - w]}=${withIt}) → ${table[i][c]}` }));
          }
        }
      }
      frames.push(frame(table, rowLabels, colLabels, { current: [n, cap], line: 3, note: `Best value with capacity ${cap}: ${table[n][cap]}` }));
      return frames;
    }
  },

  lcs: {
    label: 'Longest Common Subsequence',
    explain: 'Find the longest sequence of letters that appears in both words, in order (not necessarily touching). The table compares the words letter by letter, reusing answers to smaller prefix comparisons instead of starting over each time.',
    complexity: { time: 'O(n·m)', space: 'O(n·m)', notes: 'n, m = string lengths' },
    pseudocode: ['for i,j from 1..n,1..m', '  if a[i]==b[j]: dp[i][j]=dp[i-1][j-1]+1', '  else: dp[i][j]=max(dp[i-1][j], dp[i][j-1])', 'return dp[n][m]'],
    params: [
      { key: 'a', label: 'String A', type: 'text', value: 'ALGOLAB' },
      { key: 'b', label: 'String B', type: 'text', value: 'ALGORITHM' },
    ],
    run({ a, b }) {
      a = a.toUpperCase().slice(0, 10); b = b.toUpperCase().slice(0, 10);
      const n = a.length, m = b.length;
      const table = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
      const rowLabels = ['', ...a.split('')];
      const colLabels = ['', ...b.split('')];
      const frames = [];
      for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= m; j++) {
          if (a[i - 1] === b[j - 1]) {
            table[i][j] = table[i - 1][j - 1] + 1;
            frames.push(frame(table, rowLabels, colLabels, { current: [i, j], deps: [[i - 1, j - 1]], line: 1, note: `'${a[i - 1]}' == '${b[j - 1]}' → diagonal + 1 = ${table[i][j]}` }));
          } else {
            table[i][j] = Math.max(table[i - 1][j], table[i][j - 1]);
            frames.push(frame(table, rowLabels, colLabels, { current: [i, j], deps: [[i - 1, j], [i, j - 1]], line: 2, note: `'${a[i - 1]}' ≠ '${b[j - 1]}' → max(up, left) = ${table[i][j]}` }));
          }
        }
      }
      frames.push(frame(table, rowLabels, colLabels, { current: [n, m], line: 3, note: `Longest common subsequence length: ${table[n][m]}` }));
      return frames;
    }
  },

  coin: {
    label: 'Coin Change (Min Coins)',
    explain: 'What\'s the fewest coins needed to make a given amount? For every smaller amount, the table remembers the best answer already found, so building up to the target amount just means combining answers you\'ve already solved.',
    complexity: { time: 'O(amount·coins)', space: 'O(amount)', notes: 'bottom-up' },
    pseudocode: ['dp[0] = 0, rest = ∞', 'for amt from 1 to target', '  for each coin', '    if coin <= amt: dp[amt] = min(dp[amt], dp[amt-coin]+1)'],
    params: [
      { key: 'coins', label: 'Coins', type: 'text', value: '1, 3, 4' },
      { key: 'amount', label: 'Target amount', type: 'range', min: 4, max: 20, value: 11 },
    ],
    run({ coins, amount }) {
      const coinList = coins.split(',').map(s => parseInt(s.trim(), 10)).filter(n => n > 0);
      const INF = Infinity;
      const row = new Array(amount + 1).fill(INF);
      row[0] = 0;
      const cols = Array.from({ length: amount + 1 }, (_, i) => `${i}`);
      const frames = [];
      frames.push(frame([row.map(v => v === INF ? '∞' : v)], ['dp'], cols, { current: [0, 0], line: 0, note: 'dp[0] = 0 coins needed' }));
      for (let amt = 1; amt <= amount; amt++) {
        for (const c of coinList) {
          if (c <= amt) {
            const candidate = row[amt - c] === INF ? INF : row[amt - c] + 1;
            frames.push(frame([row.map(v => v === INF ? '∞' : v)], ['dp'], cols, { current: [0, amt], deps: [[0, amt - c]], line: 3, note: `coin ${c}: dp[${amt - c}]+1 = ${candidate === INF ? '∞' : candidate}` }));
            if (candidate < row[amt]) row[amt] = candidate;
          }
        }
      }
      frames.push(frame([row.map(v => v === INF ? '∞' : v)], ['dp'], cols, { current: [0, amount], line: 3, note: row[amount] === INF ? `No way to make ${amount}` : `Minimum coins for ${amount}: ${row[amount]}` }));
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
    if (p.type === 'range') {
      return `<label for="p_${p.key}">${p.label}</label><input type="range" id="p_${p.key}" min="${p.min}" max="${p.max}" value="${p.value}" />`;
    }
    return `<label for="p_${p.key}">${p.label}</label><input type="text" id="p_${p.key}" value="${p.value}" style="width:170px" />`;
  }).join('');
}

function readParams(algo) {
  const out = {};
  algo.params.forEach(p => {
    const el = document.getElementById('p_' + p.key);
    out[p.key] = p.type === 'range' ? parseInt(el.value, 10) : el.value;
  });
  return out;
}

function loadDP() {
  pause();
  const algo = DP[algoSelect.value];
  frames = algo.run(readParams(algo));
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
  complexityEl.innerHTML = `<div><b>${c.time}</b><span>Time</span></div><div><b>${c.space}</b><span>Space</span></div><div style="grid-column:span 1"><b style="font-size:.7rem">${c.notes}</b><span>Notes</span></div>`;
}
function renderExplain(t) { const el = document.getElementById('easyAlgoText'); if (el) el.innerHTML = t || '—'; }

function render() {
  const f = frames[cursor];
  if (!f) return;
  const isDep = (r, c) => f.deps.some(([dr, dc]) => dr === r && dc === c);
  let html = '<table class="dp-table"><thead><tr><th></th>';
  html += f.colLabels.map(c => `<th>${c}</th>`).join('');
  html += '</tr></thead><tbody>';
  f.table.forEach((row, r) => {
    html += `<tr><th>${f.rowLabels[r]}</th>`;
    row.forEach((v, c) => {
      let cls = 'dp-cell';
      if (v === null || v === undefined) cls += ' empty';
      if (isDep(r, c)) cls += ' dep';
      if (f.current && f.current[0] === r && f.current[1] === c) cls += ' current';
      else if (v !== null && v !== undefined && !isDep(r, c)) cls += ' done';
      html += `<td class="${cls}">${v === null || v === undefined ? '' : v}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody></table>';
  stage.innerHTML = html;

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
  playTimer = setTimeout(tick, Math.max(520 - speed * 4, 20));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  renderParams(DP[algoSelect.value]);
  loadDP();

  algoSelect.addEventListener('change', () => { renderParams(DP[algoSelect.value]); loadDP(); });
  document.getElementById('applyBtn').addEventListener('click', loadDP);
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
