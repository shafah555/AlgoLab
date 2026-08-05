// ---------------------------------------------------------------
// AlgoLab · Greedy Algorithms Visualizer
// ---------------------------------------------------------------

const GREEDY = {
  activity: {
    label: 'Activity Selection',
    explain: 'You have a list of activities, each with a start and end time, and want to fit as many as possible in one room. Simply sort by whichever activity ends soonest, and grab it whenever it doesn\'t overlap with what you\'ve already picked — never reconsidering a choice once it\'s made.',
    complexity: { time: 'O(n log n)', space: 'O(n)', notes: 'dominated by the sort' },
    pseudocode: ['sort activities by end time', 'lastEnd = -∞', 'for each activity:', '  if start >= lastEnd: select it, lastEnd = end', '  else: reject (overlaps)'],
    params: [{ key: 'acts', label: 'Activities (start-end, comma-sep)', type: 'text', value: '1-4, 3-5, 0-6, 5-7, 3-9, 5-9, 6-10, 8-11, 8-12, 2-14, 12-16' }],
    run({ acts }) {
      const parsed = acts.split(',').map(s => s.trim()).filter(Boolean).map(s => {
        const [a, b] = s.split('-').map(x => parseInt(x.trim(), 10));
        return { start: a, end: b };
      }).slice(0, 14);
      const sorted = parsed.map((a, i) => ({ ...a, orig: i })).sort((a, b) => a.end - b.end);
      const frames = []; const selected = []; const rejected = []; let lastEnd = -Infinity;
      sorted.forEach(act => {
        frames.push({ acts: sorted, current: act.orig, selected: selected.slice(), rejected: rejected.slice(), note: `Considering activity #${act.orig + 1} (${act.start}–${act.end}).`, line: 2 });
        if (act.start >= lastEnd) {
          selected.push(act.orig); lastEnd = act.end;
          frames.push({ acts: sorted, current: act.orig, selected: selected.slice(), rejected: rejected.slice(), note: `Selected — starts at ${act.start}, no overlap with last pick.`, line: 3 });
        } else {
          rejected.push(act.orig);
          frames.push({ acts: sorted, current: act.orig, selected: selected.slice(), rejected: rejected.slice(), note: `Overlaps the last selected activity — reject.`, line: 4 });
        }
      });
      frames.push({ acts: sorted, current: null, selected: selected.slice(), rejected: rejected.slice(), note: `Done — ${selected.length} of ${sorted.length} activities selected.`, line: 4 });
      return frames;
    },
    render(f, stage) {
      const maxEnd = Math.max(...f.acts.map(a => a.end), 1);
      const rowH = 30;
      const bars = f.acts.map((a, row) => {
        let cls = 'timeline-bar';
        if (f.selected.includes(a.orig)) cls += ' selected';
        else if (f.rejected.includes(a.orig)) cls += ' rejected';
        else if (f.current === a.orig) cls += ' considering';
        const left = (a.start / maxEnd) * 100, width = ((a.end - a.start) / maxEnd) * 100;
        return `<div class="${cls}" style="left:${left}%; width:${width}%; top:${row * rowH}px;">#${a.orig + 1}</div>`;
      }).join('');
      stage.innerHTML = `<div class="timeline" style="min-height:${f.acts.length * rowH + 20}px"><div class="timeline-track" style="top:${f.acts.length * rowH + 4}px"></div>${bars}</div>`;
    }
  },

  knapsack: {
    label: 'Fractional Knapsack',
    explain: 'Fill a bag with the most value possible, and unlike 0/1 Knapsack, you\'re allowed to take a fraction of an item (like part of a sack of grain). Always grab the item with the best value-per-weight ratio first, taking as much of it as fits.',
    complexity: { time: 'O(n log n)', space: 'O(n)', notes: 'sort by value/weight ratio' },
    pseudocode: ['sort items by value/weight ratio, descending', 'for each item:', '  if item fits fully: take all of it', '  else: take the fraction that fills remaining capacity'],
    params: [
      { key: 'items', label: 'Items (val:wt, comma-sep)', type: 'text', value: '60:10, 100:20, 120:30' },
      { key: 'cap', label: 'Capacity', type: 'range', min: 5, max: 60, value: 50 },
    ],
    run({ items, cap }) {
      const parsed = items.split(',').map(s => s.trim()).filter(Boolean).map(s => { const [v, w] = s.split(':').map(x => parseInt(x.trim(), 10)); return { v, w }; }).slice(0, 8);
      const sorted = parsed.map((it, i) => ({ ...it, orig: i, ratio: it.v / it.w })).sort((a, b) => b.ratio - a.ratio);
      const frames = []; let remaining = cap; const taken = {};
      sorted.forEach(it => {
        frames.push({ items: sorted, current: it.orig, taken: { ...taken }, remaining, note: `Item v${it.v}/w${it.w} (ratio ${it.ratio.toFixed(2)}) — remaining capacity ${remaining}.`, line: 1 });
        if (remaining <= 0) { frames.push({ items: sorted, current: it.orig, taken: { ...taken }, remaining, note: `No capacity left — skip this item.`, line: 2 }); return; }
        if (it.w <= remaining) {
          taken[it.orig] = 1; remaining -= it.w;
          frames.push({ items: sorted, current: it.orig, taken: { ...taken }, remaining, note: `Fits entirely — take all of it. Remaining: ${remaining}.`, line: 2 });
        } else {
          const frac = remaining / it.w; taken[it.orig] = frac; remaining = 0;
          frames.push({ items: sorted, current: it.orig, taken: { ...taken }, remaining, note: `Only ${(frac * 100).toFixed(0)}% fits — take that fraction to fill the sack.`, line: 3 });
        }
      });
      const totalValue = sorted.reduce((s, it) => s + (taken[it.orig] || 0) * it.v, 0);
      frames.push({ items: sorted, current: null, taken: { ...taken }, remaining, note: `Done — total value packed: ${totalValue.toFixed(1)}.`, line: 3 });
      return frames;
    },
    render(f, stage) {
      const rows = f.items.map(it => {
        const frac = f.taken[it.orig] || 0;
        const cls = 'frac-row' + (f.current === it.orig ? ' current' : '');
        return `<div class="${cls}">
          <div class="frac-label">v${it.v} / w${it.w}</div>
          <div class="frac-bar"><div class="frac-fill" style="width:${frac * 100}%">${frac > 0 ? Math.round(frac * 100) + '%' : ''}</div></div>
        </div>`;
      }).join('');
      stage.innerHTML = `<div style="padding:10px 20px">${rows}<p style="font-family:var(--font-mono);color:var(--ink-soft);margin-top:10px">Remaining capacity: ${f.remaining}</p></div>`;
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
    return `<label for="p_${p.key}">${p.label}</label><input type="text" id="p_${p.key}" value="${p.value}" style="width:260px" />`;
  }).join('');
}
function readParams(algo) {
  const out = {};
  algo.params.forEach(p => { const el = document.getElementById('p_' + p.key); out[p.key] = p.type === 'range' ? parseInt(el.value, 10) : el.value; });
  return out;
}

function loadGreedy() {
  pause();
  const algo = GREEDY[algoSelect.value];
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
  GREEDY[algoSelect.value].render(f, stage);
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
  playTimer = setTimeout(tick, Math.max(600 - speed * 5, 30));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  renderParams(GREEDY[algoSelect.value]);
  loadGreedy();

  algoSelect.addEventListener('change', () => { renderParams(GREEDY[algoSelect.value]); loadGreedy(); });
  document.getElementById('applyBtn').addEventListener('click', loadGreedy);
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
