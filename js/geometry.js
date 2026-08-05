// ---------------------------------------------------------------
// AlgoLab · Computational Geometry Visualizer
// ---------------------------------------------------------------

function cross(o, a, b) { return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); }
function dist2(a, b) { return (a.x - b.x) ** 2 + (a.y - b.y) ** 2; }
function orientation(p, q, r) {
  const val = (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
  if (val === 0) return 0;
  return val > 0 ? 1 : 2;
}
function dirName(o) { return o === 0 ? 'collinear' : o === 1 ? 'clockwise' : 'counter-clockwise'; }

const GEO = {
  hull: {
    label: 'Convex Hull (Graham Scan)',
    explain: 'Imagine stretching a rubber band around a handful of nails hammered into a board and letting it snap tight — that outline is the convex hull. The algorithm sorts points by angle around a starting point, then walks around adding points, backtracking ("popping") any point that would make the shape cave inward.',
    complexity: { time: 'O(n log n)', space: 'O(n)', notes: 'dominated by the angular sort' },
    pseudocode: ['pick lowest point as pivot', 'sort rest by polar angle around pivot', 'push points; while last 3 make a right turn: pop', '(this keeps the hull strictly convex)'],
    type: 'hull',
    params: [{ key: 'seed', label: 'Point set', type: 'select', options: [['a', 'Set A'], ['b', 'Set B']], value: 'a' }],
    run({ seed }) {
      const sets = {
        a: [[60,260],[110,60],[160,300],[200,120],[240,280],[280,80],[320,220],[150,180],[220,200],[100,150]],
        b: [[40,80],[90,290],[140,140],[180,260],[230,60],[260,200],[300,300],[330,100],[160,200],[210,170]],
      };
      const points = sets[seed].map(([x, y]) => ({ x, y }));
      const frames = [];
      const mk = (hull, testing, note, found) => frames.push({ points, hull: hull.slice(), testing, note, found: !!found });
      const pivot = points.reduce((a, b) => (a.y < b.y || (a.y === b.y && a.x < b.x)) ? a : b);
      const rest = points.filter(p => p !== pivot).sort((a, b) => {
        const cr = cross(pivot, a, b);
        if (cr === 0) return dist2(pivot, a) - dist2(pivot, b);
        return cr > 0 ? -1 : 1;
      });
      const sorted = [pivot, ...rest];
      const stack = [sorted[0], sorted[1]];
      mk(stack, sorted[1], `Pivot: lowest point. Next by angle: (${sorted[1].x},${sorted[1].y}).`);
      for (let i = 2; i < sorted.length; i++) {
        mk(stack, sorted[i], `Testing point (${sorted[i].x},${sorted[i].y}) against the current hull.`);
        while (stack.length > 1 && cross(stack[stack.length - 2], stack[stack.length - 1], sorted[i]) <= 0) {
          stack.pop();
          mk(stack, sorted[i], `That's a right turn — pop the last hull point.`);
        }
        stack.push(sorted[i]);
        mk(stack, sorted[i], `Left turn confirmed — add (${sorted[i].x},${sorted[i].y}) to the hull.`);
      }
      mk(stack, null, `Convex hull complete — ${stack.length} points on the boundary.`, true);
      return frames;
    },
    render(f, stage) {
      let html = `<svg class="scatter-svg" viewBox="0 0 380 340">`;
      if (f.hull.length > 1) {
        const d = f.hull.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ') + (f.found ? ' Z' : '');
        html += `<path class="geo-line hull" d="${d}"/>`;
      }
      f.points.forEach(p => {
        const onHull = f.hull.some(h => h.x === p.x && h.y === p.y);
        const testing = f.testing && f.testing.x === p.x && f.testing.y === p.y;
        html += `<circle class="pt${onHull ? ' hull' : ''}" cx="${p.x}" cy="${p.y}" r="${testing ? 8 : 6}" ${testing ? 'style="fill:var(--yellow)"' : ''}/>`;
      });
      html += `</svg>`;
      stage.innerHTML = html;
    }
  },

  intersect: {
    label: 'Segment Intersection',
    explain: 'Do two line segments cross each other? Instead of solving for an exact crossing point, just check which side of each line the other segment\'s endpoints fall on — four quick comparisons ("orientation tests") is all it takes to answer yes or no.',
    complexity: { time: 'O(1)', space: 'O(1)', notes: 'four orientation tests' },
    pseudocode: ['o1 = orientation(p1,p2,p3)', 'o2 = orientation(p1,p2,p4)', 'o3 = orientation(p3,p4,p1)', 'o4 = orientation(p3,p4,p2)', 'intersect if o1≠o2 AND o3≠o4'],
    type: 'intersect',
    params: [{ key: 'seed', label: 'Scenario', type: 'select', options: [['cross', 'Crossing segments'], ['miss', 'Non-crossing segments']], value: 'cross' }],
    run({ seed }) {
      const scenes = {
        cross: { p1: { x: 40, y: 260 }, p2: { x: 300, y: 60 }, p3: { x: 40, y: 60 }, p4: { x: 300, y: 260 } },
        miss: { p1: { x: 40, y: 60 }, p2: { x: 160, y: 100 }, p3: { x: 200, y: 220 }, p4: { x: 320, y: 280 } },
      };
      const { p1, p2, p3, p4 } = scenes[seed];
      const frames = [];
      const mk = (note, highlight, found) => frames.push({ p1, p2, p3, p4, note, highlight, found: !!found });
      const o1 = orientation(p1, p2, p3), o2 = orientation(p1, p2, p4), o3 = orientation(p3, p4, p1), o4 = orientation(p3, p4, p2);
      mk(`Orientation(p1,p2,p3) = ${dirName(o1)}.`, 'seg1');
      mk(`Orientation(p1,p2,p4) = ${dirName(o2)}.`, 'seg1');
      mk(`Orientation(p3,p4,p1) = ${dirName(o3)}.`, 'seg2');
      mk(`Orientation(p3,p4,p2) = ${dirName(o4)}.`, 'seg2');
      const hit = (o1 !== o2 && o3 !== o4);
      mk(hit ? `o1≠o2 and o3≠o4 — the segments cross!` : `Orientations don't alternate on both sides — no crossing.`, 'both', hit);
      return frames;
    },
    render(f, stage) {
      let html = `<svg class="scatter-svg" viewBox="0 0 360 320">`;
      html += `<line class="geo-line${f.highlight === 'seg1' || f.highlight === 'both' ? ' active' : ''}" x1="${f.p1.x}" y1="${f.p1.y}" x2="${f.p2.x}" y2="${f.p2.y}"/>`;
      html += `<line class="geo-line${f.highlight === 'seg2' || f.highlight === 'both' ? ' active' : ''}" x1="${f.p3.x}" y1="${f.p3.y}" x2="${f.p4.x}" y2="${f.p4.y}"/>`;
      [f.p1, f.p2, f.p3, f.p4].forEach(p => { html += `<circle class="pt${f.found ? ' hull' : ''}" cx="${p.x}" cy="${p.y}" r="6"/>`; });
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
  paramGroup.innerHTML = algo.params.map(p => `<label for="p_${p.key}">${p.label}</label><select id="p_${p.key}">${p.options.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>`).join('');
}
function readParams(algo) {
  const out = {};
  algo.params.forEach(p => { out[p.key] = document.getElementById('p_' + p.key).value; });
  return out;
}

function loadGeo() {
  pause();
  const algo = GEO[algoSelect.value];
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
  GEO[algoSelect.value].render(f, stage);
  stepCount.textContent = `Step ${cursor + 1} / ${frames.length}`;
  noteEl.textContent = f.note || '\u00A0';
  progressBar.style.width = `${((cursor + 1) / frames.length) * 100}%`;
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
  renderParams(GEO[algoSelect.value]);
  loadGeo();

  algoSelect.addEventListener('change', () => { renderParams(GEO[algoSelect.value]); loadGeo(); });
  document.getElementById('applyBtn').addEventListener('click', loadGeo);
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
