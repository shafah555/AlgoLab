// ---------------------------------------------------------------
// AlgoLab · Networking Visualizer — Bellman-Ford
// ---------------------------------------------------------------

const NET = {
  bellman: {
    label: 'Bellman-Ford Shortest Path',
    explain: 'Find the cheapest route from a starting point to everywhere else. Check every connection (edge) in the network and ask "does going through here give a shorter path than what I already know?" Keep repeating this over the whole network until nothing improves anymore.',
    complexity: { time: 'O(V·E)', space: 'O(V)', notes: 'V-1 passes over every edge' },
    pseudocode: ['dist[source] = 0, all others = ∞', 'repeat V-1 times:', '  for each edge (u,v,w):', '    if dist[u]+w < dist[v]: dist[v] = dist[u]+w'],
    params: [],
    run() {
      const nodes = ['A', 'B', 'C', 'D', 'E'];
      const edges = [['A', 'B', 4], ['A', 'C', 2], ['C', 'B', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'E', 10], ['D', 'E', 2], ['B', 'E', 6]];
      const dist = {}; nodes.forEach(n => dist[n] = Infinity); dist['A'] = 0;
      const frames = [];
      const mk = (edge, improved, note) => frames.push({ nodes, dist: { ...dist }, edge, improved, note });
      mk(null, false, `Start: distance to A = 0, everything else = ∞.`);
      for (let i = 0; i < nodes.length - 1; i++) {
        let any = false;
        edges.forEach(([u, v, w]) => {
          mk([u, v, w], false, `Relax edge ${u}→${v} (weight ${w}): is dist[${u}] + ${w} < dist[${v}]?`);
          if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; any = true; mk([u, v, w], true, `Yes — update dist[${v}] = ${dist[v]}.`); }
        });
        if (!any) { mk(null, false, `Pass ${i + 1}: no improvements — distances have converged.`); break; }
      }
      mk(null, false, `Done — shortest distances from A have settled.`);
      frames[frames.length - 1].found = true;
      return frames;
    },
    render(f, stage) {
      let html = '<table class="dp-table"><thead><tr><th></th>' + f.nodes.map(n => `<th>${n}</th>`).join('') + '</tr></thead><tbody><tr><th>dist</th>';
      f.nodes.forEach(n => {
        let cls = 'dp-cell';
        if (f.edge) {
          const [u, v] = f.edge;
          if (n === u) cls += ' dep';
          if (n === v) cls += f.improved ? ' current' : ' dep';
        }
        const val = f.dist[n] === Infinity ? '∞' : f.dist[n];
        html += `<td class="${cls}">${val}</td>`;
      });
      html += '</tr></tbody></table>';
      const edgeNote = f.edge ? `<p style="text-align:center;margin-top:10px;font-family:var(--font-mono);color:var(--ink-soft)">Edge being relaxed: ${f.edge[0]} → ${f.edge[1]} (weight ${f.edge[2]})</p>` : '';
      stage.innerHTML = `<div class="dp-wrap">${html}</div>${edgeNote}`;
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

function loadNet() {
  pause();
  const algo = NET[algoSelect.value];
  frames = algo.run();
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
  NET[algoSelect.value].render(f, stage);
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
  playTimer = setTimeout(tick, Math.max(500 - speed * 4, 20));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  paramGroup.innerHTML = '';
  loadNet();

  algoSelect.addEventListener('change', loadNet);
  document.getElementById('applyBtn').addEventListener('click', loadNet);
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
