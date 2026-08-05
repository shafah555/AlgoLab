// ---------------------------------------------------------------
// AlgoLab · Machine Learning Visualizer
// ---------------------------------------------------------------

const ML = {
  kmeans: {
    label: 'K-Means Clustering',
    explain: 'Group similar dots together without being told the groups in advance. Drop a few random "center" points, assign every dot to its nearest center, then move each center to the average position of its dots. Repeat until the centers stop moving.',
    complexity: { time: 'O(n·k·iters)', space: 'O(n+k)', notes: 'converges to a local optimum' },
    pseudocode: ['pick k initial centroids', 'repeat:', '  assign each point to its nearest centroid', '  move each centroid to the mean of its points', 'until assignments stop changing'],
    params: [
      { key: 'k', label: 'Clusters (k)', type: 'range', min: 2, max: 4, value: 3 },
      { key: 'seed', label: 'Point set', type: 'select', options: [['a', 'Set A'], ['b', 'Set B']], value: 'a' },
    ],
    run({ k, seed }) {
      const sets = {
        a: [[50,60],[70,90],[60,50],[90,80],[300,60],[280,90],[310,50],[270,70],[160,260],[180,290],[150,240],[190,270],[40,220],[300,240],[170,60],[250,260]],
        b: [[60,250],[90,270],[50,290],[300,80],[280,60],[310,100],[160,60],[180,90],[150,50],[250,250],[270,280],[230,260],[100,150],[220,150],[300,180],[60,150]],
      };
      const points = sets[seed].slice(0, seed ? 16 : 16).map(([x, y]) => ({ x, y }));
      const frames = [];
      const mk = (centroids, assignments, phase, note, found) => frames.push({ points, centroids: centroids.map(c => ({ ...c })), assignments: assignments.slice(), phase, note, found: !!found });
      let centroids = [];
      for (let i = 0; i < k; i++) centroids.push({ x: points[Math.floor(i * points.length / k)].x, y: points[Math.floor(i * points.length / k)].y });
      let assignments = new Array(points.length).fill(-1);
      mk(centroids, assignments, 'assign', `Initialized ${k} centroids from the data.`);
      for (let iter = 0; iter < 8; iter++) {
        const newAssign = points.map(p => {
          let best = 0, bestD = Infinity;
          centroids.forEach((c, ci) => { const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2; if (d < bestD) { bestD = d; best = ci; } });
          return best;
        });
        const changed = JSON.stringify(newAssign) !== JSON.stringify(assignments);
        assignments = newAssign;
        mk(centroids, assignments, 'assign', `Iteration ${iter + 1}: assign each point to its nearest centroid.`);
        const newCentroids = centroids.map((c, ci) => {
          const members = points.filter((p, i) => assignments[i] === ci);
          if (!members.length) return c;
          return { x: members.reduce((s, p) => s + p.x, 0) / members.length, y: members.reduce((s, p) => s + p.y, 0) / members.length };
        });
        centroids = newCentroids;
        mk(centroids, assignments, 'update', `Move each centroid to the mean of its assigned points.`);
        if (!changed && iter > 0) break;
      }
      mk(centroids, assignments, 'assign', `Converged — cluster assignments are stable.`, true);
      return frames;
    },
    render(f, stage) {
      let html = `<svg class="scatter-svg" viewBox="0 0 360 320">`;
      f.points.forEach((p, i) => { const c = f.assignments[i]; html += `<circle class="pt${c >= 0 ? ' cluster-' + c : ''}" cx="${p.x}" cy="${p.y}" r="6"/>`; });
      f.centroids.forEach((c, i) => { html += `<circle class="centroid cluster-${i}" cx="${c.x}" cy="${c.y}" r="13"/><line class="geo-line" x1="${c.x - 9}" y1="${c.y}" x2="${c.x + 9}" y2="${c.y}"/><line class="geo-line" x1="${c.x}" y1="${c.y - 9}" x2="${c.x}" y2="${c.y + 9}"/>`; });
      html += `</svg>`;
      stage.innerHTML = html;
    }
  },

  linreg: {
    label: 'Linear Regression (Gradient Descent)',
    explain: 'Draw the best straight line through a scatter of points. Start with a random line, measure how wrong it is, then nudge the line\'s slope and position slightly in the direction that reduces the error — like slowly turning a dial until a blurry picture comes into focus.',
    complexity: { time: 'O(n·iters)', space: 'O(1)', notes: 'iters = number of gradient steps' },
    pseudocode: ['m = 0, b = 0', 'repeat for each iteration:', '  error = (m·x + b) - y, for every point', '  m -= lr · avg(error·x)', '  b -= lr · avg(error)'],
    params: [
      { key: 'lr', label: 'Learning rate ×1000', type: 'range', min: 1, max: 40, value: 15 },
      { key: 'iters', label: 'Iterations', type: 'range', min: 5, max: 40, value: 20 },
    ],
    run({ lr, iters }) {
      const rate = lr / 1000;
      const data = [[1,5],[2,8],[3,7],[4,12],[5,14],[6,15],[7,20],[8,19],[9,24],[10,27]];
      const n = data.length;
      const frames = [];
      let m = 0, b = 0;
      const predict = (x) => m * x + b;
      const mse = () => data.reduce((s, [x, y]) => s + (predict(x) - y) ** 2, 0) / n;
      frames.push({ data, m, b, iter: 0, note: `Start: m=0, b=0 (flat line, error ${mse().toFixed(1)}).`, line: 0 });
      for (let i = 0; i < iters; i++) {
        let dm = 0, db = 0;
        data.forEach(([x, y]) => { const err = predict(x) - y; dm += err * x; db += err; });
        dm = (2 / n) * dm; db = (2 / n) * db;
        m -= rate * dm; b -= rate * db;
        frames.push({ data, m, b, iter: i + 1, note: `Step ${i + 1}: m=${m.toFixed(2)}, b=${b.toFixed(2)} — error ${mse().toFixed(2)}.`, line: 2 });
      }
      frames.push({ data, m, b, iter: iters, note: `Done — fitted line: y = ${m.toFixed(2)}x + ${b.toFixed(2)}.`, line: 4, found: true });
      return frames;
    },
    render(f, stage) {
      const W = 360, H = 320, pad = 30;
      const xs = f.data.map(d => d[0]), ys = f.data.map(d => d[1]);
      const maxX = 11, maxY = Math.max(...ys) + 5;
      const sx = (x) => pad + (x / maxX) * (W - 2 * pad);
      const sy = (y) => H - pad - (y / maxY) * (H - 2 * pad);
      let html = `<svg class="scatter-svg" viewBox="0 0 ${W} ${H}">`;
      html += `<line class="geo-line active" x1="${sx(0)}" y1="${sy(f.b)}" x2="${sx(maxX)}" y2="${sy(f.m * maxX + f.b)}"/>`;
      f.data.forEach(([x, y]) => { html += `<circle class="pt" cx="${sx(x)}" cy="${sy(y)}" r="5"/>`; });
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
    return '';
  }).join('');
}
function readParams(algo) {
  const out = {};
  algo.params.forEach(p => { const el = document.getElementById('p_' + p.key); out[p.key] = p.type === 'range' ? parseInt(el.value, 10) : el.value; });
  return out;
}

function loadML() {
  pause();
  const algo = ML[algoSelect.value];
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
  ML[algoSelect.value].render(f, stage);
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
  renderParams(ML[algoSelect.value]);
  loadML();

  algoSelect.addEventListener('change', () => { renderParams(ML[algoSelect.value]); loadML(); });
  document.getElementById('applyBtn').addEventListener('click', loadML);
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
