// ---------------------------------------------------------------
// AlgoLab · OS Scheduling Visualizer
// ---------------------------------------------------------------

function parseProcs(text) {
  return text.split(',').map(s => s.trim()).filter(Boolean).map(s => {
    const [id, arrival, burst] = s.split(':').map(x => x.trim());
    return { id, arrival: parseInt(arrival, 10), burst: parseInt(burst, 10) };
  }).slice(0, 6);
}
function avgWait(procs, segments) {
  const waits = procs.map(p => {
    const own = segments.filter(s => s.id === p.id);
    const completion = Math.max(...own.map(s => s.end));
    return completion - p.arrival - p.burst;
  });
  return waits.reduce((a, b) => a + b, 0) / waits.length;
}

const SCHED = {
  fcfs: {
    label: 'FCFS', explain: 'The CPU handles processes in the exact order they arrive, no cutting in line — just like a single checkout counter serving whoever got there first, even if the person behind them only has one item.', complexity: { time: 'O(n log n)', space: 'O(n)', notes: 'sort by arrival time' },
    pseudocode: ['sort processes by arrival time', 'for each process in order:', '  run it fully, back to back', '  (no process cuts in line)'],
    params: [{ key: 'procs', label: 'Processes (id:arrival:burst)', type: 'text', value: 'P1:0:5, P2:1:3, P3:2:8, P4:3:6' }],
    run({ procs }) {
      const parsed = parseProcs(procs);
      const sorted = parsed.slice().sort((a, b) => a.arrival - b.arrival);
      let time = 0; const segments = []; const frames = [];
      const mk = (note, currentId) => frames.push({ segments: segments.map(s => ({ ...s })), currentId, note });
      sorted.forEach(p => {
        if (time < p.arrival) { mk(`CPU idle from ${time} to ${p.arrival} — waiting for ${p.id}.`, null); time = p.arrival; }
        const start = time, end = time + p.burst;
        segments.push({ id: p.id, start, end });
        time = end;
        mk(`Running ${p.id} from ${start} to ${end} (burst ${p.burst}).`, p.id);
      });
      mk(`Done. Average wait time: ${avgWait(parsed, segments).toFixed(2)}.`, null);
      frames[frames.length - 1].found = true;
      return frames;
    }
  },
  sjf: {
    label: 'SJF', explain: 'Whenever the CPU is free, it looks at every process that\'s arrived and picks whichever one needs the least time to finish — like a cashier choosing to help the person with the fewest items first, to keep the line moving.', complexity: { time: 'O(n²)', space: 'O(n)', notes: 'non-preemptive, picks shortest burst available' },
    pseudocode: ['at each free moment:', '  look at processes that have arrived', '  run the one with the shortest burst', '  repeat until all done'],
    params: [{ key: 'procs', label: 'Processes (id:arrival:burst)', type: 'text', value: 'P1:0:6, P2:1:2, P3:2:8, P4:3:3' }],
    run({ procs }) {
      const parsed = parseProcs(procs);
      const remaining = parsed.slice();
      let time = 0; const segments = []; const frames = [];
      const mk = (note, currentId) => frames.push({ segments: segments.map(s => ({ ...s })), currentId, note });
      while (remaining.length) {
        const available = remaining.filter(p => p.arrival <= time);
        if (!available.length) { const next = Math.min(...remaining.map(p => p.arrival)); mk(`CPU idle — waiting until ${next}.`, null); time = next; continue; }
        available.sort((a, b) => a.burst - b.burst);
        const p = available[0];
        mk(`At t=${time}, candidates: ${available.map(x => x.id + '(' + x.burst + ')').join(', ')} → shortest is ${p.id}.`, null);
        const start = time, end = time + p.burst;
        segments.push({ id: p.id, start, end });
        time = end;
        mk(`Running ${p.id} from ${start} to ${end}.`, p.id);
        remaining.splice(remaining.indexOf(p), 1);
      }
      mk(`Done. Average wait time: ${avgWait(parsed, segments).toFixed(2)}.`, null);
      frames[frames.length - 1].found = true;
      return frames;
    }
  },
  rr: {
    label: 'Round Robin', explain: 'Every process gets a small, fixed turn (a "quantum") with the CPU, then goes to the back of the line if it isn\'t done yet, giving the next process a turn. Nobody waits forever, even if someone else\'s job is huge.', complexity: { time: 'O(n·burst/q)', space: 'O(n)', notes: 'q = time quantum' },
    pseudocode: ['queue = processes in arrival order', 'while queue not empty:', '  run front process for min(quantum, remaining)', '  if remaining > 0: push it to the back of the queue'],
    params: [
      { key: 'procs', label: 'Processes (id:arrival:burst)', type: 'text', value: 'P1:0:6, P2:1:4, P3:2:8, P4:3:3' },
      { key: 'q', label: 'Quantum', type: 'range', min: 1, max: 6, value: 3 },
    ],
    run({ procs, q }) {
      const parsed = parseProcs(procs);
      const remBurst = {}; parsed.forEach(p => remBurst[p.id] = p.burst);
      const sortedArr = parsed.slice().sort((a, b) => a.arrival - b.arrival);
      const segments = []; const frames = [];
      const mk = (note, currentId) => frames.push({ segments: segments.map(s => ({ ...s })), currentId, note });
      let time = 0, idx = 0; const queue = [];
      const pushArrived = () => { while (idx < sortedArr.length && sortedArr[idx].arrival <= time) { queue.push(sortedArr[idx]); idx++; } };
      pushArrived();
      if (!queue.length && idx < sortedArr.length) { time = sortedArr[idx].arrival; pushArrived(); }
      while (queue.length) {
        const p = queue.shift();
        const run = Math.min(q, remBurst[p.id]);
        const start = time, end = time + run;
        segments.push({ id: p.id, start, end });
        time = end;
        mk(`Run ${p.id} for ${run} unit(s): ${start}→${end}. Remaining: ${remBurst[p.id] - run}.`, p.id);
        remBurst[p.id] -= run;
        pushArrived();
        if (remBurst[p.id] > 0) queue.push(p);
        if (!queue.length) { pushArrived(); if (!queue.length && idx < sortedArr.length) { time = sortedArr[idx].arrival; pushArrived(); } }
      }
      mk(`Done. Average wait time: ${avgWait(parsed, segments).toFixed(2)}.`, null);
      frames[frames.length - 1].found = true;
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
const whyText = document.getElementById('whyText');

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

function loadSched() {
  pause();
  const algo = SCHED[algoSelect.value];
  frames = algo.run(readParams(algo));
  cursor = 0;
  renderPseudocode(algo.pseudocode);
  renderComplexity(algo.complexity);
  renderExplain(algo.explain);
  whyText.textContent = '—';
  render();
}
function renderPseudocode(lines) { pseudoEl.innerHTML = lines.map((l, i) => `<span class="pline" data-i="${i}">${l.replace(/</g, '&lt;')}</span>`).join('\n'); }
function renderComplexity(c) { complexityEl.innerHTML = `<div><b>${c.time}</b><span>Time</span></div><div><b>${c.space}</b><span>Space</span></div><div><b style="font-size:.66rem">${c.notes}</b><span>Notes</span></div>`; }

function renderExplain(t) { const el = document.getElementById('easyAlgoText'); if (el) el.innerHTML = t || '—'; }

const PALETTE = ['var(--violet)', 'var(--mint)', 'var(--orange)', 'var(--sky)', 'var(--coral)', 'var(--violet-dark)'];
function colorFor(id, ids) { return PALETTE[ids.indexOf(id) % PALETTE.length]; }

function render() {
  const f = frames[cursor];
  if (!f) return;
  const ids = [...new Set(f.segments.map(s => s.id))];
  const maxTime = Math.max(...f.segments.map(s => s.end), 1);
  const bars = f.segments.map((s, i) => {
    const left = (s.start / maxTime) * 100, width = ((s.end - s.start) / maxTime) * 100;
    const isLast = i === f.segments.length - 1;
    return `<div class="timeline-bar${isLast ? ' considering' : ' selected'}" style="left:${left}%; width:${width}%; top:0; background:${colorFor(s.id, ids)};">${s.id}</div>`;
  }).join('');
  stage.innerHTML = `<div class="timeline" style="min-height:70px; width:100%;"><div class="timeline-track" style="top:40px"></div>${bars}</div>`;
  stepCount.textContent = `Step ${cursor + 1} / ${frames.length}`;
  noteEl.textContent = f.note || '\u00A0';
  progressBar.style.width = `${((cursor + 1) / frames.length) * 100}%`;
  if (f.found) whyText.textContent = f.note.split('Average wait time:')[1] ? f.note.split('Average wait time:')[1].replace('.', '').trim() : '—';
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
  renderParams(SCHED[algoSelect.value]);
  loadSched();

  algoSelect.addEventListener('change', () => { renderParams(SCHED[algoSelect.value]); loadSched(); });
  document.getElementById('applyBtn').addEventListener('click', loadSched);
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
