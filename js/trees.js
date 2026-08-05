// ---------------------------------------------------------------
// AlgoLab · Tree Algorithms Visualizer
// Builds a BST from user-supplied values, then either shows the
// insertion process step by step, or a traversal walking the
// already-built tree.
// ---------------------------------------------------------------

const SPACING_X = 64, SPACING_Y = 78, MARGIN = 40;

function newNode(val) { return { val, left: null, right: null, x: 0, y: 0 }; }

function layout(root) {
  let counter = 0;
  function walk(node, depth) {
    if (!node) return;
    walk(node.left, depth + 1);
    node.x = MARGIN + counter * SPACING_X;
    node.y = MARGIN + depth * SPACING_Y;
    counter++;
    walk(node.right, depth + 1);
  }
  walk(root, 0);
  return Math.max(counter * SPACING_X + MARGIN, 400);
}

function cloneTree(node) {
  if (!node) return null;
  return { val: node.val, x: node.x, y: node.y, left: cloneTree(node.left), right: cloneTree(node.right) };
}

const MODES = {
  insert: {
    label: 'Build BST', explain: 'A <b>Binary Search Tree</b> keeps every value smaller than a node to its left, and every value bigger to its right. To insert a new number, start at the root and keep going left or right based on that comparison, like a "higher or lower" game, until you find an empty spot.',
    complexity: { time: 'O(log n) avg', space: 'O(n)', notes: 'O(n) worst case if unbalanced' },
    pseudocode: ['insert(node, val):', '  if val < node.val: recurse left (or place)', '  if val > node.val: recurse right (or place)', '  if equal: skip duplicate'],
    run(values) {
      let root = null;
      const frames = [];
      values.forEach(val => {
        if (!root) {
          root = newNode(val);
          const width = layout(root);
          frames.push({ tree: cloneTree(root), width, highlight: val, placed: val, note: `Tree was empty — ${val} becomes the root.`, line: 0 });
          return;
        }
        let node = root;
        while (true) {
          const width = layout(root);
          if (val === node.val) { frames.push({ tree: cloneTree(root), width, highlight: node.val, placed: null, note: `${val} already exists — skip duplicate.`, line: 3 }); break; }
          const goLeft = val < node.val;
          frames.push({ tree: cloneTree(root), width, highlight: node.val, placed: null, note: `Comparing ${val} with ${node.val} → go ${goLeft ? 'left' : 'right'}.`, line: goLeft ? 1 : 2 });
          const child = goLeft ? node.left : node.right;
          if (!child) {
            const n = newNode(val);
            if (goLeft) node.left = n; else node.right = n;
            const w2 = layout(root);
            frames.push({ tree: cloneTree(root), width: w2, highlight: null, placed: val, note: `Inserted ${val} as the ${goLeft ? 'left' : 'right'} child of ${node.val}.`, line: goLeft ? 1 : 2 });
            break;
          }
          node = child;
        }
      });
      return { frames, root };
    }
  },
};

function makeTraversal(kind, label, pseudocode, explain) {
  return {
    label, explain, complexity: { time: 'O(n)', space: 'O(h)', notes: 'h = tree height (O(n) for BFS queue/array)' },
    pseudocode,
    run(values) {
      let root = null;
      values.forEach(val => { root = insertPlain(root, val); });
      layout(root);
      const order = [];
      const frames = [];
      const snapshotTree = cloneTree(root);
      const width = Math.max(400, (countNodes(root)) * SPACING_X + MARGIN);
      function push(current, note) {
        order.push(current);
        frames.push({ tree: snapshotTree, width, visited: order.slice(), current, note });
      }
      if (kind === 'inorder') {
        (function walk(n) { if (!n) return; walk(n.left); push(n.val, `Visit ${n.val} (left subtree done).`); walk(n.right); })(root);
      } else if (kind === 'preorder') {
        (function walk(n) { if (!n) return; push(n.val, `Visit ${n.val} first, then recurse left, then right.`); walk(n.left); walk(n.right); })(root);
      } else if (kind === 'postorder') {
        (function walk(n) { if (!n) return; walk(n.left); walk(n.right); push(n.val, `Visit ${n.val} last (after both children).`); })(root);
      } else if (kind === 'levelorder') {
        const q = root ? [root] : [];
        while (q.length) { const n = q.shift(); push(n.val, `Dequeue ${n.val} and visit it.`); if (n.left) q.push(n.left); if (n.right) q.push(n.right); }
      }
      if (!frames.length) frames.push({ tree: snapshotTree, width, visited: [], current: null, note: 'Tree is empty.' });
      return { frames, root };
    }
  };
}
function insertPlain(root, val) {
  if (!root) return newNode(val);
  let node = root;
  while (true) {
    if (val === node.val) return root;
    if (val < node.val) { if (!node.left) { node.left = newNode(val); return root; } node = node.left; }
    else { if (!node.right) { node.right = newNode(val); return root; } node = node.right; }
  }
}
function countNodes(n) { return n ? 1 + countNodes(n.left) + countNodes(n.right) : 0; }

Object.assign(MODES, {
  inorder: makeTraversal('inorder', 'Inorder Traversal', ['inorder(node):', '  inorder(node.left)', '  visit(node)', '  inorder(node.right)'],
    'Visit the left side first, then the node itself, then the right side. On a Binary Search Tree, this always visits every value in sorted order — smallest to largest, like reading a number line left to right.'),
  preorder: makeTraversal('preorder', 'Preorder Traversal', ['preorder(node):', '  visit(node)', '  preorder(node.left)', '  preorder(node.right)'],
    'Visit the node itself first, before looking at either child. This is handy for copying a tree, since you always create the parent before its children.'),
  postorder: makeTraversal('postorder', 'Postorder Traversal', ['postorder(node):', '  postorder(node.left)', '  postorder(node.right)', '  visit(node)'],
    'Visit both children completely before the node itself — children before parents. This is the order you\'d use to safely delete a tree, since you never remove a node before its children are gone.'),
  levelorder: makeTraversal('levelorder', 'Level-order (BFS)', ['queue = [root]', 'while queue not empty:', '  node = queue.pop_front(); visit(node)', '  enqueue node.left, node.right'],
    'Visit the tree row by row, like reading a family tree generation by generation — the root, then everyone one level down, then everyone two levels down, and so on.'),
});

let frames = [], cursor = 0, playing = false, playTimer = null;

const svg = document.getElementById('treeSvg');
const stage = document.getElementById('stage');
const valuesInput = document.getElementById('valuesInput');
const algoSelect = document.getElementById('algoSelect');
const speedInput = document.getElementById('speedInput');
const stepCount = document.getElementById('stepCount');
const noteEl = document.getElementById('note');
const progressBar = document.getElementById('progressBar');
const pseudoEl = document.getElementById('pseudocode');
const complexityEl = document.getElementById('complexityGrid');
const orderText = document.getElementById('orderText');

function parseValues() {
  return valuesInput.value.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n)).slice(0, 15);
}

function loadTree() {
  pause();
  const mode = MODES[algoSelect.value];
  const { frames: f } = mode.run(parseValues());
  frames = f;
  cursor = 0;
  renderPseudocode(mode.pseudocode);
  renderComplexity(mode.complexity);
  renderExplain(mode.explain);
  render();
}
function renderPseudocode(lines) { pseudoEl.innerHTML = lines.map((l, i) => `<span class="pline" data-i="${i}">${l.replace(/</g, '&lt;')}</span>`).join('\n'); }
function renderComplexity(c) { complexityEl.innerHTML = `<div><b>${c.time}</b><span>Time</span></div><div><b>${c.space}</b><span>Space</span></div><div><b style="font-size:.66rem">${c.notes}</b><span>Notes</span></div>`; }

function renderExplain(t) { const el = document.getElementById('easyAlgoText'); if (el) el.innerHTML = t || '—'; }

function drawTree(tree, width, highlightVal, visitedSet, currentVal, placedVal) {
  svg.setAttribute('viewBox', `0 0 ${width} 380`);
  let edges = '', nodes = '';
  (function walk(n) {
    if (!n) return;
    if (n.left) { edges += `<line class="tree-edge" x1="${n.x}" y1="${n.y}" x2="${n.left.x}" y2="${n.left.y}"/>`; walk(n.left); }
    if (n.right) { edges += `<line class="tree-edge" x1="${n.x}" y1="${n.y}" x2="${n.right.x}" y2="${n.right.y}"/>`; walk(n.right); }
  })(tree);
  (function walk(n) {
    if (!n) return;
    let cls = 'tree-node';
    if (placedVal === n.val) cls += ' current';
    else if (currentVal === n.val) cls += ' visiting';
    else if (highlightVal === n.val) cls += ' visiting';
    else if (visitedSet && visitedSet.includes(n.val)) cls += ' visited';
    nodes += `<g class="${cls}"><circle cx="${n.x}" cy="${n.y}" r="20"/><text x="${n.x}" y="${n.y + 1}">${n.val}</text></g>`;
    walk(n.left); walk(n.right);
  })(tree);
  svg.innerHTML = edges + nodes;
}

function render() {
  const f = frames[cursor];
  if (!f) return;
  drawTree(f.tree, f.width, f.highlight ?? null, f.visited || null, f.current ?? null, f.placed ?? null);
  stepCount.textContent = `Step ${cursor + 1} / ${frames.length}`;
  noteEl.textContent = f.note || '\u00A0';
  progressBar.style.width = `${((cursor + 1) / frames.length) * 100}%`;
  if (f.line !== undefined) {
    const lines = pseudoEl.querySelectorAll('.pline');
    lines.forEach(l => l.classList.remove('active-line'));
    if (lines[f.line]) lines[f.line].classList.add('active-line');
  }
  orderText.textContent = f.visited ? (f.visited.join(' → ') || '—') : '—';
}

function step(dir) { pause(); cursor = Math.min(Math.max(cursor + dir, 0), frames.length - 1); render(); }
function play() { if (playing) return; playing = true; document.getElementById('playBtn').textContent = '⏸ Pause'; tick(); }
function tick() {
  if (!playing) return;
  if (cursor >= frames.length - 1) { pause(); return; }
  cursor++; render();
  const speed = parseInt(speedInput.value, 10);
  playTimer = setTimeout(tick, Math.max(650 - speed * 5, 30));
}
function pause() { playing = false; clearTimeout(playTimer); const b = document.getElementById('playBtn'); if (b) b.textContent = '▶ Play'; }

document.addEventListener('DOMContentLoaded', () => {
  loadTree();
  algoSelect.addEventListener('change', loadTree);
  valuesInput.addEventListener('change', loadTree);
  document.getElementById('applyBtn').addEventListener('click', loadTree);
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
