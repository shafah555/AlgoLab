// ---------------------------------------------------------------
// AlgoLab · Bit Manipulation Visualizer
// ---------------------------------------------------------------

function bin(v, width) { return v.toString(2).padStart(width, '0'); }
function bitsRowHTML(value, width, flipIdx) {
  const s = bin(value, width);
  return `<div class="bit-row">${s.split('').map((b, i) => {
    let cls = 'bit-cell';
    if (b === '1') cls += ' one';
    if (flipIdx !== null && flipIdx !== undefined && i === flipIdx) cls += ' flip';
    return `<div class="${cls}">${b}</div>`;
  }).join('')}</div>`;
}

const BIT_ALGOS = {
  countbits: {
    label: 'Count Set Bits (Brian Kernighan)',
    explain: 'Want to count how many 1s are in a number\'s binary form? The trick n & (n-1) always erases exactly the lowest 1-bit in one step. Keep doing that and counting how many times it takes until the number becomes zero.',
    complexity: { time: 'O(popcount)', space: 'O(1)', notes: 'loops once per set bit, not per bit' },
    pseudocode: ['count = 0', 'while n > 0:', '  n = n & (n-1)   // clears lowest set bit', '  count++', 'return count'],
    params: [{ key: 'n', label: 'n', type: 'range', min: 0, max: 255, value: 173 }],
    run({ n }) {
      const width = 8;
      const frames = []; let cur = n, count = 0;
      frames.push({ value: cur, flip: null, count, note: `Start: n = ${cur} (binary ${bin(cur, width)}).`, line: 0 });
      while (cur > 0) {
        const cleared = cur & (cur - 1);
        const diff = cur ^ cleared;
        const idx = width - 1 - Math.round(Math.log2(diff));
        count++;
        frames.push({ value: cur, flip: idx, count, note: `n & (n-1): clear the lowest set bit → ${cleared}.`, line: 2 });
        cur = cleared;
        frames.push({ value: cur, flip: null, count, note: `Now n = ${cur}. Set bits counted so far: ${count}.`, line: 3 });
      }
      frames.push({ value: cur, flip: null, count, note: `Done — ${n} has ${count} set bit(s).`, line: 4, found: true });
      return frames;
    },
    render(f, stage) {
      stage.innerHTML = `${bitsRowHTML(f.value, 8, f.flip)}<p style="font-family:var(--font-mono);color:var(--ink-soft)">Set bits counted: <b style="color:var(--ink)">${f.count}</b></p>`;
    }
  },

  singlenumber: {
    label: 'Single Number (XOR)',
    explain: 'Every number in the list appears twice, except one. XOR-ing a number with itself always cancels to zero, and XOR-ing with zero changes nothing — so if you XOR every number together, all the pairs cancel out and only the lonely number survives.',
    complexity: { time: 'O(n)', space: 'O(1)', notes: 'no hash map needed' },
    pseudocode: ['result = 0', 'for each num: result ^= num', '// every pair of duplicates cancels to 0', 'return result'],
    params: [{ key: 'nums', label: 'Numbers', type: 'text', value: '4, 7, 4, 2, 9, 7, 2' }],
    run({ nums }) {
      const arr = nums.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n) && n >= 0 && n <= 63).slice(0, 10);
      const width = 6;
      const frames = []; let acc = 0;
      frames.push({ arr, idx: -1, acc, note: `Start with running XOR = 0.`, line: 0 });
      arr.forEach((v, i) => {
        acc ^= v;
        frames.push({ arr, idx: i, acc, note: `XOR in ${v} (binary ${bin(v, width)}) → running result ${acc}.`, line: 1 });
      });
      frames.push({ arr, idx: -1, acc, note: `Done — duplicates cancelled out. The single number is ${acc}.`, line: 3, found: true });
      return frames;
    },
    render(f, stage) {
      const chips = `<div class="chip-row">${f.arr.map((v, i) => `<div class="chip${i === f.idx ? ' current' : i < f.idx ? ' include' : ''}">${v}</div>`).join('')}</div>`;
      stage.innerHTML = `${chips}<div style="margin-top:14px">${bitsRowHTML(f.acc, 6, null)}</div><p style="font-family:var(--font-mono);color:var(--ink-soft);margin-top:6px">Running XOR: <b style="color:var(--ink)">${f.acc}</b></p>`;
    }
  },

  graycode: {
    label: 'Generate Gray Code',
    explain: 'A Gray code is a sequence of binary numbers where each one differs from the last by exactly one flipped bit. The trick: take a regular counting number i, and compute i XOR (i shifted right by one) — that single formula produces the whole sequence.',
    complexity: { time: 'O(2^k)', space: 'O(2^k)', notes: 'k = number of bits' },
    pseudocode: ['for i from 0 to 2^k - 1:', '  gray = i ^ (i >> 1)', '// consecutive codes differ by exactly one bit'],
    params: [{ key: 'k', label: 'Bits', type: 'range', min: 2, max: 5, value: 3 }],
    run({ k }) {
      const n = 1 << k;
      const frames = []; let prevGray = null;
      for (let i = 0; i < n; i++) {
        const gray = i ^ (i >> 1);
        let flip = null;
        if (prevGray !== null) { const diff = gray ^ prevGray; flip = k - 1 - Math.round(Math.log2(diff)); }
        frames.push({ i, gray, k, flip, note: `i=${i}: gray = i ^ (i>>1) = ${bin(gray, k)}.`, line: 1 });
        prevGray = gray;
      }
      frames.push({ i: n - 1, gray: prevGray, k, flip: null, note: `Done — ${n} Gray code words generated, each one bit-flip apart.`, line: 2, found: true });
      return frames;
    },
    render(f, stage) {
      stage.innerHTML = `<p style="font-family:var(--font-mono);color:var(--ink-soft);margin-bottom:8px">i = ${f.i}</p>${bitsRowHTML(f.gray, f.k, f.flip)}`;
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
    return `<label for="p_${p.key}">${p.label}</label><input type="text" id="p_${p.key}" value="${p.value}" style="width:210px" />`;
  }).join('');
}
function readParams(algo) {
  const out = {};
  algo.params.forEach(p => { const el = document.getElementById('p_' + p.key); out[p.key] = p.type === 'range' ? parseInt(el.value, 10) : el.value; });
  return out;
}

function loadBits() {
  pause();
  const algo = BIT_ALGOS[algoSelect.value];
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

function render() {
  const f = frames[cursor];
  if (!f) return;
  BIT_ALGOS[algoSelect.value].render(f, stage);
  stepCount.textContent = `Step ${cursor + 1} / ${frames.length}`;
  noteEl.textContent = f.note || '\u00A0';
  progressBar.style.width = `${((cursor + 1) / frames.length) * 100}%`;
  if (f.line !== undefined) {
    const lines = pseudoEl.querySelectorAll('.pline');
    lines.forEach(l => l.classList.remove('active-line'));
    if (lines[f.line]) lines[f.line].classList.add('active-line');
  }
}

function step(dir) { pause(); cursor = Math.min(Math.max(cursor + dir, 0), frames.length - 1); render(); }
function play() { if (playing) return; playing = true; document.getElementById('playBtn').textContent = '⏸ Pause'; tick(); }
function tick() {
  if (!playing) return;
  if (cursor >= frames.length - 1) { pause(); return; }
  cursor++; render();
  const speed = parseInt(speedInput.value, 10);
  playTimer = setTimeout(tick, Math.max(560 - speed * 4, 30));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  renderParams(BIT_ALGOS[algoSelect.value]);
  loadBits();

  algoSelect.addEventListener('change', () => { renderParams(BIT_ALGOS[algoSelect.value]); loadBits(); });
  document.getElementById('applyBtn').addEventListener('click', loadBits);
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
