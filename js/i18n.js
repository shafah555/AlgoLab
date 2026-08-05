// ---------------------------------------------------------------
// AlgoLab · i18n (English / Bangla)
// Every element with a data-i18n="key" attribute gets its
// innerHTML swapped between I18N_DICT[key].en and .bn.
// Language choice persists in localStorage.
// ---------------------------------------------------------------

const I18N_DICT = {
  "nav.sorting": {
    "en": "Sorting",
    "bn": "সর্টিং"
  },
  "nav.searching": {
    "en": "Searching",
    "bn": "সার্চিং"
  },
  "nav.pathfinding": {
    "en": "Pathfinding",
    "bn": "পাথফাইন্ডিং"
  },
  "nav.datastructures": {
    "en": "Data Structures",
    "bn": "ডেটা স্ট্রাকচার"
  },
  "nav.recursion": {
    "en": "Recursion",
    "bn": "রিকার্শন"
  },
  "nav.more": {
    "en": "More ▾",
    "bn": "আরও ▾"
  },
  "nav.dp": {
    "en": "Dynamic Programming",
    "bn": "ডায়নামিক প্রোগ্রামিং"
  },
  "nav.backtracking": {
    "en": "Backtracking",
    "bn": "ব্যাকট্র্যাকিং"
  },
  "nav.trees": {
    "en": "Tree Algorithms",
    "bn": "ট্রি অ্যালগরিদম"
  },
  "nav.strings": {
    "en": "String Algorithms",
    "bn": "স্ট্রিং অ্যালগরিদম"
  },
  "nav.greedy": {
    "en": "Greedy Algorithms",
    "bn": "গ্রিডি অ্যালগরিদম"
  },
  "nav.mathalgo": {
    "en": "Math & Number Theory",
    "bn": "গণিত ও সংখ্যাতত্ত্ব"
  },
  "nav.divide": {
    "en": "Divide & Conquer",
    "bn": "ডিভাইড অ্যান্ড কনকার"
  },
  "nav.geometry": {
    "en": "Computational Geometry",
    "bn": "কম্পিউটেশনাল জিওমেট্রি"
  },
  "nav.bitwise": {
    "en": "Bit Manipulation",
    "bn": "বিট ম্যানিপুলেশন"
  },
  "nav.ml": {
    "en": "Machine Learning",
    "bn": "মেশিন লার্নিং"
  },
  "nav.scheduling": {
    "en": "OS Scheduling",
    "bn": "OS শিডিউলিং"
  },
  "nav.networking": {
    "en": "Networking",
    "bn": "নেটওয়ার্কিং"
  },
  "nav.crypto": {
    "en": "Cryptography",
    "bn": "ক্রিপ্টোগ্রাফি"
  },
  "nav.puzzles": {
    "en": "Classic Puzzles",
    "bn": "ক্লাসিক পাজল"
  },
  "footer.tagline": {
    "en": "AlgoLab · built with plain HTML, CSS & JS.",
    "bn": "AlgoLab · তৈরি হয়েছে সাধারণ HTML, CSS ও JS দিয়ে।"
  },
  "footer.allmodules": {
    "en": "← All modules",
    "bn": "← সব মডিউল"
  },
  "common.algorithm": {
    "en": "Algorithm",
    "bn": "অ্যালগরিদম"
  },
  "common.speed": {
    "en": "Speed",
    "bn": "গতি"
  },
  "common.rebuild": {
    "en": "↻ Rebuild",
    "bn": "↻ আবার তৈরি করুন"
  },
  "common.pseudocode": {
    "en": "Pseudocode",
    "bn": "সিউডোকোড"
  },
  "common.complexity": {
    "en": "Complexity",
    "bn": "জটিলতা"
  },
  "common.easytag": {
    "en": "💡 Easy Explanation",
    "bn": "💡 সহজ ব্যাখ্যা"
  },
  "common.algotag": {
    "en": "🔎 About this algorithm",
    "bn": "🔎 এই অ্যালগরিদম সম্পর্কে"
  },
  "common.whyitmatters": {
    "en": "Why it matters",
    "bn": "কেন এটা গুরুত্বপূর্ণ"
  },
  "common.restart": {
    "en": "Restart",
    "bn": "আবার শুরু করুন"
  },
  "common.previous": {
    "en": "Previous step",
    "bn": "আগের ধাপ"
  },
  "common.next": {
    "en": "Next step",
    "bn": "পরের ধাপ"
  },
  "page.sorting.h1": {
    "en": "Watch eight sorting algorithms argue their way to order.",
    "bn": "আটটি সর্টিং অ্যালগরিদম দেখুন — তর্ক করতে করতে কীভাবে তারা ক্রম খুঁজে বের করে।"
  },
  "page.sorting.intro": {
    "en": "Pick an algorithm, generate a new array or type your own, then hit play. Every comparison and swap is a separate step — use <span class=\"kbd\">←</span> <span class=\"kbd\">→</span> or <span class=\"kbd\">space</span>.",
    "bn": "একটি অ্যালগরিদম বেছে নিন, নতুন অ্যারে তৈরি করুন বা নিজের মতো লিখুন, তারপর প্লে চাপুন। প্রতিটি তুলনা আর অদল-বদল একটি আলাদা ধাপ — ধাপে ধাপে এগোতে ব্যবহার করুন <span class=\"kbd\">←</span> <span class=\"kbd\">→</span> অথবা <span class=\"kbd\">space</span>।"
  },
  "page.sorting.easy": {
    "en": "<b>Sorting</b> just means putting things in order — smallest to largest, A to Z. Imagine lining up kids by height: you could compare two at a time and swap them if they're backwards (Bubble Sort), or keep splitting the line in half until everyone's easy to compare (Merge Sort). Different strategies, same goal: an ordered line.",
    "bn": "<b>সর্টিং</b> মানে জিনিসগুলোকে ক্রমানুসারে সাজানো — ছোট থেকে বড়, অথবা A থেকে Z। ধরুন উচ্চতা অনুযায়ী কিছু বাচ্চাকে লাইনে দাঁড় করানো হচ্ছে: দুজনকে পাশাপাশি তুলনা করে উল্টো হলে বদলে দেওয়া যায় (বাবল সর্ট), অথবা লাইনটাকে বারবার দুই ভাগে ভাগ করে সহজে তুলনা করা যায় (মার্জ সর্ট)। কৌশল আলাদা, কিন্তু লক্ষ্য একটাই — একটা সাজানো লাইন।"
  },
  "page.searching.h1": {
    "en": "Find the needle. Watch how each strategy narrows in.",
    "bn": "সুইটাকে খুঁজে বের করুন। দেখুন প্রতিটি কৌশল কীভাবে ক্রমশ কাছে পৌঁছায়।"
  },
  "page.searching.intro": {
    "en": "Binary and Jump Search need a sorted array — AlgoLab sorts it for you automatically so the logic stays honest.",
    "bn": "বাইনারি ও জাম্প সার্চের জন্য অ্যারে সাজানো থাকা দরকার — অ্যালগোল্যাব নিজে থেকেই তা সাজিয়ে নেয়, যাতে লজিকটা সঠিক থাকে।"
  },
  "page.searching.easy": {
    "en": "<b>Searching</b> means finding one specific item inside a pile of items. Checking a phone book page by page is <i>Linear Search</i> — slow but works on anything. Opening straight to the middle and deciding \"higher or lower?\" each time (like guessing a number 1–100) is <i>Binary Search</i> — much faster, but only works if the list is already sorted.",
    "bn": "<b>সার্চিং</b> মানে একগাদা জিনিসের মধ্যে থেকে একটি নির্দিষ্ট জিনিস খুঁজে বের করা। ফোন বুকের পাতা একটার পর একটা করে দেখা হলো <i>লিনিয়ার সার্চ</i> — ধীর কিন্তু যেকোনো তালিকায় কাজ করে। মাঝখান থেকে শুরু করে প্রতিবার \"বেশি না কম?\" জিজ্ঞেস করা (যেমন ১–১০০ এর মধ্যে সংখ্যা অনুমান করা) হলো <i>বাইনারি সার্চ</i> — অনেক দ্রুত, তবে তালিকা আগে থেকে সাজানো থাকতে হবে।"
  },
  "page.pathfinding.h1": {
    "en": "Draw a maze. Let four algorithms race to the exit.",
    "bn": "একটি গোলকধাঁধা আঁকুন। চারটি অ্যালগরিদমকে প্রতিযোগিতা করতে দিন প্রস্থানের দিকে।"
  },
  "page.pathfinding.intro": {
    "en": "Click and drag to draw walls. Switch modes to move the start (green) or end (coral) tile.",
    "bn": "দেয়াল আঁকতে ক্লিক করে টানুন। শুরু (সবুজ) বা শেষ (কোরাল) বিন্দু সরাতে মোড পরিবর্তন করুন।"
  },
  "page.pathfinding.easy": {
    "en": "<b>Pathfinding</b> is about finding the best route from a start point to an end point — exactly what GPS does for a road trip. Some algorithms explore in every direction equally (BFS), some race ahead down one path first (DFS), and some are smart enough to always try the route that <i>looks</i> closest to the destination (A*).",
    "bn": "<b>পাথফাইন্ডিং</b> হলো শুরুর বিন্দু থেকে গন্তব্য পর্যন্ত সেরা পথ খুঁজে বের করা — ঠিক যেমন GPS একটা সড়কযাত্রার সবচেয়ে ছোট পথ খুঁজে দেয়। কিছু অ্যালগরিদম সব দিকে সমানভাবে খোঁজে (BFS), কিছু একটা পথ ধরে অনেক দূর এগিয়ে যায় (DFS), আর কিছু যথেষ্ট বুদ্ধিমান যে সবসময় গন্তব্যের \"কাছাকাছি মনে হওয়া\" পথটাই আগে চেষ্টা করে (A*)।"
  },
  "page.datastructures.h1": {
    "en": "Push, pop, enqueue, dequeue — with nothing hidden.",
    "bn": "পুশ, পপ, এনকিউ, ডিকিউ — কিছুই লুকানো নেই।"
  },
  "page.datastructures.intro": {
    "en": "Three of the most-used building blocks in computer science, live and clickable.",
    "bn": "কম্পিউটার বিজ্ঞানের সবচেয়ে বেশি ব্যবহৃত তিনটি বিল্ডিং ব্লক, লাইভ এবং ক্লিকযোগ্য।"
  },
  "page.datastructures.easy": {
    "en": "<b>Data structures</b> are just containers for organizing information, each with its own rules. A <b>Stack</b> is like a stack of plates — you can only take from the top. A <b>Queue</b> is like a checkout line — first person in line is served first. A <b>Linked List</b> is like a treasure hunt where each clue points to the next one.",
    "bn": "<b>ডেটা স্ট্রাকচার</b> হলো তথ্য গুছিয়ে রাখার পাত্র মাত্র, প্রতিটির নিজস্ব নিয়ম আছে। <b>স্ট্যাক</b> অনেকটা থালার স্তূপের মতো — শুধু উপর থেকে নেওয়া যায়। <b>কিউ</b> দোকানের লাইনের মতো — যে আগে এসেছে সে আগে সেবা পায়। <b>লিংকড লিস্ট</b> এক ট্রেজার হান্টের মতো, যেখানে প্রতিটি সূত্র পরের সূত্রের দিকে নির্দেশ করে।"
  },
  "page.recursion.h1": {
    "en": "Tower of Hanoi — the call stack, disk by disk.",
    "bn": "টাওয়ার অফ হ্যানয় — কল স্ট্যাক, ডিস্ক বাই ডিস্ক।"
  },
  "page.recursion.intro": {
    "en": "Every move here is one base case of a recursive call resolving. Watch how the problem keeps folding into smaller versions of itself.",
    "bn": "এখানে প্রতিটি চাল একটি রিকার্সিভ কলের বেস কেস সমাধান হওয়ার মুহূর্ত। দেখুন কীভাবে সমস্যাটি নিজেরই ছোট সংস্করণে ভাঁজ হতে থাকে।"
  },
  "page.recursion.easy": {
    "en": "<b>Recursion</b> is when a problem solves itself by solving a smaller copy of itself first — like Russian nesting dolls, where opening one doll just reveals a smaller version of the same doll. <b>Tower of Hanoi</b> is the classic example: to move a big stack of disks, you first move everything above the bottom disk out of the way, using the exact same method.",
    "bn": "<b>রিকার্শন</b> তখনই ঘটে যখন একটি সমস্যা নিজের ছোট একটি কপি সমাধান করে নিজেকে সমাধান করে — অনেকটা রাশিয়ান নেস্টিং পুতুলের মতো, যেখানে একটা পুতুল খুললে ভেতরে সেই একই পুতুলের ছোট সংস্করণ পাওয়া যায়। <b>টাওয়ার অফ হ্যানয়</b> এর ক্লাসিক উদাহরণ: বড় একটা ডিস্কের স্তূপ সরাতে হলে আগে তার উপরের সব কটা ডিস্ক সরাতে হয়, একই পদ্ধতিতে।"
  },
  "page.dp.h1": {
    "en": "Watch a table remember its own <span class=\"grad\">answers</span>.",
    "bn": "দেখুন একটি টেবিল কীভাবে নিজের উত্তর মনে রাখে।"
  },
  "page.dp.intro": {
    "en": "DP is just recursion with a memory. Every cell you see gets computed once from cells you've already filled — step through and watch the dependencies light up before the answer does.",
    "bn": "DP আসলে স্মৃতিশক্তিসহ রিকার্শন। আপনি যে প্রতিটি সেল দেখছেন তা আগে থেকে পূরণ করা সেল থেকে একবারই হিসাব হয় — ধাপে ধাপে এগিয়ে দেখুন উত্তর আসার আগেই নির্ভরতাগুলো কীভাবে আলো জ্বালায়।"
  },
  "page.dp.easy": {
    "en": "<b>Dynamic Programming</b> is recursion with a really good memory. Instead of solving the same smaller problem over and over (like recalculating F(5) every time you need it), you solve it once, write the answer on a sticky note (a table), and just look it up next time. That's the entire trick — remember, don't repeat.",
    "bn": "<b>ডায়নামিক প্রোগ্রামিং</b> হলো খুব ভালো স্মৃতিশক্তিসহ রিকার্শন। একই ছোট সমস্যা বারবার সমাধান করার বদলে (যেমন F(5) দরকার হলে প্রতিবার নতুন করে হিসাব করা), একবার সমাধান করে একটা স্টিকি নোটে (টেবিলে) লিখে রাখুন, পরেরবার শুধু দেখে নিন। এটাই পুরো কৌশল — মনে রাখো, পুনরাবৃত্তি কোরো না।"
  },
  "page.backtracking.h1": {
    "en": "Try. Hit a wall. <span class=\"grad\">Undo.</span> Try again.",
    "bn": "চেষ্টা করুন। দেয়ালে ধাক্কা খান। ফিরে যান। আবার চেষ্টা করুন।"
  },
  "page.backtracking.intro": {
    "en": "Backtracking explores a decision tree depth-first, and the moment a choice can't lead anywhere valid, it undoes that choice and moves on. Watch the undo happen in real time.",
    "bn": "ব্যাকট্র্যাকিং একটি সিদ্ধান্ত গাছ গভীরতা অনুযায়ী অনুসন্ধান করে, আর যেই মুহূর্তে কোনো পছন্দ কাজে আসবে না বোঝা যায়, সেটা বাতিল করে এগিয়ে যায়। দেখুন কীভাবে বাতিলকরণটি বাস্তবে ঘটে।"
  },
  "page.backtracking.easy": {
    "en": "<b>Backtracking</b> means trying a choice, and the moment you realize it can't possibly work, undoing it and trying something else — like solving a maze by walking a path until you hit a dead end, then walking back to the last fork and trying a different turn. No guessing twice down the same wrong path.",
    "bn": "<b>ব্যাকট্র্যাকিং</b> মানে একটা পছন্দ চেষ্টা করা, আর যেই মুহূর্তে বোঝা যায় এটা কাজ করবে না, সেটা বাতিল করে অন্য কিছু চেষ্টা করা — অনেকটা গোলকধাঁধায় হাঁটার মতো, একটা পথ ধরে হেঁটে বন্ধ জায়গায় পৌঁছালে শেষ মোড়ে ফিরে গিয়ে অন্য দিকে চেষ্টা করা। একই ভুল পথে দুবার হাঁটার দরকার নেই।"
  },
  "page.trees.h1": {
    "en": "Grow a tree, then walk it <span class=\"grad\">four different ways</span>.",
    "bn": "একটি গাছ বড় করুন, তারপর চার রকম উপায়ে ঘুরে দেখুন।"
  },
  "page.trees.intro": {
    "en": "A Binary Search Tree keeps everything smaller to the left and everything bigger to the right. Build one from your own numbers, then compare how each traversal visits it in a different order.",
    "bn": "একটি বাইনারি সার্চ ট্রি সবসময় ছোট মানগুলো বামে আর বড় মানগুলো ডানে রাখে। নিজের সংখ্যা দিয়ে একটা গাছ তৈরি করুন, তারপর দেখুন প্রতিটি ট্র্যাভার্সাল কীভাবে ভিন্নভাবে সেটি পরিদর্শন করে।"
  },
  "page.trees.easy": {
    "en": "A <b>tree</b> is a lot like a family tree: one node at the top (the root), branching down into children, who branch into grandchildren, and so on. A <b>Binary Search Tree</b> keeps smaller values to the left and bigger ones to the right, so finding anything is as fast as playing \"higher or lower.\" <b>Traversals</b> are just different orders for visiting every relative at the reunion.",
    "bn": "একটি <b>গাছ (tree)</b> অনেকটা পারিবারিক বংশতালিকার মতো: উপরে একটা নোড (মূল), যা নিচে শাখা-প্রশাখায় ভাগ হয়ে সন্তান, তারপর নাতি-নাতনিতে ভাগ হয়। <b>বাইনারি সার্চ ট্রি</b> ছোট মান বামে আর বড় মান ডানে রাখে, তাই যেকোনো কিছু খোঁজা অনেকটা \"বেশি না কম\" খেলার মতোই দ্রুত। <b>ট্র্যাভার্সাল</b> হলো পারিবারিক পুনর্মিলনীতে সবাইকে ভিন্ন ভিন্ন ক্রমে দেখার পদ্ধতি।"
  },
  "page.strings.h1": {
    "en": "Slide a pattern across text and <span class=\"grad\">catch every match</span>.",
    "bn": "টেক্সট জুড়ে একটি প্যাটার্ন সরান আর প্রতিটি মিল ধরুন।"
  },
  "page.strings.intro": {
    "en": "Three ways to find a pattern inside text: brute-force everything, precompute a failure table (KMP), or fingerprint each window with a rolling hash (Rabin-Karp).",
    "bn": "টেক্সটের ভেতরে একটি প্যাটার্ন খোঁজার তিনটি উপায়: সব জায়গায় সরাসরি যাচাই করা, একটি ফেইলিওর টেবিল আগে থেকে হিসাব করা (KMP), অথবা প্রতিটি উইন্ডোর জন্য একটি রোলিং হ্যাশ দিয়ে ফিঙ্গারপ্রিন্ট নেওয়া (Rabin-Karp)।"
  },
  "page.strings.easy": {
    "en": "<b>String algorithms</b> answer one question: \"does this short word appear inside this much longer text?\" — like using Ctrl+F to find a word in a document. The naive way checks every possible starting position one by one. Smarter methods (KMP, Rabin-Karp) remember what they've already compared so they never re-check the same letters twice.",
    "bn": "<b>স্ট্রিং অ্যালগরিদম</b> একটাই প্রশ্নের উত্তর দেয়: \"এই ছোট শব্দটা কি এই বড় টেক্সটের মধ্যে আছে?\" — অনেকটা কোনো ডকুমেন্টে Ctrl+F দিয়ে শব্দ খোঁজার মতো। সহজ পদ্ধতি প্রতিটি সম্ভাব্য জায়গা একে একে যাচাই করে। স্মার্ট পদ্ধতিগুলো (KMP, Rabin-Karp) আগে যা তুলনা করা হয়েছে তা মনে রাখে, যাতে একই অক্ষর দুবার যাচাই করতে না হয়।"
  },
  "page.greedy.h1": {
    "en": "Make the <span class=\"grad\">best local choice</span> and never look back.",
    "bn": "সবচেয়ে ভালো তাৎক্ষণিক সিদ্ধান্ত নিন, আর পেছনে ফিরে তাকাবেন না।"
  },
  "page.greedy.intro": {
    "en": "Greedy algorithms never reconsider a decision — they just need the right sorting rule up front to guarantee the local choice adds up to a global optimum.",
    "bn": "গ্রিডি অ্যালগরিদম কখনো একটা সিদ্ধান্ত পুনর্বিবেচনা করে না — শুধু শুরুতে সঠিক সাজানোর নিয়ম দরকার, যাতে তাৎক্ষণিক পছন্দগুলো মিলে সামগ্রিকভাবে সেরা ফল দেয়।"
  },
  "page.greedy.easy": {
    "en": "<b>Greedy algorithms</b> grab the best option available right now and never look back or reconsider — like always picking the shortest checkout line in the moment, without knowing which line will actually move fastest overall. Surprisingly, for the right problems (like scheduling non-overlapping meetings), this \"never look back\" approach genuinely gives the best possible answer.",
    "bn": "<b>গ্রিডি অ্যালগরিদম</b> এই মুহূর্তে যা সেরা তাই বেছে নেয়, আর পেছনে ফিরে পুনর্বিবেচনা করে না — অনেকটা সবসময় সবচেয়ে ছোট লাইনটা বেছে নেওয়ার মতো, না জেনে যে আসলে কোন লাইনটা দ্রুত এগোবে। আশ্চর্যজনকভাবে, ঠিক ধরনের সমস্যার জন্য (যেমন ওভারল্যাপ না হওয়া মিটিং সাজানো) এই \"পেছনে না তাকানো\" পদ্ধতিই সত্যিই সেরা উত্তর দেয়।"
  },
  "page.mathalgo.h1": {
    "en": "The number tricks <span class=\"grad\">everything else</span> is built on.",
    "bn": "সংখ্যার কৌশলগুলো, যার উপর বাকি সবকিছু দাঁড়িয়ে আছে।"
  },
  "page.mathalgo.intro": {
    "en": "GCD, primality and exponentiation look like arithmetic homework — but the loop shapes underneath show up everywhere else in this lab.",
    "bn": "GCD, মৌলিকতা এবং সূচক নির্ণয় দেখতে অঙ্কের বাড়ির কাজের মতো — কিন্তু এর ভেতরের লুপের গঠনগুলো এই ল্যাবের প্রায় সবখানেই দেখা যায়।"
  },
  "page.mathalgo.easy": {
    "en": "These are the number tricks other algorithms quietly lean on. <b>GCD</b> finds the biggest number that divides two others evenly (useful for simplifying fractions). The <b>Sieve of Eratosthenes</b> finds every prime number up to N by crossing out multiples, like Swiss cheese. <b>Fast Exponentiation</b> computes huge powers (like 3^100) by repeatedly squaring instead of multiplying one at a time.",
    "bn": "এগুলো এমন সংখ্যার কৌশল যার উপর অন্যান্য অ্যালগরিদম নীরবে নির্ভর করে। <b>GCD</b> এমন সবচেয়ে বড় সংখ্যা বের করে যা দুটি সংখ্যাকেই নিঃশেষে ভাগ করে (ভগ্নাংশ সহজ করতে কাজে লাগে)। <b>ইরাটোস্থিনিসের চালুনি</b> N পর্যন্ত সব মৌলিক সংখ্যা বের করে গুণিতকগুলো কেটে দিয়ে, অনেকটা সুইস চিজের মতো। <b>ফাস্ট এক্সপোনেনশিয়েশন</b> বড় সূচক (যেমন ৩^১০০) হিসাব করে একে একে গুণ না করে বারবার বর্গ করে।"
  },
  "page.divide.h1": {
    "en": "Split the problem until it's <span class=\"grad\">trivial</span>.",
    "bn": "সমস্যাটা ছোট না হওয়া পর্যন্ত ভাগ করতে থাকুন।"
  },
  "page.divide.intro": {
    "en": "Divide & Conquer breaks input into smaller pieces, solves each recursively, then combines the results — often without ever fully sorting or checking everything.",
    "bn": "ডিভাইড অ্যান্ড কনকার একটি বড় সমস্যাকে ছোট ছোট অংশে ভাগ করে, প্রতিটি রিকার্সিভভাবে সমাধান করে, তারপর ফলাফলগুলো একত্র করে — প্রায়ই পুরোপুরি সাজানো বা সবকিছু যাচাই না করেই।"
  },
  "page.divide.easy": {
    "en": "<b>Divide & Conquer</b> means chopping a big problem into smaller identical problems, solving each one, then stitching the results back together — like finding the closest pair of points among a million dots by splitting the map in half, solving each half separately, and only double-checking the narrow strip in the middle.",
    "bn": "<b>ডিভাইড অ্যান্ড কনকার</b> মানে একটা বড় সমস্যাকে ছোট ছোট একই ধরনের সমস্যায় ভাগ করা, প্রতিটি সমাধান করা, তারপর ফলাফল জোড়া লাগানো — যেমন লক্ষ লক্ষ বিন্দুর মধ্যে সবচেয়ে কাছাকাছি জোড়া খুঁজতে মানচিত্রটা দুই ভাগ করে, প্রতিটি অংশ আলাদাভাবে সমাধান করে, শুধু মাঝের সরু অংশটা আবার যাচাই করা।"
  },
  "page.geometry.h1": {
    "en": "Wrap a shape around <span class=\"grad\">scattered points</span>.",
    "bn": "ছড়িয়ে থাকা বিন্দুগুলোর চারপাশে একটা আকৃতি জড়িয়ে দিন।"
  },
  "page.geometry.intro": {
    "en": "Convex Hull finds the smallest polygon containing every point using nothing but cross products. Segment Intersection uses the same orientation test to answer a yes/no question about two lines.",
    "bn": "কনভেক্স হাল ক্রস প্রোডাক্ট ব্যবহার করে প্রতিটি বিন্দু ধারণকারী সবচেয়ে ছোট বহুভুজ খুঁজে বের করে। সেগমেন্ট ইন্টারসেকশন একই ওরিয়েন্টেশন টেস্ট ব্যবহার করে দুটি লাইন সেগমেন্ট একে অপরকে কাটছে কিনা তা বলে দেয়।"
  },
  "page.geometry.easy": {
    "en": "<b>Computational Geometry</b> is math about shapes, points and lines. A <b>Convex Hull</b> is the shape you'd get by stretching a rubber band around a handful of nails on a board — the smallest \"fence\" that contains every point. <b>Segment Intersection</b> just answers: do these two line segments cross, yes or no?",
    "bn": "<b>কম্পিউটেশনাল জিওমেট্রি</b> হলো আকৃতি, বিন্দু আর রেখা নিয়ে অঙ্ক। একটা <b>কনভেক্স হাল</b> হলো বোর্ডে গাঁথা কয়েকটা পেরেকের চারপাশে একটা রাবার ব্যান্ড টেনে ছেড়ে দিলে যে আকৃতি হয় সেটা — সবচেয়ে ছোট \"বেড়া\" যা প্রতিটি বিন্দু ধরে রাখে। <b>সেগমেন্ট ইন্টারসেকশন</b> শুধু বলে দেয়: এই দুটি রেখাংশ কি একে অপরকে কাটছে, হ্যাঁ নাকি না?"
  },
  "page.bitwise.h1": {
    "en": "Talk to the computer in its <span class=\"grad\">native language</span>.",
    "bn": "কম্পিউটারের নিজস্ব ভাষায় তার সাথে কথা বলুন।"
  },
  "page.bitwise.intro": {
    "en": "Bit tricks skip arithmetic entirely and flip switches directly — watch the binary representation change one bit at a time.",
    "bn": "বিট ট্রিক পুরোপুরি সাধারণ গণিত এড়িয়ে সরাসরি সুইচ ফ্লিপ করে — দেখুন বাইনারি রূপরেখা একবারে একটা বিট করে কীভাবে বদলায়।"
  },
  "page.bitwise.easy": {
    "en": "<b>Bit manipulation</b> means working directly with the 1s and 0s a computer actually stores numbers as, instead of using regular math. It's often faster and cleverer: flipping one switch can clear an entire bit, and XOR-ing a number with itself always cancels it out to zero — which is exactly how \"find the one number without a duplicate\" gets solved instantly.",
    "bn": "<b>বিট ম্যানিপুলেশন</b> মানে কম্পিউটার আসলে যেভাবে সংখ্যা জমা রাখে সেই ১ আর ০ নিয়ে সরাসরি কাজ করা, স্বাভাবিক গণিত ব্যবহার না করে। এটা প্রায়ই দ্রুত এবং চতুর: একটা সুইচ ফ্লিপ করলেই একটা গোটা বিট মুছে যেতে পারে, আর কোনো সংখ্যাকে নিজের সাথে XOR করলে সবসময় শূন্য হয়ে যায় — এই কারণেই \"যে সংখ্যাটার জোড়া নেই সেটা খুঁজে বের করো\" সমস্যা মুহূর্তেই সমাধান হয়ে যায়।"
  },
  "page.ml.h1": {
    "en": "Watch a model <span class=\"grad\">learn the shape</span> of data.",
    "bn": "একটা মডেলকে ডেটার আকৃতি শিখতে দেখুন।"
  },
  "page.ml.intro": {
    "en": "K-Means groups points by repeatedly asking \"which centroid am I closest to?\" Linear Regression nudges a line downhill, one gradient step at a time, until it fits.",
    "bn": "K-মিনস বারবার জিজ্ঞেস করে \"আমি কোন সেন্ট্রয়েডের সবচেয়ে কাছে?\" দিয়ে বিন্দুগুলো দলবদ্ধ করে। লিনিয়ার রিগ্রেশন একটা রেখাকে বারবার সামান্য একটু নিচের দিকে ঠেলে ঠিক জায়গায় নিয়ে যায়।"
  },
  "page.ml.easy": {
    "en": "<b>Machine Learning</b> is a computer finding patterns in data instead of being told exact rules. <b>K-Means</b> groups similar points together by repeatedly asking \"which nearby cluster center am I closest to?\" <b>Linear Regression</b> draws the best-fit line through scattered points by nudging it a tiny bit closer to \"correct\" over and over, like slowly turning a dial until the picture comes into focus.",
    "bn": "<b>মেশিন লার্নিং</b> মানে কম্পিউটারকে নির্দিষ্ট নিয়ম না বলে দিয়ে ডেটার মধ্যে নিজে থেকে প্যাটার্ন খুঁজে বের করতে দেওয়া। <b>K-মিনস</b> বারবার জিজ্ঞেস করে \"আমি কোন কাছাকাছি ক্লাস্টার সেন্টারের সবচেয়ে কাছে?\" — এভাবে একই ধরনের বিন্দুগুলোকে দলবদ্ধ করে। <b>লিনিয়ার রিগ্রেশন</b> ছড়িয়ে থাকা বিন্দুর মধ্য দিয়ে সেরা রেখাটা আঁকে, বারবার একটু একটু করে \"সঠিকের\" কাছাকাছি ঠেলে দিয়ে — অনেকটা একটা ঝাপসা ছবি স্পষ্ট না হওয়া পর্যন্ত ধীরে ধীরে ডায়াল ঘোরানোর মতো।"
  },
  "page.scheduling.h1": {
    "en": "Decide who gets the <span class=\"grad\">CPU next</span>.",
    "bn": "ঠিক করুন এরপর CPU কে পাবে।"
  },
  "page.scheduling.intro": {
    "en": "Three rules for the same queue of processes: first come first served, shortest job first, or a fair round-robin slice for everyone.",
    "bn": "একই প্রসেস সারির জন্য তিনটি নিয়ম: যে আগে এসেছে সে আগে (FCFS), যার কাজ সবচেয়ে ছোট সে আগে (SJF), অথবা সবার জন্য ন্যায্য পালাক্রমে সময় (Round Robin)।"
  },
  "page.scheduling.easy": {
    "en": "<b>OS Scheduling</b> is how a computer decides which task gets the CPU next when many are waiting — like a manager deciding which customer a cashier serves next. <b>FCFS</b> just serves whoever arrived first. <b>SJF</b> serves whoever needs the least time. <b>Round Robin</b> gives everyone a fair, short turn, cycling back around if they're not done.",
    "bn": "<b>OS শিডিউলিং</b> হলো কম্পিউটার কীভাবে ঠিক করে অনেকগুলো কাজ অপেক্ষায় থাকলে পরেরটা কাকে CPU দেবে — অনেকটা ম্যানেজার ঠিক করে দিচ্ছেন ক্যাশিয়ার পরে কোন গ্রাহককে সেবা দেবেন তার মতো। <b>FCFS</b> যে আগে এসেছে তাকেই সেবা দেয়। <b>SJF</b> যার সময় সবচেয়ে কম লাগবে তাকে সেবা দেয়। <b>Round Robin</b> সবাইকে ন্যায্য, ছোট একটা পালা দেয়, শেষ না হলে আবার লাইনে ফিরিয়ে দেয়।"
  },
  "page.networking.h1": {
    "en": "Every router just wants the <span class=\"grad\">shortest path home</span>.",
    "bn": "প্রতিটি রাউটার শুধু বাড়ি ফেরার সবচেয়ে ছোট পথ চায়।"
  },
  "page.networking.intro": {
    "en": "Bellman-Ford relaxes every edge, again and again, until no distance can improve — the same idea that powers distance-vector routing between real routers.",
    "bn": "বেলম্যান-ফোর্ড প্রতিটি সংযোগ বারবার শিথিল (relax) করে, যতক্ষণ না আর কোনো দূরত্ব উন্নত হতে পারে — এটাই সেই একই ধারণা যা আসল রাউটারগুলোর মধ্যে ডিসট্যান্স-ভেক্টর রাউটিং চালায়।"
  },
  "page.networking.easy": {
    "en": "<b>Bellman-Ford</b> is how routers figure out the shortest path across a network. Every connection (edge) gets double-checked repeatedly: \"is there actually a shorter way to reach this router through my neighbor?\" It keeps relaxing (updating) distances until nothing can improve anymore — like rumors spreading through a group until everyone has the same, most up-to-date information.",
    "bn": "<b>বেলম্যান-ফোর্ড</b> হলো রাউটারগুলো কীভাবে একটা নেটওয়ার্ক জুড়ে সবচেয়ে ছোট পথ বের করে তার পদ্ধতি। প্রতিটি সংযোগ (এজ) বারবার যাচাই করা হয়: \"আমার প্রতিবেশীর মধ্য দিয়ে গেলে কি সত্যিই কম দূরত্বে পৌঁছানো যায়?\" এভাবে দূরত্বগুলো শিথিল (আপডেট) করতে থাকে যতক্ষণ না আর কিছু উন্নত হয় — অনেকটা একটা গুজব দলের মধ্যে ছড়াতে থাকার মতো, যতক্ষণ না সবার কাছে একই, সবচেয়ে আপডেট তথ্য পৌঁছায়।"
  },
  "page.crypto.h1": {
    "en": "Shift every letter until it's <span class=\"grad\">unreadable</span>.",
    "bn": "প্রতিটি অক্ষর ততক্ষণ সরান, যতক্ষণ না তা অপঠনযোগ্য হয়ে যায়।"
  },
  "page.crypto.intro": {
    "en": "Caesar shifts every letter by the same fixed amount. Vigenère shifts each letter by a different amount, taken from a repeating keyword — which is exactly what made it uncrackable for 300 years.",
    "bn": "সিজার সাইফার প্রতিটি অক্ষরকে একই নির্দিষ্ট সংখ্যক ধাপ সরায়। ভিজেনেয়ার সাইফার প্রতিটি অক্ষরকে আলাদা পরিমাণে সরায়, একটা পুনরাবৃত্ত কী-ওয়ার্ড থেকে নেওয়া — যে কারণে এটা এত দিন ভাঙা কঠিন ছিল।"
  },
  "page.crypto.easy": {
    "en": "<b>Cryptography</b> scrambles a message so only someone with the right key can read it. <b>Caesar Cipher</b> just shifts every letter forward by a fixed number of spots in the alphabet — simple, but easy to crack. <b>Vigenère Cipher</b> shifts each letter by a <i>different</i> amount, borrowed from a repeating secret keyword, making the pattern much harder to spot.",
    "bn": "<b>ক্রিপ্টোগ্রাফি</b> একটা বার্তাকে এমনভাবে গুলিয়ে দেয় যাতে শুধু সঠিক কী থাকা মানুষই সেটা পড়তে পারে। <b>সিজার সাইফার</b> শুধু প্রতিটি অক্ষরকে বর্ণমালায় একটা নির্দিষ্ট সংখ্যক ধাপ সামনে সরায় — সহজ, কিন্তু ভাঙাও সহজ। <b>ভিজেনেয়ার সাইফার</b> প্রতিটি অক্ষরকে <i>ভিন্ন</i> পরিমাণে সরায়, একটা পুনরাবৃত্ত গোপন কী-ওয়ার্ড থেকে ধার করে, যা প্যাটার্নটা খুঁজে বের করা অনেক কঠিন করে দেয়।"
  },
  "page.puzzles.h1": {
    "en": "Search a game tree until you find <span class=\"grad\">the best move</span>.",
    "bn": "সেরা চাল না পাওয়া পর্যন্ত একটা গেম ট্রি খুঁজতে থাকুন।"
  },
  "page.puzzles.intro": {
    "en": "The 8-Puzzle is a shortest-path search in disguise. Tic-Tac-Toe's Minimax plays out every possible future to score the move that's hardest for the opponent to beat.",
    "bn": "৮-পাজল আসলে ছদ্মবেশে একটা শর্টেস্ট-পাথ সার্চ। টিক-ট্যাক-টো এর মিনিম্যাক্স প্রতিটি সম্ভাব্য ভবিষ্যৎ খেলে দেখে সেই চালটা বের করে যেটা প্রতিপক্ষের জন্য হারানো সবচেয়ে কঠিন।"
  },
  "page.puzzles.easy": {
    "en": "<b>Classic puzzles</b> get solved by exploring every possible next move and picking the smartest one. The <b>8-Puzzle</b> is solved with BFS, which explores every possible slide, level by level, guaranteeing the fewest moves. <b>Minimax</b> plays out every possible future in Tic-Tac-Toe, assuming the opponent always plays their best move too, to find the move that's hardest to beat.",
    "bn": "<b>ক্লাসিক পাজল</b> সমাধান হয় প্রতিটি সম্ভাব্য পরবর্তী চাল অনুসন্ধান করে সবচেয়ে বুদ্ধিমান চালটা বেছে নিয়ে। <b>৮-পাজল</b> সমাধান হয় BFS দিয়ে, যা ধাপে ধাপে প্রতিটি সম্ভাব্য চাল অনুসন্ধান করে, সবচেয়ে কম চালে সমাধান নিশ্চিত করে। <b>মিনিম্যাক্স</b> টিক-ট্যাক-টো তে প্রতিটি সম্ভাব্য ভবিষ্যৎ খেলে দেখে, ধরে নিয়ে প্রতিপক্ষও সবসময় সেরা চাল খেলবে, যাতে সবচেয়ে হারানো-কঠিন চালটা খুঁজে পাওয়া যায়।"
  },
  "index.eyebrow": {
    "en": "● all 19 categories live",
    "bn": "● সবগুলো ১৯টি ক্যাটাগরিই চালু"
  },
  "index.h1": {
    "en": "A notebook where<br><span class=\"grad\">algorithms</span> think out loud.",
    "bn": "একটা নোটবুক যেখানে<br><span class=\"grad\">অ্যালগরিদম</span> জোরে জোরে ভাবে।"
  },
  "index.lead": {
    "en": "Step through sorting, searching, trees, backtracking, string matching, machine learning, cryptography and more, one comparison at a time. Built for students who'd rather watch a bar chart argue with itself than memorize pseudocode.",
    "bn": "সর্টিং, সার্চিং, ট্রি, ব্যাকট্র্যাকিং, স্ট্রিং ম্যাচিং, মেশিন লার্নিং, ক্রিপ্টোগ্রাফি আর আরও অনেক কিছু — একটা একটা করে ধাপে ধাপে দেখুন। যারা সিউডোকোড মুখস্থ করার চেয়ে একটা বার চার্টকে নিজের সাথে তর্ক করতে দেখতে বেশি পছন্দ করে, তাদের জন্যই তৈরি।"
  },
  "index.btn_start": {
    "en": "▶ Start with Sorting",
    "bn": "▶ সর্টিং দিয়ে শুরু করুন"
  },
  "index.btn_dp": {
    "en": "Try Dynamic Programming →",
    "bn": "ডায়নামিক প্রোগ্রামিং চেষ্টা করুন →"
  },
  "index.stat1": {
    "en": "categories, fully live",
    "bn": "ক্যাটাগরি, সম্পূর্ণ চালু"
  },
  "index.stat2": {
    "en": "algorithms visualized",
    "bn": "অ্যালগরিদম ভিজ্যুয়ালাইজড"
  },
  "index.stat3": {
    "en": "backend / database",
    "bn": "ব্যাকএন্ড / ডেটাবেস"
  },
  "index.stat4": {
    "en": "times you can hit replay",
    "bn": "বার রিপ্লে চাপা যায়"
  },
  "index.section1_h2": {
    "en": "All 19 modules",
    "bn": "সব ১৯টি মডিউল"
  },
  "index.section1_p": {
    "en": "Fully interactive — play, pause, step, and rewind, every single one.",
    "bn": "সম্পূর্ণ ইন্টারঅ্যাক্টিভ — প্লে, পজ, ধাপে ধাপে এগোনো ও পেছানো, প্রতিটি মডিউলে।"
  },
  "index.section2_h2": {
    "en": "Mapped for what's next",
    "bn": "পরবর্তী পরিকল্পনা"
  },
  "index.section2_p": {
    "en": "Nothing left in the backlog right now — everything above is live.",
    "bn": "এই মুহূর্তে বাকি কিছু নেই — উপরের সবগুলোই চালু।"
  },
  "card.01.title": {
    "bn": "সর্টিং অ্যালগরিদম",
    "en": "Sorting Algorithms"
  },
  "card.01.desc": {
    "bn": "বাবল, সিলেকশন, ইনসার্শন, মার্জ, কুইক, হিপ, শেল ও কাউন্টিং সর্ট — লাইভ বার তুলনাসহ।",
    "en": "Bubble, Selection, Insertion, Merge, Quick, Heap, Shell &amp; Counting Sort with live bar comparisons."
  },
  "card.02.title": {
    "bn": "সার্চিং অ্যালগরিদম",
    "en": "Searching Algorithms"
  },
  "card.02.desc": {
    "bn": "লিনিয়ার, বাইনারি ও জাম্প সার্চ — অ্যারের মধ্যে লাইভ পয়েন্টার চলাচলসহ।",
    "en": "Linear, Binary and Jump Search with a live pointer walking the array."
  },
  "card.03.title": {
    "bn": "পাথফাইন্ডিং ও গ্রাফ",
    "en": "Pathfinding & Graphs"
  },
  "card.03.desc": {
    "bn": "BFS, DFS, ডাইকস্ট্রা ও A* — আপনার আঁকা দেয়ালসহ গ্রিডে প্রতিযোগিতা করছে।",
    "en": "BFS, DFS, Dijkstra and A* racing across a grid you draw walls on."
  },
  "card.04.title": {
    "bn": "ডেটা স্ট্রাকচার",
    "en": "Data Structures"
  },
  "card.04.desc": {
    "bn": "স্ট্যাক, কিউ ও লিংকড লিস্ট — পুশ / পপ / এনকিউ / ডিকিউ অ্যানিমেশনসহ।",
    "en": "Stack, Queue and Linked List with push / pop / enqueue / dequeue animations."
  },
  "card.05.title": {
    "bn": "রিকার্শন",
    "en": "Recursion"
  },
  "card.05.desc": {
    "bn": "টাওয়ার অফ হ্যানয় — রিকার্সিভ কল স্ট্যাক বাস্তব সময়ে ডিস্ক সরাতে দেখুন।",
    "en": "Tower of Hanoi — watch the recursive call stack move disks in real time."
  },
  "card.06.title": {
    "bn": "ডায়নামিক প্রোগ্রামিং",
    "en": "Dynamic Programming"
  },
  "card.06.desc": {
    "bn": "ফিবোনাচি, ০/১ নাপস্যাক, LCS ও কয়েন চেঞ্জ — প্রতিটি DP টেবিল লাইভ পূরণ হতে দেখুন।",
    "en": "Fibonacci, 0/1 Knapsack, LCS and Coin Change — watch every DP table fill in live."
  },
  "card.07.title": {
    "bn": "ব্যাকট্র্যাকিং",
    "en": "Backtracking"
  },
  "card.07.desc": {
    "bn": "N-Queens, ইঁদুর ও গোলকধাঁধা, সাবসেট সাম — চেষ্টা, দেয়ালে ধাক্কা, ফিরে যাওয়া, আবার চেষ্টা।",
    "en": "N-Queens, Rat in a Maze and Subset Sum — try, hit a wall, undo, try again."
  },
  "card.08.title": {
    "bn": "ট্রি অ্যালগরিদম",
    "en": "Tree Algorithms"
  },
  "card.08.desc": {
    "bn": "লাইভ BST তৈরি করুন, তারপর Inorder, Preorder, Postorder ও Level-order তুলনা করুন।",
    "en": "Build a BST live, then compare Inorder, Preorder, Postorder and Level-order traversals."
  },
  "card.09.title": {
    "bn": "স্ট্রিং অ্যালগরিদম",
    "en": "String Algorithms"
  },
  "card.09.desc": {
    "bn": "নাইভ ম্যাচিং, KMP ও Rabin-Karp — টেক্সট জুড়ে প্যাটার্ন সরতে দেখুন।",
    "en": "Naive Matching, KMP and Rabin-Karp — watch a pattern slide across text."
  },
  "card.10.title": {
    "bn": "গ্রিডি অ্যালগরিদম",
    "en": "Greedy Algorithms"
  },
  "card.10.desc": {
    "bn": "অ্যাক্টিভিটি সিলেকশন ও ফ্র্যাকশনাল নাপস্যাক — একবারে একটা তাৎক্ষণিক সেরা সিদ্ধান্ত।",
    "en": "Activity Selection and Fractional Knapsack — one locally-best choice at a time."
  },
  "card.11.title": {
    "bn": "গণিত ও সংখ্যাতত্ত্ব",
    "en": "Math &amp; Number Theory"
  },
  "card.11.desc": {
    "bn": "ইউক্লিডীয় GCD, ইরাটোস্থিনিসের চালুনি ও ফাস্ট এক্সপোনেনশিয়েশন, অ্যানিমেটেড।",
    "en": "Euclidean GCD, Sieve of Eratosthenes and Fast Exponentiation, animated."
  },
  "card.12.title": {
    "bn": "ডিভাইড অ্যান্ড কনকার",
    "en": "Divide &amp; Conquer"
  },
  "card.12.desc": {
    "bn": "কুইকসিলেক্ট ও নিকটতম বিন্দু জোড়া — সমস্যা ভাগ করুন, সমাধান করুন, একত্র করুন।",
    "en": "Quickselect and Closest Pair of Points — split the problem, solve, combine."
  },
  "card.13.title": {
    "bn": "কম্পিউটেশনাল জিওমেট্রি",
    "en": "Computational Geometry"
  },
  "card.13.desc": {
    "bn": "কনভেক্স হাল (গ্রাহাম স্ক্যান) ও সেগমেন্ট ইন্টারসেকশন — লাইভ SVG ক্যানভাসে।",
    "en": "Convex Hull (Graham Scan) and Segment Intersection on a live point canvas."
  },
  "card.14.title": {
    "bn": "বিট ম্যানিপুলেশন",
    "en": "Bit Manipulation"
  },
  "card.14.desc": {
    "bn": "সেট বিট গোনা, সিঙ্গেল নাম্বার (XOR) ও গ্রে কোড — বিট বাই বিট।",
    "en": "Count Set Bits, Single Number (XOR) and Gray Code, bit by bit."
  },
  "card.15.title": {
    "bn": "মেশিন লার্নিং",
    "en": "Machine Learning"
  },
  "card.15.desc": {
    "bn": "K-মিনস ক্লাস্টারিং ও গ্রেডিয়েন্ট ডিসেন্ট দিয়ে লিনিয়ার রিগ্রেশন, স্ক্যাটার প্লটে অ্যানিমেটেড।",
    "en": "K-Means Clustering and Linear Regression via Gradient Descent, animated on a scatter plot."
  },
  "card.16.title": {
    "bn": "OS শিডিউলিং",
    "en": "OS Scheduling"
  },
  "card.16.desc": {
    "bn": "FCFS, SJF ও Round Robin — প্রতিটি নিয়মের জন্য একটা লাইভ Gantt চার্ট।",
    "en": "FCFS, SJF and Round Robin — a live Gantt chart for each scheduling rule."
  },
  "card.17.title": {
    "bn": "নেটওয়ার্কিং",
    "en": "Networking"
  },
  "card.17.desc": {
    "bn": "বেলম্যান-ফোর্ড শর্টেস্ট পাথ — প্রতিটি এজ শিথিল হতে দেখুন যতক্ষণ না দূরত্ব স্থির হয়।",
    "en": "Bellman-Ford shortest path — watch every edge relax until distances settle."
  },
  "card.18.title": {
    "bn": "ক্রিপ্টোগ্রাফি",
    "en": "Cryptography"
  },
  "card.18.desc": {
    "bn": "সিজার ও ভিজেনেয়ার সাইফার — প্রতিটি অক্ষর সরে সাইফারটেক্সট হতে দেখুন।",
    "en": "Caesar and Vigenère ciphers — watch every letter shift into ciphertext."
  },
  "card.19.title": {
    "bn": "ক্লাসিক পাজল",
    "en": "Classic Puzzles"
  },
  "card.19.desc": {
    "bn": "BFS দিয়ে সমাধান করা ৮-পাজল, আর সেরা চাল বাছাই করা টিক-ট্যাক-টো মিনিম্যাক্স।",
    "en": "8-Puzzle solved by BFS, and Minimax picking the best Tic-Tac-Toe move."
  },
  "footer.index_tagline": {
    "en": "AlgoLab · built with plain HTML, CSS &amp; JS — no framework, no backend, no database.",
    "bn": "AlgoLab · তৈরি হয়েছে সাধারণ HTML, CSS ও JS দিয়ে — কোনো ফ্রেমওয়ার্ক নেই, ব্যাকএন্ড নেই, ডেটাবেসও নেই।"
  }
};

const LANG_KEY = 'algolab-lang';
function getLang() { return localStorage.getItem(LANG_KEY) || 'en'; }

function applyI18n() {
  const lang = getLang();
  document.documentElement.setAttribute('lang', lang === 'bn' ? 'bn' : 'en');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const entry = I18N_DICT[key];
    if (entry) el.innerHTML = entry[lang] || entry.en;
  });
  const btn = document.getElementById('langToggle');
  if (btn) btn.textContent = lang === 'bn' ? 'EN' : 'বাং';
}

function setLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
  applyI18n();
}

// Expose a small helper other page scripts can use for dynamic text
// (e.g. panel titles rendered after an algorithm switch).
window.t = function (key) {
  const entry = I18N_DICT[key];
  if (!entry) return key;
  return entry[getLang()] || entry.en;
};
window.applyI18n = applyI18n;
window.getLang = getLang;

document.addEventListener('DOMContentLoaded', () => {
  applyI18n();
  const btn = document.getElementById('langToggle');
  if (btn) {
    btn.addEventListener('click', () => {
      setLang(getLang() === 'bn' ? 'en' : 'bn');
    });
  }
});
