# AlgoLab — Visual Algorithm Simulator

A frontend-only, no-backend, no-database algorithm visualizer built with plain HTML, CSS and JavaScript. Every step of every algorithm is rendered client-side — nothing to deploy but static files.

**All 19 categories are live** — every module below has play / pause / step / rewind, pseudocode highlighting, and a complexity panel.

- **Sorting** — Bubble, Selection, Insertion, Shell, Merge, Quick, Heap, Counting Sort
- **Searching** — Linear, Binary, Jump Search
- **Pathfinding & Graphs** — BFS, DFS, Dijkstra's Algorithm, A* on a drawable grid
- **Data Structures** — Stack, Queue, Linked List
- **Recursion** — Tower of Hanoi
- **Dynamic Programming** — Fibonacci, 0/1 Knapsack, Longest Common Subsequence, Coin Change (live table fill-in)
- **Backtracking** — N-Queens, Rat in a Maze, Subset Sum (try / conflict / undo)
- **Tree Algorithms** — Build a BST live, then Inorder / Preorder / Postorder / Level-order traversals on an animated SVG tree
- **String Algorithms** — Naive Pattern Matching, KMP, Rabin-Karp (sliding window + LPS table)
- **Greedy Algorithms** — Activity Selection (timeline), Fractional Knapsack (fill bars)
- **Math & Number Theory** — Euclidean GCD, Sieve of Eratosthenes, Fast Exponentiation
- **Divide & Conquer** — Quickselect (Kth Smallest), Closest Pair of Points
- **Computational Geometry** — Convex Hull (Graham Scan), Segment Intersection, on a live SVG canvas
- **Bit Manipulation** — Count Set Bits (Brian Kernighan), Single Number (XOR), Gray Code generation
- **Machine Learning** — K-Means Clustering, Linear Regression via Gradient Descent, animated on a scatter plot
- **OS Scheduling** — FCFS, SJF, Round Robin, as a live Gantt chart
- **Networking** — Bellman-Ford shortest path (edge relaxation table)
- **Cryptography** — Caesar Cipher, Vigenère Cipher, letter-by-letter
- **Classic Puzzles** — 8-Puzzle solved by BFS, Tic-Tac-Toe Minimax

## Features

- Play / pause / step forward / step back / restart, with keyboard shortcuts (`space`, `←`, `→`)
- Adjustable speed and input size, custom array/text/graph input where relevant
- Live pseudocode panel with the active line highlighted
- Multi-language code panel (JavaScript / Python) for sorting
- Time & space complexity reference for every algorithm
- Dark / light mode (remembers your choice)
- Fully responsive, no build step, no dependencies

## Project structure

```
algolab/
├── index.html              # landing page + category grid
├── sorting.html
├── searching.html
├── pathfinding.html
├── data-structures.html
├── recursion.html
├── dp.html                  # Dynamic Programming
├── backtracking.html        # N-Queens / Rat in a Maze / Subset Sum
├── trees.html                # BST build + traversals
├── strings.html               # Naive / KMP / Rabin-Karp
├── greedy.html                 # Activity Selection / Fractional Knapsack
├── mathalgo.html                # GCD / Sieve / Fast Exponentiation
├── divide.html                    # Quickselect / Closest Pair of Points
├── geometry.html                   # Convex Hull / Segment Intersection
├── bitwise.html                     # Count Bits / Single Number / Gray Code
├── ml.html                           # K-Means / Linear Regression
├── scheduling.html                     # FCFS / SJF / Round Robin
├── networking.html                      # Bellman-Ford
├── crypto.html                            # Caesar / Vigenère
├── puzzles.html                            # 8-Puzzle / Tic-Tac-Toe Minimax
├── css/
│   └── style.css           # design system (design tokens, components)
├── js/
│   ├── common.js           # theme toggle, toast, shared nav logic
│   ├── sorting.js          # sorting algorithms + visualizer
│   ├── searching.js        # searching algorithms + visualizer
│   ├── pathfinding.js      # grid + BFS/DFS/Dijkstra/A*
│   ├── datastructures.js   # stack / queue / linked list
│   ├── hanoi.js            # Tower of Hanoi
│   ├── dp.js                # DP table engine
│   ├── backtracking.js      # try / conflict / undo engine
│   ├── trees.js              # BST + SVG tree renderer
│   ├── strings.js             # pattern matching engine
│   ├── greedy.js               # timeline + fill-bar engine
│   ├── mathalgo.js              # step-list + number-grid engine
│   ├── divide.js                 # bar chart + SVG scatter engine
│   ├── geometry.js                # SVG scatter / hull / segment engine
│   ├── bitwise.js                  # binary bit-grid engine
│   ├── ml.js                        # SVG scatter clustering/regression engine
│   ├── scheduling.js                 # Gantt chart engine
│   ├── networking.js                  # distance-table engine
│   ├── crypto-viz.js                   # letter-shift engine
│   └── puzzles.js                       # tile-grid + minimax board engine
├── vercel.json
└── README.md
```

## Run it locally

No build tools required. Any static file server works:

```bash
# Python
python3 -m http.server 5500

# or Node
npx serve .
```

Then open `http://localhost:5500`.

## Deploy to GitHub Pages

1. Create a new GitHub repository and push this folder to it.
2. Repo → **Settings → Pages** → Source: `Deploy from a branch` → Branch: `main` / root.
3. Your site will be live at `https://<username>.github.io/<repo>/`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Other** (static site) — no build command, no output directory needed.
4. Click **Deploy**. Done — zero config, because it's just static HTML/CSS/JS.

## Adding a new algorithm module

1. Duplicate the closest existing page (e.g. `sorting.html`) and its script.
2. Add your algorithm as an object with `label`, `pseudocode`, `complexity`, and a `run()` function that returns an array of "frames" (see the pattern in `js/sorting.js`).
3. Add a card to `index.html`'s category grid pointing at your new page.

## License

MIT — fork it, extend it, ship it as your own portfolio piece.
