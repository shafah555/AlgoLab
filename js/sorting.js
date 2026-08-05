// ---------------------------------------------------------------
// AlgoLab · Sorting Visualizer
// Each algorithm returns a flat array of "frames". A frame describes
// exactly one thing the viewer should see: a comparison, a swap/write,
// or a value becoming permanently sorted. Stepping just walks the array.
// ---------------------------------------------------------------

function frame(arr, opts = {}) {
  return {
    arr: arr.slice(),
    compare: opts.compare || [],
    swap: opts.swap || [],
    sorted: opts.sorted || [],
    pivot: opts.pivot ?? null,
    line: opts.line ?? 0,
    note: opts.note || '',
  };
}

const ALGORITHMS = {

  bubble: {
    label: 'Bubble Sort',
    explain: 'Repeatedly walk through the list comparing neighbors, swapping any pair that\'s out of order. Big values "bubble" to the end with each pass, like the tallest kid slowly working their way to the back of a line.',
    complexity: { best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    pseudocode: [
      'for i from 0 to n-1',
      '  for j from 0 to n-i-2',
      '    if arr[j] > arr[j+1]',
      '      swap(arr[j], arr[j+1])',
      'return arr',
    ],
    run(input) {
      const a = input.slice(); const frames = []; const sortedIdx = [];
      const n = a.length;
      for (let i = 0; i < n; i++) {
        let swappedAny = false;
        for (let j = 0; j < n - i - 1; j++) {
          frames.push(frame(a, { compare: [j, j + 1], sorted: sortedIdx.slice(), line: 2, note: `Comparing index ${j} and ${j + 1}` }));
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            swappedAny = true;
            frames.push(frame(a, { swap: [j, j + 1], sorted: sortedIdx.slice(), line: 3, note: `Swapping — ${a[j+1]} was smaller` }));
          }
        }
        sortedIdx.push(n - i - 1);
        if (!swappedAny) { for (let k = 0; k < n - i - 1; k++) sortedIdx.push(k); break; }
      }
      frames.push(frame(a, { sorted: a.map((_, i) => i), line: 4, note: 'Sorted!' }));
      return frames;
    }
  },

  selection: {
    label: 'Selection Sort',
    explain: 'Scan the whole remaining list to find the smallest item, then swap it to the front. Repeat for what\'s left. It\'s like picking the shortest kid out of a crowd, over and over, to build a sorted line one person at a time.',
    complexity: { best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    pseudocode: [
      'for i from 0 to n-1',
      '  min = i',
      '  for j from i+1 to n-1',
      '    if arr[j] < arr[min]: min = j',
      '  swap(arr[i], arr[min])',
    ],
    run(input) {
      const a = input.slice(); const frames = []; const n = a.length; const sortedIdx = [];
      for (let i = 0; i < n; i++) {
        let min = i;
        for (let j = i + 1; j < n; j++) {
          frames.push(frame(a, { compare: [min, j], sorted: sortedIdx.slice(), line: 3, note: `Looking for the smallest from index ${i}` }));
          if (a[j] < a[min]) min = j;
        }
        if (min !== i) {
          [a[i], a[min]] = [a[min], a[i]];
          frames.push(frame(a, { swap: [i, min], sorted: sortedIdx.slice(), line: 4, note: `Placing smallest at index ${i}` }));
        }
        sortedIdx.push(i);
      }
      frames.push(frame(a, { sorted: a.map((_, i) => i), line: 4, note: 'Sorted!' }));
      return frames;
    }
  },

  insertion: {
    label: 'Insertion Sort',
    explain: 'Build the sorted list one item at a time — take the next card from the deck and slide it into the correct spot among the cards you\'re already holding, like sorting a hand of playing cards.',
    complexity: { best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    pseudocode: [
      'for i from 1 to n-1',
      '  key = arr[i]; j = i-1',
      '  while j >= 0 and arr[j] > key',
      '    arr[j+1] = arr[j]; j--',
      '  arr[j+1] = key',
    ],
    run(input) {
      const a = input.slice(); const frames = []; const n = a.length;
      for (let i = 1; i < n; i++) {
        let j = i - 1; const key = a[i];
        frames.push(frame(a, { compare: [i, j], sorted: Array.from({ length: i }, (_, k) => k), line: 1, note: `Holding ${key} to insert into sorted part` }));
        while (j >= 0 && a[j] > key) {
          a[j + 1] = a[j];
          frames.push(frame(a, { swap: [j, j + 1], sorted: Array.from({ length: i }, (_, k) => k), line: 3, note: `Shifting ${a[j+1]} right` }));
          j--;
        }
        a[j + 1] = key;
        frames.push(frame(a, { swap: [j + 1], sorted: Array.from({ length: i + 1 }, (_, k) => k), line: 4, note: `Placing ${key}` }));
      }
      frames.push(frame(a, { sorted: a.map((_, i) => i), line: 4, note: 'Sorted!' }));
      return frames;
    }
  },

  shell: {
    label: 'Shell Sort',
    explain: 'Like Insertion Sort, but it first compares items that are far apart, gradually shrinking that gap down to 1. Moving distant out-of-place items early saves a lot of small shuffling later.',
    complexity: { best: 'O(n log n)', avg: 'O(n^1.3)', worst: 'O(n²)', space: 'O(1)' },
    pseudocode: [
      'gap = n/2',
      'while gap > 0',
      '  for i from gap to n-1',
      '    temp = arr[i]; j = i',
      '    while j>=gap and arr[j-gap]>temp',
      '      arr[j] = arr[j-gap]; j -= gap',
      '    arr[j] = temp',
      '  gap /= 2',
    ],
    run(input) {
      const a = input.slice(); const frames = []; const n = a.length;
      let gap = Math.floor(n / 2);
      while (gap > 0) {
        for (let i = gap; i < n; i++) {
          let temp = a[i]; let j = i;
          frames.push(frame(a, { compare: [i], line: 3, note: `gap=${gap} · holding ${temp}` }));
          while (j >= gap && a[j - gap] > temp) {
            a[j] = a[j - gap];
            frames.push(frame(a, { swap: [j, j - gap], line: 5, note: `Shifting across gap ${gap}` }));
            j -= gap;
          }
          a[j] = temp;
          frames.push(frame(a, { swap: [j], line: 6, note: `Placing ${temp}` }));
        }
        gap = Math.floor(gap / 2);
      }
      frames.push(frame(a, { sorted: a.map((_, i) => i), line: 7, note: 'Sorted!' }));
      return frames;
    }
  },

  merge: {
    label: 'Merge Sort',
    explain: 'Split the list in half again and again until each piece has just one item (already "sorted"), then merge pairs of sorted pieces back together in order — like merging two sorted stacks of index cards into one.',
    complexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
    pseudocode: [
      'mergeSort(arr, l, r):',
      '  if l >= r: return',
      '  m = (l+r)/2',
      '  mergeSort(l, m); mergeSort(m+1, r)',
      '  merge(l, m, r)',
    ],
    run(input) {
      const a = input.slice(); const frames = [];
      function merge(l, m, r) {
        const left = a.slice(l, m + 1), right = a.slice(m + 1, r + 1);
        let i = 0, j = 0, k = l;
        while (i < left.length && j < right.length) {
          frames.push(frame(a, { compare: [l + i, m + 1 + j], line: 4, note: `Comparing ${left[i]} and ${right[j]}` }));
          if (left[i] <= right[j]) { a[k] = left[i]; i++; }
          else { a[k] = right[j]; j++; }
          frames.push(frame(a, { swap: [k], line: 4, note: `Writing ${a[k]} at index ${k}` }));
          k++;
        }
        while (i < left.length) { a[k] = left[i]; frames.push(frame(a, { swap: [k], line: 4, note: `Copying remainder` })); i++; k++; }
        while (j < right.length) { a[k] = right[j]; frames.push(frame(a, { swap: [k], line: 4, note: `Copying remainder` })); j++; k++; }
      }
      function sort(l, r) {
        if (l >= r) return;
        const m = Math.floor((l + r) / 2);
        sort(l, m); sort(m + 1, r);
        merge(l, m, r);
      }
      sort(0, a.length - 1);
      frames.push(frame(a, { sorted: a.map((_, i) => i), line: 4, note: 'Sorted!' }));
      return frames;
    }
  },

  quick: {
    label: 'Quick Sort',
    explain: 'Pick a "pivot" value, then shuffle everything smaller to its left and everything bigger to its right. Do the same trick on each side. Most of the sorting happens through this one clever split, repeated.',
    complexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
    pseudocode: [
      'quickSort(arr, lo, hi):',
      '  if lo >= hi: return',
      '  p = partition(lo, hi)  // pivot = arr[hi]',
      '  quickSort(lo, p-1); quickSort(p+1, hi)',
    ],
    run(input) {
      const a = input.slice(); const frames = []; const sortedIdx = new Set();
      function partition(lo, hi) {
        const pivot = a[hi]; let i = lo - 1;
        for (let j = lo; j < hi; j++) {
          frames.push(frame(a, { compare: [j, hi], pivot: hi, sorted: [...sortedIdx], line: 2, note: `Comparing ${a[j]} to pivot ${pivot}` }));
          if (a[j] < pivot) {
            i++;
            [a[i], a[j]] = [a[j], a[i]];
            frames.push(frame(a, { swap: [i, j], pivot: hi, sorted: [...sortedIdx], line: 2, note: 'Swapping into place' }));
          }
        }
        [a[i + 1], a[hi]] = [a[hi], a[i + 1]];
        frames.push(frame(a, { swap: [i + 1, hi], sorted: [...sortedIdx], line: 3, note: `Pivot ${pivot} settles at index ${i + 1}` }));
        sortedIdx.add(i + 1);
        return i + 1;
      }
      function sort(lo, hi) {
        if (lo >= hi) { if (lo === hi) sortedIdx.add(lo); return; }
        const p = partition(lo, hi);
        sort(lo, p - 1); sort(p + 1, hi);
      }
      sort(0, a.length - 1);
      frames.push(frame(a, { sorted: a.map((_, i) => i), line: 3, note: 'Sorted!' }));
      return frames;
    }
  },

  heap: {
    label: 'Heap Sort',
    explain: 'Arrange the items into a "heap" — a shape where the biggest value always floats to the top. Keep pulling the top (biggest) item off and placing it at the end, then re-settle the heap, until nothing\'s left.',
    complexity: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
    pseudocode: [
      'buildMaxHeap(arr)',
      'for i from n-1 downto 1',
      '  swap(arr[0], arr[i])',
      '  heapify(arr, i, 0)',
    ],
    run(input) {
      const a = input.slice(); const frames = []; const n = a.length; const sortedIdx = [];
      function heapify(size, root) {
        let largest = root, l = 2 * root + 1, r = 2 * root + 2;
        if (l < size) { frames.push(frame(a, { compare: [l, largest], sorted: sortedIdx.slice(), line: 3, note: 'Comparing child to parent' })); if (a[l] > a[largest]) largest = l; }
        if (r < size) { frames.push(frame(a, { compare: [r, largest], sorted: sortedIdx.slice(), line: 3, note: 'Comparing child to parent' })); if (a[r] > a[largest]) largest = r; }
        if (largest !== root) {
          [a[root], a[largest]] = [a[largest], a[root]];
          frames.push(frame(a, { swap: [root, largest], sorted: sortedIdx.slice(), line: 3, note: 'Sifting down' }));
          heapify(size, largest);
        }
      }
      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
      for (let i = n - 1; i > 0; i--) {
        [a[0], a[i]] = [a[i], a[0]];
        sortedIdx.push(i);
        frames.push(frame(a, { swap: [0, i], sorted: sortedIdx.slice(), line: 2, note: 'Moving max to the end' }));
        heapify(i, 0);
      }
      frames.push(frame(a, { sorted: a.map((_, i) => i), line: 3, note: 'Sorted!' }));
      return frames;
    }
  },

  counting: {
    label: 'Counting Sort',
    explain: 'Instead of comparing items, just count how many times each value appears, then read the counts back out in order. Extremely fast, but only practical when values are small whole numbers.',
    complexity: { best: 'O(n+k)', avg: 'O(n+k)', worst: 'O(n+k)', space: 'O(k)' },
    pseudocode: [
      'count = array of zeros, size = max+1',
      'for x in arr: count[x]++',
      'for i from 1 to max: count[i] += count[i-1]',
      'place each x at count[x]-- in output',
    ],
    run(input) {
      const a = input.slice(); const frames = [];
      const max = Math.max(...a);
      const count = new Array(max + 1).fill(0);
      for (const x of a) count[x]++;
      const output = new Array(a.length);
      const idx = new Array(max + 1).fill(0);
      for (let i = 1; i <= max; i++) idx[i] = idx[i - 1] + count[i - 1];
      for (let i = 0; i < a.length; i++) {
        frames.push(frame(a, { compare: [i], line: 3, note: `Reading value ${a[i]}` }));
        const pos = idx[a[i]]++;
        output[pos] = a[i];
      }
      frames.push(frame(output, { sorted: output.map((_, i) => i), line: 3, note: 'Sorted!' }));
      return frames;
    }
  },
};

const CODE_SNIPPETS = {
  bubble: {
    javascript: `function bubbleSort(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    for (let j = 0; j < arr.length - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];\n      }\n    }\n  }\n  return arr;\n}`,
    python: `def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n    return arr`,
  },
  selection: {
    javascript: `function selectionSort(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    let min = i;\n    for (let j = i + 1; j < arr.length; j++) {\n      if (arr[j] < arr[min]) min = j;\n    }\n    [arr[i], arr[min]] = [arr[min], arr[i]];\n  }\n  return arr;\n}`,
    python: `def selection_sort(arr):\n    for i in range(len(arr)):\n        m = i\n        for j in range(i+1, len(arr)):\n            if arr[j] < arr[m]: m = j\n        arr[i], arr[m] = arr[m], arr[i]\n    return arr`,
  },
  insertion: {
    javascript: `function insertionSort(arr) {\n  for (let i = 1; i < arr.length; i++) {\n    let key = arr[i], j = i - 1;\n    while (j >= 0 && arr[j] > key) {\n      arr[j + 1] = arr[j]; j--;\n    }\n    arr[j + 1] = key;\n  }\n  return arr;\n}`,
    python: `def insertion_sort(arr):\n    for i in range(1, len(arr)):\n        key, j = arr[i], i - 1\n        while j >= 0 and arr[j] > key:\n            arr[j+1] = arr[j]; j -= 1\n        arr[j+1] = key\n    return arr`,
  },
  shell: {
    javascript: `function shellSort(arr) {\n  let n = arr.length;\n  for (let gap = Math.floor(n/2); gap > 0; gap = Math.floor(gap/2)) {\n    for (let i = gap; i < n; i++) {\n      let temp = arr[i], j = i;\n      while (j >= gap && arr[j-gap] > temp) {\n        arr[j] = arr[j-gap]; j -= gap;\n      }\n      arr[j] = temp;\n    }\n  }\n  return arr;\n}`,
    python: `def shell_sort(arr):\n    n = len(arr)\n    gap = n // 2\n    while gap > 0:\n        for i in range(gap, n):\n            temp, j = arr[i], i\n            while j >= gap and arr[j-gap] > temp:\n                arr[j] = arr[j-gap]; j -= gap\n            arr[j] = temp\n        gap //= 2\n    return arr`,
  },
  merge: {
    javascript: `function mergeSort(arr, l = 0, r = arr.length - 1) {\n  if (l >= r) return arr;\n  const m = Math.floor((l + r) / 2);\n  mergeSort(arr, l, m); mergeSort(arr, m + 1, r);\n  const merged = [];\n  let i = l, j = m + 1;\n  while (i <= m && j <= r) merged.push(arr[i] <= arr[j] ? arr[i++] : arr[j++]);\n  while (i <= m) merged.push(arr[i++]);\n  while (j <= r) merged.push(arr[j++]);\n  for (let k = 0; k < merged.length; k++) arr[l + k] = merged[k];\n  return arr;\n}`,
    python: `def merge_sort(arr):\n    if len(arr) <= 1: return arr\n    mid = len(arr) // 2\n    left, right = merge_sort(arr[:mid]), merge_sort(arr[mid:])\n    result, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]: result.append(left[i]); i += 1\n        else: result.append(right[j]); j += 1\n    return result + left[i:] + right[j:]`,
  },
  quick: {
    javascript: `function quickSort(arr, lo = 0, hi = arr.length - 1) {\n  if (lo >= hi) return arr;\n  const pivot = arr[hi];\n  let i = lo - 1;\n  for (let j = lo; j < hi; j++) {\n    if (arr[j] < pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }\n  }\n  [arr[i+1], arr[hi]] = [arr[hi], arr[i+1]];\n  quickSort(arr, lo, i); quickSort(arr, i + 2, hi);\n  return arr;\n}`,
    python: `def quick_sort(arr, lo=0, hi=None):\n    if hi is None: hi = len(arr) - 1\n    if lo >= hi: return arr\n    pivot, i = arr[hi], lo - 1\n    for j in range(lo, hi):\n        if arr[j] < pivot:\n            i += 1; arr[i], arr[j] = arr[j], arr[i]\n    arr[i+1], arr[hi] = arr[hi], arr[i+1]\n    quick_sort(arr, lo, i); quick_sort(arr, i+2, hi)\n    return arr`,
  },
  heap: {
    javascript: `function heapSort(arr) {\n  const n = arr.length;\n  const heapify = (size, root) => {\n    let largest = root, l = 2*root+1, r = 2*root+2;\n    if (l < size && arr[l] > arr[largest]) largest = l;\n    if (r < size && arr[r] > arr[largest]) largest = r;\n    if (largest !== root) {\n      [arr[root], arr[largest]] = [arr[largest], arr[root]];\n      heapify(size, largest);\n    }\n  };\n  for (let i = Math.floor(n/2)-1; i >= 0; i--) heapify(n, i);\n  for (let i = n-1; i > 0; i--) {\n    [arr[0], arr[i]] = [arr[i], arr[0]];\n    heapify(i, 0);\n  }\n  return arr;\n}`,
    python: `def heap_sort(arr):\n    import heapq\n    n = len(arr)\n    def heapify(size, root):\n        largest, l, r = root, 2*root+1, 2*root+2\n        if l < size and arr[l] > arr[largest]: largest = l\n        if r < size and arr[r] > arr[largest]: largest = r\n        if largest != root:\n            arr[root], arr[largest] = arr[largest], arr[root]\n            heapify(size, largest)\n    for i in range(n//2 - 1, -1, -1): heapify(n, i)\n    for i in range(n-1, 0, -1):\n        arr[0], arr[i] = arr[i], arr[0]\n        heapify(i, 0)\n    return arr`,
  },
  counting: {
    javascript: `function countingSort(arr) {\n  const max = Math.max(...arr);\n  const count = new Array(max + 1).fill(0);\n  arr.forEach(x => count[x]++);\n  for (let i = 1; i <= max; i++) count[i] += count[i-1];\n  const output = new Array(arr.length);\n  for (let i = arr.length - 1; i >= 0; i--) {\n    output[--count[arr[i]]] = arr[i];\n  }\n  return output;\n}`,
    python: `def counting_sort(arr):\n    m = max(arr)\n    count = [0] * (m + 1)\n    for x in arr: count[x] += 1\n    for i in range(1, m + 1): count[i] += count[i-1]\n    output = [0] * len(arr)\n    for x in reversed(arr):\n        count[x] -= 1\n        output[count[x]] = x\n    return output`,
  },
};

// ---------------------------------------------------------------
// Visualizer wiring
// ---------------------------------------------------------------

let frames = [];
let cursor = 0;
let playing = false;
let playTimer = null;
let currentLang = 'javascript';

const stage = document.getElementById('stage');
const algoSelect = document.getElementById('algoSelect');
const sizeInput = document.getElementById('sizeInput');
const speedInput = document.getElementById('speedInput');
const customInput = document.getElementById('customInput');
const stepCount = document.getElementById('stepCount');
const noteEl = document.getElementById('note');
const progressBar = document.getElementById('progressBar');
const pseudoEl = document.getElementById('pseudocode');
const codeEl = document.getElementById('codeblock');
const complexityEl = document.getElementById('complexityGrid');

function randomArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
}

function loadAlgorithm() {
  pause();
  const key = algoSelect.value;
  const algo = ALGORITHMS[key];
  const input = customInput.value.trim()
    ? customInput.value.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n))
    : randomArray(parseInt(sizeInput.value, 10));
  frames = algo.run(input);
  cursor = 0;
  renderPseudocode(algo.pseudocode);
  renderComplexity(algo.complexity);
  renderExplain(algo.explain);
  renderCode();
  render();
}

function renderPseudocode(lines) {
  pseudoEl.dataset.lines = JSON.stringify(lines);
  pseudoEl.innerHTML = lines.map((l, i) => `<span class="pline" data-i="${i}">${escapeHTML(l)}</span>`).join('\n');
}

function renderComplexity(c) {
  complexityEl.innerHTML = `
    <div><b>${c.best}</b><span>Best</span></div>
    <div><b>${c.avg}</b><span>Average</span></div>
    <div><b>${c.worst}</b><span>Worst</span></div>`;
}
function renderExplain(t) { const el = document.getElementById('easyAlgoText'); if (el) el.innerHTML = t || '—'; }

function renderCode() {
  const key = algoSelect.value;
  codeEl.textContent = CODE_SNIPPETS[key][currentLang];
}

function escapeHTML(s) { return s.replace(/</g, '&lt;'); }

function render() {
  const f = frames[cursor];
  if (!f) return;
  const max = Math.max(...f.arr, 1);
  stage.innerHTML = f.arr.map((v, i) => {
    let cls = 'bar';
    if (f.sorted.includes(i)) cls += ' sorted';
    if (f.compare.includes(i)) cls += ' compare';
    if (f.swap.includes(i)) cls += ' swap';
    if (f.pivot === i) cls += ' pivot';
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

function step(dir) {
  pause();
  cursor = Math.min(Math.max(cursor + dir, 0), frames.length - 1);
  render();
}

function play() {
  if (playing) return;
  playing = true;
  document.getElementById('playBtn').textContent = '⏸ Pause';
  tick();
}

function tick() {
  if (!playing) return;
  if (cursor >= frames.length - 1) { pause(); return; }
  cursor++;
  render();
  const speed = parseInt(speedInput.value, 10);
  const delay = 620 - speed * 5.5;
  playTimer = setTimeout(tick, Math.max(delay, 15));
}

function pause() {
  playing = false;
  clearTimeout(playTimer);
  const btn = document.getElementById('playBtn');
  if (btn) btn.textContent = '▶ Play';
}

document.addEventListener('DOMContentLoaded', () => {
  algoSelect.addEventListener('change', () => { customInput.value = ''; loadAlgorithm(); });
  sizeInput.addEventListener('change', loadAlgorithm);
  document.getElementById('shuffleBtn').addEventListener('click', () => { customInput.value = ''; loadAlgorithm(); showToast('New random array generated'); });
  document.getElementById('applyCustomBtn').addEventListener('click', () => {
    if (!customInput.value.trim()) { showToast('Type some numbers first, e.g. 5,3,8,1'); return; }
    loadAlgorithm();
  });
  document.getElementById('playBtn').addEventListener('click', () => playing ? pause() : play());
  document.getElementById('prevBtn').addEventListener('click', () => step(-1));
  document.getElementById('nextBtn').addEventListener('click', () => step(1));
  document.getElementById('resetBtn').addEventListener('click', () => { pause(); cursor = 0; render(); });

  document.querySelectorAll('.lang-tabs button').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.lang-tabs button').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      currentLang = b.dataset.lang;
      renderCode();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); playing ? pause() : play(); }
    if (e.code === 'ArrowRight') step(1);
    if (e.code === 'ArrowLeft') step(-1);
  });

  loadAlgorithm();
});
