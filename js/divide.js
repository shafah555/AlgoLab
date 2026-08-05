// ---------------------------------------------------------------
// AlgoLab · Divide & Conquer Visualizer
// ---------------------------------------------------------------

const DIVIDE = {
  quickselect: {
    label: 'Quickselect (Kth Smallest)',
    explain: 'Want the 4th-smallest item without fully sorting the list? Pick a pivot, split the list into smaller/bigger, and only keep recursing into whichever half actually contains the answer — throwing the other half away completely, unexamined.',
    complexity: { time: 'O(n) avg', space: 'O(1)', notes: 'O(n²) worst case' },
    pseudocode: ['partition around a pivot (Lomuto)', 'if pivot index == k: done', 'else recurse into the half containing k', '(never touches the other half again)'],
    type: 'bars',
    params: [
      { key: 'nums', label: 'Array', type: 'text', value: '29, 10, 14, 37, 3, 8, 41, 19, 25' },
      { key: 'k', label: 'k (1-indexed)', type: 'range', min: 1, max: 9, value: 4 },
    ],
    run({ nums, k }) {
      const arr = nums.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n)).slice(0, 12);
      const kIdx = Math.min(Math.max(k, 1), arr.length) - 1;
      const frames = [];
      const mk = (lo, hi, pivot, compare, swap, note, line, found) => frames.push({ arr: arr.slice(), lo, hi, pivot, compare, swap, note, line, found: !!found });
      function partition(lo, hi) {
        const pivotVal = arr[hi];
        let i = lo;
        for (let j = lo; j < hi; j++) {
          mk(lo, hi, hi, [j], [], `Compare arr[${j}]=${arr[j]} with pivot ${pivotVal}.`, 0);
          if (arr[j] < pivotVal) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            mk(lo, hi, hi, [], [i, j], `${arr[i]} < pivot — swap into position ${i}.`, 0);
            i++;
          }
        }
        [arr[i], arr[hi]] = [arr[hi], arr[i]];
        mk(lo, hi, i, [], [i, hi], `Pivot settles at its sorted position: index ${i}.`, 1);
        return i;
      }
      function select(lo, hi) {
        if (lo === hi) { mk(lo, hi, lo, [], [], `Range collapsed — arr[${lo}]=${arr[lo]} is the answer.`, 2, true); return; }
        const p = partition(lo, hi);
        if (p === kIdx) { mk(lo, hi, p, [], [], `Pivot index ${p} matches k=${k} — found it: ${arr[p]}!`, 2, true); return; }
        if (kIdx < p) { mk(lo, hi, p, [], [], `k=${k} is left of pivot index ${p} — recurse left only.`, 3); select(lo, p - 1); }
        else { mk(lo, hi, p, [], [], `k=${k} is right of pivot index ${p} — recurse right only.`, 3); select(p + 1, hi); }
      }
      select(0, arr.length - 1);
      return frames;
    },
    render(f, stage) {
      const max = Math.max(...f.arr, 1);
      stage.innerHTML = f.arr.map((v, i) => {
        let cls = 'bar';
        if (i < f.lo || i > f.hi) cls += ' excluded';
        if (f.compare.includes(i)) cls += ' compare';
        if (f.swap.includes(i)) cls += ' swap';
        if (f.pivot === i) cls += ' pivot';
        if (f.found && f.pivot === i) cls += ' found';
        const h = Math.max((v / max) * 260, 6);
        return `<div class="${cls}" style="height:${h}px"><span>${v}</span></div>`;
      }).join('');
    }
  },

  closestpair: {
    label: 'Closest Pair of Points',
    explain: 'Find the two closest dots on a map. Split the map in half, solve each half separately, then only double-check the narrow strip of dots straddling the middle line — because the true closest pair can only be missed if it crosses that boundary.',
    complexity: { time: 'O(n log n)', space: 'O(n)', notes: 'vs O(n²) brute force' },
    pseudocode: ['sort points by x', 'split in half, solve each side recursively', 'take the smaller of the two best distances = d', 'check the strip within d of the midline for a closer pair'],
    type: 'geo',
    params: [{ key: 'seed', label: 'Point set', type: 'select', options: [['a', 'Set A'], ['b', 'Set B']], value: 'a' }],
    run({ seed }) {
      const sets = {
        a: [[40,60],[70,220],[110,90],[150,260],[180,40],[210,150],[250,300],[270,70],[300,200],[330,110]],
        b: [[20,150],[60,40],[95,280],[130,120],[160,200],[190,60],[230,240],[260,140],[300,40],[320,270]],
      };
      const pts = sets[seed].map(([x, y]) => ({ x, y }));
      const frames = [];
      const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
      const mk = (pair, splitX, note, found) => frames.push({ points: pts, pair, splitX, note, found: !!found });
      const sorted = pts.slice().sort((a, b) => a.x - b.x);
      function bruteForce(arr) {
        let best = Infinity, pair = null;
        for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) {
          mk([arr[i], arr[j]], null, `Brute-force check: (${arr[i].x},${arr[i].y}) ↔ (${arr[j].x},${arr[j].y}).`);
          const d = dist(arr[i], arr[j]);
          if (d < best) { best = d; pair = [arr[i], arr[j]]; }
        }
        return { best, pair };
      }
      function solve(arr) {
        if (arr.length <= 3) return bruteForce(arr);
        const mid = Math.floor(arr.length / 2);
        const midX = arr[mid].x;
        mk(null, midX, `Split at x=${midX} — solve left and right halves recursively.`);
        const L = solve(arr.slice(0, mid)), R = solve(arr.slice(mid));
        let { best, pair } = L.best < R.best ? L : R;
        mk(pair, midX, `Best distance from either half so far: ${best.toFixed(1)}.`);
        const strip = arr.filter(p => Math.abs(p.x - midX) < best).sort((a, b) => a.y - b.y);
        for (let i = 0; i < strip.length; i++) {
          for (let j = i + 1; j < strip.length && (strip[j].y - strip[i].y) < best; j++) {
            mk([strip[i], strip[j]], midX, `Checking strip pair near the split line.`);
            const d = dist(strip[i], strip[j]);
            if (d < best) { best = d; pair = [strip[i], strip[j]]; }
          }
        }
        return { best, pair };
      }
      const result = solve(sorted);
      mk(result.pair, null, `Closest pair distance: ${result.best.toFixed(1)}.`, true);
      return frames;
    },
    render(f, stage) {
      const inPair = (p) => f.pair && f.pair.some(q => q.x === p.x && q.y === p.y);
      let html = `<svg class="scatter-svg" viewBox="0 0 360 320">`;
      if (f.splitX !== null && f.splitX !== undefined) html += `<line class="geo-line active" x1="${f.splitX}" y1="0" x2="${f.splitX}" y2="320" stroke-dasharray="6 5"/>`;
      if (f.pair) html += `<line class="${f.found ? 'geo-line hull' : 'geo-line active'}" x1="${f.pair[0].x}" y1="${f.pair[0].y}" x2="${f.pair[1].x}" y2="${f.pair[1].y}"/>`;
      f.points.forEach(p => { html += `<circle class="pt${inPair(p) ? ' hull' : ''}" cx="${p.x}" cy="${p.y}" r="6"/>`; });
      html += `</svg>`;
      stage.innerHTML = html;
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
    return `<label for="p_${p.key}">${p.label}</label><input type="text" id="p_${p.key}" value="${p.value}" style="width:230px" />`;
  }).join('');
}
function readParams(algo) {
  const out = {};
  algo.params.forEach(p => { const el = document.getElementById('p_' + p.key); out[p.key] = p.type === 'range' ? parseInt(el.value, 10) : el.value; });
  return out;
}

function loadDivide() {
  pause();
  const algo = DIVIDE[algoSelect.value];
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
  DIVIDE[algoSelect.value].render(f, stage);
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
  playTimer = setTimeout(tick, Math.max(480 - speed * 4, 20));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  renderParams(DIVIDE[algoSelect.value]);
  loadDivide();

  algoSelect.addEventListener('change', () => { renderParams(DIVIDE[algoSelect.value]); loadDivide(); });
  document.getElementById('applyBtn').addEventListener('click', loadDivide);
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
