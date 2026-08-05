// ---------------------------------------------------------------
// AlgoLab · Math & Number Theory Visualizer
// ---------------------------------------------------------------

const MATH_ALGOS = {
  gcd: {
    label: 'Euclidean GCD',
    explain: 'To find the biggest number that divides two numbers evenly, repeatedly replace the bigger number with the remainder of dividing it by the smaller one, until one of them hits zero. What\'s left is the answer — a trick that\'s been used since ancient Greece.',
    complexity: { time: 'O(log min(a,b))', space: 'O(1)', notes: 'iterative' },
    pseudocode: ['while b != 0:', '  a, b = b, a mod b', 'return a'],
    params: [
      { key: 'a', label: 'a', type: 'range', min: 2, max: 500, value: 252 },
      { key: 'b', label: 'b', type: 'range', min: 2, max: 500, value: 105 },
    ],
    run({ a, b }) {
      const frames = []; const steps = [];
      steps.push(`gcd(${a}, ${b})`);
      frames.push({ type: 'steps', steps: steps.slice(), current: 0, note: `Start with gcd(${a}, ${b}).`, line: 0 });
      while (b !== 0) {
        const r = a % b;
        steps.push(`gcd(${b}, ${r})  ·  since ${a} = ${Math.floor(a / b)}×${b} + ${r}`);
        frames.push({ type: 'steps', steps: steps.slice(), current: steps.length - 1, note: `${a} mod ${b} = ${r} → gcd(${a},${b}) becomes gcd(${b},${r})`, line: 1 });
        a = b; b = r;
      }
      frames.push({ type: 'steps', steps: [...steps, `gcd = ${a}`], current: steps.length, note: `b reached 0 — the GCD is ${a}.`, line: 2 });
      return frames;
    }
  },

  sieve: {
    label: 'Sieve of Eratosthenes',
    explain: 'Write out every number up to N. Starting from 2, cross out every multiple of it (4, 6, 8...), then move to the next number that\'s still standing and cross out its multiples too. Whatever survives the crossing-out is prime.',
    complexity: { time: 'O(n log log n)', space: 'O(n)', notes: 'classic prime sieve' },
    pseudocode: ['mark 0,1 as not prime', 'for i from 2 to √n:', '  if i not marked composite:', '    mark all multiples of i as composite'],
    params: [{ key: 'n', label: 'Up to n', type: 'range', min: 20, max: 150, value: 80 }],
    run({ n }) {
      const composite = new Array(n + 1).fill(false);
      const frames = [];
      for (let i = 2; i * i <= n; i++) {
        frames.push({ type: 'grid', n, composite: composite.slice(), current: i, note: `Checking ${i}...`, line: 2 });
        if (!composite[i]) {
          for (let j = i * i; j <= n; j += i) {
            composite[j] = true;
            frames.push({ type: 'grid', n, composite: composite.slice(), current: j, note: `Marking ${j} as composite (multiple of ${i}).`, line: 3 });
          }
        }
      }
      frames.push({ type: 'grid', n, composite: composite.slice(), current: null, done: true, note: `Done — every unmarked number from 2 to ${n} is prime.`, line: 3 });
      return frames;
    }
  },

  fastpow: {
    label: 'Fast Exponentiation',
    explain: 'To compute a big power like 3^16, instead of multiplying by 3 sixteen times, just keep squaring: 3→9→81→6561→... — each squaring doubles the exponent you\'ve covered, so it takes only a handful of steps instead of thousands.',
    complexity: { time: 'O(log exp)', space: 'O(1)', notes: 'halve-and-square' },
    pseudocode: ['result = 1', 'while exp > 0:', '  if exp is odd: result *= base', '  base = base², exp = exp // 2', 'return result'],
    params: [
      { key: 'base', label: 'Base', type: 'range', min: 2, max: 5, value: 3 },
      { key: 'exp', label: 'Exponent', type: 'range', min: 2, max: 14, value: 9 },
    ],
    run({ base, exp }) {
      const frames = []; const steps = [];
      let result = 1, b = base, e = exp;
      steps.push(`result=1, base=${b}, exp=${e}`);
      frames.push({ type: 'steps', steps: steps.slice(), current: 0, note: `Start: result=1, base=${b}, exp=${e}.`, line: 0 });
      while (e > 0) {
        if (e % 2 === 1) {
          result *= b;
          steps.push(`exp ${e} is odd → result *= base → result=${result}`);
          frames.push({ type: 'steps', steps: steps.slice(), current: steps.length - 1, note: `exp ${e} is odd — multiply result by base → ${result}.`, line: 2 });
        }
        const nb = b * b, ne = Math.floor(e / 2);
        steps.push(`square base: ${b}²=${nb}  ·  halve exp: ${e}→${ne}`);
        frames.push({ type: 'steps', steps: steps.slice(), current: steps.length - 1, note: `Square the base (${b}→${nb}) and halve the exponent (${e}→${ne}).`, line: 3 });
        b = nb; e = ne;
      }
      frames.push({ type: 'steps', steps: [...steps, `result = ${result}`], current: steps.length, note: `Exponent reached 0 — final result: ${result}.`, line: 4 });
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
  paramGroup.innerHTML = algo.params.map(p => `<label for="p_${p.key}">${p.label}</label><input type="range" id="p_${p.key}" min="${p.min}" max="${p.max}" value="${p.value}" />`).join('');
}
function readParams(algo) {
  const out = {};
  algo.params.forEach(p => { out[p.key] = parseInt(document.getElementById('p_' + p.key).value, 10); });
  return out;
}

function loadMath() {
  pause();
  const algo = MATH_ALGOS[algoSelect.value];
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
  if (f.type === 'steps') {
    stage.innerHTML = `<div class="step-list" style="width:100%;max-width:560px">${f.steps.map((s, i) => `<div class="step-item ${i === f.current ? 'active' : i < f.current ? 'done' : ''}">${s}</div>`).join('')}</div>`;
  } else if (f.type === 'grid') {
    let html = '<div class="num-grid">';
    for (let i = 2; i <= f.n; i++) {
      let cls = 'num-cell';
      if (i === f.current) cls += ' current';
      else if (f.composite[i]) cls += ' composite';
      else if (f.done) cls += ' prime';
      html += `<div class="${cls}">${i}</div>`;
    }
    html += '</div>';
    stage.innerHTML = html;
  }
  stepCount.textContent = `Step ${cursor + 1} / ${frames.length}`;
  noteEl.textContent = f.note || '\u00A0';
  progressBar.style.width = `${((cursor + 1) / frames.length) * 100}%`;
  const lines = pseudoEl.querySelectorAll('.pline');
  lines.forEach(l => l.classList.remove('active-line'));
  if (f.line !== undefined && lines[f.line]) lines[f.line].classList.add('active-line');
}

function step(dir) { pause(); cursor = Math.min(Math.max(cursor + dir, 0), frames.length - 1); render(); }
function play() { if (playing) return; playing = true; document.getElementById('playBtn').textContent = '⏸ Pause'; tick(); }
function tick() {
  if (!playing) return;
  if (cursor >= frames.length - 1) { pause(); return; }
  cursor++; render();
  const speed = parseInt(speedInput.value, 10);
  playTimer = setTimeout(tick, Math.max(420 - speed * 3, 15));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  renderParams(MATH_ALGOS[algoSelect.value]);
  loadMath();

  algoSelect.addEventListener('change', () => { renderParams(MATH_ALGOS[algoSelect.value]); loadMath(); });
  document.getElementById('applyBtn').addEventListener('click', loadMath);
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
