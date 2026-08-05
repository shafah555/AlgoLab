// ---------------------------------------------------------------
// AlgoLab · String Algorithms Visualizer
// A frame is one moment in the search: where the pattern window
// sits (shift), which pair of characters is being compared (j),
// and whether that comparison matched, mismatched, or completed
// a full match.
// ---------------------------------------------------------------

function computeLPS(pattern) {
  const m = pattern.length;
  const lps = new Array(m).fill(0);
  let len = 0, i = 1;
  while (i < m) {
    if (pattern[i] === pattern[len]) { len++; lps[i] = len; i++; }
    else if (len !== 0) { len = lps[len - 1]; }
    else { lps[i] = 0; i++; }
  }
  return lps;
}

const STR_ALGOS = {
  naive: {
    label: 'Naive Pattern Matching',
    explain: 'Slide the pattern across the text one position at a time, and at each position check every character. It\'s the most straightforward way to search — like scanning a sentence letter by letter looking for a specific word, restarting the comparison at every new starting point.',
    complexity: { time: 'O(n·m)', space: 'O(1)', notes: 'checks every alignment' },
    pseudocode: ['for s from 0 to n-m', '  for j from 0 to m-1', '    if text[s+j] != pattern[j]: break', '  if j == m: record match at s'],
    run(text, pattern) {
      const n = text.length, m = pattern.length;
      const frames = []; const matches = [];
      for (let s = 0; s <= n - m; s++) {
        let j = 0, broke = false;
        while (j < m) {
          frames.push({ shift: s, j, matches: matches.slice(), state: 'compare', note: `Shift ${s}: compare text[${s + j}]='${text[s + j]}' with pattern[${j}]='${pattern[j]}'.`, line: 1 });
          if (text[s + j] !== pattern[j]) { frames.push({ shift: s, j, matches: matches.slice(), state: 'mismatch', note: `Mismatch at shift ${s} — slide pattern one step right.`, line: 2 }); broke = true; break; }
          j++;
        }
        if (!broke) { matches.push(s); frames.push({ shift: s, j: m - 1, matches: matches.slice(), state: 'match', note: `Full match at index ${s}!`, line: 3 }); }
      }
      frames.push({ shift: Math.max(n - m, 0), j: 0, matches: matches.slice(), state: null, note: `Done — ${matches.length} match(es) found.`, line: 3 });
      return { frames, matches };
    }
  },
  kmp: {
    label: 'KMP (Knuth-Morris-Pratt)',
    explain: 'A smarter slide: when a mismatch happens, KMP already knows (from a precomputed table) how much of the pattern it can skip re-checking, because it remembers what it already matched. It never re-examines a text character it\'s already looked at.',
    complexity: { time: 'O(n+m)', space: 'O(m)', notes: 'LPS table avoids re-checking' },
    pseudocode: ['lps = failure table of pattern', 'i=0, j=0', 'if text[i]==pattern[j]: i++, j++', 'else if j>0: j = lps[j-1]', 'else: i++'],
    run(text, pattern) {
      const m = pattern.length, n = text.length;
      const lps = computeLPS(pattern);
      const frames = []; const matches = [];
      let i = 0, j = 0;
      while (i < n) {
        frames.push({ shift: i - j, j, matches: matches.slice(), state: 'compare', note: `Compare text[${i}]='${text[i]}' with pattern[${j}]='${pattern[j]}'.`, line: 2, lps });
        if (text[i] === pattern[j]) {
          i++; j++;
          if (j === m) { matches.push(i - j); frames.push({ shift: i - j, j: j - 1, matches: matches.slice(), state: 'match', note: `Match at index ${i - j}! Resume using lps[${j - 1}]=${lps[j - 1]}.`, line: 3, lps }); j = lps[j - 1]; }
        } else if (j !== 0) {
          frames.push({ shift: i - j, j, matches: matches.slice(), state: 'mismatch', note: `Mismatch — jump using lps[${j - 1}]=${lps[j - 1]}, no need to recheck those chars.`, line: 3, lps });
          j = lps[j - 1];
        } else {
          frames.push({ shift: i - j, j, matches: matches.slice(), state: 'mismatch', note: `Mismatch at pattern start — advance text by one.`, line: 4, lps });
          i++;
        }
      }
      frames.push({ shift: Math.max(n - m, 0), j: 0, matches: matches.slice(), state: null, note: `Done — ${matches.length} match(es) found.`, line: 4, lps });
      return { frames, matches, lps };
    }
  },
  rabinkarp: {
    label: 'Rabin-Karp',
    explain: 'Instead of comparing letter by letter, turn each window of text into a single "fingerprint" number (a hash) and compare fingerprints first — like comparing barcode numbers instead of unpacking every box. Only when fingerprints match does it double-check the actual letters.',
    complexity: { time: 'O(n+m) avg', space: 'O(1)', notes: 'O(n·m) worst case on hash collisions' },
    pseudocode: ['patHash = hash(pattern)', 'for each window: compute rolling hash', '  if hash matches: verify chars one by one', '  slide window, update hash in O(1)'],
    run(text, pattern) {
      const n = text.length, m = pattern.length;
      const base = 256, mod = 101;
      let patHash = 0, txtHash = 0, h = 1;
      for (let i = 0; i < m - 1; i++) h = (h * base) % mod;
      for (let i = 0; i < m; i++) { patHash = (base * patHash + pattern.charCodeAt(i)) % mod; txtHash = (base * txtHash + text.charCodeAt(i)) % mod; }
      const frames = []; const matches = [];
      for (let s = 0; s <= n - m; s++) {
        frames.push({ shift: s, j: -1, matches: matches.slice(), state: null, note: `Window at ${s}: rolling hash ${txtHash} vs pattern hash ${patHash}.`, line: 1, hashInfo: { txtHash, patHash } });
        if (patHash === txtHash) {
          let ok = true;
          for (let j = 0; j < m; j++) {
            frames.push({ shift: s, j, matches: matches.slice(), state: 'compare', note: `Hashes match — verifying char ${j}: '${text[s + j]}' vs '${pattern[j]}'.`, line: 2, hashInfo: { txtHash, patHash } });
            if (text[s + j] !== pattern[j]) { ok = false; frames.push({ shift: s, j, matches: matches.slice(), state: 'mismatch', note: `Hash collision — chars differ, not a real match.`, line: 2, hashInfo: { txtHash, patHash } }); break; }
          }
          if (ok) { matches.push(s); frames.push({ shift: s, j: m - 1, matches: matches.slice(), state: 'match', note: `Verified match at index ${s}!`, line: 2, hashInfo: { txtHash, patHash } }); }
        }
        if (s < n - m) { txtHash = (base * (txtHash - text.charCodeAt(s) * h) + text.charCodeAt(s + m)) % mod; if (txtHash < 0) txtHash += mod; }
      }
      frames.push({ shift: Math.max(n - m, 0), j: -1, matches: matches.slice(), state: null, note: `Done — ${matches.length} match(es) found.`, line: 3 });
      return { frames, matches };
    }
  },
};

let frames = [], cursor = 0, playing = false, playTimer = null;
let curText = '', curPattern = '';

const stage = document.getElementById('stage');
const textInput = document.getElementById('textInput');
const patternInput = document.getElementById('patternInput');
const algoSelect = document.getElementById('algoSelect');
const speedInput = document.getElementById('speedInput');
const stepCount = document.getElementById('stepCount');
const noteEl = document.getElementById('note');
const progressBar = document.getElementById('progressBar');
const pseudoEl = document.getElementById('pseudocode');
const complexityEl = document.getElementById('complexityGrid');
const extraTitle = document.getElementById('extraTitle');
const extraText = document.getElementById('extraText');

function loadSearch() {
  pause();
  curText = textInput.value.toUpperCase().slice(0, 30) || 'ABABDABABCABAB';
  curPattern = patternInput.value.toUpperCase().slice(0, 10) || 'ABAB';
  const algo = STR_ALGOS[algoSelect.value];
  const result = algo.run(curText, curPattern);
  frames = result.frames;
  cursor = 0;
  renderPseudocode(algo.pseudocode);
  renderComplexity(algo.complexity);
  renderExplain(algo.explain);
  extraTitle.textContent = algoSelect.value === 'kmp' ? 'LPS (failure) table' : 'Matches found';
  render();
}
function renderPseudocode(lines) { pseudoEl.innerHTML = lines.map((l, i) => `<span class="pline" data-i="${i}">${l.replace(/</g, '&lt;')}</span>`).join('\n'); }
function renderComplexity(c) { complexityEl.innerHTML = `<div><b>${c.time}</b><span>Time</span></div><div><b>${c.space}</b><span>Space</span></div><div><b style="font-size:.66rem">${c.notes}</b><span>Notes</span></div>`; }

function renderExplain(t) { const el = document.getElementById('easyAlgoText'); if (el) el.innerHTML = t || '—'; }

function render() {
  const f = frames[cursor];
  if (!f) return;
  const m = curPattern.length;
  let idxRow = '', textRow = '', patRow = '';
  for (let i = 0; i < curText.length; i++) idxRow += `<div class="char-cell idx">${i}</div>`;
  for (let i = 0; i < curText.length; i++) {
    let cls = 'char-cell';
    const inWindow = i >= f.shift && i < f.shift + m;
    const withinMatch = f.matches.some(s => i >= s && i < s + m);
    if (withinMatch) cls += ' match';
    if (inWindow && i === f.shift + f.j) {
      if (f.state === 'compare') cls += ' compare';
      if (f.state === 'mismatch') cls += ' mismatch';
      if (f.state === 'match') cls += ' found';
    }
    textRow += `<div class="${cls}">${curText[i]}</div>`;
  }
  for (let i = 0; i < curText.length; i++) {
    if (i < f.shift || i >= f.shift + m) { patRow += `<div class="char-cell ghost"> </div>`; continue; }
    const j = i - f.shift;
    let cls = 'char-cell';
    if (j === f.j) { if (f.state === 'compare') cls += ' compare'; if (f.state === 'mismatch') cls += ' mismatch'; if (f.state === 'match') cls += ' found'; }
    patRow += `<div class="${cls}">${curPattern[j]}</div>`;
  }
  stage.innerHTML = `
    <div class="string-track">${idxRow}</div>
    <div class="string-track">${textRow}</div>
    <div class="string-track">${patRow}</div>
  `;

  stepCount.textContent = `Step ${cursor + 1} / ${frames.length}`;
  noteEl.textContent = f.note || '\u00A0';
  progressBar.style.width = `${((cursor + 1) / frames.length) * 100}%`;
  const lines = pseudoEl.querySelectorAll('.pline');
  lines.forEach(l => l.classList.remove('active-line'));
  if (f.line !== undefined && lines[f.line]) lines[f.line].classList.add('active-line');

  if (algoSelect.value === 'kmp' && f.lps) {
    extraText.innerHTML = curPattern.split('').map((c, i) => `${c}:${f.lps[i]}`).join('  ');
  } else {
    extraText.textContent = f.matches.length ? f.matches.join(', ') : '—';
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
  loadSearch();
  algoSelect.addEventListener('change', loadSearch);
  document.getElementById('applyBtn').addEventListener('click', loadSearch);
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
