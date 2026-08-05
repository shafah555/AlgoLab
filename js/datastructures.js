// ---------------------------------------------------------------
// AlgoLab · Data Structures — Stack, Queue, Linked List
// Each structure keeps live state and re-renders on every operation.
// ---------------------------------------------------------------

const stack = [];
const queue = [];
const list = [];

function randVal() { return Math.floor(Math.random() * 90) + 10; }

function renderStack() {
  const el = document.getElementById('stackRow');
  el.innerHTML = stack.length
    ? stack.map((v, i) => `<div class="ds-item" style="order:${-i}">${v}${i === stack.length - 1 ? ' ← top' : ''}</div>`).join('')
    : `<p style="color:var(--ink-soft);font-size:.85rem">Stack is empty — push something.</p>`;
  document.getElementById('stackCount').textContent = `size: ${stack.length}`;
}

function renderQueue() {
  const el = document.getElementById('queueRow');
  el.innerHTML = queue.length
    ? queue.map((v, i) => `<div class="ds-item">${v}${i === 0 ? ' ← front' : ''}${i === queue.length - 1 && queue.length > 1 ? ' back →' : ''}</div>`).join('')
    : `<p style="color:var(--ink-soft);font-size:.85rem">Queue is empty — enqueue something.</p>`;
  document.getElementById('queueCount').textContent = `size: ${queue.length}`;
}

function renderList() {
  const el = document.getElementById('listRow');
  el.innerHTML = list.length
    ? list.map((v, i) => `<div class="ds-item">${v}</div>` + (i < list.length - 1 ? `<span style="color:var(--ink-soft);font-family:var(--font-mono)">→</span>` : `<span style="color:var(--ink-soft);font-family:var(--font-mono)">→ null</span>`)).join('')
    : `<p style="color:var(--ink-soft);font-size:.85rem">List is empty — insert something.</p>`;
  document.getElementById('listCount').textContent = `size: ${list.length}`;
}

document.addEventListener('DOMContentLoaded', () => {
  renderStack(); renderQueue(); renderList();

  document.getElementById('stackPush').addEventListener('click', () => { stack.push(randVal()); renderStack(); });
  document.getElementById('stackPop').addEventListener('click', () => {
    if (!stack.length) return showToast('Stack is already empty');
    const v = stack.pop(); renderStack(); showToast(`Popped ${v}`);
  });

  document.getElementById('queueEnqueue').addEventListener('click', () => { queue.push(randVal()); renderQueue(); });
  document.getElementById('queueDequeue').addEventListener('click', () => {
    if (!queue.length) return showToast('Queue is already empty');
    const v = queue.shift(); renderQueue(); showToast(`Dequeued ${v}`);
  });

  document.getElementById('listInsert').addEventListener('click', () => { list.push(randVal()); renderList(); });
  document.getElementById('listRemove').addEventListener('click', () => {
    if (!list.length) return showToast('List is already empty');
    const v = list.pop(); renderList(); showToast(`Removed ${v} from tail`);
  });
});
