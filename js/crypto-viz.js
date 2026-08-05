// ---------------------------------------------------------------
// AlgoLab · Cryptography Visualizer
// ---------------------------------------------------------------

function rowHTML(chars, kind) {
  return `<div class="string-track">${chars.map(c => `<div class="char-cell ${kind}">${c}</div>`).join('')}</div>`;
}

const CRYPTO = {
  caesar: {
    label: 'Caesar Cipher',
    explain: 'Shift every letter forward in the alphabet by the same fixed number of spots (A becomes D with a shift of 3, and so on), wrapping back to A after Z. Simple to use, but just as simple to crack — there are only 25 possible shifts to try.',
    complexity: { time: 'O(n)', space: 'O(n)', notes: 'only 25 possible keys' },
    pseudocode: ['for each letter:', '  shift it forward by `shift` positions', '  wrap around past Z back to A'],
    params: [
      { key: 'text', label: 'Plaintext', type: 'text', value: 'ATTACKATDAWN' },
      { key: 'shift', label: 'Shift', type: 'range', min: 1, max: 25, value: 3 },
    ],
    run({ text, shift }) {
      const clean = text.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 16) || 'ATTACKATDAWN';
      const frames = []; const out = [];
      frames.push({ plain: clean, out: out.slice(), idx: -1, note: `Shift each letter forward by ${shift}.`, line: 0 });
      clean.split('').forEach((ch, i) => {
        const code = (ch.charCodeAt(0) - 65 + shift) % 26;
        const enc = String.fromCharCode(code + 65);
        out.push(enc);
        frames.push({ plain: clean, out: out.slice(), idx: i, note: `'${ch}' + ${shift} → '${enc}'.`, line: 1 });
      });
      frames.push({ plain: clean, out: out.slice(), idx: -1, note: `Done — ciphertext: ${out.join('')}.`, line: 2, found: true });
      return frames;
    },
    render(f, stage) {
      const plainRow = rowHTML(f.plain.split(''), '');
      const cipherRow = rowHTML(f.plain.split('').map((_, i) => i < f.out.length ? f.out[i] : '·'), '');
      stage.innerHTML = `<p style="font-family:var(--font-mono);color:var(--ink-soft);font-size:.8rem">PLAINTEXT</p>${plainRow}
        <p style="font-family:var(--font-mono);color:var(--ink-soft);font-size:.8rem;margin-top:10px">CIPHERTEXT</p>${cipherRow}`;
      // apply per-cell highlight classes after insert
      const cipherCells = stage.querySelectorAll('.string-track:nth-of-type(2) .char-cell');
      cipherCells.forEach((el, i) => {
        if (i < f.out.length) el.classList.add(i === f.idx ? 'compare' : 'found');
      });
    }
  },

  vigenere: {
    label: 'Vigenère Cipher',
    explain: 'Like Caesar, but instead of one fixed shift, use a repeating secret word where each letter of the keyword sets a different shift amount. The same plaintext letter can turn into different ciphertext letters depending on where it lands under the keyword.',
    complexity: { time: 'O(n)', space: 'O(n)', notes: 'key length = period of the shift pattern' },
    pseudocode: ['repeat the keyword under the plaintext', 'for each letter: shift = value of the key letter', 'ciphertext letter = plaintext letter + shift (mod 26)'],
    params: [
      { key: 'text', label: 'Plaintext', type: 'text', value: 'ATTACKATDAWN' },
      { key: 'key', label: 'Keyword', type: 'text', value: 'LEMON' },
    ],
    run({ text, key }) {
      const clean = text.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 16) || 'ATTACKATDAWN';
      const k = (key.toUpperCase().replace(/[^A-Z]/g, '') || 'KEY');
      const frames = []; const out = [];
      frames.push({ plain: clean, key: k, out: out.slice(), idx: -1, note: `Repeat keyword "${k}" under the plaintext.`, line: 0 });
      clean.split('').forEach((ch, i) => {
        const kch = k[i % k.length];
        const shift = kch.charCodeAt(0) - 65;
        const code = (ch.charCodeAt(0) - 65 + shift) % 26;
        const enc = String.fromCharCode(code + 65);
        out.push(enc);
        frames.push({ plain: clean, key: k, out: out.slice(), idx: i, note: `'${ch}' shifted by '${kch}' (+${shift}) → '${enc}'.`, line: 2 });
      });
      frames.push({ plain: clean, key: k, out: out.slice(), idx: -1, note: `Done — ciphertext: ${out.join('')}.`, line: 2, found: true });
      return frames;
    },
    render(f, stage) {
      const plainRow = rowHTML(f.plain.split(''), '');
      const keyRow = rowHTML(f.plain.split('').map((_, i) => f.key[i % f.key.length]), 'ghost');
      const cipherRow = rowHTML(f.plain.split('').map((_, i) => i < f.out.length ? f.out[i] : '·'), '');
      stage.innerHTML = `<p style="font-family:var(--font-mono);color:var(--ink-soft);font-size:.8rem">PLAINTEXT</p>${plainRow}
        <p style="font-family:var(--font-mono);color:var(--ink-soft);font-size:.8rem;margin-top:8px">KEY (repeated)</p>${keyRow}
        <p style="font-family:var(--font-mono);color:var(--ink-soft);font-size:.8rem;margin-top:8px">CIPHERTEXT</p>${cipherRow}`;
      const keyCells = stage.querySelectorAll('.string-track:nth-of-type(2) .char-cell');
      keyCells.forEach((el, i) => { el.classList.remove('ghost'); if (i === f.idx) el.classList.add('compare'); });
      const cipherCells = stage.querySelectorAll('.string-track:nth-of-type(3) .char-cell');
      cipherCells.forEach((el, i) => { if (i < f.out.length) el.classList.add(i === f.idx ? 'compare' : 'found'); });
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
    return `<label for="p_${p.key}">${p.label}</label><input type="text" id="p_${p.key}" value="${p.value}" style="width:180px" />`;
  }).join('');
}
function readParams(algo) {
  const out = {};
  algo.params.forEach(p => { const el = document.getElementById('p_' + p.key); out[p.key] = p.type === 'range' ? parseInt(el.value, 10) : el.value; });
  return out;
}

function loadCrypto() {
  pause();
  const algo = CRYPTO[algoSelect.value];
  frames = algo.run(readParams(algo));
  cursor = 0;
  renderPseudocode(algo.pseudocode);
  renderComplexity(algo.complexity);
  renderExplain(algo.explain);
  render();
}
function renderPseudocode(lines) { pseudoEl.innerHTML = lines.map((l, i) => `<span class="pline" data-i="${i}">${l.replace(/</g, '&lt;')}</span>`).join('\n'); }
function renderComplexity(c) { complexityEl.innerHTML = `<div><b>${c.time}</b><span>Time</span></div><div><b>${c.space}</b><span>Space</span></div><div><b style="font-size:.66rem">${c.notes}</b><span>Notes</span></div>`; }

function renderExplain(t) { const el = document.getElementById('easyAlgoText'); if (el) el.innerHTML = t || '—'; }

function render() {
  const f = frames[cursor];
  if (!f) return;
  CRYPTO[algoSelect.value].render(f, stage);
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
  renderParams(CRYPTO[algoSelect.value]);
  loadCrypto();

  algoSelect.addEventListener('change', () => { renderParams(CRYPTO[algoSelect.value]); loadCrypto(); });
  document.getElementById('applyBtn').addEventListener('click', loadCrypto);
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
