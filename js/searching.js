function frame(arr, opts = {}) {
  return {
    arr: arr.slice(),
    compare: opts.compare ?? null,
    excluded: opts.excluded || [],
    found: opts.found ?? null,
    line: opts.line ?? 0,
    note: opts.note || '',
  };
}

const SEARCHES = {
  linear: {
    label: 'Linear Search',
    explain: 'Check every item one by one, left to right, until you find what you\'re looking for (or run out of items). Simple and always works, but slow on a long list — like reading a book page by page for one word.',
    complexity: { best: 'O(1)', avg: 'O(n)', worst: 'O(n)', space: 'O(1)' },
    pseudocode: ['for i from 0 to n-1', '  if arr[i] == target', '    return i', 'return -1'],
    needsSorted: false,
    run(arr, target) {
      const frames = [];
      for (let i = 0; i < arr.length; i++) {
        frames.push(frame(arr, { compare: i, line: 1, note: `Checking index ${i} (${arr[i]})` }));
        if (arr[i] === target) {
          frames.push(frame(arr, { found: i, line: 2, note: `Found ${target} at index ${i}!` }));
          return frames;
        }
      }
      frames.push(frame(arr, { line: 3, note: `${target} is not in the array.` }));
      return frames;
    }
  },
  binary: {
    label: 'Binary Search',
    explain: 'Only works on a sorted list. Check the middle item: too big? the answer must be in the left half. Too small? it\'s in the right half. Throw away the half that can\'t contain it and repeat — like guessing a number 1–100 by always asking "higher or lower?"',
    complexity: { best: 'O(1)', avg: 'O(log n)', worst: 'O(log n)', space: 'O(1)' },
    pseudocode: ['lo=0, hi=n-1', 'while lo <= hi', '  mid = (lo+hi)/2', '  if arr[mid]==target: return mid', '  elif arr[mid] < target: lo = mid+1', '  else: hi = mid-1'],
    needsSorted: true,
    run(arr, target) {
      const frames = []; let lo = 0, hi = arr.length - 1;
      const excludedAll = () => { const e = []; for (let k = 0; k < arr.length; k++) if (k < lo || k > hi) e.push(k); return e; };
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        frames.push(frame(arr, { compare: mid, excluded: excludedAll(), line: 3, note: `Checking middle index ${mid} (${arr[mid]})` }));
        if (arr[mid] === target) { frames.push(frame(arr, { found: mid, excluded: excludedAll(), line: 3, note: `Found ${target} at index ${mid}!` })); return frames; }
        else if (arr[mid] < target) { lo = mid + 1; frames.push(frame(arr, { excluded: excludedAll(), line: 4, note: `${arr[mid]} < ${target} → search right half` })); }
        else { hi = mid - 1; frames.push(frame(arr, { excluded: excludedAll(), line: 5, note: `${arr[mid]} > ${target} → search left half` })); }
      }
      frames.push(frame(arr, { excluded: arr.map((_, i) => i), line: 6, note: `${target} is not in the array.` }));
      return frames;
    }
  },
  jump: {
    label: 'Jump Search',
    explain: 'Also needs a sorted list. Instead of checking one item at a time, jump forward in fixed-size blocks until you jump past the target, then walk backward one step at a time within that block — a middle ground between Linear and Binary Search.',
    complexity: { best: 'O(1)', avg: 'O(√n)', worst: 'O(√n)', space: 'O(1)' },
    pseudocode: ['step = √n', 'jump ahead while arr[min(step,n)-1] < target', 'linear scan within that block'],
    needsSorted: true,
    run(arr, target) {
      const frames = []; const n = arr.length; const step = Math.max(Math.floor(Math.sqrt(n)), 1);
      let prev = 0, curr = step;
      while (curr < n && arr[Math.min(curr, n) - 1] < target) {
        frames.push(frame(arr, { compare: Math.min(curr, n) - 1, line: 1, note: `Block boundary ${Math.min(curr, n) - 1} too small — jump ahead` }));
        prev = curr; curr += step;
      }
      for (let i = prev; i < Math.min(curr, n); i++) {
        frames.push(frame(arr, { compare: i, line: 2, note: `Scanning block at index ${i}` }));
        if (arr[i] === target) { frames.push(frame(arr, { found: i, line: 2, note: `Found ${target} at index ${i}!` })); return frames; }
        if (arr[i] > target) break;
      }
      frames.push(frame(arr, { line: 2, note: `${target} is not in the array.` }));
      return frames;
    }
  },
};

let frames = [], cursor = 0, playing = false, playTimer = null;

const stage = document.getElementById('stage');
const algoSelect = document.getElementById('algoSelect');
const sizeInput = document.getElementById('sizeInput');
const speedInput = document.getElementById('speedInput');
const targetInput = document.getElementById('targetInput');
const stepCount = document.getElementById('stepCount');
const noteEl = document.getElementById('note');
const progressBar = document.getElementById('progressBar');
const pseudoEl = document.getElementById('pseudocode');
const complexityEl = document.getElementById('complexityGrid');

let currentArray = [];

function randomArray(size, sorted) {
  const a = Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
  return sorted ? a.sort((x, y) => x - y) : a;
}

function loadSearch() {
  pause();
  const key = algoSelect.value;
  const algo = SEARCHES[key];
  currentArray = randomArray(parseInt(sizeInput.value, 10), algo.needsSorted);
  let target = parseInt(targetInput.value, 10);
  if (isNaN(target)) target = currentArray[Math.floor(Math.random() * currentArray.length)];
  targetInput.value = target;
  frames = algo.run(currentArray, target);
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
  complexityEl.innerHTML = `<div><b>${c.best}</b><span>Best</span></div><div><b>${c.avg}</b><span>Average</span></div><div><b>${c.worst}</b><span>Worst</span></div>`;
}
function renderExplain(t) { const el = document.getElementById('easyAlgoText'); if (el) el.innerHTML = t || '—'; }

function render() {
  const f = frames[cursor];
  if (!f) return;
  const max = Math.max(...f.arr, 1);
  stage.innerHTML = f.arr.map((v, i) => {
    let cls = 'bar';
    if (f.excluded.includes(i)) cls += ' excluded';
    if (f.compare === i) cls += ' compare';
    if (f.found === i) cls += ' found';
    const h = Math.max((v / max) * 260, 6);
    return `<div class="${cls}" style="height:${h}px"><span>${v}</span></div>`;
  }).join('');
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
  playTimer = setTimeout(tick, Math.max(750 - speed * 6, 40));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  algoSelect.addEventListener('change', loadSearch);
  sizeInput.addEventListener('change', loadSearch);
  targetInput.addEventListener('change', loadSearch);
  document.getElementById('shuffleBtn').addEventListener('click', () => { targetInput.value = ''; loadSearch(); showToast('New array generated'); });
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
  loadSearch();
});
